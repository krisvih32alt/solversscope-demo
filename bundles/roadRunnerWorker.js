// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
import { t as Units } from "./chunk/units-BF5kJkqA.js";
//#region src/hub/dataSources/roadrunnerlog/RRLOGCommon.ts
var StructSchema = class {
	fields = /* @__PURE__ */ new Map();
};
var PrimitiveSchema;
(function(PrimitiveSchema) {
	PrimitiveSchema[PrimitiveSchema["INT"] = 0] = "INT";
	PrimitiveSchema[PrimitiveSchema["LONG"] = 1] = "LONG";
	PrimitiveSchema[PrimitiveSchema["DOUBLE"] = 2] = "DOUBLE";
	PrimitiveSchema[PrimitiveSchema["STRING"] = 3] = "STRING";
	PrimitiveSchema[PrimitiveSchema["BOOLEAN"] = 4] = "BOOLEAN";
})(PrimitiveSchema || (PrimitiveSchema = {}));
var EnumSchema = class {
	constants = [];
};
var ArraySchema = class {
	schema;
	constructor(schema) {
		this.schema = schema;
	}
};
//#endregion
//#region src/hub/dataSources/roadrunnerlog/RRLOGDecoder.ts
var RRLOGDecoder = class {
	SUPPORTED_LOG_REVISIONS = [0, 1];
	STRING_DECODER = new TextDecoder("UTF-8");
	magic = null;
	logRevision = null;
	firstRRTimestamp = null;
	lastTimestamp = 0;
	lastProgressTimestamp = 0;
	keyIDs = {};
	keySchemas = {};
	decode(log, dataArray, progressCallback) {
		let dataBuffer = new DataView(dataArray.buffer);
		let offset = 0;
		function shiftOffset(shift) {
			return (offset += shift) - shift;
		}
		const readString = () => {
			let len = dataBuffer.getInt32(shiftOffset(4));
			let string = this.STRING_DECODER.decode(dataArray.subarray(offset, offset + len));
			offset += len;
			return string;
		};
		function readSchema() {
			let schemaType = dataBuffer.getInt32(shiftOffset(4));
			if (schemaType === 0) {
				let schema = new StructSchema();
				let numFields = dataBuffer.getInt32(shiftOffset(4));
				for (let i = 0; i < numFields; i++) schema.fields.set(readString(), readSchema());
				return schema;
			} else if (schemaType === 1) return PrimitiveSchema.INT;
			else if (schemaType === 2) return PrimitiveSchema.LONG;
			else if (schemaType === 3) return PrimitiveSchema.DOUBLE;
			else if (schemaType === 4) return PrimitiveSchema.STRING;
			else if (schemaType === 5) return PrimitiveSchema.BOOLEAN;
			else if (schemaType === 6) {
				let schema = new EnumSchema();
				let numConstants = dataBuffer.getInt32(shiftOffset(4));
				for (let i = 0; i < numConstants; i++) schema.constants.push(readString());
				return schema;
			} else if (schemaType === 7) return new ArraySchema(readSchema());
			else throw "Unknown schema type: " + schemaType;
		}
		function arraySchemaCount(schema) {
			if (schema instanceof StructSchema) {
				let count = 0;
				for (const entry of schema.fields.entries()) count += arraySchemaCount(entry[1]);
				return count;
			} else if (schema instanceof ArraySchema) return 1 + arraySchemaCount(schema.schema);
			else return 0;
		}
		function readMsg(schema) {
			if (schema instanceof StructSchema) {
				let msg = /* @__PURE__ */ new Map();
				for (const [key, value] of schema.fields.entries()) msg.set(key, readMsg(value));
				return msg;
			} else if (schema === PrimitiveSchema.INT) return dataBuffer.getInt32(shiftOffset(4));
			else if (schema === PrimitiveSchema.LONG) return dataBuffer.getBigInt64(shiftOffset(8));
			else if (schema === PrimitiveSchema.DOUBLE) return dataBuffer.getFloat64(shiftOffset(8));
			else if (schema === PrimitiveSchema.STRING) return readString();
			else if (schema === PrimitiveSchema.BOOLEAN) return dataArray[shiftOffset(1)] !== 0;
			else if (schema instanceof EnumSchema) {
				let ordinal = dataBuffer.getInt32(shiftOffset(4));
				return schema.constants[ordinal];
			} else if (schema instanceof ArraySchema) {
				let size = dataBuffer.getInt32(shiftOffset(4));
				let msg = [];
				for (let i = 0; i < size; ++i) msg.push(readMsg(schema.schema));
				return msg;
			} else throw "Unknown schema type: " + schema;
		}
		const rrTimestampToSeconds = (rrTimestamp) => {
			if (this.firstRRTimestamp === null) this.firstRRTimestamp = rrTimestamp;
			return Number(rrTimestamp - this.firstRRTimestamp) / 1e9;
		};
		try {
			if (this.magic === null) {
				this.magic = this.STRING_DECODER.decode(dataArray.subarray(offset, offset + 2));
				shiftOffset(2);
				if (!(this.magic === "RR")) return false;
			}
			if (this.logRevision === null) {
				this.logRevision = dataBuffer.getInt16(shiftOffset(2));
				if (!this.SUPPORTED_LOG_REVISIONS.includes(this.logRevision)) return false;
			}
			while (true) {
				if (this.STRING_DECODER.decode(dataArray.subarray(offset, offset + 2)) === "RR") {
					shiftOffset(2);
					this.logRevision = dataBuffer.getInt16(shiftOffset(2));
					if (!this.SUPPORTED_LOG_REVISIONS.includes(this.logRevision)) return false;
					this.keyIDs = {};
					this.keySchemas = {};
				}
				let type;
				try {
					type = dataBuffer.getInt32(shiftOffset(4));
					if (type === void 0) break;
					let keyID;
					switch (type) {
						case 0:
							keyID = Object.keys(this.keyIDs).length;
							this.keyIDs[keyID] = readString();
							let newSchema = readSchema();
							this.keySchemas[keyID] = newSchema;
							if (this.logRevision === 0) shiftOffset(4 * arraySchemaCount(newSchema));
							break;
						case 1:
							keyID = dataBuffer.getInt32(shiftOffset(4));
							let key = this.keyIDs[keyID];
							let schema = this.keySchemas[keyID];
							let msg = readMsg(schema);
							if ((key === "OPMODE_PRE_INIT" || key === "OPMODE_PRE_START" || key === "OPMODE_POST_STOP" || key === "TIMESTAMP") && typeof msg === "bigint") {
								this.lastTimestamp = rrTimestampToSeconds(msg);
								if (key === "OPMODE_PRE_START") log.putBoolean("RUNNING", this.lastTimestamp + .05, true);
								else if (key === "OPMODE_POST_STOP") log.putBoolean("RUNNING", this.lastTimestamp, false);
							} else if (msg instanceof Map && msg.has("timestamp")) {
								let timestamp = msg.get("timestamp");
								if (timestamp !== void 0 && typeof timestamp === "bigint") this.lastTimestamp = rrTimestampToSeconds(timestamp);
							}
							let timestamp = this.lastTimestamp;
							switch (typeof msg) {
								case "boolean":
									log.putBoolean(key, timestamp, msg);
									break;
								case "number":
									log.putNumber(key, timestamp, msg);
									break;
								case "bigint":
									log.putNumber(key, timestamp, Number(msg));
									break;
								case "string":
									log.putString(key, timestamp, msg);
									break;
								default:
									if (msg instanceof Map && msg.has("x") && msg.has("y") && msg.has("heading")) log.putPose(key, timestamp, {
										translation: [Units.convert(msg.get("x"), "inches", "meters"), Units.convert(msg.get("y"), "inches", "meters")],
										rotation: msg.get("heading")
									});
									else log.putUnknownStruct(key, timestamp, msg, true);
									break;
							}
							break;
					}
				} catch (e) {
					if (e instanceof RangeError && e.message === "Offset is outside the bounds of the DataView") break;
					else {
						console.error(e);
						return false;
					}
				}
				if (progressCallback !== void 0) {
					let now = (/* @__PURE__ */ new Date()).getTime();
					if (now - this.lastProgressTimestamp > 1e3 / 60) {
						this.lastProgressTimestamp = now;
						progressCallback(offset / dataBuffer.byteLength);
					}
				}
			}
			return true;
		} catch (e) {
			console.error(e);
			return false;
		}
	}
};
//#endregion
//#region src/hub/dataSources/roadrunnerlog/roadRunnerWorker.ts
function sendResponse(response) {
	self.postMessage(response);
}
self.onmessage = (event) => {
	let request = event.data;
	if (request.type !== "start") return;
	let progress = (value) => {
		sendResponse({
			type: "progress",
			value
		});
	};
	let log = new Log(false);
	if (new RRLOGDecoder().decode(log, request.data[0], progress)) {
		progress(1);
		sendResponse({
			type: "initial",
			log: log.toSerialized(),
			isPartial: false
		});
	} else sendResponse({ type: "failed" });
};
//#endregion
