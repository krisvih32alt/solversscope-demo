// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as LoggableType_default } from "./LoggableType-BV8Cdsj1.js";
import { M as PROTO_PREFIX, N as STRUCT_PREFIX, j as PHOTON_PREFIX } from "./RobotState-C9l7ZUc7.js";
import { t as CustomSchemas } from "./CustomSchemas--RrErMBV.js";
import { n as TEXT_DECODER } from "./WPILOGShared-Ci9OHzgW.js";
//#region src/hub/dataSources/rlog/RLOGDecoder.ts
var RLOGDecoder = class {
	SUPPORTED_LOG_REVISIONS = [1, 2];
	STRING_DECODER = new TextDecoder("UTF-8");
	MIN_TIMESTAMP_STEP = 1e-4;
	MAX_TIMESTAMP_STEP = 60;
	isFile;
	logRevision = null;
	lastTimestamp = null;
	lastTimestampCorrupted = null;
	lastProgressTimestamp = 0;
	keyIDs = {};
	keyTypes = {};
	constructor(isFile) {
		this.isFile = isFile;
	}
	decode(log, dataArray, progressCallback) {
		let dataBuffer = new DataView(dataArray.buffer);
		let offset = 0;
		function shiftOffset(shift) {
			return (offset += shift) - shift;
		}
		try {
			if (this.logRevision === null) {
				this.logRevision = dataArray[shiftOffset(1)];
				if (!this.SUPPORTED_LOG_REVISIONS.includes(this.logRevision)) return false;
			}
			shiftOffset(1);
			mainLoop: while (true) {
				if (offset >= dataArray.length) break mainLoop;
				let timestamp = dataBuffer.getFloat64(shiftOffset(8));
				if (timestamp < 0) timestamp = 0;
				if (this.isFile && this.lastTimestamp !== null && (isNaN(timestamp) || timestamp === null || timestamp < this.lastTimestamp + this.MIN_TIMESTAMP_STEP || timestamp > this.lastTimestamp + this.MAX_TIMESTAMP_STEP)) {
					if (this.lastTimestamp !== this.lastTimestampCorrupted) console.warn("Corrupted log data skipped near " + this.lastTimestamp.toFixed(2) + " seconds (byte " + (offset - 8).toString() + ")");
					this.lastTimestampCorrupted = this.lastTimestamp;
					offset -= 7;
					continue;
				}
				this.lastTimestamp = timestamp;
				readLoop: while (true) {
					let type = dataArray[shiftOffset(1)];
					if (type === void 0) break readLoop;
					let keyID;
					switch (type) {
						case 0: break readLoop;
						case 1:
							keyID = dataBuffer.getInt16(shiftOffset(2));
							let keyLength = dataBuffer.getInt16(shiftOffset(2));
							let newKey = this.STRING_DECODER.decode(dataArray.subarray(offset, offset + keyLength));
							offset += keyLength;
							this.keyIDs[keyID] = newKey;
							if (this.logRevision === 2) {
								let typeLength = dataBuffer.getInt16(shiftOffset(2));
								let newType = this.STRING_DECODER.decode(dataArray.subarray(offset, offset + typeLength));
								offset += typeLength;
								this.keyTypes[keyID] = newType;
							}
							break;
						case 2:
							keyID = dataBuffer.getInt16(shiftOffset(2));
							let key = this.keyIDs[keyID];
							if (this.logRevision === 2) {
								let valueLength = dataBuffer.getInt16(shiftOffset(2));
								let value = dataArray.subarray(offset, offset + valueLength);
								let type = this.keyTypes[keyID];
								switch (type) {
									case "boolean":
										if (value.length !== 1) throw "Not a boolean";
										log.putBoolean(key, timestamp, value[0] !== 0);
										break;
									case "int":
									case "int64":
										if (value.length !== 8) throw "Not an integer";
										log.putNumber(key, timestamp, Number(dataBuffer.getBigInt64(offset)));
										break;
									case "float":
										if (value.length !== 4) throw "Not a float";
										log.putNumber(key, timestamp, Number(dataBuffer.getFloat32(offset)));
										break;
									case "double":
										if (value.length !== 8) throw "Not a double";
										log.putNumber(key, timestamp, Number(dataBuffer.getFloat64(offset)));
										break;
									case "string":
										log.putString(key, timestamp, TEXT_DECODER.decode(value));
										break;
									case "boolean[]":
										{
											let array = [];
											value.forEach((x) => {
												array.push(x !== 0);
											});
											log.putBooleanArray(key, timestamp, array);
										}
										break;
									case "int[]":
									case "int64[]":
										{
											if (value.length % 8 !== 0) throw "Not an integer array";
											let array = [];
											for (let position = 0; position < value.length; position += 8) array.push(Number(dataBuffer.getBigInt64(offset + position)));
											log.putNumberArray(key, timestamp, array);
										}
										break;
									case "float[]":
										{
											if (value.length % 4 !== 0) throw "Not a float array";
											let array = [];
											for (let position = 0; position < value.length; position += 4) array.push(dataBuffer.getFloat32(offset + position));
											log.putNumberArray(key, timestamp, array);
										}
										break;
									case "double[]":
										{
											if (value.length % 8 !== 0) throw "Not a double array";
											let array = [];
											for (let position = 0; position < value.length; position += 8) array.push(dataBuffer.getFloat64(offset + position));
											log.putNumberArray(key, timestamp, array);
										}
										break;
									case "string[]":
										{
											let size = dataBuffer.getUint32(offset);
											if (size > (value.length - 4) / 4) throw "Not a string array";
											let array = [];
											let position = 4;
											for (let i = 0; i < size; i++) {
												let stringSize = dataBuffer.getUint32(offset + position);
												array.push(TEXT_DECODER.decode(value.subarray(position + 4, position + 4 + stringSize)));
												position += 4 + stringSize;
											}
											log.putStringArray(key, timestamp, array);
										}
										break;
									case "json":
										log.putJSON(key, timestamp, TEXT_DECODER.decode(value));
										break;
									case "msgpack":
										log.putMsgpack(key, timestamp, value);
										break;
									default:
										if (type.startsWith("struct:")) {
											let schemaType = type.split(STRUCT_PREFIX)[1];
											if (schemaType.endsWith("[]")) log.putStruct(key, timestamp, value, schemaType.slice(0, -2), true);
											else log.putStruct(key, timestamp, value, schemaType, false);
										} else if (type.startsWith("photonstruct:")) {
											let schemaType = type.split(PHOTON_PREFIX)[1];
											log.putPhotonStruct(key, timestamp, value, schemaType);
										} else if (type.startsWith("proto:")) {
											let schemaType = type.split(PROTO_PREFIX)[1];
											log.putProto(key, timestamp, value, schemaType);
										} else {
											log.putRaw(key, timestamp, value);
											if (CustomSchemas.has(type)) {
												try {
													CustomSchemas.get(type)(log, key, timestamp, value);
												} catch {
													console.error("Failed to decode custom schema \"" + type + "\"");
												}
												log.setGeneratedParent(key);
											}
										}
										break;
								}
								offset += valueLength;
							} else if (this.logRevision === 1) switch (dataArray[shiftOffset(1)]) {
								case 0:
									switch (log.getType(key)) {
										case LoggableType_default.Raw:
											log.putRaw(key, timestamp, new Uint8Array());
											break;
										case LoggableType_default.Boolean:
											log.putBoolean(key, timestamp, false);
											break;
										case LoggableType_default.Number:
											log.putNumber(key, timestamp, 0);
											break;
										case LoggableType_default.String:
											log.putString(key, timestamp, "");
											break;
										case LoggableType_default.BooleanArray:
											log.putBooleanArray(key, timestamp, []);
											break;
										case LoggableType_default.NumberArray:
											log.putNumberArray(key, timestamp, []);
											break;
										case LoggableType_default.StringArray:
											log.putStringArray(key, timestamp, []);
											break;
									}
									break;
								case 1:
									log.putBoolean(key, timestamp, dataArray[shiftOffset(1)] !== 0);
									break;
								case 9:
									log.putRaw(key, timestamp, new Uint8Array([dataArray[shiftOffset(1)]]));
									break;
								case 3:
									log.putNumber(key, timestamp, dataBuffer.getInt32(shiftOffset(4)));
									break;
								case 5:
									log.putNumber(key, timestamp, dataBuffer.getFloat64(shiftOffset(8)));
									break;
								case 7:
									let stringLength = dataBuffer.getInt16(shiftOffset(2));
									let string = this.STRING_DECODER.decode(dataArray.subarray(offset, offset + stringLength));
									offset += stringLength;
									log.putString(key, timestamp, string);
									break;
								case 2:
									let booleanArrayLength = dataBuffer.getInt16(shiftOffset(2));
									let booleanArray = [];
									for (let i = 0; i < booleanArrayLength; i++) booleanArray.push(dataArray[shiftOffset(1)] !== 0);
									log.putBooleanArray(key, timestamp, booleanArray);
									break;
								case 10:
									let byteArrayLength = dataBuffer.getInt16(shiftOffset(2));
									let byteArray = [];
									for (let i = 0; i < byteArrayLength; i++) byteArray.push(dataArray[shiftOffset(1)]);
									log.putRaw(key, timestamp, new Uint8Array(byteArray));
									break;
								case 4:
									let integerArrayLength = dataBuffer.getInt16(shiftOffset(2));
									let integerArray = [];
									for (let i = 0; i < integerArrayLength; i++) integerArray.push(dataBuffer.getInt32(shiftOffset(4)));
									log.putNumberArray(key, timestamp, integerArray);
									break;
								case 6:
									let doubleArrayLength = dataBuffer.getInt16(shiftOffset(2));
									let doubleArray = [];
									for (let i = 0; i < doubleArrayLength; i++) doubleArray.push(dataBuffer.getFloat64(shiftOffset(8)));
									log.putNumberArray(key, timestamp, doubleArray);
									break;
								case 8:
									let stringArraylength = dataBuffer.getInt16(shiftOffset(2));
									let stringArray = [];
									for (let i = 0; i < stringArraylength; i++) {
										let stringLength = dataBuffer.getInt16(shiftOffset(2));
										stringArray.push(this.STRING_DECODER.decode(dataArray.subarray(offset, offset + stringLength)));
										offset += stringLength;
									}
									log.putStringArray(key, timestamp, stringArray);
									break;
							}
							break;
					}
					if (progressCallback !== void 0) {
						let now = (/* @__PURE__ */ new Date()).getTime();
						if (now - this.lastProgressTimestamp > 1e3 / 60) {
							this.lastProgressTimestamp = now;
							progressCallback(offset / dataBuffer.byteLength);
						}
					}
				}
			}
			return true;
		} catch {
			return false;
		}
	}
};
//#endregion
export { RLOGDecoder as t };
