// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region web/src/workers/videoWorker.ts
var VideoError = class extends Error {
	reason;
	constructor(reason, detail) {
		super(detail);
		this.reason = reason;
	}
};
var Reader = class {
	file;
	start = 0;
	bytes = new Uint8Array(0);
	constructor(file) {
		this.file = file;
	}
	get size() {
		return this.file.size;
	}
	async read(offset, length) {
		length = Math.max(0, Math.min(length, this.file.size - offset));
		if (offset < this.start || offset + length > this.start + this.bytes.length) {
			const end = Math.min(this.file.size, offset + Math.max(length, 8 * 1024 * 1024));
			this.bytes = new Uint8Array(await this.file.slice(offset, end).arrayBuffer());
			this.start = offset;
		}
		return this.bytes.subarray(offset - this.start, offset - this.start + length);
	}
};
const u32 = (b, i) => (b[i] << 24 | b[i + 1] << 16 | b[i + 2] << 8 | b[i + 3]) >>> 0;
const u64 = (b, i) => u32(b, i) * 2 ** 32 + u32(b, i + 4);
const i32 = (b, i) => u32(b, i) | 0;
const u16 = (b, i) => b[i] << 8 | b[i + 1];
const ascii = (b, i, n) => String.fromCharCode(...b.subarray(i, i + n));
const hex2 = (n) => n.toString(16).padStart(2, "0");
function boxesIn(bytes, from, to) {
	const result = [];
	let i = from;
	while (i + 8 <= to) {
		let size = u32(bytes, i);
		const type = ascii(bytes, i + 4, 4);
		let header = 8;
		if (size === 1) {
			size = u64(bytes, i + 8);
			header = 16;
		} else if (size === 0) size = to - i;
		if (size < header || i + size > to) break;
		result.push({
			type,
			start: i,
			header,
			size
		});
		i += size;
	}
	return result;
}
function child(bytes, parent, type, skip = 0) {
	return boxesIn(bytes, parent.start + parent.header + skip, parent.start + parent.size).find((box) => box.type === type);
}
function path(bytes, parent, ...types) {
	let box = parent;
	for (const type of types) box = box && child(bytes, box, type);
	return box;
}
function reverseBits32(value) {
	let result = 0;
	for (let i = 0; i < 32; i++) result = result * 2 + (value >>> i & 1);
	return result >>> 0;
}
function codecOf(bytes, entry) {
	const configs = boxesIn(bytes, entry.start + entry.header + 78, entry.start + entry.size);
	const config = (type) => {
		const box = configs.find((candidate) => candidate.type === type);
		return box ? bytes.slice(box.start + box.header, box.start + box.size) : void 0;
	};
	const type = entry.type;
	if (type === "avc1" || type === "avc3") {
		const avcC = config("avcC");
		if (!avcC) throw new VideoError("format", "H.264 track without its configuration");
		return {
			codec: `${type}.${hex2(avcC[1])}${hex2(avcC[2])}${hex2(avcC[3])}`,
			description: avcC
		};
	}
	if (type === "hvc1" || type === "hev1") {
		const hvcC = config("hvcC");
		if (!hvcC) throw new VideoError("format", "HEVC track without its configuration");
		const space = [
			"",
			"A",
			"B",
			"C"
		][hvcC[1] >> 6];
		const tier = hvcC[1] >> 5 & 1 ? "H" : "L";
		const constraints = [...hvcC.subarray(6, 12)];
		while (constraints.length > 0 && constraints[constraints.length - 1] === 0) constraints.pop();
		return {
			codec: `${type}.${space}${hvcC[1] & 31}.${reverseBits32(u32(hvcC, 2)).toString(16)}.${tier}${hvcC[12]}` + constraints.map((byte) => "." + byte.toString(16)).join(""),
			description: hvcC
		};
	}
	if (type === "av01") {
		const av1C = config("av1C");
		if (!av1C) return { codec: "av01.0.08M.08" };
		const depth = av1C[2] >> 5 & 1 ? av1C[2] >> 4 & 1 ? 12 : 10 : 8;
		return {
			codec: `av01.${av1C[1] >> 5}.${String(av1C[1] & 31).padStart(2, "0")}${av1C[2] >> 7 & 1 ? "H" : "M"}.${String(depth).padStart(2, "0")}`,
			description: av1C
		};
	}
	if (type === "vp09") {
		const vpcC = config("vpcC");
		if (!vpcC) return { codec: "vp09.00.10.08" };
		return { codec: `vp09.${String(vpcC[4]).padStart(2, "0")}.${String(vpcC[5]).padStart(2, "0")}.${String(vpcC[6] >> 4).padStart(2, "0")}` };
	}
	if (type === "vp08") return { codec: "vp8" };
	throw new VideoError("codec", `video coded as "${type.trim()}"`);
}
async function readMp4(reader) {
	let moov = null;
	const fragments = [];
	let offset = 0;
	while (offset + 8 <= reader.size) {
		const head = await reader.read(offset, 16);
		let size = u32(head, 0);
		const type = ascii(head, 4, 4);
		if (size === 1) size = u64(head, 8);
		else if (size === 0) size = reader.size - offset;
		if (size < 8) break;
		if (type === "moov") moov = (await reader.read(offset, size)).slice();
		else if (type === "moof") fragments.push({
			offset,
			bytes: (await reader.read(offset, size)).slice()
		});
		offset += size;
	}
	if (moov === null) throw new VideoError("format", "no movie header (moov)");
	moov.length;
	const trak = boxesIn(moov, 8, moov.length).filter((box) => box.type === "trak").find((box) => {
		const hdlr = path(moov, box, "mdia", "hdlr");
		return hdlr !== void 0 && ascii(moov, hdlr.start + hdlr.header + 8, 4) === "vide";
	});
	if (trak === void 0) throw new VideoError("format", "no video track");
	const tkhd = path(moov, trak, "tkhd");
	const trackId = u32(moov, tkhd.start + tkhd.header + (moov[tkhd.start + tkhd.header] === 1 ? 20 : 12));
	const mdhd = path(moov, trak, "mdia", "mdhd");
	const v1 = moov[mdhd.start + mdhd.header] === 1;
	const timescale = u32(moov, mdhd.start + mdhd.header + (v1 ? 20 : 12));
	const mediaDuration = v1 ? u64(moov, mdhd.start + mdhd.header + 24) : u32(moov, mdhd.start + mdhd.header + 16);
	const stbl = path(moov, trak, "mdia", "minf", "stbl");
	const stsd = stbl && child(moov, stbl, "stsd");
	if (!stbl || !stsd) throw new VideoError("format", "no sample table");
	const entry = boxesIn(moov, stsd.start + stsd.header + 8, stsd.start + stsd.size)[0];
	if (!entry) throw new VideoError("format", "no sample description");
	const { codec, description } = codecOf(moov, entry);
	const width = u16(moov, entry.start + entry.header + 24);
	const height = u16(moov, entry.start + entry.header + 26);
	const samples = [];
	const full = (box) => box ? box.start + box.header + 4 : -1;
	const stsz = child(moov, stbl, "stsz");
	const count = stsz ? u32(moov, full(stsz) + 4) : 0;
	if (count > 0 && stsz) {
		const fixed = u32(moov, full(stsz));
		const sizes = new Array(count);
		for (let i = 0; i < count; i++) sizes[i] = fixed !== 0 ? fixed : u32(moov, full(stsz) + 8 + i * 4);
		const stco = child(moov, stbl, "stco");
		const co64 = child(moov, stbl, "co64");
		const chunkCount = u32(moov, full(stco ?? co64));
		const chunkOffset = (i) => stco ? u32(moov, full(stco) + 4 + i * 4) : u64(moov, full(co64) + 4 + i * 8);
		const stsc = child(moov, stbl, "stsc");
		const runs = u32(moov, full(stsc));
		const offsets = new Array(count);
		let sample = 0;
		for (let run = 0; run < runs && sample < count; run++) {
			const first = u32(moov, full(stsc) + 4 + run * 12) - 1;
			const perChunk = u32(moov, full(stsc) + 8 + run * 12);
			const next = run + 1 < runs ? u32(moov, full(stsc) + 4 + (run + 1) * 12) - 1 : chunkCount;
			for (let chunk = first; chunk < next && sample < count; chunk++) {
				let position = chunkOffset(chunk);
				for (let k = 0; k < perChunk && sample < count; k++) {
					offsets[sample] = position;
					position += sizes[sample];
					sample++;
				}
			}
		}
		const stts = child(moov, stbl, "stts");
		const dts = new Array(count);
		let time = 0;
		sample = 0;
		for (let i = 0, n = u32(moov, full(stts)); i < n; i++) {
			const repeat = u32(moov, full(stts) + 4 + i * 8);
			const delta = u32(moov, full(stts) + 8 + i * 8);
			for (let k = 0; k < repeat && sample < count; k++, sample++) {
				dts[sample] = time;
				time += delta;
			}
		}
		for (; sample < count; sample++) dts[sample] = time;
		const cto = new Array(count).fill(0);
		const ctts = child(moov, stbl, "ctts");
		if (ctts) {
			const signed = moov[ctts.start + ctts.header] === 1;
			sample = 0;
			for (let i = 0, n = u32(moov, full(ctts)); i < n; i++) {
				const repeat = u32(moov, full(ctts) + 4 + i * 8);
				const value = signed ? i32(moov, full(ctts) + 8 + i * 8) : u32(moov, full(ctts) + 8 + i * 8);
				for (let k = 0; k < repeat && sample < count; k++, sample++) cto[sample] = value;
			}
		}
		const stss = child(moov, stbl, "stss");
		const sync = stss ? new Set(Array.from({ length: u32(moov, full(stss)) }, (_, i) => u32(moov, full(stss) + 4 + i * 4) - 1)) : null;
		for (let i = 0; i < count; i++) samples.push({
			offset: offsets[i],
			size: sizes[i],
			dts: dts[i] / timescale,
			pts: (dts[i] + cto[i]) / timescale,
			key: sync === null || sync.has(i)
		});
	}
	if (fragments.length > 0) {
		const trex = boxesIn(moov, 8, moov.length).filter((box) => box.type === "mvex").flatMap((mvex) => boxesIn(moov, mvex.start + 8, mvex.start + mvex.size)).find((box) => box.type === "trex" && u32(moov, box.start + 12) === trackId);
		const defaults = trex ? {
			duration: u32(moov, trex.start + 20),
			size: u32(moov, trex.start + 24),
			flags: u32(moov, trex.start + 28)
		} : {
			duration: 0,
			size: 0,
			flags: 0
		};
		let decodeTime = 0;
		for (const fragment of fragments) {
			const bytes = fragment.bytes;
			for (const traf of boxesIn(bytes, 8, bytes.length).filter((box) => box.type === "traf")) {
				const tfhd = child(bytes, traf, "tfhd");
				if (!tfhd || u32(bytes, tfhd.start + 12) !== trackId) continue;
				const tfFlags = u32(bytes, tfhd.start + 8) & 16777215;
				let p = tfhd.start + 16;
				let base = fragment.offset;
				if (tfFlags & 1) {
					base = u64(bytes, p);
					p += 8;
				}
				if (tfFlags & 2) p += 4;
				const duration = tfFlags & 8 ? u32(bytes, (p += 4) - 4) : defaults.duration;
				const sizeDefault = tfFlags & 16 ? u32(bytes, (p += 4) - 4) : defaults.size;
				const flagsDefault = tfFlags & 32 ? u32(bytes, (p += 4) - 4) : defaults.flags;
				const tfdt = child(bytes, traf, "tfdt");
				if (tfdt) decodeTime = bytes[tfdt.start + 8] === 1 ? u64(bytes, tfdt.start + 12) : u32(bytes, tfdt.start + 12);
				for (const trun of boxesIn(bytes, traf.start + 8, traf.start + traf.size).filter((box) => box.type === "trun")) {
					const version = bytes[trun.start + 8];
					const flags = u32(bytes, trun.start + 8) & 16777215;
					const n = u32(bytes, trun.start + 12);
					let q = trun.start + 16;
					let position = base;
					if (flags & 1) {
						position = base + i32(bytes, q);
						q += 4;
					}
					let firstFlags = null;
					if (flags & 4) {
						firstFlags = u32(bytes, q);
						q += 4;
					}
					for (let i = 0; i < n; i++) {
						const sampleDuration = flags & 256 ? u32(bytes, (q += 4) - 4) : duration;
						const size = flags & 512 ? u32(bytes, (q += 4) - 4) : sizeDefault;
						const sampleFlags = flags & 1024 ? u32(bytes, (q += 4) - 4) : i === 0 && firstFlags !== null ? firstFlags : flagsDefault;
						const offsetTime = flags & 2048 ? version === 1 ? i32(bytes, (q += 4) - 4) : u32(bytes, (q += 4) - 4) : 0;
						samples.push({
							offset: position,
							size,
							dts: decodeTime / timescale,
							pts: (decodeTime + offsetTime) / timescale,
							key: (sampleFlags >> 16 & 1) === 0
						});
						position += size;
						decodeTime += sampleDuration;
					}
				}
			}
		}
	}
	return {
		codec,
		description,
		width,
		height,
		samples,
		duration: mediaDuration > 0 ? mediaDuration / timescale : 0
	};
}
const ID = {
	Segment: 408125543,
	Info: 357149030,
	TimecodeScale: 2807729,
	Duration: 17545,
	Tracks: 374648427,
	TrackEntry: 174,
	TrackNumber: 215,
	TrackType: 131,
	CodecID: 134,
	CodecPrivate: 25506,
	Video: 224,
	PixelWidth: 176,
	PixelHeight: 186,
	Cluster: 524531317,
	Timecode: 231,
	SimpleBlock: 163,
	BlockGroup: 160,
	Block: 161,
	ReferenceBlock: 251
};
const LEVEL1 = new Set([
	ID.Cluster,
	ID.Info,
	ID.Tracks,
	475249515,
	307544935,
	290298740,
	272869232,
	423732329
]);
function vint(b, i, keepMarker = false) {
	const first = b[i];
	let length = 1;
	while (length <= 8 && !(first & 128 >> length - 1)) length++;
	if (length > 8) throw new VideoError("format", "bad Matroska element");
	let value = keepMarker ? first : first & 255 >> length;
	let ones = (first & 255 >> length) === 255 >> length;
	for (let k = 1; k < length; k++) {
		value = value * 256 + b[i + k];
		if (b[i + k] !== 255) ones = false;
	}
	return {
		value,
		length,
		unknown: ones
	};
}
function uint(b, i, n) {
	let value = 0;
	for (let k = 0; k < n; k++) value = value * 256 + b[i + k];
	return value;
}
async function readMatroska(reader) {
	let scale = 1e6;
	let duration = 0;
	let videoTrack = null;
	const samples = [];
	const header = async (offset) => {
		const b = await reader.read(offset, 12);
		const id = vint(b, 0, true);
		const size = vint(b, id.length);
		return {
			id: id.value,
			data: offset + id.length + size.length,
			size: size.unknown ? Infinity : size.value
		};
	};
	const parseTracks = (b) => {
		let i = 0;
		while (i < b.length) {
			const id = vint(b, i, true);
			const size = vint(b, i + id.length);
			const start = i + id.length + size.length;
			if (id.value === ID.TrackEntry) {
				const track = {
					number: 0,
					type: 0,
					codecId: "",
					priv: void 0,
					width: 0,
					height: 0
				};
				let j = start;
				while (j < start + size.value) {
					const cid = vint(b, j, true);
					const csize = vint(b, j + cid.length);
					const cstart = j + cid.length + csize.length;
					if (cid.value === ID.TrackNumber) track.number = uint(b, cstart, csize.value);
					else if (cid.value === ID.TrackType) track.type = uint(b, cstart, csize.value);
					else if (cid.value === ID.CodecID) track.codecId = ascii(b, cstart, csize.value).replace(/\0+$/, "");
					else if (cid.value === ID.CodecPrivate) track.priv = b.slice(cstart, cstart + csize.value);
					else if (cid.value === ID.Video) {
						let k = cstart;
						while (k < cstart + csize.value) {
							const vid = vint(b, k, true);
							const vsize = vint(b, k + vid.length);
							const vstart = k + vid.length + vsize.length;
							if (vid.value === ID.PixelWidth) track.width = uint(b, vstart, vsize.value);
							if (vid.value === ID.PixelHeight) track.height = uint(b, vstart, vsize.value);
							k = vstart + vsize.value;
						}
					}
					j = cstart + csize.value;
				}
				if (track.type === 1 && videoTrack === null) videoTrack = track;
			}
			i = start + size.value;
		}
	};
	const addBlock = (data, size, b, clusterTime, simple, keyFromGroup) => {
		const track = vint(b, 0);
		if (videoTrack === null || track.value !== videoTrack.number) return;
		const relative = b[track.length] << 24 >> 16 | b[track.length + 1];
		const flags = b[track.length + 2];
		if (flags & 6) throw new VideoError("format", "laced video frames");
		const headerLength = track.length + 3;
		const time = (clusterTime + relative) * scale / 1e9;
		samples.push({
			offset: data + headerLength,
			size: size - headerLength,
			pts: time,
			dts: time,
			key: simple ? (flags & 128) !== 0 : keyFromGroup
		});
	};
	const ebml = await header(0);
	if (ebml.id !== 440786851) throw new VideoError("format", "not a Matroska file");
	const segment = await header(ebml.data + ebml.size);
	if (segment.id !== ID.Segment) throw new VideoError("format", "no Matroska segment");
	const end = Math.min(reader.size, segment.size === Infinity ? reader.size : segment.data + segment.size);
	let offset = segment.data;
	while (offset < end) {
		const element = await header(offset);
		if (element.id === ID.Info) {
			const b = await reader.read(element.data, element.size);
			let i = 0;
			while (i < b.length) {
				const id = vint(b, i, true);
				const size = vint(b, i + id.length);
				const start = i + id.length + size.length;
				if (id.value === ID.TimecodeScale) scale = uint(b, start, size.value);
				if (id.value === ID.Duration) {
					const view = new DataView(b.buffer, b.byteOffset + start, size.value);
					duration = size.value === 4 ? view.getFloat32(0) : view.getFloat64(0);
				}
				i = start + size.value;
			}
		} else if (element.id === ID.Tracks) parseTracks(await reader.read(element.data, element.size));
		else if (element.id === ID.Cluster) {
			let clusterTime = 0;
			let position = element.data;
			const clusterEnd = element.size === Infinity ? end : element.data + element.size;
			while (position < clusterEnd) {
				const item = await header(position);
				if (element.size === Infinity && LEVEL1.has(item.id)) break;
				if (item.id === ID.Timecode) clusterTime = uint(await reader.read(item.data, item.size), 0, item.size);
				else if (item.id === ID.SimpleBlock) addBlock(item.data, item.size, (await reader.read(item.data, 16)).slice(), clusterTime, true, true);
				else if (item.id === ID.BlockGroup) {
					const group = (await reader.read(item.data, item.size)).slice();
					let i = 0;
					let block = null;
					let referenced = false;
					while (i < group.length) {
						const id = vint(group, i, true);
						const size = vint(group, i + id.length);
						const start = i + id.length + size.length;
						if (id.value === ID.Block) block = {
							data: item.data + start,
							size: size.value,
							bytes: group.subarray(start, start + 16)
						};
						if (id.value === ID.ReferenceBlock) referenced = true;
						i = start + size.value;
					}
					if (block) addBlock(block.data, block.size, block.bytes, clusterTime, false, !referenced);
				}
				if (item.size === Infinity) break;
				position = item.data + item.size;
			}
			offset = position;
			continue;
		}
		if (element.size === Infinity) break;
		offset = element.data + element.size;
	}
	const track = videoTrack;
	if (track === null) throw new VideoError("format", "no video track");
	const priv = track.priv;
	let codec;
	let description;
	switch (track.codecId) {
		case "V_VP8":
			codec = "vp8";
			break;
		case "V_VP9":
			codec = "vp09.00.10.08";
			break;
		case "V_AV1":
			codec = priv && priv.length >= 4 ? codecOf(av1Entry(priv), {
				type: "av01",
				start: 0,
				header: 0,
				size: 86 + priv.length
			}).codec : "av01.0.08M.08";
			description = priv;
			break;
		case "V_MPEG4/ISO/AVC":
			if (!priv) throw new VideoError("format", "H.264 track without its configuration");
			codec = `avc1.${hex2(priv[1])}${hex2(priv[2])}${hex2(priv[3])}`;
			description = priv;
			break;
		case "V_MPEGH/ISO/HEVC":
			if (!priv) throw new VideoError("format", "HEVC track without its configuration");
			codec = codecOf(hvcEntry(priv), {
				type: "hvc1",
				start: 0,
				header: 0,
				size: 86 + priv.length
			}).codec;
			description = priv;
			break;
		default: throw new VideoError("codec", `video coded as "${track.codecId}"`);
	}
	if (duration > 0) duration = duration * scale / 1e9;
	return {
		codec,
		description,
		width: track.width,
		height: track.height,
		samples,
		duration
	};
}
function configEntry(type, priv) {
	const bytes = new Uint8Array(86 + priv.length);
	const size = 8 + priv.length;
	bytes.set([
		size >>> 24,
		size >>> 16 & 255,
		size >>> 8 & 255,
		size & 255
	], 78);
	bytes.set([...type].map((c) => c.charCodeAt(0)), 82);
	bytes.set(priv, 86);
	return bytes;
}
const av1Entry = (priv) => configEntry("av1C", priv);
const hvcEntry = (priv) => configEntry("hvcC", priv);
let cancelled = false;
const zfill = (n) => String(n).padStart(8, "0");
async function extract(file, base, cacheName, maxWidth, quality) {
	const reader = new Reader(file);
	const head = await reader.read(0, 12);
	const track = u32(head, 0) === 440786851 ? await readMatroska(reader) : [
		"ftyp",
		"moov",
		"mdat",
		"free",
		"wide",
		"skip"
	].includes(ascii(head, 4, 4)) ? await readMp4(reader) : null;
	if (track === null) throw new VideoError("format", "not an MP4, MOV, WebM or MKV file");
	if (track.samples.length === 0) throw new VideoError("format", "the video track has no frames");
	const config = {
		codec: track.codec,
		description: track.description,
		codedWidth: track.width || void 0,
		codedHeight: track.height || void 0,
		optimizeForLatency: false
	};
	if (!(await VideoDecoder.isConfigSupported(config).catch(() => ({ supported: false }))).supported) throw new VideoError("codec", `this browser can't decode ${track.codec}`);
	const decodeOrder = track.samples;
	let start = Infinity;
	let lastPts = -Infinity;
	for (const sample of decodeOrder) {
		start = Math.min(start, sample.pts);
		lastPts = Math.max(lastPts, sample.pts);
	}
	const span = lastPts - start;
	const fps = decodeOrder.length > 1 && span > 0 ? Math.round((decodeOrder.length - 1) / span * 1e3) / 1e3 : 30;
	const duration = track.duration > 0 ? track.duration : span + 1 / fps;
	const totalFrames = Math.max(1, Math.round(duration * fps));
	const width = Math.min(maxWidth, track.width || maxWidth);
	const scale = track.width > 0 ? width / track.width : 1;
	const height = Math.max(2, Math.round((track.height || width) * scale / 2) * 2);
	const canvas = new OffscreenCanvas(width, height);
	const context = canvas.getContext("2d");
	self.postMessage({
		type: "info",
		fps,
		totalFrames,
		width,
		height,
		codec: track.codec
	});
	const cache = await caches.open(cacheName);
	let written = 0;
	let lastBlob = null;
	let saving = Promise.resolve();
	let pending = 0;
	let failure = null;
	let lastProgress = 0;
	const put = async (index, blob) => {
		try {
			await cache.put(base + zfill(index) + ".jpg", new Response(blob, { headers: { "Content-Type": "image/jpeg" } }));
		} catch (error) {
			throw new VideoError("storage", String(error));
		}
	};
	const decoder = new VideoDecoder({
		output: (frame) => {
			const index = Math.round((frame.timestamp / 1e6 - start) * fps) + 1;
			context.drawImage(frame, 0, 0, width, height);
			frame.close();
			const encoded = canvas.convertToBlob({
				type: "image/jpeg",
				quality
			});
			pending++;
			saving = saving.then(async () => {
				try {
					const blob = await encoded;
					if (failure !== null || cancelled || index <= written) return;
					for (let missing = written + 1; missing < index && lastBlob !== null; missing++) await put(missing, lastBlob);
					await put(index, blob);
					lastBlob = blob;
					written = index;
					if (Date.now() - lastProgress > 250) {
						lastProgress = Date.now();
						self.postMessage({
							type: "progress",
							completedFrames: written
						});
					}
				} catch (error) {
					failure = error instanceof VideoError ? error : new VideoError("storage", String(error));
				} finally {
					pending--;
				}
			});
		},
		error: (error) => {
			failure = new VideoError("decode", String(error));
		}
	});
	decoder.configure(config);
	let first = decodeOrder.findIndex((sample) => sample.key);
	if (first < 0) first = 0;
	for (let i = first; i < decodeOrder.length; i++) {
		while ((decoder.decodeQueueSize > 8 || pending > 8) && failure === null && !cancelled) await new Promise((r) => setTimeout(r, 2));
		if (failure !== null) throw failure;
		if (cancelled) {
			decoder.close();
			return;
		}
		const sample = decodeOrder[i];
		const data = await reader.read(sample.offset, sample.size);
		decoder.decode(new EncodedVideoChunk({
			type: sample.key || i === first ? "key" : "delta",
			timestamp: Math.round(sample.pts * 1e6),
			data: data.slice()
		}));
	}
	await decoder.flush().catch((error) => {
		failure ??= new VideoError("decode", String(error));
	});
	await saving;
	decoder.close();
	if (failure !== null) throw failure;
	if (lastBlob !== null) for (let index = written + 1; index <= totalFrames; index++) await put(index, lastBlob);
	written = Math.max(written, totalFrames);
	self.postMessage({
		type: "done",
		completedFrames: written
	});
}
self.onmessage = (event) => {
	const data = event.data;
	if (data?.type === "cancel") {
		cancelled = true;
		return;
	}
	if (data?.type !== "start") return;
	extract(data.file, data.base, data.cacheName, data.maxWidth, data.quality).catch((error) => {
		const reason = error instanceof VideoError ? error.reason : "decode";
		self.postMessage({
			type: "error",
			reason,
			detail: String(error?.message ?? error)
		});
	});
};
//#endregion
