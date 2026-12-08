// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
import { t as LoggableType_default } from "./chunk/LoggableType-BV8Cdsj1.js";
import { H as isSchema, M as PROTO_PREFIX, N as STRUCT_PREFIX, _ as getEnabledKey, a as ENABLED_KEYS, f as UTILITY_KEYS, j as PHOTON_PREFIX, r as AUTONOMOUS_KEYS, u as PROGRAM_START_TIME_KEYS, y as getProgramStartTime, z as getStructuredTypeFromRaw } from "./chunk/RobotState-C9l7ZUc7.js";
import { t as CustomSchemas } from "./chunk/CustomSchemas--RrErMBV.js";
import { n as TEXT_DECODER } from "./chunk/WPILOGShared-Ci9OHzgW.js";
//#region src/hub/dataSources/wpilog/WPILOGDecoder.ts
var WPILOGDecoderRecord = class {
	entry;
	timestamp;
	data;
	dataView;
	constructor(entry, timestamp, data) {
		this.entry = entry;
		this.timestamp = timestamp;
		this.data = data;
		this.dataView = new DataView(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
	}
	getEntry() {
		return this.entry;
	}
	getTimestamp() {
		return this.timestamp;
	}
	isControl() {
		return this.entry === 0;
	}
	getControlType() {
		return this.data[0];
	}
	isStart() {
		return this.isControl() && this.data.length >= 17 && this.getControlType() === 0;
	}
	isFinish() {
		return this.isControl() && this.data.length === 5 && this.getControlType() === 1;
	}
	isSetMetadata() {
		return this.isControl() && this.data.length >= 9 && this.getControlType() === 2;
	}
	getStartData() {
		if (!this.isStart()) throw "Not a start control record";
		let stringResult;
		let entry = this.dataView.getUint32(1, true);
		stringResult = this.readInnerString(5);
		let name = stringResult.string;
		stringResult = this.readInnerString(stringResult.position);
		return {
			entry,
			name,
			type: stringResult.string,
			metadata: this.readInnerString(stringResult.position).string
		};
	}
	getFinishEntry() {
		if (!this.isFinish()) throw "Not a finish control record";
		return this.dataView.getUint32(1, true);
	}
	getSetMetadataData() {
		if (!this.isSetMetadata()) throw "Not a set metadata control record";
		return {
			entry: this.dataView.getUint32(1, true),
			metadata: this.readInnerString(5).string
		};
	}
	getRaw() {
		return new Uint8Array(this.data.buffer.slice(this.data.byteOffset, this.data.byteOffset + this.data.byteLength));
	}
	getBoolean() {
		if (this.data.length !== 1) throw "Not a boolean";
		return this.data[0] !== 0;
	}
	getInteger() {
		if (this.data.length !== 8) throw "Not an integer";
		return Number(this.dataView.getBigInt64(0, true));
	}
	getFloat() {
		if (this.data.length !== 4) throw "Not a float";
		return this.dataView.getFloat32(0, true);
	}
	getDouble() {
		if (this.data.length !== 8) throw "Not a double";
		return this.dataView.getFloat64(0, true);
	}
	getString() {
		return TEXT_DECODER.decode(this.data);
	}
	getBooleanArray() {
		let array = [];
		this.data.forEach((x) => {
			array.push(x !== 0);
		});
		return array;
	}
	getIntegerArray() {
		if (this.data.length % 8 !== 0) throw "Not an integer array";
		let array = [];
		for (let position = 0; position < this.data.length; position += 8) array.push(Number(this.dataView.getBigInt64(position, true)));
		return array;
	}
	getFloatArray() {
		if (this.data.length % 4 !== 0) throw "Not a float array";
		let array = [];
		for (let position = 0; position < this.data.length; position += 4) array.push(this.dataView.getFloat32(position, true));
		return array;
	}
	getDoubleArray() {
		if (this.data.length % 8 !== 0) throw "Not a double array";
		let array = [];
		for (let position = 0; position < this.data.length; position += 8) array.push(this.dataView.getFloat64(position, true));
		return array;
	}
	getStringArray() {
		let size = this.dataView.getUint32(0, true);
		if (size > (this.data.length - 4) / 4) throw "Not a string array";
		let array = [];
		let position = 4;
		for (let i = 0; i < size; i++) {
			let stringResult = this.readInnerString(position);
			array.push(stringResult.string);
			position = stringResult.position;
		}
		return array;
	}
	readInnerString(position) {
		let size = this.dataView.getUint32(position, true);
		let end = position + 4 + size;
		if (end > this.data.length) throw "Invalid string size";
		return {
			string: TEXT_DECODER.decode(this.data.subarray(position + 4, end)),
			position: end
		};
	}
};
var WPILOGDecoder = class {
	data;
	dataView;
	constructor(data) {
		this.data = data;
		this.dataView = new DataView(data.buffer);
	}
	isValid() {
		return this.data.length >= 12 && TEXT_DECODER.decode(this.data.subarray(0, 6)) === "WPILOG" && this.getVersion() === 256;
	}
	getVersion() {
		if (this.data.length < 12) return 0;
		return this.dataView.getUint16(6, true);
	}
	getExtraHeader() {
		if (this.data.length < 12) return "";
		let size = this.dataView.getUint32(8, true);
		return TEXT_DECODER.decode(this.data.subarray(12, 12 + size));
	}
	readVariableInteger(position, length) {
		let value = BigInt(0);
		for (let i = 0; i < Math.min(8, length); i++) {
			let byte = this.data[position + i];
			if (i === 7) {
				if ((byte & 128) !== 0) value = value - (BigInt(1) << BigInt(63));
				byte &= -129;
			}
			value |= BigInt(byte) << BigInt(i * 8);
		}
		return Number(value);
	}
	forEach(callback) {
		if (!this.isValid()) throw "Log is not valid";
		let position = 12 + this.dataView.getUint32(8, true);
		while (true) {
			let [record, size] = this.getRecordAtPosition(position);
			if (record === null) return;
			position += size;
			callback(record, position);
		}
	}
	getRecordAtPosition(position) {
		if (this.data.length < position + 4) return [null, 0];
		let entryLength = (this.data[position] & 3) + 1;
		let sizeLength = (this.data[position] >> 2 & 3) + 1;
		let timestampLength = (this.data[position] >> 4 & 7) + 1;
		let headerLength = 1 + entryLength + sizeLength + timestampLength;
		if (this.data.length < position + headerLength) return [null, 0];
		let entry = this.readVariableInteger(position + 1, entryLength);
		let size = this.readVariableInteger(position + 1 + entryLength, sizeLength);
		let timestamp = this.readVariableInteger(position + 1 + entryLength + sizeLength, timestampLength);
		if (this.data.length < position + headerLength + size || entry < 0 || size < 0) return [null, 0];
		return [new WPILOGDecoderRecord(entry, timestamp, this.data.subarray(position + headerLength, position + headerLength + size)), headerLength + size];
	}
};
//#endregion
//#region src/hub/dataSources/wpilog/indexer/wpilogIndexer.ts
const indexerName = "./wpilogIndexer.js";
async function run(data, timestampRangeCallback, recordCallback) {
	const { default: init } = await import(indexerName);
	const Module = await init();
	const bufferIn = Module._malloc(data.length);
	Module.HEAPU8.set(data, bufferIn);
	const bufferOut = Module._run(bufferIn, data.length);
	const minTimestamp = Module.HEAPF64[bufferOut / 8];
	const maxTimestamp = Module.HEAPF64[bufferOut / 8 + 1];
	timestampRangeCallback(minTimestamp, maxTimestamp);
	const recordCount = Module.HEAPU32[bufferOut / 4 + 4];
	for (let i = 0; i < recordCount; i++) {
		let entry = Module.HEAPU32[bufferOut / 4 + 5 + i * 2];
		let position = Module.HEAPU32[bufferOut / 4 + 5 + i * 2 + 1];
		recordCallback(entry, position);
	}
}
//#endregion
//#region src/hub/dataSources/wpilog/wpilogWorker.ts
let decoder = null;
const log = new Log(false);
const entryIds = {};
const entryTypes = {};
const entryStartTimes = {};
const dataRecordPositions = {};
let clearTime = null;
function sendResponse(response) {
	self.postMessage(response);
}
self.onmessage = async (event) => {
	let request = event.data;
	switch (request.type) {
		case "start":
			await start(request.data[0]);
			break;
		case "parseField":
			parseField(request.key);
			break;
	}
};
async function start(data) {
	clearTime = null;
	let lastProgressValue = 0;
	let shortLivedFieldNames = /* @__PURE__ */ new Set();
	decoder = new WPILOGDecoder(data);
	try {
		await run(data, (min, max) => {
			log.updateRangeWithTimestamp(min);
			log.updateRangeWithTimestamp(max);
		}, (entry, position) => {
			if (entry === 0) {
				let record = decoder?.getRecordAtPosition(position)[0];
				if (record !== null && record !== void 0) {
					if (record.isStart()) {
						const startData = record.getStartData();
						if (!(startData.name in dataRecordPositions) || entryTypes[startData.name] !== startData.type) dataRecordPositions[startData.name] = [];
						entryIds[startData.entry] = startData.name;
						entryTypes[startData.name] = startData.type;
						entryStartTimes[startData.entry] = record.getTimestamp();
						switch (startData.type) {
							case "boolean":
								log.createBlankField(startData.name, LoggableType_default.Boolean);
								break;
							case "int":
							case "int64":
							case "float":
							case "double":
								log.createBlankField(startData.name, LoggableType_default.Number);
								break;
							case "string":
							case "json":
								log.createBlankField(startData.name, LoggableType_default.String);
								break;
							case "boolean[]":
								log.createBlankField(startData.name, LoggableType_default.BooleanArray);
								break;
							case "int[]":
							case "int64[]":
							case "float[]":
							case "double[]":
								log.createBlankField(startData.name, LoggableType_default.NumberArray);
								break;
							case "string[]":
								log.createBlankField(startData.name, LoggableType_default.StringArray);
								break;
							default:
								log.createBlankField(startData.name, LoggableType_default.Raw);
								let schemaType = getStructuredTypeFromRaw(startData.type);
								if (schemaType !== null) log.setStructuredType(startData.name, schemaType);
								break;
						}
						log.setWpilibType(startData.name, startData.type);
						log.setMetadataString(startData.name, startData.metadata);
					} else if (record.isFinish()) {
						let entry = record.getFinishEntry();
						if (record.getTimestamp() - entryStartTimes[entry] < 1e6) {
							shortLivedFieldNames.add(entryIds[entry]);
							log.deleteField(entryIds[entry]);
							delete entryIds[entry];
							delete entryStartTimes[entry];
						}
					} else if (record.isSetMetadata()) {
						let setMetadataData = record.getSetMetadataData();
						if (setMetadataData.entry in entryIds) log.setMetadataString(entryIds[setMetadataData.entry], setMetadataData.metadata);
					}
				}
			} else if (entry in entryIds) {
				let key = entryIds[entry];
				if (key in dataRecordPositions) dataRecordPositions[key].push(position);
			}
			let progress = position / data.byteLength;
			if (progress - lastProgressValue > .01) {
				lastProgressValue = progress;
				sendResponse({
					type: "progress",
					value: progress
				});
			}
		});
	} catch (exception) {
		console.error(exception);
		sendResponse({ type: "failed" });
		return;
	}
	if (shortLivedFieldNames.size > 0) console.warn("Ignoring short-lived WPILOG entries:", [...shortLivedFieldNames].toSorted());
	log.getFieldKeys().forEach((key) => {
		if (isSchema(key)) parseField(key, true);
	});
	const ALL_EAGER_KEYS = [
		...ENABLED_KEYS,
		...AUTONOMOUS_KEYS,
		...UTILITY_KEYS,
		...PROGRAM_START_TIME_KEYS
	];
	log.getFieldKeys().forEach((key) => {
		if (ALL_EAGER_KEYS.some((eagerKey) => eagerKey.startsWith(key + "/") || eagerKey === key)) parseField(key, true);
	});
	let enabledKey = getEnabledKey(log);
	if (enabledKey !== void 0) parseField(enabledKey, true);
	clearTime = getProgramStartTime(log);
	if (clearTime !== null) log.clearBeforeTime(clearTime);
	log.getChangedFields();
	sendResponse({
		type: "initial",
		log: log.toSerialized(),
		isPartial: true
	});
}
function parseField(key, skipMessage = false) {
	if (!(key in entryTypes)) {
		if (key.startsWith("/")) key = key.slice(1);
		if (!(key in entryTypes)) {
			console.warn("Unavailable key requested for parsing:", key);
			return;
		}
	}
	if (key in dataRecordPositions) {
		const type = entryTypes[key];
		dataRecordPositions[key].forEach((position) => {
			const [record, _] = decoder.getRecordAtPosition(position);
			if (record === null) return;
			let timestamp = record.getTimestamp() / 1e6;
			try {
				switch (type) {
					case "boolean":
						log.putBoolean(key, timestamp, record.getBoolean());
						break;
					case "int":
					case "int64":
						log.putNumber(key, timestamp, record.getInteger());
						break;
					case "float":
						log.putNumber(key, timestamp, record.getFloat());
						break;
					case "double":
						log.putNumber(key, timestamp, record.getDouble());
						break;
					case "string":
						log.putString(key, timestamp, record.getString());
						break;
					case "boolean[]":
						log.putBooleanArray(key, timestamp, record.getBooleanArray());
						break;
					case "int[]":
					case "int64[]":
						log.putNumberArray(key, timestamp, record.getIntegerArray());
						break;
					case "float[]":
						log.putNumberArray(key, timestamp, record.getFloatArray());
						break;
					case "double[]":
						log.putNumberArray(key, timestamp, record.getDoubleArray());
						break;
					case "string[]":
						log.putStringArray(key, timestamp, record.getStringArray());
						break;
					case "json":
						log.putJSON(key, timestamp, record.getString());
						break;
					case "msgpack":
						log.putMsgpack(key, timestamp, record.getRaw());
						break;
					default:
						if (type.startsWith("struct:")) {
							let schemaType = type.split(STRUCT_PREFIX)[1];
							if (schemaType.endsWith("[]")) log.putStruct(key, timestamp, record.getRaw(), schemaType.slice(0, -2), true);
							else log.putStruct(key, timestamp, record.getRaw(), schemaType, false);
						} else if (type.startsWith("photonstruct:")) {
							let schemaType = type.split(PHOTON_PREFIX)[1];
							log.putPhotonStruct(key, timestamp, record.getRaw(), schemaType);
						} else if (type.startsWith("proto:")) {
							let schemaType = type.split(PROTO_PREFIX)[1];
							log.putProto(key, timestamp, record.getRaw(), schemaType);
						} else {
							log.putRaw(key, timestamp, record.getRaw());
							if (CustomSchemas.has(type)) {
								try {
									CustomSchemas.get(type)(log, key, timestamp, record.getRaw());
								} catch {
									console.error("Failed to decode custom schema \"" + type + "\"");
								}
								log.setGeneratedParent(key);
							}
						}
						break;
				}
			} catch (error) {
				console.error("Failed to decode WPILOG record:", error);
			}
		});
		delete dataRecordPositions[key];
	}
	if (clearTime !== null) log.clearBeforeTime(clearTime);
	let fieldData = [];
	let hasRoot = false;
	log.getChangedFields().forEach((childKey) => {
		let serialized = log.getField(childKey).toSerialized();
		if (childKey === key) hasRoot = true;
		fieldData.push({
			key: childKey,
			data: serialized,
			generatedParent: log.isGeneratedParent(childKey)
		});
	});
	if (!hasRoot) {
		let field = log.getField(key);
		if (field !== null) fieldData.push({
			key,
			data: field.toSerialized(),
			generatedParent: log.isGeneratedParent(key)
		});
	}
	if (!skipMessage) sendResponse({
		type: "fields",
		fields: fieldData
	});
}
//#endregion
