// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Units } from "./units-BF5kJkqA.js";
import { S as upperBound, g as lowerBound, n as arraysEqual, o as checkArrayType } from "./util-BgHlotQN.js";
import { t as LoggableType_default } from "./LoggableType-BV8Cdsj1.js";
import { B as isChildLog, G as ProtoDecoder, N as STRUCT_PREFIX, O as logValuesEqual, P as applyKeyPrefix, R as getSchemaType, W as splitLogKey, b as getRobotStateRanges, j as PHOTON_PREFIX, p as getAutonomousData, w as TYPE_KEY, x as getUtilityData } from "./RobotState-C9l7ZUc7.js";
//#region node_modules/@msgpack/msgpack/dist.es5+esm/utils/utf8.mjs
function utf8Count(str) {
	var strLength = str.length;
	var byteLength = 0;
	var pos = 0;
	while (pos < strLength) {
		var value = str.charCodeAt(pos++);
		if ((value & 4294967168) === 0) {
			byteLength++;
			continue;
		} else if ((value & 4294965248) === 0) byteLength += 2;
		else {
			if (value >= 55296 && value <= 56319) {
				if (pos < strLength) {
					var extra = str.charCodeAt(pos);
					if ((extra & 64512) === 56320) {
						++pos;
						value = ((value & 1023) << 10) + (extra & 1023) + 65536;
					}
				}
			}
			if ((value & 4294901760) === 0) byteLength += 3;
			else byteLength += 4;
		}
	}
	return byteLength;
}
function utf8EncodeJs(str, output, outputOffset) {
	var strLength = str.length;
	var offset = outputOffset;
	var pos = 0;
	while (pos < strLength) {
		var value = str.charCodeAt(pos++);
		if ((value & 4294967168) === 0) {
			output[offset++] = value;
			continue;
		} else if ((value & 4294965248) === 0) output[offset++] = value >> 6 & 31 | 192;
		else {
			if (value >= 55296 && value <= 56319) {
				if (pos < strLength) {
					var extra = str.charCodeAt(pos);
					if ((extra & 64512) === 56320) {
						++pos;
						value = ((value & 1023) << 10) + (extra & 1023) + 65536;
					}
				}
			}
			if ((value & 4294901760) === 0) {
				output[offset++] = value >> 12 & 15 | 224;
				output[offset++] = value >> 6 & 63 | 128;
			} else {
				output[offset++] = value >> 18 & 7 | 240;
				output[offset++] = value >> 12 & 63 | 128;
				output[offset++] = value >> 6 & 63 | 128;
			}
		}
		output[offset++] = value & 63 | 128;
	}
}
var sharedTextEncoder = new TextEncoder();
var TEXT_ENCODER_THRESHOLD = 50;
function utf8EncodeTE(str, output, outputOffset) {
	sharedTextEncoder.encodeInto(str, output.subarray(outputOffset));
}
function utf8Encode(str, output, outputOffset) {
	if (str.length > TEXT_ENCODER_THRESHOLD) utf8EncodeTE(str, output, outputOffset);
	else utf8EncodeJs(str, output, outputOffset);
}
var CHUNK_SIZE = 4096;
function utf8DecodeJs(bytes, inputOffset, byteLength) {
	var offset = inputOffset;
	var end = offset + byteLength;
	var units = [];
	var result = "";
	while (offset < end) {
		var byte1 = bytes[offset++];
		if ((byte1 & 128) === 0) units.push(byte1);
		else if ((byte1 & 224) === 192) {
			var byte2 = bytes[offset++] & 63;
			units.push((byte1 & 31) << 6 | byte2);
		} else if ((byte1 & 240) === 224) {
			var byte2 = bytes[offset++] & 63;
			var byte3 = bytes[offset++] & 63;
			units.push((byte1 & 31) << 12 | byte2 << 6 | byte3);
		} else if ((byte1 & 248) === 240) {
			var byte2 = bytes[offset++] & 63;
			var byte3 = bytes[offset++] & 63;
			var byte4 = bytes[offset++] & 63;
			var unit = (byte1 & 7) << 18 | byte2 << 12 | byte3 << 6 | byte4;
			if (unit > 65535) {
				unit -= 65536;
				units.push(unit >>> 10 & 1023 | 55296);
				unit = 56320 | unit & 1023;
			}
			units.push(unit);
		} else units.push(byte1);
		if (units.length >= CHUNK_SIZE) {
			result += String.fromCharCode.apply(String, units);
			units.length = 0;
		}
	}
	if (units.length > 0) result += String.fromCharCode.apply(String, units);
	return result;
}
var sharedTextDecoder = new TextDecoder();
var TEXT_DECODER_THRESHOLD = 200;
function utf8DecodeTD(bytes, inputOffset, byteLength) {
	var stringBytes = bytes.subarray(inputOffset, inputOffset + byteLength);
	return sharedTextDecoder.decode(stringBytes);
}
function utf8Decode(bytes, inputOffset, byteLength) {
	if (byteLength > TEXT_DECODER_THRESHOLD) return utf8DecodeTD(bytes, inputOffset, byteLength);
	else return utf8DecodeJs(bytes, inputOffset, byteLength);
}
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/ExtData.mjs
var ExtData = function() {
	function ExtData(type, data) {
		this.type = type;
		this.data = data;
	}
	return ExtData;
}();
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/DecodeError.mjs
var __extends = this && this.__extends || (function() {
	var extendStatics = function(d, b) {
		extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
			d.__proto__ = b;
		} || function(d, b) {
			for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
		};
		return extendStatics(d, b);
	};
	return function(d, b) {
		if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
		extendStatics(d, b);
		function __() {
			this.constructor = d;
		}
		d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	};
})();
var DecodeError = function(_super) {
	__extends(DecodeError, _super);
	function DecodeError(message) {
		var _this = _super.call(this, message) || this;
		var proto = Object.create(DecodeError.prototype);
		Object.setPrototypeOf(_this, proto);
		Object.defineProperty(_this, "name", {
			configurable: true,
			enumerable: false,
			value: DecodeError.name
		});
		return _this;
	}
	return DecodeError;
}(Error);
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/utils/int.mjs
var UINT32_MAX = 4294967295;
function setUint64(view, offset, value) {
	var high = value / 4294967296;
	var low = value;
	view.setUint32(offset, high);
	view.setUint32(offset + 4, low);
}
function setInt64(view, offset, value) {
	var high = Math.floor(value / 4294967296);
	var low = value;
	view.setUint32(offset, high);
	view.setUint32(offset + 4, low);
}
function getInt64(view, offset) {
	var high = view.getInt32(offset);
	var low = view.getUint32(offset + 4);
	return high * 4294967296 + low;
}
function getUint64(view, offset) {
	var high = view.getUint32(offset);
	var low = view.getUint32(offset + 4);
	return high * 4294967296 + low;
}
var TIMESTAMP32_MAX_SEC = 4294967295;
var TIMESTAMP64_MAX_SEC = 17179869183;
function encodeTimeSpecToTimestamp(_a) {
	var sec = _a.sec, nsec = _a.nsec;
	if (sec >= 0 && nsec >= 0 && sec <= TIMESTAMP64_MAX_SEC) if (nsec === 0 && sec <= TIMESTAMP32_MAX_SEC) {
		var rv = new Uint8Array(4);
		var view = new DataView(rv.buffer);
		view.setUint32(0, sec);
		return rv;
	} else {
		var secHigh = sec / 4294967296;
		var secLow = sec & 4294967295;
		var rv = new Uint8Array(8);
		var view = new DataView(rv.buffer);
		view.setUint32(0, nsec << 2 | secHigh & 3);
		view.setUint32(4, secLow);
		return rv;
	}
	else {
		var rv = new Uint8Array(12);
		var view = new DataView(rv.buffer);
		view.setUint32(0, nsec);
		setInt64(view, 4, sec);
		return rv;
	}
}
function encodeDateToTimeSpec(date) {
	var msec = date.getTime();
	var sec = Math.floor(msec / 1e3);
	var nsec = (msec - sec * 1e3) * 1e6;
	var nsecInSec = Math.floor(nsec / 1e9);
	return {
		sec: sec + nsecInSec,
		nsec: nsec - nsecInSec * 1e9
	};
}
function encodeTimestampExtension(object) {
	if (object instanceof Date) return encodeTimeSpecToTimestamp(encodeDateToTimeSpec(object));
	else return null;
}
function decodeTimestampToTimeSpec(data) {
	var view = new DataView(data.buffer, data.byteOffset, data.byteLength);
	switch (data.byteLength) {
		case 4:
			var sec = view.getUint32(0);
			var nsec = 0;
			return {
				sec,
				nsec
			};
		case 8:
			var nsec30AndSecHigh2 = view.getUint32(0);
			var secLow32 = view.getUint32(4);
			var sec = (nsec30AndSecHigh2 & 3) * 4294967296 + secLow32;
			var nsec = nsec30AndSecHigh2 >>> 2;
			return {
				sec,
				nsec
			};
		case 12:
			var sec = getInt64(view, 4);
			var nsec = view.getUint32(0);
			return {
				sec,
				nsec
			};
		default: throw new DecodeError("Unrecognized data size for timestamp (expected 4, 8, or 12): ".concat(data.length));
	}
}
function decodeTimestampExtension(data) {
	var timeSpec = decodeTimestampToTimeSpec(data);
	return /* @__PURE__ */ new Date(timeSpec.sec * 1e3 + timeSpec.nsec / 1e6);
}
var timestampExtension = {
	type: -1,
	encode: encodeTimestampExtension,
	decode: decodeTimestampExtension
};
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/ExtensionCodec.mjs
var ExtensionCodec = function() {
	function ExtensionCodec() {
		this.builtInEncoders = [];
		this.builtInDecoders = [];
		this.encoders = [];
		this.decoders = [];
		this.register(timestampExtension);
	}
	ExtensionCodec.prototype.register = function(_a) {
		var type = _a.type, encode = _a.encode, decode = _a.decode;
		if (type >= 0) {
			this.encoders[type] = encode;
			this.decoders[type] = decode;
		} else {
			var index = 1 + type;
			this.builtInEncoders[index] = encode;
			this.builtInDecoders[index] = decode;
		}
	};
	ExtensionCodec.prototype.tryToEncode = function(object, context) {
		for (var i = 0; i < this.builtInEncoders.length; i++) {
			var encodeExt = this.builtInEncoders[i];
			if (encodeExt != null) {
				var data = encodeExt(object, context);
				if (data != null) {
					var type = -1 - i;
					return new ExtData(type, data);
				}
			}
		}
		for (var i = 0; i < this.encoders.length; i++) {
			var encodeExt = this.encoders[i];
			if (encodeExt != null) {
				var data = encodeExt(object, context);
				if (data != null) {
					var type = i;
					return new ExtData(type, data);
				}
			}
		}
		if (object instanceof ExtData) return object;
		return null;
	};
	ExtensionCodec.prototype.decode = function(data, type, context) {
		var decodeExt = type < 0 ? this.builtInDecoders[-1 - type] : this.decoders[type];
		if (decodeExt) return decodeExt(data, type, context);
		else return new ExtData(type, data);
	};
	ExtensionCodec.defaultCodec = new ExtensionCodec();
	return ExtensionCodec;
}();
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/utils/typedArrays.mjs
function ensureUint8Array(buffer) {
	if (buffer instanceof Uint8Array) return buffer;
	else if (ArrayBuffer.isView(buffer)) return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
	else if (buffer instanceof ArrayBuffer) return new Uint8Array(buffer);
	else return Uint8Array.from(buffer);
}
function createDataView(buffer) {
	if (buffer instanceof ArrayBuffer) return new DataView(buffer);
	var bufferView = ensureUint8Array(buffer);
	return new DataView(bufferView.buffer, bufferView.byteOffset, bufferView.byteLength);
}
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/utils/prettyByte.mjs
function prettyByte(byte) {
	return "".concat(byte < 0 ? "-" : "", "0x").concat(Math.abs(byte).toString(16).padStart(2, "0"));
}
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/CachedKeyDecoder.mjs
var DEFAULT_MAX_KEY_LENGTH = 16;
var DEFAULT_MAX_LENGTH_PER_KEY = 16;
var CachedKeyDecoder = function() {
	function CachedKeyDecoder(maxKeyLength, maxLengthPerKey) {
		if (maxKeyLength === void 0) maxKeyLength = DEFAULT_MAX_KEY_LENGTH;
		if (maxLengthPerKey === void 0) maxLengthPerKey = DEFAULT_MAX_LENGTH_PER_KEY;
		this.maxKeyLength = maxKeyLength;
		this.maxLengthPerKey = maxLengthPerKey;
		this.hit = 0;
		this.miss = 0;
		this.caches = [];
		for (var i = 0; i < this.maxKeyLength; i++) this.caches.push([]);
	}
	CachedKeyDecoder.prototype.canBeCached = function(byteLength) {
		return byteLength > 0 && byteLength <= this.maxKeyLength;
	};
	CachedKeyDecoder.prototype.find = function(bytes, inputOffset, byteLength) {
		var records = this.caches[byteLength - 1];
		FIND_CHUNK: for (var _i = 0, records_1 = records; _i < records_1.length; _i++) {
			var record = records_1[_i];
			var recordBytes = record.bytes;
			for (var j = 0; j < byteLength; j++) if (recordBytes[j] !== bytes[inputOffset + j]) continue FIND_CHUNK;
			return record.str;
		}
		return null;
	};
	CachedKeyDecoder.prototype.store = function(bytes, value) {
		var records = this.caches[bytes.length - 1];
		var record = {
			bytes,
			str: value
		};
		if (records.length >= this.maxLengthPerKey) records[Math.random() * records.length | 0] = record;
		else records.push(record);
	};
	CachedKeyDecoder.prototype.decode = function(bytes, inputOffset, byteLength) {
		var cachedValue = this.find(bytes, inputOffset, byteLength);
		if (cachedValue != null) {
			this.hit++;
			return cachedValue;
		}
		this.miss++;
		var str = utf8DecodeJs(bytes, inputOffset, byteLength);
		var slicedCopyOfBytes = Uint8Array.prototype.slice.call(bytes, inputOffset, inputOffset + byteLength);
		this.store(slicedCopyOfBytes, str);
		return str;
	};
	return CachedKeyDecoder;
}();
//#endregion
//#region node_modules/@msgpack/msgpack/dist.es5+esm/Decoder.mjs
var __awaiter = this && this.__awaiter || function(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
};
var __generator = this && this.__generator || function(thisArg, body) {
	var _ = {
		label: 0,
		sent: function() {
			if (t[0] & 1) throw t[1];
			return t[1];
		},
		trys: [],
		ops: []
	}, f, y, t, g;
	return g = {
		next: verb(0),
		"throw": verb(1),
		"return": verb(2)
	}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
		return this;
	}), g;
	function verb(n) {
		return function(v) {
			return step([n, v]);
		};
	}
	function step(op) {
		if (f) throw new TypeError("Generator is already executing.");
		while (g && (g = 0, op[0] && (_ = 0)), _) try {
			if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
			if (y = 0, t) op = [op[0] & 2, t.value];
			switch (op[0]) {
				case 0:
				case 1:
					t = op;
					break;
				case 4:
					_.label++;
					return {
						value: op[1],
						done: false
					};
				case 5:
					_.label++;
					y = op[1];
					op = [0];
					continue;
				case 7:
					op = _.ops.pop();
					_.trys.pop();
					continue;
				default:
					if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
						_ = 0;
						continue;
					}
					if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
						_.label = op[1];
						break;
					}
					if (op[0] === 6 && _.label < t[1]) {
						_.label = t[1];
						t = op;
						break;
					}
					if (t && _.label < t[2]) {
						_.label = t[2];
						_.ops.push(op);
						break;
					}
					if (t[2]) _.ops.pop();
					_.trys.pop();
					continue;
			}
			op = body.call(thisArg, _);
		} catch (e) {
			op = [6, e];
			y = 0;
		} finally {
			f = t = 0;
		}
		if (op[0] & 5) throw op[1];
		return {
			value: op[0] ? op[1] : void 0,
			done: true
		};
	}
};
var __asyncValues = this && this.__asyncValues || function(o) {
	if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
	var m = o[Symbol.asyncIterator], i;
	return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
		return this;
	}, i);
	function verb(n) {
		i[n] = o[n] && function(v) {
			return new Promise(function(resolve, reject) {
				v = o[n](v), settle(resolve, reject, v.done, v.value);
			});
		};
	}
	function settle(resolve, reject, d, v) {
		Promise.resolve(v).then(function(v) {
			resolve({
				value: v,
				done: d
			});
		}, reject);
	}
};
var __await = this && this.__await || function(v) {
	return this instanceof __await ? (this.v = v, this) : new __await(v);
};
var __asyncGenerator = this && this.__asyncGenerator || function(thisArg, _arguments, generator) {
	if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
	var g = generator.apply(thisArg, _arguments || []), i, q = [];
	return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
		return this;
	}, i;
	function verb(n) {
		if (g[n]) i[n] = function(v) {
			return new Promise(function(a, b) {
				q.push([
					n,
					v,
					a,
					b
				]) > 1 || resume(n, v);
			});
		};
	}
	function resume(n, v) {
		try {
			step(g[n](v));
		} catch (e) {
			settle(q[0][3], e);
		}
	}
	function step(r) {
		r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
	}
	function fulfill(value) {
		resume("next", value);
	}
	function reject(value) {
		resume("throw", value);
	}
	function settle(f, v) {
		if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
	}
};
var STATE_ARRAY = "array";
var STATE_MAP_KEY = "map_key";
var STATE_MAP_VALUE = "map_value";
var isValidMapKeyType = function(key) {
	return typeof key === "string" || typeof key === "number";
};
var HEAD_BYTE_REQUIRED = -1;
var EMPTY_VIEW = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0));
var EMPTY_BYTES = new Uint8Array(EMPTY_VIEW.buffer);
try {
	EMPTY_VIEW.getInt8(0);
} catch (e) {
	if (!(e instanceof RangeError)) throw new Error("This module is not supported in the current JavaScript engine because DataView does not throw RangeError on out-of-bounds access");
}
var DataViewIndexOutOfBoundsError = RangeError;
var MORE_DATA = new DataViewIndexOutOfBoundsError("Insufficient data");
var sharedCachedKeyDecoder = new CachedKeyDecoder();
var Decoder = function() {
	function Decoder(options) {
		var _a, _b, _c, _d, _e, _f, _g;
		this.totalPos = 0;
		this.pos = 0;
		this.view = EMPTY_VIEW;
		this.bytes = EMPTY_BYTES;
		this.headByte = HEAD_BYTE_REQUIRED;
		this.stack = [];
		this.extensionCodec = (_a = options === null || options === void 0 ? void 0 : options.extensionCodec) !== null && _a !== void 0 ? _a : ExtensionCodec.defaultCodec;
		this.context = options === null || options === void 0 ? void 0 : options.context;
		this.useBigInt64 = (_b = options === null || options === void 0 ? void 0 : options.useBigInt64) !== null && _b !== void 0 ? _b : false;
		this.maxStrLength = (_c = options === null || options === void 0 ? void 0 : options.maxStrLength) !== null && _c !== void 0 ? _c : UINT32_MAX;
		this.maxBinLength = (_d = options === null || options === void 0 ? void 0 : options.maxBinLength) !== null && _d !== void 0 ? _d : UINT32_MAX;
		this.maxArrayLength = (_e = options === null || options === void 0 ? void 0 : options.maxArrayLength) !== null && _e !== void 0 ? _e : UINT32_MAX;
		this.maxMapLength = (_f = options === null || options === void 0 ? void 0 : options.maxMapLength) !== null && _f !== void 0 ? _f : UINT32_MAX;
		this.maxExtLength = (_g = options === null || options === void 0 ? void 0 : options.maxExtLength) !== null && _g !== void 0 ? _g : UINT32_MAX;
		this.keyDecoder = (options === null || options === void 0 ? void 0 : options.keyDecoder) !== void 0 ? options.keyDecoder : sharedCachedKeyDecoder;
	}
	Decoder.prototype.reinitializeState = function() {
		this.totalPos = 0;
		this.headByte = HEAD_BYTE_REQUIRED;
		this.stack.length = 0;
	};
	Decoder.prototype.setBuffer = function(buffer) {
		this.bytes = ensureUint8Array(buffer);
		this.view = createDataView(this.bytes);
		this.pos = 0;
	};
	Decoder.prototype.appendBuffer = function(buffer) {
		if (this.headByte === HEAD_BYTE_REQUIRED && !this.hasRemaining(1)) this.setBuffer(buffer);
		else {
			var remainingData = this.bytes.subarray(this.pos);
			var newData = ensureUint8Array(buffer);
			var newBuffer = new Uint8Array(remainingData.length + newData.length);
			newBuffer.set(remainingData);
			newBuffer.set(newData, remainingData.length);
			this.setBuffer(newBuffer);
		}
	};
	Decoder.prototype.hasRemaining = function(size) {
		return this.view.byteLength - this.pos >= size;
	};
	Decoder.prototype.createExtraByteError = function(posToShow) {
		var _a = this, view = _a.view, pos = _a.pos;
		return new RangeError("Extra ".concat(view.byteLength - pos, " of ").concat(view.byteLength, " byte(s) found at buffer[").concat(posToShow, "]"));
	};
	Decoder.prototype.decode = function(buffer) {
		this.reinitializeState();
		this.setBuffer(buffer);
		var object = this.doDecodeSync();
		if (this.hasRemaining(1)) throw this.createExtraByteError(this.pos);
		return object;
	};
	Decoder.prototype.decodeMulti = function(buffer) {
		return __generator(this, function(_a) {
			switch (_a.label) {
				case 0:
					this.reinitializeState();
					this.setBuffer(buffer);
					_a.label = 1;
				case 1:
					if (!this.hasRemaining(1)) return [3, 3];
					return [4, this.doDecodeSync()];
				case 2:
					_a.sent();
					return [3, 1];
				case 3: return [2];
			}
		});
	};
	Decoder.prototype.decodeAsync = function(stream) {
		var _a, stream_1, stream_1_1;
		var _b, e_1, _c, _d;
		return __awaiter(this, void 0, void 0, function() {
			var decoded, object, buffer, e_1_1, _e, headByte, pos, totalPos;
			return __generator(this, function(_f) {
				switch (_f.label) {
					case 0:
						decoded = false;
						_f.label = 1;
					case 1:
						_f.trys.push([
							1,
							6,
							7,
							12
						]);
						_a = true, stream_1 = __asyncValues(stream);
						_f.label = 2;
					case 2: return [4, stream_1.next()];
					case 3:
						if (!(stream_1_1 = _f.sent(), _b = stream_1_1.done, !_b)) return [3, 5];
						_d = stream_1_1.value;
						_a = false;
						try {
							buffer = _d;
							if (decoded) throw this.createExtraByteError(this.totalPos);
							this.appendBuffer(buffer);
							try {
								object = this.doDecodeSync();
								decoded = true;
							} catch (e) {
								if (!(e instanceof DataViewIndexOutOfBoundsError)) throw e;
							}
							this.totalPos += this.pos;
						} finally {
							_a = true;
						}
						_f.label = 4;
					case 4: return [3, 2];
					case 5: return [3, 12];
					case 6:
						e_1_1 = _f.sent();
						e_1 = { error: e_1_1 };
						return [3, 12];
					case 7:
						_f.trys.push([
							7,
							,
							10,
							11
						]);
						if (!(!_a && !_b && (_c = stream_1.return))) return [3, 9];
						return [4, _c.call(stream_1)];
					case 8:
						_f.sent();
						_f.label = 9;
					case 9: return [3, 11];
					case 10:
						if (e_1) throw e_1.error;
						return [7];
					case 11: return [7];
					case 12:
						if (decoded) {
							if (this.hasRemaining(1)) throw this.createExtraByteError(this.totalPos);
							return [2, object];
						}
						_e = this, headByte = _e.headByte, pos = _e.pos, totalPos = _e.totalPos;
						throw new RangeError("Insufficient data in parsing ".concat(prettyByte(headByte), " at ").concat(totalPos, " (").concat(pos, " in the current buffer)"));
				}
			});
		});
	};
	Decoder.prototype.decodeArrayStream = function(stream) {
		return this.decodeMultiAsync(stream, true);
	};
	Decoder.prototype.decodeStream = function(stream) {
		return this.decodeMultiAsync(stream, false);
	};
	Decoder.prototype.decodeMultiAsync = function(stream, isArray) {
		return __asyncGenerator(this, arguments, function decodeMultiAsync_1() {
			var isArrayHeaderRequired, arrayItemsLeft, _a, stream_2, stream_2_1, buffer, e_2, e_3_1;
			var _b, e_3, _c, _d;
			return __generator(this, function(_e) {
				switch (_e.label) {
					case 0:
						isArrayHeaderRequired = isArray;
						arrayItemsLeft = -1;
						_e.label = 1;
					case 1:
						_e.trys.push([
							1,
							15,
							16,
							21
						]);
						_a = true, stream_2 = __asyncValues(stream);
						_e.label = 2;
					case 2: return [4, __await(stream_2.next())];
					case 3:
						if (!(stream_2_1 = _e.sent(), _b = stream_2_1.done, !_b)) return [3, 14];
						_d = stream_2_1.value;
						_a = false;
						_e.label = 4;
					case 4:
						_e.trys.push([
							4,
							,
							12,
							13
						]);
						buffer = _d;
						if (isArray && arrayItemsLeft === 0) throw this.createExtraByteError(this.totalPos);
						this.appendBuffer(buffer);
						if (isArrayHeaderRequired) {
							arrayItemsLeft = this.readArraySize();
							isArrayHeaderRequired = false;
							this.complete();
						}
						_e.label = 5;
					case 5:
						_e.trys.push([
							5,
							10,
							,
							11
						]);
						_e.label = 6;
					case 6: return [4, __await(this.doDecodeSync())];
					case 7: return [4, _e.sent()];
					case 8:
						_e.sent();
						if (--arrayItemsLeft === 0) return [3, 9];
						return [3, 6];
					case 9: return [3, 11];
					case 10:
						e_2 = _e.sent();
						if (!(e_2 instanceof DataViewIndexOutOfBoundsError)) throw e_2;
						return [3, 11];
					case 11:
						this.totalPos += this.pos;
						return [3, 13];
					case 12:
						_a = true;
						return [7];
					case 13: return [3, 2];
					case 14: return [3, 21];
					case 15:
						e_3_1 = _e.sent();
						e_3 = { error: e_3_1 };
						return [3, 21];
					case 16:
						_e.trys.push([
							16,
							,
							19,
							20
						]);
						if (!(!_a && !_b && (_c = stream_2.return))) return [3, 18];
						return [4, __await(_c.call(stream_2))];
					case 17:
						_e.sent();
						_e.label = 18;
					case 18: return [3, 20];
					case 19:
						if (e_3) throw e_3.error;
						return [7];
					case 20: return [7];
					case 21: return [2];
				}
			});
		});
	};
	Decoder.prototype.doDecodeSync = function() {
		DECODE: while (true) {
			var headByte = this.readHeadByte();
			var object = void 0;
			if (headByte >= 224) object = headByte - 256;
			else if (headByte < 192) if (headByte < 128) object = headByte;
			else if (headByte < 144) {
				var size = headByte - 128;
				if (size !== 0) {
					this.pushMapState(size);
					this.complete();
					continue DECODE;
				} else object = {};
			} else if (headByte < 160) {
				var size = headByte - 144;
				if (size !== 0) {
					this.pushArrayState(size);
					this.complete();
					continue DECODE;
				} else object = [];
			} else {
				var byteLength = headByte - 160;
				object = this.decodeUtf8String(byteLength, 0);
			}
			else if (headByte === 192) object = null;
			else if (headByte === 194) object = false;
			else if (headByte === 195) object = true;
			else if (headByte === 202) object = this.readF32();
			else if (headByte === 203) object = this.readF64();
			else if (headByte === 204) object = this.readU8();
			else if (headByte === 205) object = this.readU16();
			else if (headByte === 206) object = this.readU32();
			else if (headByte === 207) if (this.useBigInt64) object = this.readU64AsBigInt();
			else object = this.readU64();
			else if (headByte === 208) object = this.readI8();
			else if (headByte === 209) object = this.readI16();
			else if (headByte === 210) object = this.readI32();
			else if (headByte === 211) if (this.useBigInt64) object = this.readI64AsBigInt();
			else object = this.readI64();
			else if (headByte === 217) {
				var byteLength = this.lookU8();
				object = this.decodeUtf8String(byteLength, 1);
			} else if (headByte === 218) {
				var byteLength = this.lookU16();
				object = this.decodeUtf8String(byteLength, 2);
			} else if (headByte === 219) {
				var byteLength = this.lookU32();
				object = this.decodeUtf8String(byteLength, 4);
			} else if (headByte === 220) {
				var size = this.readU16();
				if (size !== 0) {
					this.pushArrayState(size);
					this.complete();
					continue DECODE;
				} else object = [];
			} else if (headByte === 221) {
				var size = this.readU32();
				if (size !== 0) {
					this.pushArrayState(size);
					this.complete();
					continue DECODE;
				} else object = [];
			} else if (headByte === 222) {
				var size = this.readU16();
				if (size !== 0) {
					this.pushMapState(size);
					this.complete();
					continue DECODE;
				} else object = {};
			} else if (headByte === 223) {
				var size = this.readU32();
				if (size !== 0) {
					this.pushMapState(size);
					this.complete();
					continue DECODE;
				} else object = {};
			} else if (headByte === 196) {
				var size = this.lookU8();
				object = this.decodeBinary(size, 1);
			} else if (headByte === 197) {
				var size = this.lookU16();
				object = this.decodeBinary(size, 2);
			} else if (headByte === 198) {
				var size = this.lookU32();
				object = this.decodeBinary(size, 4);
			} else if (headByte === 212) object = this.decodeExtension(1, 0);
			else if (headByte === 213) object = this.decodeExtension(2, 0);
			else if (headByte === 214) object = this.decodeExtension(4, 0);
			else if (headByte === 215) object = this.decodeExtension(8, 0);
			else if (headByte === 216) object = this.decodeExtension(16, 0);
			else if (headByte === 199) {
				var size = this.lookU8();
				object = this.decodeExtension(size, 1);
			} else if (headByte === 200) {
				var size = this.lookU16();
				object = this.decodeExtension(size, 2);
			} else if (headByte === 201) {
				var size = this.lookU32();
				object = this.decodeExtension(size, 4);
			} else throw new DecodeError("Unrecognized type byte: ".concat(prettyByte(headByte)));
			this.complete();
			var stack = this.stack;
			while (stack.length > 0) {
				var state = stack[stack.length - 1];
				if (state.type === STATE_ARRAY) {
					state.array[state.position] = object;
					state.position++;
					if (state.position === state.size) {
						stack.pop();
						object = state.array;
					} else continue DECODE;
				} else if (state.type === STATE_MAP_KEY) {
					if (!isValidMapKeyType(object)) throw new DecodeError("The type of key must be string or number but " + typeof object);
					if (object === "__proto__") throw new DecodeError("The key __proto__ is not allowed");
					state.key = object;
					state.type = STATE_MAP_VALUE;
					continue DECODE;
				} else {
					state.map[state.key] = object;
					state.readCount++;
					if (state.readCount === state.size) {
						stack.pop();
						object = state.map;
					} else {
						state.key = null;
						state.type = STATE_MAP_KEY;
						continue DECODE;
					}
				}
			}
			return object;
		}
	};
	Decoder.prototype.readHeadByte = function() {
		if (this.headByte === HEAD_BYTE_REQUIRED) this.headByte = this.readU8();
		return this.headByte;
	};
	Decoder.prototype.complete = function() {
		this.headByte = HEAD_BYTE_REQUIRED;
	};
	Decoder.prototype.readArraySize = function() {
		var headByte = this.readHeadByte();
		switch (headByte) {
			case 220: return this.readU16();
			case 221: return this.readU32();
			default: if (headByte < 160) return headByte - 144;
			else throw new DecodeError("Unrecognized array type byte: ".concat(prettyByte(headByte)));
		}
	};
	Decoder.prototype.pushMapState = function(size) {
		if (size > this.maxMapLength) throw new DecodeError("Max length exceeded: map length (".concat(size, ") > maxMapLengthLength (").concat(this.maxMapLength, ")"));
		this.stack.push({
			type: STATE_MAP_KEY,
			size,
			key: null,
			readCount: 0,
			map: {}
		});
	};
	Decoder.prototype.pushArrayState = function(size) {
		if (size > this.maxArrayLength) throw new DecodeError("Max length exceeded: array length (".concat(size, ") > maxArrayLength (").concat(this.maxArrayLength, ")"));
		this.stack.push({
			type: STATE_ARRAY,
			size,
			array: new Array(size),
			position: 0
		});
	};
	Decoder.prototype.decodeUtf8String = function(byteLength, headerOffset) {
		var _a;
		if (byteLength > this.maxStrLength) throw new DecodeError("Max length exceeded: UTF-8 byte length (".concat(byteLength, ") > maxStrLength (").concat(this.maxStrLength, ")"));
		if (this.bytes.byteLength < this.pos + headerOffset + byteLength) throw MORE_DATA;
		var offset = this.pos + headerOffset;
		var object;
		if (this.stateIsMapKey() && ((_a = this.keyDecoder) === null || _a === void 0 ? void 0 : _a.canBeCached(byteLength))) object = this.keyDecoder.decode(this.bytes, offset, byteLength);
		else object = utf8Decode(this.bytes, offset, byteLength);
		this.pos += headerOffset + byteLength;
		return object;
	};
	Decoder.prototype.stateIsMapKey = function() {
		if (this.stack.length > 0) return this.stack[this.stack.length - 1].type === STATE_MAP_KEY;
		return false;
	};
	Decoder.prototype.decodeBinary = function(byteLength, headOffset) {
		if (byteLength > this.maxBinLength) throw new DecodeError("Max length exceeded: bin length (".concat(byteLength, ") > maxBinLength (").concat(this.maxBinLength, ")"));
		if (!this.hasRemaining(byteLength + headOffset)) throw MORE_DATA;
		var offset = this.pos + headOffset;
		var object = this.bytes.subarray(offset, offset + byteLength);
		this.pos += headOffset + byteLength;
		return object;
	};
	Decoder.prototype.decodeExtension = function(size, headOffset) {
		if (size > this.maxExtLength) throw new DecodeError("Max length exceeded: ext length (".concat(size, ") > maxExtLength (").concat(this.maxExtLength, ")"));
		var extType = this.view.getInt8(this.pos + headOffset);
		var data = this.decodeBinary(size, headOffset + 1);
		return this.extensionCodec.decode(data, extType, this.context);
	};
	Decoder.prototype.lookU8 = function() {
		return this.view.getUint8(this.pos);
	};
	Decoder.prototype.lookU16 = function() {
		return this.view.getUint16(this.pos);
	};
	Decoder.prototype.lookU32 = function() {
		return this.view.getUint32(this.pos);
	};
	Decoder.prototype.readU8 = function() {
		var value = this.view.getUint8(this.pos);
		this.pos++;
		return value;
	};
	Decoder.prototype.readI8 = function() {
		var value = this.view.getInt8(this.pos);
		this.pos++;
		return value;
	};
	Decoder.prototype.readU16 = function() {
		var value = this.view.getUint16(this.pos);
		this.pos += 2;
		return value;
	};
	Decoder.prototype.readI16 = function() {
		var value = this.view.getInt16(this.pos);
		this.pos += 2;
		return value;
	};
	Decoder.prototype.readU32 = function() {
		var value = this.view.getUint32(this.pos);
		this.pos += 4;
		return value;
	};
	Decoder.prototype.readI32 = function() {
		var value = this.view.getInt32(this.pos);
		this.pos += 4;
		return value;
	};
	Decoder.prototype.readU64 = function() {
		var value = getUint64(this.view, this.pos);
		this.pos += 8;
		return value;
	};
	Decoder.prototype.readI64 = function() {
		var value = getInt64(this.view, this.pos);
		this.pos += 8;
		return value;
	};
	Decoder.prototype.readU64AsBigInt = function() {
		var value = this.view.getBigUint64(this.pos);
		this.pos += 8;
		return value;
	};
	Decoder.prototype.readI64AsBigInt = function() {
		var value = this.view.getBigInt64(this.pos);
		this.pos += 8;
		return value;
	};
	Decoder.prototype.readF32 = function() {
		var value = this.view.getFloat32(this.pos);
		this.pos += 4;
		return value;
	};
	Decoder.prototype.readF64 = function() {
		var value = this.view.getFloat64(this.pos);
		this.pos += 8;
		return value;
	};
	return Decoder;
}();
//#endregion
//#region src/shared/log/LogField.ts
var LogField = class LogField {
	type;
	data = {
		timestamps: [],
		values: []
	};
	structuredType = null;
	wpilibType = null;
	metadataString = "";
	typeWarning = false;
	stripingReference = false;
	getRangeCache = {};
	constructor(type) {
		this.type = type;
	}
	getType() {
		return this.type;
	}
	getStripingReference() {
		return this.stripingReference;
	}
	getTimestamps() {
		return this.data.timestamps;
	}
	clearBeforeTime(clearTimestamp) {
		for (let i = 0; i < this.data.timestamps.length; i++) {
			if (this.data.timestamps.length >= 2 && this.data.timestamps[i + 1] < clearTimestamp) {
				this.stripingReference = !this.stripingReference;
				continue;
			}
			this.data.timestamps.splice(0, i);
			this.data.values.splice(0, i);
			break;
		}
		if (this.data.timestamps.length > 0 && this.data.timestamps[0] < clearTimestamp) this.data.timestamps[0] = clearTimestamp;
	}
	getRange(start, end, uuid, startOffset) {
		let timestamps;
		let values;
		let cacheIndex = null;
		if (start === end && uuid !== void 0 && uuid in this.getRangeCache) cacheIndex = this.getRangeCache[uuid];
		let startSearchIndex = cacheIndex !== null && cacheIndex >= 0 && cacheIndex < this.data.timestamps.length && !(this.data.timestamps[cacheIndex] > start) ? cacheIndex + 1 : 0;
		let startUpper = upperBound(this.data.timestamps, start, startSearchIndex);
		let startValueIndex = startUpper > 0 ? startUpper - 1 : 0;
		if (startOffset !== void 0 && startOffset >= -startValueIndex) startValueIndex += startOffset;
		let endValueIndex;
		if (start === end) if (startUpper === 0 || this.data.timestamps[startUpper - 1] < end) endValueIndex = startUpper;
		else if (startUpper === 1 || this.data.timestamps[startUpper - 2] < end) endValueIndex = startUpper - 1;
		else endValueIndex = lowerBound(this.data.timestamps, end);
		else if (end > start) endValueIndex = lowerBound(this.data.timestamps, end, startUpper);
		else endValueIndex = lowerBound(this.data.timestamps, end);
		if (endValueIndex >= this.data.timestamps.length - 1) {
			timestamps = this.data.timestamps.slice(startValueIndex);
			values = this.data.values.slice(startValueIndex);
		} else {
			timestamps = this.data.timestamps.slice(startValueIndex, endValueIndex + 1);
			values = this.data.values.slice(startValueIndex, endValueIndex + 1);
		}
		if (start === end && uuid !== void 0) this.getRangeCache[uuid] = startValueIndex;
		return {
			timestamps,
			values
		};
	}
	getRaw(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.Raw) return this.getRange(start, end, uuid, startOffset);
	}
	getBoolean(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.Boolean) return this.getRange(start, end, uuid, startOffset);
	}
	getNumber(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.Number) return this.getRange(start, end, uuid, startOffset);
	}
	getString(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.String) return this.getRange(start, end, uuid, startOffset);
	}
	getBooleanArray(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.BooleanArray) return this.getRange(start, end, uuid, startOffset);
	}
	getNumberArray(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.NumberArray) return this.getRange(start, end, uuid, startOffset);
	}
	getStringArray(start, end, uuid, startOffset) {
		if (this.type === LoggableType_default.StringArray) return this.getRange(start, end, uuid, startOffset);
	}
	putData(timestamp, value) {
		if (value === null) return;
		let timestamps = this.data.timestamps;
		let values = this.data.values;
		let length = timestamps.length;
		if (length > 0 && timestamps[length - 1] === timestamp) {
			values[length - 1] = value;
			return;
		}
		let insertIndex = lowerBound(timestamps, timestamp);
		if (insertIndex < length && timestamps[insertIndex] === timestamp) {
			values[insertIndex] = value;
			return;
		}
		let childLog = this.type === LoggableType_default.Raw && isChildLog(this.wpilibType, this.structuredType);
		if (!childLog && insertIndex > 0 && logValuesEqual(this.type, value, values[insertIndex - 1])) {} else if (!childLog && insertIndex < values.length && logValuesEqual(this.type, value, values[insertIndex])) timestamps[insertIndex] = timestamp;
		else if (insertIndex === length) {
			timestamps.push(timestamp);
			values.push(value);
		} else {
			timestamps.splice(insertIndex, 0, timestamp);
			values.splice(insertIndex, 0, value);
		}
	}
	putRaw(timestamp, value) {
		if (this.type === LoggableType_default.Raw) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putBoolean(timestamp, value) {
		if (this.type === LoggableType_default.Boolean) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putNumber(timestamp, value) {
		if (this.type === LoggableType_default.Number) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putString(timestamp, value) {
		if (this.type === LoggableType_default.String) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putBooleanArray(timestamp, value) {
		if (this.type === LoggableType_default.BooleanArray) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putNumberArray(timestamp, value) {
		if (this.type === LoggableType_default.NumberArray) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	putStringArray(timestamp, value) {
		if (this.type === LoggableType_default.StringArray) this.putData(timestamp, value);
		else this.typeWarning = true;
	}
	toSerialized() {
		return {
			type: this.type,
			timestamps: this.data.timestamps,
			values: this.data.values,
			structuredType: this.structuredType,
			wpilibType: this.wpilibType,
			metadataString: this.metadataString,
			stripingReference: this.stripingReference,
			typeWarning: this.typeWarning
		};
	}
	static fromSerialized(serializedData) {
		let field = new LogField(serializedData.type);
		field.data = {
			timestamps: serializedData.timestamps,
			values: serializedData.values
		};
		field.structuredType = serializedData.structuredType;
		field.wpilibType = serializedData.wpilibType;
		field.metadataString = serializedData.metadataString;
		field.stripingReference = serializedData.stripingReference;
		field.typeWarning = serializedData.typeWarning;
		return field;
	}
};
//#endregion
//#region src/shared/log/MergeCalculator.ts
const START_ENABLED_GAP_THRESHOLD = 5;
const SCORE_EPSILON = 1e-6;
const INLIER_TOLERANCE = 1;
const TWO_EDGE_MAX_SPAN = .25;
const CLUSTER_SPAN_LIMIT = .1;
const MIN_INLIER_RADIUS = .08;
const MAX_INLIER_RADIUS = .2;
const INLIER_SPAN_MULTIPLIER = 2.5;
const WEIGHT_MODE_MATCH = 1;
const WEIGHT_MODE_MISMATCH = .25;
const PENALTY_STATE_MISMATCH = .25;
const PENALTY_OUTSIDE_WINDOW = .1;
function getMergeOffset(target, source) {
	const targetRange = target.getTimestampRange();
	const sourceRange = source.getTimestampRange();
	const fallbackOffset = targetRange[0] - sourceRange[0];
	const targetRanges = getNormalizedRanges(target, targetRange);
	const sourceRanges = getNormalizedRanges(source, sourceRange);
	if (targetRanges.length === 0 || sourceRanges.length === 0) return fallbackOffset;
	const bothHaveModeInfo = hasModeInfo(target) && hasModeInfo(source);
	const targetTransitions = getTransitions(targetRanges);
	const sourceTransitions = getTransitions(sourceRanges);
	const coarseOffset = findCoarseOffset(targetRange, sourceRange, targetRanges, sourceRanges, targetTransitions, sourceTransitions, bothHaveModeInfo);
	if (coarseOffset === null) return fallbackOffset;
	return refineOffsetWithTransitions(coarseOffset, targetTransitions, sourceTransitions, bothHaveModeInfo);
}
function hasModeInfo(log) {
	return getAutonomousData(log) !== null || getUtilityData(log) !== null;
}
function getNormalizedRanges(log, logRange) {
	const rawRanges = getRobotStateRanges(log);
	if (!rawRanges.some((range) => range.mode !== "disabled")) return [];
	const ranges = rawRanges.map((range) => ({
		start: range.start,
		end: range.end ?? Math.max(range.start, logRange[1]),
		mode: range.mode
	}));
	if (ranges[0].start > logRange[0]) if (ranges[0].mode === "disabled") ranges[0].start = logRange[0];
	else if (ranges[0].start - logRange[0] > START_ENABLED_GAP_THRESHOLD) ranges.unshift({
		start: logRange[0],
		end: ranges[0].start,
		mode: "disabled"
	});
	else ranges[0].start = logRange[0];
	const lastRange = ranges[ranges.length - 1];
	if (lastRange.end < logRange[1]) lastRange.end = logRange[1];
	return ranges;
}
function getTransitions(ranges) {
	const transitions = [];
	for (let i = 0; i < ranges.length - 1; i++) {
		const fromMode = ranges[i].mode;
		const toMode = ranges[i + 1].mode;
		if (fromMode !== toMode) transitions.push({
			timestamp: ranges[i].end,
			fromMode,
			toMode
		});
	}
	return transitions;
}
function transitionsCompatible(a, b, bothHaveModeInfo) {
	const bothRising = a.fromMode === "disabled" && b.fromMode === "disabled";
	const bothFalling = a.toMode === "disabled" && b.toMode === "disabled";
	if (bothRising || bothFalling) return true;
	if (a.fromMode !== "disabled" && a.toMode !== "disabled" && b.fromMode !== "disabled" && b.toMode !== "disabled") return !bothHaveModeInfo || a.fromMode === b.fromMode && a.toMode === b.toMode;
	return false;
}
function findCoarseOffset(targetRange, sourceRange, targetRanges, sourceRanges, targetTransitions, sourceTransitions, bothHaveModeInfo) {
	const candidates = [];
	targetTransitions.forEach((tTrans) => {
		sourceTransitions.forEach((sTrans) => {
			if (transitionsCompatible(tTrans, sTrans, bothHaveModeInfo)) candidates.push({
				offset: tTrans.timestamp - sTrans.timestamp,
				preferRising: tTrans.fromMode === "disabled" && sTrans.fromMode === "disabled"
			});
		});
	});
	targetRanges.forEach((tRange) => {
		if (tRange.mode === "disabled") return;
		sourceRanges.forEach((sRange) => {
			if (sRange.mode === "disabled") return;
			candidates.push({
				offset: tRange.start - sRange.start,
				preferRising: false
			});
			candidates.push({
				offset: tRange.end - sRange.end,
				preferRising: false
			});
		});
	});
	if (candidates.length === 0) return null;
	const totalTargetEnabled = getTotalEnabledDuration(targetRanges);
	const totalSourceEnabled = getTotalEnabledDuration(sourceRanges);
	let bestOffset = candidates[0].offset;
	let bestScore = -Infinity;
	let bestEnabledOverlap = 0;
	let bestPreferRising = false;
	candidates.forEach((candidate) => {
		const { score, enabledOverlap } = scoreCandidateOffset(candidate.offset, targetRange, sourceRange, targetRanges, sourceRanges, totalTargetEnabled, totalSourceEnabled, bothHaveModeInfo);
		const isBetterScore = score > bestScore + SCORE_EPSILON;
		const isTieBreakingRising = Math.abs(score - bestScore) <= SCORE_EPSILON && candidate.preferRising && !bestPreferRising;
		if (isBetterScore || isTieBreakingRising) {
			bestScore = score;
			bestOffset = candidate.offset;
			bestEnabledOverlap = enabledOverlap;
			bestPreferRising = candidate.preferRising;
		}
	});
	if (bestEnabledOverlap <= 0 && totalTargetEnabled > 0 && totalSourceEnabled > 0) return null;
	return bestOffset;
}
function getTotalEnabledDuration(ranges) {
	return ranges.reduce((sum, r) => sum + (r.mode !== "disabled" ? r.end - r.start : 0), 0);
}
function scoreCandidateOffset(offset, targetRange, sourceRange, targetRanges, sourceRanges, totalTargetEnabled, totalSourceEnabled, bothHaveModeInfo) {
	const windowStart = Math.max(targetRange[0], sourceRange[0] + offset);
	const windowEnd = Math.min(targetRange[1], sourceRange[1] + offset);
	if (windowEnd < windowStart) return {
		score: -Infinity,
		enabledOverlap: 0
	};
	let enabledOverlap = 0;
	let modeMatchedOverlap = 0;
	let modeMismatchedOverlap = 0;
	let mismatchDuration = 0;
	let i = 0;
	let j = 0;
	while (i < targetRanges.length && j < sourceRanges.length) {
		const tRange = targetRanges[i];
		const sRange = sourceRanges[j];
		const sStart = sRange.start + offset;
		const sEnd = sRange.end + offset;
		const overlapStart = Math.max(windowStart, tRange.start, sStart);
		const overlapEnd = Math.min(windowEnd, tRange.end, sEnd);
		if (overlapEnd > overlapStart) {
			const duration = overlapEnd - overlapStart;
			const tEnabled = tRange.mode !== "disabled";
			const sEnabled = sRange.mode !== "disabled";
			if (tEnabled && sEnabled) {
				enabledOverlap += duration;
				if (!bothHaveModeInfo || tRange.mode === sRange.mode) modeMatchedOverlap += duration;
				else modeMismatchedOverlap += duration;
			} else if (tEnabled !== sEnabled) mismatchDuration += duration;
		}
		if (tRange.end < sEnd) i++;
		else j++;
	}
	const outsideEnabled = Math.max(0, totalTargetEnabled + totalSourceEnabled - 2 * enabledOverlap - mismatchDuration);
	return {
		score: modeMatchedOverlap * WEIGHT_MODE_MATCH + modeMismatchedOverlap * WEIGHT_MODE_MISMATCH - mismatchDuration * PENALTY_STATE_MISMATCH - outsideEnabled * PENALTY_OUTSIDE_WINDOW,
		enabledOverlap
	};
}
function refineOffsetWithTransitions(coarseOffset, targetTransitions, sourceTransitions, bothHaveModeInfo) {
	const residuals = matchInlierTransitions(coarseOffset, targetTransitions, sourceTransitions, bothHaveModeInfo);
	if (residuals.length === 0) return coarseOffset;
	if (residuals.length === 1) return residuals[0].offset;
	residuals.sort((a, b) => a.offset - b.offset);
	if (residuals.length === 2) {
		if (residuals[1].offset - residuals[0].offset <= TWO_EDGE_MAX_SPAN || residuals[0].isRising === residuals[1].isRising) return (residuals[0].offset + residuals[1].offset) / 2;
		return residuals[0].isRising ? residuals[0].offset : residuals[1].offset;
	}
	const { cluster, span } = findCoreCluster(residuals);
	const coreMean = meanOffset(cluster);
	const inlierRadius = Math.max(MIN_INLIER_RADIUS, Math.min(MAX_INLIER_RADIUS, span * INLIER_SPAN_MULTIPLIER));
	const inliers = residuals.filter((item) => Math.abs(item.offset - coreMean) <= inlierRadius);
	return inliers.length > 0 ? meanOffset(inliers) : coreMean;
}
function matchInlierTransitions(coarseOffset, targetTransitions, sourceTransitions, bothHaveModeInfo) {
	const candidatePairs = [];
	targetTransitions.forEach((tTrans, tIndex) => {
		sourceTransitions.forEach((sTrans, sIndex) => {
			if (!transitionsCompatible(tTrans, sTrans, bothHaveModeInfo)) return;
			const offset = tTrans.timestamp - sTrans.timestamp;
			const error = Math.abs(offset - coarseOffset);
			if (error <= INLIER_TOLERANCE) candidatePairs.push({
				tIndex,
				sIndex,
				offset,
				error,
				exactModeMatch: !bothHaveModeInfo || tTrans.fromMode === sTrans.fromMode && tTrans.toMode === sTrans.toMode,
				isRising: tTrans.fromMode === "disabled" && sTrans.fromMode === "disabled"
			});
		});
	});
	candidatePairs.sort((a, b) => {
		if (a.exactModeMatch !== b.exactModeMatch) return a.exactModeMatch ? -1 : 1;
		return a.error - b.error;
	});
	const usedTarget = /* @__PURE__ */ new Set();
	const usedSource = /* @__PURE__ */ new Set();
	const matchedResiduals = [];
	candidatePairs.forEach((pair) => {
		if (!usedTarget.has(pair.tIndex) && !usedSource.has(pair.sIndex)) {
			usedTarget.add(pair.tIndex);
			usedSource.add(pair.sIndex);
			matchedResiduals.push({
				offset: pair.offset,
				isRising: pair.isRising
			});
		}
	});
	return matchedResiduals;
}
function findCoreCluster(residuals) {
	let cluster = [];
	let bestSpan = Infinity;
	for (let i = 0; i < residuals.length; i++) for (let j = i; j < residuals.length; j++) {
		const span = residuals[j].offset - residuals[i].offset;
		if (span > CLUSTER_SPAN_LIMIT) break;
		const count = j - i + 1;
		if (count > cluster.length || count === cluster.length && span < bestSpan) {
			cluster = residuals.slice(i, j + 1);
			bestSpan = span;
		}
	}
	if (cluster.length >= 2) return {
		cluster,
		span: bestSpan
	};
	const halfSize = Math.floor(residuals.length / 2) + 1;
	bestSpan = Infinity;
	for (let i = 0; i <= residuals.length - halfSize; i++) {
		const span = residuals[i + halfSize - 1].offset - residuals[i].offset;
		if (span < bestSpan) {
			bestSpan = span;
			cluster = residuals.slice(i, i + halfSize);
		}
	}
	return {
		cluster,
		span: bestSpan
	};
}
function meanOffset(samples) {
	return samples.reduce((sum, item) => sum + item.offset, 0) / samples.length;
}
//#endregion
//#region src/shared/log/PhotonStructDecoder.ts
var PhotonStructDecoder = class PhotonStructDecoder {
	schemaStrings = {};
	schemas = {};
	static textDecoder = new TextDecoder();
	getSchemas() {
		return this.schemas;
	}
	addSchema(name, schema) {
		let schemaStr = PhotonStructDecoder.textDecoder.decode(schema);
		if (name in this.schemaStrings) return;
		this.schemaStrings[name] = schemaStr;
		while (true) {
			let compileSuccess = false;
			Object.keys(this.schemaStrings).forEach((schemaName) => {
				if (!(schemaName in this.schemas)) {
					let success = this.compileSchema(schemaName, this.schemaStrings[schemaName]);
					compileSuccess = compileSuccess || success;
				}
			});
			if (!compileSuccess) break;
		}
	}
	compileSchema(name, schema) {
		let valueSchemaStrs = schema.split(";").filter((schemaStr) => schemaStr.length > 0);
		let valueSchemas = [];
		for (let i = 0; i < valueSchemaStrs.length; i++) {
			let schemaStr = valueSchemaStrs[i];
			let isOptional = false;
			if (schemaStr.startsWith("optional ")) {
				isOptional = true;
				schemaStr = schemaStr.substring(9);
			}
			let schemaStrSplit = schemaStr.split(" ").filter((str) => str.length > 0);
			let type = schemaStrSplit.shift();
			if (!VALID_TYPE_STRINGS$1.includes(type) && !(type in this.schemas)) return false;
			let nameStr = schemaStrSplit.join("");
			let name;
			let isArray = false;
			if (nameStr.includes("[")) {
				let split = nameStr.split("[");
				name = split[0];
				if (split[1].split("]")[0] === "?") isArray = true;
				else {
					console.warn("Fixed length arrays are unimplemented");
					return false;
				}
			} else name = nameStr;
			if (isOptional && isArray) {
				console.warn("Can't be optional AND array?");
				return false;
			}
			valueSchemas.push({
				name,
				type,
				isVLA: isArray,
				isOptional
			});
		}
		this.schemas[name] = { valueSchemas };
		return true;
	}
	decode(name, value) {
		const ret = this.decodeImpl(name, value);
		return {
			data: ret.data,
			schemaTypes: ret.schemaTypes
		};
	}
	decodeImpl(name, value) {
		if (!(name in this.schemas)) throw new Error("Schema not defined");
		let outputData = {};
		let outputSchemaTypes = {};
		let schema = this.schemas[name];
		let dataView = new DataView(value.buffer, value.byteOffset, value.byteLength);
		let offset = 0;
		for (let i = 0; i < schema.valueSchemas.length; i++) {
			let valueSchema = schema.valueSchemas[i];
			let isPresent = true;
			let vlaLength = null;
			if (valueSchema.isOptional) {
				isPresent = PhotonStructDecoder.decodeValue(dataView, offset, ValueType$1.Bool);
				offset += VALUE_TYPE_MAX_BITS$1.get(ValueType$1.Bool) / 8;
				outputData[valueSchema.name] = null;
			}
			if (valueSchema.isVLA) {
				vlaLength = PhotonStructDecoder.decodeValue(dataView, offset, ValueType$1.Int8);
				offset += VALUE_TYPE_MAX_BITS$1.get(ValueType$1.Int8) / 8;
			}
			if (!isPresent) continue;
			if (VALID_TYPE_STRINGS$1.includes(valueSchema.type)) {
				let type = valueSchema.type;
				if (vlaLength !== null) {
					outputSchemaTypes[valueSchema.name] = type + "[]";
					let inner = [];
					for (let i = 0; i < vlaLength; i++) {
						inner.push(PhotonStructDecoder.decodeValue(dataView, offset, type));
						offset += VALUE_TYPE_MAX_BITS$1.get(type) / 8;
					}
					outputData[valueSchema.name] = inner;
					outputData[valueSchema.name + "/length"] = vlaLength;
				} else {
					outputSchemaTypes[valueSchema.name] = type;
					outputData[valueSchema.name] = PhotonStructDecoder.decodeValue(dataView, offset, type);
					offset += VALUE_TYPE_MAX_BITS$1.get(type) / 8;
				}
			} else if (vlaLength !== null) {
				outputSchemaTypes[valueSchema.name] = valueSchema.type + "[]";
				let inner = [];
				for (let i = 0; i < vlaLength; i++) {
					let child = this.decodeImpl(valueSchema.type, new DataView(dataView.buffer, dataView.byteOffset + offset, dataView.byteLength - offset));
					inner.push(child.data);
					offset += child.bytesConsumed;
					Object.keys(child.schemaTypes).forEach((field) => {
						outputSchemaTypes[valueSchema.name + "/" + i + "/" + field] = child.schemaTypes[field];
					});
				}
				outputData[valueSchema.name] = inner;
				outputData[valueSchema.name + "/length"] = vlaLength;
			} else {
				outputSchemaTypes[valueSchema.name] = valueSchema.type;
				let child = this.decodeImpl(valueSchema.type, new DataView(dataView.buffer, dataView.byteOffset + offset, dataView.byteLength - offset));
				offset += child.bytesConsumed;
				outputData[valueSchema.name] = child.data;
				Object.keys(child.schemaTypes).forEach((field) => {
					outputSchemaTypes[valueSchema.name + "/" + field] = child.schemaTypes[field];
				});
			}
		}
		return {
			data: outputData,
			schemaTypes: outputSchemaTypes,
			bytesConsumed: offset
		};
	}
	static decodeValue(dataView, offset, type) {
		let output;
		switch (type) {
			case ValueType$1.Bool:
				output = dataView.getUint8(offset) > 0;
				break;
			case ValueType$1.Char:
				output = this.textDecoder.decode(new DataView(dataView.buffer, dataView.byteOffset + offset, dataView.byteLength - offset));
				break;
			case ValueType$1.Int8:
				output = dataView.getInt8(offset);
				break;
			case ValueType$1.Int16:
				output = dataView.getInt16(offset, true);
				break;
			case ValueType$1.Int32:
				output = dataView.getInt32(offset, true);
				break;
			case ValueType$1.Int64:
				output = Number(dataView.getBigInt64(offset, true));
				break;
			case ValueType$1.Uint8:
				output = dataView.getUint8(offset);
				break;
			case ValueType$1.Uint16:
				output = dataView.getUint16(offset, true);
				break;
			case ValueType$1.Uint32:
				output = dataView.getUint32(offset, true);
				break;
			case ValueType$1.Uint64:
				output = Number(dataView.getBigUint64(offset, true));
				break;
			case ValueType$1.Float:
			case ValueType$1.Float32:
				output = dataView.getFloat32(offset, true);
				break;
			case ValueType$1.Double:
			case ValueType$1.Float64:
				output = dataView.getFloat64(offset, true);
				break;
		}
		return output;
	}
	toSerialized() {
		return {
			schemaStrings: this.schemaStrings,
			schemas: this.schemas
		};
	}
	static fromSerialized(serializedData) {
		let decoder = new PhotonStructDecoder();
		decoder.schemaStrings = serializedData.schemaStrings;
		decoder.schemas = serializedData.schemas;
		return decoder;
	}
};
var ValueType$1;
(function(ValueType) {
	ValueType["Bool"] = "bool";
	ValueType["Char"] = "char";
	ValueType["Int8"] = "int8";
	ValueType["Int16"] = "int16";
	ValueType["Int32"] = "int32";
	ValueType["Int64"] = "int64";
	ValueType["Uint8"] = "uint8";
	ValueType["Uint16"] = "uint16";
	ValueType["Uint32"] = "uint32";
	ValueType["Uint64"] = "uint64";
	ValueType["Float"] = "float";
	ValueType["Float32"] = "float32";
	ValueType["Double"] = "double";
	ValueType["Float64"] = "float64";
})(ValueType$1 || (ValueType$1 = {}));
const VALID_TYPE_STRINGS$1 = Object.values(ValueType$1);
ValueType$1.Bool, ValueType$1.Int8, ValueType$1.Int16, ValueType$1.Int32, ValueType$1.Int64, ValueType$1.Uint8, ValueType$1.Uint16, ValueType$1.Uint32, ValueType$1.Uint64;
const VALUE_TYPE_MAX_BITS$1 = new Map([
	[ValueType$1.Bool, 8],
	[ValueType$1.Char, 8],
	[ValueType$1.Int8, 8],
	[ValueType$1.Int16, 16],
	[ValueType$1.Int32, 32],
	[ValueType$1.Int64, 64],
	[ValueType$1.Uint8, 8],
	[ValueType$1.Uint16, 16],
	[ValueType$1.Uint32, 32],
	[ValueType$1.Uint64, 64],
	[ValueType$1.Float, 32],
	[ValueType$1.Float32, 32],
	[ValueType$1.Double, 64],
	[ValueType$1.Float64, 64]
]);
//#endregion
//#region src/shared/log/StructDecoder.ts
var StructDecoder = class StructDecoder {
	schemaStrings = {};
	schemas = {};
	static textDecoder = new TextDecoder();
	addSchema(name, schema) {
		let schemaStr = StructDecoder.textDecoder.decode(schema);
		if (name in this.schemaStrings) return;
		this.schemaStrings[name] = schemaStr;
		while (true) {
			let compileSuccess = false;
			Object.keys(this.schemaStrings).forEach((schemaName) => {
				if (!(schemaName in this.schemas)) {
					let success = this.compileSchema(schemaName, this.schemaStrings[schemaName]);
					compileSuccess = compileSuccess || success;
				}
			});
			if (!compileSuccess) break;
		}
	}
	compileSchema(name, schema) {
		let valueSchemaStrs = schema.trim().split(";").filter((schemaStr) => schemaStr.length > 0);
		let valueSchemas = [];
		for (let i = 0; i < valueSchemaStrs.length; i++) {
			let schemaStr = valueSchemaStrs[i];
			let enumData = null;
			if (schemaStr.startsWith("enum")) {
				enumData = {};
				let enumStrStart = schemaStr.indexOf("{") + 1;
				let enumStrEnd = schemaStr.indexOf("}");
				schemaStr.substring(enumStrStart, enumStrEnd).split("").filter((char) => char !== " ").join("").split(",").filter((str) => str.length > 0).forEach((pairStr) => {
					let pair = pairStr.split("=");
					if (pair.length === 2 && !isNaN(Number(pair[1]))) enumData[Number(pair[1])] = pair[0];
				});
				schemaStr = schemaStr.substring(enumStrEnd + 1);
			}
			let schemaStrSplit = schemaStr.split(" ").filter((str) => str.length > 0);
			let type = schemaStrSplit.shift();
			if (!VALID_TYPE_STRINGS.includes(type) && !(type in this.schemas)) return false;
			let nameStr = schemaStrSplit.join("");
			let name;
			let bitfieldWidth = null;
			let arrayLength = null;
			if (nameStr.includes(":")) {
				let split = nameStr.split(":");
				name = split[0];
				bitfieldWidth = Number(split[1]);
				if (!BITFIELD_VALID_TYPES.includes(type)) continue;
				if (type === ValueType.Bool && bitfieldWidth !== 1) continue;
			} else if (nameStr.includes("[")) {
				let split = nameStr.split("[");
				name = split[0];
				arrayLength = Number(split[1].split("]")[0]);
			} else name = nameStr;
			valueSchemas.push({
				name,
				type,
				enum: enumData,
				bitfieldWidth,
				arrayLength,
				bitRange: [0, 0]
			});
		}
		let bitPosition = 0;
		let bitfieldPosition = null;
		let bitfieldLength = null;
		for (let i = 0; i < valueSchemas.length; i++) {
			let valueSchema = valueSchemas[i];
			if (!VALID_TYPE_STRINGS.includes(valueSchema.type)) {
				if (bitfieldPosition !== null || bitfieldLength !== null) bitPosition += bitfieldLength - bitfieldPosition;
				bitfieldPosition = null;
				bitfieldLength = null;
				let length = this.schemas[valueSchema.type].length;
				if (valueSchema.arrayLength !== null) length *= valueSchema.arrayLength;
				valueSchema.bitRange = [bitPosition, bitPosition + length];
				bitPosition += length;
			} else if (valueSchema.bitfieldWidth === null) {
				if (bitfieldPosition !== null || bitfieldLength !== null) bitPosition += bitfieldLength - bitfieldPosition;
				bitfieldPosition = null;
				bitfieldLength = null;
				let bitLength = VALUE_TYPE_MAX_BITS.get(valueSchema.type);
				if (valueSchema.arrayLength !== null) bitLength *= valueSchema.arrayLength;
				valueSchema.bitRange = [bitPosition, bitPosition + bitLength];
				bitPosition += bitLength;
			} else {
				let typeLength = VALUE_TYPE_MAX_BITS.get(valueSchema.type);
				let valueBitLength = Math.min(valueSchema.bitfieldWidth, typeLength);
				if (bitfieldPosition === null || bitfieldLength === null || valueSchema.type !== ValueType.Bool && bitfieldLength !== typeLength || bitfieldPosition + valueBitLength > bitfieldLength) {
					if (bitfieldPosition !== null || bitfieldLength !== null) bitPosition += bitfieldLength - bitfieldPosition;
					bitfieldPosition = 0;
					bitfieldLength = typeLength;
				}
				valueSchema.bitRange = [bitPosition, bitPosition + valueBitLength];
				bitfieldPosition += valueBitLength;
				bitPosition += valueBitLength;
			}
		}
		if (bitfieldPosition !== null || bitfieldLength !== null) bitPosition += bitfieldLength - bitfieldPosition;
		this.schemas[name] = {
			length: bitPosition,
			valueSchemas
		};
		return true;
	}
	decode(name, value, bitLength) {
		if (!(name in this.schemas)) throw new Error("Schema not defined");
		if (bitLength === void 0) bitLength = value.length * 8;
		let outputData = {};
		let outputSchemaTypes = {};
		let schema = this.schemas[name];
		for (let i = 0; i < schema.valueSchemas.length; i++) {
			let valueSchema = schema.valueSchemas[i];
			const [valueArray, valueBitLength] = StructDecoder.sliceBits(value, valueSchema.bitRange);
			if (VALID_TYPE_STRINGS.includes(valueSchema.type)) {
				let type = valueSchema.type;
				if (valueSchema.arrayLength === null) outputData[valueSchema.name] = StructDecoder.decodeValue(valueArray, type, valueSchema.enum);
				else {
					let value = [];
					let itemLength = (valueSchema.bitRange[1] - valueSchema.bitRange[0]) / valueSchema.arrayLength;
					for (let position = 0; position < valueBitLength; position += itemLength) value.push(StructDecoder.decodeValue(StructDecoder.sliceBits(valueArray, [position, position + itemLength])[0], type, valueSchema.enum));
					if (type === ValueType.Char) outputData[valueSchema.name] = value.join("");
					else outputData[valueSchema.name] = value;
				}
			} else {
				let isArray = valueSchema.arrayLength !== null;
				outputSchemaTypes[valueSchema.name] = valueSchema.type + (isArray ? "[]" : "");
				let child = isArray ? this.decodeArray(valueSchema.type, valueArray, valueSchema.arrayLength) : this.decode(valueSchema.type, valueArray, valueBitLength);
				outputData[valueSchema.name] = child.data;
				Object.keys(child.schemaTypes).forEach((field) => {
					outputSchemaTypes[valueSchema.name + "/" + field] = child.schemaTypes[field];
				});
			}
		}
		return {
			data: outputData,
			schemaTypes: outputSchemaTypes
		};
	}
	decodeArray(name, value, arrayLength) {
		if (!(name in this.schemas)) throw new Error("Schema not defined");
		let outputData = [];
		let outputSchemaTypes = {};
		let schemaLength = this.schemas[name].length / 8;
		let length = arrayLength === void 0 ? value.length / schemaLength : arrayLength;
		for (let i = 0; i < length; i++) {
			let decodedData = this.decode(name, value.slice(i * schemaLength, (i + 1) * schemaLength));
			outputData.push(decodedData.data);
			Object.entries(decodedData.schemaTypes).forEach(([itemKey, itemSchemaType]) => {
				outputSchemaTypes[i.toString() + "/" + itemKey] = itemSchemaType;
			});
			outputSchemaTypes[i.toString()] = name;
		}
		return {
			data: outputData,
			schemaTypes: outputSchemaTypes
		};
	}
	static decodeValue(value, type, enumData) {
		let paddedValue = new Uint8Array(VALUE_TYPE_MAX_BITS.get(type) / 8);
		paddedValue.set(value);
		let dataView = new DataView(paddedValue.buffer);
		let output;
		switch (type) {
			case ValueType.Bool:
				output = dataView.getUint8(0) > 0;
				break;
			case ValueType.Char:
				output = this.textDecoder.decode(value);
				break;
			case ValueType.Int8:
				output = dataView.getInt8(0);
				break;
			case ValueType.Int16:
				output = dataView.getInt16(0, true);
				break;
			case ValueType.Int32:
				output = dataView.getInt32(0, true);
				break;
			case ValueType.Int64:
				output = Number(dataView.getBigInt64(0, true));
				break;
			case ValueType.Uint8:
				output = dataView.getUint8(0);
				break;
			case ValueType.Uint16:
				output = dataView.getUint16(0, true);
				break;
			case ValueType.Uint32:
				output = dataView.getUint32(0, true);
				break;
			case ValueType.Uint64:
				output = Number(dataView.getBigUint64(0, true));
				break;
			case ValueType.Float:
			case ValueType.Float32:
				output = dataView.getFloat32(0, true);
				break;
			case ValueType.Double:
			case ValueType.Float64:
				output = dataView.getFloat64(0, true);
				break;
		}
		if (enumData !== null && output in enumData) output = enumData[output];
		return output;
	}
	static sliceBits(input, range) {
		if (range[0] % 8 == 0 && range[1] % 8 === 0) return [input.slice(range[0] / 8, range[1] / 8), range[1] - range[0]];
		else return [this.toUint8Array(this.toBoolArray(input).slice(range[0], range[1])), range[1] - range[0]];
	}
	static toBoolArray(values) {
		let output = [];
		values.forEach((value) => {
			for (let shift = 0; shift < 8; shift++) output.push((1 << shift & value) > 0);
		});
		return output;
	}
	static toUint8Array(values) {
		let array = new Uint8Array(Math.ceil(values.length / 8));
		for (let i = 0; i < values.length; i++) if (values[i]) {
			let byte = Math.floor(i / 8);
			let bit = i % 8;
			array[byte] |= 1 << bit;
		}
		return array;
	}
	toSerialized() {
		return {
			schemaStrings: this.schemaStrings,
			schemas: this.schemas
		};
	}
	static fromSerialized(serializedData) {
		let decoder = new StructDecoder();
		decoder.schemaStrings = serializedData.schemaStrings;
		decoder.schemas = serializedData.schemas;
		return decoder;
	}
};
var ValueType;
(function(ValueType) {
	ValueType["Bool"] = "bool";
	ValueType["Char"] = "char";
	ValueType["Int8"] = "int8";
	ValueType["Int16"] = "int16";
	ValueType["Int32"] = "int32";
	ValueType["Int64"] = "int64";
	ValueType["Uint8"] = "uint8";
	ValueType["Uint16"] = "uint16";
	ValueType["Uint32"] = "uint32";
	ValueType["Uint64"] = "uint64";
	ValueType["Float"] = "float";
	ValueType["Float32"] = "float32";
	ValueType["Double"] = "double";
	ValueType["Float64"] = "float64";
})(ValueType || (ValueType = {}));
const VALID_TYPE_STRINGS = Object.values(ValueType);
const BITFIELD_VALID_TYPES = [
	ValueType.Bool,
	ValueType.Int8,
	ValueType.Int16,
	ValueType.Int32,
	ValueType.Int64,
	ValueType.Uint8,
	ValueType.Uint16,
	ValueType.Uint32,
	ValueType.Uint64
];
const VALUE_TYPE_MAX_BITS = new Map([
	[ValueType.Bool, 8],
	[ValueType.Char, 8],
	[ValueType.Int8, 8],
	[ValueType.Int16, 16],
	[ValueType.Int32, 32],
	[ValueType.Int64, 64],
	[ValueType.Uint8, 8],
	[ValueType.Uint16, 16],
	[ValueType.Uint32, 32],
	[ValueType.Uint64, 64],
	[ValueType.Float, 32],
	[ValueType.Float32, 32],
	[ValueType.Double, 64],
	[ValueType.Float64, 64]
]);
//#endregion
//#region src/shared/log/Log.ts
var Log = class Log {
	DEFAULT_TIMESTAMP_RANGE = [0, 10];
	msgpackDecoder = new Decoder();
	structDecoder = new StructDecoder();
	protoDecoder = new ProtoDecoder();
	photonDecoder = new PhotonStructDecoder();
	fields = {};
	generatedParents = /* @__PURE__ */ new Set();
	timestampRange = null;
	timestampZero = null;
	enableTimestampSetCache;
	timestampSetCache = {};
	changedFields = /* @__PURE__ */ new Set();
	fieldUnitCache = {};
	queuedStructs = [];
	queuedStructArrays = [];
	queuedProtos = [];
	constructor(enableTimestampSetCache = true) {
		this.enableTimestampSetCache = enableTimestampSetCache;
	}
	createBlankField(key, type) {
		if (key in this.fields) return;
		this.fields[key] = new LogField(type);
		this.changedFields.add(key);
		this.checkDSConsoleField(key);
	}
	checkDSConsoleField(key) {
		if (key === "DS:/Dscomm/Console/ConsoleLine" || key === "DS:/Dscomm/Console/ErrorInfo" || key === "DS:/Dscomm/Console/ProgramCrashInfo" || key.endsWith("/DS:/Dscomm/Console/ConsoleLine") || key.endsWith("/DS:/Dscomm/Console/ErrorInfo") || key.endsWith("/DS:/Dscomm/Console/ProgramCrashInfo")) {
			let suffixLength = 0;
			if (key.endsWith("ConsoleLine")) suffixLength = 11;
			else if (key.endsWith("ErrorInfo")) suffixLength = 9;
			else if (key.endsWith("ProgramCrashInfo")) suffixLength = 16;
			const consoleKey = key.slice(0, -(suffixLength + 1));
			if (!(consoleKey in this.fields)) {
				this.createBlankField(consoleKey, LoggableType_default.Empty);
				this.setStructuredType(consoleKey, "Console");
			}
		}
	}
	deleteField(key) {
		if (key in this.fields) {
			delete this.fields[key];
			delete this.fieldUnitCache[key];
			this.generatedParents.delete(key);
			this.changedFields.delete(key);
			Object.entries(this.timestampSetCache).forEach(([uuid, cacheValues]) => {
				if (cacheValues.keys.includes(key)) {
					cacheValues.keys = cacheValues.keys.filter((x) => x !== key);
					let newTimestamps = [...new Set(cacheValues.keys.map((key) => this.fields[key].getTimestamps()).flat())];
					newTimestamps.sort((a, b) => a - b);
					this.timestampSetCache[uuid].timestamps = newTimestamps;
					this.timestampSetCache[uuid].sourceCounts = cacheValues.keys.map((key) => this.fields[key].getTimestamps().length);
				}
			});
		}
	}
	clearBeforeTime(timestamp, updateZero = true) {
		if (this.timestampRange === null) this.timestampRange = [timestamp, timestamp];
		else if (this.timestampRange[0] < timestamp) {
			this.timestampRange[0] = timestamp;
			if (this.timestampRange[1] < this.timestampRange[0]) this.timestampRange[1] = this.timestampRange[0];
		}
		if (updateZero && (this.timestampZero === null || this.timestampZero < timestamp)) this.timestampZero = timestamp;
		Object.values(this.timestampSetCache).forEach((cache) => {
			while (cache.timestamps.length >= 2 && cache.timestamps[1] <= timestamp) cache.timestamps.shift();
			if (cache.timestamps.length > 0 && cache.timestamps[0] < timestamp) cache.timestamps[0] = timestamp;
		});
		Object.values(this.fields).forEach((field) => {
			field.clearBeforeTime(timestamp);
		});
	}
	updateRangeWithTimestamp(timestamp) {
		if (this.timestampRange === null) this.timestampRange = [timestamp, timestamp];
		else if (timestamp < this.timestampRange[0]) this.timestampRange[0] = timestamp;
		else if (timestamp > this.timestampRange[1]) this.timestampRange[1] = timestamp;
		if (this.timestampZero === null || timestamp < this.timestampZero) this.timestampZero = timestamp;
	}
	processTimestamp(key, timestamp) {
		this.updateRangeWithTimestamp(timestamp);
		if (this.enableTimestampSetCache) Object.values(this.timestampSetCache).forEach((cache) => {
			if (cache.keys.includes(key)) {
				let insertIndex = lowerBound(cache.timestamps, timestamp);
				if (cache.timestamps[insertIndex] !== timestamp) if (insertIndex === cache.timestamps.length) cache.timestamps.push(timestamp);
				else cache.timestamps.splice(insertIndex, 0, timestamp);
			}
		});
	}
	getChangedFields() {
		let output = this.changedFields;
		this.changedFields = /* @__PURE__ */ new Set();
		return output;
	}
	getFieldKeys() {
		return Object.keys(this.fields);
	}
	getFieldCount() {
		return Object.keys(this.fields).filter((field) => !this.isGenerated(field)).length;
	}
	getField(key) {
		if (key in this.fields) return this.fields[key];
		else return null;
	}
	setField(key, field) {
		this.fields[key] = field;
		this.changedFields.add(key);
		this.checkDSConsoleField(key);
	}
	getType(key) {
		if (key in this.fields) return this.fields[key].getType();
		else return null;
	}
	getStripingReference(key) {
		if (key in this.fields) return this.fields[key].getStripingReference();
		else return false;
	}
	getStructuredType(key) {
		if (key in this.fields) return this.fields[key].structuredType;
		else return null;
	}
	setStructuredType(key, type) {
		if (key in this.fields) {
			this.fields[key].structuredType = type;
			this.changedFields.add(key);
		}
	}
	getWpilibType(key) {
		if (key in this.fields) return this.fields[key].wpilibType;
		else return null;
	}
	setWpilibType(key, type) {
		if (key in this.fields) {
			this.fields[key].wpilibType = type;
			this.changedFields.add(key);
		}
	}
	getMetadataString(key) {
		if (key in this.fields) return this.fields[key].metadataString;
		else return "";
	}
	setMetadataString(key, type) {
		if (key in this.fields) {
			this.fields[key].metadataString = type;
			this.changedFields.add(key);
			delete this.fieldUnitCache[key];
		}
	}
	getUnit(key) {
		let getUnitImpl = () => {
			let structType = null;
			let structChildKey = "";
			let parentLength = 0;
			this.getFieldKeys().forEach((parentKey) => {
				if (parentKey.length > parentLength && key.startsWith(parentKey) && this.getStructuredType(parentKey) !== null) {
					structType = this.getStructuredType(parentKey);
					structChildKey = key.slice(parentKey.length + 1);
					parentLength = parentKey.length;
				}
			});
			if (structType !== null) {
				let structUnitInfo = Units.STRUCT_UNITS[structType];
				if (structUnitInfo !== void 0 && structChildKey in structUnitInfo) return structUnitInfo[structChildKey];
			}
			try {
				let metadataParsed = JSON.parse(this.fields[key].metadataString);
				if (typeof metadataParsed === "object") {
					let unitValue = "";
					[
						"unit",
						"units",
						"Unit",
						"Units"
					].forEach((key) => {
						if (key in metadataParsed) unitValue = metadataParsed[key].toLowerCase();
					});
					if (unitValue !== "" && unitValue in Units.UNIT_SUFFIXES) return Units.UNIT_SUFFIXES[unitValue];
				}
			} catch {}
			let unitLines = this.fields[key].metadataString.split("\n").filter((line) => line.toLowerCase().startsWith("unit"));
			for (let i = 0; i < unitLines.length; i++) {
				let unit = Units.getUnitForField(unitLines[i]);
				if (unit !== null) return unit;
			}
			let unit = Units.getUnitForField(key);
			if (unit !== null) return unit;
			if (key.endsWith("/length")) return null;
			let parentKey = this.getGeneratedParent(key);
			if (parentKey === null) return null;
			if (this.getType(parentKey) !== LoggableType_default.NumberArray) return null;
			return Units.getUnitForField(parentKey);
		};
		if (!(key in this.fields)) return null;
		if (this.fields[key].getType() !== LoggableType_default.Number) return null;
		if (!(key in this.fieldUnitCache)) this.fieldUnitCache[key] = getUnitImpl() ?? null;
		return this.fieldUnitCache[key];
	}
	getTypeWarning(key) {
		if (key in this.fields) return this.fields[key].typeWarning;
		else return false;
	}
	isGenerated(key) {
		return this.getGeneratedParent(key) !== null;
	}
	getGeneratedParent(key) {
		let parentKeys = Array.from(this.generatedParents);
		for (let i = 0; i < parentKeys.length; i++) {
			let parentKey = parentKeys[i];
			if (key.length > parentKey.length + 1 && key.startsWith(parentKey + "/")) return parentKey;
		}
		return null;
	}
	isGeneratedParent(key) {
		return this.generatedParents.has(key);
	}
	setGeneratedParent(key) {
		this.generatedParents.add(key);
	}
	getTimestamps(keys, uuid = null) {
		let output = [];
		keys = keys.filter((key) => key in this.fields);
		if (keys.length > 1) {
			let saveCache = false;
			if (uuid !== null && this.enableTimestampSetCache) {
				if (uuid in this.timestampSetCache && arraysEqual(this.timestampSetCache[uuid].keys, keys) && arraysEqual(this.timestampSetCache[uuid].sourceCounts, keys.map((key) => this.fields[key].getTimestamps().length))) return [...this.timestampSetCache[uuid].timestamps];
				this.timestampSetCache[uuid] = {
					keys,
					timestamps: [],
					sourceCounts: keys.map(() => 0)
				};
				saveCache = true;
			}
			output = [...new Set(keys.map((key) => this.fields[key].getTimestamps()).flat())];
			output.sort((a, b) => a - b);
			if (saveCache && uuid) {
				this.timestampSetCache[uuid].timestamps = output;
				this.timestampSetCache[uuid].sourceCounts = keys.map((key) => this.fields[key].getTimestamps().length);
			}
		} else if (keys.length === 1) output = [...this.fields[keys[0]].getTimestamps()];
		return output;
	}
	getTimestampRange() {
		if (this.timestampRange === null) return [...this.DEFAULT_TIMESTAMP_RANGE];
		else return [...this.timestampRange];
	}
	getTimestampDisplayOffset() {
		if (window.preferences) switch (window.preferences.timestamps) {
			case "start-zero": return -(this.timestampZero ?? 0);
			case "original": return 0;
		}
		return 0;
	}
	getLastTimestamp() {
		let timestamps = this.getTimestamps(this.getFieldKeys());
		return timestamps[timestamps.length - 1];
	}
	getFieldTree(includeGenerated = true, prefix = "") {
		let root = {};
		Object.keys(this.fields).forEach((key) => {
			if (!key.startsWith(prefix)) return;
			if (!includeGenerated && this.isGenerated(key)) return;
			let position = {
				fullKey: null,
				children: root
			};
			key = key.slice(prefix.length);
			splitLogKey(key.slice(key.startsWith("/") ? 1 : 0)).forEach((table) => {
				if (table === "") return;
				if (!(table in position.children)) position.children[table] = {
					fullKey: null,
					children: {}
				};
				position = position.children[table];
			});
			if (position.fullKey === null || !key.endsWith("/")) position.fullKey = key;
		});
		return root;
	}
	attemptQueuedStructures() {
		let queuedStructs = [...this.queuedStructs];
		let queuedStructArrays = [...this.queuedStructArrays];
		let queuedProtos = [...this.queuedProtos];
		this.queuedStructs = [];
		this.queuedStructArrays = [];
		this.queuedProtos = [];
		queuedStructs.forEach((item) => {
			this.putStruct(item.key, item.timestamp, item.value, item.schemaType, false);
		});
		queuedStructArrays.forEach((item) => {
			this.putStruct(item.key, item.timestamp, item.value, item.schemaType, true);
		});
		queuedProtos.forEach((item) => {
			this.putProto(item.key, item.timestamp, item.value, item.schemaType);
		});
	}
	getRange(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getRange(start, end, uuid);
	}
	getRaw(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getRaw(start, end, uuid);
	}
	getBoolean(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getBoolean(start, end, uuid, startOffset);
	}
	getNumber(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getNumber(start, end, uuid, startOffset);
	}
	getString(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getString(start, end, uuid, startOffset);
	}
	getBooleanArray(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getBooleanArray(start, end, uuid, startOffset);
	}
	getNumberArray(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getNumberArray(start, end, uuid, startOffset);
	}
	getStringArray(key, start, end, uuid, startOffset) {
		if (key in this.fields) return this.fields[key].getStringArray(start, end, uuid, startOffset);
	}
	putRaw(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.Raw);
		this.fields[key].putRaw(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.Raw) this.processTimestamp(key, timestamp);
		let schemaType = getSchemaType(key);
		if (schemaType !== null) {
			if (schemaType.startsWith("struct:")) {
				this.structDecoder.addSchema(schemaType.slice(STRUCT_PREFIX.length), value);
				this.photonDecoder.addSchema(schemaType.slice(STRUCT_PREFIX.length), value);
				this.attemptQueuedStructures();
			}
			if (schemaType.startsWith("photonstruct:")) {
				this.photonDecoder.addSchema(schemaType.slice(PHOTON_PREFIX.length), value);
				this.attemptQueuedStructures();
			}
		}
	}
	putBoolean(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.Boolean);
		this.fields[key].putBoolean(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.Boolean) this.processTimestamp(key, timestamp);
	}
	putNumber(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.Number);
		this.fields[key].putNumber(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.Number) this.processTimestamp(key, timestamp);
	}
	putString(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.String);
		this.fields[key].putString(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.String) this.processTimestamp(key, timestamp);
		if (key.endsWith("/.type")) {
			let parentKey = key.slice(0, -("/" + TYPE_KEY).length);
			this.createBlankField(parentKey, LoggableType_default.Empty);
			this.changedFields.add(parentKey);
			this.processTimestamp(parentKey, timestamp);
			this.setStructuredType(parentKey, value);
		}
	}
	putBooleanArray(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.BooleanArray);
		this.fields[key].putBooleanArray(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.BooleanArray) {
			this.processTimestamp(key, timestamp);
			this.setGeneratedParent(key);
			{
				let lengthKey = key + "/length";
				this.createBlankField(lengthKey, LoggableType_default.Number);
				this.processTimestamp(lengthKey, timestamp);
				this.fields[lengthKey].putNumber(timestamp, value.length);
				this.changedFields.add(lengthKey);
			}
			for (let i = 0; i < value.length; i++) {
				if (this.enableTimestampSetCache) this.processTimestamp(key + "/" + i.toString(), timestamp);
				let itemKey = key + "/" + i.toString();
				this.createBlankField(itemKey, LoggableType_default.Boolean);
				this.fields[itemKey].putBoolean(timestamp, value[i]);
				this.changedFields.add(itemKey);
			}
		}
	}
	putNumberArray(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.NumberArray);
		this.fields[key].putNumberArray(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.NumberArray) {
			this.processTimestamp(key, timestamp);
			this.setGeneratedParent(key);
			{
				let lengthKey = key + "/length";
				this.createBlankField(lengthKey, LoggableType_default.Number);
				this.processTimestamp(lengthKey, timestamp);
				this.fields[lengthKey].putNumber(timestamp, value.length);
				this.changedFields.add(lengthKey);
			}
			for (let i = 0; i < value.length; i++) {
				if (this.enableTimestampSetCache) this.processTimestamp(key + "/" + i.toString(), timestamp);
				let itemKey = key + "/" + i.toString();
				this.createBlankField(itemKey, LoggableType_default.Number);
				this.fields[itemKey].putNumber(timestamp, value[i]);
				this.changedFields.add(itemKey);
			}
		}
	}
	putStringArray(key, timestamp, value) {
		this.createBlankField(key, LoggableType_default.StringArray);
		this.fields[key].putStringArray(timestamp, value);
		this.changedFields.add(key);
		if (this.fields[key].getType() === LoggableType_default.StringArray) {
			this.processTimestamp(key, timestamp);
			this.setGeneratedParent(key);
			{
				let lengthKey = key + "/length";
				this.createBlankField(lengthKey, LoggableType_default.Number);
				this.processTimestamp(lengthKey, timestamp);
				this.fields[lengthKey].putNumber(timestamp, value.length);
				this.changedFields.add(lengthKey);
			}
			for (let i = 0; i < value.length; i++) {
				if (this.enableTimestampSetCache) this.processTimestamp(key + "/" + i.toString(), timestamp);
				let itemKey = key + "/" + i.toString();
				this.createBlankField(itemKey, LoggableType_default.String);
				this.fields[itemKey].putString(timestamp, value[i]);
				this.changedFields.add(itemKey);
			}
		}
	}
	putUnknownStruct(key, timestamp, value, allowRootWrite = false) {
		if (value === null) return;
		switch (typeof value) {
			case "boolean":
				if (!allowRootWrite) return;
				this.putBoolean(key, timestamp, value);
				return;
			case "number":
				if (!allowRootWrite) return;
				this.putNumber(key, timestamp, value);
				return;
			case "string":
				if (!allowRootWrite) return;
				this.putString(key, timestamp, value);
				return;
		}
		if (value instanceof Uint8Array) {
			if (!allowRootWrite) return;
			this.putRaw(key, timestamp, value);
			return;
		}
		if (value instanceof Map) for (const [objectKey, objectValue] of value.entries()) this.putUnknownStruct(key + "/" + objectKey, timestamp, objectValue, true);
		else if (Array.isArray(value)) {
			let existingType = this.getType(key);
			if (allowRootWrite && (value.length > 0 ? checkArrayType(value, "boolean") : existingType === LoggableType_default.BooleanArray)) this.putBooleanArray(key, timestamp, value);
			else if (allowRootWrite && (value.length > 0 ? checkArrayType(value, "number") : existingType === LoggableType_default.NumberArray)) this.putNumberArray(key, timestamp, value);
			else if (allowRootWrite && (value.length > 0 ? checkArrayType(value, "string") : existingType === LoggableType_default.StringArray)) this.putStringArray(key, timestamp, value);
			else {
				{
					let lengthKey = key + "/length";
					this.createBlankField(lengthKey, LoggableType_default.Number);
					this.processTimestamp(lengthKey, timestamp);
					this.fields[lengthKey].putNumber(timestamp, value.length);
				}
				for (let i = 0; i < value.length; i++) this.putUnknownStruct(key + "/" + i.toString(), timestamp, value[i], true);
			}
		} else if (typeof value === "object") for (const [objectKey, objectValue] of Object.entries(value)) this.putUnknownStruct(key + "/" + objectKey, timestamp, objectValue, true);
	}
	putJSON(key, timestamp, value) {
		this.putString(key, timestamp, value);
		if (this.fields[key].getType() === LoggableType_default.String) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, "JSON");
			let decodedValue = null;
			try {
				decodedValue = JSON.parse(value);
			} catch {}
			if (decodedValue !== null) this.putUnknownStruct(key, timestamp, decodedValue);
		}
	}
	putMsgpack(key, timestamp, value) {
		this.putRaw(key, timestamp, value);
		if (this.fields[key].getType() === LoggableType_default.Raw) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, "MessagePack");
			let decodedValue = null;
			try {
				decodedValue = this.msgpackDecoder.decode(value);
			} catch {}
			if (decodedValue !== null) this.putUnknownStruct(key, timestamp, decodedValue);
		}
	}
	putPhotonStruct(key, timestamp, value, schemaType) {
		this.putRaw(key, timestamp, value);
		if (this.fields[key].getType() === LoggableType_default.Raw) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, schemaType);
			let decodedData = null;
			try {
				decodedData = this.photonDecoder.decode(schemaType, value);
			} catch {}
			if (decodedData !== null) {
				this.putUnknownStruct(key, timestamp, decodedData.data);
				Object.entries(decodedData.schemaTypes).forEach(([childKey, schemaType]) => {
					let fullChildKey = key + "/" + childKey;
					this.createBlankField(fullChildKey, LoggableType_default.Empty);
					this.processTimestamp(fullChildKey, timestamp);
					this.setStructuredType(fullChildKey, schemaType);
				});
			} else this.queuedStructs.push({
				key,
				timestamp,
				value,
				schemaType
			});
		}
	}
	putStruct(key, timestamp, value, schemaType, isArray) {
		this.putRaw(key, timestamp, value);
		if (this.fields[key].getType() === LoggableType_default.Raw) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, schemaType + (isArray ? "[]" : ""));
			if ((schemaType === "Translation3d" || schemaType === "Pose3d" || schemaType === "Transform3d") && value.length > 5e3) return;
			let decodedData = null;
			try {
				decodedData = isArray ? this.structDecoder.decodeArray(schemaType, value) : this.structDecoder.decode(schemaType, value);
			} catch {}
			if (decodedData !== null) {
				this.putUnknownStruct(key, timestamp, decodedData.data);
				Object.entries(decodedData.schemaTypes).forEach(([childKey, schemaType]) => {
					let fullChildKey = key + "/" + childKey;
					this.createBlankField(fullChildKey, LoggableType_default.Empty);
					this.processTimestamp(fullChildKey, timestamp);
					this.setStructuredType(fullChildKey, schemaType);
				});
			} else (isArray ? this.queuedStructArrays : this.queuedStructs).push({
				key,
				timestamp,
				value,
				schemaType
			});
		}
	}
	putProto(key, timestamp, value, schemaType) {
		if (schemaType === "FileDescriptorProto") {
			this.protoDecoder.addDescriptor(value);
			this.putRaw(key, timestamp, value);
			this.attemptQueuedStructures();
			return;
		}
		this.putRaw(key, timestamp, value);
		if (this.fields[key].getType() === LoggableType_default.Raw) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, ProtoDecoder.getFriendlySchemaType(schemaType));
			let decodedData = null;
			try {
				decodedData = this.protoDecoder.decode(schemaType, value);
			} catch {}
			if (decodedData !== null) {
				this.putUnknownStruct(key, timestamp, decodedData.data);
				Object.entries(decodedData.schemaTypes).forEach(([childKey, schemaType]) => {
					let fullChildKey = key + "/" + childKey;
					this.createBlankField(fullChildKey, LoggableType_default.Empty);
					this.processTimestamp(fullChildKey, timestamp);
					this.setStructuredType(fullChildKey, schemaType);
				});
			} else this.queuedProtos.push({
				key,
				timestamp,
				value,
				schemaType
			});
		}
	}
	putPose(key, timestamp, pose) {
		const translationKey = key + "/translation";
		const rotationKey = key + "/rotation";
		this.putNumber(translationKey + "/x", timestamp, pose.translation[0]);
		this.putNumber(translationKey + "/y", timestamp, pose.translation[1]);
		this.putNumber(rotationKey + "/value", timestamp, pose.rotation);
		if (!(key in this.fields)) {
			this.createBlankField(key, LoggableType_default.Empty);
			this.setStructuredType(key, "Pose2d");
			this.setGeneratedParent(key);
			this.processTimestamp(key, timestamp);
		}
		if (!(translationKey in this.fields)) {
			this.createBlankField(translationKey, LoggableType_default.Empty);
			this.setStructuredType(translationKey, "Translation2d");
			this.processTimestamp(translationKey, timestamp);
		}
		if (!(rotationKey in this.fields)) {
			this.createBlankField(rotationKey, LoggableType_default.Empty);
			this.setStructuredType(rotationKey, "Rotation2d");
			this.processTimestamp(rotationKey, timestamp);
		}
	}
	putPose3d(key, timestamp, translation, quaternion) {
		const translationKey = key + "/translation";
		const rotationKey = key + "/rotation";
		const quaternionKey = rotationKey + "/q";
		this.putNumber(translationKey + "/x", timestamp, translation[0]);
		this.putNumber(translationKey + "/y", timestamp, translation[1]);
		this.putNumber(translationKey + "/z", timestamp, translation[2]);
		[
			"w",
			"x",
			"y",
			"z"
		].forEach((axis, i) => this.putNumber(quaternionKey + "/" + axis, timestamp, quaternion[i]));
		const types = [
			[key, "Pose3d"],
			[translationKey, "Translation3d"],
			[rotationKey, "Rotation3d"],
			[quaternionKey, "Quaternion"]
		];
		for (const [fieldKey, type] of types) {
			if (fieldKey in this.fields) continue;
			this.createBlankField(fieldKey, LoggableType_default.Empty);
			this.setStructuredType(fieldKey, type);
			if (fieldKey === key) this.setGeneratedParent(key);
			this.processTimestamp(fieldKey, timestamp);
		}
	}
	putTranslationArray(key, timestamp, translations) {
		if (!(key in this.fields)) {
			this.createBlankField(key, LoggableType_default.Empty);
			this.setStructuredType(key, "Translation2d[]");
			this.setGeneratedParent(key);
			this.processTimestamp(key, timestamp);
		}
		this.putNumber(key + "/length", timestamp, translations.length);
		for (let i = 0; i < translations.length; i++) {
			const itemKey = key + "/" + i.toString();
			if (!(itemKey in this.fields)) {
				this.createBlankField(itemKey, LoggableType_default.Empty);
				this.setStructuredType(itemKey, "Translation2d");
				this.processTimestamp(itemKey, timestamp);
			}
			this.putNumber(itemKey + "/x", timestamp, translations[i][0]);
			this.putNumber(itemKey + "/y", timestamp, translations[i][1]);
		}
	}
	putTranslation3d(key, timestamp, translation) {
		if (!(key in this.fields)) {
			this.createBlankField(key, LoggableType_default.Empty);
			this.setStructuredType(key, "Translation3d");
			this.setGeneratedParent(key);
			this.processTimestamp(key, timestamp);
		}
		this.putNumber(key + "/x", timestamp, translation[0]);
		this.putNumber(key + "/y", timestamp, translation[1]);
		this.putNumber(key + "/z", timestamp, translation[2]);
	}
	putTranslation3dArray(key, timestamp, translations) {
		const bytes = new Uint8Array(translations.length * 24);
		const view = new DataView(bytes.buffer);
		translations.forEach((t, i) => {
			view.setFloat64(i * 24, t[0], true);
			view.setFloat64(i * 24 + 8, t[1], true);
			view.setFloat64(i * 24 + 16, t[2], true);
		});
		this.putRaw(key, timestamp, bytes);
		if (this.fields[key].getType() === LoggableType_default.Raw) {
			this.setGeneratedParent(key);
			this.setStructuredType(key, "Translation3d[]");
		}
	}
	deleteFieldsWithPrefix(prefix) {
		Object.keys(this.fields).filter((key) => key === prefix || key.startsWith(prefix + "/")).forEach((key) => this.deleteField(key));
	}
	mergeWith(source, prefix = "") {
		let offset = this.timestampRange !== null && source.timestampRange !== null ? getMergeOffset(this, source) : 0;
		let sourceSerialized = source.toSerialized();
		Object.values(sourceSerialized.fields).forEach((field) => {
			let typedField = field;
			typedField.timestamps = typedField.timestamps.map((timestamp) => timestamp + offset);
		});
		if (sourceSerialized.timestampRange !== null) sourceSerialized.timestampRange = sourceSerialized.timestampRange.map((timestamp) => timestamp + offset);
		if (sourceSerialized.timestampZero !== null && sourceSerialized.timestampZero !== void 0) sourceSerialized.timestampZero += offset;
		Object.entries(sourceSerialized.fields).forEach(([key, value]) => {
			let targetKey = applyKeyPrefix(prefix, key);
			if (prefix.length > 0 && targetKey === prefix) return;
			this.fields[targetKey] = LogField.fromSerialized(value);
		});
		sourceSerialized.generatedParents.map((key) => {
			this.generatedParents.add(applyKeyPrefix(prefix, key));
		});
		if (sourceSerialized.timestampRange !== null) if (this.timestampRange === null) this.timestampRange = [sourceSerialized.timestampRange[0], sourceSerialized.timestampRange[1]];
		else this.timestampRange = [Math.min(this.timestampRange[0], sourceSerialized.timestampRange[0]), Math.max(this.timestampRange[1], sourceSerialized.timestampRange[1])];
		if (sourceSerialized.timestampZero !== null && sourceSerialized.timestampZero !== void 0) if (this.timestampZero === null) this.timestampZero = sourceSerialized.timestampZero;
		else this.timestampZero = Math.min(this.timestampZero, sourceSerialized.timestampZero);
		this.structDecoder = StructDecoder.fromSerialized({
			schemaStrings: {
				...this.structDecoder.toSerialized().schemaStrings,
				...sourceSerialized.structDecoder.schemaStrings
			},
			schemas: {
				...this.structDecoder.toSerialized().schemas,
				...sourceSerialized.structDecoder.schemas
			}
		});
		let protoDescriptors = [];
		this.protoDecoder.toSerialized().forEach((descriptor) => {
			protoDescriptors.push(descriptor);
		});
		sourceSerialized.protoDecoder.forEach((descriptor) => {
			protoDescriptors.push(descriptor);
		});
		this.protoDecoder = ProtoDecoder.fromSerialized(protoDescriptors);
		return offset;
	}
	toSerialized() {
		let result = {
			fields: {},
			generatedParents: Array.from(this.generatedParents),
			timestampRange: this.timestampRange,
			timestampZero: this.timestampZero,
			structDecoder: this.structDecoder.toSerialized(),
			protoDecoder: this.protoDecoder.toSerialized(),
			queuedStructs: this.queuedStructs,
			queuedStructArrays: this.queuedStructArrays,
			queuedProtos: this.queuedProtos
		};
		Object.entries(this.fields).forEach(([key, value]) => {
			result.fields[key] = value.toSerialized();
		});
		return result;
	}
	static fromSerialized(serializedData) {
		let log = new Log();
		Object.entries(serializedData.fields).forEach(([key, value]) => {
			log.fields[key] = LogField.fromSerialized(value);
		});
		log.generatedParents = new Set(serializedData.generatedParents);
		log.timestampRange = serializedData.timestampRange;
		log.timestampZero = serializedData.timestampZero !== void 0 ? serializedData.timestampZero : null;
		log.structDecoder = StructDecoder.fromSerialized(serializedData.structDecoder);
		log.protoDecoder = ProtoDecoder.fromSerialized(serializedData.protoDecoder);
		log.queuedStructs = serializedData.queuedStructs;
		log.queuedStructArrays = serializedData.queuedStructArrays;
		log.queuedProtos = serializedData.queuedProtos;
		return log;
	}
};
//#endregion
export { ExtensionCodec as a, utf8Count as c, ensureUint8Array as i, utf8Encode as l, LogField as n, setInt64 as o, Decoder as r, setUint64 as s, Log as t };
