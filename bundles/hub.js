// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { r as getRobotAddress } from "./chunk/Preferences-V8eaWBZe.js";
import { a as IS_LITE, i as Distribution, r as DISTRIBUTION } from "./chunk/buildConstants-OOWIXh_-.js";
import { a as ExtensionCodec, c as utf8Count, i as ensureUint8Array, l as utf8Encode, n as LogField, o as setInt64, r as Decoder, s as setUint64, t as Log } from "./chunk/Log-DfQCUt5K.js";
import { n as LineGraphFilter_default, t as Units } from "./chunk/units-BF5kJkqA.js";
import { S as upperBound, _ as scaleValue, c as cleanFloat, g as lowerBound, h as jsonCopy, i as calcMockProgress, l as createUUID, m as indexArray, n as arraysEqual, o as checkArrayType, p as htmlEncode, r as calcAxisStepSize, s as clampValue, v as scaleValueClamped, y as setsEqual } from "./chunk/util-BgHlotQN.js";
import { t as LoggableType_default } from "./chunk/LoggableType-BV8Cdsj1.js";
import { A as PHOENIX_PREFIX, B as isChildLog, C as LogFieldIterator, D as getURCLKeys, E as getOrDefault, F as extractMergePrefix, H as isSchema, I as filterFieldByPrefixes, L as getChildLogExtension, M as PROTO_PREFIX, N as STRUCT_PREFIX, O as logValuesEqual, P as applyKeyPrefix, S as getUtilityKey, T as getLogValueText, U as removeMergePrefix, V as isMergePrefix, _ as getEnabledKey, a as ENABLED_KEYS, b as getRobotStateRanges, c as MATCH_TYPE_KEYS, d as SYSTEM_TIME_KEYS, f as UTILITY_KEYS, g as getEnabledData, h as getDriverStation, i as DRIVER_STATION_KEYS, j as PHOTON_PREFIX, k as searchFields, l as METADATA_KEYS, m as getAutonomousKey, n as ALLIANCE_KEYS, o as EVENT_KEYS, r as AUTONOMOUS_KEYS, s as MATCH_NUMBER_KEYS, t as AKIT_TIMESTAMP_KEYS, v as getIsRedAlliance, w as TYPE_KEY, z as getStructuredTypeFromRaw } from "./chunk/RobotState-C9l7ZUc7.js";
import { S as SelectionMode, _ as DriveSimRenderer, a as StatisticsRenderer, b as Field3dRenderer, c as MultiFieldRenderer, d as LineGraphRenderer, f as JoysticksRenderer, g as ScrollSensorMouseControl, h as ScrollSensor, i as SwerveRenderer, l as MetadataRenderer, m as Orientation, n as TelemetryRenderer, o as ShotLabRenderer, p as Field2dRenderer, r as TableRenderer, s as PointsRenderer, t as VideoRenderer, u as MechanismRenderer, v as DocumentationRenderer, x as AutoCheckRenderer, y as ConsoleRenderer } from "./chunk/VideoRenderer-DOdyUWm_.js";
import { i as getDefaultTabTitle, n as SOLVERS_TAB_TYPES, r as TabType_default, s as getTabIcon } from "./chunk/Field2dCameraMode-CnU5U2Xg.js";
import { t as CustomSchemas } from "./chunk/CustomSchemas--RrErMBV.js";
import { i as ensureThemeContrast, n as NeonColors, r as NeonColors_RedStart, t as GraphColors } from "./chunk/Colors-B1I1agdB.js";
import { c as grabHeatmapData, d as grabRobotVelocities, f as rotation3dTo2d, h as translation3dTo2d, l as grabModuleVelocities, m as rotationSequenceToQuaternion, o as annotatedPose3dTo2d, p as rotation3dToRPY, s as convertFromCoordinateSystem, u as grabPosesAuto } from "./chunk/Field3dRendererImpl-BG38EVHt.js";
import { A as cellMouth, B as MECHANISMS, C as computeLaunchState, D as Random, E as PhysicsEngine, F as simToLogTranslation, I as BATTERY, L as DRIVETRAIN, M as hiveSolids, N as mirrorCell, O as BIOBUZZ, P as simToLogHeading, R as GAME_PIECES, S as SPIN_MODES, T as FTC_FIELD, V as solidContact, _ as ERROR_SOURCES, a as SHOT_LAB_LOG_PREFIX, b as simulateSampledShot, c as buildGamePiece, d as mergeShotLabConfig, f as minimumShotDistance, g as writeShotLabToLog, h as solveShot, i as simulateRandomMatch, j as getGamePreset, k as GAME_PRESETS, l as buildScenario, n as describeMouthOffset, o as applyGamePreset, p as placeRobotForCell, r as describeTune, s as buildErrorModel, u as defaultShotLabConfig, v as ZERO_ERROR_MODEL, w as DEFAULT_ENVIRONMENT, x as targetPlaneHeight, y as sampleShot, z as LOOSE_BALLS } from "./chunk/AutoShotCheck-enl97iRb.js";
import { l as WorkerManager, n as BuiltIn3dFields } from "./chunk/SolversScopeAssets-DAe0R2U7.js";
import { t as RLOGDecoder } from "./chunk/RLOGDecoder-C2HDFwlC.js";
var DEFAULT_INITIAL_BUFFER_SIZE = 2048;
var Encoder = function() {
	function Encoder(options) {
		var _a, _b, _c, _d, _e, _f, _g, _h;
		this.extensionCodec = (_a = options === null || options === void 0 ? void 0 : options.extensionCodec) !== null && _a !== void 0 ? _a : ExtensionCodec.defaultCodec;
		this.context = options === null || options === void 0 ? void 0 : options.context;
		this.useBigInt64 = (_b = options === null || options === void 0 ? void 0 : options.useBigInt64) !== null && _b !== void 0 ? _b : false;
		this.maxDepth = (_c = options === null || options === void 0 ? void 0 : options.maxDepth) !== null && _c !== void 0 ? _c : 100;
		this.initialBufferSize = (_d = options === null || options === void 0 ? void 0 : options.initialBufferSize) !== null && _d !== void 0 ? _d : DEFAULT_INITIAL_BUFFER_SIZE;
		this.sortKeys = (_e = options === null || options === void 0 ? void 0 : options.sortKeys) !== null && _e !== void 0 ? _e : false;
		this.forceFloat32 = (_f = options === null || options === void 0 ? void 0 : options.forceFloat32) !== null && _f !== void 0 ? _f : false;
		this.ignoreUndefined = (_g = options === null || options === void 0 ? void 0 : options.ignoreUndefined) !== null && _g !== void 0 ? _g : false;
		this.forceIntegerToFloat = (_h = options === null || options === void 0 ? void 0 : options.forceIntegerToFloat) !== null && _h !== void 0 ? _h : false;
		this.pos = 0;
		this.view = new DataView(new ArrayBuffer(this.initialBufferSize));
		this.bytes = new Uint8Array(this.view.buffer);
	}
	Encoder.prototype.reinitializeState = function() {
		this.pos = 0;
	};
	Encoder.prototype.encodeSharedRef = function(object) {
		this.reinitializeState();
		this.doEncode(object, 1);
		return this.bytes.subarray(0, this.pos);
	};
	Encoder.prototype.encode = function(object) {
		this.reinitializeState();
		this.doEncode(object, 1);
		return this.bytes.slice(0, this.pos);
	};
	Encoder.prototype.doEncode = function(object, depth) {
		if (depth > this.maxDepth) throw new Error("Too deep objects in depth ".concat(depth));
		if (object == null) this.encodeNil();
		else if (typeof object === "boolean") this.encodeBoolean(object);
		else if (typeof object === "number") if (!this.forceIntegerToFloat) this.encodeNumber(object);
		else this.encodeNumberAsFloat(object);
		else if (typeof object === "string") this.encodeString(object);
		else if (this.useBigInt64 && typeof object === "bigint") this.encodeBigInt64(object);
		else this.encodeObject(object, depth);
	};
	Encoder.prototype.ensureBufferSizeToWrite = function(sizeToWrite) {
		var requiredSize = this.pos + sizeToWrite;
		if (this.view.byteLength < requiredSize) this.resizeBuffer(requiredSize * 2);
	};
	Encoder.prototype.resizeBuffer = function(newSize) {
		var newBuffer = new ArrayBuffer(newSize);
		var newBytes = new Uint8Array(newBuffer);
		var newView = new DataView(newBuffer);
		newBytes.set(this.bytes);
		this.view = newView;
		this.bytes = newBytes;
	};
	Encoder.prototype.encodeNil = function() {
		this.writeU8(192);
	};
	Encoder.prototype.encodeBoolean = function(object) {
		if (object === false) this.writeU8(194);
		else this.writeU8(195);
	};
	Encoder.prototype.encodeNumber = function(object) {
		if (!this.forceIntegerToFloat && Number.isSafeInteger(object)) if (object >= 0) if (object < 128) this.writeU8(object);
		else if (object < 256) {
			this.writeU8(204);
			this.writeU8(object);
		} else if (object < 65536) {
			this.writeU8(205);
			this.writeU16(object);
		} else if (object < 4294967296) {
			this.writeU8(206);
			this.writeU32(object);
		} else if (!this.useBigInt64) {
			this.writeU8(207);
			this.writeU64(object);
		} else this.encodeNumberAsFloat(object);
		else if (object >= -32) this.writeU8(224 | object + 32);
		else if (object >= -128) {
			this.writeU8(208);
			this.writeI8(object);
		} else if (object >= -32768) {
			this.writeU8(209);
			this.writeI16(object);
		} else if (object >= -2147483648) {
			this.writeU8(210);
			this.writeI32(object);
		} else if (!this.useBigInt64) {
			this.writeU8(211);
			this.writeI64(object);
		} else this.encodeNumberAsFloat(object);
		else this.encodeNumberAsFloat(object);
	};
	Encoder.prototype.encodeNumberAsFloat = function(object) {
		if (this.forceFloat32) {
			this.writeU8(202);
			this.writeF32(object);
		} else {
			this.writeU8(203);
			this.writeF64(object);
		}
	};
	Encoder.prototype.encodeBigInt64 = function(object) {
		if (object >= BigInt(0)) {
			this.writeU8(207);
			this.writeBigUint64(object);
		} else {
			this.writeU8(211);
			this.writeBigInt64(object);
		}
	};
	Encoder.prototype.writeStringHeader = function(byteLength) {
		if (byteLength < 32) this.writeU8(160 + byteLength);
		else if (byteLength < 256) {
			this.writeU8(217);
			this.writeU8(byteLength);
		} else if (byteLength < 65536) {
			this.writeU8(218);
			this.writeU16(byteLength);
		} else if (byteLength < 4294967296) {
			this.writeU8(219);
			this.writeU32(byteLength);
		} else throw new Error("Too long string: ".concat(byteLength, " bytes in UTF-8"));
	};
	Encoder.prototype.encodeString = function(object) {
		var maxHeaderSize = 5;
		var byteLength = utf8Count(object);
		this.ensureBufferSizeToWrite(maxHeaderSize + byteLength);
		this.writeStringHeader(byteLength);
		utf8Encode(object, this.bytes, this.pos);
		this.pos += byteLength;
	};
	Encoder.prototype.encodeObject = function(object, depth) {
		var ext = this.extensionCodec.tryToEncode(object, this.context);
		if (ext != null) this.encodeExtension(ext);
		else if (Array.isArray(object)) this.encodeArray(object, depth);
		else if (ArrayBuffer.isView(object)) this.encodeBinary(object);
		else if (typeof object === "object") this.encodeMap(object, depth);
		else throw new Error("Unrecognized object: ".concat(Object.prototype.toString.apply(object)));
	};
	Encoder.prototype.encodeBinary = function(object) {
		var size = object.byteLength;
		if (size < 256) {
			this.writeU8(196);
			this.writeU8(size);
		} else if (size < 65536) {
			this.writeU8(197);
			this.writeU16(size);
		} else if (size < 4294967296) {
			this.writeU8(198);
			this.writeU32(size);
		} else throw new Error("Too large binary: ".concat(size));
		var bytes = ensureUint8Array(object);
		this.writeU8a(bytes);
	};
	Encoder.prototype.encodeArray = function(object, depth) {
		var size = object.length;
		if (size < 16) this.writeU8(144 + size);
		else if (size < 65536) {
			this.writeU8(220);
			this.writeU16(size);
		} else if (size < 4294967296) {
			this.writeU8(221);
			this.writeU32(size);
		} else throw new Error("Too large array: ".concat(size));
		for (var _i = 0, object_1 = object; _i < object_1.length; _i++) {
			var item = object_1[_i];
			this.doEncode(item, depth + 1);
		}
	};
	Encoder.prototype.countWithoutUndefined = function(object, keys) {
		var count = 0;
		for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) if (object[keys_1[_i]] !== void 0) count++;
		return count;
	};
	Encoder.prototype.encodeMap = function(object, depth) {
		var keys = Object.keys(object);
		if (this.sortKeys) keys.sort();
		var size = this.ignoreUndefined ? this.countWithoutUndefined(object, keys) : keys.length;
		if (size < 16) this.writeU8(128 + size);
		else if (size < 65536) {
			this.writeU8(222);
			this.writeU16(size);
		} else if (size < 4294967296) {
			this.writeU8(223);
			this.writeU32(size);
		} else throw new Error("Too large map object: ".concat(size));
		for (var _i = 0, keys_2 = keys; _i < keys_2.length; _i++) {
			var key = keys_2[_i];
			var value = object[key];
			if (!(this.ignoreUndefined && value === void 0)) {
				this.encodeString(key);
				this.doEncode(value, depth + 1);
			}
		}
	};
	Encoder.prototype.encodeExtension = function(ext) {
		var size = ext.data.length;
		if (size === 1) this.writeU8(212);
		else if (size === 2) this.writeU8(213);
		else if (size === 4) this.writeU8(214);
		else if (size === 8) this.writeU8(215);
		else if (size === 16) this.writeU8(216);
		else if (size < 256) {
			this.writeU8(199);
			this.writeU8(size);
		} else if (size < 65536) {
			this.writeU8(200);
			this.writeU16(size);
		} else if (size < 4294967296) {
			this.writeU8(201);
			this.writeU32(size);
		} else throw new Error("Too large extension object: ".concat(size));
		this.writeI8(ext.type);
		this.writeU8a(ext.data);
	};
	Encoder.prototype.writeU8 = function(value) {
		this.ensureBufferSizeToWrite(1);
		this.view.setUint8(this.pos, value);
		this.pos++;
	};
	Encoder.prototype.writeU8a = function(values) {
		var size = values.length;
		this.ensureBufferSizeToWrite(size);
		this.bytes.set(values, this.pos);
		this.pos += size;
	};
	Encoder.prototype.writeI8 = function(value) {
		this.ensureBufferSizeToWrite(1);
		this.view.setInt8(this.pos, value);
		this.pos++;
	};
	Encoder.prototype.writeU16 = function(value) {
		this.ensureBufferSizeToWrite(2);
		this.view.setUint16(this.pos, value);
		this.pos += 2;
	};
	Encoder.prototype.writeI16 = function(value) {
		this.ensureBufferSizeToWrite(2);
		this.view.setInt16(this.pos, value);
		this.pos += 2;
	};
	Encoder.prototype.writeU32 = function(value) {
		this.ensureBufferSizeToWrite(4);
		this.view.setUint32(this.pos, value);
		this.pos += 4;
	};
	Encoder.prototype.writeI32 = function(value) {
		this.ensureBufferSizeToWrite(4);
		this.view.setInt32(this.pos, value);
		this.pos += 4;
	};
	Encoder.prototype.writeF32 = function(value) {
		this.ensureBufferSizeToWrite(4);
		this.view.setFloat32(this.pos, value);
		this.pos += 4;
	};
	Encoder.prototype.writeF64 = function(value) {
		this.ensureBufferSizeToWrite(8);
		this.view.setFloat64(this.pos, value);
		this.pos += 8;
	};
	Encoder.prototype.writeU64 = function(value) {
		this.ensureBufferSizeToWrite(8);
		setUint64(this.view, this.pos, value);
		this.pos += 8;
	};
	Encoder.prototype.writeI64 = function(value) {
		this.ensureBufferSizeToWrite(8);
		setInt64(this.view, this.pos, value);
		this.pos += 8;
	};
	Encoder.prototype.writeBigUint64 = function(value) {
		this.ensureBufferSizeToWrite(8);
		this.view.setBigUint64(this.pos, value);
		this.pos += 8;
	};
	Encoder.prototype.writeBigInt64 = function(value) {
		this.ensureBufferSizeToWrite(8);
		this.view.setBigInt64(this.pos, value);
		this.pos += 8;
	};
	return Encoder;
}();
//#endregion
//#region src/hub/SelectionImpl.ts
var SelectionImpl = class {
	STEP_SIZE = .02;
	TIMELINE_MIN_ZOOM_TIME = .001;
	TIMELINE_ZOOM_BASE = 1.001;
	PLAY_BUTTON = document.getElementsByClassName("play")[0];
	PAUSE_BUTTON = document.getElementsByClassName("pause")[0];
	LOCK_BUTTON = document.getElementsByClassName("lock")[0];
	UNLOCK_BUTTON = document.getElementsByClassName("unlock")[0];
	mode = SelectionMode.Idle;
	hoveredTime = null;
	staticTime = 0;
	timelineRange = [0, 10];
	timelineMaxZoom = true;
	grabZoomRange = null;
	playbackStartLog = 0;
	playbackStartReal = 0;
	playbackSpeed = 1;
	playbackLooping = false;
	liveConnected = false;
	liveTimeSupplier = null;
	now() {
		return (/* @__PURE__ */ new Date()).getTime() / 1e3;
	}
	constructor() {
		this.PLAY_BUTTON.addEventListener("click", () => this.play());
		this.PAUSE_BUTTON.addEventListener("click", () => this.pause());
		this.LOCK_BUTTON.addEventListener("click", () => this.lock());
		this.UNLOCK_BUTTON.addEventListener("click", () => this.unlock());
		[this.PLAY_BUTTON, this.PAUSE_BUTTON].forEach((button) => {
			button.addEventListener("contextmenu", () => {
				let rect = button.getBoundingClientRect();
				window.sendMainMessage("ask-playback-options", {
					speed: this.playbackSpeed,
					looping: this.playbackLooping,
					rect: {
						x: rect.x,
						y: rect.y,
						width: rect.width,
						height: rect.height
					}
				});
			});
		});
		window.addEventListener("keydown", (event) => {
			if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLElement && event.target.isContentEditable) return;
			switch (event.code) {
				case "Space":
					event.preventDefault();
					this.togglePlayback();
					break;
				case "KeyL":
					if (window.tabs.getSelectedTabType() === TabType_default.Field3d && !(window.platform === "darwin" ? event.metaKey : event.ctrlKey)) return;
					event.preventDefault();
					this.toggleLock();
					break;
				case "ArrowLeft":
				case "ArrowRight":
					if (window.tabs.isUnlockedVideoSelected() || this.mode !== SelectionMode.Static || (window.platform === "darwin" ? event.metaKey : event.ctrlKey)) return;
					event.preventDefault();
					this.stepCycle(event.code === "ArrowRight");
					break;
			}
		});
	}
	getMode() {
		return this.mode;
	}
	setMode(newMode) {
		this.mode = newMode;
		document.documentElement.style.setProperty("--show-lock-buttons", this.liveConnected ? "1" : "0");
		this.PLAY_BUTTON.hidden = this.mode === SelectionMode.Playback || this.mode === SelectionMode.Locked;
		this.PAUSE_BUTTON.hidden = this.mode === SelectionMode.Idle || this.mode === SelectionMode.Static;
		this.LOCK_BUTTON.hidden = !this.liveConnected || this.mode === SelectionMode.Locked;
		this.UNLOCK_BUTTON.hidden = !this.liveConnected || this.mode !== SelectionMode.Locked;
	}
	getHoveredTime() {
		return this.hoveredTime;
	}
	setHoveredTime(value) {
		this.hoveredTime = value;
	}
	getSelectedTime() {
		switch (this.mode) {
			case SelectionMode.Idle: return null;
			case SelectionMode.Static: return Math.max(this.staticTime, window.log.getTimestampRange()[0]);
			case SelectionMode.Playback:
				let time = (this.now() - this.playbackStartReal) * this.playbackSpeed + this.playbackStartLog;
				if (this.playbackLooping && time > this.timelineRange[1]) {
					time = this.timelineRange[0];
					this.setSelectedTime(time);
				}
				let maxTime = window.log.getTimestampRange()[1];
				if (this.liveTimeSupplier !== null) maxTime = Math.max(maxTime, this.liveTimeSupplier());
				if (time > maxTime) {
					if (this.liveConnected) this.setMode(SelectionMode.Locked);
					else {
						this.setMode(SelectionMode.Static);
						this.staticTime = maxTime;
					}
					return maxTime;
				} else return Math.max(time, window.log.getTimestampRange()[0]);
			case SelectionMode.Locked:
				if (this.liveTimeSupplier === null) return 0;
				return this.liveTimeSupplier();
		}
	}
	setSelectedTime(time) {
		switch (this.mode) {
			case SelectionMode.Idle:
				this.setMode(SelectionMode.Static);
				this.staticTime = time;
				break;
			case SelectionMode.Static:
				this.staticTime = time;
				break;
			case SelectionMode.Playback:
				this.playbackStartLog = time;
				this.playbackStartReal = this.now();
				break;
			case SelectionMode.Locked: break;
		}
	}
	goIdle() {
		switch (this.mode) {
			case SelectionMode.Static:
				this.setMode(SelectionMode.Idle);
				break;
			case SelectionMode.Idle:
			case SelectionMode.Playback:
			case SelectionMode.Locked: break;
		}
	}
	play() {
		switch (this.mode) {
			case SelectionMode.Idle:
				this.setMode(SelectionMode.Playback);
				this.playbackStartLog = window.log.getTimestampRange()[0];
				this.playbackStartReal = this.now();
				break;
			case SelectionMode.Static:
				let maxTime = window.log.getTimestampRange()[1];
				if (this.liveTimeSupplier !== null) maxTime = Math.max(maxTime, this.liveTimeSupplier());
				if (this.staticTime < maxTime) {
					this.setMode(SelectionMode.Playback);
					this.playbackStartLog = Math.max(this.staticTime, window.log.getTimestampRange()[0]);
					this.playbackStartReal = this.now();
				}
				break;
			case SelectionMode.Playback:
			case SelectionMode.Locked: break;
		}
	}
	pause() {
		switch (this.mode) {
			case SelectionMode.Idle:
			case SelectionMode.Static: break;
			case SelectionMode.Playback:
			case SelectionMode.Locked:
				let selectedTime = this.getSelectedTime();
				this.setMode(SelectionMode.Static);
				this.staticTime = selectedTime !== null ? selectedTime : 0;
				break;
		}
	}
	togglePlayback() {
		if (this.mode === SelectionMode.Playback || this.mode === SelectionMode.Locked) this.pause();
		else this.play();
	}
	lock() {
		if (this.liveConnected) this.setMode(SelectionMode.Locked);
	}
	unlock() {
		if (this.mode === SelectionMode.Locked) {
			let selectedTime = this.getSelectedTime();
			this.applyTimelineScroll(0, 0, 0);
			this.setMode(SelectionMode.Static);
			this.staticTime = selectedTime !== null ? selectedTime : 0;
		}
	}
	toggleLock() {
		if (this.mode === SelectionMode.Locked) this.unlock();
		else this.lock();
	}
	stepCycle(isForward) {
		const akitTimestampKey = window.log.getFieldKeys().find((key) => AKIT_TIMESTAMP_KEYS.includes(key));
		if (akitTimestampKey !== void 0) {
			const timestampData = window.log.getNumber(akitTimestampKey, -Infinity, Infinity);
			if (timestampData === void 0) return;
			if (isForward) {
				let next = timestampData.timestamps.find((value) => value > this.staticTime);
				if (next !== void 0) this.staticTime = next;
			} else {
				let prev = timestampData.timestamps.findLast((value) => value < this.staticTime);
				if (prev !== void 0) this.staticTime = prev;
			}
		} else this.staticTime += isForward ? this.STEP_SIZE : -this.STEP_SIZE;
	}
	setLiveConnected(timeSupplier) {
		let newConnection = !this.liveConnected;
		this.liveConnected = true;
		this.liveTimeSupplier = timeSupplier;
		if (newConnection) this.setMode(SelectionMode.Locked);
		else this.setMode(this.mode);
	}
	setLiveDisconnected() {
		this.unlock();
		this.liveConnected = false;
		this.liveTimeSupplier = null;
		this.setMode(this.mode);
	}
	getCurrentLiveTime() {
		if (this.liveTimeSupplier === null) return null;
		else return this.liveTimeSupplier();
	}
	getRenderTime() {
		let selectedTime = this.getSelectedTime();
		if (this.mode === SelectionMode.Playback || this.mode === SelectionMode.Locked) return selectedTime;
		else if (this.hoveredTime !== null) return this.hoveredTime;
		else if (selectedTime !== null) return selectedTime;
		else return null;
	}
	setPlaybackSpeed(speed) {
		if (this.mode === SelectionMode.Playback) {
			let selectedTime = this.getSelectedTime();
			this.playbackStartLog = selectedTime !== null ? selectedTime : 0;
			this.playbackStartReal = this.now();
		}
		this.playbackSpeed = speed;
	}
	setPlaybackLooping(looping) {
		this.playbackLooping = looping;
	}
	setGrabZoomRange(range) {
		if (range !== null) {
			if (range[1] < range[0]) range.reverse();
		}
		this.grabZoomRange = range;
	}
	getGrabZoomRange() {
		return this.grabZoomRange;
	}
	finishGrabZoom() {
		if (this.grabZoomRange !== null) {
			this.timelineMaxZoom = false;
			this.timelineRange = [this.grabZoomRange[0], this.grabZoomRange[1]];
			if (this.timelineRange[1] - this.timelineRange[0] < this.TIMELINE_MIN_ZOOM_TIME) this.timelineRange[1] = this.timelineRange[0] + this.TIMELINE_MIN_ZOOM_TIME;
		}
		this.grabZoomRange = null;
	}
	getTimelineRange() {
		this.applyTimelineScroll(0, 0, 0);
		let safeTimelineRange = [...this.timelineRange];
		safeTimelineRange[1] = Math.max(safeTimelineRange[1], safeTimelineRange[0] + .001);
		return safeTimelineRange;
	}
	getTimelineIsMaxZoom() {
		return this.timelineMaxZoom;
	}
	setTimelineRange(range, lockMaxZoom) {
		this.timelineRange = range;
		this.timelineMaxZoom = lockMaxZoom;
		this.applyTimelineScroll(0, 0, 0);
	}
	applyTimelineScroll(dx, dy, widthPixels) {
		let availableRange = window.log.getTimestampRange();
		availableRange = [availableRange[0], availableRange[1]];
		let liveTime = this.getCurrentLiveTime();
		if (liveTime !== null) availableRange[1] = liveTime;
		if (availableRange[1] - availableRange[0] < this.TIMELINE_MIN_ZOOM_TIME) availableRange[1] = availableRange[0] + this.TIMELINE_ZOOM_BASE;
		if (this.mode === SelectionMode.Locked) {
			let zoom = this.timelineRange[1] - this.timelineRange[0];
			this.timelineRange[0] = availableRange[1] - zoom;
			this.timelineRange[1] = availableRange[1];
			if (dx < 0) this.unlock();
		} else if (dx !== 0) {
			let secsPerPixel = (this.timelineRange[1] - this.timelineRange[0]) / widthPixels;
			this.timelineRange[0] += dx * secsPerPixel;
			this.timelineRange[1] += dx * secsPerPixel;
		}
		if (dy !== 0 && (!this.timelineMaxZoom || dy < 0)) {
			let zoomPercent = Math.pow(this.TIMELINE_ZOOM_BASE, dy);
			let newZoom = (this.timelineRange[1] - this.timelineRange[0]) * zoomPercent;
			if (newZoom < this.TIMELINE_MIN_ZOOM_TIME) newZoom = this.TIMELINE_MIN_ZOOM_TIME;
			if (newZoom > availableRange[1] - availableRange[0]) newZoom = availableRange[1] - availableRange[0];
			let hoveredTime = this.getHoveredTime();
			if (hoveredTime === null) hoveredTime = (this.timelineRange[0] + this.timelineRange[1]) / 2;
			let hoveredPercent = (hoveredTime - this.timelineRange[0]) / (this.timelineRange[1] - this.timelineRange[0]);
			this.timelineRange[0] = hoveredTime - newZoom * hoveredPercent;
			this.timelineRange[1] = hoveredTime + newZoom * (1 - hoveredPercent);
		} else if (this.timelineMaxZoom) this.timelineRange = availableRange;
		if (this.timelineRange[1] - this.timelineRange[0] > availableRange[1] - availableRange[0]) this.timelineRange = availableRange;
		this.timelineMaxZoom = this.timelineRange[1] - this.timelineRange[0] === availableRange[1] - availableRange[0];
		if (this.timelineRange[0] < availableRange[0]) {
			let shift = availableRange[0] - this.timelineRange[0];
			this.timelineRange[0] += shift;
			this.timelineRange[1] += shift;
		}
		if (this.timelineRange[1] > availableRange[1]) {
			let shift = availableRange[1] - this.timelineRange[1];
			this.timelineRange[0] += shift;
			this.timelineRange[1] += shift;
			if (dx > 0) this.lock();
		}
	}
};
//#endregion
//#region src/hub/Sidebar.ts
var Sidebar = class {
	DEFAULT_SIDEBAR_WIDTH = 300;
	SIDEBAR = document.getElementsByClassName("side-bar")[0];
	SIDEBAR_HANDLE = document.getElementsByClassName("side-bar-handle")[0];
	SIDEBAR_SHADOW = document.getElementsByClassName("side-bar-shadow")[0];
	SIDEBAR_TITLE = document.getElementsByClassName("side-bar-title")[0];
	SEARCH_INPUT = document.getElementsByClassName("side-bar-search")[0];
	TUNING_BUTTON = document.getElementsByClassName("side-bar-tuning-button")[0];
	FIELD_LIST = document.getElementById("fieldList");
	ICON_TEMPLATES = document.getElementById("fieldItemIconTemplates");
	DRAG_ITEM = document.getElementById("dragItem");
	SEARCH_RESULTS = document.getElementsByClassName("search-results")[0];
	MERGED_KEY = "Log";
	KNOWN_KEYS = [
		"DriverStation",
		"NetworkTables",
		"RealOutputs",
		"ReplayOutputs",
		"SystemStats",
		"PowerDistribution",
		"Tuning",
		"NetworkInputs",
		"DashboardInputs",
		"RadioStatus",
		"Timestamp",
		"AdvantageKit",
		"DS",
		"NT",
		"NTConnection",
		"messages",
		"systemTime",
		"DSLog",
		"DSEvents"
	];
	HIDDEN_KEYS = [
		".schema",
		"Metadata",
		"RealMetadata",
		"ReplayMetadata"
	];
	INDENT_SIZE_PX = 20;
	FIELD_DRAG_THRESHOLD_PX = 3;
	VALUE_WIDTH_MARGIN_PX = 12;
	getFilenames;
	sidebarHandleActive = false;
	sidebarWidth = this.DEFAULT_SIDEBAR_WIDTH;
	fieldCount = 0;
	isTuningMode = false;
	lastFieldKeys = [];
	expandedFields = /* @__PURE__ */ new Set();
	activeFields = /* @__PURE__ */ new Set();
	activeFieldCallbacks = [];
	updateTypeWarningCallbacks = [];
	updateValueCallbacks = [];
	selectGroup = [];
	selectGroupClearCallbacks = [];
	searchKey = null;
	searchExpandCallbacks = [];
	searchHoveredIndex = null;
	searchResults = [];
	setTuningModeActiveCallbacks = [];
	tuningModePublishCallbacks = [];
	tuningValueCache = {};
	updateMetadataCallbacks = [];
	updateLoadingCallbacks = [];
	constructor(getFilenames) {
		this.getFilenames = getFilenames;
		let enableIframes = (enabled) => {
			Array.from(document.getElementsByTagName("iframe")).forEach((iframe) => {
				iframe.style.pointerEvents = enabled ? "initial" : "none";
			});
		};
		this.SIDEBAR_HANDLE.addEventListener("mousedown", () => {
			this.sidebarHandleActive = true;
			document.body.style.cursor = "col-resize";
			enableIframes(false);
		});
		window.addEventListener("mouseup", () => {
			this.sidebarHandleActive = false;
			document.body.style.cursor = "initial";
			enableIframes(true);
		});
		window.addEventListener("mousemove", (event) => {
			if (this.sidebarHandleActive) {
				let width = event.clientX;
				if (width > 500) width = 500;
				if (width >= 80 && width < 160) width = 160;
				if (width < 80) if (this.sidebarWidth > 0) width = 0;
				else width = this.sidebarWidth;
				this.sidebarWidth = width;
				this.updateWidth();
			}
		});
		let lastClick = 0;
		this.SIDEBAR_HANDLE.addEventListener("click", () => {
			let now = (/* @__PURE__ */ new Date()).getTime();
			if (now - lastClick < 400) {
				this.toggleVisible();
				lastClick = 0;
			} else lastClick = now;
		});
		this.updateWidth();
		this.SIDEBAR.addEventListener("scroll", () => {
			this.SIDEBAR_SHADOW.style.opacity = this.SIDEBAR.scrollTop === 0 ? "0" : "1";
		});
		let menuBar = document.getElementsByClassName("title-bar-menu")[0];
		Array.from(menuBar.getElementsByTagName("button")).forEach((button, index) => {
			let active = false;
			button.addEventListener("click", () => {
				if (active && !IS_LITE) {
					active = false;
					window.sendMainMessage("close-app-menu", { index });
				} else {
					active = true;
					let rect = button.getBoundingClientRect();
					window.sendMainMessage("open-app-menu", {
						index,
						rect: {
							x: rect.x,
							y: rect.y,
							width: rect.width,
							height: rect.height
						}
					});
				}
			});
			button.addEventListener("mouseleave", () => {
				active = false;
			});
		});
		let searchInputFocused = false;
		this.SEARCH_INPUT.addEventListener("focus", () => searchInputFocused = true);
		this.SEARCH_INPUT.addEventListener("blur", () => searchInputFocused = false);
		this.SEARCH_INPUT.addEventListener("input", () => {
			this.updateSearchResults();
		});
		this.SIDEBAR.addEventListener("scroll", () => {
			if (this.SIDEBAR.scrollTop > 50 && searchInputFocused) this.SEARCH_INPUT.blur();
		});
		let lastInputRectBottom = null;
		let lastInputRectWidth = null;
		let searchPeriodic = () => {
			let inputRect = this.SEARCH_INPUT.getBoundingClientRect();
			if (inputRect.bottom !== lastInputRectBottom) {
				lastInputRectBottom = inputRect.bottom;
				this.SEARCH_RESULTS.style.top = inputRect.bottom.toString() + "px";
			}
			if (inputRect.width !== lastInputRectWidth) {
				lastInputRectWidth = inputRect.width;
				this.SEARCH_RESULTS.style.minWidth = inputRect.width.toString() + "px";
			}
			let hidden = !searchInputFocused || this.SEARCH_INPUT.value.length === 0 || this.SEARCH_RESULTS.childElementCount === 0;
			if (hidden !== this.SEARCH_RESULTS.hidden) {
				if (hidden && !this.SEARCH_RESULTS.hidden) {
					this.SEARCH_RESULTS.scrollTop = 0;
					this.searchHoveredIndex = null;
					this.updateSearchHovered(false);
				}
				this.SEARCH_RESULTS.hidden = hidden;
			}
		};
		this.SEARCH_INPUT.addEventListener("keydown", (event) => {
			const resultsCount = this.SEARCH_RESULTS.children.length;
			if (event.code === "ArrowDown") {
				if (this.searchHoveredIndex === null || this.searchHoveredIndex >= resultsCount) this.searchHoveredIndex = 0;
				else if (this.searchHoveredIndex < resultsCount - 1) this.searchHoveredIndex++;
				this.updateSearchHovered(true);
			} else if (event.code === "ArrowUp") {
				if (this.searchHoveredIndex === null || this.searchHoveredIndex >= resultsCount) this.searchHoveredIndex = 0;
				else if (this.searchHoveredIndex > 0) this.searchHoveredIndex--;
				this.updateSearchHovered(true);
			} else if (event.code === "Enter") this.runSearch();
		});
		this.TUNING_BUTTON.addEventListener("click", () => {
			this.setTuningModeActive(!this.isTuningMode);
		});
		this.TUNING_BUTTON.addEventListener("contextmenu", (event) => {
			event.preventDefault();
			let values = Object.keys(this.tuningValueCache).sort().map((key) => key + " = " + this.tuningValueCache[key]).join("\n");
			window.sendMainMessage("ask-open-tuning-context-menu", {
				isTuningMode: this.isTuningMode,
				values,
				position: [event.clientX, event.clientY]
			});
		});
		let periodic = () => {
			searchPeriodic();
			this.updateTitle();
			this.updateValues();
			this.updateTuningButton();
			window.requestAnimationFrame(periodic);
		};
		window.requestAnimationFrame(periodic);
		setInterval(() => {
			this.tuningModePublishCallbacks.forEach((callback) => callback());
		}, 250);
	}
	saveState() {
		return {
			width: this.sidebarWidth,
			expanded: [...this.expandedFields]
		};
	}
	restoreState(state) {
		let widthEqual = state.width === this.sidebarWidth;
		let expandedSet = new Set(state.expanded);
		let expandedEqual = setsEqual(expandedSet, this.expandedFields);
		this.sidebarWidth = state.width;
		this.expandedFields = expandedSet;
		if (!widthEqual) this.updateWidth();
		if (!expandedEqual) this.refresh(true);
	}
	toggleVisible() {
		if (this.sidebarWidth === 0) this.sidebarWidth = this.DEFAULT_SIDEBAR_WIDTH;
		else this.sidebarWidth *= -1;
		this.updateWidth();
	}
	updateSearchHovered(scroll) {
		Array.from(this.SEARCH_RESULTS.children).forEach((element, index) => {
			if (index === this.searchHoveredIndex) {
				element.classList.add("hovered");
				if (scroll) element.scrollIntoView({ block: "nearest" });
			} else element.classList.remove("hovered");
		});
	}
	updateSearchResults() {
		let query = this.SEARCH_INPUT.value;
		this.searchResults = query.length === 0 ? [] : searchFields(window.log, query);
		this.searchResults = this.searchResults.filter((field) => {
			let show = true;
			this.HIDDEN_KEYS.forEach((hiddenKey) => {
				if (field.startsWith("/" + hiddenKey)) show = false;
				if (field.startsWith("NT:/" + hiddenKey)) show = false;
				if (field.startsWith("NT:/AdvantageKit/" + hiddenKey)) show = false;
				if (field.startsWith("DS:/" + hiddenKey)) show = false;
				if (field.includes("/" + hiddenKey + "/")) show = false;
				if (field.endsWith("/" + hiddenKey)) show = false;
			});
			return show;
		});
		while (this.SEARCH_RESULTS.firstChild) this.SEARCH_RESULTS.removeChild(this.SEARCH_RESULTS.firstChild);
		this.searchResults.forEach((field, index) => {
			let div = document.createElement("div");
			this.SEARCH_RESULTS.appendChild(div);
			div.classList.add("search-results-item");
			div.innerText = field;
			div.addEventListener("mousedown", () => {
				this.searchHoveredIndex = index;
				this.runSearch();
			});
			div.addEventListener("mousemove", () => {
				this.searchHoveredIndex = index;
				this.updateSearchHovered(false);
			});
		});
	}
	runSearch() {
		if (this.searchHoveredIndex === null || this.searchHoveredIndex >= this.searchResults.length) return;
		this.searchKey = this.searchResults[this.searchHoveredIndex];
		this.searchExpandCallbacks.forEach((callback) => callback());
		this.searchKey = null;
		this.SEARCH_INPUT.blur();
	}
	updateWidth() {
		let appliedWidth = Math.max(this.sidebarWidth, 0);
		document.documentElement.style.setProperty("--side-bar-width", appliedWidth.toString() + "px");
		document.documentElement.style.setProperty("--show-side-bar", appliedWidth === 0 ? "0" : "1");
	}
	updateTitle() {
		let range = window.log.getTimestampRange();
		let liveTime = window.selection.getCurrentLiveTime();
		if (liveTime !== null) range[1] = liveTime;
		let title;
		if (this.fieldCount === 0) title = "Open a log or connect to view data";
		else {
			let runtime = range[1] - range[0];
			let runtimeUnit = "s";
			if (runtime > 120) {
				runtime /= 60;
				runtimeUnit = "m";
			}
			if (runtime > 120) {
				runtime /= 60;
				runtimeUnit = "h";
			}
			title = this.fieldCount.toString() + " field" + (this.fieldCount === 1 ? "" : "s") + ", " + Math.floor(runtime).toString() + runtimeUnit + " runtime";
		}
		if (title !== this.SIDEBAR_TITLE.innerText) this.SIDEBAR_TITLE.innerText = title;
	}
	updateValues() {
		let time = null;
		let selectionMode = window.selection.getMode();
		let hoveredTime = window.selection.getHoveredTime();
		let selectedTime = window.selection.getSelectedTime();
		if (selectionMode === SelectionMode.Playback || selectionMode === SelectionMode.Locked) time = selectedTime;
		else if (hoveredTime !== null) time = hoveredTime;
		else if (selectedTime !== null) time = selectedTime;
		this.updateValueCallbacks.forEach((callback) => callback(time));
	}
	updateTuningButton() {
		let tuningButtonVisible = !this.TUNING_BUTTON.hidden;
		let tunerAvailable = window.tuner !== null && window.tuner.hasTunableFields();
		if (tuningButtonVisible !== tunerAvailable) {
			this.TUNING_BUTTON.hidden = !tunerAvailable;
			document.documentElement.style.setProperty("--show-tuning-button", tunerAvailable ? "1" : "0");
			if (!tunerAvailable) this.setTuningModeActive(false);
		}
	}
	setTuningModeActive(active) {
		this.isTuningMode = active;
		this.setTuningModeActiveCallbacks.forEach((callback) => {
			callback(active);
		});
		if (active) this.TUNING_BUTTON.classList.add("active");
		else this.TUNING_BUTTON.classList.remove("active");
	}
	refresh(forceRefresh = false) {
		let fieldKeys = window.log.getFieldKeys();
		let fieldsChanged = forceRefresh || !arraysEqual(fieldKeys, this.lastFieldKeys);
		this.lastFieldKeys = fieldKeys;
		if (fieldsChanged) {
			this.fieldCount = window.log.getFieldCount();
			let originalScroll = this.SIDEBAR.scrollTop;
			while (this.FIELD_LIST.firstChild) this.FIELD_LIST.removeChild(this.FIELD_LIST.firstChild);
			this.activeFields = /* @__PURE__ */ new Set();
			this.activeFieldCallbacks = [];
			this.updateTypeWarningCallbacks = [];
			this.updateValueCallbacks = [];
			this.selectGroupClearCallbacks = [];
			this.setTuningModeActiveCallbacks = [];
			this.tuningModePublishCallbacks = [];
			this.updateMetadataCallbacks = [];
			let tree = window.log.getFieldTree();
			let rootKeys = Object.keys(tree).filter((x) => !x.startsWith("."));
			if (rootKeys.length === 1 && tree[rootKeys[0]].fullKey === null) tree = tree[rootKeys[0]].children;
			let secondaryRootKeys = Object.keys(tree).filter((x) => !x.startsWith("."));
			if (secondaryRootKeys.length === 1 && secondaryRootKeys[0] === "Dscomm" && tree[secondaryRootKeys[0]].fullKey === null) tree = tree[secondaryRootKeys[0]].children;
			Object.keys(tree).filter((key) => !this.HIDDEN_KEYS.includes(key)).sort((a, b) => this.sortKeys(a, b, true)).forEach((key) => {
				this.addFields(key, "/" + key, tree[key], this.FIELD_LIST, 0);
			});
			this.SIDEBAR.scrollTop = originalScroll;
			this.updateSearchResults();
		} else {
			this.updateTypeWarningCallbacks.forEach((callback) => callback());
			this.updateMetadataCallbacks.forEach((callback) => callback());
			this.updateLoadingCallbacks.forEach((callback) => callback(window.getLoadingFields()));
		}
	}
	addFields(title, fullTitle, field, parentElement, indent, generated = false) {
		let hasChildren = Object.keys(field.children).length > 0;
		let childrenGenerated = generated || field.fullKey !== null && window.log.isGeneratedParent(field.fullKey);
		let fieldElementContainer = document.createElement("div");
		parentElement.appendChild(fieldElementContainer);
		fieldElementContainer.classList.add("field-item-container");
		let fieldElement = document.createElement("div");
		fieldElementContainer.appendChild(fieldElement);
		fieldElement.classList.add("field-item");
		if (generated) fieldElement.classList.add("generated");
		let valueElement = document.createElement("div");
		fieldElementContainer.appendChild(valueElement);
		valueElement.classList.add("field-value");
		fieldElementContainer.style.setProperty("--value-width", "0px");
		this.activeFieldCallbacks.push(() => {
			let rect = fieldElement.getBoundingClientRect();
			let expanded = rect.height > 0;
			let onScreen = rect.height > 0 && rect.width > 0 && rect.top >= -rect.height && rect.top <= window.innerHeight;
			if (field.fullKey !== null) {
				let isActive = false;
				let type = window.log.getType(field.fullKey);
				let structuredType = window.log.getStructuredType(field.fullKey);
				let wpilibType = window.log.getWpilibType(field.fullKey);
				if (expanded && (type === LoggableType_default.BooleanArray || type === LoggableType_default.NumberArray || type === LoggableType_default.StringArray || type !== LoggableType_default.Empty && structuredType !== null || type === LoggableType_default.Raw && wpilibType !== null && CustomSchemas.has(wpilibType))) isActive = true;
				if (onScreen && (type === LoggableType_default.Number || type === LoggableType_default.Boolean || type === LoggableType_default.String)) isActive = true;
				if (isActive) this.activeFields.add(field.fullKey);
				else this.activeFields.delete(field.fullKey);
			}
			if (".type" in field.children && field.children[".type"].fullKey !== null) {
				let typeKey = field.children[TYPE_KEY].fullKey;
				if (expanded) this.activeFields.add(typeKey);
				else this.activeFields.delete(typeKey);
			}
		});
		let closedIcon = this.ICON_TEMPLATES.children[0].cloneNode(true);
		let openIcon = this.ICON_TEMPLATES.children[1].cloneNode(true);
		let neutralIcon = this.ICON_TEMPLATES.children[2].cloneNode(true);
		fieldElement.append(closedIcon, openIcon, neutralIcon);
		closedIcon.style.display = hasChildren ? "initial" : "none";
		openIcon.style.display = "none";
		neutralIcon.style.display = hasChildren ? "none" : "initial";
		let label = document.createElement("div");
		fieldElement.appendChild(label);
		label.classList.add("field-item-label");
		if ((indent === 0 || indent === this.INDENT_SIZE_PX && (fullTitle.startsWith("/AdvantageKit") || fullTitle.startsWith("/" + this.MERGED_KEY))) && (this.KNOWN_KEYS.includes(title) || title.startsWith(this.MERGED_KEY))) label.classList.add("known");
		{
			let labelSpan = document.createElement("span");
			label.appendChild(labelSpan);
			labelSpan.innerText = title;
		}
		if (field.fullKey !== null) label.classList.add("full-key");
		if (field.fullKey) {
			{
				let typeWarningSpan = document.createElement("span");
				label.appendChild(typeWarningSpan);
				typeWarningSpan.innerHTML = " &#x26A0;";
				typeWarningSpan.style.cursor = "help";
				const warningText = "Values with conflicting types have been written to this field. Only values compatible with the initial type can be viewed and exported.";
				typeWarningSpan.addEventListener("click", () => {
					window.sendMainMessage("alert", {
						title: "Conflicting types",
						content: warningText
					});
				});
				typeWarningSpan.title = warningText;
				let lastHidden = false;
				let updateTypeWarning = () => {
					let hidden = !window.log.getTypeWarning(field.fullKey);
					if (hidden !== lastHidden) {
						lastHidden = hidden;
						typeWarningSpan.hidden = hidden;
					}
				};
				this.updateTypeWarningCallbacks.push(updateTypeWarning);
				updateTypeWarning();
			}
			let structuredType = window.log.getStructuredType(field.fullKey);
			if (structuredType !== null) {
				let typeLabel = document.createElement("span");
				typeLabel.classList.add("field-item-type-label");
				label.appendChild(typeLabel);
				typeLabel.innerHTML = " &ndash; " + htmlEncode(structuredType);
			}
		} else if (title.startsWith(this.MERGED_KEY) && indent === 0) {
			let mergeIndex = Number(title.slice(this.MERGED_KEY.length));
			let mergedFilenames = this.getFilenames();
			if (mergeIndex < mergedFilenames.length) {
				let filename = mergedFilenames[mergeIndex];
				let typeLabel = document.createElement("span");
				typeLabel.classList.add("field-item-type-label");
				label.appendChild(typeLabel);
				typeLabel.innerHTML = " &ndash; " + htmlEncode(filename);
			}
		}
		let mouseDownInfo = null;
		label.addEventListener("contextmenu", (event) => {
			event.preventDefault();
			mouseDownInfo = null;
			window.sendMainMessage("ask-open-sidebar-context-menu", {
				title,
				fullTitle,
				position: [event.clientX, event.clientY]
			});
		});
		if (field.fullKey !== null) {
			{
				let dragEvent = (x, y, offsetX, offsetY) => {
					let isGroup = this.selectGroup.includes(field.fullKey !== null ? field.fullKey : "");
					while (this.DRAG_ITEM.firstChild) this.DRAG_ITEM.removeChild(this.DRAG_ITEM.firstChild);
					let text = document.createElement("span");
					text.classList.add("field-text");
					this.DRAG_ITEM.appendChild(text);
					text.innerText = title + (isGroup ? "…" : "");
					text.style.fontWeight = isGroup ? "bolder" : "initial";
					window.startDrag(x, y, offsetX, offsetY, {
						fields: isGroup ? this.selectGroup : [field.fullKey],
						children: isGroup ? [] : Object.values(field.children).map((x) => x.fullKey).filter((x) => x !== null && !x.endsWith("/length"))
					});
					if (isGroup) {
						this.selectGroup = [];
						this.selectGroupClearCallbacks.forEach((callback) => callback());
					}
				};
				label.addEventListener("mousedown", (event) => {
					mouseDownInfo = [
						event.clientX,
						event.clientY,
						event.offsetX,
						event.offsetY
					];
				});
				window.addEventListener("mousemove", (event) => {
					if (mouseDownInfo !== null) {
						if (Math.abs(event.clientX - mouseDownInfo[0]) >= this.FIELD_DRAG_THRESHOLD_PX || Math.abs(event.clientY - mouseDownInfo[1]) >= this.FIELD_DRAG_THRESHOLD_PX) {
							dragEvent(mouseDownInfo[0], mouseDownInfo[1], mouseDownInfo[2], mouseDownInfo[3]);
							mouseDownInfo = null;
						}
					}
				});
				label.addEventListener("mouseup", (event) => {
					if (mouseDownInfo !== null) {
						if ((event.ctrlKey || event.metaKey) && Math.abs(event.clientX - mouseDownInfo[0]) < this.FIELD_DRAG_THRESHOLD_PX && Math.abs(event.clientY - mouseDownInfo[1]) < this.FIELD_DRAG_THRESHOLD_PX) {
							let index = this.selectGroup.indexOf(field.fullKey !== null ? field.fullKey : "");
							if (index === -1) {
								this.selectGroup.push(field.fullKey !== null ? field.fullKey : "");
								label.style.fontWeight = "bolder";
							} else {
								this.selectGroup.splice(index, 1);
								label.style.fontWeight = "initial";
							}
						}
						mouseDownInfo = null;
					}
				});
			}
			this.selectGroupClearCallbacks.push(() => {
				label.style.fontWeight = "initial";
			});
			let highlightForSearch = () => {
				if (this.searchKey !== null && field.fullKey === this.searchKey) {
					fieldElement.scrollIntoViewIfNeeded();
					fieldElementContainer.classList.add("highlight");
					setTimeout(() => fieldElementContainer.classList.remove("highlight"), 3e3);
				}
			};
			this.searchExpandCallbacks.push(highlightForSearch);
			highlightForSearch();
			let type = window.log.getType(field.fullKey);
			let numValueInput = null;
			let numValueSpan = null;
			if (type === LoggableType_default.Boolean) {
				let svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				valueElement.appendChild(svg);
				svg.setAttributeNS(null, "width", "9");
				svg.setAttributeNS(null, "height", "9");
				let circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
				svg.appendChild(circle);
				circle.setAttributeNS(null, "cx", "4.5");
				circle.setAttributeNS(null, "cy", "4.5");
				circle.setAttributeNS(null, "r", "4.5");
				let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
				svg.appendChild(line);
				line.setAttributeNS(null, "x1", "0");
				line.setAttributeNS(null, "y1", "0");
				line.setAttributeNS(null, "x2", "9");
				line.setAttributeNS(null, "y2", "9");
				line.setAttributeNS(null, "stroke-width", "2");
				line.setAttributeNS(null, "stroke", "white");
				line.setAttributeNS(null, "clip-path", "url(#booleanCircleClip)");
				let firstUpdate = true;
				let lastValue = null;
				let lastHidden = null;
				this.updateValueCallbacks.push((time) => {
					let rect = fieldElement.getBoundingClientRect();
					if (!(rect.height > 0 && rect.width > 0 && rect.top >= -rect.height && rect.top <= window.innerHeight)) return;
					let value = time === null ? null : getOrDefault(window.log, field.fullKey, LoggableType_default.Boolean, time, null);
					if (!firstUpdate && value === lastValue) return;
					firstUpdate = false;
					lastValue = value;
					if (value !== null) {
						const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
						circle.setAttributeNS(null, "fill", value ? darkMode ? "lightgreen" : "green" : "red");
						line.style.display = value ? "none" : "initial";
					}
					let hidden = value === null;
					valueElement.hidden = hidden;
					if (hidden !== lastHidden) {
						lastHidden = hidden;
						let valueWidth = valueElement.clientWidth === 0 ? 0 : valueElement.clientWidth + this.VALUE_WIDTH_MARGIN_PX;
						fieldElementContainer.style.setProperty("--value-width", valueWidth.toString() + "px");
					}
				});
				svg.addEventListener("click", () => {
					if (!svg.classList.contains("tunable")) return;
					let value = !(circle.getAttributeNS(null, "fill") !== "red");
					let liveTime = window.selection.getCurrentLiveTime();
					if (liveTime !== null) {
						this.tuningValueCache[field.fullKey] = value.toString();
						window.tuner?.publish(field.fullKey, value);
						window.log.putBoolean(field.fullKey, liveTime, value);
					}
				});
				let setTuningModeActive = (active) => {
					active = active && window.tuner !== null && window.tuner.isTunable(field.fullKey);
					if (active) svg.classList.add("tunable");
					else {
						svg.classList.remove("tunable");
						delete this.tuningValueCache[field.fullKey];
					}
				};
				this.setTuningModeActiveCallbacks.push(setTuningModeActive);
				setTuningModeActive(this.isTuningMode);
			} else if (type === LoggableType_default.Number) {
				numValueInput = document.createElement("input");
				numValueInput.hidden = true;
				numValueInput.type = "number";
				numValueInput.title = "Set value";
				valueElement.appendChild(numValueInput);
				numValueSpan = document.createElement("span");
				valueElement.appendChild(numValueSpan);
				let firstUpdate = true;
				let lastValue = null;
				let lastCharCount = null;
				this.updateValueCallbacks.push((time) => {
					let rect = fieldElement.getBoundingClientRect();
					if (!(rect.height > 0 && rect.width > 0 && rect.top >= -rect.height && rect.top <= window.innerHeight)) return;
					let value = time === null ? null : getOrDefault(window.log, field.fullKey, LoggableType_default.Number, time, null);
					if (!firstUpdate && value === lastValue) return;
					firstUpdate = false;
					lastValue = value;
					let valueStr = "";
					if (value !== null) if (Math.abs(value) < 1e-9) valueStr = "0";
					else if (Math.abs(value) >= 1e5 || Math.abs(value) < .001) valueStr = value.toExponential(1).replace("+", "");
					else if (value % 1 === 0) valueStr = value.toString();
					else valueStr = value.toFixed(3);
					numValueInput.placeholder = valueStr;
					numValueSpan.innerText = valueStr;
					let charCount = valueStr.length;
					if (charCount !== lastCharCount) {
						lastCharCount = charCount;
						let valueWidth = valueElement.clientWidth === 0 ? 0 : valueElement.clientWidth + this.VALUE_WIDTH_MARGIN_PX;
						fieldElementContainer.style.setProperty("--value-width", valueWidth.toString() + "px");
					}
				});
			} else if (type === LoggableType_default.String) {
				let firstUpdate = true;
				let lastValue = null;
				let lastCharCount = null;
				let lastSidebarWidth = 0;
				this.updateValueCallbacks.push((time) => {
					let rect = fieldElement.getBoundingClientRect();
					if (!(rect.height > 0 && rect.width > 0 && rect.top >= -rect.height && rect.top <= window.innerHeight)) return;
					let value = time === null ? null : getOrDefault(window.log, field.fullKey, LoggableType_default.String, time, null);
					if (!firstUpdate && value === lastValue && this.sidebarWidth === lastSidebarWidth) return;
					firstUpdate = false;
					lastValue = value;
					lastSidebarWidth = this.sidebarWidth;
					let valueStr = "";
					if (value !== null) {
						const maxCharacters = Math.round(this.sidebarWidth * .03);
						if (value.length > maxCharacters) valueStr = value.substring(0, maxCharacters - 1) + "…";
						else valueStr = value;
					} else valueStr = "";
					valueElement.innerText = valueStr;
					let charCount = valueStr.length;
					if (charCount !== lastCharCount) {
						lastCharCount = charCount;
						let valueWidth = valueElement.clientWidth === 0 ? 0 : valueElement.clientWidth + this.VALUE_WIDTH_MARGIN_PX;
						fieldElementContainer.style.setProperty("--value-width", valueWidth.toString() + "px");
					}
				});
			}
			if (type === LoggableType_default.Number) {
				let setTuningModeActive = (active) => {
					active = active && window.tuner !== null && window.tuner.isTunable(field.fullKey);
					numValueInput.hidden = !active;
					numValueSpan.hidden = active;
					if (!active) delete this.tuningValueCache[field.fullKey];
					let valueWidth = valueElement.clientWidth === 0 ? 0 : valueElement.clientWidth + this.VALUE_WIDTH_MARGIN_PX;
					fieldElementContainer.style.setProperty("--value-width", valueWidth.toString() + "px");
				};
				this.setTuningModeActiveCallbacks.push(setTuningModeActive);
				setTuningModeActive(this.isTuningMode);
				let isFocused = false;
				numValueInput?.addEventListener("focus", () => isFocused = true);
				numValueInput?.addEventListener("blur", () => isFocused = false);
				numValueInput?.addEventListener("keydown", (event) => {
					if (event.key === "Enter") numValueInput?.blur();
				});
				let lastHasValue = false;
				this.tuningModePublishCallbacks.push(() => {
					if (!this.isTuningMode || isFocused) return;
					let value = Number(numValueInput.value);
					let hasValue = numValueInput.value.length > 0 && !isNaN(value) && isFinite(value);
					if (hasValue) {
						this.tuningValueCache[field.fullKey] = numValueInput.value;
						let liveTime = window.selection.getCurrentLiveTime();
						if (liveTime !== null) {
							window.tuner?.publish(field.fullKey, value);
							window.log.putNumber(field.fullKey, liveTime, value);
						}
					} else if (lastHasValue) {
						delete this.tuningValueCache[field.fullKey];
						window.tuner?.unpublish(field.fullKey);
					}
					lastHasValue = hasValue;
				});
				if (field.fullKey in this.tuningValueCache) numValueInput.value = this.tuningValueCache[field.fullKey];
			}
			let lastMetadata = null;
			let updateMetadata = () => {
				let metadata = window.log.getMetadataString(field.fullKey);
				if (metadata === lastMetadata) return;
				lastMetadata = metadata;
				try {
					let metadataParsed = JSON.parse(metadata);
					label.title = Object.keys(metadataParsed).sort().map((key) => key + ": " + metadataParsed[key]).join("\n");
				} catch {
					label.title = metadata;
				}
			};
			this.updateMetadataCallbacks.push(updateMetadata);
			updateMetadata();
			let lastLoading = false;
			let updateLoading = (loadingFields) => {
				let isLoading = loadingFields.has(field.fullKey);
				if (isLoading && !lastLoading) label.classList.add("loading");
				else if (!isLoading && lastLoading) label.classList.remove("loading");
				lastLoading = isLoading;
			};
			this.updateLoadingCallbacks.push(updateLoading);
			updateLoading(window.getLoadingFields());
		}
		if (hasChildren) {
			let childSpan = document.createElement("span");
			parentElement.appendChild(childSpan);
			childSpan.style.setProperty("--indent", (indent + this.INDENT_SIZE_PX).toString() + "px");
			childSpan.hidden = true;
			let firstExpand = true;
			let currentlyExpanded = false;
			let setExpanded = (expanded) => {
				currentlyExpanded = expanded;
				childSpan.hidden = !expanded;
				closedIcon.style.display = expanded ? "none" : "initial";
				openIcon.style.display = expanded ? "initial" : "none";
				if (expanded) this.expandedFields.add(fullTitle);
				else this.expandedFields.delete(fullTitle);
				if (firstExpand) {
					firstExpand = false;
					let childKeys = Object.keys(field.children).filter((key) => !this.HIDDEN_KEYS.includes(key));
					if (fullTitle === "/AdvantageKit" || fullTitle === "/NT" || fullTitle.startsWith("/" + this.MERGED_KEY)) childKeys = childKeys.sort((a, b) => this.sortKeys(a, b, true));
					else childKeys = childKeys.sort((a, b) => this.sortKeys(a, b));
					childKeys.forEach((key) => {
						this.addFields(key, fullTitle + "/" + key, field.children[key], childSpan, indent + this.INDENT_SIZE_PX, childrenGenerated);
					});
				}
			};
			let expandForSearch = () => {
				if (this.searchKey === null) return;
				let foundSearchKey = false;
				let searchTree = (tree) => {
					if (tree.fullKey === this.searchKey) foundSearchKey = true;
					else Object.values(tree.children).forEach((tree) => searchTree(tree));
				};
				Object.values(field.children).forEach((tree) => searchTree(tree));
				if (foundSearchKey && !currentlyExpanded) setExpanded(true);
			};
			this.searchExpandCallbacks.push(expandForSearch);
			expandForSearch();
			closedIcon.addEventListener("click", () => setExpanded(true));
			openIcon.addEventListener("click", () => setExpanded(false));
			if (this.expandedFields.has(fullTitle)) setExpanded(true);
		}
	}
	sortKeys(a, b, useKnown = false) {
		if (useKnown) {
			let isMerged = (key) => key.startsWith(this.MERGED_KEY);
			if (isMerged(a) && !isMerged(b)) return 1;
			if (!isMerged(a) && isMerged(b)) return -1;
			let isKnown = (key) => this.KNOWN_KEYS.includes(key);
			if (isKnown(a) && !isKnown(b)) return 1;
			if (!isKnown(a) && isKnown(b)) return -1;
		}
		return a.localeCompare(b, void 0, { numeric: true });
	}
	getActiveFields() {
		if (this.sidebarWidth > 0) {
			this.activeFieldCallbacks.forEach((callback) => callback());
			return this.activeFields;
		} else return /* @__PURE__ */ new Set();
	}
};
//#endregion
//#region src/shared/log/LogMechanismState.ts
function getMechanismState(log, key, time) {
	let backgroundColor = getOrDefault(log, key + "/backgroundColor", LoggableType_default.String, time, null);
	let dimensions = getOrDefault(log, key + "/dims", LoggableType_default.NumberArray, time, null);
	if (backgroundColor === null || dimensions === null) return null;
	let lines = [];
	try {
		let addLine = (lineTree, startTranslation, startRotation) => {
			let angle = getOrDefault(log, key + "/" + lineTree.children["angle"].fullKey, LoggableType_default.Number, time, 0);
			let length = getOrDefault(log, key + "/" + lineTree.children["length"].fullKey, LoggableType_default.Number, time, 0);
			let color = getOrDefault(log, key + "/" + lineTree.children["color"].fullKey, LoggableType_default.String, time, 0);
			let weight = getOrDefault(log, key + "/" + lineTree.children["weight"].fullKey, LoggableType_default.Number, time, 0);
			let endRotation = startRotation + Units.convert(angle, "degrees", "radians");
			let endTranslation = [startTranslation[0] + Math.cos(endRotation) * length, startTranslation[1] + Math.sin(endRotation) * length];
			lines.push({
				start: startTranslation,
				end: endTranslation,
				color,
				weight
			});
			for (let [childKey, childTree] of Object.entries(lineTree.children)) {
				if ([
					".type",
					"angle",
					"color",
					"length",
					"weight"
				].includes(childKey)) continue;
				addLine(childTree, endTranslation, endRotation);
			}
		};
		for (let [mechanismChildKey, mechanismChildTree] of Object.entries(log.getFieldTree(true, key + "/"))) {
			if (mechanismChildKey.startsWith(".") || mechanismChildKey === "backgroundColor" || mechanismChildKey === "dims") continue;
			let translation = Object.keys(mechanismChildTree.children).includes("position") ? getOrDefault(log, key + "/" + mechanismChildTree.children["position"].fullKey, LoggableType_default.NumberArray, time, [0, 0]) : [getOrDefault(log, key + "/" + mechanismChildTree.children["x"].fullKey, LoggableType_default.Number, time, 0), getOrDefault(log, key + "/" + mechanismChildTree.children["y"].fullKey, LoggableType_default.Number, time, 0)];
			for (let [rootChildKey, rootChildTree] of Object.entries(mechanismChildTree.children)) {
				if (rootChildKey === "x" || rootChildKey === "y" || rootChildKey === "position") continue;
				addLine(rootChildTree, translation, 0);
			}
		}
	} catch {
		console.error("Failed to parse mechanism data");
	}
	return {
		backgroundColor,
		dimensions,
		lines
	};
}
function mergeMechanismStates(states) {
	let newWidth = Math.max(...states.map((state) => state.dimensions[0]));
	let newHeight = Math.max(...states.map((state) => state.dimensions[1]));
	let lines = [];
	states.forEach((state) => {
		let xOffset = (newWidth - state.dimensions[0]) / 2;
		state.lines.forEach((line) => {
			let newLine = jsonCopy(line);
			newLine.start[0] += xOffset;
			newLine.end[0] += xOffset;
			lines.push(newLine);
		});
	});
	return {
		backgroundColor: states[0].backgroundColor,
		dimensions: [newWidth, newHeight],
		lines
	};
}
//#endregion
//#region src/hub/SourceList.ts
var SourceList = class SourceList {
	DRAG_THRESHOLD_PX = 5;
	static typePromptCallbacks = {};
	static clearPromptCallbacks = {};
	UUID = createUUID();
	ITEM_TEMPLATE = document.getElementById("sourceListItemTemplate")?.firstElementChild;
	ROOT;
	TITLE;
	EDIT_BUTTON;
	CLEAR_BUTTON;
	HELP_BUTTON;
	LIST;
	HAND_ICON;
	DRAG_HIGHLIGHT;
	DRAG_ITEM = document.getElementById("dragItem");
	stopped = false;
	config;
	configStr;
	state = [];
	independentAllowedTypes = /* @__PURE__ */ new Set();
	parentKeys = /* @__PURE__ */ new Map();
	supplementalStateSuppliers;
	getNumberPreview;
	mouseDownInfo = null;
	refreshLastFields = /* @__PURE__ */ new Set();
	refreshLastStructTypes = {};
	constructor(root, config, supplementalStateSuppliers, editButtonCallback, getNumberPreview) {
		this.config = jsonCopy(config);
		this.configStr = JSON.stringify(config);
		this.supplementalStateSuppliers = supplementalStateSuppliers;
		this.getNumberPreview = getNumberPreview;
		this.ROOT = root;
		this.ROOT.classList.add("source-list");
		this.TITLE = document.createElement("div");
		this.ROOT.appendChild(this.TITLE);
		this.TITLE.classList.add("title");
		this.TITLE.innerText = config.title;
		this.TITLE.style.left = editButtonCallback === void 0 ? "55px" : "30px";
		this.TITLE.style.right = editButtonCallback === void 0 ? "55px" : "30px";
		this.EDIT_BUTTON = document.createElement("button");
		this.ROOT.appendChild(this.EDIT_BUTTON);
		this.EDIT_BUTTON.classList.add("edit");
		this.EDIT_BUTTON.title = "Edit settings";
		let editIcon = document.createElement("img");
		this.EDIT_BUTTON.appendChild(editIcon);
		editIcon.src = "symbols/morehoriz.svg";
		this.EDIT_BUTTON.hidden = editButtonCallback === void 0;
		this.CLEAR_BUTTON = document.createElement("button");
		this.ROOT.appendChild(this.CLEAR_BUTTON);
		this.CLEAR_BUTTON.classList.add("clear");
		this.CLEAR_BUTTON.title = "Clear all fields";
		let clearButton = document.createElement("img");
		this.CLEAR_BUTTON.appendChild(clearButton);
		clearButton.src = "symbols/delete.svg";
		this.CLEAR_BUTTON.hidden = editButtonCallback !== void 0;
		this.HELP_BUTTON = document.createElement("button");
		this.ROOT.appendChild(this.HELP_BUTTON);
		this.HELP_BUTTON.classList.add("help");
		this.HELP_BUTTON.title = "Help";
		let helpIcon = document.createElement("img");
		this.HELP_BUTTON.appendChild(helpIcon);
		helpIcon.src = "symbols/help.svg";
		this.HELP_BUTTON.hidden = editButtonCallback !== void 0;
		this.LIST = document.createElement("div");
		this.ROOT.appendChild(this.LIST);
		this.LIST.classList.add("list");
		this.HAND_ICON = document.createElement("img");
		this.ROOT.appendChild(this.HAND_ICON);
		this.HAND_ICON.classList.add("hand-icon");
		this.HAND_ICON.src = "symbols/trackpadinput.svg";
		this.updateHandIcon();
		this.DRAG_HIGHLIGHT = document.createElement("div");
		this.ROOT.appendChild(this.DRAG_HIGHLIGHT);
		this.DRAG_HIGHLIGHT.classList.add("drag-highlight");
		this.DRAG_HIGHLIGHT.hidden = true;
		this.config.types.forEach((typeConfig) => {
			if (typeConfig.childOf === void 0) typeConfig.sourceTypes.forEach((source) => {
				this.independentAllowedTypes.add(source);
			});
			if (typeConfig.parentKey !== void 0) this.parentKeys.set(typeConfig.key, typeConfig.parentKey);
		});
		this.EDIT_BUTTON.addEventListener("click", () => {
			let rect = this.EDIT_BUTTON.getBoundingClientRect();
			if (editButtonCallback !== void 0) editButtonCallback({
				x: rect.x,
				y: rect.y,
				width: rect.width,
				height: rect.height
			});
		});
		this.CLEAR_BUTTON.addEventListener("click", () => {
			let rect = this.CLEAR_BUTTON.getBoundingClientRect();
			window.sendMainMessage("source-list-clear-prompt", {
				uuid: this.UUID,
				rect: {
					x: rect.x,
					y: rect.y,
					width: rect.width,
					height: rect.height
				}
			});
			SourceList.clearPromptCallbacks[this.UUID] = () => {
				delete SourceList.clearPromptCallbacks[this.UUID];
				this.clear();
			};
		});
		this.HELP_BUTTON.addEventListener("click", () => {
			window.sendMainMessage("source-list-help", this.config);
		});
		window.addEventListener("drag-update", (event) => {
			let dragData = event.detail;
			if ("sourceListUUID" in dragData.data) this.handleItemDrag(dragData);
			else if ("fields" in dragData.data) this.handleFieldDrag(dragData);
		});
		this.LIST.addEventListener("mousedown", (event) => {
			this.mouseDownInfo = [event.clientX, event.clientY];
		});
		this.LIST.addEventListener("mouseup", () => {
			this.mouseDownInfo = null;
		});
		this.LIST.addEventListener("mousemove", (event) => {
			if (this.mouseDownInfo !== null && (Math.abs(event.clientX - this.mouseDownInfo[0]) >= this.DRAG_THRESHOLD_PX || Math.abs(event.clientY - this.mouseDownInfo[1]) >= this.DRAG_THRESHOLD_PX)) {
				let index = -1;
				Array.from(this.LIST.children).forEach((element, i) => {
					let rect = element.getBoundingClientRect();
					if (this.mouseDownInfo[0] >= rect.left && this.mouseDownInfo[0] <= rect.right && this.mouseDownInfo[1] >= rect.top && this.mouseDownInfo[1] <= rect.bottom) index = i;
				});
				this.mouseDownInfo = null;
				if (index === -1) return;
				while (this.DRAG_ITEM.firstChild) this.DRAG_ITEM.removeChild(this.DRAG_ITEM.firstChild);
				let element = this.LIST.children[index];
				let dragContainer = document.createElement("div");
				dragContainer.style.position = "absolute";
				dragContainer.style.width = element.clientWidth.toString() + "px";
				dragContainer.style.height = "30px";
				dragContainer.style.left = "0px";
				dragContainer.style.top = "0px";
				dragContainer.style.pointerEvents = "none";
				dragContainer.style.margin = "none";
				dragContainer.style.padding = "none";
				dragContainer.classList.add("source-list");
				let elementClone = element.cloneNode(true);
				Array.from(elementClone.getElementsByTagName("object")).forEach((objElement) => {
					const color = objElement.getAttribute("type-color");
					objElement.addEventListener("load", () => {
						if (color !== null && objElement.contentDocument !== null) {
							let svgs = objElement.contentDocument.getElementsByTagName("svg");
							if (svgs.length > 0) svgs[0].style.color = color;
						}
					});
				});
				dragContainer.appendChild(elementClone);
				this.DRAG_ITEM.appendChild(dragContainer);
				let itemRect = element.getBoundingClientRect();
				window.startDrag(event.clientX, event.clientY, event.clientX - itemRect.left, event.clientY - itemRect.top, {
					sourceListUUID: this.UUID,
					sourceListConfigStr: this.configStr,
					sourceListIndex: index,
					sourceListIsChild: this.isChild(index),
					sourceListElement: this.LIST,
					sourceListState: this.state
				});
			}
		});
		let lastIsDark = null;
		let periodic = () => {
			if (this.stopped) return;
			let isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
			if (isDark !== lastIsDark) {
				lastIsDark = isDark;
				this.updateAllItems();
			}
			this.updateAllPreviews();
			window.requestAnimationFrame(periodic);
		};
		window.requestAnimationFrame(periodic);
	}
	setTitle(title) {
		this.TITLE.innerText = title;
	}
	getState(onlyDisplayedFields = false) {
		if (onlyDisplayedFields) {
			let availableFields = [];
			let parentAvailable = false;
			this.state.forEach((item) => {
				let available = this.isFieldAvailable(item);
				let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === item.type);
				if (typeConfig?.parentKey !== void 0) parentAvailable = available;
				if (typeConfig?.childOf !== void 0 && parentAvailable !== null) availableFields.push(available && parentAvailable);
				else availableFields.push(available);
			});
			return this.state.filter((item, index) => item.visible && availableFields[index]);
		} else return this.state;
	}
	setState(state) {
		this.clear();
		state.forEach((itemState) => {
			this.addListItem(itemState);
		});
	}
	getActiveFields() {
		return this.state.map((item) => item.logKey);
	}
	stop() {
		this.stopped = true;
	}
	clear() {
		this.state = [];
		while (this.LIST.firstChild) this.LIST.removeChild(this.LIST.firstChild);
		this.updateHandIcon();
	}
	refresh() {
		let displayedFields = this.state.map((item) => item.logKey);
		let currentFields = new Set(window.log.getFieldKeys().filter((field) => displayedFields.includes(field)));
		let structTypes = {};
		currentFields.forEach((field) => {
			structTypes[field] = window.log.getStructuredType(field);
		});
		let shouldUpdate = false;
		currentFields.forEach((field) => {
			if (!this.refreshLastFields.has(field)) shouldUpdate = true;
		});
		if (!shouldUpdate) {
			this.refreshLastFields.forEach((field) => {
				if (!currentFields.has(field)) shouldUpdate = true;
			});
			if (!shouldUpdate) Object.entries(structTypes).forEach(([key, type]) => {
				if (this.refreshLastStructTypes[key] !== type) shouldUpdate = true;
			});
		}
		this.refreshLastFields = currentFields;
		this.refreshLastStructTypes = structTypes;
		if (shouldUpdate) this.updateAllItems();
	}
	setOptionValues(type, option, values) {
		let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === type);
		if (typeConfig === void 0) return;
		let optionConfig = typeConfig.options.find((optionConfig) => optionConfig.key === option);
		if (optionConfig === void 0) return;
		optionConfig.values = values;
		let possibleValues = values.map((x) => x.key);
		this.state.forEach((item, index) => {
			if (item.type === type && !possibleValues.includes(item.options[option])) {
				item.options[option] = values[0].key;
				this.updateItem(this.LIST.children[index], item);
			}
		});
	}
	updateHandIcon() {
		let show = this.LIST.childElementCount === 0;
		this.HAND_ICON.style.transition = show ? "opacity 1s ease-in 1s" : "";
		this.HAND_ICON.style.opacity = show ? "0.15" : "0";
	}
	addField(logKey, parentIndex) {
		let logType = window.log.getType(logKey);
		let logTypeString = logType === null ? null : LoggableType_default[logType];
		let structuredType = window.log.getStructuredType(logKey);
		let memory = null;
		if (this.config.typeMemoryId && this.config.typeMemoryId in window.typeMemory && logKey in window.typeMemory[this.config.typeMemoryId]) memory = window.typeMemory[this.config.typeMemoryId][logKey];
		let stateWithSupplemental = this.state.concat(...this.supplementalStateSuppliers.map((func) => func()));
		let possibleTypes = [];
		for (let i = 0; i < this.config.types.length; i++) {
			let typeConfig = this.config.types[i];
			if (parentIndex === void 0 && typeConfig.childOf !== void 0 || parentIndex !== void 0 && typeConfig.childOf !== this.parentKeys.get(this.state[parentIndex].type)) continue;
			let finalType = "";
			if (structuredType !== null && typeConfig.sourceTypes.includes(structuredType)) finalType = structuredType;
			else if (logTypeString !== null && typeConfig.sourceTypes.includes(logTypeString)) finalType = logTypeString;
			if (finalType.length > 0) possibleTypes.push({
				typeConfig,
				logType: finalType,
				uses: stateWithSupplemental.filter((itemState) => itemState.type === typeConfig.key).length
			});
		}
		if (possibleTypes.length === 0) return;
		if (this.config.autoAdvance === true) possibleTypes.sort((a, b) => a.uses - b.uses);
		let memoryTypeIndex = possibleTypes.findIndex((type) => memory !== null && type.typeConfig.key === memory.type);
		if (memoryTypeIndex !== -1) {
			let memoryType = possibleTypes.splice(memoryTypeIndex, 1)[0];
			possibleTypes.splice(0, 0, memoryType);
		}
		let bestType = possibleTypes[0];
		let options = {};
		bestType.typeConfig.options.forEach((optionConfig) => {
			if (this.config.autoAdvance === optionConfig.key) {
				let useCounts = optionConfig.values.map((valueConfig) => {
					return {
						valueConfig,
						uses: stateWithSupplemental.filter((itemState) => optionConfig.key in itemState.options && itemState.options[optionConfig.key] === valueConfig.key).length
					};
				});
				useCounts.sort((a, b) => a.uses - b.uses);
				options[optionConfig.key] = useCounts[0].valueConfig.key;
			} else if (memory !== null && optionConfig.key in memory.options && optionConfig.values.map((valueConfig) => valueConfig.key).includes(memory.options[optionConfig.key])) options[optionConfig.key] = memory.options[optionConfig.key];
			else options[optionConfig.key] = optionConfig.values[0].key;
		});
		let state = {
			type: bestType.typeConfig.key,
			logKey,
			logType: bestType.logType,
			visible: true,
			options
		};
		if (parentIndex !== void 0) {
			let insertIndex = parentIndex + 1;
			while (insertIndex < this.state.length && this.isChild(insertIndex)) insertIndex++;
			this.addListItem(state, insertIndex);
		} else this.addListItem(state);
	}
	handleItemDrag(dragData) {
		let uuid = dragData.data.sourceListUUID;
		if (dragData.data.sourceListConfigStr !== this.configStr) return;
		let startIndex = dragData.data.sourceListIndex;
		let childSource = dragData.data.sourceListIsChild;
		let sourceElement = dragData.data.sourceListElement;
		let sourceState = dragData.data.sourceListState;
		let end = dragData.end;
		let x = dragData.x;
		let y = dragData.y;
		let rootRect = this.ROOT.getBoundingClientRect();
		if (x < rootRect.left || x > rootRect.right || y < rootRect.top || y > rootRect.bottom) {
			this.DRAG_HIGHLIGHT.hidden = true;
			return;
		}
		let isValidTarget = (targetIndex) => {
			if (childSource) {
				if (uuid !== this.UUID) return false;
				let sourceParent = startIndex - 1;
				while (sourceParent >= 0 && this.isChild(sourceParent)) sourceParent--;
				let targetParent = targetIndex - 1;
				while (targetParent >= 0 && this.isChild(targetParent)) targetParent--;
				if (sourceParent !== targetParent) return false;
			} else if (targetIndex < this.LIST.childElementCount && this.isChild(targetIndex)) return false;
			return true;
		};
		let closestDist = Infinity;
		let closestIndex = 0;
		Array.from(this.LIST.children).forEach((element, index) => {
			if (!isValidTarget(index)) return;
			let dist = Math.abs(y - element.getBoundingClientRect().top);
			if (dist < closestDist) {
				closestDist = dist;
				closestIndex = index;
			}
		});
		let lastElement = this.LIST.lastElementChild;
		if (lastElement !== null && isValidTarget(this.LIST.childElementCount)) {
			let dist = Math.abs(y - lastElement.getBoundingClientRect().bottom);
			if (dist < closestDist) {
				closestDist = dist;
				closestIndex = this.LIST.childElementCount;
			}
		}
		if (end) {
			this.DRAG_HIGHLIGHT.hidden = true;
			let endIndex = closestIndex;
			let itemCount = 0;
			let i = startIndex;
			if (childSource) itemCount = 1;
			else while (true) {
				itemCount++;
				if (i + itemCount >= this.state.length || !this.isChild(i + itemCount)) break;
			}
			for (let i = 0; i < itemCount; i++) {
				let state = sourceState[startIndex];
				if (uuid !== this.UUID) {
					sourceElement.removeChild(sourceElement.children[startIndex]);
					sourceState.splice(startIndex, 1);
					this.addListItem(state, endIndex);
					endIndex++;
				} else if (endIndex < startIndex) {
					this.LIST.removeChild(this.LIST.children[startIndex]);
					this.state.splice(startIndex, 1);
					this.addListItem(state, endIndex);
					startIndex++;
					endIndex++;
				} else if (endIndex > startIndex) {
					this.LIST.removeChild(this.LIST.children[startIndex]);
					this.state.splice(startIndex, 1);
					this.addListItem(state, endIndex - 1);
				}
			}
		} else {
			this.DRAG_HIGHLIGHT.hidden = false;
			let highlightY = 0;
			if (this.LIST.childElementCount === 0) highlightY = this.LIST.getBoundingClientRect().top;
			else if (closestIndex < this.LIST.childElementCount) highlightY = this.LIST.children[closestIndex].getBoundingClientRect().top;
			else highlightY = this.LIST.children[this.LIST.childElementCount - 1].getBoundingClientRect().bottom;
			highlightY -= this.ROOT.getBoundingClientRect().top;
			highlightY -= 6;
			this.DRAG_HIGHLIGHT.style.left = "0%";
			this.DRAG_HIGHLIGHT.style.top = highlightY.toString() + "px";
			this.DRAG_HIGHLIGHT.style.width = "100%";
			this.DRAG_HIGHLIGHT.style.height = "12px";
		}
	}
	handleFieldDrag(dragData) {
		let end = dragData.end;
		let x = dragData.x;
		let y = dragData.y;
		let draggedFields;
		if (this.config.allowChildrenFromDrag) draggedFields = dragData.data.fields.concat(dragData.data.children);
		else draggedFields = dragData.data.fields;
		let listRect = this.ROOT.getBoundingClientRect();
		if (listRect.width === 0 || listRect.height === 0 || x < listRect.left || x > listRect.right || y < listRect.top || y > listRect.bottom) {
			this.DRAG_HIGHLIGHT.hidden = true;
			Array.from(this.LIST.children).forEach((element) => {
				element.classList.remove("parent-highlight");
			});
			return;
		}
		let parentIndex = null;
		for (let i = 0; i < this.LIST.childElementCount; i++) {
			let itemRect = this.LIST.children[i].getBoundingClientRect();
			if (x > itemRect.left && x < itemRect.right && y > itemRect.top && y < itemRect.bottom && this.parentKeys.has(this.state[i].type)) parentIndex = i;
		}
		let isTypeValid = (sourceTypes) => {
			return draggedFields.some((field) => {
				let logType = window.log.getType(field);
				let logTypeString = logType === null ? null : LoggableType_default[logType];
				let structuredType = window.log.getStructuredType(field);
				return logTypeString !== null && sourceTypes.has(logTypeString) || structuredType !== null && sourceTypes.has(structuredType);
			});
		};
		let isTypeValidAsChild = (parentType) => {
			let parentKey = this.parentKeys.get(parentType);
			if (parentKey === void 0) return false;
			let childAllowedTypes = /* @__PURE__ */ new Set();
			this.config.types.forEach((typeConfig) => {
				if (typeConfig.childOf === parentKey) typeConfig.sourceTypes.forEach((type) => childAllowedTypes.add(type));
			});
			return isTypeValid(childAllowedTypes);
		};
		let typeValidAsRoot = isTypeValid(this.independentAllowedTypes);
		let typeValidAsChild = false;
		if (parentIndex !== null) typeValidAsChild = isTypeValidAsChild(this.state[parentIndex].type);
		for (let i = 0; i < this.state.length; i++) if (isTypeValidAsChild(this.state[i].type)) this.LIST.children[i].classList.add("parent-highlight");
		if (end) {
			this.DRAG_HIGHLIGHT.hidden = true;
			if (!typeValidAsChild) parentIndex = null;
			if (parentIndex !== null || typeValidAsRoot) draggedFields.forEach((field) => {
				this.addField(field, parentIndex === null ? void 0 : parentIndex);
			});
			Array.from(this.LIST.children).forEach((element) => {
				element.classList.remove("parent-highlight");
			});
		} else if (typeValidAsChild && parentIndex !== null) {
			let top = Math.max(this.LIST.children[parentIndex].getBoundingClientRect().top - listRect.top, 0);
			let bottom = Math.min(this.LIST.children[parentIndex].getBoundingClientRect().bottom - listRect.top, listRect.height);
			this.DRAG_HIGHLIGHT.style.left = "0%";
			this.DRAG_HIGHLIGHT.style.top = top.toString() + "px";
			this.DRAG_HIGHLIGHT.style.width = "100%";
			this.DRAG_HIGHLIGHT.style.height = (bottom - top).toString() + "px";
			this.DRAG_HIGHLIGHT.hidden = false;
		} else if (typeValidAsRoot) {
			this.DRAG_HIGHLIGHT.style.left = "0%";
			this.DRAG_HIGHLIGHT.style.top = "0%";
			this.DRAG_HIGHLIGHT.style.width = "100%";
			this.DRAG_HIGHLIGHT.style.height = "100%";
			this.DRAG_HIGHLIGHT.hidden = false;
		} else {
			this.DRAG_HIGHLIGHT.hidden = true;
			Array.from(this.LIST.children).forEach((element) => {
				element.classList.remove("parent-highlight");
			});
		}
	}
	updateAllItems() {
		let count = Math.min(this.state.length, this.LIST.childElementCount);
		for (let i = 0; i < count; i++) this.updateItem(this.LIST.children[i], this.state[i]);
	}
	updateAllPreviews() {
		let count = Math.min(this.state.length, this.LIST.childElementCount);
		for (let i = 0; i < count; i++) this.updatePreview(this.LIST.children[i], this.state[i]);
	}
	addListItem(state, insertIndex) {
		let item = this.ITEM_TEMPLATE.cloneNode(true);
		Array.from(item.getElementsByTagName("object")).forEach((objElement) => {
			objElement.addEventListener("load", () => {
				let color = objElement.getAttribute("type-color");
				if (color !== null && objElement.contentDocument !== null) {
					let svgs = objElement.contentDocument.getElementsByTagName("svg");
					if (svgs.length > 0) svgs[0].style.color = color;
				}
			});
		});
		if (insertIndex === void 0) {
			this.LIST.appendChild(item);
			this.state.push(state);
		} else {
			this.LIST.insertBefore(item, this.LIST.children[insertIndex]);
			this.state.splice(insertIndex, 0, state);
		}
		this.updateItem(item, state);
		this.updateHandIcon();
		let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === state.type);
		let isChild = typeConfig !== void 0 && typeConfig.childOf !== void 0;
		let typeButton = item.getElementsByClassName("type")[0];
		typeButton.title = "Edit field configuration";
		let typeNameElement = item.getElementsByClassName("type-name")[0];
		let promptType = (rect) => {
			let index = Array.from(this.LIST.children).indexOf(item);
			window.sendMainMessage("source-list-type-prompt", {
				uuid: this.UUID,
				config: this.config,
				state: this.state[index],
				rect
			});
			let originalType = this.state[index].type;
			SourceList.typePromptCallbacks[this.UUID] = (newState) => {
				delete SourceList.typePromptCallbacks[this.UUID];
				let index = Array.from(this.LIST.children).indexOf(item);
				this.state[index] = newState;
				this.updateItem(item, newState);
				if (!isChild) {
					if (this.config.types.find((typeConfig) => typeConfig.key === originalType)?.parentKey !== this.config.types.find((typeConfig) => typeConfig.key === newState.type)?.parentKey) {
						index++;
						if (!this.isChild(index)) return;
						let childCount = 0;
						while (index + childCount < this.state.length) {
							childCount++;
							if (!this.isChild(index + childCount)) break;
						}
						this.state.splice(index, childCount);
						for (let i = 0; i < childCount; i++) {
							this.LIST.removeChild(this.LIST.children[index]);
							this.updateHandIcon();
						}
					}
				}
			};
		};
		typeButton.addEventListener("click", () => {
			let rect = typeButton.getBoundingClientRect();
			promptType({
				x: rect.x,
				y: rect.y,
				width: rect.width,
				height: rect.height
			});
		});
		item.addEventListener("contextmenu", (event) => {
			this.mouseDownInfo = null;
			promptType({
				x: event.clientX,
				y: event.clientY,
				width: 0,
				height: 0
			});
		});
		let keyContainer = item.getElementsByClassName("key-container")[0];
		let hideButton = item.getElementsByClassName("hide")[0];
		let toggleHidden = () => {
			let index = Array.from(this.LIST.children).indexOf(item);
			let newVisible = !this.state[index].visible;
			this.state[index].visible = newVisible;
			this.updateItem(item, this.state[index]);
			if (!isChild) {
				let searchIndex = index + 1;
				while (searchIndex < this.state.length) {
					if (!this.isChild(searchIndex)) break;
					this.state[searchIndex].visible = newVisible;
					this.updateItem(this.LIST.children[searchIndex], this.state[searchIndex]);
					searchIndex++;
				}
			} else if (newVisible) {
				let parentIndex = index - 1;
				while (parentIndex >= 0 && this.isChild(parentIndex)) parentIndex--;
				if (parentIndex >= 0 && !this.state[parentIndex].visible) {
					this.state[parentIndex].visible = true;
					this.updateItem(this.LIST.children[parentIndex], this.state[parentIndex]);
				}
			}
		};
		hideButton.addEventListener("click", (event) => {
			event.preventDefault();
			toggleHidden();
		});
		let lastClick = 0;
		[typeNameElement, keyContainer].forEach((element) => element.addEventListener("click", () => {
			let now = (/* @__PURE__ */ new Date()).getTime();
			if (now - lastClick < 400) {
				toggleHidden();
				lastClick = 0;
			} else lastClick = now;
		}));
		if (isChild) item.classList.add("child");
		let removeButton = item.getElementsByClassName("remove")[0];
		removeButton.title = "Remove field";
		removeButton.firstElementChild;
		removeButton.addEventListener("click", () => {
			let index = Array.from(this.LIST.children).indexOf(item);
			let removeCount = 0;
			while (index + removeCount < this.state.length) {
				removeCount++;
				if (isChild || !this.isChild(index + removeCount)) break;
			}
			this.state.splice(index, removeCount);
			for (let i = 0; i < removeCount; i++) this.LIST.removeChild(this.LIST.children[index]);
			this.updateHandIcon();
		});
		return item;
	}
	updateItem(item, state) {
		let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === state.type);
		if (typeConfig === void 0) throw "Unknown type \"" + state.type + "\"";
		let typeIconVisible = item.getElementsByTagName("object")[0];
		let typeIconHidden = item.getElementsByTagName("object")[1];
		if (typeIconVisible.classList.contains("hidden")) {
			let temp = typeIconVisible;
			typeIconVisible = typeIconHidden;
			typeIconHidden = temp;
		}
		let color;
		const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		if (typeConfig.color.startsWith("#")) if (isDark && typeConfig.darkColor !== void 0) color = typeConfig.darkColor;
		else color = typeConfig.color;
		else if (state.options[typeConfig.color].startsWith("#")) color = state.options[typeConfig.color];
		else if (isDark) color = "#ffffff";
		else color = "#000000";
		color = ensureThemeContrast(color);
		typeIconVisible.setAttribute("type-color", color);
		typeIconHidden.setAttribute("type-color", color);
		let dataPath = "symbols/sourceList/" + typeConfig.symbol + ".svg";
		if (dataPath !== typeIconVisible.getAttribute("data")) {
			typeIconHidden.data = dataPath;
			typeIconHidden.addEventListener("load", () => {
				if (typeIconHidden.contentDocument) {
					typeIconHidden.classList.remove("hidden");
					typeIconVisible.classList.add("hidden");
				}
			}, { once: true });
		} else if (typeIconVisible.contentDocument !== null) {
			let svgs = typeIconVisible.contentDocument.getElementsByTagName("svg");
			if (svgs.length > 0) svgs[0].style.color = color;
		}
		let typeNameComponents = [];
		if (typeConfig.showInTypeName) typeNameComponents.push(typeConfig.display);
		typeConfig.options.forEach((optionConfig) => {
			if (optionConfig.showInTypeName) {
				let valueKey = state.options[optionConfig.key];
				let valueConfig = optionConfig.values.find((value) => value.key === valueKey);
				if (valueConfig === void 0) return;
				typeNameComponents.push(valueConfig.display);
			}
		});
		let typeNameElement = item.getElementsByClassName("type-name")[0];
		typeNameElement.innerText = typeNameComponents.join("/") + (typeNameComponents.length > 0 ? ":" : "");
		let keyContainer = item.getElementsByClassName("key-container")[0];
		let keySpan = keyContainer.firstElementChild;
		keySpan.innerText = state.logKey;
		keySpan.style.textDecoration = this.isFieldAvailable(state) ? "" : "line-through";
		keyContainer.title = state.logKey;
		let mockTypeName = typeNameElement.cloneNode(true);
		let mockSourceContainer = document.createElement("div");
		mockSourceContainer.classList.add("source-list");
		mockSourceContainer.appendChild(mockTypeName);
		document.body.appendChild(mockSourceContainer);
		let typeNameWidth = mockTypeName.clientWidth;
		if (typeNameWidth > 0) typeNameWidth += 3;
		document.body.removeChild(mockSourceContainer);
		keyContainer.style.setProperty("--type-width", typeNameWidth.toString() + "px");
		let hideButton = item.getElementsByClassName("hide")[0];
		let hideIcon = hideButton.firstElementChild;
		hideIcon.src = "symbols/" + (state.visible ? "visibility.svg" : "visibilityoff.svg");
		hideButton.title = state.visible ? "Hide field" : "Show field";
		if (state.visible) item.classList.remove("hidden");
		else item.classList.add("hidden");
		if (this.config.typeMemoryId !== void 0) {
			if (!(this.config.typeMemoryId in window.typeMemory)) window.typeMemory[this.config.typeMemoryId] = {};
			window.typeMemory[this.config.typeMemoryId][state.logKey] = {
				type: state.type,
				options: state.options
			};
		}
	}
	isChild(index) {
		if (index < 0 || index >= this.state.length) return false;
		let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === this.state[index].type);
		return typeConfig !== void 0 && typeConfig.childOf !== void 0;
	}
	isFieldAvailable(item) {
		let fieldType = window.log.getType(item.logKey);
		let fieldStructuredType = window.log.getStructuredType(item.logKey);
		return fieldType !== null && LoggableType_default[fieldType] === item.logType || fieldStructuredType === item.logType;
	}
	updatePreview(item, state) {
		let time = window.selection.getRenderTime();
		let valueSymbol = item.getElementsByClassName("value-symbol")[0];
		let valueText = item.getElementsByClassName("value")[0];
		let typeConfig = this.config.types.find((typeConfig) => typeConfig.key === state.type);
		let text = null;
		if (this.isFieldAvailable(state) && time !== null) {
			let logType = window.log.getType(state.logKey);
			let structuredType = window.log.getStructuredType(state.logKey);
			if (logType !== null) {
				let value = null;
				if (logType === LoggableType_default.Number && this.getNumberPreview !== void 0) text = this.getNumberPreview(state.logKey, time);
				else if (logType !== LoggableType_default.Empty) value = getOrDefault(window.log, state.logKey, logType, time, null);
				if (value !== null || logType === LoggableType_default.Empty) if (typeConfig?.previewType !== void 0) {
					if (typeConfig?.previewType !== null) {
						let numberRotationUnits = "radians";
						if ("units" in state.options) numberRotationUnits = state.options.units === "degrees" ? "degrees" : "radians";
						let poseStrings = [];
						if (typeConfig?.previewType === "ModuleVelocities") grabModuleVelocities(window.log, state.logKey, time, void 0, this.UUID).forEach((state) => {
							poseStrings.push("ν: " + state.velocity.toFixed(2) + "m/s, θ: " + Units.convert(state.angle, "radians", "degrees").toFixed(2) + "°");
						});
						else if (typeConfig?.previewType === "RobotVelocities") {
							let robotVelocities = grabRobotVelocities(window.log, state.logKey, time, this.UUID);
							poseStrings.push("νx: " + robotVelocities.vx.toFixed(2) + "m/s, νy: " + robotVelocities.vy.toFixed(2) + "m/s, Ω: " + Units.convert(robotVelocities.omega, "radians", "degrees").toFixed(2) + "°/s");
						} else poseStrings = grabPosesAuto(window.log, state.logKey, state.logType, time, this.UUID, numberRotationUnits).map((annotatedPose) => {
							switch (typeConfig?.previewType) {
								case "Rotation2d": return Units.convert(rotation3dTo2d(annotatedPose.pose.rotation), "radians", "degrees").toFixed(2) + "°";
								case "Translation2d": return "X: " + annotatedPose.pose.translation[0].toFixed(3) + "m, Y: " + annotatedPose.pose.translation[1].toFixed(3) + "m";
								case "Pose2d":
								case "Transform2d": return "X: " + annotatedPose.pose.translation[0].toFixed(3) + "m, Y: " + annotatedPose.pose.translation[1].toFixed(3) + "m, θ: " + Units.convert(rotation3dTo2d(annotatedPose.pose.rotation), "radians", "degrees").toFixed(2) + "°";
								case "Rotation3d": {
									let rpy = rotation3dToRPY(annotatedPose.pose.rotation);
									return "Roll: " + Units.convert(rpy[0], "radians", "degrees").toFixed(2) + "°, Pitch: " + Units.convert(rpy[1], "radians", "degrees").toFixed(2) + "°, Yaw: " + Units.convert(rpy[2], "radians", "degrees").toFixed(2) + "°";
								}
								case "Translation3d": return "X: " + annotatedPose.pose.translation[0].toFixed(3) + "m, Y: " + annotatedPose.pose.translation[1].toFixed(3) + "m, Z: " + annotatedPose.pose.translation[2].toFixed(3) + "m";
								case "Pose3d": {
									let rpy = rotation3dToRPY(annotatedPose.pose.rotation);
									return "X: " + annotatedPose.pose.translation[0].toFixed(3) + "m, Y: " + annotatedPose.pose.translation[1].toFixed(3) + "m, Z: " + annotatedPose.pose.translation[2].toFixed(3) + "m, Roll: " + Units.convert(rpy[0], "radians", "degrees").toFixed(2) + "°, Pitch: " + Units.convert(rpy[1], "radians", "degrees").toFixed(2) + "°, Yaw: " + Units.convert(rpy[2], "radians", "degrees").toFixed(2) + "°";
								}
								default: return "";
							}
						});
						if (poseStrings.length === 1) text = poseStrings[0];
						else if (poseStrings.length === 0) text = "No values";
						else text = text = poseStrings.length.toString() + " value" + (poseStrings.length === 1 ? "" : "s") + " — [" + poseStrings.map((str) => "(" + str + ")").join(", ") + "]";
					}
				} else if (structuredType === "Mechanism2d") {
					let mechanismState = getMechanismState(window.log, state.logKey, time);
					if (mechanismState !== null) {
						let count = mechanismState.lines.length;
						text = count.toString() + " segment" + (count === 1 ? "" : "s");
					}
				} else if (structuredType === "Alerts") {
					let errorCount = getOrDefault(window.log, state.logKey + "/errors", LoggableType_default.StringArray, time, []).length;
					let warningCount = getOrDefault(window.log, state.logKey + "/warnings", LoggableType_default.StringArray, time, []).length;
					let infoCount = getOrDefault(window.log, state.logKey + "/infos", LoggableType_default.StringArray, time, []).length;
					text = errorCount.toString() + " error" + (errorCount === 1 ? "" : "s") + ", " + warningCount.toString() + " warning" + (warningCount === 1 ? "" : "s") + ", " + infoCount.toString() + " info" + (infoCount === 1 ? "" : "s");
				} else if (logType === LoggableType_default.BooleanArray || logType === LoggableType_default.NumberArray || logType === LoggableType_default.StringArray) text = value.length.toString() + " value" + (value.length === 1 ? "" : "s") + " — " + getLogValueText(value, logType);
				else text = getLogValueText(value, logType);
			}
		}
		valueSymbol.hidden = text === null;
		valueText.hidden = text === null;
		item.style.height = valueSymbol.hidden ? "30px" : "50px";
		if (text !== null && text !== valueText.innerText) valueText.innerText = text;
	}
};
//#endregion
//#region src/shared/renderers/CameraPovRenderer.ts
var CameraPovRenderer = class {
	renderer = null;
	constructor(root) {
		const template = document.getElementById("renderer3");
		if (template === null) return;
		const view = template.cloneNode(true);
		view.removeAttribute("id");
		view.className = "camerapov-view";
		root.appendChild(view);
		this.renderer = new Field3dRenderer(view);
	}
	saveState() {
		return this.renderer?.saveState() ?? null;
	}
	restoreState(state) {
		this.renderer?.restoreState(state);
	}
	getAspectRatio() {
		return null;
	}
	render(command) {
		if (command === null || command === void 0 || command.field === void 0) return;
		this.renderer?.render(command.field);
	}
};
//#endregion
//#region src/shared/renderers/TabRenderer.ts
var NoopRenderer = class {
	saveState() {
		return null;
	}
	restoreState() {}
	getAspectRatio() {
		return null;
	}
	render() {}
};
//#endregion
//#region src/hub/Timeline.ts
var Timeline = class {
	STEP_TARGET_PX = 125;
	CONTAINER;
	CANVAS;
	SCROLL_OVERLAY;
	scrollSensor;
	mouseDownX = 0;
	grabZoomActive = false;
	grabZoomStartTime = 0;
	lastCursorX = null;
	lastCursorInRect = false;
	scrollTime = null;
	zoomInAccumulator = 0;
	constructor(container) {
		this.CONTAINER = container;
		this.CANVAS = container.getElementsByClassName("timeline-canvas")[0];
		this.SCROLL_OVERLAY = container.getElementsByClassName("timeline-scroll")[0];
		window.addEventListener("mousemove", (event) => {
			if (this.CONTAINER.hidden || !this.grabZoomActive) return;
			this.lastCursorX = event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x;
		});
		this.SCROLL_OVERLAY.addEventListener("mousemove", (event) => {
			this.lastCursorX = event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x;
			this.lastCursorInRect = true;
		});
		this.SCROLL_OVERLAY.addEventListener("mouseleave", () => {
			this.lastCursorX = null;
			this.lastCursorInRect = false;
			window.selection.setHoveredTime(null);
		});
		this.SCROLL_OVERLAY.addEventListener("mousedown", (event) => {
			this.mouseDownX = event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x;
			let hoveredTime = window.selection.getHoveredTime();
			if (event.shiftKey && hoveredTime !== null) {
				this.grabZoomActive = true;
				this.grabZoomStartTime = hoveredTime;
			}
		});
		window.addEventListener("mousemove", () => {
			if (this.CONTAINER.hidden) return;
			let hoveredTime = window.selection.getHoveredTime();
			if (this.grabZoomActive && hoveredTime !== null) window.selection.setGrabZoomRange([this.grabZoomStartTime, hoveredTime]);
		});
		window.addEventListener("mouseup", () => {
			if (this.CONTAINER.hidden) return;
			if (this.grabZoomActive) {
				window.selection.finishGrabZoom();
				this.grabZoomActive = false;
				if (!this.lastCursorInRect) {
					this.lastCursorX = null;
					window.selection.setHoveredTime(null);
				}
			}
		});
		this.SCROLL_OVERLAY.addEventListener("click", (event) => {
			if (Math.abs(event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x - this.mouseDownX) <= 5) {
				let hoveredTime = window.selection.getHoveredTime();
				if (hoveredTime) window.selection.setSelectedTime(hoveredTime);
			}
		});
		this.SCROLL_OVERLAY.addEventListener("contextmenu", () => {
			window.selection.goIdle();
		});
		this.scrollSensor = new ScrollSensor(this.SCROLL_OVERLAY, (dx, dy) => {
			if (this.isHidden()) return;
			window.selection.applyTimelineScroll(dx, dy, this.SCROLL_OVERLAY.clientWidth);
			if (window.preferences && !window.preferences.hasScrolledTimeline && this.scrollTime === null) {
				if (dy < 0) {
					this.zoomInAccumulator += dy;
					if (this.zoomInAccumulator <= -200) {
						this.scrollTime = Date.now();
						setTimeout(() => {
							window.sendMainMessage("update-preferences", { hasScrolledTimeline: true });
						}, 1e3);
					}
				}
			}
		});
	}
	isHidden() {
		return this.CONTAINER.clientHeight === 0;
	}
	periodic() {
		if (this.isHidden()) return;
		this.scrollSensor.periodic();
		const devicePixelRatio = window.devicePixelRatio;
		let context = this.CANVAS.getContext("2d");
		let width = this.CONTAINER.clientWidth;
		let height = this.CONTAINER.clientHeight;
		let light = !window.matchMedia("(prefers-color-scheme: dark)").matches;
		let timeRange = window.selection.getTimelineRange();
		this.CANVAS.width = width * devicePixelRatio;
		this.CANVAS.height = height * devicePixelRatio;
		context.scale(devicePixelRatio, devicePixelRatio);
		context.clearRect(0, 0, width, height);
		let helpFont = "200 14px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont";
		let labelFont = "200 12px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont";
		let displayOffset = window.log.getTimestampDisplayOffset();
		let displayTimeRange = [timeRange[0] + displayOffset, timeRange[1] + displayOffset];
		let maxTime = Math.max(Math.abs(displayTimeRange[0]), Math.abs(displayTimeRange[1]));
		let intDigits = maxTime > 0 ? Math.log10(maxTime) + 1 : 1;
		let timeSpan = displayTimeRange[1] - displayTimeRange[0];
		let decDigits = timeSpan < 1 && timeSpan > 0 ? -Math.log10(timeSpan) : 0;
		let extraDigits = Math.max(0, intDigits + decDigits - 3);
		let stepSize = calcAxisStepSize(displayTimeRange, width, this.STEP_TARGET_PX + extraDigits * 12);
		context.lineWidth = 1;
		let rangeBorders = [];
		getRobotStateRanges(window.log).forEach((range) => {
			if (range.mode === "disabled") return;
			let startTime = range.start;
			let endTime = range.end === void 0 ? timeRange[1] : range.end;
			range.mode;
			switch (range.mode) {
				case "teleop":
					context.fillStyle = light ? "#5a83ff" : "#3957dd";
					break;
				case "auto":
					context.fillStyle = light ? "#efab28" : "#c38615";
					break;
				case "utility":
					context.fillStyle = light ? "#888888" : "#777777";
					break;
			}
			let startX = clampValue(scaleValue(startTime, timeRange, [0, width]), 0, width);
			let endX = clampValue(scaleValue(endTime, timeRange, [0, width]), 0, width);
			context.fillRect(startX, 0, endX - startX, height);
			if (!rangeBorders.includes(range.start)) rangeBorders.push(range.start);
			if (range.end !== void 0 && !rangeBorders.includes(range.end)) rangeBorders.push(range.end);
		});
		let grabZoomRange = window.selection.getGrabZoomRange();
		if (grabZoomRange !== null) {
			let startX = scaleValue(grabZoomRange[0], timeRange, [0, width]);
			let endX = scaleValue(grabZoomRange[1], timeRange, [0, width]);
			context.globalAlpha = .6;
			context.fillStyle = "yellow";
			context.fillRect(startX, 0, endX - startX, height);
			context.globalAlpha = 1;
		}
		if (this.lastCursorX !== null && this.lastCursorX > 0 && this.lastCursorX < width) {
			let cursorTime = scaleValue(this.lastCursorX, [0, width], timeRange);
			let nearestRangeBorder = rangeBorders.reduce((prev, border) => {
				if (Math.abs(cursorTime - border) < Math.abs(cursorTime - prev)) return border;
				else return prev;
			}, Infinity);
			let nearestRangeBorderX = scaleValue(nearestRangeBorder, timeRange, [0, width]);
			window.selection.setHoveredTime(Math.abs(this.lastCursorX - nearestRangeBorderX) < 5 ? nearestRangeBorder : cursorTime);
		}
		let markedXs = [];
		let markTime = (time, alpha) => {
			if (time >= timeRange[0] && time <= timeRange[1]) {
				context.globalAlpha = alpha;
				context.lineWidth = 1;
				context.strokeStyle = light ? "#222" : "#eee";
				let x = scaleValue(time, timeRange, [0, width]);
				if (x > 1 && x < width - 1) {
					let triangleSideLength = 6;
					let triangleHeight = .5 * Math.sqrt(3) * triangleSideLength;
					markedXs.push(x);
					context.beginPath();
					context.moveTo(x, triangleHeight);
					for (let i = x - triangleSideLength / 2; i <= x + triangleSideLength / 2; i++) {
						context.lineTo(i, -1);
						context.moveTo(x, triangleHeight);
					}
					context.lineTo(x, height - triangleHeight);
					for (let i = x - triangleSideLength / 2; i <= x + triangleSideLength / 2; i++) {
						context.lineTo(i, height + 1);
						context.moveTo(x, height - triangleHeight);
					}
					context.stroke();
				}
				context.globalAlpha = 1;
			}
		};
		let hoveredTime = window.selection.getHoveredTime();
		let selectedTime = window.selection.getSelectedTime();
		if (hoveredTime !== null) markTime(hoveredTime, .5);
		if (selectedTime !== null) markTime(selectedTime, 1);
		let helpText = "Scroll timeline to zoom";
		context.font = helpFont;
		let helpTextWidth = context.measureText(helpText).width;
		let hasScrolledTimeline = window.preferences?.hasScrolledTimeline ?? false;
		if (hasScrolledTimeline) {
			this.scrollTime = null;
			this.zoomInAccumulator = 0;
		}
		let helpTextOpacity = .5;
		if (hasScrolledTimeline) helpTextOpacity = 0;
		else if (this.scrollTime !== null) {
			let elapsed = Date.now() - this.scrollTime;
			if (elapsed < 600) helpTextOpacity = .5;
			else if (elapsed < 1e3) helpTextOpacity = .5 * (1 - (elapsed - 600) / 400);
			else helpTextOpacity = 0;
		}
		context.lineWidth = .5;
		context.strokeStyle = light ? "#222" : "#eee";
		context.fillStyle = light ? "#222" : "#eee";
		context.textAlign = "center";
		context.textBaseline = "middle";
		let isStartAt0 = window.preferences?.timestamps !== "original";
		let stepPos = Math.ceil(cleanFloat(displayTimeRange[0] / stepSize)) * stepSize;
		let iterCount = 0;
		while (iterCount++ < 100) {
			let x = scaleValue(stepPos, displayTimeRange, [0, width]);
			if (x > width + 1) break;
			let text = cleanFloat(stepPos).toString() + "s";
			if (isStartAt0) text = "+" + text;
			context.font = labelFont;
			let textWidth = context.measureText(text).width;
			let textX = clampValue(x, textWidth / 2 + 3, width - textWidth / 2 - 3);
			let textXRange = [textX - textWidth / 2, textX + textWidth / 2];
			let markDistance = markedXs.reduce((min, x) => {
				let dist = 0;
				if (x < textXRange[0]) dist = textXRange[0] - x;
				if (x > textXRange[1]) dist = x - textXRange[1];
				return dist < min ? dist : min;
			}, Infinity);
			let helpLeft = width / 2 - helpTextWidth / 2;
			let helpRight = width / 2 + helpTextWidth / 2;
			let helpDistance = Infinity;
			if (helpRight < textXRange[0]) helpDistance = textXRange[0] - helpRight;
			else if (helpLeft > textXRange[1]) helpDistance = helpLeft - textXRange[1];
			else helpDistance = 0;
			let adjustedHelpDistance = helpDistance;
			if (helpTextOpacity === 0) adjustedHelpDistance = Infinity;
			else {
				let opacityRatio = helpTextOpacity / .5;
				adjustedHelpDistance = helpDistance / opacityRatio;
			}
			context.globalAlpha = clampValue(scaleValue(Math.min(markDistance, adjustedHelpDistance), [0, 20], [.2, .5]), 0, 1);
			context.fillText(text, textX, height / 2);
			context.beginPath();
			context.moveTo(x, 0);
			context.lineTo(x, 8);
			context.moveTo(x, height - 8);
			context.lineTo(x, height);
			context.stroke();
			stepPos += stepSize;
		}
		if (helpTextOpacity > 0) {
			context.font = helpFont;
			context.fillStyle = light ? "#222" : "#eee";
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.globalAlpha = helpTextOpacity;
			context.fillText(helpText, width / 2, height / 2);
		}
		context.globalAlpha = 1;
	}
};
//#endregion
//#region src/hub/autoCheckStore.ts
let latest = null;
function setLatestAutoCheck(check) {
	latest = check;
}
function getLatestAutoCheck() {
	return latest;
}
function autoCheckMarkdown(check) {
	const r = check.result;
	const n = r.shots.length;
	const pct = (x) => isFinite(x) ? Math.round(x * 100) + "%" : "—";
	const lines = [];
	lines.push("## Auto Check: shots re-flown with Magnus and match error");
	lines.push("");
	lines.push("| | POLLEN in |");
	lines.push("|---|---:|");
	lines.push("| Robot-code sim (no error) | " + r.robotSimIn + " / " + n + " |");
	lines.push("| Re-flown, no spin | " + r.noSpinIn + " / " + n + " |");
	lines.push("| Re-flown with Magnus (" + check.spinLabel + ") | " + r.spinIn + " / " + n + " |");
	lines.push("| With match error (" + check.samples + " tries per shot) | " + r.expectedIn.toFixed(1) + " expected, 90% range " + r.range90[0] + "–" + r.range90[1] + " |");
	if (r.tunedExpectedIn > r.expectedIn + .05) lines.push("| With tuned exit speeds (Tune column) | " + r.tunedExpectedIn.toFixed(1) + " expected, 90% range " + r.tunedRange90[0] + "–" + r.tunedRange90[1] + " |");
	lines.push("");
	lines.push("Error sources: " + (check.errorSources.length > 0 ? check.errorSources.join(", ") : "none") + ".");
	lines.push("");
	lines.push("| # | Time | CELL | Exit speed | Angle | Robot speed | Robot sim | No spin | Magnus | Spin moves it (up the mouth) | Crosses the mouth | Chance in | Tune |");
	lines.push("|---:|---:|---|---:|---:|---:|---|---|---|---:|---|---:|---|");
	r.shots.forEach((s, i) => {
		const cell = s.shot.cell === null ? "—" : s.shot.cell.alliance + " " + s.shot.cell.hiveCell;
		const robotSpeed = Math.hypot(s.shot.robotVelocity[0], s.shot.robotVelocity[1]);
		lines.push("| " + (i + 1) + " | " + s.shot.time.toFixed(2) + " s | " + cell + " | " + s.exitSpeed.toFixed(2) + " m/s | " + s.elevationDeg.toFixed(1) + "° | " + robotSpeed.toFixed(2) + " m/s | " + s.shot.robotSimResult + " | " + (s.noSpinHit ? "in" : "miss") + " | " + (s.spinHit ? "in" : "miss") + " | " + (isFinite(s.magnusShift) ? (s.magnusShift * 100).toFixed(1) + " cm" : "—") + " | " + describeMouthOffset(s.mouthOffset, s.mouthHalfHeight) + " | " + pct(s.pIn) + " | " + describeTune(s.exitSpeed, s.tunedExitSpeed, s.pIn, s.tunedPIn) + " |");
	});
	lines.push("");
	return lines.join("\n");
}
//#endregion
//#region src/hub/autoShotExtract.ts
const LAUNCH_COUNT = "RealOutputs/Sim/Launch/count";
const POLLEN = "RealOutputs/Field/Pollen";
const TICK = .02;
const FIT_FRAMES = 6;
const G = 9.80665;
function isRobotSimLog() {
	return window.log.getType(LAUNCH_COUNT) === LoggableType_default.Number && window.log.getFieldKeys().includes(POLLEN);
}
function num$2(key, t) {
	const set = window.log.getNumber(key, t, t);
	return set !== void 0 && set.values.length > 0 && set.timestamps[0] <= t + 1e-9 ? set.values[0] : null;
}
function pollenAt(t) {
	const n = num$2("RealOutputs/Field/Pollen/length", t) ?? 0;
	const out = [];
	for (let i = 0; i < n; i++) {
		const x = num$2("RealOutputs/Field/Pollen/" + i + "/x", t);
		const y = num$2("RealOutputs/Field/Pollen/" + i + "/y", t);
		const z = num$2("RealOutputs/Field/Pollen/" + i + "/z", t);
		if (x !== null && y !== null && z !== null) out.push([
			y,
			-x,
			z
		]);
	}
	return out;
}
function robotAt$1(t) {
	const x = num$2("RealOutputs/Field/Robot/translation/x", t);
	const y = num$2("RealOutputs/Field/Robot/translation/y", t);
	return x === null || y === null ? null : [y, -x];
}
function dist(a, b) {
	return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
function transitions() {
	const out = [];
	for (const key of window.log.getFieldKeys()) {
		if (!/^RealOutputs\/Sim\/Pollen\/transitions\/\d+$/.test(key)) continue;
		const set = window.log.getString(key, -Infinity, Infinity);
		set?.values.forEach((value, i) => {
			const m = /^(\S+)\s+(\S+)->(\S+)\s*(.*)$/.exec(value);
			if (m) out.push({
				t: set.timestamps[i],
				id: m[1],
				from: m[2],
				to: m[3],
				detail: m[4]
			});
		});
	}
	return out.sort((a, b) => a.t - b.t);
}
function upCellAt(alliance, t) {
	const set = window.log.getString("RealOutputs/Sim/Hive/" + alliance + "UpCell", t, t);
	const name = set !== void 0 && set.values.length > 0 ? set.values[0] : null;
	if (name !== null) return name.endsWith("audience") ? "audience" : "rear";
	const angle = num$2("RealOutputs/Sim/Hive/" + alliance + "AngleRadians", t);
	return angle !== null && angle > 0 ? "rear" : "audience";
}
function cellFromName(name) {
	const m = /^(red|blue)-(audience|far)/.exec(name);
	return m ? {
		alliance: m[1],
		hiveCell: m[2] === "audience" ? "audience" : "rear"
	} : null;
}
function fitLaunch(track) {
	const t0 = track[0].t;
	const position = [
		0,
		0,
		0
	];
	const velocity = [
		0,
		0,
		0
	];
	for (let axis = 0; axis < 3; axis++) {
		let sx = 0, sy = 0, sxx = 0, sxy = 0;
		for (const s of track) {
			const dt = s.t - t0;
			const y = s.p[axis] + (axis === 2 ? .5 * G * dt * dt : 0);
			sx += dt;
			sy += y;
			sxx += dt * dt;
			sxy += dt * y;
		}
		const n = track.length;
		const b = (n * sxy - sx * sy) / Math.max(1e-12, n * sxx - sx * sx);
		position[axis] = (sy - b * sx) / n;
		velocity[axis] = b;
	}
	return {
		position,
		velocity
	};
}
function extractAutoShots() {
	if (!isRobotSimLog()) return [];
	const counts = window.log.getNumber(LAUNCH_COUNT, -Infinity, Infinity);
	if (counts === void 0) return [];
	const launchTimes = [];
	for (let i = 1; i < counts.values.length; i++) for (let k = counts.values[i - 1]; k < counts.values[i]; k++) launchTimes.push(counts.timestamps[i]);
	const all = transitions();
	const shots = [];
	const usedIds = /* @__PURE__ */ new Set();
	launchTimes.forEach((t) => {
		const robot = robotAt$1(t);
		if (robot === null) return;
		const before = pollenAt(t - TICK);
		const candidates = pollenAt(t).filter((p) => p[2] > .15 && before.every((q) => dist(p, q) > .02) && Math.hypot(p[0] - robot[0], p[1] - robot[1]) < .45);
		if (candidates.length === 0) return;
		const track = [{
			t,
			p: candidates.reduce((a, b) => a[2] <= b[2] ? a : b)
		}];
		for (let k = 1; k < FIT_FRAMES; k++) {
			const tk = t + k * TICK;
			const last = track[track.length - 1].p;
			const prev = track.length > 1 ? track[track.length - 2].p : last;
			const guess = [
				2 * last[0] - prev[0],
				2 * last[1] - prev[1],
				2 * last[2] - prev[2] - G * TICK * TICK
			];
			const now = pollenAt(tk);
			if (now.length === 0) break;
			const next = now.reduce((a, b) => dist(a, guess) <= dist(b, guess) ? a : b);
			if (dist(next, guess) > (track.length === 1 ? .3 : .08)) break;
			track.push({
				t: tk,
				p: next
			});
		}
		if (track.length < 3) return;
		const { position, velocity } = fitLaunch(track);
		const ra = robotAt$1(t - 2 * TICK);
		const rb = robotAt$1(t + 2 * TICK);
		const robotVelocity = ra !== null && rb !== null ? [(rb[0] - ra[0]) / (4 * TICK), (rb[1] - ra[1]) / (4 * TICK)] : [0, 0];
		const ballId = all.find((tr) => Math.abs(tr.t - t) < TICK / 2 && tr.to === "IN_FLIGHT" && tr.detail.startsWith("launch") && !usedIds.has(tr.id))?.id ?? null;
		if (ballId !== null) usedIds.add(ballId);
		const outcome = ballId === null ? void 0 : all.find((tr) => tr.id === ballId && tr.t > t && tr.from === "IN_FLIGHT");
		const robotSimResult = outcome === void 0 ? "unknown" : outcome.to === "SCORED" ? "in" : "miss";
		const alliance = position[0] < 0 ? "red" : "blue";
		const cell = (outcome && outcome.to === "SCORED" ? cellFromName(outcome.detail) : null) ?? {
			alliance,
			hiveCell: upCellAt(alliance, t)
		};
		shots.push({
			time: t,
			ballId,
			position,
			velocity,
			robotVelocity,
			cell,
			robotSimResult
		});
	});
	return shots;
}
//#endregion
//#region src/hub/missMask.ts
const POLLEN_BY_ID_KEY = "RealOutputs/Field/PollenById";
const POLLEN_LIST_KEY = "RealOutputs/Field/Pollen";
const MASKED_POLLEN_KEY = "/SolversSim/Anim/Pollen";
const FLOWER_POLLEN_KEY = "/SolversSim/Anim/FlowerPollen";
const PARKED = [
	1e4,
	1e4,
	-1e3
];
function canHideMissedBalls() {
	const raw = window.log.getRaw(POLLEN_BY_ID_KEY, -Infinity, Infinity);
	return raw !== void 0 && raw.timestamps.length > 0;
}
function heldTimes() {
	const out = /* @__PURE__ */ new Map();
	for (const key of window.log.getFieldKeys()) {
		if (!/^RealOutputs\/Sim\/Pollen\/transitions\/\d+$/.test(key)) continue;
		const set = window.log.getString(key, -Infinity, Infinity);
		set?.values.forEach((value, i) => {
			const m = /^(\S+)\s+\S+->HELD\b/.exec(value);
			if (m) out.set(m[1], [...out.get(m[1]) ?? [], set.timestamps[i]]);
		});
	}
	return out;
}
function applyMissMask(missed) {
	const log = window.log;
	const raw = log.getRaw(POLLEN_BY_ID_KEY, -Infinity, Infinity);
	if (raw === void 0 || raw.timestamps.length === 0) return false;
	const taken = heldTimes();
	const hidden = /* @__PURE__ */ new Map();
	for (const shot of missed) {
		if (shot.ballId === null) continue;
		const id = Number(shot.ballId);
		if (!Number.isFinite(id)) continue;
		const end = (taken.get(shot.ballId) ?? []).find((t) => t > shot.time + 1e-6) ?? Infinity;
		hidden.set(id, [...hidden.get(id) ?? [], [shot.time - .021, end]]);
	}
	log.deleteFieldsWithPrefix(MASKED_POLLEN_KEY);
	raw.timestamps.forEach((t, i) => {
		const bytes = raw.values[i];
		const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
		const list = [];
		for (let id = 0; (id + 1) * 24 <= bytes.byteLength; id++) {
			const spans = hidden.get(id);
			if (spans !== void 0 && spans.some(([from, to]) => t >= from && t < to)) list.push(PARKED);
			else list.push([
				view.getFloat64(id * 24, true),
				view.getFloat64(id * 24 + 8, true),
				view.getFloat64(id * 24 + 16, true)
			]);
		}
		log.putTranslation3dArray(MASKED_POLLEN_KEY, t, list);
	});
	usePollenSource(MASKED_POLLEN_KEY);
	return true;
}
function usePollenSource(key) {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		if (tab.type !== TabType_default.Field3d) continue;
		const controller = tab.controller;
		if (controller === null || !Array.isArray(controller.sources)) continue;
		for (const source of controller.sources) if ((source.logKey === "RealOutputs/Field/Pollen" || source.logKey === "/SolversSim/Anim/Pollen" || source.logKey === "/SolversSim/Anim/FlowerPollen") && source.logKey !== key) {
			source.logKey = key;
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
function defaultPollenKey() {
	return window.log.getFieldKeys().includes("/SolversSim/Anim/FlowerPollen") ? FLOWER_POLLEN_KEY : POLLEN_LIST_KEY;
}
//#endregion
//#region src/hub/controllers/SimForm.ts
function getPath(obj, path) {
	return path.split(".").reduce((o, k) => o === void 0 ? void 0 : o[k], obj);
}
function setPath(obj, path, value) {
	const keys = path.split(".");
	const last = keys.pop();
	keys.reduce((o, k) => o[k], obj)[last] = value;
}
var SimForm = class {
	getConfig;
	onChange;
	container;
	actions;
	buttons = [];
	inputs = [];
	constructor(container, sections, getConfig, onChange) {
		this.getConfig = getConfig;
		this.onChange = onChange;
		this.container = container;
		this.container.replaceChildren();
		this.actions = document.createElement("div");
		this.actions.classList.add("shotlab-actions");
		this.container.appendChild(this.actions);
		sections.forEach((section) => this.addSection(section));
	}
	addAction(label, title, primary, onClick) {
		const button = document.createElement("button");
		button.innerText = label;
		button.title = title;
		if (primary) button.classList.add("primary");
		button.addEventListener("click", onClick);
		this.actions.appendChild(button);
		this.buttons.push(button);
		return button;
	}
	addNote(element) {
		element.classList.add("shotlab-note");
		this.actions.after(element);
	}
	addSectionAction(sectionTitle, label, title, onClick) {
		const details = Array.from(this.container.querySelectorAll("details")).find((d) => d.querySelector("summary")?.innerText === sectionTitle);
		if (details === void 0) throw new Error("No section " + sectionTitle);
		let row = details.querySelector("div.shotlab-section-actions");
		if (row === null) {
			row = document.createElement("div");
			row.classList.add("shotlab-actions", "shotlab-section-actions");
			details.appendChild(row);
		}
		const button = document.createElement("button");
		button.innerText = label;
		button.title = title;
		button.addEventListener("click", onClick);
		row.appendChild(button);
		this.buttons.push(button);
		return button;
	}
	setDisabled(disabled) {
		this.buttons.forEach((b) => b.disabled = disabled);
	}
	addSection(section) {
		const details = document.createElement("details");
		details.open = !section.collapsed;
		const summary = document.createElement("summary");
		summary.innerText = section.title;
		details.appendChild(summary);
		for (const spec of section.fields) {
			const row = document.createElement("label");
			row.classList.add("shotlab-row", spec.kind);
			if (spec.hint) row.title = spec.hint;
			const text = document.createElement("span");
			text.innerText = spec.label;
			let element;
			if (spec.kind === "select") {
				element = document.createElement("select");
				for (const option of spec.options) {
					const el = document.createElement("option");
					el.value = option.value;
					el.innerText = option.label;
					element.appendChild(el);
				}
				row.append(text, element);
			} else if (spec.kind === "checkbox") {
				element = document.createElement("input");
				element.type = "checkbox";
				row.append(element, text);
			} else {
				element = document.createElement("input");
				element.type = "number";
				element.step = spec.step.toString();
				if (spec.min !== void 0) element.min = spec.min.toString();
				if (spec.max !== void 0) element.max = spec.max.toString();
				const unit = document.createElement("span");
				unit.classList.add("unit");
				unit.innerText = spec.unit;
				row.append(text, element, unit);
			}
			element.addEventListener("change", () => this.readInput(spec, element));
			details.appendChild(row);
			this.inputs.push({
				spec,
				element
			});
		}
		this.container.appendChild(details);
	}
	readInput(spec, element) {
		const config = this.getConfig();
		if (spec.kind === "checkbox") setPath(config, spec.path, element.checked);
		else if (spec.kind === "select") setPath(config, spec.path, element.value);
		else {
			let value = Number(element.value);
			if (!isFinite(value) || element.value.trim() === "") {
				element.value = getPath(config, spec.path).toString();
				return;
			}
			if (spec.min !== void 0) value = Math.max(spec.min, value);
			if (spec.max !== void 0) value = Math.min(spec.max, value);
			setPath(config, spec.path, value);
			element.value = value.toString();
		}
		this.onChange(spec);
	}
	sync() {
		const config = this.getConfig();
		for (const { spec, element } of this.inputs) {
			const value = getPath(config, spec.path);
			if (spec.kind === "checkbox") element.checked = Boolean(value);
			else if (spec.kind === "number") element.value = Number(Number(value).toFixed(4)).toString();
			else element.value = String(value);
		}
	}
};
let sharedShotLabConfig = null;
function publishShotLabConfig(config) {
	sharedShotLabConfig = config;
}
function getSharedShotLabConfig() {
	return sharedShotLabConfig === null ? defaultShotLabConfig() : mergeShotLabConfig(JSON.parse(JSON.stringify(sharedShotLabConfig)));
}
//#endregion
//#region src/hub/controllers/AutoCheckController.ts
const LOG_PREFIX = "/SolversSim/AutoCheck";
const MATCH_MISSES_KEY$1 = "/SolversSim/AutoCheck/Match/Misses";
const MATCH_TRAIL_KEYS$1 = [
	0,
	1,
	2,
	3
].map((i) => "/SolversSim/AutoCheck/Match/Trail" + i);
const MATCH_STEP = .02;
const TRAIL_SECONDS = 1.2;
const AUTO_CHECK_FIELDS = [
	"RealOutputs/Sim/Launch",
	"RealOutputs/Sim/Pollen/transitions",
	"RealOutputs/Sim/Hive",
	"RealOutputs/Field/Pollen",
	"RealOutputs/Field/Robot"
];
function stillLoading() {
	for (const field of window.getLoadingFields()) if (AUTO_CHECK_FIELDS.some((prefix) => field === prefix || field.startsWith(prefix + "/"))) return true;
	return false;
}
function simHasShotError() {
	const key = "RealOutputs/Sim/Launch/shotError";
	if (!window.log.getFieldKeys().includes(key)) return false;
	const set = window.log.getBoolean(key, -Infinity, Infinity);
	return set !== void 0 && set.values.length > 0 && set.values[set.values.length - 1];
}
var AutoCheckController = class {
	UUID = createUUID();
	SAMPLES;
	SPIN;
	RERUN;
	REROLL;
	lastRun = null;
	state = {
		samples: 200,
		spin: "backspin"
	};
	command = {
		status: {
			text: "Open a robot-code sim log (simAuto) to check its shots.",
			kind: "info"
		},
		result: null,
		errorSources: [],
		spinLabel: ""
	};
	checkedKey = null;
	running = false;
	pending = null;
	retries = 0;
	retryKey = null;
	constructor(root) {
		this.SAMPLES = root.getElementsByClassName("autocheck-samples")[0];
		this.SPIN = root.getElementsByClassName("autocheck-spin")[0];
		this.RERUN = root.getElementsByClassName("autocheck-rerun")[0];
		this.SAMPLES.addEventListener("change", () => {
			this.state.samples = Number(this.SAMPLES.value);
			this.run(true);
		});
		this.SPIN.addEventListener("change", () => {
			this.state.spin = this.SPIN.value;
			this.run(true);
		});
		this.RERUN.addEventListener("click", () => this.run(true));
		this.REROLL = root.getElementsByClassName("autocheck-reroll")[0];
		this.REROLL.addEventListener("click", () => this.newRandomMatch());
		this.syncInputs();
		this.schedule();
	}
	syncInputs() {
		this.SAMPLES.value = this.state.samples.toString();
		this.SPIN.value = this.state.spin;
	}
	logKey() {
		const counts = window.log.getNumber("RealOutputs/Sim/Launch/count", -Infinity, Infinity);
		const range = window.log.getTimestampRange();
		return document.title + "|" + (counts?.values.length ?? 0) + "|" + range[0].toFixed(3) + "|" + range[1].toFixed(3);
	}
	schedule(delayMs = 600) {
		if (this.pending !== null) window.clearTimeout(this.pending);
		this.pending = window.setTimeout(() => {
			this.pending = null;
			this.run(false);
		}, delayMs);
	}
	expectedLaunches() {
		const counts = window.log.getNumber("RealOutputs/Sim/Launch/count", -Infinity, Infinity);
		return counts === void 0 || counts.values.length === 0 ? 0 : counts.values[counts.values.length - 1];
	}
	setStatus(text, kind) {
		this.command = {
			...this.command,
			status: {
				text,
				kind
			}
		};
	}
	run(force) {
		if (this.running) return;
		if (!isRobotSimLog()) {
			if (this.checkedKey !== null) {
				this.checkedKey = null;
				this.command = {
					...this.command,
					result: null
				};
				setLatestAutoCheck(null);
			}
			this.setStatus("Open a robot-code sim log (simAuto) to check its shots.", "info");
			return;
		}
		const key = this.logKey();
		if (!force && key === this.checkedKey) return;
		if (stillLoading()) {
			this.setStatus("Loading the shots from the log…", "busy");
			this.schedule();
			return;
		}
		const shots = extractAutoShots();
		if (this.retryKey !== key) {
			this.retryKey = key;
			this.retries = 0;
		}
		const expected = this.expectedLaunches();
		if (shots.length < expected && this.retries < 20) {
			this.retries++;
			this.setStatus("Loading the shots from the log… (" + shots.length + " of " + expected + ")", "busy");
			this.schedule(1e3);
			return;
		}
		if (shots.length === 0) {
			this.setStatus("No launches found in this log.", "info");
			return;
		}
		const config = getSharedShotLabConfig();
		const errorSources = config.error.preset === "zero" ? [] : ERROR_SOURCES.filter((s) => config.error.enabled[s.key]).map((s) => s.label);
		const options = {
			samples: this.state.samples,
			spinMode: this.state.spin,
			spinRpm: "rolling"
		};
		const spinLabel = this.state.spin === "none" ? "no spin" : this.state.spin + " from the hood (rolling)";
		this.running = true;
		this.RERUN.disabled = true;
		this.setStatus("Re-flying " + shots.length + " shots × " + this.state.samples + " with Magnus and " + errorSources.length + " error sources…", "busy");
		WorkerManager.request("../bundles/shotLabWorker.js", {
			kind: "autoCheck",
			config,
			shots,
			options
		}).then((result) => {
			this.checkedKey = key;
			this.command = {
				status: {
					text: "Checked " + shots.length + " shots in " + (result.durationMs / 1e3).toFixed(1) + " s. Error settings come from the Shot Lab tab; results are also in the sidebar under /SolversSim/AutoCheck and in the Telemetry report.",
					kind: "ok"
				},
				result,
				errorSources,
				spinLabel
			};
			setLatestAutoCheck({
				logKey: key,
				result,
				errorSources,
				spinLabel,
				samples: this.state.samples
			});
			this.writeToLog(result);
			this.lastRun = {
				shots,
				options
			};
			this.newRandomMatch();
		}).catch(() => this.setStatus("The check failed. Try Re-run.", "warn")).finally(() => {
			this.running = false;
			this.RERUN.disabled = false;
		});
	}
	writeToLog(result) {
		const log = window.log;
		log.deleteFieldsWithPrefix(LOG_PREFIX);
		result.shots.forEach((s) => {
			log.putNumber("/SolversSim/AutoCheck/ShotChanceIn", s.shot.time, isFinite(s.pIn) ? s.pIn : 0);
			log.putBoolean("/SolversSim/AutoCheck/ShotInWithMagnus", s.shot.time, s.spinHit);
			log.putNumber("/SolversSim/AutoCheck/ShotMagnusShiftMeters", s.shot.time, isFinite(s.magnusShift) ? s.magnusShift : 0);
			if (isFinite(s.mouthOffset)) log.putNumber("/SolversSim/AutoCheck/ShotMouthOffsetMeters", s.shot.time, s.mouthOffset);
			if (isFinite(s.tunedExitSpeed)) {
				log.putNumber("/SolversSim/AutoCheck/ShotTunedExitSpeed", s.shot.time, s.tunedExitSpeed);
				log.putNumber("/SolversSim/AutoCheck/ShotTunedChanceIn", s.shot.time, s.tunedPIn);
			}
		});
		const t = result.shots.length > 0 ? result.shots[0].shot.time : log.getTimestampRange()[0];
		log.putNumber("/SolversSim/AutoCheck/ExpectedIn", t, result.expectedIn);
		log.putNumber("/SolversSim/AutoCheck/TunedExpectedIn", t, result.tunedExpectedIn);
		log.putNumber("/SolversSim/AutoCheck/Range90Low", t, result.range90[0]);
		log.putNumber("/SolversSim/AutoCheck/Range90High", t, result.range90[1]);
		log.putNumber("/SolversSim/AutoCheck/RobotSimIn", t, result.robotSimIn);
		log.putNumber("/SolversSim/AutoCheck/InWithMagnus", t, result.spinIn);
		log.putTranslation3dArray("/SolversSim/AutoCheck/LaunchPoints", t, result.shots.map((s) => simToLogTranslation([...s.shot.position])));
		window.sidebar.refresh();
	}
	newRandomMatch() {
		if (this.lastRun === null || !isRobotSimLog()) return;
		if (simHasShotError()) {
			window.log.deleteFieldsWithPrefix("/SolversSim/AutoCheck/Match");
			usePollenSource(defaultPollenKey());
			const shots = this.lastRun.shots;
			this.command = {
				...this.command,
				match: {
					inCount: shots.filter((s) => s.robotSimResult === "in").length,
					total: shots.length,
					missed: shots.flatMap((s, i) => s.robotSimResult === "miss" ? [i + 1] : [])
				}
			};
			return;
		}
		const match = simulateRandomMatch(this.lastRun.shots, getSharedShotLabConfig(), this.lastRun.options);
		this.writeMatch(match);
		this.command = {
			...this.command,
			match: {
				inCount: match.inCount,
				total: match.shots.length,
				missed: match.shots.filter((s) => !s.hit).map((s) => s.index + 1)
			}
		};
	}
	writeMatch(match) {
		const log = window.log;
		log.deleteFieldsWithPrefix("/SolversSim/AutoCheck/Match");
		let inSoFar = 0;
		match.shots.forEach((s) => {
			if (s.hit) inSoFar++;
			log.putString("/SolversSim/AutoCheck/Match/Result", s.time, s.hit ? "IN" : "MISS");
			log.putNumber("/SolversSim/AutoCheck/Match/InSoFar", s.time, inSoFar);
		});
		const misses = canHideMissedBalls() ? match.shots.filter((s) => s.path.length > 0) : [];
		if (misses.length > 0) {
			const end = Math.max(log.getTimestampRange()[1], ...misses.map((s) => s.path[s.path.length - 1].time));
			const trailEnds = misses.map((s) => s.time + Math.min(TRAIL_SECONDS, firstLanding(s.path) - s.time));
			const trailWasEmpty = MATCH_TRAIL_KEYS$1.map(() => false);
			for (let t = misses[0].time; t <= end + 1e-9; t += MATCH_STEP) {
				const positions = misses.filter((s) => s.time <= t).map((s) => simToLogTranslation(positionAt(s.path, t)));
				log.putTranslation3dArray(MATCH_MISSES_KEY$1, t, positions);
				MATCH_TRAIL_KEYS$1.forEach((key, slot) => {
					let trail = [];
					misses.forEach((s, i) => {
						if (i % MATCH_TRAIL_KEYS$1.length !== slot || t < s.time || t > trailEnds[i]) return;
						trail = s.path.filter((p) => p.time <= t).map((p) => simToLogTranslation([...p.position])).concat([simToLogTranslation(positionAt(s.path, t))]);
					});
					if (trail.length === 0 && trailWasEmpty[slot]) return;
					trailWasEmpty[slot] = trail.length === 0;
					log.putTranslation3dArray(key, t, trail);
				});
			}
		}
		const shots = this.lastRun?.shots ?? [];
		applyMissMask(match.shots.filter((s) => !s.hit).map((s) => ({
			time: s.time,
			ballId: shots[s.index]?.ballId ?? null
		})));
		window.sidebar.refresh();
	}
	saveState() {
		return this.state;
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		const s = state;
		if (typeof s.samples === "number" && s.samples >= 10) this.state.samples = s.samples;
		if (s.spin === "backspin" || s.spin === "topspin" || s.spin === "none") this.state.spin = s.spin;
		this.syncInputs();
	}
	refresh() {
		this.schedule();
	}
	newAssets() {}
	getActiveFields() {
		return AUTO_CHECK_FIELDS;
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		return this.command;
	}
};
function firstLanding(path) {
	for (let i = 1; i < path.length; i++) if (path[i].position[2] < .06 && path[i].position[2] <= path[i - 1].position[2]) return path[i].time;
	return path[path.length - 1].time;
}
function positionAt(path, t) {
	if (t <= path[0].time) return [...path[0].position];
	const last = path[path.length - 1];
	if (t >= last.time) return [...last.position];
	let i = 1;
	while (i < path.length && path[i].time < t) i++;
	const a = path[i - 1];
	const b = path[i];
	const f = (t - a.time) / Math.max(1e-9, b.time - a.time);
	return [
		0,
		1,
		2
	].map((k) => a.position[k] + (b.position[k] - a.position[k]) * f);
}
//#endregion
//#region src/hub/multisimStats.ts
const AUTO_SECONDS$2 = 30;
const SAMPLE_DT = .05;
const IDLE_SPEED = .05;
const K$1 = {
	leg: "RealOutputs/Auto/leg",
	launches: "RealOutputs/Sim/Launch/count",
	transitions: "RealOutputs/Sim/Pollen/transitions/",
	robotX: "RealOutputs/Field/Robot/translation/x",
	robotY: "RealOutputs/Field/Robot/translation/y",
	redTips: "RealOutputs/Sim/Hive/redTips",
	blueTips: "RealOutputs/Sim/Hive/blueTips"
};
function num$1(key, t) {
	const set = window.log.getNumber(key, t, t);
	return set !== void 0 && set.values.length > 0 && set.timestamps[0] <= t + 1e-9 ? set.values[0] : null;
}
function str(key, t) {
	const set = window.log.getString(key, t, t);
	return set !== void 0 && set.values.length > 0 && set.timestamps[0] <= t + 1e-9 ? set.values[0] : null;
}
function position(prefix, t) {
	const x = num$1(applyKeyPrefix(prefix, K$1.robotX), t);
	const y = num$1(applyKeyPrefix(prefix, K$1.robotY), t);
	return x === null || y === null ? null : [x, y];
}
function runStart$1(prefix) {
	const leg = applyKeyPrefix(prefix, K$1.leg);
	if (window.log.getType(leg) === LoggableType_default.String) {
		const legs = window.log.getString(leg, -Infinity, Infinity);
		const index = legs?.values.findIndex((value) => value === "START") ?? -1;
		if (legs !== void 0 && index >= 0) return legs.timestamps[index];
	}
	const xs = window.log.getNumber(applyKeyPrefix(prefix, K$1.robotX), -Infinity, Infinity);
	return xs !== void 0 && xs.timestamps.length > 0 ? xs.timestamps[0] : 0;
}
const cache = /* @__PURE__ */ new Map();
function getMultisimSummary(prefix) {
	const keys = window.log.getFieldKeys();
	const cached = cache.get(prefix);
	if (cached !== void 0 && cached.keyCount === keys.length) return cached.summary;
	const summary = computeSummary(prefix, keys);
	cache.set(prefix, {
		keyCount: keys.length,
		summary
	});
	return summary;
}
function computeSummary(prefix, keys) {
	const P = (key) => applyKeyPrefix(prefix, key);
	const isSim = window.log.getType(P(K$1.launches)) === LoggableType_default.Number && keys.includes(P(K$1.robotX));
	const start = runStart$1(prefix);
	const empty = {
		isSim,
		start,
		shots: 0,
		scored: 0,
		missed: 0,
		hiveTips: 0,
		firstShot: null,
		lastShot: null,
		lastLegChange: null,
		idle: 0,
		pathLength: 0,
		topSpeed: 0,
		avgSpeed: 0,
		launchTimes: [],
		scoreTimes: []
	};
	if (!isSim) return empty;
	const launchTimes = [];
	const counts = window.log.getNumber(P(K$1.launches), -Infinity, Infinity);
	if (counts !== void 0) for (let i = 1; i < counts.values.length; i++) for (let k = counts.values[i - 1]; k < counts.values[i]; k++) launchTimes.push(counts.timestamps[i]);
	const transitionPrefix = P(K$1.transitions);
	const scoreTimes = [];
	let missed = 0;
	for (const key of keys) {
		if (!key.startsWith(transitionPrefix) || !/^\d+$/.test(key.slice(transitionPrefix.length))) continue;
		const set = window.log.getString(key, -Infinity, Infinity);
		set?.values.forEach((value, i) => {
			const m = /^\S+\s+IN_FLIGHT->(\S+)/.exec(value);
			if (m === null) return;
			if (m[1] === "SCORED") scoreTimes.push(set.timestamps[i]);
			else missed++;
		});
	}
	scoreTimes.sort((a, b) => a - b);
	const lastValue = (key) => {
		const set = window.log.getNumber(P(key), -Infinity, Infinity);
		return set !== void 0 && set.values.length > 0 ? set.values[set.values.length - 1] : 0;
	};
	const hiveTips = lastValue(K$1.redTips) + lastValue(K$1.blueTips);
	let lastLegChange = null;
	const legs = window.log.getString(P(K$1.leg), -Infinity, Infinity);
	legs?.timestamps.forEach((t, i) => {
		if (t >= start && t <= start + AUTO_SECONDS$2 + 1e-6 && (i === 0 || legs.values[i] !== legs.values[i - 1])) lastLegChange = t - start;
	});
	let pathLength = 0;
	let topSpeed = 0;
	let idle = 0;
	let movingTime = 0;
	let previous = position(prefix, start);
	for (let t = start + SAMPLE_DT; t <= start + AUTO_SECONDS$2 + 1e-9; t += SAMPLE_DT) {
		const now = position(prefix, t);
		if (previous !== null && now !== null) {
			const step = Math.hypot(now[0] - previous[0], now[1] - previous[1]);
			const speed = step / SAMPLE_DT;
			pathLength += step;
			topSpeed = Math.max(topSpeed, speed);
			if (speed < IDLE_SPEED) idle += SAMPLE_DT;
			else movingTime += SAMPLE_DT;
		}
		previous = now;
	}
	const autoLaunches = launchTimes.filter((t) => t >= start - 1e-6);
	return {
		isSim,
		start,
		shots: launchTimes.length,
		scored: scoreTimes.length,
		missed,
		hiveTips,
		firstShot: autoLaunches.length > 0 ? autoLaunches[0] - start : null,
		lastShot: autoLaunches.length > 0 ? autoLaunches[autoLaunches.length - 1] - start : null,
		lastLegChange,
		idle,
		pathLength,
		topSpeed,
		avgSpeed: movingTime > 0 ? pathLength / movingTime : 0,
		launchTimes,
		scoreTimes
	};
}
function getMultisimLive(prefix, summary, time) {
	const now = position(prefix, time);
	const before = position(prefix, time - .1);
	return {
		leg: str(applyKeyPrefix(prefix, K$1.leg), time) ?? "—",
		speed: now !== null && before !== null ? Math.hypot(now[0] - before[0], now[1] - before[1]) / .1 : null,
		shotsSoFar: summary.launchTimes.filter((t) => t <= time).length,
		scoredSoFar: summary.scoreTimes.filter((t) => t <= time).length,
		position: now
	};
}
//#endregion
//#region src/hub/liveScore.ts
const IN$5 = .0254;
const POINTS = {
	leave: 3,
	park: 5,
	tip: 20
};
const WALL_HALF = 70.674 * IN$5;
const WALL_TOUCH$1 = 1.5 * IN$5;
const ROBOT_HALF$1 = 9 * IN$5;
const AUTO_SECONDS$1 = 30;
const K = {
	robotX: "RealOutputs/Field/Robot/translation/x",
	robotY: "RealOutputs/Field/Robot/translation/y",
	robotRot: "RealOutputs/Field/Robot/rotation/value",
	redTips: "RealOutputs/Sim/Hive/redTips",
	blueTips: "RealOutputs/Sim/Hive/blueTips"
};
function stepTimes(key) {
	const set = window.log.getNumber(key, -Infinity, Infinity);
	const times = [];
	if (set === void 0) return times;
	for (let i = 1; i < set.values.length; i++) for (let k = set.values[i - 1]; k < set.values[i]; k++) times.push(set.timestamps[i]);
	return times;
}
const tipCache = /* @__PURE__ */ new Map();
function tipTimes(prefix) {
	const keyCount = window.log.getFieldKeys().length;
	const cached = tipCache.get(prefix);
	if (cached !== void 0 && cached.keyCount === keyCount) return cached.times;
	const times = [...stepTimes(applyKeyPrefix(prefix, K.redTips)), ...stepTimes(applyKeyPrefix(prefix, K.blueTips))].sort((a, b) => a - b);
	tipCache.set(prefix, {
		keyCount,
		times
	});
	return times;
}
const poseCache = /* @__PURE__ */ new Map();
function getPoseSeries(prefix, start) {
	const xs = window.log.getNumber(applyKeyPrefix(prefix, K.robotX), -Infinity, Infinity);
	const keyCount = window.log.getFieldKeys().length;
	const sampleCount = xs?.timestamps.length ?? 0;
	const cached = poseCache.get(prefix);
	if (cached !== void 0 && cached.keyCount === keyCount && cached.sampleCount === sampleCount) return cached.series;
	const series = {
		alliance: "blue",
		states: []
	};
	const ys = window.log.getNumber(applyKeyPrefix(prefix, K.robotY), -Infinity, Infinity);
	const rots = window.log.getNumber(applyKeyPrefix(prefix, K.robotRot), -Infinity, Infinity);
	if (xs !== void 0 && ys !== void 0 && xs.timestamps.length > 0 && ys.values.length > 0) {
		const first = xs.timestamps.findIndex((t) => t >= start - 1e-6);
		const startIndex = first < 0 ? 0 : first;
		series.alliance = ys.values[Math.min(startIndex, ys.values.length - 1)] < 0 ? "red" : "blue";
		const lz = BIOBUZZ.zones.find((zone) => zone.kind === "loading" && zone.alliance === series.alliance);
		let yi = 0;
		let ri = 0;
		for (let i = startIndex; i < xs.timestamps.length; i++) {
			const t = xs.timestamps[i];
			while (yi + 1 < ys.timestamps.length && ys.timestamps[yi + 1] <= t + 1e-9) yi++;
			while (rots !== void 0 && ri + 1 < rots.timestamps.length && rots.timestamps[ri + 1] <= t + 1e-9) ri++;
			const heading = rots !== void 0 && rots.values.length > 0 ? rots.values[ri] : 0;
			const x = ys.values[yi];
			const y = -xs.values[i];
			const half = ROBOT_HALF$1 * (Math.abs(Math.cos(heading)) + Math.abs(Math.sin(heading)));
			series.states.push({
				t,
				touchingWall: x - half <= -1.7570196 || x + half >= WALL_HALF - WALL_TOUCH$1 || y - half <= -1.7570196 || y + half >= WALL_HALF - WALL_TOUCH$1,
				inLoadingZone: lz !== void 0 && x + half >= lz.minX && x - half <= lz.maxX && y + half >= lz.minY && y - half <= lz.maxY
			});
		}
	}
	poseCache.set(prefix, {
		keyCount,
		sampleCount,
		series
	});
	return series;
}
function stateAt(series, time) {
	let lo = 0;
	let hi = series.states.length - 1;
	let found = -1;
	while (lo <= hi) {
		const mid = lo + hi >> 1;
		if (series.states[mid].t <= time + 1e-9) {
			found = mid;
			lo = mid + 1;
		} else hi = mid - 1;
	}
	return found < 0 ? null : series.states[found];
}
function getLiveScore(prefix, time) {
	const summary = getMultisimSummary(prefix);
	if (!summary.isSim) return null;
	if (window.log.getType(applyKeyPrefix(prefix, K.robotX)) !== LoggableType_default.Number) return null;
	const elapsed = time - summary.start;
	const series = getPoseSeries(prefix, summary.start);
	const state = stateAt(series, Math.min(time, summary.start + AUTO_SECONDS$1));
	const leave = state !== null && !state.touchingWall;
	const park = state !== null && state.inLoadingZone;
	const tips = tipTimes(prefix).filter((t) => t <= time + 1e-9 && t - summary.start <= 30.000001).length;
	const tipPoints = tips * POINTS.tip;
	const total = tipPoints + (leave ? POINTS.leave : 0) + (park ? POINTS.park : 0);
	return {
		elapsed,
		tips,
		tipPoints,
		leave,
		park,
		final: elapsed >= AUTO_SECONDS$1,
		total,
		cellBalls: summary.scoreTimes.filter((t) => t <= time + 1e-9).length,
		shots: summary.launchTimes.filter((t) => t <= time + 1e-9).length,
		alliance: series.alliance
	};
}
//#endregion
//#region src/hub/controllers/SwerveController_Config.ts
const SwerveArrangementValues = [
	{
		display: "FL/FR/BL/BR",
		key: "0,1,2,3"
	},
	{
		display: "FR/FL/BR/BL",
		key: "1,0,3,2"
	},
	{
		display: "FL/FR/BR/BL",
		key: "0,1,3,2"
	},
	{
		display: "FL/BL/BR/FR",
		key: "0,3,1,2"
	},
	{
		display: "FR/BR/BL/FL",
		key: "3,0,2,1"
	},
	{
		display: "FR/FL/BL/BR",
		key: "1,0,2,3"
	}
];
const SwerveController_Config = {
	title: "Sources",
	autoAdvance: "color",
	allowChildrenFromDrag: false,
	typeMemoryId: "swerve",
	types: [
		{
			key: "moduleVelocities",
			display: "Module Velocities",
			symbol: "zoomoutmap",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["SwerveModuleVelocity[]", "SwerveModuleState[]"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors_RedStart
			}, {
				key: "arrangement",
				display: "Arrangement",
				showInTypeName: false,
				values: SwerveArrangementValues
			}],
			initialSelectionOption: "color",
			previewType: "ModuleVelocities"
		},
		{
			key: "robotVelocities",
			display: "Robot Velocities",
			symbol: "speed",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["ChassisVelocities", "ChassisSpeeds"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors_RedStart
			}],
			initialSelectionOption: "color",
			previewType: "RobotVelocities"
		},
		{
			key: "rotation",
			display: "Rotation",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Rotation2d", "Rotation3d"],
			showDocs: true,
			options: [],
			previewType: "Rotation2d"
		},
		{
			key: "rotationLegacy",
			display: "Rotation",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Number"],
			showDocs: false,
			options: [{
				key: "units",
				display: "Rotation Units",
				showInTypeName: false,
				values: [{
					key: "radians",
					display: "Radians"
				}, {
					key: "degrees",
					display: "Degrees"
				}]
			}],
			previewType: "Rotation2d"
		}
	]
};
//#endregion
//#region src/hub/controllers/Field3dController_Config.ts
const Field3dController_Config = {
	title: "Poses",
	autoAdvance: true,
	allowChildrenFromDrag: false,
	typeMemoryId: "field3d",
	types: [
		{
			key: "robot",
			display: "Robot",
			symbol: "nearme",
			showInTypeName: false,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]"
			],
			showDocs: true,
			options: [{
				key: "model",
				display: "Model",
				showInTypeName: true,
				values: []
			}],
			initialSelectionOption: "model",
			parentKey: "robot",
			previewType: "Pose3d"
		},
		{
			key: "ghost",
			display: "Ghost",
			symbol: "nearmeoutline",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]"
			],
			showDocs: true,
			options: [{
				key: "model",
				display: "Model",
				showInTypeName: true,
				values: []
			}, {
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}],
			initialSelectionOption: "model",
			parentKey: "robot",
			previewType: "Pose3d"
		},
		{
			key: "component",
			display: "Component",
			symbol: "extension",
			showInTypeName: true,
			color: "#9370db",
			sourceTypes: [
				"Pose3d",
				"Pose3d[]",
				"Transform3d",
				"Transform3d[]"
			],
			showDocs: true,
			options: [],
			childOf: "robot",
			previewType: "Pose3d"
		},
		{
			key: "mechanism",
			display: "Mechanism",
			symbol: "settings",
			showInTypeName: true,
			color: "#888888",
			sourceTypes: ["Mechanism2d"],
			showDocs: true,
			options: [{
				key: "plane",
				display: "Plane",
				showInTypeName: false,
				values: [{
					key: "xz",
					display: "XZ Plane"
				}, {
					key: "yz",
					display: "YZ Plane"
				}]
			}],
			childOf: "robot"
		},
		{
			key: "vision",
			display: "Vision Target",
			symbol: "target",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d",
				"Translation3d",
				"Translation2d[]",
				"Translation3d[]"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [{
					key: "normal",
					display: "Normal"
				}, {
					key: "bold",
					display: "Bold"
				}]
			}],
			childOf: "robot",
			previewType: "Translation3d"
		},
		{
			key: "swerveModuleVelocities",
			display: "Swerve Module Velocities",
			symbol: "zoomoutmap",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["SwerveModuleVelocity[]", "SwerveModuleState[]"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors_RedStart
			}, {
				key: "arrangement",
				display: "Arrangement",
				showInTypeName: false,
				values: SwerveArrangementValues
			}],
			initialSelectionOption: "color",
			childOf: "robot",
			previewType: "ModuleVelocities"
		},
		{
			key: "rotationOverride",
			display: "Rotation Override",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Rotation2d", "Rotation3d"],
			showDocs: true,
			options: [],
			childOf: "robot",
			previewType: "Rotation3d"
		},
		{
			key: "rotationOverrideLegacy",
			display: "Rotation Override",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Number"],
			showDocs: false,
			options: [{
				key: "units",
				display: "Rotation Units",
				showInTypeName: false,
				values: [{
					key: "radians",
					display: "Radians"
				}, {
					key: "degrees",
					display: "Degrees"
				}]
			}],
			childOf: "robot",
			previewType: "Rotation3d"
		},
		{
			key: "gamePiece",
			display: "Game Piece",
			symbol: "chesspawn",
			showInTypeName: false,
			color: "#ffd700",
			sourceTypes: [
				"Pose3d",
				"Pose3d[]",
				"Transform3d",
				"Transform3d[]",
				"Translation3d",
				"Translation3d[]"
			],
			showDocs: true,
			options: [{
				key: "variant",
				display: "Variant",
				showInTypeName: true,
				values: []
			}],
			initialSelectionOption: "variant",
			previewType: "Pose3d"
		},
		{
			key: "trajectory",
			display: "Trajectory",
			symbol: "conversionpath",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d[]",
				"Translation3d[]",
				"SwerveSample[]",
				"DifferentialSample[]",
				"Trajectory"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [{
					key: "normal",
					display: "Normal"
				}, {
					key: "bold",
					display: "Bold"
				}]
			}],
			previewType: "Translation3d"
		},
		{
			key: "heatmap",
			display: "Heatmap",
			symbol: "map",
			showInTypeName: true,
			color: "#ff0000",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d",
				"Translation3d",
				"Translation2d[]",
				"Translation3d[]"
			],
			showDocs: true,
			options: [{
				key: "timeRange",
				display: "Time Range",
				showInTypeName: false,
				values: [
					{
						key: "enabled",
						display: "Enabled"
					},
					{
						key: "auto",
						display: "Auto"
					},
					{
						key: "teleop",
						display: "Teleop"
					},
					{
						key: "teleop-no-endgame",
						display: "Teleop (No Endgame)"
					},
					{
						key: "full",
						display: "Full Log"
					},
					{
						key: "visible",
						display: "Visible Range"
					}
				]
			}],
			initialSelectionOption: "timeRange",
			previewType: null
		},
		{
			key: "aprilTag",
			display: "AprilTag",
			symbol: "qrcode",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Pose3d",
				"Pose3d[]",
				"Transform3d",
				"Transform3d[]",
				"Trajectory"
			],
			showDocs: true,
			options: [{
				key: "variant",
				display: "Variant",
				showInTypeName: true,
				values: []
			}],
			parentKey: "aprilTag",
			initialSelectionOption: "variant",
			previewType: "Pose3d"
		},
		{
			key: "aprilTagIDs",
			display: "AprilTag IDs",
			symbol: "numbers",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["NumberArray"],
			showDocs: true,
			options: [],
			childOf: "aprilTag",
			previewType: null
		},
		{
			key: "axes",
			display: "Axes",
			symbol: "explore",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Pose3d",
				"Pose3d[]",
				"Transform3d",
				"Transform3d[]",
				"Trajectory"
			],
			showDocs: true,
			options: [],
			previewType: "Pose3d"
		},
		{
			key: "cone",
			display: "Cone",
			symbol: "navigation",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"Trajectory"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}, {
				key: "position",
				display: "Position",
				showInTypeName: true,
				values: [
					{
						key: "center",
						display: "Center"
					},
					{
						key: "back",
						display: "Back"
					},
					{
						key: "front",
						display: "Front"
					}
				]
			}],
			initialSelectionOption: "color",
			previewType: "Pose3d"
		},
		{
			key: "cameraOverride",
			display: "Camera Override",
			symbol: "photocamera",
			showInTypeName: true,
			color: "#888888",
			sourceTypes: ["Pose3d", "Transform3d"],
			showDocs: true,
			options: [],
			previewType: "Pose3d"
		}
	]
};
//#endregion
//#region src/hub/controllers/Field3dController.ts
var Field3dController = class {
	UUID = createUUID();
	FIELD_SELECT;
	FIELD_MODE_SELECT;
	THEME_SELECT;
	sourceList;
	lastCoordinateSystemAlert = "none";
	constructor(root) {
		this.sourceList = new SourceList(root.getElementsByClassName("field-3d-sources")[0], Field3dController_Config, []);
		let settings = root.getElementsByClassName("field-3d-settings")[0];
		this.FIELD_SELECT = settings.getElementsByClassName("field-select")[0];
		this.FIELD_MODE_SELECT = settings.getElementsByClassName("field-mode-select")[0];
		this.THEME_SELECT = settings.getElementsByClassName("theme-select")[0];
		if (this.FIELD_MODE_SELECT && window.preferences) {
			this.FIELD_MODE_SELECT.value = window.preferences.field3dModeAc;
			this.FIELD_MODE_SELECT.addEventListener("change", () => {
				let newMode = this.FIELD_MODE_SELECT.value;
				if (window.preferences) {
					window.preferences.field3dModeAc = newMode;
					window.sendMainMessage("update-preferences", { field3dModeAc: newMode });
				}
			});
		}
		if (this.THEME_SELECT && window.preferences) {
			this.THEME_SELECT.value = window.preferences.theme;
			this.THEME_SELECT.addEventListener("change", () => {
				let newTheme = this.THEME_SELECT.value;
				if (window.preferences) {
					window.preferences.theme = newTheme;
					window.sendMainMessage("update-preferences", { theme: newTheme });
				}
			});
		}
		this.FIELD_SELECT.addEventListener("change", () => {
			let isFTC = [...window.assets === null ? [] : window.assets.field3ds, ...BuiltIn3dFields].find((game) => game.id === this.FIELD_SELECT.value)?.isFTC;
			if (isFTC !== void 0) {
				if (window.preferences) window.preferences.prefersFTC = isFTC;
				window.sendMainMessage("update-preferences", { prefersFTC: isFTC });
			}
			this.updateFieldDependentControls();
		});
		this.updateFieldOptions();
		this.updateRobotOptions();
	}
	updateFieldOptions() {
		let value = this.FIELD_SELECT.value;
		let frcGroup = this.FIELD_SELECT.firstElementChild;
		let ftcGroup = this.FIELD_SELECT.lastElementChild;
		while (frcGroup.firstChild) frcGroup.removeChild(frcGroup.firstChild);
		while (ftcGroup.firstChild) ftcGroup.removeChild(ftcGroup.firstChild);
		let options = [];
		if (window.assets !== null) [...window.assets.field3ds, ...BuiltIn3dFields].forEach((field) => {
			let option = document.createElement("option");
			option.innerText = field.name;
			option.value = field.id;
			options.push(field.id);
			(field.isFTC ? ftcGroup : frcGroup).appendChild(option);
		});
		if (options.includes(value)) this.FIELD_SELECT.value = value;
		else this.selectDefaultField();
		this.updateFieldDependentControls();
	}
	selectDefaultField() {
		let prefersFTC = window.preferences?.prefersFTC ?? true;
		let primaryGroup = prefersFTC ? this.FIELD_SELECT.lastElementChild : this.FIELD_SELECT.firstElementChild;
		let secondaryGroup = prefersFTC ? this.FIELD_SELECT.firstElementChild : this.FIELD_SELECT.lastElementChild;
		if (primaryGroup.children.length > 0) this.FIELD_SELECT.value = newestSeasonOption$1(primaryGroup).value;
		else if (secondaryGroup.children.length > 0) this.FIELD_SELECT.value = newestSeasonOption$1(secondaryGroup).value;
		else this.FIELD_SELECT.selectedIndex = 0;
	}
	updateRobotOptions() {
		if (window.assets === null) return;
		let fieldConfig = [...window.assets.field3ds, ...BuiltIn3dFields].find((game) => game.id === this.FIELD_SELECT.value);
		let isFTC = fieldConfig !== void 0 && fieldConfig.isFTC;
		let robotList = [];
		if (window.assets !== null) robotList = window.assets.robots.filter((robot) => robot.isFTC === isFTC).map((robot) => robot.name);
		if (robotList.length === 0) robotList.push("KitBot");
		const installed = new Set(window.assets.robots.map((robot) => robot.name));
		this.sourceList.getState().forEach((item) => {
			const model = item.options.model;
			if ((item.type === "robot" || item.type === "ghost") && model !== void 0 && !installed.has(model) && !robotList.includes(model)) robotList.push(model);
		});
		let sourceListValues = robotList.map((name) => {
			return {
				key: name,
				display: name
			};
		});
		this.sourceList.setOptionValues("robot", "model", sourceListValues);
		this.sourceList.setOptionValues("ghost", "model", sourceListValues);
	}
	updateFieldDependentControls() {
		if (window.assets === null) return;
		let fieldConfig = [...window.assets.field3ds, ...BuiltIn3dFields].find((game) => game.id === this.FIELD_SELECT.value);
		let gamePieces = [];
		if (fieldConfig !== void 0) gamePieces = fieldConfig.gamePieces.map((x) => x.name);
		if (gamePieces.length === 0) gamePieces.push("None");
		let sourceListValues = gamePieces.map((name) => {
			return {
				key: name,
				display: name
			};
		});
		this.sourceList.setOptionValues("gamePiece", "variant", sourceListValues);
		let aprilTagVariants = fieldConfig?.isFTC ? [
			{
				key: "36h11-2in",
				display: "2 in"
			},
			{
				key: "36h11-3in",
				display: "3 in"
			},
			{
				key: "36h11-3.25in",
				display: "3.25 in"
			},
			{
				key: "36h11-4in",
				display: "4 in"
			},
			{
				key: "36h11-5in",
				display: "5 in"
			},
			{
				key: "36h11-6.5in",
				display: "6.5 in"
			}
		] : [{
			key: "36h11-6.5in",
			display: "36h11"
		}, {
			key: "16h5-6in",
			display: "16h5"
		}];
		this.sourceList.setOptionValues("aprilTag", "variant", aprilTagVariants);
		this.updateRobotOptions();
	}
	saveState() {
		return {
			sources: this.sourceList.getState(),
			game: this.FIELD_SELECT.value
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		this.updateFieldOptions();
		if ("sources" in state) this.sourceList.setState(state.sources);
		if ("game" in state && typeof state.game === "string") {
			this.FIELD_SELECT.value = state.game;
			if (this.FIELD_SELECT.value === "") this.selectDefaultField();
		}
		this.updateFieldDependentControls();
	}
	refresh() {
		this.sourceList.refresh();
	}
	newAssets() {
		this.updateFieldOptions();
		this.updateRobotOptions();
	}
	getActiveFields() {
		return [
			...this.sourceList.getActiveFields(),
			...ALLIANCE_KEYS,
			...DRIVER_STATION_KEYS
		];
	}
	showTimeline() {
		return true;
	}
	getReplayKeys() {
		return this.sourceList.getState(true).map((source) => source.logKey);
	}
	getCommand(timeOverride) {
		let time = timeOverride !== void 0 ? timeOverride : window.selection.getRenderTime();
		let fieldData = [...window.assets === null ? [] : window.assets.field3ds, ...BuiltIn3dFields].find((game) => game.id === this.FIELD_SELECT.value);
		let coordinateSystem = (window.preferences?.coordinateSystem === "automatic" ? fieldData?.coordinateSystem : window.preferences?.coordinateSystem) ?? "center-red";
		if (fieldData !== void 0 && window.preferences !== null) {
			let currentAlert = "none";
			if (!fieldData.isFTC && fieldData.coordinateSystem !== "center-red") currentAlert = "frc";
			else if (fieldData.isFTC && fieldData.coordinateSystem === "center-red") currentAlert = "ftc";
			if (currentAlert !== this.lastCoordinateSystemAlert) {
				if (window.preferences.coordinateSystem === "automatic") {
					if (currentAlert === "frc") window.sendMainMessage("frc-coordinate-system-warning");
					else if (currentAlert === "ftc") window.sendMainMessage("ftc-coordinate-system-warning");
				}
				this.lastCoordinateSystemAlert = currentAlert;
			}
		}
		let isRedAlliance = time === null ? false : getIsRedAlliance(window.log, time);
		let objects = [];
		let cameraOverride = null;
		let sources = this.sourceList.getState(true);
		for (let i = 0; i < sources.length; i++) {
			let source = sources[i];
			if (Field3dController_Config.types.find((typeConfig) => typeConfig.key === source.type)?.childOf !== void 0) continue;
			let children = [];
			while (sources.length > i + 1 && Field3dController_Config.types.find((typeConfig) => typeConfig.key === sources[i + 1].type)?.childOf !== void 0) {
				i++;
				children.push(sources[i]);
			}
			let isHeatmap = source.type === "heatmap";
			let poses = [];
			if (!isHeatmap) {
				if (time !== null) poses = grabPosesAuto(window.log, source.logKey, source.logType, time, this.UUID);
			} else {
				let timeRange = "enabled";
				if ("timeRange" in source.options) {
					let timeRangeRaw = source.options.timeRange;
					timeRange = timeRangeRaw === "enabled" || timeRangeRaw === "auto" || timeRangeRaw === "teleop" || timeRangeRaw === "teleop-no-endgame" || timeRangeRaw === "full" || timeRangeRaw === "visible" ? timeRangeRaw : "enabled";
				}
				poses = grabHeatmapData(window.log, source.logKey, source.logType, timeRange, this.UUID);
			}
			let components = [];
			let mechanismsXZ = [];
			let mechanismsYZ = [];
			let visionTargets = [];
			let swerveModuleVelocities = [];
			if (time !== null) children.forEach((child) => {
				switch (child.type) {
					case "component":
						components = components.concat(grabPosesAuto(window.log, child.logKey, child.logType, time, this.UUID));
						break;
					case "mechanism": {
						let state = getMechanismState(window.log, child.logKey, time);
						if (state !== null) (child.options.plane === "yz" ? mechanismsYZ : mechanismsXZ).push(state);
						break;
					}
					case "rotationOverride":
					case "rotationOverrideLegacy": {
						let numberRotationUnits = "radians";
						if ("units" in child.options) numberRotationUnits = child.options.units === "degrees" ? "degrees" : "radians";
						let rotations = grabPosesAuto(window.log, child.logKey, child.logType, time, this.UUID, numberRotationUnits);
						if (rotations.length > 0) poses.forEach((value) => {
							value.pose.rotation = rotations[0].pose.rotation;
						});
						break;
					}
					case "vision": {
						let newVisionTargets = grabPosesAuto(window.log, child.logKey, child.logType, time, this.UUID);
						newVisionTargets.forEach((annotatedPose) => {
							annotatedPose.annotation.visionColor = child.options.color;
							annotatedPose.annotation.visionSize = child.options.size;
						});
						visionTargets = visionTargets.concat(newVisionTargets);
						break;
					}
					case "swerveModuleVelocities": {
						let states = grabModuleVelocities(window.log, child.logKey, time, child.options.arrangement, this.UUID);
						swerveModuleVelocities.push({
							values: states,
							color: child.options.color
						});
						break;
					}
					case "aprilTagIDs": {
						let values = getOrDefault(window.log, child.logKey, LoggableType_default.NumberArray, time, [], this.UUID);
						let tagCount = typeof source.options.variant === "string" && source.options.variant.startsWith("16h5") ? 30 : 587;
						values.forEach((id) => {
							id = clampValue(Math.floor(id), 0, tagCount - 1);
							let index = poses.findIndex((value) => value.annotation.aprilTagId === void 0);
							if (index !== -1) poses[index].annotation.aprilTagId = id;
						});
						break;
					}
				}
			});
			let mechanismXZ = mechanismsXZ.length === 0 ? null : mergeMechanismStates(mechanismsXZ);
			let mechanismYZ = mechanismsYZ.length === 0 ? null : mergeMechanismStates(mechanismsYZ);
			visionTargets.reverse();
			swerveModuleVelocities.reverse();
			switch (source.type) {
				case "robot":
					objects.push({
						type: "robot",
						model: source.options.model,
						poses,
						components,
						mechanisms: {
							xz: mechanismXZ,
							yz: mechanismYZ
						},
						visionTargets,
						swerveModuleVelocities
					});
					break;
				case "ghost":
					objects.push({
						type: "ghost",
						color: source.options.color,
						model: source.options.model,
						poses,
						components,
						mechanisms: {
							xz: mechanismXZ,
							yz: mechanismYZ
						},
						visionTargets,
						swerveModuleVelocities
					});
					break;
				case "gamePiece":
					objects.push({
						type: "gamePiece",
						variant: source.options.variant,
						poses,
						time,
						stableIds: source.logKey.endsWith("ById")
					});
					break;
				case "trajectory":
					objects.push({
						type: "trajectory",
						color: source.options.color,
						size: source.options.size,
						poses
					});
					break;
				case "heatmap":
					objects.push({
						type: "heatmap",
						poses
					});
					break;
				case "aprilTag":
					const parts = source.options.variant.split("-");
					const family = parts[0];
					const inches = parseFloat(parts[1]);
					objects.push({
						type: "aprilTag",
						poses,
						variant: {
							family,
							inches
						}
					});
					break;
				case "axes":
					objects.push({
						type: "axes",
						poses
					});
					break;
				case "cone":
					let positionRaw = source.options.position;
					let position = positionRaw === "center" || positionRaw === "back" || positionRaw === "front" ? positionRaw : "center";
					objects.push({
						type: "cone",
						color: source.options.color,
						position,
						poses
					});
					break;
				case "cameraOverride":
					if (cameraOverride === null) cameraOverride = poses[0];
					break;
			}
		}
		if (fieldData !== void 0) new Set(fieldData.aprilTags.map((x) => x.variant)).forEach((variant) => {
			const parts = variant.split("-");
			const family = parts[0];
			const inches = parseFloat(parts[1]);
			objects.push({
				type: "aprilTagBuiltIn",
				poses: fieldData.aprilTags.filter((x) => x.variant === variant).map((aprilTag) => {
					let quaternion = rotationSequenceToQuaternion(aprilTag.rotations);
					return {
						pose: {
							translation: aprilTag.position,
							rotation: [
								quaternion.w,
								quaternion.x,
								quaternion.y,
								quaternion.z
							]
						},
						annotation: {
							is2DSource: false,
							aprilTagId: aprilTag.id
						}
					};
				}),
				variant: {
					family,
					inches
				}
			});
		});
		let allRobotModels = /* @__PURE__ */ new Set();
		this.sourceList.getState().forEach((source) => {
			if (["robot", "ghost"].includes(source.type)) allRobotModels.add(source.options.model);
		});
		return {
			field: this.FIELD_SELECT.value,
			isRedAlliance,
			coordinateSystem,
			objects,
			cameraOverride,
			autoDriverStation: getDriverStation(window.log, time),
			allRobotModels: [...allRobotModels],
			liveScore: this.getLiveScore(sources, time)
		};
	}
	getLiveScore(sources, time) {
		if (time === null) return null;
		const robot = sources.find((source) => source.type === "robot" && source.logKey.endsWith("Field/Robot"));
		if (robot === void 0) return null;
		return getLiveScore(extractMergePrefix(robot.logKey), time);
	}
};
function newestSeasonOption$1(group) {
	const options = Array.from(group.children);
	const season = (o) => {
		const match = /(20\d{2})[^0-9]?(20\d{2})?/.exec(o.value + " " + o.innerText);
		return match ? Number(match[1]) : -1;
	};
	return options.reduce((best, o) => season(o) > season(best) ? o : best, options[0]);
}
//#endregion
//#region src/hub/controllers/CameraPovController.ts
const INCH$1 = .0254;
const ASPECTS = [
	{
		key: "4:3",
		label: "4:3 (webcam)",
		value: 4 / 3
	},
	{
		key: "16:9",
		label: "16:9",
		value: 16 / 9
	},
	{
		key: "1:1",
		label: "1:1",
		value: 1
	}
];
const DEFAULTS = {
	x: 8,
	y: 0,
	z: 16,
	yaw: 0,
	pitch: 20,
	roll: 0,
	fov: 70,
	aspect: "4:3"
};
const PRESETS = [
	{
		name: "Front (default)",
		settings: {}
	},
	{
		name: "Rear",
		settings: {
			x: -6,
			yaw: 180
		}
	},
	{
		name: "Left side",
		settings: {
			x: 0,
			y: 7,
			yaw: 90
		}
	},
	{
		name: "Right side",
		settings: {
			x: 0,
			y: -7,
			yaw: -90
		}
	},
	{
		name: "Low intake view",
		settings: {
			x: 8,
			z: 4,
			pitch: 25,
			fov: 90
		}
	},
	{
		name: "High front (shooter view)",
		settings: {
			x: 4,
			z: 16,
			pitch: 30,
			fov: 80
		}
	},
	{
		name: "Chase (behind & above)",
		settings: {
			x: -20,
			z: 30,
			pitch: 25,
			fov: 80
		}
	},
	{
		name: "Top-down",
		settings: {
			x: 0,
			z: 40,
			pitch: 90,
			fov: 90
		}
	}
];
const FIELDS = [
	{
		key: "x",
		label: "Forward (X)",
		unit: "in",
		min: -40,
		max: 40,
		step: .25
	},
	{
		key: "y",
		label: "Left (Y)",
		unit: "in",
		min: -40,
		max: 40,
		step: .25
	},
	{
		key: "z",
		label: "Height (Z)",
		unit: "in",
		min: 0,
		max: 60,
		step: .25
	},
	{
		key: "yaw",
		label: "Turn left (yaw)",
		unit: "°",
		min: -180,
		max: 180,
		step: 1
	},
	{
		key: "pitch",
		label: "Look down (pitch)",
		unit: "°",
		min: -90,
		max: 90,
		step: 1
	},
	{
		key: "roll",
		label: "Tilt (roll)",
		unit: "°",
		min: -180,
		max: 180,
		step: 1
	},
	{
		key: "fov",
		label: "Field of view",
		unit: "°",
		min: 20,
		max: 140,
		step: 1
	}
];
var CameraPovController = class {
	UUID = createUUID();
	settings = { ...DEFAULTS };
	field;
	inputs = /* @__PURE__ */ new Map();
	aspectSelect;
	presetSelect;
	sourcesPanel;
	sourcesOpen = false;
	fillAge = Infinity;
	constructor(root) {
		root.classList.add("camerapov-controls");
		const toolbar = document.createElement("div");
		toolbar.className = "camerapov-toolbar";
		const title = document.createElement("span");
		title.className = "camerapov-title";
		title.textContent = "Camera mount (relative to the robot)";
		this.presetSelect = document.createElement("select");
		this.presetSelect.className = "camerapov-preset";
		this.presetSelect.title = "Start from a common camera position";
		const placeholder = new Option("Presets…", "");
		this.presetSelect.add(placeholder);
		PRESETS.forEach((preset, i) => this.presetSelect.add(new Option(preset.name, String(i))));
		this.presetSelect.addEventListener("change", () => {
			const preset = PRESETS[parseInt(this.presetSelect.value)];
			this.presetSelect.value = "";
			if (preset !== void 0) this.apply({
				...DEFAULTS,
				...preset.settings
			});
		});
		this.aspectSelect = document.createElement("select");
		this.aspectSelect.className = "camerapov-aspect";
		this.aspectSelect.title = "Shape of the camera image";
		ASPECTS.forEach((aspect) => this.aspectSelect.add(new Option(aspect.label, aspect.key)));
		this.aspectSelect.addEventListener("change", () => this.settings.aspect = this.aspectSelect.value);
		const reset = this.button("Reset", "Put the camera back to its starting spot", () => this.apply({ ...DEFAULTS }));
		const copy = this.button("Copy settings", "Copy the camera numbers (to paste into the robot code)", () => this.copySettings());
		const fill = this.button("Use 3D Field sources", "Copy the robot, field and game pieces from your 3D Field tab", () => this.autoFill());
		const sources = this.button("Sources ▸", "Show what this view draws (robot, game pieces, field)", () => this.setSourcesOpen(!this.sourcesOpen));
		sources.classList.add("camerapov-sources-button");
		toolbar.append(title, this.presetSelect, this.aspectSelect, reset, copy, fill, sources);
		const grid = document.createElement("div");
		grid.className = "camerapov-grid";
		FIELDS.forEach((def) => {
			const row = document.createElement("label");
			row.className = "camerapov-row";
			const label = document.createElement("span");
			label.textContent = def.label;
			const number = document.createElement("input");
			number.type = "number";
			number.step = String(def.step);
			const range = document.createElement("input");
			range.type = "range";
			range.min = String(def.min);
			range.max = String(def.max);
			range.step = String(def.step);
			const unit = document.createElement("span");
			unit.className = "camerapov-unit";
			unit.textContent = def.unit;
			const onInput = (source) => {
				const value = parseFloat(source.value);
				if (!isFinite(value)) return;
				this.settings[def.key] = def.key === "fov" ? clampValue(value, 10, 170) : value;
				this.syncInputs(source);
			};
			number.addEventListener("input", () => onInput(number));
			range.addEventListener("input", () => onInput(range));
			row.append(label, range, number, unit);
			grid.appendChild(row);
			this.inputs.set(def.key, {
				number,
				range
			});
		});
		this.sourcesPanel = document.createElement("div");
		this.sourcesPanel.className = "camerapov-sources";
		const controls = document.getElementById("controller3")?.cloneNode(true) ?? document.createElement("div");
		controls.removeAttribute("id");
		this.sourcesPanel.appendChild(controls);
		this.field = new Field3dController(controls);
		root.append(toolbar, grid, this.sourcesPanel);
		this.setSourcesOpen(false);
		this.apply({ ...this.settings });
	}
	button(text, title, onClick) {
		const button = document.createElement("button");
		button.className = "multifield-button";
		button.textContent = text;
		button.title = title;
		button.addEventListener("click", onClick);
		return button;
	}
	setSourcesOpen(open) {
		this.sourcesOpen = open;
		this.sourcesPanel.hidden = !open;
		const button = this.sourcesPanel.parentElement?.querySelector(".camerapov-sources-button");
		if (button !== null && button !== void 0) button.textContent = open ? "Sources ▾" : "Sources ▸";
		if (open) window.tabs?.ensureControlsHeight(this.UUID, 470);
	}
	syncInputs(skip) {
		FIELDS.forEach((def) => {
			const pair = this.inputs.get(def.key);
			const value = this.settings[def.key];
			const text = String(Math.round(value * 100) / 100);
			if (pair.number !== skip) pair.number.value = text;
			if (pair.range !== skip) pair.range.value = String(value);
		});
		this.aspectSelect.value = this.settings.aspect;
	}
	apply(settings) {
		this.settings = { ...settings };
		this.syncInputs();
	}
	copySettings() {
		const s = this.settings;
		const text = `position (in): x=${s.x}, y=${s.y}, z=${s.z}\nrotation (deg): roll=${s.roll}, pitch=${s.pitch}, yaw=${s.yaw}\nhorizontal FOV: ${s.fov} deg, aspect ${s.aspect}`;
		navigator.clipboard?.writeText(text).catch(() => {});
	}
	hasSources() {
		const sources = this.field.saveState().sources;
		return Array.isArray(sources) && sources.length > 0;
	}
	autoFill() {
		const source = (window.tabs?.saveState())?.tabs.find((tab) => tab.type === TabType_default.Field3d && Array.isArray(tab.controller?.sources) && tab.controller.sources.length > 0);
		if (source !== void 0) this.field.restoreState(source.controller);
	}
	saveState() {
		return {
			settings: this.settings,
			field3d: this.field.saveState(),
			sourcesOpen: this.sourcesOpen
		};
	}
	restoreState(state) {
		const saved = state;
		if (saved === null || typeof saved !== "object") return;
		if (saved.settings !== void 0) {
			const merged = {
				...DEFAULTS,
				...saved.settings
			};
			if (!ASPECTS.some((aspect) => aspect.key === merged.aspect)) merged.aspect = DEFAULTS.aspect;
			for (const def of FIELDS) if (typeof merged[def.key] !== "number" || !isFinite(merged[def.key])) merged[def.key] = DEFAULTS[def.key];
			this.apply(merged);
		}
		if (saved.field3d !== void 0 && saved.field3d !== null) this.field.restoreState(saved.field3d);
		this.setSourcesOpen(saved.sourcesOpen === true);
	}
	refresh() {
		if (++this.fillAge >= 30) {
			this.fillAge = 0;
			if (!this.hasSources()) this.autoFill();
		}
		this.field.refresh();
	}
	newAssets() {
		this.field.newAssets();
	}
	getActiveFields() {
		return this.field.getActiveFields();
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		const s = this.settings;
		const aspect = ASPECTS.find((a) => a.key === s.aspect)?.value ?? 4 / 3;
		const pov = {
			position: [
				s.x * INCH$1,
				s.y * INCH$1,
				s.z * INCH$1
			],
			roll: s.roll,
			pitch: s.pitch,
			yaw: s.yaw,
			fov: s.fov,
			aspectRatio: aspect
		};
		return { field: {
			...this.field.getCommand(),
			povCamera: pov,
			liveScore: null
		} };
	}
};
//#endregion
//#region src/hub/multiplayer/Online.ts
const SERVERS = [{
	url: "https://hottufjhotvydzzfhqdg.supabase.co",
	anonKey: "sb_publishable_QdWXwM2Niu8bLBu9J6gHNQ_XZDa6zyp"
}, {
	url: "https://zaspwoqqecwajlgisqgb.supabase.co",
	anonKey: "sb_publishable_aw95qArEbsnvcFFet3w2mQ_vobQjRLG"
}];
SERVERS.length;
const BAD_SERVER_MS = 300 * 1e3;
const STORAGE$1 = {
	id: "solversOnlineClientId",
	counted: "solversOnlineCounted"
};
function read$1(key) {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}
function write$1(key, value) {
	try {
		if (value === null || value === "") localStorage.removeItem(key);
		else localStorage.setItem(key, value);
	} catch {}
}
for (const key of ["solversOnlineUrl", "solversOnlineAnonKey"]) write$1(key, null);
function getOnlineConfig(server = 0) {
	return SERVERS[server] ?? SERVERS[0];
}
function cleanServer(value) {
	return Number.isInteger(value) && value >= 0 && value < SERVERS.length ? value : 0;
}
function getClientId() {
	let id = read$1(STORAGE$1.id);
	if (id === null || !/^[a-z0-9]{8,32}$/.test(id)) {
		id = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 12);
		write$1(STORAGE$1.id, id);
	}
	return id;
}
function isCountedOnline() {
	return read$1(STORAGE$1.counted) !== "0";
}
function setCountedOnline(counted) {
	write$1(STORAGE$1.counted, counted ? "1" : "0");
	OnlineService.get().restart();
}
var OnlineService = class OnlineService {
	static instance = null;
	static get() {
		if (OnlineService.instance === null) OnlineService.instance = new OnlineService();
		return OnlineService.instance;
	}
	status = "off";
	count = null;
	clientId = getClientId();
	clients = /* @__PURE__ */ new Map();
	connecting = /* @__PURE__ */ new Map();
	badUntil = /* @__PURE__ */ new Map();
	presence = null;
	ad = null;
	metas = [];
	listeners = /* @__PURE__ */ new Set();
	needed = 0;
	onChange(listener) {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}
	emit() {
		this.listeners.forEach((l) => {
			try {
				l();
			} catch (error) {
				console.error(error);
			}
		});
	}
	start() {
		if (!isCountedOnline() && this.needed === 0) {
			this.status = "off";
			this.emit();
			return;
		}
		this.joinPresence();
	}
	restart() {
		this.stopPresence().then(() => {
			for (const client of this.clients.values()) client.removeAllChannels();
			this.clients.clear();
			this.start();
		});
	}
	acquire() {
		this.needed++;
		this.start();
	}
	release() {
		this.needed = Math.max(0, this.needed - 1);
		if (this.needed === 0 && !isCountedOnline()) this.stopPresence();
	}
	async getClient(server = 0) {
		server = cleanServer(server);
		const existing = this.clients.get(server);
		if (existing !== void 0) return existing;
		const pending = this.connecting.get(server);
		if (pending !== void 0) return pending;
		const config = getOnlineConfig(server);
		const connecting = (async () => {
			try {
				const { createClient } = await import("./chunk/dist-zdR1oSbd.js");
				const client = createClient(config.url, config.anonKey, {
					auth: {
						persistSession: false,
						autoRefreshToken: false,
						detectSessionInUrl: false
					},
					realtime: { params: { eventsPerSecond: 40 } }
				});
				this.clients.set(server, client);
				return client;
			} catch (error) {
				console.error("SolversScope online: could not load Supabase", error);
				this.status = "error";
				this.emit();
				return null;
			} finally {
				this.connecting.delete(server);
			}
		})();
		this.connecting.set(server, connecting);
		return connecting;
	}
	markServerBad(server) {
		if (SERVERS.length > 1) this.badUntil.set(server, Date.now() + BAD_SERVER_MS);
	}
	serverOk(server) {
		return Date.now() >= (this.badUntil.get(server) ?? 0);
	}
	pickServer() {
		const fields = SERVERS.map(() => 0);
		for (const m of this.metas) if (m.v === 8 && m.lobby !== void 0) fields[cleanServer(m.lobby.srv)]++;
		let best = -1;
		for (let i = 0; i < SERVERS.length; i++) {
			if (!this.serverOk(i)) continue;
			if (best < 0 || fields[i] < fields[best]) best = i;
		}
		return best < 0 ? 0 : best;
	}
	async joinPresence() {
		if (this.presence !== null) return;
		this.status = "connecting";
		this.emit();
		const client = await this.getClient();
		if (client === null || this.presence !== null) return;
		const channel = client.channel("solversscope-online", { config: { presence: {
			key: this.clientId,
			enabled: true
		} } });
		this.presence = channel;
		channel.on("presence", { event: "sync" }, () => {
			const state = channel.presenceState();
			this.metas = Object.values(state).map((list) => list[list.length - 1]);
			this.count = Object.keys(state).length;
			this.emit();
		});
		channel.subscribe((status) => {
			if (status === "SUBSCRIBED") {
				this.status = "online";
				this.retrack();
			} else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
				this.status = "error";
				this.count = null;
			} else if (status === "CLOSED") {
				this.status = "off";
				this.count = null;
			}
			this.emit();
		});
	}
	async stopPresence() {
		const channel = this.presence;
		this.presence = null;
		this.count = null;
		this.metas = [];
		if (channel !== null) try {
			await channel.untrack();
			await this.clients.get(0)?.removeChannel(channel);
		} catch {}
		this.status = "off";
		this.emit();
	}
	async retrack() {
		if (this.presence === null || this.status !== "online") return;
		const meta = {
			v: 8,
			...this.ad !== null ? { lobby: this.ad } : {}
		};
		try {
			await this.presence.track(meta);
		} catch (error) {
			console.warn("SolversScope online: presence update failed", error);
		}
	}
	advertise(ad) {
		const same = JSON.stringify(ad) === JSON.stringify(this.ad);
		this.ad = ad;
		if (!same) this.retrack();
	}
	openLobbies(exclude = /* @__PURE__ */ new Set()) {
		return this.metas.filter((m) => m.v === 8 && m.lobby !== void 0 && m.lobby.open && m.lobby.humans < 4).map((m) => ({
			...m.lobby,
			srv: cleanServer(m.lobby?.srv)
		})).filter((ad) => this.serverOk(ad.srv)).filter((ad) => !exclude.has(ad.id)).sort((a, b) => b.humans - a.humans || a.created - b.created);
	}
	fieldNumber(lobbyId) {
		if (this.ad?.id === lobbyId) return this.ad.field;
		const ad = this.metas.find((m) => m.v === 8 && m.lobby?.id === lobbyId)?.lobby;
		return ad !== void 0 && Number.isInteger(ad.field) && ad.field > 0 ? ad.field : null;
	}
	freeFieldNumber() {
		const used = new Set(this.metas.filter((m) => m.v === 8 && m.lobby !== void 0).map((m) => m.lobby.field));
		let n = 1;
		while (used.has(n)) n++;
		return n;
	}
	get connected() {
		return this.status === "online";
	}
};
const THROTTLE_MS = 1e4;
const RECONNECT_MS = 1500;
var LobbyChannel = class {
	lobbyId;
	clientId;
	server;
	members = [];
	channel = null;
	handlers = /* @__PURE__ */ new Map();
	onMembers = null;
	onStatus = null;
	joined = 0;
	firstSync = null;
	closed = false;
	throttledUntil = 0;
	reconnectTimer = null;
	uplink = null;
	listening = /* @__PURE__ */ new Map();
	constructor(lobbyId, clientId, server = 0) {
		this.lobbyId = lobbyId;
		this.clientId = clientId;
		this.server = server;
	}
	on(event, handler) {
		this.handlers.set(event, handler);
	}
	get throttled() {
		return Date.now() < this.throttledUntil;
	}
	async open() {
		return this.connect(false);
	}
	async connect(rejoin) {
		const client = await OnlineService.get().getClient(this.server);
		if (client === null || this.closed) return false;
		const channel = client.channel("solversscope-lobby-" + this.lobbyId, { config: {
			broadcast: {
				self: false,
				ack: false
			},
			presence: {
				key: this.clientId,
				enabled: true
			}
		} });
		this.channel = channel;
		for (const event of [
			"snap",
			"shot",
			"full"
		]) channel.on("broadcast", { event }, (message) => this.handlers.get(event)?.(message.payload));
		channel.on("system", {}, (message) => {
			if (message?.status === "ok") return;
			if (/too many/i.test(String(message?.message))) this.throttledUntil = Date.now() + THROTTLE_MS;
			console.warn("SolversScope online: lobby server notice", JSON.stringify(message));
		});
		channel.on("presence", { event: "sync" }, () => {
			if (this.channel !== channel) return;
			const state = channel.presenceState();
			this.members = Object.entries(state).map(([id, list]) => {
				const meta = list[list.length - 1];
				return {
					id,
					joined: typeof meta.joined === "number" ? meta.joined : Infinity
				};
			}).sort((a, b) => a.joined - b.joined || (a.id < b.id ? -1 : 1));
			this.firstSync?.();
			this.onMembers?.();
		});
		return new Promise((resolve) => {
			let settled = false;
			channel.subscribe((status, err) => {
				if (this.channel !== channel) return;
				if (status === "SUBSCRIBED") {
					if (settled || rejoin) {
						settled = true;
						resolve(true);
						channel.track({ joined: this.joined });
						this.onStatus?.(true);
						return;
					}
					settled = true;
					new Promise((done) => {
						this.firstSync = done;
						setTimeout(done, 1500);
					}).then(() => {
						this.firstSync = null;
						const others = this.members.filter((m) => m.id !== this.clientId && isFinite(m.joined));
						this.joined = Math.max(Date.now(), ...others.map((m) => m.joined + 1));
						channel.track({ joined: this.joined });
						resolve(true);
						this.onStatus?.(true);
					});
				} else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
					console.warn("SolversScope online: lobby channel " + status, err?.message ?? "");
					const wasIn = settled && this.joined > 0;
					if (!settled) resolve(false);
					settled = true;
					this.onStatus?.(false);
					if (wasIn || rejoin) this.scheduleReconnect(channel);
				}
			});
		});
	}
	scheduleReconnect(old) {
		if (this.closed || this.reconnectTimer !== null) return;
		this.reconnectTimer = setTimeout(async () => {
			this.reconnectTimer = null;
			if (this.closed || this.channel !== old) return;
			try {
				await (await OnlineService.get().getClient(this.server))?.removeChannel(old);
			} catch {}
			if (this.closed || this.channel !== old) return;
			if (!await this.connect(true) && !this.closed && this.channel !== null) this.scheduleReconnect(this.channel);
		}, RECONNECT_MS);
	}
	uplinkTopic(playerId) {
		return "solversscope-up-" + this.lobbyId + "-" + playerId;
	}
	async dropChannel(channel) {
		try {
			await (await OnlineService.get().getClient(this.server))?.removeChannel(channel);
		} catch {}
	}
	sendToHost(event, payload, periodic = false) {
		if (this.closed) return;
		const up = this.uplink;
		if (up === null || up.state === "closed" || up.state === "errored") {
			if (up !== null) this.dropChannel(up);
			this.uplink = null;
			OnlineService.get().getClient(this.server).then((client) => {
				if (client === null || this.closed || this.uplink !== null) return;
				const channel = client.channel(this.uplinkTopic(this.clientId), { config: { broadcast: { self: false } } });
				this.uplink = channel;
				channel.subscribe();
			});
			if (periodic) return;
		}
		const channel = this.uplink;
		if (channel === null) return;
		if (periodic && channel.state !== "joined") return;
		channel.send({
			type: "broadcast",
			event,
			payload
		}).catch(() => {});
	}
	listenTo(playerIds) {
		if (this.closed) return;
		const want = new Set(playerIds.filter((id) => id !== this.clientId));
		for (const [id, channel] of this.listening) if (!want.has(id) || channel.state === "closed" || channel.state === "errored") {
			this.listening.delete(id);
			this.dropChannel(channel);
		}
		if ([...want].every((id) => this.listening.has(id))) return;
		OnlineService.get().getClient(this.server).then((client) => {
			if (client === null || this.closed) return;
			for (const id of want) {
				if (this.listening.has(id)) continue;
				const channel = client.channel(this.uplinkTopic(id), { config: { broadcast: { self: false } } });
				for (const event of ["in", "again"]) channel.on("broadcast", { event }, (message) => this.handlers.get(event)?.(message.payload));
				this.listening.set(id, channel);
				channel.subscribe();
			}
		});
	}
	send(event, payload, periodic = false) {
		if (this.channel === null) return;
		if (periodic && this.channel.state !== "joined") return;
		this.channel.send({
			type: "broadcast",
			event,
			payload
		}).catch(() => {});
	}
	async close() {
		this.closed = true;
		if (this.reconnectTimer !== null) clearTimeout(this.reconnectTimer);
		this.reconnectTimer = null;
		const channel = this.channel;
		this.channel = null;
		this.members = [];
		for (const extra of [this.uplink, ...this.listening.values()]) if (extra !== null) this.dropChannel(extra);
		this.uplink = null;
		this.listening.clear();
		if (channel === null) return;
		try {
			await channel.untrack();
			await (await OnlineService.get().getClient(this.server))?.removeChannel(channel);
		} catch {}
	}
};
const STORAGE = {
	id: "solversLbId",
	secret: "solversLbSecret",
	name: "solversLbName",
	pending: "solversLbPending"
};
function read(key) {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}
function write(key, value) {
	try {
		if (value === null) localStorage.removeItem(key);
		else localStorage.setItem(key, value);
	} catch {}
}
function randomHex(bytes) {
	return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, "0")).join("");
}
const STATS = [
	{
		key: "wins",
		label: "Wins",
		unit: ""
	},
	{
		key: "points",
		label: "Points contributed",
		unit: ""
	},
	{
		key: "avg_points",
		label: "Avg points / match",
		unit: "",
		min: "3 matches"
	},
	{
		key: "best_points",
		label: "Best match (points)",
		unit: ""
	},
	{
		key: "win_rate",
		label: "Win rate",
		unit: "%",
		min: "5 matches"
	},
	{
		key: "matches",
		label: "Matches played",
		unit: ""
	},
	{
		key: "hits",
		label: "CELL hits",
		unit: ""
	},
	{
		key: "accuracy",
		label: "Accuracy",
		unit: "%",
		min: "20 shots"
	},
	{
		key: "best_alliance",
		label: "Best alliance score",
		unit: ""
	},
	{
		key: "avg_alliance",
		label: "Avg alliance score",
		unit: "",
		min: "3 matches"
	},
	{
		key: "tips",
		label: "HIVE TIPs",
		unit: ""
	},
	{
		key: "parks",
		label: "End parks",
		unit: ""
	}
];
var Leaderboard = class Leaderboard {
	static instance = null;
	static get() {
		if (Leaderboard.instance === null) Leaderboard.instance = new Leaderboard();
		return Leaderboard.instance;
	}
	id;
	secret;
	listeners = /* @__PURE__ */ new Set();
	flushing = false;
	constructor() {
		let id = read(STORAGE.id);
		let secret = read(STORAGE.secret);
		if (id === null || !/^[0-9a-f-]{36}$/.test(id) || secret === null || secret.length < 32) {
			id = crypto.randomUUID();
			secret = randomHex(24);
			write(STORAGE.id, id);
			write(STORAGE.secret, secret);
			write(STORAGE.name, null);
		}
		this.id = id;
		this.secret = secret;
	}
	get name() {
		return read(STORAGE.name);
	}
	get pendingCount() {
		return this.pending().length;
	}
	onChange(listener) {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}
	emit() {
		this.listeners.forEach((l) => {
			try {
				l();
			} catch (error) {
				console.error(error);
			}
		});
	}
	pending() {
		try {
			const list = JSON.parse(read(STORAGE.pending) ?? "[]");
			return Array.isArray(list) ? list.filter((p) => typeof p?.key === "string" && typeof p?.result === "object") : [];
		} catch {
			return [];
		}
	}
	setPending(list) {
		write(STORAGE.pending, list.length === 0 ? null : JSON.stringify(list.slice(-50)));
	}
	async rpc(fn, args) {
		const client = await OnlineService.get().getClient(0);
		if (client === null) throw new Error("offline");
		const { data, error } = await client.rpc(fn, args);
		if (error) throw new Error(error.message);
		return data;
	}
	recordMatch(result) {
		const list = this.pending();
		list.push({
			key: Date.now().toString(36) + "-" + randomHex(6),
			result
		});
		this.setPending(list);
		this.emit();
		this.flush();
	}
	async flush() {
		if (this.flushing) return;
		this.flushing = true;
		let changed = false;
		try {
			for (const item of this.pending()) {
				let status;
				try {
					status = await this.rpc("lb_submit", {
						p_id: this.id,
						p_secret: this.secret,
						p_key: item.key,
						p_result: item.result
					});
				} catch (error) {
					console.warn("SolversScope leaderboard: upload failed, will retry", error);
					break;
				}
				if (status === "limit") break;
				this.setPending(this.pending().filter((p) => p.key !== item.key));
				changed = true;
			}
		} finally {
			this.flushing = false;
			if (changed) this.emit();
		}
	}
	async register(name) {
		const clean = name.trim().replace(/\s+/g, " ");
		if (!validName(clean)) return "invalid";
		let status;
		try {
			status = await this.rpc("lb_register", {
				p_id: this.id,
				p_secret: this.secret,
				p_name: clean
			});
		} catch (error) {
			console.warn("SolversScope leaderboard: register failed", error);
			return "offline";
		}
		if (status === "ok") {
			write(STORAGE.name, clean);
			this.emit();
			this.flush();
			return "ok";
		}
		return status === "taken" ? "taken" : "invalid";
	}
	async top(stat, limit = 50, mode = "multi") {
		return (await this.rpc("lb_top", {
			p_stat: stat,
			p_limit: limit,
			p_id: this.id,
			p_mode: mode
		}) ?? []).map((r) => ({
			rank: Number(r.rank),
			name: typeof r.name === "string" ? r.name : null,
			value: Number(r.value),
			matches: Number(r.matches),
			you: r.you === true
		}));
	}
	async me(mode = "multi") {
		const data = await this.rpc("lb_me", {
			p_id: this.id,
			p_mode: mode
		});
		if (data !== null && typeof data === "object") {
			if (data.name !== this.name) write(STORAGE.name, data.name);
			return data;
		}
		return null;
	}
};
function validName(name) {
	return /^[A-Za-z0-9 _.\-]{3,20}$/.test(name) && name === name.trim() && !/ {2}/.test(name) && name.toLowerCase() !== "unknown user";
}
//#endregion
//#region src/hub/controllers/LeaderboardController.ts
const REFRESH_MS = 3e4;
function esc(text) {
	return text.replace(/[&<>"']/g, (c) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[c]);
}
function fmt(value, unit = "") {
	if (value === null || value === void 0 || !isFinite(value)) return "—";
	return (Number.isInteger(value) ? value.toLocaleString() : value.toFixed(1)) + unit;
}
function rankText(rank, of) {
	if (rank === null || of <= 0) return "";
	const top = Math.max(1, Math.ceil(100 * rank / of));
	return (of > 1 ? "Top " + top + "% · " : "") + "#" + rank + " of " + of;
}
const MODES = [{
	key: "multi",
	label: "👥 Multiplayer",
	title: "Matches with at least one other person on the field"
}, {
	key: "solo",
	label: "🤖 Solo",
	title: "Matches with only you and bots"
}];
var LeaderboardController = class {
	UUID = createUUID();
	ROOT;
	ACCOUNT;
	ME;
	CHIPS;
	MODES;
	BOARD;
	STATUS;
	stat = "wins";
	mode = "multi";
	lastFetch = 0;
	fetching = false;
	me = null;
	rows = [];
	error = null;
	editingName = false;
	nameMessage = null;
	accountKey = "";
	constructor(root) {
		this.ROOT = root.querySelector(".leaderboard");
		this.ROOT.innerHTML = "<div class=\"lb-head\"><h2>🏆 Leaderboard</h2><span class=\"lb-status\"></span><button type=\"button\" class=\"lb-refresh\" title=\"Load the latest stats\">↻ Refresh</button></div><section class=\"lb-account\"></section><div class=\"lb-modes\" role=\"tablist\"></div><h3>Your stats</h3><section class=\"lb-me\"></section><h3>Leaderboards</h3><div class=\"lb-chips\" role=\"tablist\"></div><section class=\"lb-board\"></section><p class=\"lb-foot\">Every Drive Sim multiplayer match you play from start to finish counts: on the Solo boards when it was only you and bots, on the Multiplayer boards when another person played. Points contributed = your own park points, your share of your alliance's HIVE points (by your CELL hits) and an even share of its GARDEN points. Your account lives on this computer.</p>";
		const q = (s) => this.ROOT.querySelector(s);
		this.ACCOUNT = q(".lb-account");
		this.ME = q(".lb-me");
		this.CHIPS = q(".lb-chips");
		this.MODES = q(".lb-modes");
		for (const m of MODES) {
			const button = document.createElement("button");
			button.type = "button";
			button.dataset.mode = m.key;
			button.innerText = m.label;
			button.title = m.title;
			button.addEventListener("click", () => {
				if (this.mode === m.key) return;
				this.mode = m.key;
				this.me = null;
				this.rows = [];
				this.renderChips();
				this.load(true);
			});
			this.MODES.appendChild(button);
		}
		this.BOARD = q(".lb-board");
		this.STATUS = q(".lb-status");
		for (const s of STATS) {
			const chip = document.createElement("button");
			chip.type = "button";
			chip.dataset.stat = s.key;
			chip.innerText = s.label;
			chip.title = "min" in s ? "Ranked after " + s.min : "";
			chip.addEventListener("click", () => {
				this.stat = s.key;
				this.renderChips();
				this.load(true);
			});
			this.CHIPS.appendChild(chip);
		}
		q(".lb-refresh").addEventListener("click", () => void this.load(true));
		Leaderboard.get().onChange(() => {
			this.renderAccount();
			this.load(true);
		});
		this.renderChips();
		this.renderAccount();
		this.load(true);
	}
	async load(force = false) {
		if (this.fetching || !force && Date.now() - this.lastFetch < REFRESH_MS) return;
		this.fetching = true;
		this.lastFetch = Date.now();
		this.STATUS.innerText = "Loading…";
		const lb = Leaderboard.get();
		try {
			await lb.flush();
			const stat = this.stat;
			const mode = this.mode;
			const [me, rows] = await Promise.all([lb.me(mode), lb.top(stat, 50, mode)]);
			if (mode === this.mode) {
				this.me = me;
				if (stat === this.stat) this.rows = rows;
			}
			this.error = null;
		} catch (error) {
			console.warn("SolversScope leaderboard:", error);
			this.error = "Can't reach the leaderboard server. Your matches are saved here and upload later.";
		} finally {
			this.fetching = false;
		}
		this.renderAccount();
		this.renderMe();
		this.renderBoard();
		const pending = lb.pendingCount;
		this.STATUS.innerText = (this.error === null ? "Updated " + (/* @__PURE__ */ new Date()).toLocaleTimeString() : "Offline") + (pending > 0 ? " · " + pending + " match" + (pending === 1 ? "" : "es") + " waiting to upload" : "");
	}
	renderChips() {
		this.MODES.querySelectorAll("button").forEach((b) => {
			const on = b.dataset.mode === this.mode;
			b.classList.toggle("active", on);
			b.setAttribute("aria-selected", String(on));
		});
		this.CHIPS.querySelectorAll("button").forEach((b) => {
			const on = b.dataset.stat === this.stat;
			b.classList.toggle("active", on);
			b.setAttribute("aria-selected", String(on));
		});
	}
	renderAccount() {
		const name = Leaderboard.get().name;
		const key = JSON.stringify([
			name,
			this.editingName,
			this.nameMessage
		]);
		if (key === this.accountKey) return;
		this.accountKey = key;
		const message = this.nameMessage === null ? "" : "<div class=\"lb-msg" + (this.nameMessage.bad ? " bad" : "") + "\">" + esc(this.nameMessage.text) + "</div>";
		if (name !== null && !this.editingName) {
			this.ACCOUNT.innerHTML = "<div class=\"lb-signed\">Signed in as <strong>" + esc(name) + "</strong> <button type=\"button\" class=\"lb-rename\">Change name</button></div>" + message;
			this.ACCOUNT.querySelector(".lb-rename").addEventListener("click", () => {
				this.editingName = true;
				this.nameMessage = null;
				this.renderAccount();
			});
			return;
		}
		this.ACCOUNT.innerHTML = "<div class=\"lb-register\">" + (name === null ? "<p>You're on the leaderboard as <strong>Unknown user</strong>. Create an account to show your name: just pick a username.</p>" : "<p>Pick a new username.</p>") + "<form class=\"lb-form\"><input type=\"text\" class=\"lb-name\" maxlength=\"20\" placeholder=\"Username\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Username\" /><button type=\"submit\" class=\"primary\">" + (name === null ? "Create account" : "Save") + "</button>" + (name !== null ? "<button type=\"button\" class=\"lb-cancel\">Cancel</button>" : "") + "</form><div class=\"lb-hint\">3–20 letters, numbers, spaces, _ . - · nobody else can have the exact same name</div>" + message + "</div>";
		const input = this.ACCOUNT.querySelector(".lb-name");
		if (name !== null) input.value = name;
		this.ACCOUNT.querySelector(".lb-cancel")?.addEventListener("click", () => {
			this.editingName = false;
			this.nameMessage = null;
			this.renderAccount();
		});
		this.ACCOUNT.querySelector(".lb-form").addEventListener("submit", (event) => {
			event.preventDefault();
			this.register(input.value);
		});
	}
	async register(raw) {
		const name = raw.trim().replace(/\s+/g, " ");
		if (!validName(name)) {
			this.nameMessage = {
				text: "Use 3–20 letters, numbers, spaces, _ . or - (and not “Unknown user”).",
				bad: true
			};
			this.renderAccount();
			return;
		}
		const status = await Leaderboard.get().register(name);
		if (status === "ok") {
			this.editingName = false;
			this.nameMessage = {
				text: "You're " + name + " on the leaderboard now.",
				bad: false
			};
		} else this.nameMessage = {
			text: status === "taken" ? "“" + name + "” is taken. Pick another name." : status === "offline" ? "Can't reach the leaderboard server. Try again in a moment." : "That name isn't allowed.",
			bad: true
		};
		this.renderAccount();
	}
	renderMe() {
		const me = this.me;
		if (me === null || me.matches === 0) {
			this.ME.innerHTML = "<div class=\"lb-empty\">" + (this.error !== null && me === null ? esc(this.error) : this.mode === "solo" ? "No solo matches yet. Play a match against bots in Drive Sim → Multiplayer and it shows up here." : "No multiplayer matches yet. Play a match with other people in Drive Sim → Multiplayer and it shows up here.") + "</div>";
			return;
		}
		const avg = (total) => me.matches > 0 ? total / me.matches : null;
		const sub = {
			matches: me.wins + "W · " + me.losses + "L · " + me.ties + "T",
			points: "avg " + fmt(avg(me.points)) + " · best " + fmt(me.best_points),
			hits: "of " + fmt(me.shots) + " shots",
			best_alliance: "avg " + fmt(avg(me.alliance_points)),
			tips: "avg " + fmt(avg(me.tips)) + " / match",
			parks: fmt(me.matches > 0 ? 100 * me.parks / me.matches : null, "%") + " of matches"
		};
		this.ME.innerHTML = STATS.map((s) => {
			const r = me.ranks?.[s.key];
			const value = r?.value ?? null;
			const rank = r !== void 0 ? rankText(r.rank, r.of) : "";
			const need = value === null && "min" in s ? "Ranked after " + s.min : "";
			return "<div class=\"telemetry-card lb-card" + (this.stat === s.key ? " active" : "") + "\" data-stat=\"" + s.key + "\" title=\"Show this leaderboard\"><div class=\"label\">" + esc(s.label) + "</div><div class=\"value\">" + fmt(value, s.unit) + "</div>" + (sub[s.key] !== void 0 ? "<div class=\"stats\">" + esc(sub[s.key]) + "</div>" : "") + "<div class=\"lb-rank\">" + esc(rank || need) + "</div></div>";
		}).join("");
		this.ME.querySelectorAll(".lb-card").forEach((card) => card.addEventListener("click", () => {
			this.stat = card.dataset.stat;
			this.renderChips();
			this.load(true);
		}));
	}
	renderBoard() {
		const stat = STATS.find((s) => s.key === this.stat) ?? STATS[0];
		if (this.error !== null && this.rows.length === 0) {
			this.BOARD.innerHTML = "<div class=\"lb-empty\">" + esc(this.error) + "</div>";
			return;
		}
		const rows = [...this.rows];
		const mine = this.me?.ranks?.[stat.key];
		if (!rows.some((r) => r.you) && this.me !== null && mine !== void 0 && mine.rank !== null && mine.value !== null) rows.push({
			rank: mine.rank,
			name: this.me.name,
			value: mine.value,
			matches: this.me.matches,
			you: true
		});
		if (rows.length === 0) {
			this.BOARD.innerHTML = "<div class=\"lb-empty\">Nobody on this board yet" + ("min" in stat ? " (ranked after " + stat.min + ")" : "") + ".</div>";
			return;
		}
		this.BOARD.innerHTML = "<table class=\"lb-table\"><thead><tr><th>#</th><th>Player</th><th class=\"num\">" + esc(stat.label) + "</th><th class=\"num\">Matches</th></tr></thead><tbody>" + rows.map((r, i) => (i > 0 && r.rank > rows[i - 1].rank + 1 && r.you ? "<tr class=\"gap\"><td colspan=\"4\">⋯</td></tr>" : "") + "<tr class=\"" + (r.you ? "you " : "") + (r.rank <= 3 ? "podium p" + r.rank : "") + "\"><td>" + r.rank + "</td><td>" + (r.name === null ? "<span class=\"unknown\">Unknown user</span>" : esc(r.name)) + (r.you ? " <span class=\"tag\">YOU</span>" : "") + "</td><td class=\"num\">" + fmt(r.value, stat.unit) + "</td><td class=\"num\">" + r.matches + "</td></tr>").join("") + "</tbody></table>";
	}
	saveState() {
		return {
			stat: this.stat,
			mode: this.mode
		};
	}
	restoreState(state) {
		const saved = state;
		const stat = saved?.stat;
		if (STATS.some((s) => s.key === stat)) this.stat = stat;
		if (saved?.mode === "solo" || saved?.mode === "multi") this.mode = saved.mode;
		this.renderChips();
		this.load(true);
	}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		return [];
	}
	showTimeline() {
		return false;
	}
	getCommand() {
		this.load();
		return null;
	}
};
//#endregion
//#region src/hub/controllers/ConsoleController.ts
var ConsoleController = class {
	UUID = createUUID();
	ROOT;
	TABLE_CONTAINER;
	DRAG_HIGHLIGHT;
	field = null;
	constructor(root) {
		this.ROOT = root;
		this.TABLE_CONTAINER = root.getElementsByClassName("console-table-container")[0];
		this.DRAG_HIGHLIGHT = root.getElementsByClassName("console-table-drag-highlight")[0];
		window.addEventListener("drag-update", (event) => {
			if (this.ROOT.hidden) return;
			let dragData = event.detail;
			if (!("fields" in dragData.data)) return;
			let rect = this.TABLE_CONTAINER.getBoundingClientRect();
			let active = dragData.x > rect.left && dragData.x < rect.right && dragData.y > rect.top && dragData.y < rect.bottom;
			let fieldType = window.log.getType(dragData.data.fields[0]);
			let structuredType = window.log.getStructuredType(dragData.data.fields[0]);
			let validType = fieldType === LoggableType_default.String || [
				"Console",
				"ConsoleLineTimestamp",
				"ErrorInfoTimestamp",
				"ProgramCrashInfoTimestamp"
			].includes(structuredType || "");
			this.DRAG_HIGHLIGHT.hidden = true;
			if (active && validType) if (dragData.end) this.field = dragData.data.fields[0];
			else this.DRAG_HIGHLIGHT.hidden = false;
		});
		this.ROOT.addEventListener("close-field", () => {
			this.field = null;
		});
	}
	saveState() {
		return this.field;
	}
	restoreState(state) {
		if (typeof state === "string" || state === null) this.field = state;
	}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		if (this.field !== null) if (window.log.getStructuredType(this.field) === "Console") return [
			this.field + "/ConsoleLine",
			this.field + "/ErrorInfo",
			this.field + "/ProgramCrashInfo"
		];
		else return [this.field];
		else return [];
	}
	showTimeline() {
		return false;
	}
	getCommand() {
		const isAvailable = this.field !== null && window.log.getFieldKeys().includes(this.field);
		let lines = [];
		if (isAvailable && this.field) {
			let structuredType = window.log.getStructuredType(this.field);
			if (window.log.getType(this.field) === LoggableType_default.String) {
				let fieldData = window.log.getField(this.field)?.getString(-Infinity, Infinity);
				if (fieldData) for (let i = 0; i < fieldData.timestamps.length; i++) {
					let value = fieldData.values[i];
					let valueLower = value.toLowerCase();
					lines.push({
						timestamp: fieldData.timestamps[i],
						value,
						isError: valueLower.includes("error"),
						isWarning: valueLower.includes("warning")
					});
				}
			} else {
				let keysToProcess = [];
				if (structuredType === "Console") keysToProcess = [
					this.field + "/ConsoleLine",
					this.field + "/ErrorInfo",
					this.field + "/ProgramCrashInfo"
				];
				else if ([
					"ConsoleLineTimestamp",
					"ErrorInfoTimestamp",
					"ProgramCrashInfoTimestamp"
				].includes(structuredType || "")) keysToProcess = [this.field];
				for (let key of keysToProcess) {
					let type = window.log.getStructuredType(key);
					let rawData = window.log.getField(key)?.getRaw(-Infinity, Infinity);
					if (!rawData) continue;
					if (type === "ConsoleLineTimestamp") {
						let fieldData = window.log.getField(key + "/ConsoleLine")?.getString(-Infinity, Infinity);
						let iter = new LogFieldIterator(fieldData);
						for (let t of rawData.timestamps) {
							let value = iter.getAtTime(t);
							if (value !== void 0) {
								value.toLowerCase();
								lines.push({
									timestamp: t,
									value,
									isError: false,
									isWarning: false
								});
							}
						}
					} else if (type === "ErrorInfoTimestamp") {
						let detailsData = window.log.getField(key + "/ErrorInfo/Details")?.getString(-Infinity, Infinity);
						let locationData = window.log.getField(key + "/ErrorInfo/Location")?.getString(-Infinity, Infinity);
						let callStackData = window.log.getField(key + "/ErrorInfo/CallStack")?.getString(-Infinity, Infinity);
						let isErrorData = window.log.getField(key + "/ErrorInfo/IsError")?.getBoolean(-Infinity, Infinity);
						let detailsIter = new LogFieldIterator(detailsData);
						let locationIter = new LogFieldIterator(locationData);
						let callStackIter = new LogFieldIterator(callStackData);
						let isErrorIter = new LogFieldIterator(isErrorData);
						for (let t of rawData.timestamps) {
							let details = detailsIter.getAtTime(t) ?? "";
							let location = locationIter.getAtTime(t) ?? "";
							let callStack = callStackIter.getAtTime(t) ?? "";
							let isError = isErrorIter.getAtTime(t) ?? false;
							let value = details;
							if (location || callStack) value += "\n" + location + "\n" + callStack;
							lines.push({
								timestamp: t,
								value,
								isError,
								isWarning: !isError
							});
						}
					} else if (type === "ProgramCrashInfoTimestamp") {
						let detailsData = window.log.getField(key + "/ProgramCrashInfo/Details")?.getString(-Infinity, Infinity);
						let locationData = window.log.getField(key + "/ProgramCrashInfo/Location")?.getString(-Infinity, Infinity);
						let callStackData = window.log.getField(key + "/ProgramCrashInfo/CallStack")?.getString(-Infinity, Infinity);
						let detailsIter = new LogFieldIterator(detailsData);
						let locationIter = new LogFieldIterator(locationData);
						let callStackIter = new LogFieldIterator(callStackData);
						for (let t of rawData.timestamps) {
							let details = detailsIter.getAtTime(t) ?? "";
							let location = locationIter.getAtTime(t) ?? "";
							let callStack = callStackIter.getAtTime(t) ?? "";
							let value = details;
							if (location || callStack) value += "\n" + location + "\n" + callStack;
							lines.push({
								timestamp: t,
								value,
								isError: true,
								isWarning: false
							});
						}
					}
				}
			}
			lines.sort((a, b) => a.timestamp - b.timestamp);
		}
		return {
			key: this.field,
			keyAvailable: isAvailable,
			lines,
			displayOffset: window.log.getTimestampDisplayOffset(),
			selectionMode: window.selection.getMode(),
			selectedTime: window.selection.getSelectedTime(),
			hoveredTime: window.selection.getHoveredTime()
		};
	}
};
//#endregion
//#region src/shared/physics/DriveShooting.ts
const DEG$3 = Math.PI / 180;
function wrapDeg(deg) {
	return ((deg + 180) % 360 + 360) % 360 - 180;
}
function configForDriveState(base, drive) {
	return {
		...base,
		robot: {
			x: drive.x,
			y: drive.y,
			headingDeg: drive.heading / DEG$3,
			vx: drive.vx,
			vy: drive.vy,
			omegaDegPerSec: drive.omega / DEG$3
		},
		shooter: { ...base.shooter }
	};
}
function computeSolution(base, drive, options) {
	const config = configForDriveState(base, drive);
	const distance = Math.hypot(config.target.x - drive.x, config.target.y - drive.y);
	let turretYawDeg = config.shooter.turretYawDeg;
	let exitSpeed = config.shooter.exitSpeed;
	let valid = true;
	if (options.autoSpeed || options.aim === "turret") {
		config.autoAim = options.aim === "turret";
		if (options.aim === "turret") {
			const c = Math.cos(drive.heading);
			const s = Math.sin(drive.heading);
			const ox = config.shooter.offsetX * c;
			const oy = config.shooter.offsetX * s;
			config.robot.x = drive.x + ox;
			config.robot.y = drive.y + oy;
			config.robot.vx = drive.vx - drive.omega * oy;
			config.robot.vy = drive.vy + drive.omega * ox;
			config.robot.omegaDegPerSec = 0;
			config.shooter.offsetX = 0;
		}
		const solution = solveShot(config, .01);
		valid = solution.converged;
		if (options.autoSpeed && valid) exitSpeed = solution.exitSpeed;
		if (options.aim === "turret" && valid) turretYawDeg = wrapDeg(config.shooter.turretYawDeg + solution.headingDeg - config.robot.headingDeg);
	}
	return {
		valid,
		exitSpeed,
		turretYawDeg,
		distance
	};
}
function fireShot(base, drive, options, solution, rng, id, shotIndex) {
	const config = configForDriveState(base, drive);
	config.shooter.exitSpeed = solution.exitSpeed;
	config.shooter.turretYawDeg = solution.turretYawDeg;
	const scenario = buildScenario(config);
	const model = options.applyError ? buildErrorModel(config) : ZERO_ERROR_MODEL;
	const sample = sampleShot(scenario, model, rng, shotIndex);
	const trajectory = simulateSampledShot(sample, scenario, model, rng, {
		duration: 5,
		timeStep: .002,
		sampleInterval: 1 / 120,
		stopAfterLanding: false,
		stopWhenAtRest: true,
		crossingHeight: targetPlaneHeight(scenario.target)
	});
	return {
		id,
		fireTime: drive.time,
		trajectory,
		hit: trajectory.target?.hit ?? false,
		exitSpeed: sample.shooter.exitSpeed,
		turretYawDeg: solution.turretYawDeg,
		robotSpeed: Math.hypot(drive.vx, drive.vy),
		shotIndex,
		bumped: sample.bumped
	};
}
const DEFAULT_TURRET = {
	rangeDeg: Math.min(Math.abs(MECHANISMS.turret.minPosition), Math.abs(MECHANISMS.turret.maxPosition)),
	speedDegPerSec: MECHANISMS.turret.maxSpeed
};
function turretCalibrated(c) {
	return c !== void 0 && c.rangeDeg > 0 && c.speedDegPerSec > 0;
}
function aimYawDeg(base, drive, solution) {
	if (solution.valid) return wrapDeg(solution.turretYawDeg);
	const c = Math.cos(drive.heading);
	const s = Math.sin(drive.heading);
	const ox = drive.x + base.shooter.offsetX * c;
	const oy = drive.y + base.shooter.offsetX * s;
	return wrapDeg((Math.atan2(base.target.y - oy, base.target.x - ox) - drive.heading) / DEG$3);
}
function stepTurret(currentDeg, wantDeg, c, dt) {
	if (!turretCalibrated(c)) return 0;
	const cal = c;
	const range = Math.min(180, cal.rangeDeg);
	const target = Math.max(-range, Math.min(range, wrapDeg(wantDeg)));
	const step = cal.speedDegPerSec * Math.max(0, dt);
	const delta = target - currentDeg;
	const next = Math.abs(delta) <= step ? target : currentDeg + Math.sign(delta) * step;
	return Math.max(-range, Math.min(range, next));
}
function shotPositionAt(shot, t) {
	const samples = shot.trajectory.samples;
	if (samples.length === 0) return null;
	const tt = samples[0].time + t;
	if (tt >= samples[samples.length - 1].time) return null;
	let lo = 0;
	let hi = samples.length - 1;
	while (hi - lo > 1) {
		const mid = lo + hi >> 1;
		if (samples[mid].time <= tt) lo = mid;
		else hi = mid;
	}
	const a = samples[lo];
	const b = samples[hi];
	const f = b.time > a.time ? (tt - a.time) / (b.time - a.time) : 0;
	return [
		a.position[0] + (b.position[0] - a.position[0]) * f,
		a.position[1] + (b.position[1] - a.position[1]) * f,
		a.position[2] + (b.position[2] - a.position[2]) * f
	];
}
function shotFinalPosition(shot) {
	const p = shot.trajectory.finalState.position;
	return [
		p[0],
		p[1],
		p[2]
	];
}
//#endregion
//#region src/shared/physics/DriveSim.ts
const DEG$2 = Math.PI / 180;
const INCH = .0254;
const DEFAULT_DRIVETRAIN = {
	type: DRIVETRAIN.type,
	maxSpeed: DRIVETRAIN.maxSpeedMps,
	maxAccel: DRIVETRAIN.maxAccelMps2,
	brakeDecel: DRIVETRAIN.brakeDecelMps2,
	maxTurnRateDeg: DRIVETRAIN.maxTurnRateDegPerSec,
	maxTurnAccelDeg: DRIVETRAIN.maxTurnAccelDegPerSec2,
	strafeEfficiency: DRIVETRAIN.strafeEfficiency,
	length: DRIVETRAIN.lengthIn * INCH,
	width: DRIVETRAIN.widthIn * INCH,
	frameOffset: DRIVETRAIN.frameCenterAheadIn * INCH,
	trackWidth: DRIVETRAIN.trackWidthIn * INCH,
	wheelBase: DRIVETRAIN.wheelBaseIn * INCH,
	batteryVolts: BATTERY.restingVolts,
	nominalVolts: BATTERY.nominalVolts,
	batterySagVolts: BATTERY.sagVoltsAtFullLoad,
	batteryDrainVoltsPerMin: BATTERY.drainVoltsPerMinute
};
function makeDriveState(x, y, headingDeg) {
	return {
		x,
		y,
		heading: headingDeg * DEG$2,
		vx: 0,
		vy: 0,
		omega: 0,
		time: 0,
		wallContact: false,
		wheelLoad: 0,
		distance: 0,
		batteryRest: NaN,
		batteryVolts: NaN
	};
}
function effectiveMaxSpeed(config, volts = config.batteryVolts) {
	const v = isFinite(volts) ? volts : config.batteryVolts;
	return config.maxSpeed * Math.max(0, Math.min(1.2, v / Math.max(1, config.nominalVolts)));
}
function desaturate(vx, vy, omega, config, volts = config.batteryVolts) {
	const vmax = effectiveMaxSpeed(config, volts);
	if (vmax <= 0) return {
		vx: 0,
		vy: 0,
		omega: 0,
		load: 0
	};
	let peak = 0;
	switch (config.type) {
		case "mecanum": {
			const k = (config.trackWidth + config.wheelBase) / 2;
			const s = vy / Math.max(.05, config.strafeEfficiency);
			const wheels = [
				vx - s - omega * k,
				vx + s + omega * k,
				vx + s - omega * k,
				vx - s + omega * k
			];
			peak = Math.max(...wheels.map(Math.abs));
			break;
		}
		case "swerve": {
			const hx = config.wheelBase / 2;
			const hy = config.trackWidth / 2;
			for (const [rx, ry] of [
				[hx, hy],
				[hx, -hy],
				[-hx, hy],
				[-hx, -hy]
			]) peak = Math.max(peak, Math.hypot(vx - omega * ry, vy + omega * rx));
			break;
		}
		case "tank": {
			vy = 0;
			const half = config.trackWidth / 2;
			peak = Math.max(Math.abs(vx - omega * half), Math.abs(vx + omega * half));
			break;
		}
	}
	const load = peak / vmax;
	const scale = load > 1 ? 1 / load : 1;
	return {
		vx: vx * scale,
		vy: vy * scale,
		omega: omega * scale,
		load: Math.min(1, load)
	};
}
function clampMagnitude(x, y, max) {
	const m = Math.hypot(x, y);
	return m > max && m > 0 ? [x / m * max, y / m * max] : [x, y];
}
function robotCorners(state, config) {
	const c = Math.cos(state.heading);
	const s = Math.sin(state.heading);
	const hl = config.length / 2;
	const hw = config.width / 2;
	const off = config.frameOffset ?? 0;
	return [
		[off + hl, hw],
		[off + hl, -hw],
		[off - hl, -hw],
		[off - hl, hw]
	].map(([lx, ly]) => [state.x + lx * c - ly * s, state.y + lx * s + ly * c]);
}
function backToPose(config) {
	return config.length / 2 - (config.frameOffset ?? 0);
}
function stepDrive(state, input, config, fieldCentric, dt, field = FTC_FIELD, obstacles = []) {
	const rest = isFinite(state.batteryRest) ? state.batteryRest : config.batteryVolts;
	const loaded = isFinite(state.batteryVolts) ? state.batteryVolts : rest;
	const vmax = effectiveMaxSpeed(config, loaded);
	const clampInput = (v) => Math.max(-1, Math.min(1, isFinite(v) ? v : 0));
	let ix = clampInput(input.x);
	let iy = clampInput(input.y);
	[ix, iy] = clampMagnitude(ix, iy, 1);
	const turn = clampInput(input.turn);
	const c = Math.cos(state.heading);
	const s = Math.sin(state.heading);
	let desVx = ix * vmax;
	let desVy = iy * vmax;
	if (fieldCentric) {
		const fx = desVx;
		const fy = desVy;
		desVx = fx * c + fy * s;
		desVy = -fx * s + fy * c;
	}
	if (config.type === "mecanum") desVy *= config.strafeEfficiency;
	const desOmega = turn * config.maxTurnRateDeg * DEG$2;
	const sat = desaturate(desVx, desVy, desOmega, config, loaded);
	const targetVx = sat.vx * c - sat.vy * s;
	const targetVy = sat.vx * s + sat.vy * c;
	const speed = Math.hypot(state.vx, state.vy);
	const slowing = Math.hypot(targetVx, targetVy) < speed - 1e-9;
	const brake = state.pushed ? config.maxAccel : Math.max(config.maxAccel, config.brakeDecel ?? config.maxAccel);
	const accel = slowing ? brake : config.maxAccel;
	const [dvx, dvy] = clampMagnitude(targetVx - state.vx, targetVy - state.vy, accel * dt);
	let vx = state.vx + dvx;
	let vy = state.vy + dvy;
	if (config.type === "tank") {
		const forward = vx * c + vy * s;
		vx = forward * c;
		vy = forward * s;
	}
	const turnSlowing = Math.abs(sat.omega) < Math.abs(state.omega);
	const maxDOmega = config.maxTurnAccelDeg * DEG$2 * dt * (turnSlowing ? brake / Math.max(1e-6, config.maxAccel) : 1);
	const omega = state.omega + Math.max(-maxDOmega, Math.min(maxDOmega, sat.omega - state.omega));
	const tractionUse = Math.min(1, Math.hypot(dvx, dvy) / Math.max(1e-9, accel * dt));
	const speedUse = Math.min(1, Math.hypot(vx, vy) / Math.max(1e-9, config.maxSpeed));
	const demand = Math.min(1, .65 * tractionUse + .35 * Math.max(speedUse, sat.load * .5));
	const nextRest = Math.max(0, rest - config.batteryDrainVoltsPerMin * demand * dt / 60);
	const nextVolts = loaded + (nextRest - config.batterySagVolts * demand - loaded) * (1 - Math.exp(-dt / .08));
	let next = {
		x: state.x + vx * dt,
		y: state.y + vy * dt,
		heading: state.heading + (state.omega + omega) / 2 * dt,
		vx,
		vy,
		omega,
		time: state.time + dt,
		wallContact: false,
		pushed: false,
		wheelLoad: sat.load,
		distance: state.distance + Math.hypot(vx, vy) * dt,
		batteryRest: nextRest,
		batteryVolts: nextVolts
	};
	next.heading = Math.atan2(Math.sin(next.heading), Math.cos(next.heading));
	next = resolveObstacles(next, config, obstacles);
	return resolveWalls(next, config, field);
}
function resolveObstacles(state, config, obstacles) {
	if (obstacles.length === 0) return state;
	let out = state;
	for (const box of obstacles) {
		const corners = robotCorners(out, config);
		const boxCorners = [
			[box.minX, box.minY],
			[box.maxX, box.minY],
			[box.maxX, box.maxY],
			[box.minX, box.maxY]
		];
		const c = Math.cos(out.heading);
		const s = Math.sin(out.heading);
		const axes = [
			[1, 0],
			[0, 1],
			[c, s],
			[-s, c]
		];
		let best = null;
		let separated = false;
		for (const axis of axes) {
			const project = (pts) => pts.map((p) => p[0] * axis[0] + p[1] * axis[1]);
			const a = project(corners);
			const b = project(boxCorners);
			const overlap = Math.min(Math.max(...a), Math.max(...b)) - Math.max(Math.min(...a), Math.min(...b));
			if (overlap <= 0) {
				separated = true;
				break;
			}
			if (best === null || overlap < best.depth) best = {
				depth: overlap,
				axis
			};
		}
		if (separated || best === null) continue;
		const bx = (box.minX + box.maxX) / 2;
		const by = (box.minY + box.maxY) / 2;
		const sign = (out.x - bx) * best.axis[0] + (out.y - by) * best.axis[1] >= 0 ? 1 : -1;
		const nx = best.axis[0] * sign;
		const ny = best.axis[1] * sign;
		const into = out.vx * nx + out.vy * ny;
		out = {
			...out,
			x: out.x + nx * best.depth,
			y: out.y + ny * best.depth,
			vx: into < 0 ? out.vx - into * nx : out.vx,
			vy: into < 0 ? out.vy - into * ny : out.vy,
			omega: out.omega * .5,
			wallContact: true
		};
	}
	return out;
}
function resolveWalls(state, config, field = FTC_FIELD) {
	const corners = robotCorners(state, config);
	const maxX = Math.max(...corners.map((p) => p[0]));
	const minX = Math.min(...corners.map((p) => p[0]));
	const maxY = Math.max(...corners.map((p) => p[1]));
	const minY = Math.min(...corners.map((p) => p[1]));
	const out = { ...state };
	if (maxX > field.halfX) {
		out.x -= maxX - field.halfX;
		out.vx = Math.min(0, out.vx);
		out.wallContact = true;
	} else if (minX < -field.halfX) {
		out.x += -field.halfX - minX;
		out.vx = Math.max(0, out.vx);
		out.wallContact = true;
	}
	if (maxY > field.halfY) {
		out.y -= maxY - field.halfY;
		out.vy = Math.min(0, out.vy);
		out.wallContact = true;
	} else if (minY < -field.halfY) {
		out.y += -field.halfY - minY;
		out.vy = Math.max(0, out.vy);
		out.wallContact = true;
	}
	if (out.wallContact) out.omega *= .5;
	return out;
}
function advanceDrive(state, input, config, fieldCentric, frameDt, obstacles = [], maxStep = .005) {
	const steps = Math.max(1, Math.ceil(frameDt / maxStep));
	const dt = frameDt / steps;
	let contact = false;
	for (let i = 0; i < steps; i++) {
		state = stepDrive(state, input, config, fieldCentric, dt, FTC_FIELD, obstacles);
		contact = contact || state.wallContact;
	}
	return {
		...state,
		wallContact: contact
	};
}
//#endregion
//#region src/shared/physics/RobotModelParts.ts
const IN$4 = .0254;
const TURRET_PIVOT_X = -2.119;
const TURRET_PIVOT_Z = 10.2;
const HOOD_HINGE_FORWARD = 2.056;
const HOOD_HINGE_Z = 12.599;
const INTAKE_X = 6.299;
const INTAKE_Z = 4.292;
const INTAKE_PITCH = .248;
const POLLINATOR_PIVOT_X = 4.437;
const POLLINATOR_PIVOT_Z = 5.103;
const HOOD_MIN = 1 * Math.PI / 180;
const HOOD_MAX = 13 * Math.PI / 180;
function pitchYaw(pitch, yaw) {
	const cy = Math.cos(yaw / 2);
	const sy = Math.sin(yaw / 2);
	const cp = Math.cos(pitch / 2);
	const sp = Math.sin(pitch / 2);
	return [
		cy * cp,
		-sy * sp,
		cy * sp,
		sy * cp
	];
}
function hoodForDistance(distanceM) {
	const f = Math.max(0, Math.min(1, (distanceM - .6) / 1.8));
	return HOOD_MIN + (HOOD_MAX - HOOD_MIN) * f;
}
function robotParts(turretYawDeg, hood = HOOD_MIN) {
	const yaw = turretYawDeg * Math.PI / 180;
	const pivotX = TURRET_PIVOT_X * IN$4;
	const hinge = HOOD_HINGE_FORWARD * IN$4;
	return [
		{
			translation: [
				pivotX,
				0,
				TURRET_PIVOT_Z * IN$4
			],
			quaternion: pitchYaw(0, yaw)
		},
		{
			translation: [
				pivotX + hinge * Math.cos(yaw),
				hinge * Math.sin(yaw),
				HOOD_HINGE_Z * IN$4
			],
			quaternion: pitchYaw(hood, yaw)
		},
		{
			translation: [
				INTAKE_X * IN$4,
				0,
				INTAKE_Z * IN$4
			],
			quaternion: pitchYaw(INTAKE_PITCH, 0)
		},
		{
			translation: [
				POLLINATOR_PIVOT_X * IN$4,
				0,
				POLLINATOR_PIVOT_Z * IN$4
			],
			quaternion: pitchYaw(0, 0)
		}
	];
}
//#endregion
//#region src/shared/physics/PiecePhysics.ts
const IN$3 = .0254;
const GRAVITY = 386.08858267716533 * IN$3;
const PIECE_RESTITUTION = LOOSE_BALLS.ballBallRestitution;
const PIECE_FRICTION = LOOSE_BALLS.ballBallFriction;
const FLOOR_RESTITUTION = LOOSE_BALLS.floorRestitution;
const WALL_RESTITUTION = LOOSE_BALLS.wallRestitution;
const OBSTACLE_RESTITUTION = LOOSE_BALLS.obstacleRestitution;
const ROBOT_RESTITUTION = LOOSE_BALLS.robotRestitution;
const ROLLING_DECEL = LOOSE_BALLS.rollingDecelInPerSec2 * IN$3;
const REST_SPEED = LOOSE_BALLS.restSpeedInPerSec * IN$3;
const MAX_SUBSTEP = .005;
const MAX_TRAVEL = .5 * IN$3;
const MAX_STEPS = 400;
const CONTACT_ITERATIONS = 3;
const POLLEN_RADIUS$1 = GAME_PIECES.pollen.diameterIn / 2 * IN$3;
const NECTAR_RADIUS = GAME_PIECES.nectar.diameterIn / 2 * IN$3;
const NECTAR_MASS_RATIO = GAME_PIECES.nectar.massGrams / GAME_PIECES.pollen.massGrams;
function pieceRadius(piece) {
	return piece.nectar !== void 0 ? NECTAR_RADIUS : POLLEN_RADIUS$1;
}
function pieceMass(piece) {
	return piece.nectar !== void 0 ? NECTAR_MASS_RATIO : 1;
}
const ROBOT_BOXES = [{
	name: "chassis-lower",
	cx: -.17,
	cy: 0,
	hx: 6.47,
	hy: 7.09,
	z0: 0,
	z1: 4.5,
	wedge: false
}, {
	name: "floor-wedges",
	cx: 6.85,
	cy: 0,
	hx: 1.18,
	hy: 7.09,
	z0: .55,
	z1: 2.41,
	wedge: true
}];
function collideRobot(piece, robot) {
	const r = pieceRadius(piece);
	const c = Math.cos(robot.heading);
	const s = Math.sin(robot.heading);
	const dx = piece.x - robot.x;
	const dy = piece.y - robot.y;
	const lx = dx * c + dy * s;
	const ly = -dx * s + dy * c;
	for (const box of ROBOT_BOXES) {
		if (box.wedge && !robot.wedgesSolid) continue;
		const cx = box.cx * IN$3;
		const cy = box.cy * IN$3;
		const hx = box.hx * IN$3;
		const hy = box.hy * IN$3;
		const z0 = box.z0 * IN$3;
		const z1 = box.z1 * IN$3;
		const qx = Math.min(Math.max(lx, cx - hx), cx + hx);
		const qy = Math.min(Math.max(ly, cy - hy), cy + hy);
		const qz = Math.min(Math.max(piece.z, z0), z1);
		let nx = lx - qx;
		let ny = ly - qy;
		const nz = piece.z - qz;
		let dist = Math.hypot(nx, ny, nz);
		if (dist >= r) continue;
		let nzz = nz;
		if (dist < 1e-9) {
			const left = lx - (cx - hx);
			const right = cx + hx - lx;
			const back = ly - (cy - hy);
			const front = cy + hy - ly;
			const m = Math.min(left, right, back, front);
			nx = m === left ? -1 : m === right ? 1 : 0;
			ny = m === back ? -1 : m === front ? 1 : 0;
			nzz = 0;
			dist = -m;
		} else {
			nx /= dist;
			ny /= dist;
			nzz /= dist;
		}
		const push = r - dist;
		const wx = nx * c - ny * s;
		const wy = nx * s + ny * c;
		piece.x += wx * push;
		piece.y += wy * push;
		piece.z += nzz * push;
		const px = piece.x - robot.x;
		const py = piece.y - robot.y;
		const rvx = robot.vx - robot.omega * py;
		const rvy = robot.vy + robot.omega * px;
		const relx = piece.vx - rvx;
		const rely = piece.vy - rvy;
		const relz = piece.vz;
		const vn = relx * wx + rely * wy + relz * nzz;
		if (vn < 0) {
			const k = -(1 + ROBOT_RESTITUTION) * vn;
			piece.vx = rvx + relx + k * wx;
			piece.vy = rvy + rely + k * wy;
			piece.vz = relz + k * nzz;
		}
	}
}
function collideSolid(piece, box) {
	const r = pieceRadius(piece);
	const qx = Math.min(Math.max(piece.x, box.minX), box.maxX);
	const qy = Math.min(Math.max(piece.y, box.minY), box.maxY);
	const qz = Math.min(Math.max(piece.z, 0), box.height);
	let nx = piece.x - qx;
	let ny = piece.y - qy;
	let nz = piece.z - qz;
	let dist = Math.hypot(nx, ny, nz);
	if (dist >= r) return;
	if (dist < 1e-9) {
		const left = piece.x - box.minX;
		const right = box.maxX - piece.x;
		const back = piece.y - box.minY;
		const front = box.maxY - piece.y;
		const m = Math.min(left, right, back, front);
		nx = m === left ? -1 : m === right ? 1 : 0;
		ny = m === back ? -1 : m === front ? 1 : 0;
		nz = 0;
		dist = -m;
	} else {
		nx /= dist;
		ny /= dist;
		nz /= dist;
	}
	const push = r - dist;
	piece.x += nx * push;
	piece.y += ny * push;
	piece.z += nz * push;
	const vn = piece.vx * nx + piece.vy * ny + piece.vz * nz;
	if (vn < 0) {
		const k = -(1 + OBSTACLE_RESTITUTION) * vn;
		piece.vx += k * nx;
		piece.vy += k * ny;
		piece.vz += k * nz;
	}
}
function collideElement(piece, solid) {
	const r = pieceRadius(piece);
	const contact = solidContact(solid, [
		piece.x,
		piece.y,
		piece.z
	], r);
	if (contact === null) return;
	const [nx, ny, nz] = contact.normal;
	const push = r - contact.distance;
	piece.x += nx * push;
	piece.y += ny * push;
	piece.z += nz * push;
	const vn = piece.vx * nx + piece.vy * ny + piece.vz * nz;
	if (vn < 0) {
		const k = -(1 + solid.restitution) * vn;
		piece.vx += k * nx;
		piece.vy += k * ny;
		piece.vz += k * nz;
	}
}
function collidePieces(a, b) {
	const ra = pieceRadius(a);
	const rb = pieceRadius(b);
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const dz = b.z - a.z;
	const reach = ra + rb;
	if (Math.abs(dx) >= reach || Math.abs(dy) >= reach || Math.abs(dz) >= reach) return;
	const dist = Math.hypot(dx, dy, dz);
	if (dist >= reach) return;
	let nx;
	let ny;
	let nz;
	if (dist < 1e-9) {
		nx = 1;
		ny = 0;
		nz = 0;
	} else {
		nx = dx / dist;
		ny = dy / dist;
		nz = dz / dist;
	}
	const ma = pieceMass(a);
	const mb = pieceMass(b);
	const overlap = reach - dist;
	a.x -= nx * overlap * (mb / (ma + mb));
	a.y -= ny * overlap * (mb / (ma + mb));
	a.z -= nz * overlap * (mb / (ma + mb));
	b.x += nx * overlap * (ma / (ma + mb));
	b.y += ny * overlap * (ma / (ma + mb));
	b.z += nz * overlap * (ma / (ma + mb));
	const rvx = b.vx - a.vx;
	const rvy = b.vy - a.vy;
	const rvz = b.vz - a.vz;
	const vn = rvx * nx + rvy * ny + rvz * nz;
	if (vn >= 0) return;
	const invSum = 1 / ma + 1 / mb;
	const j = -(1 + PIECE_RESTITUTION) * vn / invSum;
	a.vx -= j * nx / ma;
	a.vy -= j * ny / ma;
	a.vz -= j * nz / ma;
	b.vx += j * nx / mb;
	b.vy += j * ny / mb;
	b.vz += j * nz / mb;
	const tx = rvx - vn * nx;
	const ty = rvy - vn * ny;
	const tz = rvz - vn * nz;
	const tLen = Math.hypot(tx, ty, tz);
	if (tLen > 1e-9) {
		const jt = Math.min(tLen / invSum, PIECE_FRICTION * j);
		const ux = tx / tLen;
		const uy = ty / tLen;
		const uz = tz / tLen;
		a.vx += jt * ux / ma;
		a.vy += jt * uy / ma;
		a.vz += jt * uz / ma;
		b.vx -= jt * ux / mb;
		b.vy -= jt * uy / mb;
		b.vz -= jt * uz / mb;
	}
}
function stepPieces(pieces, dt, half, solids, robot, elements = []) {
	const robots = robot === null ? [] : Array.isArray(robot) ? robot : [robot];
	if (pieces.length === 0 || dt <= 0) return;
	let fastest = 0;
	for (const p of pieces) fastest = Math.max(fastest, Math.hypot(p.vx, p.vy, p.vz));
	fastest += GRAVITY * dt;
	const steps = Math.min(MAX_STEPS, Math.max(1, Math.ceil(dt / MAX_SUBSTEP), Math.ceil(fastest * dt / MAX_TRAVEL)));
	const h = dt / steps;
	for (let step = 0; step < steps; step++) {
		for (const p of pieces) {
			const r = pieceRadius(p);
			if (!(p.z <= r + 1e-6 && p.vz === 0)) {
				p.vz -= GRAVITY * h;
				p.z += p.vz * h;
			}
			p.x += p.vx * h;
			p.y += p.vy * h;
			if (p.z <= r) {
				p.z = r;
				if (p.vz < -.3) p.vz = -p.vz * FLOOR_RESTITUTION;
				else p.vz = 0;
			}
			if (p.z <= r + 1e-6 && p.vz === 0) {
				const speed = Math.hypot(p.vx, p.vy);
				if (speed < REST_SPEED) {
					p.vx = 0;
					p.vy = 0;
				} else {
					const k = Math.max(0, speed - ROLLING_DECEL * h) / speed;
					p.vx *= k;
					p.vy *= k;
				}
			}
		}
		for (let iteration = 0; iteration < CONTACT_ITERATIONS; iteration++) {
			for (let i = 0; i < pieces.length; i++) for (let j = i + 1; j < pieces.length; j++) collidePieces(pieces[i], pieces[j]);
			for (const p of pieces) {
				for (const box of solids) collideSolid(p, box);
				for (const solid of elements) collideElement(p, solid);
				for (const body of robots) collideRobot(p, body);
				const r = pieceRadius(p);
				if (Math.abs(p.x) > half.x - r) {
					p.x = Math.sign(p.x) * (half.x - r);
					if (p.vx * Math.sign(p.x) > 0) p.vx = -p.vx * WALL_RESTITUTION;
				}
				if (Math.abs(p.y) > half.y - r) {
					p.y = Math.sign(p.y) * (half.y - r);
					if (p.vy * Math.sign(p.y) > 0) p.vy = -p.vy * WALL_RESTITUTION;
				}
				if (p.z < r) {
					p.z = r;
					if (p.vz < 0) p.vz = 0;
				}
			}
		}
	}
}
//#endregion
//#region src/shared/physics/TeleopWorld.ts
const IN$2 = .0254;
const DEG$1 = Math.PI / 180;
const HIVE_TILT = 30 * DEG$1;
const HIVE_PIVOT_HEIGHT_IN = 43.95;
const HIVE_PIVOT_X_IN = 12.75;
const BAR_MASS = 3;
const BAR_COM_ABOVE_PIVOT = 2.7;
const BAR_INERTIA = 2600;
const BAR_DAMPING_PER_SECOND = 1.2;
const INTEGRATION_STEP = .002;
const GRAVITY_IN = 386.09;
const GRAMS_PER_POUND = 453.592;
const POLLEN_GRAMS = GAME_PIECES.pollen.massGrams;
const NECTAR_GRAMS = GAME_PIECES.nectar.massGrams;
const POLLEN_LB = POLLEN_GRAMS / GRAMS_PER_POUND;
const NECTAR_LB = NECTAR_GRAMS / GRAMS_PER_POUND;
const CELL_NEAR_IN = 9.644;
const CELL_MOUTH_IN = 21.394;
const ROLL_FACTOR = 5 / 7;
const ROLL_DRAG_PER_SECOND = .6;
const SLIDE_MIN_TILT = 2 * DEG$1;
const ARRIVE_TIME = .35;
const SOLIDS = BIOBUZZ.obstacles.map((o) => ({
	minX: o.minX,
	maxX: o.maxX,
	minY: o.minY,
	maxY: o.maxY,
	height: o.height ?? 22 * IN$2
}));
const CELL_FLOOR_OFFSET_IN = -1.47;
const CELL_HALF_WIDTH_IN = 10.07;
const FIELD_HALF_IN = 72;
const FLOWER_ALONG_IN = 23.392;
const FLOWER_FROM_WALL_IN = 2.629;
const FLOWER_FOOT_ALONG_IN = 5.951;
const FLOWER_FOOT_DEEP_IN = 5.013;
const FLOWER_STACK_START_IN = 1.83;
const INTAKE_MOUTH_FORWARD_IN = 6.8;
const WEDGE_TIP_FORWARD_IN = 13.21;
const FLOWER_PICKUP_PERIOD = .4;
const HELD_QUEUE_IN = [
	[
		-.33,
		0,
		9.89
	],
	[
		.89,
		0,
		5.52
	],
	[
		3.04,
		0,
		3.32
	],
	[
		6.49,
		0,
		1.99
	]
];
const r4 = (v) => Math.round(v * 1e4) / 1e4;
const FLOWER_SITES = [
	[-69.371, -23.392],
	[-23.392, FIELD_HALF_IN - FLOWER_FROM_WALL_IN],
	[FIELD_HALF_IN - FLOWER_FROM_WALL_IN, FLOWER_ALONG_IN],
	[FLOWER_ALONG_IN, -69.371]
].map(([x, y]) => ({
	x: x * IN$2,
	y: y * IN$2,
	outward: Math.abs(x) > Math.abs(y) ? [-Math.sign(x), 0] : [0, -Math.sign(y)]
}));
const SLOT_PITCH_IN = 3;
const NECTAR_PITCH_IN = 3.8;
const SLOT_COLS = Math.floor(CELL_HALF_WIDTH_IN * 2 / SLOT_PITCH_IN);
const SLOT_ROWS = Math.floor((21.394 - CELL_NEAR_IN) / SLOT_PITCH_IN);
const COL_ORDER = [
	2,
	3,
	1,
	4,
	0,
	5
].filter((c) => c < SLOT_COLS);
function makeHive(alliance) {
	const angle = alliance === "red" ? -HIVE_TILT : HIVE_TILT;
	return {
		alliance,
		pivotX: (alliance === "red" ? -12.75 : HIVE_PIVOT_X_IN) * IN$2,
		angle,
		omega: 0,
		side: angle > 0 ? 1 : -1,
		tips: 0,
		pieces: []
	};
}
function slotInches(piece) {
	const radius = piece.kind === "nectar" ? 1.8 : 1.4;
	const side = piece.cell === "rear" ? 1 : -1;
	return {
		x: piece.xIn ?? (piece.col - (SLOT_COLS - 1) / 2) * SLOT_PITCH_IN,
		along: side * (CELL_NEAR_IN + radius + .2 + piece.row * SLOT_PITCH_IN + piece.slide),
		across: CELL_FLOOR_OFFSET_IN + radius + .2 + piece.layer * SLOT_PITCH_IN
	};
}
function settled(piece) {
	return piece.from === void 0 || piece.age >= ARRIVE_TIME;
}
function pieceField(hive, piece) {
	const slot = slotInches(piece);
	const c = Math.cos(hive.angle);
	const s = Math.sin(hive.angle);
	const at = [
		hive.pivotX + slot.x * IN$2,
		(slot.along * c - slot.across * s) * IN$2,
		(HIVE_PIVOT_HEIGHT_IN + slot.along * s + slot.across * c) * IN$2
	];
	if (settled(piece)) return at;
	const u = Math.pow(piece.age / ARRIVE_TIME, 1.6);
	const from = piece.from;
	return [
		from[0] + (at[0] - from[0]) * u,
		from[1] + (at[1] - from[1]) * u,
		from[2] + (at[2] - from[2]) * u
	];
}
var TeleopWorld = class {
	hives = [makeHive("red"), makeHive("blue")];
	free = [];
	flowers = [
		4,
		4,
		4,
		4
	];
	held = 4;
	nextFlowerTime = -Infinity;
	seed = 12345;
	random() {
		this.seed = this.seed * 1664525 + 1013904223 >>> 0;
		return this.seed / 4294967296;
	}
	constructor() {
		this.reset();
	}
	reset() {
		this.hives = [makeHive("red"), makeHive("blue")];
		this.flowers = [
			4,
			4,
			4,
			4
		];
		this.held = 4;
		this.nextFlowerTime = -Infinity;
		this.seed = 12345;
		this.free = [];
		for (let i = 0; i < 4; i++) {
			const x = (-70.6 + i * 2.8) * IN$2;
			const y = -70.6 * IN$2;
			this.addFloorPiece(x, y);
			this.addFloorPiece(-x, 1.7932399999999997);
		}
		for (const hive of this.hives) {
			const cell = this.upCellOf(hive);
			for (let i = 0; i < 3; i++) hive.pieces.push({
				kind: "nectar",
				cell,
				col: i,
				row: 0,
				layer: 0,
				xIn: (i - 1) * NECTAR_PITCH_IN,
				slide: 0,
				slideV: 0,
				age: 0
			});
		}
	}
	addFloorPiece(x, y) {
		this.free.push({
			x,
			y,
			z: POLLEN_RADIUS$1,
			vx: 0,
			vy: 0,
			vz: 0
		});
	}
	hive(alliance) {
		return this.hives[alliance === "red" ? 0 : 1];
	}
	upCellOf(hive) {
		return hive.angle > 0 ? "rear" : "audience";
	}
	hiveAngles() {
		return {
			red: this.hive("red").angle,
			blue: this.hive("blue").angle
		};
	}
	upCell(alliance) {
		return this.upCellOf(this.hive(alliance));
	}
	cellLoad(alliance, cell) {
		let pollen = 0;
		let nectar = 0;
		for (const piece of this.hive(alliance).pieces) {
			if (piece.cell !== cell) continue;
			if (piece.kind === "pollen") pollen++;
			else nectar++;
		}
		return {
			grams: pollen * POLLEN_GRAMS + nectar * NECTAR_GRAMS,
			pollen,
			nectar
		};
	}
	addToCell(alliance, cell, kind = "pollen", from) {
		const hive = this.hive(alliance);
		const inCell = hive.pieces.filter((p) => p.cell === cell);
		const taken = new Set(inCell.map((p) => p.layer * 1e3 + p.row * 10 + p.col));
		const nectarRows = new Set(inCell.filter((p) => p.kind === "nectar").map((p) => p.layer * 100 + p.row));
		for (let layer = 0; layer < 3; layer++) for (let row = 0; row < SLOT_ROWS; row++) {
			if (kind === "pollen" && nectarRows.has(layer * 100 + row)) continue;
			for (const col of COL_ORDER) {
				if (taken.has(layer * 1e3 + row * 10 + col)) continue;
				hive.pieces.push({
					kind,
					cell,
					col,
					row,
					layer,
					slide: 0,
					slideV: 0,
					from,
					age: 0
				});
				return true;
			}
		}
		return false;
	}
	update(dt, robot, intakeOn = false) {
		const body = robot === void 0 ? [] : [{
			...robot,
			wedgesSolid: !(intakeOn && this.held < 4)
		}];
		this.updateBodies(dt, body);
	}
	updateBodies(dt, bodies) {
		if (dt <= 0) return;
		for (const hive of this.hives) {
			this.updateHive(hive, dt);
			this.rollPieces(hive, dt);
		}
		stepPieces(this.free, dt, {
			x: FIELD_HALF_IN * IN$2,
			y: FIELD_HALF_IN * IN$2
		}, SOLIDS, bodies, hiveSolids(this.hiveAngles()));
	}
	rollPieces(hive, dt) {
		const tilt = Math.abs(hive.angle);
		const c = Math.cos(hive.angle);
		const s = Math.sin(hive.angle);
		const keep = [];
		for (const piece of hive.pieces) {
			if (!settled(piece)) {
				piece.age += dt;
				keep.push(piece);
				continue;
			}
			const side = piece.cell === "rear" ? 1 : -1;
			const downhill = -side * hive.angle;
			if (tilt > SLIDE_MIN_TILT || piece.slide > 0) {
				const accel = ROLL_FACTOR * GRAVITY_IN * Math.sin(downhill);
				if (tilt > SLIDE_MIN_TILT) piece.slideV += accel * dt;
				piece.slideV *= Math.max(0, 1 - ROLL_DRAG_PER_SECOND * dt);
				piece.slide += piece.slideV * dt;
				if (piece.slide <= 0) {
					piece.slide = 0;
					piece.slideV = Math.max(0, piece.slideV);
				}
			}
			const radius = piece.kind === "nectar" ? 1.8 : 1.4;
			const slot = slotInches(piece);
			if (Math.abs(slot.along) - radius > CELL_MOUTH_IN) {
				const at = pieceField(hive, piece);
				const speed = piece.slideV * IN$2;
				this.free.push({
					x: at[0],
					y: at[1],
					z: at[2],
					vx: (this.random() - .5) * .6,
					vy: side * c * speed * (.85 + .3 * this.random()),
					vz: side * s * speed,
					nectar: piece.kind === "nectar" ? hive.alliance : void 0
				});
				continue;
			}
			keep.push(piece);
		}
		hive.pieces = keep;
	}
	updateHive(hive, dt) {
		const steps = Math.max(1, Math.ceil(dt / INTEGRATION_STEP));
		const h = dt / steps;
		for (let i = 0; i < steps; i++) {
			let moment = 0;
			let inertia = 0;
			const c = Math.cos(hive.angle);
			const s = Math.sin(hive.angle);
			for (const piece of hive.pieces) {
				if (!settled(piece)) continue;
				const slot = slotInches(piece);
				const mass = piece.kind === "pollen" ? POLLEN_LB : NECTAR_LB;
				const y = slot.along * c - slot.across * s;
				const z = slot.along * s + slot.across * c;
				moment += mass * y;
				inertia += mass * (y * y + z * z);
			}
			const torque = BAR_MASS * GRAVITY_IN * BAR_COM_ABOVE_PIVOT * Math.sin(hive.angle) - GRAVITY_IN * moment;
			hive.omega += torque / (BAR_INERTIA + inertia) * h;
			hive.omega *= Math.max(0, 1 - BAR_DAMPING_PER_SECOND * h);
			hive.angle += hive.omega * h;
			if (Math.abs(hive.angle) > HIVE_TILT) {
				hive.angle = Math.sign(hive.angle) * HIVE_TILT;
				hive.omega = Math.sign(hive.angle) * hive.omega > 0 ? -.1 * hive.omega : hive.omega;
			}
		}
		const side = hive.angle > 0 ? 1 : -1;
		if (Math.abs(hive.angle) >= HIVE_TILT - 1e-6 && side !== hive.side && Math.abs(hive.omega) < .05) {
			hive.side = side;
			hive.tips++;
		}
	}
	intake(robot, now, holder = this) {
		const result = {
			floor: 0,
			flower: -1
		};
		if (holder.held >= 4) return result;
		const c = Math.cos(robot.heading);
		const s = Math.sin(robot.heading);
		const keep = [];
		for (const piece of this.free) {
			if (holder.held >= 4 || piece.nectar !== void 0 || piece.z > POLLEN_RADIUS$1 + .03) {
				keep.push(piece);
				continue;
			}
			const dx = piece.x - robot.x;
			const dy = piece.y - robot.y;
			const lx = (dx * c + dy * s) / IN$2;
			const ly = (-dx * s + dy * c) / IN$2;
			if (Math.abs(lx - INTAKE_MOUTH_FORWARD_IN) <= 2.4 && Math.abs(ly) <= 7.494999999999999) {
				holder.held++;
				result.floor++;
			} else keep.push(piece);
		}
		this.free = keep;
		if (holder.held < 4 && now >= holder.nextFlowerTime) {
			const tipX = robot.x + c * WEDGE_TIP_FORWARD_IN * IN$2;
			const tipY = robot.y + s * WEDGE_TIP_FORWARD_IN * IN$2;
			for (let i = 0; i < FLOWER_SITES.length; i++) {
				const site = FLOWER_SITES[i];
				if (this.flowers[i] <= 0) continue;
				const rx = tipX - site.x;
				const ry = tipY - site.y;
				const out = (rx * site.outward[0] + ry * site.outward[1]) / IN$2;
				const along = (-rx * site.outward[1] + ry * site.outward[0]) / IN$2;
				if (-(c * site.outward[0] + s * site.outward[1]) >= .85 && Math.abs(along) <= FLOWER_FOOT_ALONG_IN && out >= -2.629 && out <= FLOWER_FOOT_DEEP_IN - 2.5) {
					this.flowers[i]--;
					holder.held++;
					holder.nextFlowerTime = now + FLOWER_PICKUP_PERIOD;
					result.flower = i;
					break;
				}
			}
		}
		return result;
	}
	upCellCount(alliance) {
		const hive = this.hive(alliance);
		const up = this.upCellOf(hive);
		return hive.pieces.filter((p) => p.cell === up).length;
	}
	isTipping(alliance) {
		const hive = this.hive(alliance);
		return Math.abs(hive.angle) < HIVE_TILT - .5 * DEG$1 || Math.abs(hive.omega) > .05;
	}
	toSnapshot() {
		const f = [];
		for (const p of this.free) f.push(r4(p.x), r4(p.y), r4(p.z), r4(p.vx), r4(p.vy), r4(p.vz), p.nectar === void 0 ? 0 : p.nectar === "red" ? 1 : 2);
		return {
			h: this.hives.map((hive) => [
				r4(hive.angle),
				r4(hive.omega),
				hive.side,
				hive.tips,
				hive.pieces.map((p) => [
					p.kind === "pollen" ? 0 : 1,
					p.cell === "rear" ? 0 : 1,
					p.col,
					p.row,
					p.layer,
					p.xIn ?? NaN,
					r4(p.slide),
					r4(p.slideV),
					r4(p.age),
					...p.from === void 0 ? [] : p.from.map(r4)
				])
			]),
			f,
			fl: [...this.flowers],
			held: this.held,
			seed: this.seed
		};
	}
	applySnapshot(snap) {
		this.hives = snap.h.map(([angle, omega, side, tips, pieces], i) => ({
			alliance: i === 0 ? "red" : "blue",
			pivotX: (i === 0 ? -12.75 : HIVE_PIVOT_X_IN) * IN$2,
			angle,
			omega,
			side,
			tips,
			pieces: pieces.map((a) => ({
				kind: a[0] === 0 ? "pollen" : "nectar",
				cell: a[1] === 0 ? "rear" : "audience",
				col: a[2],
				row: a[3],
				layer: a[4],
				xIn: typeof a[5] === "number" && isFinite(a[5]) ? a[5] : void 0,
				slide: a[6],
				slideV: a[7],
				age: a[8],
				from: a.length >= 12 ? [
					a[9],
					a[10],
					a[11]
				] : void 0
			}))
		}));
		this.free = [];
		for (let i = 0; i + 6 < snap.f.length; i += 7) {
			const kind = snap.f[i + 6];
			this.free.push({
				x: snap.f[i],
				y: snap.f[i + 1],
				z: snap.f[i + 2],
				vx: snap.f[i + 3],
				vy: snap.f[i + 4],
				vz: snap.f[i + 5],
				nectar: kind === 1 ? "red" : kind === 2 ? "blue" : void 0
			});
		}
		this.flowers = [...snap.fl];
		this.held = snap.held;
		this.seed = snap.seed;
	}
	pollenLog() {
		const out = [];
		for (const piece of this.free) if (piece.nectar === void 0) out.push(simToLogTranslation([
			piece.x,
			piece.y,
			piece.z
		]));
		FLOWER_SITES.forEach((site, i) => {
			for (let k = 0; k < this.flowers[i]; k++) out.push(simToLogTranslation([
				site.x,
				site.y,
				(FLOWER_STACK_START_IN + k * 2.8) * IN$2
			]));
		});
		for (const hive of this.hives) for (const piece of hive.pieces) if (piece.kind === "pollen") out.push(simToLogTranslation(pieceField(hive, piece)));
		return out;
	}
	nectarLog(alliance) {
		const hive = this.hive(alliance);
		const out = hive.pieces.filter((p) => p.kind === "nectar").map((p) => simToLogTranslation(pieceField(hive, p)));
		for (const piece of this.free) if (piece.nectar === alliance) out.push(simToLogTranslation([
			piece.x,
			piece.y,
			piece.z
		]));
		return out;
	}
	heldLog(robot, held = this.held) {
		const c = Math.cos(robot.heading);
		const s = Math.sin(robot.heading);
		const out = [];
		for (let i = 0; i < Math.min(held, HELD_QUEUE_IN.length); i++) {
			const [fx, fy, fz] = HELD_QUEUE_IN[i];
			out.push(simToLogTranslation([
				robot.x + (fx * c - fy * s) * IN$2,
				robot.y + (fx * s + fy * c) * IN$2,
				fz * IN$2
			]));
		}
		return out;
	}
	hivePose(alliance) {
		const hive = this.hive(alliance);
		const translation = simToLogTranslation([
			hive.pivotX,
			0,
			HIVE_PIVOT_HEIGHT_IN * IN$2
		]);
		const half = hive.angle / 2;
		return {
			translation,
			quaternion: [
				Math.cos(half),
				0,
				Math.sin(half),
				0
			]
		};
	}
};
//#endregion
//#region src/shared/physics/BotBrain.ts
const IN$1 = .0254;
const HALF = FTC_FIELD.halfX;
const CELL = .08;
const N = Math.ceil(2 * HALF / CELL);
const INFLATE = .27;
const WALL_INFLATE = .215;
const MOUTH_FORWARD = 6.8 * IN$1;
const FLOWER_STANDOFF = 13.7 * IN$1;
const CRUISE = 1.25;
const DECEL = 2.4;
const MATCH_CELL_POINTS = 2;
const IDLE = {
	x: 0,
	y: 0,
	turn: 0,
	fieldCentric: true,
	intake: false,
	reverse: false,
	shoot: false,
	clear: "none"
};
function wrap$1(a) {
	return Math.atan2(Math.sin(a), Math.cos(a));
}
let staticBlocked = null;
function cellCenter(i) {
	return -HALF + (i + .5) * CELL;
}
function toCell(v) {
	return Math.max(0, Math.min(N - 1, Math.floor((v + HALF) / CELL)));
}
function blockedGrid() {
	if (staticBlocked !== null) return staticBlocked;
	const grid = new Uint8Array(N * N);
	for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
		const x = cellCenter(i);
		const y = cellCenter(j);
		let blocked = Math.abs(x) > HALF - WALL_INFLATE || Math.abs(y) > HALF - WALL_INFLATE;
		for (const o of BIOBUZZ.obstacles) if (x > o.minX - INFLATE && x < o.maxX + INFLATE && y > o.minY - INFLATE && y < o.maxY + INFLATE) blocked = true;
		grid[j * N + i] = blocked ? 1 : 0;
	}
	staticBlocked = grid;
	return grid;
}
function isBlocked(x, y) {
	return blockedGrid()[toCell(y) * N + toCell(x)] === 1;
}
function lineOfSight(ax, ay, bx, by) {
	const d = Math.hypot(bx - ax, by - ay);
	const steps = Math.max(1, Math.ceil(d / (CELL * .5)));
	for (let k = 1; k < steps; k++) {
		const t = k / steps;
		if (isBlocked(ax + (bx - ax) * t, ay + (by - ay) * t)) return false;
	}
	return true;
}
function nearestFree(x, y) {
	if (!isBlocked(x, y)) return [x, y];
	const ci = toCell(x);
	const cj = toCell(y);
	const grid = blockedGrid();
	for (let r = 1; r < N; r++) {
		let best = null;
		let bestD = Infinity;
		for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
			if (i < 0 || j < 0 || i >= N || j >= N) continue;
			if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || grid[j * N + i] === 1) continue;
			const d = Math.hypot(cellCenter(i) - x, cellCenter(j) - y);
			if (d < bestD) {
				bestD = d;
				best = [cellCenter(i), cellCenter(j)];
			}
		}
		if (best !== null) return best;
	}
	return [x, y];
}
function planPath(ax, ay, bx, by, avoid = []) {
	const grid = blockedGrid();
	const [sx, sy] = nearestFree(ax, ay);
	const [gx, gy] = nearestFree(bx, by);
	const start = toCell(sy) * N + toCell(sx);
	const goal = toCell(gy) * N + toCell(gx);
	const extra = new Float32Array(N * N);
	for (const r of avoid) {
		const ri = toCell(r.x);
		const rj = toCell(r.y);
		const reach = Math.ceil(.5 / CELL);
		for (let j = rj - reach; j <= rj + reach; j++) for (let i = ri - reach; i <= ri + reach; i++) {
			if (i < 0 || j < 0 || i >= N || j >= N) continue;
			const d = Math.hypot(cellCenter(i) - r.x, cellCenter(j) - r.y);
			if (d < .5) extra[j * N + i] += (.5 - d) * 40;
		}
	}
	const g = new Float32Array(N * N).fill(Infinity);
	const came = new Int32Array(N * N).fill(-1);
	const closed = new Uint8Array(N * N);
	const heap = [];
	const push = (f, k) => {
		heap.push([f, k]);
		let c = heap.length - 1;
		while (c > 0) {
			const p = c - 1 >> 1;
			if (heap[p][0] <= heap[c][0]) break;
			[heap[p], heap[c]] = [heap[c], heap[p]];
			c = p;
		}
	};
	const pop = () => {
		const top = heap[0];
		const last = heap.pop();
		if (heap.length > 0) {
			heap[0] = last;
			let c = 0;
			for (;;) {
				const l = 2 * c + 1;
				const r = l + 1;
				let m = c;
				if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
				if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
				if (m === c) break;
				[heap[m], heap[c]] = [heap[c], heap[m]];
				c = m;
			}
		}
		return top;
	};
	const gi = goal % N;
	const gj = Math.floor(goal / N);
	const h = (k) => {
		const dx = Math.abs(k % N - gi);
		const dy = Math.abs(Math.floor(k / N) - gj);
		return (Math.max(dx, dy) + .4142 * Math.min(dx, dy)) * CELL;
	};
	g[start] = 0;
	push(h(start), start);
	while (heap.length > 0) {
		const [, k] = pop();
		if (closed[k]) continue;
		closed[k] = 1;
		if (k === goal) break;
		const ki = k % N;
		const kj = Math.floor(k / N);
		for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
			if (di === 0 && dj === 0) continue;
			const i = ki + di;
			const j = kj + dj;
			if (i < 0 || j < 0 || i >= N || j >= N) continue;
			const n = j * N + i;
			if (grid[n] === 1 || closed[n]) continue;
			if (di !== 0 && dj !== 0 && (grid[kj * N + i] === 1 || grid[j * N + ki] === 1)) continue;
			const cost = g[k] + (di !== 0 && dj !== 0 ? 1.4142 : 1) * CELL * (1 + extra[n]);
			if (cost < g[n]) {
				g[n] = cost;
				came[n] = k;
				push(cost + h(n), n);
			}
		}
	}
	if (came[goal] === -1 && goal !== start) return [[bx, by]];
	const cells = [];
	for (let k = goal; k !== -1 && k !== start; k = came[k]) cells.push([cellCenter(k % N), cellCenter(Math.floor(k / N))]);
	cells.reverse();
	const out = [];
	let from = [sx, sy];
	for (let k = 0; k < cells.length; k++) {
		const next = k + 1 < cells.length ? cells[k + 1] : null;
		if (next === null || !lineOfSight(from[0], from[1], next[0], next[1])) {
			out.push(cells[k]);
			from = cells[k];
		}
	}
	if (out.length > 0) out[out.length - 1] = [bx, by];
	else out.push([bx, by]);
	return out;
}
const ROBOT_HALF = 9 * IN$1;
function footprintClear(x, y, heading) {
	const c = Math.cos(heading);
	const s = Math.sin(heading);
	const corners = [
		[1, 1],
		[1, -1],
		[-1, -1],
		[-1, 1]
	].map(([a, b]) => [x + (a * c - b * s) * ROBOT_HALF, y + (a * s + b * c) * ROBOT_HALF]);
	if (corners.some((p) => Math.abs(p[0]) > HALF - .003 || Math.abs(p[1]) > HALF - .003)) return false;
	for (const o of BIOBUZZ.obstacles) {
		const axes = [
			[1, 0],
			[0, 1],
			[c, s],
			[-s, c]
		];
		const box = [
			[o.minX, o.minY],
			[o.maxX, o.minY],
			[o.maxX, o.maxY],
			[o.minX, o.maxY]
		];
		let separated = false;
		for (const [ax, ay] of axes) {
			const pa = corners.map((p) => p[0] * ax + p[1] * ay);
			const pb = box.map((p) => p[0] * ax + p[1] * ay);
			if (Math.max(...pa) <= Math.min(...pb) + .002 || Math.max(...pb) <= Math.min(...pa) + .002) {
				separated = true;
				break;
			}
		}
		if (!separated) return false;
	}
	return true;
}
function approachHeading(bx, by, fromX, fromY) {
	const reach = .18772;
	const direct = Math.atan2(by - fromY, bx - fromX);
	const tries = [direct];
	if (HALF - Math.abs(bx) < .3) tries.unshift(bx > 0 ? 0 : Math.PI);
	if (HALF - Math.abs(by) < .3) tries.unshift(by > 0 ? Math.PI / 2 : -Math.PI / 2);
	for (let k = 1; k <= 8; k++) tries.push(direct + k * Math.PI / 8, direct - k * Math.PI / 8);
	for (const h of tries) if (footprintClear(bx - Math.cos(h) * reach, by - Math.sin(h) * reach, h)) return h;
	return null;
}
const spotCache = /* @__PURE__ */ new Map();
let solveBudget = 0;
let solveBudgetFrame = -1;
function spotsFor(alliance, cell) {
	const key = alliance + ":" + cell;
	let spots = spotCache.get(key);
	if (spots !== void 0) return spots;
	spots = [];
	const mouth = cellMouth(alliance, cell);
	const nx0 = mouth.normal[0];
	const ny0 = mouth.normal[1];
	const nl = Math.hypot(nx0, ny0) || 1;
	const nx = nx0 / nl;
	const ny = ny0 / nl;
	for (let d = .45; d <= 2.3; d += .15) for (let l = -1.35; l <= 1.3500000010000002; l += .15) {
		const x = mouth.center[0] + nx * d - ny * l;
		const y = mouth.center[1] + ny * d + nx * l;
		if (Math.abs(x) > HALF - .25 || Math.abs(y) > HALF - .25 || isBlocked(x, y)) continue;
		spots.push({
			x,
			y,
			valid: null,
			good: 0
		});
	}
	spots.sort((a, b) => Math.hypot(a.x - mouth.center[0], a.y - mouth.center[1]) - Math.hypot(b.x - mouth.center[0], b.y - mouth.center[1]));
	spotCache.set(key, spots);
	return spots;
}
function refineSpots(match, alliance, spots, frame) {
	if (solveBudgetFrame !== frame) {
		solveBudgetFrame = frame;
		solveBudget = 3;
	}
	let changed = false;
	for (const spot of spots) {
		if (solveBudget <= 0) break;
		if (spot.valid !== null) continue;
		solveBudget--;
		const config = match.shotConfig(alliance);
		const heading = Math.atan2(config.target.y - spot.y, config.target.x - spot.x);
		spot.valid = computeSolution(config, makeDriveState(spot.x, spot.y, heading * 180 / Math.PI), match.shooting).valid;
		changed = true;
	}
	if (changed) for (const spot of spots) {
		if (!spot.valid) continue;
		spot.good = spots.filter((o) => o.valid && Math.hypot(o.x - spot.x, o.y - spot.y) < .24).length;
	}
}
var BotBrain = class {
	slot;
	claim = null;
	mode = "collect";
	target = null;
	targetUtility = 0;
	path = [];
	replanAt = 0;
	decideAt = 0;
	hesitateUntil = 0;
	blacklist = /* @__PURE__ */ new Map();
	history = [];
	stuckCount = 0;
	unstick = null;
	spotBadSince = -1;
	fireReadyAt = 0;
	contactSince = -1;
	frame = 0;
	seed;
	p;
	noise = {
		x: 0,
		y: 0,
		turn: 0
	};
	strafing = false;
	constructor(slot, seed) {
		this.slot = slot;
		this.seed = seed >>> 0 || 1;
		this.roll();
	}
	random() {
		this.seed = this.seed * 1664525 + 1013904223 >>> 0;
		return this.seed / 4294967296;
	}
	gauss() {
		const u = Math.max(1e-9, this.random());
		return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * this.random());
	}
	between(a, b) {
		return a + (b - a) * this.random();
	}
	roll() {
		const greedRoll = this.random();
		this.p = {
			pace: this.between(.76, 1),
			reaction: this.between(.15, .45),
			decisiveness: this.between(2.5, 7),
			stickiness: this.between(1.12, 1.5),
			greed: greedRoll < .3 ? 2 : greedRoll < .65 ? 3 : 4,
			flowerBias: this.between(.7, 1.5),
			range: this.between(.65, 1.9),
			shootOnMove: this.between(.2, .9),
			settle: this.between(.05, .45),
			defense: Math.pow(this.random(), 1.6),
			risk: this.between(.3, 1),
			strafe: this.random(),
			wobble: this.between(.03, .13),
			side: this.between(-1, 1),
			parkMargin: this.between(1, 6),
			lookahead: this.between(.3, .6)
		};
	}
	reset() {
		this.target = null;
		this.path = [];
		this.claim = null;
		this.mode = "collect";
		this.blacklist.clear();
		this.history = [];
		this.unstick = null;
		this.stuckCount = 0;
		this.decideAt = 0;
		this.roll();
	}
	think(match, robot, dt) {
		this.frame++;
		const t = match.time;
		const s = robot.state;
		if (match.phase === "transition" || match.phase === "post" || match.phase === "pregame") return { ...IDLE };
		const tau = .6;
		const k = Math.min(1, dt / tau);
		const sd = Math.sqrt(Math.max(dt, 1e-4) / tau);
		this.noise.x += -this.noise.x * k + this.p.wobble * sd * this.gauss();
		this.noise.y += -this.noise.y * k + this.p.wobble * sd * this.gauss();
		this.noise.turn += -this.noise.turn * k + this.p.wobble * 1.5 * sd * this.gauss();
		this.history.push({
			x: s.x,
			y: s.y,
			h: s.heading,
			t
		});
		while (this.history.length > 0 && t - this.history[0].t > 1.3) this.history.shift();
		if (this.unstick !== null) {
			if (t < this.unstick.until) return {
				...IDLE,
				x: this.unstick.vx,
				y: this.unstick.vy,
				turn: this.unstick.turn
			};
			this.unstick = null;
			this.path = [];
		}
		if (t >= this.decideAt || this.target === null || this.targetGone(match, robot)) this.decide(match, robot);
		let out;
		const target = this.target;
		if (target === null) out = this.wander(match, robot);
		else if (target.kind === "park") out = this.park(match, robot, target);
		else if (target.kind === "spot") out = this.score(match, robot, target);
		else if (target.kind === "defend") out = this.defend(match, robot, target);
		else if (target.kind === "flower") out = this.flower(match, robot, target);
		else out = this.ball(match, robot, target);
		if (t < this.hesitateUntil) out = {
			...out,
			x: out.x * .35,
			y: out.y * .35,
			shoot: false
		};
		const wanted = Math.hypot(out.x, out.y);
		const first = this.history[0];
		const moved = first === void 0 ? Infinity : Math.hypot(s.x - first.x, s.y - first.y);
		const turned = first === void 0 ? Infinity : Math.abs(wrap$1(s.heading - first.h));
		if (first !== void 0 && t - first.t > 1.1 && (wanted > .3 && moved < .07 || Math.abs(out.turn) > .6 && turned < .12 && moved < .07)) {
			this.startUnstick(match, robot);
			const u = this.unstick;
			return {
				...IDLE,
				x: u.vx,
				y: u.vy,
				turn: u.turn
			};
		}
		return out;
	}
	others(match, robot) {
		return match.robots.filter((r) => r.slot !== robot.slot);
	}
	blacklisted(key, t) {
		const until = this.blacklist.get(key);
		return until !== void 0 && until > t;
	}
	ballKey(x, y) {
		return "b" + Math.round(x * 6) + "," + Math.round(y * 6);
	}
	spotKey(x, y) {
		return "s" + Math.round(x * 10) + "," + Math.round(y * 10);
	}
	allowed(match, robot, x) {
		if (match.phase !== "auto") return true;
		return robot.alliance === "red" ? x < -.05 : x > .05;
	}
	remaining(match) {
		return match.phase === "auto" ? match.autoRemaining() : match.teleopRemaining();
	}
	travel(robot, x, y) {
		return Math.hypot(x - robot.state.x, y - robot.state.y) * 1.25 / (CRUISE * this.p.pace) + .3;
	}
	sideBias(robot, y) {
		const favourite = this.p.side * 1.1 * (robot.alliance === "red" ? 1 : -1);
		return Math.exp(-((y - favourite) * (y - favourite)) / 2.2);
	}
	targetGone(match, robot) {
		const target = this.target;
		if (target === null) return true;
		if (target.kind === "flower") return match.world.flowers[target.index] <= 0 || robot.held >= 4;
		if (target.kind === "ball") {
			if (robot.held >= 4) return true;
			const near = match.world.free.find((p) => p.nectar === void 0 && p.z <= POLLEN_RADIUS$1 + .03 && Math.hypot(p.x - target.x, p.y - target.y) < .2);
			if (near === void 0) return true;
			target.x = near.x + near.vx * .3;
			target.y = near.y + near.vy * .3;
			return false;
		}
		if (target.kind === "miss") return match.shots.find((sh) => sh.id === target.shot) === void 0;
		if (target.kind === "spot") return robot.held === 0;
		if (target.kind === "defend") {
			const opp = match.robot(target.slot);
			return opp === void 0 || opp.held === 0 || match.time - target.since > 6;
		}
		return false;
	}
	decide(match, robot) {
		const t = match.time;
		this.decideAt = t + this.between(.35, .75);
		const options = this.options(match, robot);
		if (options.length === 0) {
			this.setTarget(null, 0, t);
			return;
		}
		const forced = options.find((o) => o.utility === Infinity);
		if (forced !== void 0) {
			if (this.target?.kind !== forced.target.kind) this.setTarget(forced.target, Infinity, t);
			return;
		}
		const current = this.target === null ? null : options.find((o) => this.sameTarget(o.target, this.target));
		const best = Math.max(...options.map((o) => o.utility));
		const weights = options.map((o) => Math.exp(this.p.decisiveness * (o.utility / best - 1)));
		const total = weights.reduce((a, b) => a + b, 0);
		let pick = this.random() * total;
		let chosen = options[0];
		for (let i = 0; i < options.length; i++) {
			pick -= weights[i];
			if (pick <= 0) {
				chosen = options[i];
				break;
			}
		}
		if (current !== void 0 && current !== null) {
			if (chosen.utility < current.utility * this.p.stickiness || this.sameTarget(chosen.target, current.target)) {
				this.targetUtility = current.utility;
				return;
			}
		}
		this.setTarget(chosen.target, chosen.utility, t);
	}
	sameTarget(a, b) {
		if (a.kind !== b.kind) return false;
		if (a.kind === "flower" && b.kind === "flower") return a.index === b.index;
		if (a.kind === "defend" && b.kind === "defend") return a.slot === b.slot;
		if (a.kind === "miss" && b.kind === "miss") return a.shot === b.shot;
		if ("x" in a && "x" in b) return Math.hypot(a.x - b.x, a.y - b.y) < .25;
		return false;
	}
	setTarget(target, utility, t) {
		const changed = target === null || this.target === null || !this.sameTarget(target, this.target);
		this.target = target;
		this.targetUtility = utility;
		if (changed) {
			this.path = [];
			this.stuckCount = 0;
			this.spotBadSince = -1;
			this.fireReadyAt = 0;
			this.strafing = this.random() < this.p.strafe;
			if (target !== null) this.hesitateUntil = t + this.p.reaction;
		}
		this.mode = target === null ? "collect" : target.kind === "spot" ? "score" : target.kind === "park" ? "park" : target.kind === "defend" ? "defend" : "collect";
	}
	options(match, robot) {
		const t = match.time;
		const s = robot.state;
		const out = [];
		const others = this.others(match, robot);
		const opponents = others.filter((o) => o.alliance !== robot.alliance);
		const claims = others.filter((r) => r.alliance === robot.alliance && r.brain?.claim).map((r) => r.brain.claim);
		const claimed = (x, y) => claims.some((c) => Math.hypot(c.x - x, c.y - y) < .35);
		const crowd = (x, y) => {
			let penalty = 0;
			for (const o of others) if (Math.hypot(o.state.x - x, o.state.y - y) < .5) penalty += o.alliance === robot.alliance ? 5 : 2.5 * (1.3 - this.p.risk);
			return penalty;
		};
		const [px, py] = this.parkSpot(match, robot);
		const toPark = this.travel(robot, px, py) + 1;
		const left = this.remaining(match);
		if (left < toPark + this.p.parkMargin) {
			out.push({
				target: {
					kind: "park",
					x: px,
					y: py,
					since: t
				},
				utility: Infinity
			});
			return out;
		}
		const room = 4 - robot.held;
		if (robot.held > 0) {
			const spot = this.pickSpot(match, robot);
			if (spot !== null) {
				const time = this.travel(robot, spot.x, spot.y) + robot.held * .35 + this.p.settle;
				let utility = robot.held * MATCH_CELL_POINTS * .8 / time;
				if (room === 0) utility = Infinity;
				else if (robot.held >= this.p.greed) utility *= 2.2;
				else utility *= .45;
				if (left < time + 12) utility *= 3;
				out.push({
					target: {
						kind: "spot",
						x: spot.x,
						y: spot.y,
						since: t
					},
					utility
				});
			}
		}
		if (room > 0) {
			const ownGarden = BIOBUZZ.zones.find((z) => z.kind === "garden" && z.alliance === robot.alliance);
			const theirGarden = BIOBUZZ.zones.find((z) => z.kind === "garden" && z.alliance !== robot.alliance);
			const inZone = (z, x, y) => x >= z.minX - .05 && x <= z.maxX + .05 && y >= z.minY - .05 && y <= z.maxY + .05;
			for (const p of match.world.free) {
				if (p.nectar !== void 0 || p.z > POLLEN_RADIUS$1 + .03) continue;
				const bx = p.x + p.vx * .4;
				const by = p.y + p.vy * .4;
				if (!this.allowed(match, robot, bx) || this.blacklisted(this.ballKey(p.x, p.y), t) || claimed(bx, by)) continue;
				if (BIOBUZZ.obstacles.some((o) => bx > o.minX - .06 && bx < o.maxX + .06 && by > o.minY - .06 && by < o.maxY + .06)) continue;
				const face = approachHeading(bx, by, s.x, s.y);
				if (face === null) continue;
				let balls = 1;
				for (const q of match.world.free) if (q !== p && q.nectar === void 0 && Math.hypot(q.x - p.x, q.y - p.y) < .3) balls += .5;
				balls = Math.min(balls, room);
				if (inZone(ownGarden, p.x, p.y)) balls *= .3;
				else if (inZone(theirGarden, p.x, p.y)) balls *= 1.4;
				const time = this.travel(robot, bx, by) + .5 + crowd(bx, by);
				const utility = balls * MATCH_CELL_POINTS / time * (.75 + .5 * this.sideBias(robot, by));
				out.push({
					target: {
						kind: "ball",
						x: bx,
						y: by,
						since: t,
						face
					},
					utility
				});
			}
			FLOWER_SITES.forEach((site, index) => {
				const stock = match.world.flowers[index];
				if (stock <= 0 || !this.allowed(match, robot, site.x) || this.blacklisted("f" + index, t)) return;
				const x = site.x + site.outward[0] * FLOWER_STANDOFF;
				const y = site.y + site.outward[1] * FLOWER_STANDOFF;
				if (claimed(x, y)) return;
				const balls = Math.min(stock, room);
				const time = this.travel(robot, x, y) + 1 + .45 * balls + crowd(x, y);
				const utility = balls * MATCH_CELL_POINTS * this.p.flowerBias / time * (.75 + .5 * this.sideBias(robot, y));
				out.push({
					target: {
						kind: "flower",
						index,
						since: t
					},
					utility
				});
			});
			for (const shot of match.shots) {
				if (shot.hit || shot.revealed) continue;
				const eta = (shot.path[shot.path.length - 4] ?? 0) - (t - shot.fireTime);
				const [fx, fy] = shot.final;
				if (eta <= 0 || Math.abs(fx) > HALF - .1 || Math.abs(fy) > HALF - .1 || claimed(fx, fy)) continue;
				if (approachHeading(fx, fy, s.x, s.y) === null) continue;
				const time = Math.max(this.travel(robot, fx, fy), eta) + .5 + crowd(fx, fy);
				out.push({
					target: {
						kind: "miss",
						shot: shot.id,
						x: fx,
						y: fy,
						since: t
					},
					utility: MATCH_CELL_POINTS * .9 / time
				});
			}
		}
		if (this.p.defense > .35 && robot.held <= 1 && match.phase === "teleop") for (const opp of opponents) {
			if (opp.held < 2) continue;
			const mouth = cellMouth(opp.alliance, match.world.upCell(opp.alliance));
			if (Math.hypot(opp.state.x - mouth.center[0], opp.state.y - mouth.center[1]) > 2.2) continue;
			const time = this.travel(robot, opp.state.x, opp.state.y) + 2;
			const utility = this.p.defense * opp.held * MATCH_CELL_POINTS * .6 / time;
			out.push({
				target: {
					kind: "defend",
					slot: opp.slot,
					since: t
				},
				utility
			});
		}
		return out;
	}
	flower(match, robot, target) {
		const t = match.time;
		const s = robot.state;
		const site = FLOWER_SITES[target.index];
		const face = Math.atan2(-site.outward[1], -site.outward[0]);
		const gx = site.x + site.outward[0] * FLOWER_STANDOFF;
		const gy = site.y + site.outward[1] * FLOWER_STANDOFF;
		this.claim = {
			x: gx,
			y: gy
		};
		if (t - target.since > 9) {
			this.blacklist.set("f" + target.index, t + 8);
			this.setTarget(null, 0, t);
			return { ...IDLE };
		}
		const dist = Math.hypot(gx - s.x, gy - s.y);
		const approach = [gx + site.outward[0] * .3, gy + site.outward[1] * .3];
		if (dist > .45) return {
			...this.driveTo(match, robot, approach[0], approach[1], face, 1),
			intake: dist < .9
		};
		const headingErr = Math.abs(wrap$1(face - s.heading));
		return {
			...this.driveTo(match, robot, gx, gy, face, headingErr > .35 ? .15 : .45, true),
			intake: true
		};
	}
	ball(match, robot, target) {
		const t = match.time;
		const s = robot.state;
		const bx = target.x;
		const by = target.y;
		this.claim = {
			x: bx,
			y: by
		};
		if (t - target.since > 7) {
			if (target.kind === "ball") this.blacklist.set(this.ballKey(bx, by), t + 10);
			this.setTarget(null, 0, t);
			return { ...IDLE };
		}
		const far = Math.hypot(bx - s.x, by - s.y) > .6;
		const prev = target.kind === "ball" ? target.face : Math.atan2(by - s.y, bx - s.x);
		const face = far ? approachHeading(bx, by, s.x, s.y) ?? prev : prev;
		if (target.kind === "ball") target.face = face;
		const ux = Math.cos(face);
		const uy = Math.sin(face);
		const dist = Math.hypot(bx - s.x, by - s.y);
		if (dist > .6) {
			const stand = target.kind === "miss" ? .6 : .42;
			return {
				...this.driveTo(match, robot, bx - ux * stand, by - uy * stand, Math.atan2(by - s.y, bx - s.x), 1),
				intake: dist < 1
			};
		}
		const mx = s.x + Math.cos(s.heading) * MOUTH_FORWARD;
		const my = s.y + Math.sin(s.heading) * MOUTH_FORWARD;
		const speed = Math.abs(wrap$1(face - s.heading)) > .5 ? .2 : .75;
		return {
			...this.driveTo(match, robot, s.x + (bx - mx), s.y + (by - my), face, speed, true),
			intake: true
		};
	}
	pickSpot(match, robot) {
		const t = match.time;
		const cell = match.world.upCell(robot.alliance);
		const spots = spotsFor(robot.alliance, cell);
		refineSpots(match, robot.alliance, spots, this.frame);
		const mouth = cellMouth(robot.alliance, cell);
		const others = this.others(match, robot);
		const current = this.target;
		if (current?.kind === "spot") {
			const same = spots.find((sp) => sp.valid === true && Math.hypot(sp.x - current.x, sp.y - current.y) < .05);
			if (same !== void 0 && !others.some((o) => Math.hypot(o.state.x - same.x, o.state.y - same.y) < .4)) return same;
		}
		const scored = [];
		for (const spot of spots) {
			if (spot.valid !== true || !this.allowed(match, robot, spot.x) || this.blacklisted(this.spotKey(spot.x, spot.y), t)) continue;
			const range = Math.hypot(spot.x - mouth.center[0], spot.y - mouth.center[1]);
			let cost = this.travel(robot, spot.x, spot.y) + Math.abs(range - this.p.range) * 1.4 - .08 * spot.good;
			for (const o of others) {
				if (Math.hypot(o.state.x - spot.x, o.state.y - spot.y) < .55) cost += 3;
				const claim = o.alliance === robot.alliance ? o.brain?.claim : null;
				if (claim && Math.hypot(claim.x - spot.x, claim.y - spot.y) < .5) cost += 2;
			}
			scored.push({
				spot,
				cost
			});
		}
		if (scored.length === 0) {
			const nl = Math.hypot(mouth.normal[0], mouth.normal[1]) || 1;
			const r = Math.min(1.6, Math.max(.8, this.p.range));
			return {
				x: mouth.center[0] + mouth.normal[0] / nl * r,
				y: mouth.center[1] + mouth.normal[1] / nl * r,
				valid: null,
				good: 0
			};
		}
		scored.sort((a, b) => a.cost - b.cost);
		const top = scored.slice(0, 5);
		const weights = top.map((e) => Math.exp(-(e.cost - top[0].cost) * this.p.decisiveness * .6));
		let pick = this.random() * weights.reduce((a, b) => a + b, 0);
		for (let i = 0; i < top.length; i++) {
			pick -= weights[i];
			if (pick <= 0) return top[i].spot;
		}
		return top[0].spot;
	}
	score(match, robot, target) {
		const t = match.time;
		const s = robot.state;
		const config = match.shotConfig(robot.alliance);
		const faceTarget = Math.atan2(config.target.y - s.y, config.target.x - s.x);
		this.claim = {
			x: target.x,
			y: target.y
		};
		const dist = Math.hypot(target.x - s.x, target.y - s.y);
		const face = this.strafing || dist < .6 ? faceTarget : null;
		const out = this.driveTo(match, robot, target.x, target.y, face, 1);
		const speed = Math.hypot(s.vx, s.vy);
		const tipping = match.world.isTipping(robot.alliance);
		let shoot = false;
		if (robot.solution.valid && speed < this.p.shootOnMove && !tipping) {
			if (this.fireReadyAt === 0) this.fireReadyAt = t + this.p.settle;
			shoot = t >= this.fireReadyAt;
		} else this.fireReadyAt = 0;
		if (dist < .15 && !robot.solution.valid && !tipping) {
			if (this.spotBadSince < 0) this.spotBadSince = t;
			if (t - this.spotBadSince > 1.2) {
				this.blacklist.set(this.spotKey(target.x, target.y), t + 15);
				this.setTarget(null, 0, t);
				this.decideAt = t;
			}
		} else this.spotBadSince = -1;
		if (shoot && dist < .3) return {
			...out,
			x: out.x * .3,
			y: out.y * .3,
			shoot: true
		};
		return {
			...out,
			shoot
		};
	}
	defend(match, robot, target) {
		const t = match.time;
		const opp = match.robot(target.slot);
		if (opp === void 0) {
			this.setTarget(null, 0, t);
			return { ...IDLE };
		}
		const mouth = cellMouth(opp.alliance, match.world.upCell(opp.alliance));
		const dx = mouth.center[0] - opp.state.x;
		const dy = mouth.center[1] - opp.state.y;
		const d = Math.hypot(dx, dy) || 1;
		const gx = opp.state.x + dx / d * .5;
		const gy = opp.state.y + dy / d * .5;
		this.claim = null;
		if (Math.hypot(opp.state.x - robot.state.x, opp.state.y - robot.state.y) < .52) {
			if (this.contactSince < 0) this.contactSince = t;
			if (t - this.contactSince > 1.6) {
				this.contactSince = -1;
				this.setTarget(null, 0, t);
				this.decideAt = t + 1.2;
				const ax = robot.state.x - opp.state.x;
				const ay = robot.state.y - opp.state.y;
				const l = Math.hypot(ax, ay) || 1;
				this.unstick = {
					until: t + .8,
					vx: ax / l * .8,
					vy: ay / l * .8,
					turn: 0
				};
				return { ...IDLE };
			}
		} else this.contactSince = -1;
		return this.driveTo(match, robot, gx, gy, Math.atan2(opp.state.y - robot.state.y, opp.state.x - robot.state.x), 1, false, true);
	}
	parkSpot(match, robot) {
		const zone = BIOBUZZ.zones.find((z) => z.kind === "loading" && z.alliance === robot.alliance);
		const cy = (zone.minY + zone.maxY) / 2;
		const x = robot.alliance === "red" ? -HALF + 15.5 * IN$1 : HALF - 15.5 * IN$1;
		const mates = match.robots.filter((r) => r.alliance === robot.alliance).sort((a, b) => a.slot - b.slot);
		const index = mates.findIndex((r) => r.slot === robot.slot);
		const spots = [[x, cy - 10 * IN$1], [x, cy + 10 * IN$1]];
		const other = mates.find((r) => r.slot !== robot.slot);
		if (other !== void 0 && !other.bot) return Math.hypot(other.state.x - spots[0][0], other.state.y - spots[0][1]) < Math.hypot(other.state.x - spots[1][0], other.state.y - spots[1][1]) ? spots[1] : spots[0];
		return spots[Math.max(0, index) % 2];
	}
	park(match, robot, target) {
		this.claim = {
			x: target.x,
			y: target.y
		};
		const s = robot.state;
		const out = this.driveTo(match, robot, target.x, target.y, robot.alliance === "red" ? 0 : Math.PI, .95);
		const shoot = robot.held > 0 && robot.solution.valid && Math.hypot(s.vx, s.vy) < this.p.shootOnMove + .2 && !match.world.isTipping(robot.alliance);
		return {
			...out,
			shoot
		};
	}
	wander(match, robot) {
		this.claim = null;
		const hx = (robot.alliance === "red" ? -1 : 1) * .7;
		const hy = this.p.side * 1 * (robot.alliance === "red" ? 1 : -1);
		return this.driveTo(match, robot, hx, hy, null, .5);
	}
	driveTo(match, robot, gx, gy, face, speedScale, direct = false, aggressive = false) {
		const t = match.time;
		const s = robot.state;
		const others = this.others(match, robot);
		const goalDist = Math.hypot(gx - s.x, gy - s.y);
		let wx = gx;
		let wy = gy;
		let remaining = goalDist;
		if (!direct && goalDist > .15 && !lineOfSight(s.x, s.y, gx, gy)) {
			const last = this.path[this.path.length - 1];
			if (last === void 0 || Math.hypot(last[0] - gx, last[1] - gy) > .15 || t >= this.replanAt) {
				const raw = planPath(s.x, s.y, gx, gy, others.map((o) => ({
					x: o.state.x,
					y: o.state.y
				})));
				this.path = smoothPath([[s.x, s.y], ...raw]);
				this.replanAt = t + this.between(.45, .8);
			}
			const look = this.p.lookahead + .25 * Math.hypot(s.vx, s.vy);
			let closest = 0;
			let best = Infinity;
			for (let i = 0; i < this.path.length; i++) {
				const d = Math.hypot(this.path[i][0] - s.x, this.path[i][1] - s.y);
				if (d < best) {
					best = d;
					closest = i;
				}
			}
			this.path = this.path.slice(closest);
			let acc = 0;
			[wx, wy] = this.path[this.path.length - 1];
			for (let i = 1; i < this.path.length; i++) {
				const seg = Math.hypot(this.path[i][0] - this.path[i - 1][0], this.path[i][1] - this.path[i - 1][1]);
				if (acc + seg >= look) {
					const f = (look - acc) / (seg || 1);
					wx = this.path[i - 1][0] + (this.path[i][0] - this.path[i - 1][0]) * f;
					wy = this.path[i - 1][1] + (this.path[i][1] - this.path[i - 1][1]) * f;
					break;
				}
				acc += seg;
			}
			remaining = 0;
			for (let i = 1; i < this.path.length; i++) remaining += Math.hypot(this.path[i][0] - this.path[i - 1][0], this.path[i][1] - this.path[i - 1][1]);
			remaining += best;
		} else this.path = [];
		const vmax = Math.max(.1, effectiveMaxSpeed(robot.drivetrain, s.batteryVolts));
		let dx = wx - s.x;
		let dy = wy - s.y;
		const leg = Math.hypot(dx, dy);
		let speed = Math.min(CRUISE * this.p.pace * speedScale, Math.sqrt(2 * DECEL * Math.max(0, remaining - .02)));
		if (remaining < .02) speed = 0;
		const v = Math.hypot(s.vx, s.vy);
		if (v > .2 && leg > 1e-6) {
			const cos = (s.vx * dx + s.vy * dy) / (v * leg);
			speed *= .55 + .45 * Math.max(0, cos);
		}
		let vx = leg > 1e-6 ? dx / leg * speed : 0;
		let vy = leg > 1e-6 ? dy / leg * speed : 0;
		vx += this.noise.x * (.3 + speed);
		vy += this.noise.y * (.3 + speed);
		for (const o of others) {
			if (aggressive && o.alliance !== robot.alliance) continue;
			const ox = o.state.x - s.x;
			const oy = o.state.y - s.y;
			const d = Math.hypot(ox, oy);
			if (d > .85 || d < 1e-6) continue;
			if ((ox * vx + oy * vy) / (d * (Math.hypot(vx, vy) || 1)) < .1 && d > .5) continue;
			const push = (.85 - d) / .85 * .9;
			const side = this.p.side >= 0 ? 1 : -1;
			vx += -ox / d * push * .6 + -oy / d * push * side * .5;
			vy += -oy / d * push * .6 + ox / d * push * side * .5;
		}
		dx = vx / vmax;
		dy = vy / vmax;
		const mag = Math.hypot(dx, dy);
		if (mag > 1) {
			dx /= mag;
			dy /= mag;
		}
		let want = face;
		if (want === null) want = Math.hypot(vx, vy) > .2 ? Math.atan2(vy, vx) : s.heading;
		const err = wrap$1(want - s.heading);
		const turnRate = robot.drivetrain.maxTurnRateDeg * Math.PI / 180;
		let turn = (2.6 * err - .18 * s.omega) / Math.max(.5, turnRate / 2) + this.noise.turn * .6;
		turn = Math.max(-1, Math.min(1, turn));
		if (face === null && !this.strafing && Math.abs(err) > 1) {
			dx *= .45;
			dy *= .45;
		}
		if (Math.abs(err) > 1.2 && goalDist < .5) {
			dx *= .4;
			dy *= .4;
		}
		return {
			...IDLE,
			x: dx,
			y: dy,
			turn,
			fieldCentric: true
		};
	}
	startUnstick(match, robot) {
		const s = robot.state;
		const t = match.time;
		this.stuckCount++;
		let ax = 0;
		let ay = 0;
		for (const o of this.others(match, robot)) {
			const d = Math.hypot(o.state.x - s.x, o.state.y - s.y);
			if (d < .7) {
				ax -= (o.state.x - s.x) / (d || 1);
				ay -= (o.state.y - s.y) / (d || 1);
			}
		}
		for (const o of BIOBUZZ.obstacles) {
			const cx = Math.max(o.minX, Math.min(o.maxX, s.x));
			const cy = Math.max(o.minY, Math.min(o.maxY, s.y));
			const d = Math.hypot(s.x - cx, s.y - cy);
			if (d < .45) {
				ax += (s.x - cx) / (d || 1);
				ay += (s.y - cy) / (d || 1);
			}
		}
		if (HALF - Math.abs(s.x) < .3) ax -= Math.sign(s.x);
		if (HALF - Math.abs(s.y) < .3) ay -= Math.sign(s.y);
		if (Math.hypot(ax, ay) < .001) {
			ax = -Math.cos(s.heading);
			ay = -Math.sin(s.heading);
		}
		const l = Math.hypot(ax, ay);
		const side = this.random() < .5 ? -1 : 1;
		const vx = ax / l * .8 + -ay / l * .35 * side;
		const vy = ay / l * .8 + ax / l * .35 * side;
		this.unstick = {
			until: t + .55 + .3 * this.random(),
			vx,
			vy,
			turn: side * .6
		};
		this.history = [];
		this.path = [];
		if (this.stuckCount >= 2 && this.target !== null) {
			const target = this.target;
			const key = target.kind === "ball" ? this.ballKey(target.x, target.y) : target.kind === "flower" ? "f" + target.index : target.kind === "spot" ? this.spotKey(target.x, target.y) : "";
			if (key !== "") this.blacklist.set(key, t + 8);
			this.setTarget(null, 0, t);
			this.decideAt = t + .3;
		}
	}
};
function smoothPath(points) {
	let path = points;
	for (let pass = 0; pass < 2; pass++) {
		if (path.length < 3) break;
		const next = [path[0]];
		for (let i = 0; i < path.length - 1; i++) {
			const [ax, ay] = path[i];
			const [bx, by] = path[i + 1];
			const q = [ax * .75 + bx * .25, ay * .75 + by * .25];
			const r = [ax * .25 + bx * .75, ay * .25 + by * .75];
			if (i > 0) next.push(isBlocked(q[0], q[1]) ? path[i] : q);
			if (i < path.length - 2) next.push(isBlocked(r[0], r[1]) ? path[i + 1] : r);
		}
		next.push(path[path.length - 1]);
		path = next;
	}
	return path;
}
//#endregion
//#region src/shared/physics/RobotCollisions.ts
const TWIST = 1.6;
function project(points, ax, ay) {
	let min = Infinity;
	let max = -Infinity;
	for (const p of points) {
		const d = p[0] * ax + p[1] * ay;
		if (d < min) min = d;
		if (d > max) max = d;
	}
	return [min, max];
}
function footprintOverlap(a, configA, b, configB) {
	const offA = configA.frameOffset ?? 0;
	const offB = configB.frameOffset ?? 0;
	const ra = Math.hypot(configA.length, configA.width) / 2;
	const rb = Math.hypot(configB.length, configB.width) / 2;
	const dx = b.x + offB * Math.cos(b.heading) - (a.x + offA * Math.cos(a.heading));
	const dy = b.y + offB * Math.sin(b.heading) - (a.y + offA * Math.sin(a.heading));
	if (dx * dx + dy * dy > (ra + rb) * (ra + rb)) return null;
	const ca = robotCorners(a, configA);
	const cb = robotCorners(b, configB);
	const axes = [
		[Math.cos(a.heading), Math.sin(a.heading)],
		[-Math.sin(a.heading), Math.cos(a.heading)],
		[Math.cos(b.heading), Math.sin(b.heading)],
		[-Math.sin(b.heading), Math.cos(b.heading)]
	];
	let best = null;
	for (const [ax, ay] of axes) {
		const [minA, maxA] = project(ca, ax, ay);
		const [minB, maxB] = project(cb, ax, ay);
		const overlap = Math.min(maxA, maxB) - Math.max(minA, minB);
		if (overlap <= 0) return null;
		if (best === null || overlap < best.depth) {
			const sign = dx * ax + dy * ay >= 0 ? 1 : -1;
			best = {
				nx: ax * sign,
				ny: ay * sign,
				depth: overlap
			};
		}
	}
	return best;
}
function contactPoint(a, configA, b, configB, nx, ny) {
	const ca = robotCorners(a, configA);
	const cb = robotCorners(b, configB);
	let pa = ca[0];
	let pb = cb[0];
	for (const p of ca) if (p[0] * nx + p[1] * ny > pa[0] * nx + pa[1] * ny) pa = p;
	for (const p of cb) if (p[0] * nx + p[1] * ny < pb[0] * nx + pb[1] * ny) pb = p;
	return [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2];
}
function resolveRobotContacts(states, configs) {
	const contacts = [];
	for (let i = 0; i < states.length; i++) for (let j = i + 1; j < states.length; j++) {
		const a = states[i];
		const b = states[j];
		const hit = footprintOverlap(a, configs[i], b, configs[j]);
		if (hit === null) continue;
		const { nx, ny, depth } = hit;
		contacts.push({
			a: i,
			b: j,
			nx,
			ny,
			depth
		});
		const p = contactPoint(a, configs[i], b, configs[j], nx, ny);
		const ra = [p[0] - a.x, p[1] - a.y];
		const rb = [p[0] - b.x, p[1] - b.y];
		const vax = a.vx - a.omega * ra[1];
		const vay = a.vy + a.omega * ra[0];
		const vbx = b.vx - b.omega * rb[1];
		const vby = b.vy + b.omega * rb[0];
		const vn = (vbx - vax) * nx + (vby - vay) * ny;
		let na = {
			...a,
			x: a.x - nx * depth * .5,
			y: a.y - ny * depth * .5,
			wallContact: true,
			pushed: true
		};
		let nb = {
			...b,
			x: b.x + nx * depth * .5,
			y: b.y + ny * depth * .5,
			wallContact: true,
			pushed: true
		};
		if (vn < 0) {
			const j2 = -1.15 * vn / 2;
			const armA = ra[0] * ny - ra[1] * nx;
			const armB = rb[0] * ny - rb[1] * nx;
			na = {
				...na,
				vx: na.vx - j2 * nx,
				vy: na.vy - j2 * ny,
				omega: na.omega - TWIST * j2 * armA
			};
			nb = {
				...nb,
				vx: nb.vx + j2 * nx,
				vy: nb.vy + j2 * ny,
				omega: nb.omega + TWIST * j2 * armB
			};
		}
		states[i] = na;
		states[j] = nb;
	}
	return contacts;
}
//#endregion
//#region src/shared/physics/MatchWorld.ts
const IN = .0254;
const ENDGAME_SECONDS = 20;
const MATCH_POINTS = {
	leave: 3,
	park: 5,
	tip: 20,
	cellBall: 1,
	garden: 1,
	minorFoul: 5
};
const PIN_SECONDS = 3;
const MAX_ROBOTS = 4;
const SUBSTEP = .005;
const WALL_TOUCH = 1.5 * IN;
const PRECISE_CLEAR_RATE$1 = 2.5;
const FAST_CLEAR_RATE$1 = 6;
const FIRE_RATE = 3;
const SOLVE_PERIOD = .12;
const BOT_SOLVE_PERIOD = .2;
const MAX_SHOT_RANGE = 2.8;
const IDLE_INPUT = {
	x: 0,
	y: 0,
	turn: 0,
	fieldCentric: true,
	intake: false,
	reverse: false,
	shoot: false,
	clear: "none"
};
const r3 = (v) => Math.round(v * 1e3) / 1e3;
const CLEAR_CODES = [
	"none",
	"precise",
	"fast"
];
const triBool = (v) => v === null ? -1 : v ? 1 : 0;
const fromTri = (v) => v < 0 ? null : v > 0;
function sameMatchStart(a, b) {
	return typeof a === "number" && Math.abs(a - b) < .01;
}
function startPose(alliance, index, config = DEFAULT_DRIVETRAIN) {
	const half = FTC_FIELD.halfX - backToPose(config) - .004;
	const y = (index === 0 ? 10 : -50) * IN;
	return alliance === "red" ? {
		x: -half,
		y,
		headingDeg: 0
	} : {
		x: half,
		y: -y,
		headingDeg: 180
	};
}
function allianceIndex(robots, robot) {
	return robots.filter((r) => r.alliance === robot.alliance && r.slot < robot.slot).length;
}
function touchingWall(state, config) {
	const limit = FTC_FIELD.halfX - WALL_TOUCH;
	return robotCorners(state, config).some((p) => Math.abs(p[0]) >= limit || Math.abs(p[1]) >= limit);
}
function inLoadingZone(state, config, alliance) {
	const zone = BIOBUZZ.zones.find((z) => z.kind === "loading" && z.alliance === alliance);
	if (zone === void 0) return false;
	const corners = robotCorners(state, config);
	const xs = corners.map((p) => p[0]);
	const ys = corners.map((p) => p[1]);
	return Math.max(...xs) >= zone.minX && Math.min(...xs) <= zone.maxX && Math.max(...ys) >= zone.minY && Math.min(...ys) <= zone.maxY;
}
function shotPathPosition(shot, age) {
	const p = shot.path;
	const n = p.length / 4;
	if (n === 0 || age >= p[(n - 1) * 4]) return null;
	if (age <= p[0]) return [
		p[1],
		p[2],
		p[3]
	];
	let lo = 0;
	let hi = n - 1;
	while (hi - lo > 1) {
		const mid = lo + hi >> 1;
		if (p[mid * 4] <= age) lo = mid;
		else hi = mid;
	}
	const ta = p[lo * 4];
	const tb = p[hi * 4];
	const f = tb > ta ? (age - ta) / (tb - ta) : 0;
	return [
		p[lo * 4 + 1] + (p[hi * 4 + 1] - p[lo * 4 + 1]) * f,
		p[lo * 4 + 2] + (p[hi * 4 + 2] - p[lo * 4 + 2]) * f,
		p[lo * 4 + 3] + (p[hi * 4 + 3] - p[lo * 4 + 3]) * f
	];
}
var MatchWorld = class {
	world = new TeleopWorld();
	robots = [];
	shots = [];
	events = [];
	time = 0;
	phase = "pregame";
	matchStart = 0;
	fouls = [0, 0];
	finals = null;
	authority = true;
	controlled = /* @__PURE__ */ new Set();
	drivetrain = { ...DEFAULT_DRIVETRAIN };
	shooting = {
		aim: "turret",
		autoSpeed: true,
		applyError: true
	};
	onShot = null;
	base;
	configs;
	rng;
	nextShotId = 1;
	pinTimers = /* @__PURE__ */ new Map();
	tipsSeen = [0, 0];
	constructor(base, seed = Date.now() & 4294967295) {
		this.base = base;
		this.rng = new Random(seed);
		this.configs = {
			red: this.configFor("red"),
			blue: this.configFor("blue")
		};
	}
	setShotConfig(base) {
		this.base = base;
	}
	configFor(alliance) {
		return applyGamePreset({
			...this.base,
			game: {
				...this.base.game,
				alliance,
				upCell: this.world.upCell(alliance)
			}
		});
	}
	shotConfig(alliance) {
		return this.configs[alliance];
	}
	robot(slot) {
		return this.robots.find((r) => r.slot === slot);
	}
	nextAlliance() {
		const red = this.robots.filter((r) => r.alliance === "red").length;
		return this.robots.filter((r) => r.alliance === "blue").length < red ? "blue" : "red";
	}
	freeSlot() {
		for (let s = 0; s < MAX_ROBOTS; s++) if (this.robot(s) === void 0) return s;
		return -1;
	}
	addRobot(id, bot, alliance = this.nextAlliance(), slot = this.freeSlot(), drivetrain = this.drivetrain) {
		if (slot < 0 || this.robots.length >= MAX_ROBOTS) return null;
		const robot = {
			slot,
			id,
			name: "",
			alliance,
			bot,
			state: makeDriveState(0, 0, 0),
			input: { ...IDLE_INPUT },
			held: 4,
			nextFlowerTime: -Infinity,
			clearMode: "none",
			lastShotTime: -Infinity,
			burstIndex: 0,
			shots: 0,
			hits: 0,
			solution: {
				valid: false,
				exitSpeed: 0,
				turretYawDeg: 0,
				distance: 0
			},
			lastSolveTime: -Infinity,
			lastShotTrail: [],
			leave: null,
			autoPark: null,
			endPark: null,
			touching: false,
			drivetrain: { ...drivetrain },
			model: "",
			turretYaw: 0,
			turret: { ...DEFAULT_TURRET }
		};
		this.robots.push(robot);
		this.robots.sort((a, b) => a.slot - b.slot);
		this.placeAtStart(robot);
		this.relabel();
		return robot;
	}
	removeRobot(slot) {
		this.robots = this.robots.filter((r) => r.slot !== slot);
		this.controlled.delete(slot);
		this.relabel();
	}
	relabel() {
		for (const robot of this.robots) robot.name = (robot.alliance === "red" ? "Red " : "Blue ") + (allianceIndex(this.robots, robot) + 1);
	}
	replaceBot(slot, id) {
		const robot = this.robot(slot);
		if (robot === void 0) return;
		robot.id = id;
		robot.bot = false;
		robot.brain = void 0;
		robot.input = { ...IDLE_INPUT };
	}
	placeAtStart(robot) {
		const start = startPose(robot.alliance, allianceIndex(this.robots, robot), robot.drivetrain);
		robot.state = {
			...makeDriveState(start.x, start.y, start.headingDeg),
			time: this.time
		};
	}
	backToLobby() {
		for (const robot of this.robots.filter((r) => r.bot)) this.removeRobot(robot.slot);
		this.world.reset();
		this.shots = [];
		this.fouls = [0, 0];
		this.finals = null;
		this.pinTimers.clear();
		this.tipsSeen = [0, 0];
		for (const robot of this.robots) {
			this.placeAtStart(robot);
			robot.held = 4;
			robot.clearMode = "none";
			robot.shots = 0;
			robot.hits = 0;
			robot.lastShotTrail = [];
			robot.leave = null;
			robot.autoPark = null;
			robot.endPark = null;
		}
		this.phase = "pregame";
		this.events.push({
			slot: -1,
			text: "Next match · waiting for players",
			good: true,
			time: this.time
		});
	}
	startMatch() {
		this.world.reset();
		this.shots = [];
		this.fouls = [0, 0];
		this.finals = null;
		this.pinTimers.clear();
		this.tipsSeen = [0, 0];
		for (const robot of this.robots) {
			this.placeAtStart(robot);
			robot.held = 4;
			robot.nextFlowerTime = -Infinity;
			robot.clearMode = "none";
			robot.shots = 0;
			robot.hits = 0;
			robot.lastShotTrail = [];
			robot.leave = null;
			robot.autoPark = null;
			robot.endPark = null;
			robot.brain?.reset();
		}
		this.phase = "teleop";
		this.matchStart = this.time;
		this.events.push({
			slot: -1,
			text: "GO! · 1:30 on the clock",
			good: true,
			time: this.time
		});
	}
	elapsed() {
		return this.time - this.matchStart;
	}
	teleopRemaining() {
		if (this.phase === "teleop") return 90 - this.elapsed();
		return this.phase === "pregame" ? Infinity : this.phase === "post" ? 0 : 90;
	}
	autoRemaining() {
		return this.phase === "auto" ? 0 - this.elapsed() : 0;
	}
	advancePhase() {
		const e = this.elapsed();
		if (this.phase === "auto" && e >= 0) {
			for (const robot of this.robots) {
				robot.leave = !touchingWall(robot.state, robot.drivetrain);
				robot.autoPark = inLoadingZone(robot.state, robot.drivetrain, robot.alliance);
				robot.clearMode = "none";
			}
			this.phase = "transition";
			this.events.push({
				slot: -1,
				text: "AUTO over · TELEOP in 8 s",
				good: true,
				time: this.time
			});
		} else if (this.phase === "transition" && e >= 0) {
			this.phase = "teleop";
			this.events.push({
				slot: -1,
				text: "TELEOP · drive!",
				good: true,
				time: this.time
			});
		} else if (this.phase === "teleop" && e >= 90) {
			for (const robot of this.robots) robot.endPark = inLoadingZone(robot.state, robot.drivetrain, robot.alliance);
			this.finals = [
				this.world.upCellCount("red"),
				this.world.upCellCount("blue"),
				this.gardenCount("red"),
				this.gardenCount("blue")
			];
			this.phase = "post";
			const score = this.score();
			const winner = score.red.total > score.blue.total ? "RED wins" : score.blue.total > score.red.total ? "BLUE wins" : "TIE";
			this.events.push({
				slot: -1,
				text: `Match over · ${winner} ${score.red.total} – ${score.blue.total}`,
				good: true,
				time: this.time
			});
		}
	}
	postDone() {
		return this.phase === "post" && this.elapsed() >= 102;
	}
	canMove() {
		return this.phase === "auto" || this.phase === "teleop";
	}
	step(dt, localInput = /* @__PURE__ */ new Map()) {
		if (dt <= 0) return;
		this.configs = {
			red: this.configFor("red"),
			blue: this.configFor("blue")
		};
		for (const robot of this.robots) {
			if (!this.controlled.has(robot.slot)) continue;
			const auto = this.phase === "auto";
			if (robot.bot || auto) {
				if (robot.brain === void 0) robot.brain = new BotBrain(robot.slot, this.rng.next() * 1e9 | 0);
				robot.input = robot.brain.think(this, robot, dt);
			} else robot.input = localInput.get(robot.slot) ?? { ...IDLE_INPUT };
		}
		if (!this.canMove()) for (const robot of this.robots) robot.input = { ...IDLE_INPUT };
		this.stepDrives(dt);
		this.time += dt;
		for (const robot of this.robots) {
			const want = aimYawDeg(this.configs[robot.alliance], robot.state, robot.solution);
			robot.turretYaw = stepTurret(robot.turretYaw, want, robot.turret, dt);
		}
		const bodies = this.robots.map((r) => ({
			x: r.state.x,
			y: r.state.y,
			heading: r.state.heading,
			vx: r.state.vx,
			vy: r.state.vy,
			omega: r.state.omega,
			wedgesSolid: !(r.input.intake && r.held < 4)
		}));
		this.world.updateBodies(dt, bodies);
		this.watchTips();
		if (this.authority) for (const robot of this.robots) {
			this.runIntake(robot);
			this.runShooter(robot);
		}
		this.flyShots();
		if (this.world.free.length > 90) this.world.free = this.world.free.slice(-90);
		if (this.authority) this.advancePhase();
		if (this.events.length > 40) this.events = this.events.slice(-40);
	}
	stepDrives(dt) {
		const obstacles = BIOBUZZ.obstacles;
		const steps = Math.max(1, Math.ceil(dt / SUBSTEP));
		const h = dt / steps;
		const configs = this.robots.map((robot) => robot.drivetrain);
		const touched = this.robots.map(() => false);
		const contactSeen = [];
		for (let i = 0; i < steps; i++) {
			const states = this.robots.map((robot) => {
				const input = robot.input;
				return stepDrive(robot.state, input, robot.drivetrain, input.fieldCentric, h, FTC_FIELD, obstacles);
			});
			states.forEach((s, k) => touched[k] = touched[k] || s.wallContact);
			const contacts = resolveRobotContacts(states, configs);
			if (contacts.length > 0) {
				contactSeen.push(...contacts);
				for (const c of contacts) for (const k of [c.a, c.b]) {
					const pushed = resolveWalls(resolveObstacles(states[k], configs[k], obstacles), configs[k]);
					touched[k] = touched[k] || pushed.wallContact;
					states[k] = pushed;
				}
			}
			states.forEach((s, k) => this.robots[k].state = s);
		}
		this.robots.forEach((r, k) => r.touching = touched[k]);
		if (this.authority) this.watchPins(contactSeen, dt);
	}
	watchPins(contacts, dt) {
		if (this.phase !== "teleop" && this.phase !== "auto") return;
		const active = /* @__PURE__ */ new Set();
		for (const c of contacts) {
			const a = this.robots[c.a];
			const b = this.robots[c.b];
			if (a === void 0 || b === void 0 || a.alliance === b.alliance) continue;
			for (const [victim, pinner] of [[a, b], [b, a]]) {
				if (!victim.touching || Math.hypot(victim.state.vx, victim.state.vy) > .12) continue;
				const key = pinner.slot + ">" + victim.slot;
				if (active.has(key)) continue;
				active.add(key);
				const held = (this.pinTimers.get(key) ?? 0) + dt;
				if (held >= PIN_SECONDS) {
					this.fouls[victim.alliance === "red" ? 0 : 1] += MATCH_POINTS.minorFoul;
					this.events.push({
						slot: pinner.slot,
						text: "PIN foul · " + pinner.name,
						good: false,
						time: this.time
					});
					this.pinTimers.set(key, 0);
				} else this.pinTimers.set(key, held);
			}
		}
		for (const key of [...this.pinTimers.keys()]) if (!active.has(key)) this.pinTimers.delete(key);
	}
	watchTips() {
		this.world.hives.forEach((hive, i) => {
			if (hive.tips > this.tipsSeen[i]) {
				this.tipsSeen[i] = hive.tips;
				if (this.phase !== "pregame") this.events.push({
					slot: -1,
					text: "HIVE TIP · " + hive.alliance.toUpperCase() + " +20",
					good: true,
					time: this.time
				});
			}
		});
	}
	runIntake(robot) {
		const input = robot.input;
		if (input.intake) robot.clearMode = "none";
		if (!this.canMove()) return;
		if (!input.intake) return;
		const result = this.world.intake(robot.state, this.time, robot);
		if (result.floor > 0 || result.flower >= 0) this.events.push({
			slot: robot.slot,
			text: (result.flower >= 0 ? "FLOWER pickup" : "Picked up") + " · holding " + robot.held + " / 4",
			good: true,
			time: this.time
		});
	}
	optionsFor(robot) {
		return {
			...this.shooting,
			aim: turretCalibrated(robot.turret) ? "turret" : "fixed"
		};
	}
	couldScore(robot) {
		const mouth = cellMouth(robot.alliance, this.world.upCell(robot.alliance));
		const nl = Math.hypot(mouth.normal[0], mouth.normal[1]) || 1;
		const dx = robot.state.x - mouth.center[0];
		const dy = robot.state.y - mouth.center[1];
		return (dx * mouth.normal[0] + dy * mouth.normal[1]) / nl > .15 && Math.hypot(dx, dy) < MAX_SHOT_RANGE;
	}
	runShooter(robot) {
		if (robot.input.clear !== "none") robot.clearMode = robot.input.clear;
		const config = this.configs[robot.alliance];
		const period = robot.bot ? BOT_SOLVE_PERIOD : SOLVE_PERIOD;
		if (this.time - robot.lastSolveTime > period) {
			robot.lastSolveTime = this.time;
			const distance = Math.hypot(config.target.x - robot.state.x, config.target.y - robot.state.y);
			robot.solution = (robot.held > 0 || !robot.bot) && this.couldScore(robot) ? computeSolution(config, robot.state, this.optionsFor(robot)) : {
				valid: false,
				exitSpeed: 0,
				turretYawDeg: robot.solution.turretYawDeg,
				distance
			};
		}
		if (!this.canMove()) return;
		const clearing = robot.clearMode !== "none";
		const rate = robot.clearMode === "fast" ? FAST_CLEAR_RATE$1 : robot.clearMode === "precise" ? PRECISE_CLEAR_RATE$1 : FIRE_RATE;
		if ((robot.input.shoot || clearing) && robot.held > 0 && this.time - robot.lastShotTime >= 1 / rate) {
			const turret = turretCalibrated(robot.turret);
			const tolerance = robot.clearMode === "fast" ? 10 : 4;
			const onTarget = !turret || Math.abs(robot.turretYaw - aimYawDeg(config, robot.state, robot.solution)) <= tolerance;
			if ((robot.clearMode !== "precise" || robot.solution.valid) && onTarget) this.fire(robot, config);
		}
		if (robot.clearMode !== "none" && robot.held === 0) robot.clearMode = "none";
	}
	fire(robot, config) {
		robot.burstIndex = this.time - robot.lastShotTime < 1 ? robot.burstIndex + 1 : 0;
		const options = this.optionsFor(robot);
		const solved = computeSolution(config, robot.state, options);
		const solution = turretCalibrated(robot.turret) ? {
			...solved,
			turretYawDeg: robot.turretYaw
		} : solved;
		robot.solution = solution;
		const state = {
			...robot.state,
			time: this.time
		};
		const shot = fireShot({
			...config,
			game: {
				...config.game,
				hiveAngles: this.world.hiveAngles()
			}
		}, state, options, solution, this.rng, this.nextShotId++, robot.burstIndex);
		const samples = shot.trajectory.samples;
		const t0 = samples.length > 0 ? samples[0].time : 0;
		const path = [];
		samples.forEach((sample, i) => {
			if (i % 2 === 0 || i === samples.length - 1) path.push(r3(sample.time - t0), r3(sample.position[0]), r3(sample.position[1]), r3(sample.position[2]));
		});
		const reveal = (shot.trajectory.target?.time ?? shot.trajectory.landing?.time ?? Infinity) - t0;
		const finalPos = shot.trajectory.finalState.position;
		const flying = {
			id: shot.id,
			owner: robot.slot,
			alliance: robot.alliance,
			cell: this.world.upCell(robot.alliance),
			fireTime: this.time,
			hit: shot.hit,
			exitSpeed: r3(shot.exitSpeed),
			robotSpeed: r3(shot.robotSpeed),
			path,
			revealTime: isFinite(reveal) ? r3(reveal) : path[path.length - 4] ?? 0,
			final: [
				r3(finalPos[0]),
				r3(finalPos[1]),
				r3(finalPos[2])
			]
		};
		robot.held--;
		robot.shots++;
		robot.lastShotTime = this.time;
		this.addShot(flying);
		this.onShot?.(flying);
	}
	addShot(shot) {
		if (this.shots.some((s) => s.id === shot.id && s.owner === shot.owner)) return;
		this.shots.push({
			...shot,
			revealed: false
		});
		const robot = this.robot(shot.owner);
		if (robot !== void 0) {
			const end = shot.revealTime + .05;
			const trail = [];
			for (let i = 0; i < shot.path.length; i += 16) {
				if (shot.path[i] > end) break;
				trail.push(simToLogTranslation([
					shot.path[i + 1],
					shot.path[i + 2],
					shot.path[i + 3]
				]));
			}
			robot.lastShotTrail = trail;
		}
	}
	flyShots() {
		for (const shot of this.shots) {
			const age = this.time - shot.fireTime;
			if (!shot.revealed && age >= shot.revealTime) {
				shot.revealed = true;
				const robot = this.robot(shot.owner);
				if (shot.hit) {
					const crossing = shotPathPosition(shot, age) ?? shotPathPosition(shot, Math.max(0, age - .02));
					this.world.addToCell(shot.alliance, shot.cell, "pollen", crossing ?? void 0);
					if (robot !== void 0 && this.authority) robot.hits++;
				}
				this.events.push({
					slot: shot.owner,
					text: (shot.hit ? "Hit" : "Miss") + " · " + shot.exitSpeed.toFixed(2) + " m/s" + (shot.robotSpeed > .1 ? " · moving" : ""),
					good: shot.hit,
					time: this.time
				});
			}
		}
		const keep = [];
		for (const shot of this.shots) {
			if (shot.revealed && shot.hit) continue;
			if (shot.revealed && shotPathPosition(shot, this.time - shot.fireTime) === null) {
				const [x, y] = shot.final;
				if (Math.abs(x) <= FTC_FIELD.halfX && Math.abs(y) <= FTC_FIELD.halfY) this.world.addFloorPiece(x, y);
				continue;
			}
			keep.push(shot);
		}
		this.shots = keep;
	}
	flightPositions() {
		return this.shots.map((shot) => shotPathPosition(shot, this.time - shot.fireTime)).filter((p) => p !== null);
	}
	gardenCount(alliance) {
		const zone = BIOBUZZ.zones.find((z) => z.kind === "garden" && z.alliance === alliance);
		if (zone === void 0) return 0;
		const r = POLLEN_RADIUS$1;
		return this.world.free.filter((p) => p.z < r + .02 && p.x >= zone.minX - r && p.x <= zone.maxX + r && p.y >= zone.minY - r && p.y <= zone.maxY + r).length;
	}
	score() {
		const e = this.elapsed();
		const inMatch = this.phase !== "pregame";
		const endgame = this.phase === "teleop" && this.teleopRemaining() <= ENDGAME_SECONDS;
		const side = (alliance, index) => {
			let leavePark = 0;
			if (inMatch) for (const robot of this.robots.filter((r) => r.alliance === alliance)) {
				const leave = robot.leave ?? (this.phase === "auto" ? !touchingWall(robot.state, robot.drivetrain) : false);
				const autoPark = robot.autoPark ?? (this.phase === "auto" ? inLoadingZone(robot.state, robot.drivetrain, alliance) : false);
				const endPark = robot.endPark ?? (endgame ? inLoadingZone(robot.state, robot.drivetrain, alliance) : false);
				leavePark += (leave ? MATCH_POINTS.leave : 0) + (autoPark ? MATCH_POINTS.park : 0) + (endPark ? MATCH_POINTS.park : 0);
			}
			const tips = inMatch ? this.world.hive(alliance).tips : 0;
			const cellBalls = !inMatch ? 0 : this.finals !== null ? this.finals[index] : this.world.upCellCount(alliance);
			const gardenBalls = !inMatch ? 0 : this.finals !== null ? this.finals[2 + index] : this.gardenCount(alliance);
			const cellPoints = this.phase === "auto" || this.phase === "transition" ? 0 : cellBalls * MATCH_POINTS.cellBall;
			const gardenPoints = this.phase === "auto" || this.phase === "transition" ? 0 : gardenBalls * MATCH_POINTS.garden;
			const hive = tips * MATCH_POINTS.tip + cellPoints;
			const foul = this.fouls[index];
			return {
				leavePark,
				hive,
				flower: 0,
				garden: gardenPoints,
				foul,
				total: leavePark + hive + gardenPoints + foul,
				tips,
				cellBalls
			};
		};
		let clock = 0;
		if (this.phase === "auto") clock = 0 - e;
		else if (this.phase === "transition") clock = 0 - e;
		else if (this.phase === "teleop") clock = this.teleopRemaining();
		return {
			red: side("red", 0),
			blue: side("blue", 1),
			phase: this.phase,
			clock: Math.max(0, clock),
			final: this.phase === "post"
		};
	}
	toSnapshot() {
		return {
			t: r3(this.time),
			phase: this.phase,
			ms: r3(this.matchStart),
			fouls: [...this.fouls],
			finals: this.finals,
			robots: this.robots.map((r) => this.robotSnapshot(r)),
			world: this.world.toSnapshot()
		};
	}
	robotSnapshot(r) {
		const s = r.state;
		return {
			s: r.slot,
			id: r.id,
			a: r.alliance === "red" ? 0 : 1,
			b: r.bot ? 1 : 0,
			st: [
				r3(s.x),
				r3(s.y),
				r3(s.heading),
				r3(s.vx),
				r3(s.vy),
				r3(s.omega),
				r3(isFinite(s.batteryRest) ? s.batteryRest : -1)
			],
			held: r.held,
			nft: isFinite(r.nextFlowerTime) ? r3(r.nextFlowerTime) : -1e9,
			in: encodeInput(r.input),
			cm: CLEAR_CODES.indexOf(r.clearMode),
			lv: triBool(r.leave),
			ap: triBool(r.autoPark),
			ep: triBool(r.endPark),
			sh: r.shots,
			hi: r.hits,
			tr: [
				r3(r.solution.distance),
				r.solution.valid ? 1 : 0,
				r3(r.solution.turretYawDeg),
				r3(r.solution.exitSpeed)
			],
			dt: encodeDrivetrain(r.drivetrain),
			cad: r.model,
			ty: r3(r.turretYaw),
			tc: [r.turret.rangeDeg, r.turret.speedDegPerSec]
		};
	}
	applySnapshot(snap) {
		const hostPose = !sameMatchStart(snap.ms, this.matchStart) || snap.phase === "pregame";
		this.time = snap.t;
		this.phase = snap.phase;
		this.matchStart = snap.ms;
		this.fouls = [...snap.fouls];
		this.finals = snap.finals;
		this.world.applySnapshot(snap.world);
		this.tipsSeen = [this.world.hives[0].tips, this.world.hives[1].tips];
		const slots = new Set(snap.robots.map((r) => r.s));
		this.robots = this.robots.filter((r) => slots.has(r.slot));
		for (const rs of snap.robots) {
			let robot = this.robot(rs.s);
			if (robot === void 0) {
				robot = this.addRobot(rs.id, rs.b === 1, rs.a === 0 ? "red" : "blue", rs.s) ?? void 0;
				if (robot === void 0) continue;
			}
			robot.id = rs.id;
			robot.alliance = rs.a === 0 ? "red" : "blue";
			robot.bot = rs.b === 1;
			robot.held = rs.held;
			robot.nextFlowerTime = rs.nft;
			robot.clearMode = CLEAR_CODES[rs.cm] ?? "none";
			robot.leave = fromTri(rs.lv);
			robot.autoPark = fromTri(rs.ap);
			robot.endPark = fromTri(rs.ep);
			robot.shots = rs.sh;
			robot.hits = rs.hi;
			robot.solution = {
				distance: rs.tr[0],
				valid: rs.tr[1] === 1,
				turretYawDeg: rs.tr[2],
				exitSpeed: rs.tr[3]
			};
			if (!this.controlled.has(rs.s) && Array.isArray(rs.dt)) robot.drivetrain = decodeDrivetrain(rs.dt);
			if (!this.controlled.has(rs.s)) {
				robot.model = cleanModelName(rs.cad);
				if (typeof rs.ty === "number" && isFinite(rs.ty)) robot.turretYaw = rs.ty;
				robot.turret = decodeTurret(rs.tc);
			}
			if (!this.controlled.has(rs.s)) {
				this.setRobotState(robot, rs.st);
				robot.input = decodeInput(rs.in);
			} else if (hostPose) {
				this.setRobotState(robot, rs.st);
				robot.state = {
					...robot.state,
					vx: 0,
					vy: 0,
					omega: 0
				};
			}
		}
		this.relabel();
	}
	setRobotState(robot, st) {
		robot.state = {
			...robot.state,
			x: st[0],
			y: st[1],
			heading: st[2],
			vx: st[3],
			vy: st[4],
			omega: st[5],
			batteryRest: st[6] > 0 ? st[6] : robot.state.batteryRest
		};
	}
};
function decodeTurret(a) {
	const v = Array.isArray(a) ? a : [];
	const num = (x, fallback, max) => typeof x === "number" && isFinite(x) ? Math.max(0, Math.min(max, x)) : fallback;
	return {
		rangeDeg: num(v[0], DEFAULT_TURRET.rangeDeg, 180),
		speedDegPerSec: num(v[1], DEFAULT_TURRET.speedDegPerSec, 2e3)
	};
}
function cleanModelName(name) {
	return typeof name === "string" ? name.replace(/[\u0000-\u001f<>"'`]/g, "").trim().slice(0, 80) : "";
}
const DRIVETRAIN_TYPES = [
	"mecanum",
	"swerve",
	"tank"
];
function encodeDrivetrain(d) {
	return [
		Math.max(0, DRIVETRAIN_TYPES.indexOf(d.type)),
		d.maxSpeed,
		d.maxAccel,
		d.maxTurnRateDeg,
		d.maxTurnAccelDeg,
		d.strafeEfficiency,
		d.length,
		d.width,
		d.trackWidth,
		d.wheelBase,
		d.batteryVolts,
		d.nominalVolts,
		d.batterySagVolts,
		d.batteryDrainVoltsPerMin,
		d.brakeDecel ?? d.maxAccel,
		d.frameOffset ?? 0
	].map(r3);
}
function decodeDrivetrain(a) {
	const v = Array.isArray(a) ? a : [];
	const d = DEFAULT_DRIVETRAIN;
	const num = (i, fallback, min, max) => {
		const x = v[i];
		return typeof x === "number" && isFinite(x) ? Math.max(min, Math.min(max, x)) : fallback;
	};
	const length = num(6, d.length, .15, .6);
	const width = num(7, d.width, .15, .6);
	return {
		type: DRIVETRAIN_TYPES[num(0, 0, 0, 2) | 0] ?? d.type,
		maxSpeed: num(1, d.maxSpeed, .1, 6),
		maxAccel: num(2, d.maxAccel, .5, 20),
		maxTurnRateDeg: num(3, d.maxTurnRateDeg, 10, 1440),
		maxTurnAccelDeg: num(4, d.maxTurnAccelDeg, 50, 2e4),
		strafeEfficiency: num(5, d.strafeEfficiency, .3, 1),
		length,
		width,
		trackWidth: num(8, d.trackWidth, .05, width),
		wheelBase: num(9, d.wheelBase, .05, length),
		batteryVolts: num(10, d.batteryVolts, 9, 14),
		nominalVolts: num(11, d.nominalVolts, 9, 14),
		batterySagVolts: num(12, d.batterySagVolts, 0, 4),
		batteryDrainVoltsPerMin: num(13, d.batteryDrainVoltsPerMin, 0, 3),
		brakeDecel: num(14, d.brakeDecel ?? d.maxAccel, .5, 20),
		frameOffset: num(15, d.frameOffset ?? 0, -length / 2 + .05, length / 2 - .05)
	};
}
function encodeInput(input) {
	const flags = (input.fieldCentric ? 1 : 0) | (input.intake ? 2 : 0) | (input.reverse ? 4 : 0) | (input.shoot ? 8 : 0) | CLEAR_CODES.indexOf(input.clear) << 4;
	return [
		r3(input.x),
		r3(input.y),
		r3(input.turn),
		flags
	];
}
function decodeInput(a) {
	const clamp = (v) => typeof v === "number" && isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0;
	const flags = typeof a?.[3] === "number" ? a[3] : 0;
	return {
		x: clamp(a?.[0]),
		y: clamp(a?.[1]),
		turn: clamp(a?.[2]),
		fieldCentric: (flags & 1) !== 0,
		intake: (flags & 2) !== 0,
		reverse: (flags & 4) !== 0,
		shoot: (flags & 8) !== 0,
		clear: CLEAR_CODES[flags >> 4 & 3] ?? "none"
	};
}
//#endregion
//#region src/shared/physics/MatchStats.ts
function computeMatchResult(match, slot) {
	if (match.phase !== "post") return null;
	const robot = match.robot(slot);
	if (robot === void 0) return null;
	const score = match.score();
	const mine = robot.alliance === "red" ? score.red : score.blue;
	const theirs = robot.alliance === "red" ? score.blue : score.red;
	const team = match.robots.filter((r) => r.alliance === robot.alliance);
	const teamHits = team.reduce((sum, r) => sum + r.hits, 0);
	const own = (robot.leave ? MATCH_POINTS.leave : 0) + (robot.autoPark ? MATCH_POINTS.park : 0) + (robot.endPark ? MATCH_POINTS.park : 0);
	const hiveShare = teamHits > 0 ? mine.hive * robot.hits / teamHits : mine.hive / Math.max(1, team.length);
	const gardenShare = mine.garden / Math.max(1, team.length);
	const alliance = Math.max(0, Math.round(mine.total));
	const points = Math.max(0, Math.min(alliance, Math.round(own + hiveShare + gardenShare)));
	return {
		outcome: mine.total > theirs.total ? "W" : mine.total < theirs.total ? "L" : "T",
		points,
		alliance,
		hits: robot.hits,
		shots: Math.max(robot.shots, robot.hits),
		tips: mine.tips,
		park: robot.endPark ? 1 : 0
	};
}
//#endregion
//#region src/hub/multiplayer/MultiplayerSession.ts
const MAX_JOIN_FAILURES = 3;
const LOCAL_WAIT_SECONDS = 5;
const FULL_COUNTDOWN = 3;
const SNAPSHOT_PERIOD = .2;
const INPUT_HEARTBEAT = .5;
const INPUT_MIN_GAP = .1;
const INPUT_POS_ERROR = .025;
const INPUT_HEADING_ERROR = 2 * Math.PI / 180;
const LISTEN_CHECK_MS = 500;
const SEARCH_TIMEOUT_MS = 6e3;
const HOST_CLAIM_MS = 1500;
const STICK_LOOKAHEAD = .3;
const STICK_RATE_SMOOTHING = .1;
function carrySticks(input, rate, age) {
	const h = Math.min(Math.max(age, 0), STICK_LOOKAHEAD);
	const clamp = (v) => Math.max(-1, Math.min(1, v));
	return {
		...input,
		x: clamp(input.x + rate[0] * h),
		y: clamp(input.y + rate[1] * h),
		turn: clamp(input.turn + rate[2] * h)
	};
}
var MultiplayerSession = class {
	getDrivetrain;
	getModel;
	getTurret;
	match;
	mode = "searching";
	mySlot = -1;
	note = null;
	online = OnlineService.get();
	myId = this.online.clientId;
	lobby = null;
	lobbyCreated = 0;
	server = 0;
	joinFailures = 0;
	fieldNo = null;
	claimedHost = null;
	lastElection = 0;
	hostId = null;
	waitEnds = null;
	waitLeft = null;
	lastSnapshot = 0;
	lastInputSent = 0;
	lastSentInput = null;
	ghost = null;
	stickRate = [
		0,
		0,
		0
	];
	lastSticks = null;
	remoteSticks = /* @__PURE__ */ new Map();
	lastListenCheck = 0;
	rejected = /* @__PURE__ */ new Set();
	lastMergeCheck = 0;
	searchStarted = Date.now();
	searching = false;
	closed = false;
	knownMembers = /* @__PURE__ */ new Set();
	again = /* @__PURE__ */ new Set();
	lastPhase = null;
	playedFrom = null;
	readyInPregame = false;
	playedWithPeople = false;
	onMatchResult = null;
	constructor(shotConfig, getDrivetrain = () => DEFAULT_DRIVETRAIN, getModel = () => "", getTurret = () => DEFAULT_TURRET) {
		this.getDrivetrain = getDrivetrain;
		this.getModel = getModel;
		this.getTurret = getTurret;
		this.match = new MatchWorld(shotConfig);
		this.match.onShot = (shot) => this.lobby?.send("shot", shot);
		this.online.acquire();
		this.search();
	}
	get isHost() {
		return this.mode === "local" || this.mode === "lobby" && this.hostId === this.myId;
	}
	async search() {
		if (this.searching || this.closed) return;
		this.searching = true;
		this.mode = "searching";
		this.searchStarted = Date.now();
		try {
			while (!this.online.connected && Date.now() - this.searchStarted < SEARCH_TIMEOUT_MS) {
				await sleep(150);
				if (this.closed) return;
			}
			if (!this.online.connected) {
				this.startLocal("Couldn't reach the server, so this match is you and the bots.");
				return;
			}
			await sleep(600);
			if (this.closed) return;
			const target = this.online.openLobbies(this.rejected)[0];
			if (target !== void 0) await this.joinLobby(target.id, target.created, target.field, target.srv);
			else await this.joinLobby(this.myId + "-" + Date.now().toString(36), Date.now(), this.online.freeFieldNumber(), this.online.pickServer());
		} finally {
			this.searching = false;
		}
	}
	async joinLobby(id, created, field, server) {
		await this.lobby?.close();
		this.resetMatch();
		const lobby = new LobbyChannel(id, this.myId, server);
		this.server = server;
		this.lobby = lobby;
		this.lobbyCreated = created;
		this.fieldNo = field;
		this.claimedHost = null;
		this.lastSentInput = null;
		this.ghost = null;
		this.hostId = null;
		this.waitEnds = null;
		this.knownMembers.clear();
		lobby.on("snap", (payload) => this.onSnapshot(payload));
		lobby.on("shot", (payload) => {
			if (!this.isHost) this.match.addShot(payload);
		});
		lobby.on("in", (payload) => this.onRemoteInput(payload));
		lobby.on("again", (payload) => {
			if (this.isHost && typeof payload?.id === "string") this.again.add(payload.id);
		});
		lobby.on("full", (payload) => {
			if (payload?.id === this.myId) {
				this.rejected.add(id);
				this.leaveLobbyAndSearch();
			}
		});
		lobby.onMembers = () => this.onMembers();
		const ok = await lobby.open();
		if (this.closed) return;
		if (!ok) {
			this.online.markServerBad(server);
			this.rejected.add(id);
			if (++this.joinFailures >= MAX_JOIN_FAILURES) {
				this.startLocal("Couldn't join a lobby, so this match is you and the bots.");
				return;
			}
			await lobby.close();
			if (this.lobby === lobby) this.lobby = null;
			setTimeout(() => void this.search(), 0);
			return;
		}
		this.joinFailures = 0;
		this.mode = "lobby";
	}
	async leaveLobbyAndSearch() {
		await this.lobby?.close();
		this.lobby = null;
		this.online.advertise(null);
		this.search();
	}
	startLocal(note) {
		this.lobby?.close();
		this.lobby = null;
		this.online.advertise(null);
		this.note = note;
		this.mode = "local";
		this.resetMatch();
		this.hostId = this.myId;
		this.becomeHost(LOCAL_WAIT_SECONDS);
		this.ensureMyRobot();
	}
	resetMatch() {
		this.match.robots = [];
		this.match.shots = [];
		this.match.phase = "pregame";
		this.match.world.reset();
		this.match.authority = false;
		this.match.controlled.clear();
		this.mySlot = -1;
	}
	onMembers() {
		this.electHost();
	}
	electHost() {
		if (this.lobby === null || this.mode === "local") return;
		this.lastElection = Date.now();
		const members = this.lobby.members;
		let newHost = members[0]?.id ?? null;
		const first = members[0];
		const claim = this.claimedHost;
		if (claim !== null && Date.now() - claim.at < HOST_CLAIM_MS && (first === void 0 || claim.joined < first.joined || claim.joined === first.joined && claim.id < first.id)) newHost = claim.id;
		if (newHost !== this.hostId) {
			const wasHost = this.hostId === this.myId;
			this.hostId = newHost;
			if (newHost === this.myId && !wasHost) {
				const fresh = this.match.robots.length === 0;
				this.becomeHost(fresh ? 30 : this.waitLeft);
			} else if (newHost !== this.myId) this.match.authority = false;
		}
		if (this.isHost) this.syncRoster();
	}
	becomeHost(wait) {
		this.match.authority = true;
		this.waitEnds = this.match.phase === "pregame" ? this.match.time + (wait ?? 30) : null;
		for (const robot of this.match.robots) if (robot.bot) {
			this.match.controlled.add(robot.slot);
			robot.brain ??= new BotBrain(robot.slot, Math.random() * 1e9 | 0);
		}
	}
	ensureMyRobot() {
		let mine = this.match.robots.find((r) => r.id === this.myId);
		if (mine === void 0) {
			const bot = this.match.robots.find((r) => r.bot);
			if (this.match.phase !== "pregame" && bot !== void 0) {
				this.match.replaceBot(bot.slot, this.myId);
				mine = bot;
			} else mine = this.match.addRobot(this.myId, false) ?? void 0;
		}
		if (mine !== void 0) {
			this.mySlot = mine.slot;
			this.match.controlled.add(mine.slot);
		}
	}
	syncRoster() {
		const members = this.mode === "local" ? [{
			id: this.myId,
			joined: 0
		}] : this.lobby?.members ?? [];
		const seated = new Set(this.match.robots.filter((r) => !r.bot).map((r) => r.id));
		const ordered = [...members.filter((m) => seated.has(m.id)), ...members.filter((m) => !seated.has(m.id))];
		const players = ordered.slice(0, 4);
		const extra = ordered.slice(4);
		for (const m of extra) if (!this.knownMembers.has(m.id)) this.lobby?.send("full", { id: m.id });
		this.knownMembers = new Set(members.map((m) => m.id));
		const ids = new Set(players.map((p) => p.id));
		for (const robot of [...this.match.robots]) {
			if (robot.bot || ids.has(robot.id)) continue;
			if (this.match.phase === "pregame") this.match.removeRobot(robot.slot);
			else {
				robot.bot = true;
				robot.drivetrain = { ...DEFAULT_DRIVETRAIN };
				robot.model = "";
				robot.turret = { ...DEFAULT_TURRET };
				robot.id = "bot-" + robot.slot;
				robot.brain = new BotBrain(robot.slot, Math.random() * 1e9 | 0);
				this.match.controlled.add(robot.slot);
			}
		}
		for (const p of players) {
			if (this.match.robots.some((r) => r.id === p.id)) continue;
			const bot = this.match.robots.find((r) => r.bot);
			if (bot !== void 0 && this.match.phase !== "pregame") {
				this.match.replaceBot(bot.slot, p.id);
				if (p.id !== this.myId) this.match.controlled.delete(bot.slot);
			} else {
				const robot = this.match.addRobot(p.id, false);
				if (robot !== null && p.id === this.myId) this.match.controlled.add(robot.slot);
			}
		}
		const mine = this.match.robots.find((r) => r.id === this.myId);
		if (mine !== void 0) {
			this.mySlot = mine.slot;
			this.match.controlled.add(mine.slot);
		}
		const humans = this.match.robots.filter((r) => !r.bot).length;
		if (this.match.phase === "pregame" && humans >= 4 && this.waitEnds !== null) this.waitEnds = Math.min(this.waitEnds, this.match.time + FULL_COUNTDOWN);
	}
	fillBots() {
		while (this.match.robots.length < 4) {
			const slot = this.match.freeSlot();
			if (slot < 0) break;
			const robot = this.match.addRobot("bot-" + slot, true, void 0, slot);
			if (robot === null) break;
			this.match.controlled.add(robot.slot);
		}
	}
	playAgain() {
		if (this.match.phase !== "post") return;
		this.again.add(this.myId);
		if (!this.isHost) this.lobby?.sendToHost("again", { id: this.myId });
	}
	aloneWithBots() {
		return this.isHost && this.match.robots.every((r) => r.bot || r.id === this.myId);
	}
	canNewMatch() {
		const phase = this.match.phase;
		if (phase === "post") return !this.again.has(this.myId);
		return phase !== "pregame" && this.aloneWithBots();
	}
	newMatch() {
		const m = this.match;
		if (m.phase === "post") {
			this.playAgain();
			return;
		}
		if (m.phase === "pregame" || !this.aloneWithBots()) return;
		m.backToLobby();
		this.waitEnds = m.time + (this.mode === "local" ? LOCAL_WAIT_SECONDS : 30);
		this.again.clear();
		this.syncRoster();
	}
	startNow() {
		if (!this.isHost || this.match.phase !== "pregame") return;
		this.waitEnds = this.match.time;
	}
	onSnapshot(message) {
		if (typeof message !== "object" || message === null || message.m === void 0 || typeof message.host !== "string") return;
		if (typeof message.hj === "number" && isFinite(message.hj)) {
			this.claimedHost = {
				id: message.host,
				joined: message.hj,
				at: Date.now()
			};
			if (message.host !== this.hostId) this.electHost();
		}
		if (Number.isInteger(message.field) && message.field > 0) this.fieldNo = message.field;
		if (this.isHost || message.host !== this.hostId) return;
		try {
			this.match.applySnapshot(message.m);
		} catch (error) {
			console.warn("SolversScope multiplayer: bad snapshot", error);
			return;
		}
		this.waitLeft = typeof message.wait === "number" ? message.wait : null;
		const pressed = this.again.has(this.myId);
		this.again = new Set(Array.isArray(message.again) ? message.again.filter((id) => typeof id === "string") : []);
		if (pressed && this.match.phase === "post") this.again.add(this.myId);
		const mine = this.match.robots.find((r) => r.id === this.myId);
		this.match.controlled.clear();
		if (mine !== void 0) {
			if (this.mySlot !== mine.slot) mine.input = { ...IDLE_INPUT };
			this.mySlot = mine.slot;
			this.match.controlled.add(mine.slot);
		} else this.mySlot = -1;
	}
	onRemoteInput(message) {
		if (typeof message !== "object" || message === null || typeof message.id !== "string") return;
		const robot = this.match.robots.find((r) => r.id === message.id && !r.bot);
		if (robot === void 0 || this.match.controlled.has(robot.slot)) return;
		const st = message.st;
		const limit = FTC_FIELD.halfX + .1;
		if (this.match.canMove() && sameMatchStart(message.ms, this.match.matchStart) && Array.isArray(st) && st.length >= 7 && st.every((v) => typeof v === "number" && isFinite(v)) && Math.abs(st[0]) <= limit && Math.abs(st[1]) <= limit && Math.hypot(st[3], st[4]) < 6) this.match.setRobotState(robot, st);
		robot.input = decodeInput(message.in);
		const rate = Array.isArray(message.sr) && message.sr.length === 3 && message.sr.every((v) => typeof v === "number" && isFinite(v)) ? message.sr.map((v) => Math.max(-20, Math.min(20, v))) : [
			0,
			0,
			0
		];
		this.remoteSticks.set(robot.slot, {
			input: robot.input,
			rate,
			at: performance.now() / 1e3
		});
		if (message.dt !== void 0) robot.drivetrain = decodeDrivetrain(message.dt);
		if (message.cad !== void 0) robot.model = cleanModelName(message.cad);
		if (message.tc !== void 0) robot.turret = decodeTurret(message.tc);
	}
	tick(dt, input) {
		if (this.closed) return;
		const m = this.match;
		if (this.mode === "lobby" && Date.now() - this.lastElection > 500) this.electHost();
		if (this.isHost) {
			if (this.mode === "local" || this.lobby !== null) this.syncRoster();
			if (m.phase === "pregame" && this.waitEnds !== null && m.time >= this.waitEnds) {
				this.fillBots();
				m.startMatch();
				this.waitEnds = null;
			} else if (m.phase === "post") {
				const players = m.robots.filter((r) => !r.bot).map((r) => r.id);
				if (players.length > 0 && players.every((id) => this.again.has(id))) {
					m.backToLobby();
					this.waitEnds = m.time + (this.mode === "local" ? LOCAL_WAIT_SECONDS : 30);
					this.again.clear();
					this.syncRoster();
				}
			}
			this.waitLeft = m.phase === "pregame" && this.waitEnds !== null ? Math.max(0, this.waitEnds - m.time) : null;
		}
		if (this.isHost && this.mode === "lobby") {
			const now = performance.now() / 1e3;
			for (const [slot, carried] of this.remoteSticks) {
				const robot = m.robot(slot);
				if (robot === void 0 || robot.bot || m.controlled.has(slot)) this.remoteSticks.delete(slot);
				else robot.input = carrySticks(carried.input, carried.rate, now - carried.at);
			}
		} else this.remoteSticks.clear();
		const local = /* @__PURE__ */ new Map();
		if (this.mySlot >= 0) local.set(this.mySlot, input);
		const mine = m.robot(this.mySlot);
		if (mine !== void 0) {
			mine.drivetrain = decodeDrivetrain(encodeDrivetrain(this.getDrivetrain()));
			mine.model = cleanModelName(this.getModel());
			const turret = this.getTurret();
			mine.turret = decodeTurret([turret.rangeDeg, turret.speedDegPerSec]);
		}
		m.step(dt, local);
		this.watchMatchEnd();
		if (this.lobby !== null && this.mode === "lobby") {
			if (this.isHost) {
				const period = SNAPSHOT_PERIOD * (this.lobby.throttled ? 2 : 1);
				if (this.lobby.members.length > 1 && m.time - this.lastSnapshot >= period) {
					this.lastSnapshot = m.time;
					this.lobby.send("snap", {
						m: m.toSnapshot(),
						wait: this.waitLeft,
						host: this.myId,
						hj: this.lobby.joined,
						field: this.fieldNo ?? 0,
						again: [...this.again]
					}, true);
				}
				this.fieldNo ??= this.online.freeFieldNumber();
				const humans = Math.min(4, Math.max(this.lobby.members.length, m.robots.filter((r) => !r.bot).length));
				this.online.advertise({
					id: this.lobby.lobbyId,
					humans,
					open: humans < 4,
					created: this.lobbyCreated,
					playing: m.phase !== "pregame",
					field: this.fieldNo,
					srv: this.server
				});
				this.maybeMerge();
			} else {
				this.online.advertise(null);
				this.maybeSendInput();
			}
			if (Date.now() - this.lastListenCheck > LISTEN_CHECK_MS) {
				this.lastListenCheck = Date.now();
				this.lobby.listenTo(this.isHost ? this.lobby.members.map((member) => member.id) : []);
			}
		}
	}
	watchMatchEnd() {
		const m = this.match;
		const mine = m.robot(this.mySlot);
		const mineHere = mine !== void 0 && !mine.bot && mine.id === this.myId;
		if (m.phase === "pregame") {
			this.playedFrom = null;
			this.readyInPregame = mineHere;
		} else if (this.lastPhase === "pregame" && m.phase !== "post" && mineHere && this.readyInPregame) {
			this.playedFrom = m.matchStart;
			this.playedWithPeople = false;
		}
		if (this.playedFrom !== null && m.robots.some((r) => !r.bot && r.id !== this.myId)) this.playedWithPeople = true;
		if (m.phase === "post" && this.lastPhase !== "post" && mineHere && this.playedFrom === m.matchStart) {
			const result = computeMatchResult(m, this.mySlot);
			if (result !== null) this.onMatchResult?.({
				...result,
				mode: this.playedWithPeople ? "multi" : "solo"
			});
			this.playedFrom = null;
		}
		this.lastPhase = m.phase;
	}
	maybeSendInput() {
		const mine = this.match.robot(this.mySlot);
		if (mine === void 0 || this.lobby === null) return;
		const now = performance.now() / 1e3;
		const sticks = [
			mine.input.x,
			mine.input.y,
			mine.input.turn
		];
		if (this.lastSticks !== null && now - this.lastSticks.at > .001) {
			const span = now - this.lastSticks.at;
			const k = 1 - Math.exp(-span / STICK_RATE_SMOOTHING);
			this.stickRate = this.stickRate.map((r, i) => r + ((sticks[i] - this.lastSticks.v[i]) / span - r) * k);
		}
		this.lastSticks = {
			v: sticks,
			at: now
		};
		const elapsed = now - this.lastInputSent;
		const slow = this.lobby.throttled ? 2 : 1;
		const input = encodeInput(mine.input);
		const last = this.lastSentInput;
		const buttons = last === null || input[3] !== last.in[3];
		if (!buttons && elapsed < INPUT_MIN_GAP * slow) return;
		const s = mine.state;
		const r3 = (v) => Math.round(v * 1e3) / 1e3;
		const st = [
			r3(s.x),
			r3(s.y),
			r3(s.heading),
			r3(s.vx),
			r3(s.vy),
			r3(s.omega),
			r3(isFinite(s.batteryRest) ? s.batteryRest : -1)
		];
		const dt = encodeDrivetrain(mine.drivetrain);
		const tc = [mine.turret.rangeDeg, mine.turret.speedDegPerSec];
		const extra = JSON.stringify([
			dt,
			mine.model,
			tc
		]);
		let needed = buttons || elapsed >= INPUT_HEARTBEAT * slow || extra !== last?.extra;
		const ghost = this.advanceGhost(mine.drivetrain, now);
		if (!needed && last !== null && ghost !== null) {
			const headingError = Math.abs(Math.atan2(Math.sin(s.heading - ghost.heading), Math.cos(s.heading - ghost.heading)));
			needed = Math.hypot(s.x - ghost.x, s.y - ghost.y) > INPUT_POS_ERROR || headingError > INPUT_HEADING_ERROR;
		}
		if (!needed) return;
		this.lastInputSent = now;
		this.lastSentInput = {
			st,
			in: input,
			extra
		};
		const sr = this.stickRate.map((r) => Math.round(r * 100) / 100);
		const sent = {
			...mine.input,
			...decodeInput(input)
		};
		this.ghost = this.match.canMove() ? {
			state: { ...mine.state },
			input: sent,
			rate: sr,
			start: now,
			time: now
		} : null;
		this.lobby.sendToHost("in", {
			id: this.myId,
			st,
			in: input,
			sr,
			dt,
			cad: mine.model,
			tc,
			ms: this.match.matchStart
		}, !buttons);
	}
	advanceGhost(drivetrain, now) {
		const ghost = this.ghost;
		if (ghost === null) return null;
		let left = Math.min(1, now - ghost.time);
		while (left > 1e-6) {
			const h = Math.min(1 / 120, left);
			const input = carrySticks(ghost.input, ghost.rate, ghost.time - ghost.start);
			ghost.state = stepDrive(ghost.state, input, drivetrain, input.fieldCentric, h, FTC_FIELD, BIOBUZZ.obstacles);
			ghost.time += h;
			left -= h;
		}
		ghost.time = now;
		return ghost.state;
	}
	maybeMerge() {
		const now = Date.now();
		if (now - this.lastMergeCheck < 2e3 || this.lobby === null) return;
		this.lastMergeCheck = now;
		if (this.match.phase !== "pregame" || (this.lobby.members.length ?? 0) > 1) return;
		const older = this.online.openLobbies(new Set([this.lobby.lobbyId, ...this.rejected])).find((ad) => ad.created < this.lobbyCreated && !ad.playing);
		if (older !== void 0) {
			this.online.advertise(null);
			this.joinLobby(older.id, older.created, older.field, older.srv);
		}
	}
	fieldLabel() {
		if (this.mode !== "lobby" || this.lobby === null) return "";
		const n = this.fieldNo ?? this.online.fieldNumber(this.lobby.lobbyId);
		return n === null ? "" : "Field " + n + " · ";
	}
	view() {
		const m = this.match;
		const roster = m.robots.map((r) => ({
			slot: r.slot,
			name: r.name,
			alliance: r.alliance,
			bot: r.bot,
			me: r.slot === this.mySlot
		}));
		const humans = roster.filter((r) => !r.bot).length;
		let status;
		if (this.mode === "searching") status = "Finding a lobby…";
		else if (this.mode === "closed") status = "Left the lobby";
		else if (m.phase === "pregame") {
			const wait = this.waitLeft;
			status = (this.mode === "local" ? "Practice lobby" : this.fieldLabel() + "Lobby") + " · " + humans + " / 4 players" + (wait !== null ? (humans >= 4 ? " · starting in " : " · bots join in ") + Math.ceil(wait) + " s" : "") + " · robots unlock when the match starts";
		} else if (m.phase === "post") {
			const waiting = m.robots.filter((r) => !r.bot && !this.again.has(r.id)).length;
			status = !this.again.has(this.myId) ? "Match over · press Play again for another round" : waiting > 0 ? "Waiting for " + waiting + " more player" + (waiting === 1 ? "" : "s") + " to press Play again" : "Starting the next round…";
		} else status = this.fieldLabel() + (m.phase === "auto" ? "AUTO" : m.phase === "transition" ? "Get ready" : "Match") + " · " + humans + " player" + (humans === 1 ? "" : "s");
		if (this.mySlot < 0 && this.mode === "lobby" && m.robots.length > 0) status += " · watching (waiting for a spot)";
		return {
			mode: this.mode,
			status,
			isHost: this.isHost,
			online: this.online.count,
			roster,
			waitLeft: m.phase === "pregame" ? this.waitLeft : null,
			canStartNow: this.isHost && m.phase === "pregame",
			canPlayAgain: m.phase === "post" && !this.again.has(this.myId),
			canNewMatch: this.canNewMatch()
		};
	}
	async close() {
		if (this.closed) return;
		this.closed = true;
		this.mode = "closed";
		this.online.advertise(null);
		await this.lobby?.close();
		this.lobby = null;
		this.online.release();
	}
};
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
//#endregion
//#region src/hub/multiplayer/PoseSmoother.ts
const SMOOTH_SECONDS = .15;
const TELEPORT_M = .75;
function wrap(angle) {
	return Math.atan2(Math.sin(angle), Math.cos(angle));
}
var PoseSmoother = class {
	robots = /* @__PURE__ */ new Map();
	update(robots, dt) {
		const out = /* @__PURE__ */ new Map();
		const fade = dt > 0 ? Math.exp(-dt / (SMOOTH_SECONDS / 3)) : 1;
		for (const [id, state] of robots) {
			const prev = this.robots.get(id);
			let ox = 0, oy = 0, oh = 0;
			if (prev !== void 0 && dt > 0) {
				const jx = prev.last.x + prev.last.vx * dt - state.x;
				const jy = prev.last.y + prev.last.vy * dt - state.y;
				const jh = wrap(prev.last.heading + prev.last.omega * dt - state.heading);
				ox = (prev.ox + jx) * fade;
				oy = (prev.oy + jy) * fade;
				oh = wrap(prev.oh + jh) * fade;
				if (Math.hypot(ox, oy) > TELEPORT_M) ox = oy = oh = 0;
			} else if (prev !== void 0) ({ox, oy, oh} = prev);
			this.robots.set(id, {
				last: { ...state },
				ox,
				oy,
				oh
			});
			out.set(id, {
				x: state.x + ox,
				y: state.y + oy,
				heading: wrap(state.heading + oh)
			});
		}
		for (const id of [...this.robots.keys()]) if (!robots.has(id)) this.robots.delete(id);
		return out;
	}
	clear() {
		this.robots.clear();
	}
};
//#endregion
//#region src/hub/flowerAnim.ts
const HELD_KEY = "RealOutputs/Field/HeldPollen";
const FLOWER_HELD_KEY = "/SolversSim/Anim/FlowerHeld";
const ROBOT = "RealOutputs/Field/Robot";
const GLIDE_SECONDS = .12;
const ROLL_SECONDS = .4;
const MIN_ROLL_SECONDS = .1;
const SUB_STEP = .005;
const SLOT = 2.8 * .0254;
const POLLEN_RADIUS = 1.4 * .0254;
const INTAKE_FRONT = 10.064 * .0254;
const WEDGE_TIP = 13.21 * .0254;
function parseList(bytes) {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	const out = [];
	for (let i = 0; (i + 1) * 24 <= bytes.byteLength; i++) out.push([
		view.getFloat64(i * 24, true),
		view.getFloat64(i * 24 + 8, true),
		view.getFloat64(i * 24 + 16, true)
	]);
	return out;
}
const smooth = (x) => {
	const c = Math.min(1, Math.max(0, x));
	return c * c * (3 - 2 * c);
};
const lerp$1 = (a, b, t) => a + (b - a) * t;
const rollEase = (u) => .8 * Math.min(1, Math.max(0, u)) ** 2 + .2 * smooth(u);
const lerpVec = (a, b, t) => [
	lerp$1(a[0], b[0], t),
	lerp$1(a[1], b[1], t),
	lerp$1(a[2], b[2], t)
];
const near = (a, b, tolerance = 2e-4) => Math.abs(a[0] - b[0]) < tolerance && Math.abs(a[1] - b[1]) < tolerance && Math.abs(a[2] - b[2]) < tolerance;
function findColumns(list) {
	const columns = [];
	for (const [x, y, z] of list) {
		if (z < POLLEN_RADIUS * 1.2 || z > .4) continue;
		let column = columns.find((c) => Math.hypot(c.x - x, c.y - y) < .02);
		if (column === void 0) {
			column = {
				x,
				y,
				zs: []
			};
			columns.push(column);
		}
		column.zs.push(z);
	}
	return columns.filter((c) => c.zs.length >= 2).map((c) => ({
		x: c.x,
		y: c.y,
		bottomZ: Math.min(...c.zs)
	}));
}
function wedgePickups() {
	const times = [];
	for (const key of window.log.getFieldKeys()) {
		if (!/^RealOutputs\/Sim\/Pollen\/transitions\/\d+$/.test(key)) continue;
		const set = window.log.getString(key, -Infinity, Infinity);
		set?.values.forEach((value, i) => {
			if (/^\S+\s+SCORED->HELD\s+pollinator-wedge/.test(value)) times.push(set.timestamps[i]);
		});
	}
	return times.sort((a, b) => a - b);
}
function robotAt(t) {
	const get = (suffix) => {
		const set = window.log.getNumber(ROBOT + suffix, t, t);
		return set !== void 0 && set.values.length > 0 ? set.values[0] : null;
	};
	const x = get("/translation/x");
	const y = get("/translation/y");
	const heading = get("/rotation/value");
	return x === null || y === null || heading === null ? null : {
		x,
		y,
		heading
	};
}
function applyFlowerAnimation() {
	const ok = buildFlowerAnimation();
	if (!ok) {
		usePollenSource(POLLEN_LIST_KEY);
		useHeldSource(HELD_KEY);
	}
	return ok;
}
function buildFlowerAnimation() {
	const log = window.log;
	const pollen = log.getRaw(POLLEN_LIST_KEY, -Infinity, Infinity);
	const held = log.getRaw(HELD_KEY, -Infinity, Infinity);
	if (pollen === void 0 || pollen.timestamps.length < 3 || held === void 0 || held.timestamps.length === 0) return false;
	const pickups = wedgePickups();
	if (pickups.length === 0) return false;
	const times = pollen.timestamps;
	const original = pollen.values.map(parseList);
	const columns = findColumns(original[0]);
	if (columns.length === 0) return false;
	const heldFrames = held.values.map(parseList);
	const frameAtOrAfter = (t) => {
		let lo = 0;
		let hi = times.length - 1;
		while (lo < hi) {
			const mid = lo + hi >> 1;
			if (times[mid] < t - 1e-9) lo = mid + 1;
			else hi = mid;
		}
		return lo;
	};
	const inColumn = (p, column) => Math.hypot(p[0] - column.x, p[1] - column.y) < .02 && p[2] > POLLEN_RADIUS * 1.2;
	const rolls = [];
	const glides = [];
	const hides = [];
	for (const t0 of pickups) {
		const robot = robotAt(Math.max(times[0], t0 - .02));
		if (robot === null) continue;
		const tip = [robot.x + Math.cos(robot.heading) * WEDGE_TIP, robot.y + Math.sin(robot.heading) * WEDGE_TIP];
		let column;
		let best = .45;
		for (const c of columns) {
			const d = Math.hypot(c.x - tip[0], c.y - tip[1]);
			if (d < best) {
				best = d;
				column = c;
			}
		}
		if (column === void 0) continue;
		const around = frameAtOrAfter(t0);
		const count = (f) => original[f].filter((p) => inColumn(p, column)).length;
		let leave = around;
		for (let f = Math.max(1, around - 3); f <= Math.min(times.length - 1, around + 3); f++) if (count(f) < count(f - 1)) {
			leave = f;
			break;
		}
		if (leave < 1 || leave >= times.length - 1) continue;
		const before = original[leave - 1].filter((p) => inColumn(p, column)).sort((a, b) => a[2] - b[2]);
		if (before.length === 0) continue;
		const taken = before[0];
		const heldIndex = Math.min(heldFrames.length - 1, Math.max(0, frameAtOrAfterHeld(held.timestamps, times[leave] - 1e-6)));
		let holdFrame = heldIndex;
		for (let h = Math.max(1, heldIndex - 2); h <= Math.min(heldFrames.length - 1, heldIndex + 3); h++) if (heldFrames[h].length > heldFrames[h - 1].length) {
			holdFrame = h;
			break;
		}
		const target = heldFrames[holdFrame][heldFrames[holdFrame].length - 1];
		const robotNow = robotAt(times[leave]) ?? robot;
		const mouth = [
			robotNow.x + Math.cos(robotNow.heading) * INTAKE_FRONT,
			robotNow.y + Math.sin(robotNow.heading) * INTAKE_FRONT,
			POLLEN_RADIUS
		];
		if (target !== void 0 && heldFrames[holdFrame].length > heldFrames[Math.max(0, holdFrame - 1)].length) {
			let launchAt = Infinity;
			for (let h = holdFrame + 1; h < heldFrames.length; h++) if (heldFrames[h].length < heldFrames[h - 1].length) {
				launchAt = held.timestamps[h];
				break;
			}
			const start = times[leave];
			const arrive = Math.max(start + MIN_ROLL_SECONDS, Math.min(start + ROLL_SECONDS, launchAt - .03));
			rolls.push({
				start,
				end: arrive,
				from: taken,
				mouth,
				to: target
			});
			hides.push({
				holdFrame,
				arrive
			});
		}
		for (const now of original[leave].filter((p) => inColumn(p, column))) {
			const old = [
				now[0],
				now[1],
				now[2] + SLOT
			];
			if (before.some((p) => near(p, old, .003))) glides.push({
				start: times[leave],
				end: times[leave] + GLIDE_SECONDS,
				from: old,
				to: now
			});
		}
	}
	if (rolls.length === 0 && glides.length === 0) return false;
	const outTimes = [];
	const outLists = [];
	for (let f = 0; f < times.length; f++) {
		const next = f + 1 < times.length ? times[f + 1] : times[f] + (times[f] - times[Math.max(0, f - 1)] || .02);
		const steps = rolls.some((r) => r.start < next - 1e-9 && r.end > times[f] + 1e-9) || glides.some((g) => g.start < next - 1e-9 && g.end > times[f] + 1e-9) ? Math.min(20, Math.max(1, Math.round((next - times[f]) / SUB_STEP))) : 1;
		for (let j = 0; j < steps; j++) {
			const t = times[f] + j * (next - times[f]) / steps;
			const list = original[f].map((p) => [...p]);
			for (const g of glides) {
				if (t < g.start - 1e-9 || t >= g.end) continue;
				const index = original[f].findIndex((p) => near(p, g.to));
				if (index >= 0) list[index] = lerpVec(g.from, g.to, rollEase((t - g.start) / (g.end - g.start)));
			}
			for (const r of rolls) if (t >= r.start - 1e-9 && t < r.end) list.push(rollPosition(r.from, r.mouth, r.to, (t - r.start) / (r.end - r.start)));
			outTimes.push(t);
			outLists.push(list);
		}
	}
	const holdTimes = held.timestamps;
	const arrivals = hides.map((h) => h.arrive).filter((t) => !holdTimes.some((x) => Math.abs(x - t) < 1e-6));
	const sampleTimes = [...holdTimes, ...arrivals].sort((a, b) => a - b);
	const hiddenAt = (t) => hides.filter((h) => holdTimes[h.holdFrame] <= t + 1e-9 && t < h.arrive - 1e-9).length;
	const holdAt = (t) => {
		let lo = 0;
		let hi = holdTimes.length - 1;
		while (lo < hi) {
			const mid = lo + hi + 1 >> 1;
			if (holdTimes[mid] <= t + 1e-9) lo = mid;
			else hi = mid - 1;
		}
		return heldFrames[lo];
	};
	log.deleteFieldsWithPrefix(FLOWER_POLLEN_KEY);
	outTimes.forEach((t, i) => log.putTranslation3dArray(FLOWER_POLLEN_KEY, t, outLists[i]));
	log.deleteFieldsWithPrefix(FLOWER_HELD_KEY);
	sampleTimes.forEach((t) => {
		const list = holdAt(t);
		log.putTranslation3dArray(FLOWER_HELD_KEY, t, list.slice(0, Math.max(0, list.length - hiddenAt(t))));
	});
	usePollenSource(FLOWER_POLLEN_KEY);
	useHeldSource(FLOWER_HELD_KEY);
	return true;
}
function rollPosition(from, mouth, to, u) {
	const s = rollEase(u);
	const a = (1 - s) * (1 - s);
	const b = 2 * (1 - s) * s;
	const c = s * s;
	return [
		a * from[0] + b * mouth[0] + c * to[0],
		a * from[1] + b * mouth[1] + c * to[1],
		a * from[2] + b * mouth[2] + c * to[2]
	];
}
function frameAtOrAfterHeld(timestamps, t) {
	let lo = 0;
	let hi = timestamps.length - 1;
	while (lo < hi) {
		const mid = lo + hi >> 1;
		if (timestamps[mid] < t - 1e-9) lo = mid + 1;
		else hi = mid;
	}
	return lo;
}
function useHeldSource(key) {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		if (tab.type !== TabType_default.Field3d) continue;
		const controller = tab.controller;
		if (controller === null || !Array.isArray(controller.sources)) continue;
		for (const source of controller.sources) if ((source.logKey === HELD_KEY || source.logKey === "/SolversSim/Anim/FlowerHeld") && source.logKey !== key) {
			source.logKey = key;
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
//#endregion
//#region src/hub/simLayout.ts
const SIM_ROBOT_KEY = "RealOutputs/Field/Robot";
const LEG_KEY = "RealOutputs/Auto/leg";
const SIM_LAYOUT_URL = "layouts/biobuzz-sim.json";
let lastHandledLog = null;
const VIEW_TYPES = [
	TabType_default.LineGraph,
	TabType_default.Field2d,
	TabType_default.Field3d,
	TabType_default.Mechanism
];
function isUnconfiguredView(tab) {
	if (!VIEW_TYPES.includes(tab.type)) return false;
	const controller = tab.controller;
	if (controller === null || typeof controller !== "object") return true;
	return [
		"sources",
		"leftSources",
		"rightSources",
		"discreteSources"
	].map((key) => controller[key]).filter((value) => Array.isArray(value)).every((list) => list.length === 0);
}
function field3dState(tab) {
	if (tab.type === TabType_default.Field3d) return tab.controller;
	if (tab.type === TabType_default.CameraPov) return tab.controller?.field3d ?? null;
	return null;
}
const TIPPING_FIELD_ID = "FTC:BioBuzz Sim Field";
const HIVE_SOURCE_KEY = "RealOutputs/Field/HiveRed";
const HIVE_MODELS = {
	"RealOutputs/Field/HiveRed": "BioBuzz HIVE Red",
	"RealOutputs/Field/HiveBlue": "BioBuzz HIVE Blue"
};
function isHiveModel(name) {
	return Object.values(HIVE_MODELS).includes(name);
}
function restoreHiveModels() {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		for (const source of controller.sources) {
			const model = HIVE_MODELS[source.logKey];
			if (model !== void 0 && source.options !== void 0 && source.options.model !== model) {
				source.options.model = model;
				changed = true;
			}
		}
	}
	if (changed) window.tabs.restoreState(state);
}
const STALE_ANIM_PREFIX = "/SolversSim/Anim/";
const NECTAR_VARIANTS = {
	"RealOutputs/Field/NectarRed": "Nectar (Red)",
	"RealOutputs/Field/NectarBlue": "Nectar (Blue)"
};
function restoreRealSources() {
	const keys = new Set(window.log.getFieldKeys());
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		const field = (window.assets?.field3ds ?? []).find((f) => f.id === controller.game);
		for (const source of controller.sources) {
			if (source.logKey.startsWith(STALE_ANIM_PREFIX) && !keys.has(source.logKey)) {
				const real = "RealOutputs/Field/" + source.logKey.slice(17);
				if (keys.has(real)) {
					source.logKey = real;
					changed = true;
				}
			}
			const variant = NECTAR_VARIANTS[source.logKey];
			if (variant !== void 0 && source.options !== void 0 && source.options.variant !== variant && (field === void 0 || field.gamePieces.some((piece) => piece.name === variant))) {
				source.options.variant = variant;
				changed = true;
			}
		}
	}
	if (changed) window.tabs.restoreState(state);
}
const MATCH_MISSES_KEY = "/SolversSim/AutoCheck/Match/Misses";
const MATCH_TRAIL_KEYS = [
	0,
	1,
	2,
	3
].map((i) => "/SolversSim/AutoCheck/Match/Trail" + i);
function addMatchMissesSource() {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		if (!controller.sources.some((source) => source.logKey === HIVE_SOURCE_KEY)) continue;
		if (controller.sources.some((source) => source.logKey === MATCH_MISSES_KEY)) continue;
		controller.sources.push({
			type: "gamePiece",
			logKey: MATCH_MISSES_KEY,
			logType: "Translation3d[]",
			visible: true,
			options: { variant: "Pollen" }
		});
		for (const key of MATCH_TRAIL_KEYS) controller.sources.push({
			type: "trajectory",
			logKey: key,
			logType: "Translation3d[]",
			visible: true,
			options: {
				color: "#ff3b30",
				size: "bold"
			}
		});
		changed = true;
	}
	if (changed) window.tabs.restoreState(state);
}
const ROBOT_SOURCE_KEYS = [SIM_ROBOT_KEY, "RealOutputs/Field/RobotBelief"];
const GENERIC_ROBOT_PATH = /Robot_FTCSimpleDriveBase|Robot_FRCKitBot|[\\/]lite[\\/]static[\\/]bundledAssets[\\/]/;
const TEAM_CAD = "BioBuzz CAD";
let askedForCad = false;
let robotCheckPending = false;
function retryRobotModelCheck() {
	if (robotCheckPending && !window.preferences?.plainMode) checkRobotModel();
}
function useRobotModel(model, allRobots = false) {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		for (const source of controller.sources) if ((ROBOT_SOURCE_KEYS.includes(source.logKey) || allRobots && source.type === "robot" && !(source.logKey in HIVE_MODELS)) && source.options !== void 0 && source.options.model !== model) {
			source.options.model = model;
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
function checkRobotModel() {
	const robots = window.assets?.robots;
	if (robots === void 0) {
		robotCheckPending = true;
		return;
	}
	robotCheckPending = false;
	const isTeamCad = (name) => {
		const robot = robots.find((r) => r.name === name);
		return robot !== void 0 && robot.isFTC && !GENERIC_ROBOT_PATH.test(robot.path) && !Object.values(HIVE_MODELS).includes(robot.name);
	};
	let current = void 0;
	for (const tab of window.tabs.saveState().tabs) {
		const source = field3dState(tab)?.sources?.find((s) => s.logKey === SIM_ROBOT_KEY);
		if (source !== void 0) current = source.options?.model;
	}
	if (current === void 0 || isTeamCad(current)) return;
	const teamCads = robots.filter((r) => isTeamCad(r.name)).map((r) => r.name);
	if (teamCads.length > 0) useRobotModel(teamCads.includes("BioBuzz CAD") ? TEAM_CAD : teamCads[0]);
	else if (!askedForCad && !window.preferences?.skipRobotCadPrompt) {
		askedForCad = true;
		window.sendMainMessage("prompt-robot-cad");
	}
}
function removeSolversTabs() {
	const state = window.tabs.saveState();
	const selected = state.tabs[state.selected];
	const tabs = state.tabs.filter((tab) => !SOLVERS_TAB_TYPES.includes(tab.type));
	if (tabs.length === state.tabs.length) return;
	const index = tabs.indexOf(selected);
	window.tabs.restoreState({
		selected: index >= 0 ? index : 0,
		tabs
	});
}
function useTippingField() {
	if (!(window.assets?.field3ds ?? []).some((field) => field.id === "FTC:BioBuzz Sim Field")) return;
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		if (!controller.sources.some((source) => source.logKey === HIVE_SOURCE_KEY)) continue;
		if (controller.game !== "FTC:BioBuzz Sim Field") {
			controller.game = TIPPING_FIELD_ID;
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
function standardFtcField() {
	const fields = (window.assets?.field3ds ?? []).filter((field) => field.isFTC && field.id !== "FTC:BioBuzz Sim Field");
	const year = (id) => Number(/(20\d{2})/.exec(id)?.[1] ?? -1);
	return fields.reduce((best, field) => best === void 0 || year(field.id) > year(best.id) ? field : best, void 0)?.id;
}
function syncFieldToLog() {
	if (window.assets === void 0 || window.assets === null) return;
	const hasSimLog = window.log.getFieldKeys().includes(SIM_ROBOT_KEY);
	if (!hasSimLog) lastHandledLog = null;
	const simFieldInstalled = window.assets.field3ds.some((field) => field.id === TIPPING_FIELD_ID);
	const wanted = hasSimLog && simFieldInstalled ? TIPPING_FIELD_ID : standardFtcField();
	if (wanted === void 0) return;
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = field3dState(tab);
		if (controller === null || !Array.isArray(controller.sources)) continue;
		if (!controller.sources.some((source) => source.logKey === HIVE_SOURCE_KEY)) continue;
		if (controller.game !== wanted) {
			controller.game = wanted;
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
function addAutoCheckTab() {
	const state = window.tabs.saveState();
	if (state.tabs.some((tab) => tab.type === TabType_default.AutoCheck)) return;
	state.tabs.push({
		type: TabType_default.AutoCheck,
		title: "",
		controller: null,
		controllerUUID: createUUID(),
		renderer: null,
		controlsHeight: 0
	});
	window.tabs.restoreState(state);
}
function startTime() {
	const range = window.log.getTimestampRange();
	if (window.log.getType(LEG_KEY) === LoggableType_default.String) {
		const legs = window.log.getString(LEG_KEY, -Infinity, Infinity);
		if (legs !== void 0) {
			const index = legs.values.findIndex((value) => value === "START");
			if (index >= 0) return legs.timestamps[index];
		}
	}
	return range[0];
}
const OLD_MATCH_WORLD_PREFIX = "/SolversSim/AutoCheck/Match/World/";
function restoreLoggedSources() {
	const state = window.tabs.saveState();
	let changed = false;
	for (const tab of state.tabs) {
		const controller = tab.controller;
		if (controller === null || !Array.isArray(controller.sources)) continue;
		for (const source of controller.sources) if (source.logKey.startsWith(OLD_MATCH_WORLD_PREFIX)) {
			source.logKey = "RealOutputs/Field/" + source.logKey.slice(34);
			changed = true;
		}
	}
	if (changed) window.tabs.restoreState(state);
}
async function maybeApplySimLayout(logName) {
	if (logName === lastHandledLog) return;
	if (!window.log.getFieldKeys().includes(SIM_ROBOT_KEY)) return;
	lastHandledLog = logName;
	restoreLoggedSources();
	const current = window.tabs.saveState();
	if (!current.tabs.filter((tab) => tab.type === TabType_default.Field2d || tab.type === TabType_default.Field3d).some((tab) => !isUnconfiguredView(tab))) {
		let layout;
		try {
			layout = await (await fetch(SIM_LAYOUT_URL)).json();
		} catch (error) {
			console.error("Could not load the BioBuzz sim layout", error);
			return;
		}
		const simTabs = layout.hubs?.[0]?.state?.tabs;
		if (simTabs === void 0) return;
		const kept = current.tabs.filter((tab) => !isUnconfiguredView(tab));
		const hasDocs = kept.some((tab) => tab.type === TabType_default.Documentation);
		const added = simTabs.tabs.filter((tab) => !(hasDocs && tab.type === TabType_default.Documentation));
		const merged = {
			selected: 0,
			tabs: [...kept, ...added]
		};
		const field3d = merged.tabs.findIndex((tab, i) => i >= kept.length && tab.type === TabType_default.Field3d);
		merged.selected = field3d >= 0 ? field3d : kept.length;
		window.tabs.restoreState(merged);
	}
	useTippingField();
	restoreRealSources();
	restoreHiveModels();
	if (!window.preferences?.plainMode) try {
		applyFlowerAnimation();
	} catch (error) {
		console.error("FLOWER pickup animation failed", error);
	}
	if (window.preferences?.plainMode) removeSolversTabs();
	else {
		addAutoCheckTab();
		addMatchMissesSource();
		checkRobotModel();
	}
	window.selection.setSelectedTime(startTime());
	window.selection.play();
}
//#endregion
//#region src/hub/controllers/DriveSimController.ts
const DEG = Math.PI / 180;
const DRIVE_SIM_LOG_PREFIX = "/SolversSim/Drive";
function defaultConfig() {
	return {
		drivetrain: { ...DEFAULT_DRIVETRAIN },
		fieldCentric: false,
		display: "3d",
		view: "driver",
		shooting: {
			aim: "turret",
			autoSpeed: true,
			applyError: true,
			shotsPerSecond: 3
		},
		startMode: "alliance",
		start: {
			x: -1.2,
			y: -1.2,
			headingDeg: 0
		},
		robotModel: "",
		turret: { ...DEFAULT_TURRET }
	};
}
function mergeConfig(saved) {
	const base = defaultConfig();
	if (typeof saved !== "object" || saved === null) return base;
	const s = saved;
	const drivetrain = {
		...base.drivetrain,
		...s.drivetrain
	};
	const old = s.drivetrain ?? {};
	const near = (v, x) => typeof v === "number" && Math.abs(v - x) < 1e-4;
	if (old.frameOffset === void 0 && near(old.length, 18 * .0254) && near(old.width, 18 * .0254)) {
		drivetrain.length = base.drivetrain.length;
		drivetrain.width = base.drivetrain.width;
		drivetrain.frameOffset = base.drivetrain.frameOffset;
		if (near(old.trackWidth, 15 * .0254)) drivetrain.trackWidth = base.drivetrain.trackWidth;
		if (near(old.wheelBase, 13 * .0254)) drivetrain.wheelBase = base.drivetrain.wheelBase;
	}
	return {
		drivetrain,
		fieldCentric: typeof s.fieldCentric === "boolean" ? s.fieldCentric : base.fieldCentric,
		display: s.display === "2d" ? "2d" : "3d",
		view: s.view === "x-right" || s.view === "x-up" ? s.view : "driver",
		shooting: {
			...base.shooting,
			...s.shooting
		},
		startMode: s.startMode === "custom" ? "custom" : "alliance",
		start: {
			...base.start,
			...s.start
		},
		robotModel: typeof s.robotModel === "string" && !isHiveModel(s.robotModel) ? s.robotModel : "",
		turret: {
			...base.turret,
			...s.turret
		}
	};
}
const SECTIONS$1 = [
	{
		title: "Drivetrain",
		fields: [
			{
				kind: "select",
				path: "drivetrain.type",
				label: "Type",
				options: [
					{
						value: "mecanum",
						label: "Mecanum"
					},
					{
						value: "swerve",
						label: "Swerve"
					},
					{
						value: "tank",
						label: "Tank / differential"
					}
				]
			},
			{
				kind: "number",
				path: "drivetrain.maxSpeed",
				label: "Top speed",
				unit: "m/s",
				step: .1,
				min: .1,
				max: 6,
				hint: "Wheel surface top speed at nominal voltage"
			},
			{
				kind: "number",
				path: "drivetrain.maxAccel",
				label: "Acceleration",
				unit: "m/s²",
				step: .5,
				min: .5,
				max: 20,
				hint: "Traction limit; above this the wheels slip"
			},
			{
				kind: "number",
				path: "drivetrain.brakeDecel",
				label: "Braking",
				unit: "m/s²",
				step: .5,
				min: .5,
				max: 20,
				hint: "How hard the robot stops when you let go (BRAKE mode) and how hard it resists a shove"
			},
			{
				kind: "number",
				path: "drivetrain.maxTurnRateDeg",
				label: "Turn rate",
				unit: "°/s",
				step: 10,
				min: 10
			},
			{
				kind: "number",
				path: "drivetrain.maxTurnAccelDeg",
				label: "Turn accel.",
				unit: "°/s²",
				step: 50,
				min: 50
			},
			{
				kind: "number",
				path: "drivetrain.strafeEfficiency",
				label: "Strafe efficiency",
				unit: "×",
				step: .05,
				min: .3,
				max: 1,
				hint: "Mecanum only: strafe speed as a fraction of forward speed"
			},
			{
				kind: "number",
				path: "drivetrain.batteryVolts",
				label: "Battery (rested)",
				unit: "V",
				step: .1,
				min: 9,
				max: 14,
				hint: "Charged-pack voltage at the start; Reset robot puts a fresh pack in"
			},
			{
				kind: "number",
				path: "drivetrain.batterySagVolts",
				label: "Sag at full load",
				unit: "V",
				step: .1,
				min: 0,
				max: 4,
				hint: "How far the voltage dips when you floor it (0 = ideal battery)"
			},
			{
				kind: "number",
				path: "drivetrain.batteryDrainVoltsPerMin",
				label: "Drain",
				unit: "V/min",
				step: .05,
				min: 0,
				max: 3,
				hint: "Resting voltage lost per minute of hard driving"
			},
			{
				kind: "number",
				path: "drivetrain.length",
				label: "Robot length",
				unit: "m",
				step: .01,
				min: .15,
				max: .6
			},
			{
				kind: "number",
				path: "drivetrain.width",
				label: "Robot width",
				unit: "m",
				step: .01,
				min: .15,
				max: .6
			},
			{
				kind: "number",
				path: "drivetrain.frameOffset",
				label: "Frame ahead of center",
				unit: "m",
				step: .005,
				min: -.2,
				max: .2,
				hint: "How far the frame's middle sits ahead of the robot's pose point (the drive axles' midpoint)"
			}
		]
	},
	{
		title: "Driving",
		fields: [
			{
				kind: "select",
				path: "display",
				label: "Display",
				options: [{
					value: "3d",
					label: "3D field (same as the auto sim)"
				}, {
					value: "2d",
					label: "2D top-down"
				}],
				hint: "3D uses the same field, robot CAD and graphics level as the auto sim's 3D Field tab"
			},
			{
				kind: "checkbox",
				path: "fieldCentric",
				label: "Field-centric (F)",
				hint: "Off = robot-centric like the real TeleOp"
			},
			{
				kind: "select",
				path: "view",
				label: "2D view",
				options: [
					{
						value: "driver",
						label: "Driver station (your wall at bottom)"
					},
					{
						value: "x-up",
						label: "+X up the screen"
					},
					{
						value: "x-right",
						label: "+X to the right"
					}
				]
			}
		]
	},
	{
		title: "Shooting",
		fields: [
			{
				kind: "select",
				path: "shooting.aim",
				label: "Aim",
				options: [{
					value: "turret",
					label: "Turret (auto-aims)"
				}, {
					value: "fixed",
					label: "Fixed (aim robot)"
				}]
			},
			{
				kind: "checkbox",
				path: "shooting.autoSpeed",
				label: "Auto exit speed (solves on the move)",
				hint: "Off = always use the exit speed from the Shot Lab tab"
			},
			{
				kind: "checkbox",
				path: "shooting.applyError",
				label: "Apply Shot Lab error sources",
				hint: "Uses the error sources enabled in the Shot Lab tab"
			},
			{
				kind: "number",
				path: "shooting.shotsPerSecond",
				label: "Fire rate",
				unit: "/s",
				step: .5,
				min: .5,
				max: 10
			}
		]
	},
	{
		title: "Turret",
		fields: [{
			kind: "number",
			path: "turret.rangeDeg",
			label: "Travel each way",
			unit: "°",
			step: 5,
			min: 0,
			max: 180,
			hint: "How far the turret turns from straight ahead (robot repo: 177.5°). 0 = not calibrated: the turret stays straight and you aim with the robot"
		}, {
			kind: "number",
			path: "turret.speedDegPerSec",
			label: "Turn speed",
			unit: "°/s",
			step: 30,
			min: 0,
			max: 2e3,
			hint: "How fast the turret swings (measure it, or RobotConstants.ts MECHANISMS.turret). 0 = not calibrated"
		}]
	},
	{
		title: "Start position",
		collapsed: true,
		fields: [
			{
				kind: "select",
				path: "startMode",
				label: "Start",
				options: [{
					value: "alliance",
					label: "Alliance start (game preset)"
				}, {
					value: "custom",
					label: "Custom"
				}],
				hint: "Alliance start uses the Shot Lab alliance and the season's legal starting position"
			},
			{
				kind: "number",
				path: "start.x",
				label: "X",
				unit: "m",
				step: .05,
				min: -1.6,
				max: 1.6
			},
			{
				kind: "number",
				path: "start.y",
				label: "Y",
				unit: "m",
				step: .05,
				min: -1.6,
				max: 1.6
			},
			{
				kind: "number",
				path: "start.headingDeg",
				label: "Heading",
				unit: "°",
				step: 5
			}
		]
	}
];
const HANDLED_KEYS = new Set([
	"Enter",
	"KeyW",
	"KeyA",
	"KeyS",
	"KeyD",
	"KeyF",
	"KeyX",
	"KeyR",
	"KeyC",
	"Space",
	"ShiftLeft",
	"ShiftRight",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
]);
const DEADBAND = .08;
const PRECISE_CLEAR_RATE = 2.5;
const FAST_CLEAR_RATE = 6;
function deadband(v) {
	if (Math.abs(v) < DEADBAND) return 0;
	const s = (Math.abs(v) - DEADBAND) / (1 - DEADBAND);
	return Math.sign(v) * s * s;
}
var DriveSimController = class DriveSimController {
	UUID = createUUID();
	static liveOwner = null;
	CANVAS;
	STAGE;
	form;
	recordButton;
	config = defaultConfig();
	state;
	keys = /* @__PURE__ */ new Set();
	lastFrameMs = null;
	smoother = new PoseSmoother();
	smoothPoses = /* @__PURE__ */ new Map();
	shotConfig = getSharedShotLabConfig();
	rng = new Random(Date.now() & 4294967295);
	world = new TeleopWorld();
	shots = [];
	feed = [];
	shotCount = 0;
	firedCount = 0;
	hitCount = 0;
	nextShotId = 0;
	lastShotTime = -Infinity;
	burstIndex = 0;
	solution = {
		valid: false,
		exitSpeed: 0,
		turretYawDeg: 0,
		distance: 0
	};
	turretYaw = 0;
	lastSolveTime = -Infinity;
	trail = [];
	lastTrailTime = -Infinity;
	clearMode = "none";
	lastIntake = false;
	lastReverse = false;
	lastShotCell = "audience";
	lastShotTrail = [];
	field3d;
	layoutTab = void 0;
	notice = null;
	force2d = false;
	autoRecording = false;
	starting3d = false;
	lastCommandMs = 0;
	watchdog = null;
	inputSource = "none";
	gamepadConnected = false;
	padStatus = {
		connected: false,
		name: "",
		standard: true,
		active: false,
		windowFocused: true,
		sticks: [
			0,
			0,
			0,
			0
		],
		buttons: [],
		triggers: [0, 0]
	};
	lastPadInputMs = 0;
	gamepadButtons = [];
	playMode = "solo";
	session = null;
	ticker = null;
	lastEventSeen = -Infinity;
	multiSourcesKey = "";
	playPanel;
	newMatchButton = null;
	lastPanelHtml = "";
	lastPanelUpdate = 0;
	recording = false;
	live = false;
	recordStart = 0;
	lastRecordTime = -Infinity;
	lastSidebarRefresh = 0;
	constructor(root) {
		this.CANVAS = root.getElementsByClassName("drivesim-canvas")[0];
		this.STAGE = root.getElementsByClassName("drivesim-stage")[0];
		const container = root.getElementsByClassName("drivesim-form")[0];
		this.form = new SimForm(container, SECTIONS$1, () => this.config, (spec) => {
			if (spec.path.startsWith("start.")) this.config.startMode = "custom";
			if (spec.path.startsWith("start")) {
				this.form.sync();
				this.resetRobot();
			}
			if (spec.path.startsWith("drivetrain.")) this.state = { ...this.state };
			if (spec.path === "display" && this.config.display === "2d") this.stop3d();
			if (spec.path === "display") this.force2d = false;
		});
		this.form.addAction("Drive", "Focus the field so the keyboard drives the robot", true, () => this.STAGE.focus());
		this.recordButton = this.form.addAction("● Record", "Write the robot pose, speeds, game pieces and shots to the log under /SolversSim/Drive (always on in the 3D display)", false, () => this.toggleRecording());
		this.form.addAction("Reset robot", "Move the robot back to the start position (R)", false, () => {
			this.resetRobot();
			this.STAGE.focus();
		});
		this.newMatchButton = this.form.addAction("New match", "Restock the field (FLOWERs, GARDENs, NECTAR), level the HIVEs and put the robot back on its start with 4 (C)", false, () => {
			this.newMatch();
			this.STAGE.focus();
		});
		const note = document.createElement("div");
		note.innerText = "Shooter, game piece, target and error settings come from the Shot Lab tab.";
		this.form.addNote(note);
		this.buildPlayPanel();
		this.form.sync();
		const holder = document.createElement("div");
		holder.hidden = true;
		const controls = document.getElementById("controller3")?.cloneNode(true) ?? document.createElement("div");
		controls.removeAttribute("id");
		holder.appendChild(controls);
		root.appendChild(holder);
		this.field3d = new Field3dController(controls);
		this.loadLayoutTab();
		const start = this.startPose();
		this.state = makeDriveState(start.x, start.y, start.headingDeg);
		this.STAGE.addEventListener("keydown", (event) => {
			if (!HANDLED_KEYS.has(event.code)) return;
			event.preventDefault();
			event.stopPropagation();
			if (event.repeat) return;
			this.keys.add(event.code);
			if (event.code === "KeyF") this.toggleFieldCentric();
			if (event.code === "KeyR" && this.session === null) this.resetRobot();
			if (event.code === "KeyC") this.newMatch();
			if (event.code === "Enter" && this.session !== null) this.session.playAgain();
		});
		this.STAGE.addEventListener("keyup", (event) => {
			if (HANDLED_KEYS.has(event.code)) event.stopPropagation();
			this.keys.delete(event.code);
		});
		this.STAGE.addEventListener("blur", () => this.keys.clear());
		this.STAGE.addEventListener("mousedown", () => this.STAGE.focus(), true);
	}
	toggleFieldCentric() {
		this.config.fieldCentric = !this.config.fieldCentric;
		this.form.sync();
	}
	startPose() {
		if (this.config.startMode === "alliance") {
			const shot = getSharedShotLabConfig();
			const preset = getGamePreset(shot.game.preset);
			if (preset !== null) return preset.starts[shot.game.alliance];
		}
		return this.config.start;
	}
	resetRobot() {
		const start = this.startPose();
		this.state = {
			...makeDriveState(start.x, start.y, start.headingDeg),
			time: this.state?.time ?? 0
		};
		this.trail = [];
	}
	newMatch() {
		if (this.session === null) {
			this.clearShots();
			this.resetRobot();
		} else {
			this.session.newMatch();
			this.updatePlayPanel();
		}
	}
	clearShots() {
		this.shots = [];
		this.feed = [];
		this.shotCount = 0;
		this.firedCount = 0;
		this.hitCount = 0;
		this.clearMode = "none";
		this.lastShotTrail = [];
		this.world.reset();
	}
	runIntake(input) {
		const t = this.state.time;
		if (!input.intake) return;
		const result = this.world.intake(this.state, t);
		if (result.floor === 0 && result.flower < 0) return;
		this.feed.unshift({
			text: (result.flower >= 0 ? "FLOWER pickup" : "Picked up") + " · holding " + this.world.held + " / 4",
			hit: true,
			time: t
		});
		this.feed = this.feed.slice(0, 5);
	}
	display3d() {
		return this.config.display === "3d" && !this.force2d;
	}
	async loadLayoutTab() {
		try {
			const tabs = (await (await fetch(SIM_LAYOUT_URL)).json()).hubs?.[0]?.state?.tabs?.tabs;
			this.layoutTab = tabs?.find((tab) => tab.type === TabType_default.Field3d) ?? null;
		} catch (error) {
			console.error("Drive Sim: could not load the sim layout", error);
			this.layoutTab = null;
		}
		this.applyFieldState();
	}
	applyFieldState() {
		if (this.layoutTab === void 0) return;
		const P = DRIVE_SIM_LOG_PREFIX;
		const keyMap = {
			"RealOutputs/Field/Robot": "/SolversSim/Drive/Pose",
			"RealOutputs/Field/Pollen": "/SolversSim/Drive/Field/Pollen",
			"RealOutputs/Field/HeldPollen": "/SolversSim/Drive/Field/HeldPollen",
			"RealOutputs/Field/NectarRed": "/SolversSim/Drive/Field/NectarRed",
			"RealOutputs/Field/NectarBlue": "/SolversSim/Drive/Field/NectarBlue",
			"RealOutputs/Field/HiveRed": "/SolversSim/Drive/Field/HiveRed",
			"RealOutputs/Field/HiveBlue": "/SolversSim/Drive/Field/HiveBlue",
			"RealOutputs/Field/LastShot": "/SolversSim/Drive/Field/LastShot"
		};
		const hiveKeys = [keyMap["RealOutputs/Field/HiveRed"], keyMap["RealOutputs/Field/HiveBlue"]];
		const fields = window.assets?.field3ds ?? [];
		const tipping = fields.some((field) => field.id === TIPPING_FIELD_ID);
		const robots = window.assets?.robots ?? [];
		const base = this.layoutTab?.controller ?? {};
		let sources = (base.sources ?? []).filter((source) => keyMap[source.logKey] !== void 0).map((source) => ({
			...source,
			logKey: keyMap[source.logKey]
		}));
		if (!tipping) sources = sources.filter((source) => !hiveKeys.includes(source.logKey));
		const layoutRobot = sources.find((source) => source.logKey === "/SolversSim/Drive/Pose");
		const installed = (name) => name !== "" && !isHiveModel(name) && robots.some((robot) => robot.name === name);
		const teamOptions = { ...layoutRobot?.options ?? {} };
		if (layoutRobot !== void 0 && installed(this.config.robotModel)) layoutRobot.options = {
			...layoutRobot.options,
			model: this.config.robotModel
		};
		if (this.session !== null) {
			const others = this.otherRobots();
			this.myRobot();
			others.forEach((robot, k) => {
				sources.push({
					...layoutRobot ?? {
						type: "robot",
						logType: "Pose2d",
						visible: true
					},
					logKey: "/SolversSim/Drive/Robots/" + k + "/Pose",
					options: installed(robot.model) ? {
						...teamOptions,
						model: robot.model
					} : { ...teamOptions }
				});
			});
		}
		const withParts = [];
		for (const source of sources) {
			withParts.push(source);
			const m = source.logKey === "/SolversSim/Drive/Pose" ? P : /^(.*\/Robots\/\d+)\/Pose$/.exec(source.logKey)?.[1];
			if (source.type === "robot" && m !== void 0) for (let i = 0; i < 4; i++) withParts.push({
				type: "component",
				logKey: m + "/Components/" + i,
				logType: "Pose3d",
				visible: true,
				options: {}
			});
		}
		sources = withParts;
		const robotChoices = robots.filter((robot) => robot.isFTC && !isHiveModel(robot.name));
		const fallback = (robotChoices.find((robot) => !/[\\/]lite[\\/]static[\\/]bundledAssets[\\/]/.test(robot.path)) ?? robotChoices.find((robot) => robot.name === "Drive Base") ?? robotChoices[0])?.name;
		for (const robotSource of sources.filter((source) => source.logKey === "/SolversSim/Drive/Pose" || /\/Robots\/\d+\/Pose$/.test(source.logKey))) {
			const wantedModel = robotSource.options?.model;
			if (wantedModel !== void 0 && robots.length > 0 && !robots.some((robot) => robot.name === wantedModel) && fallback !== void 0) robotSource.options = {
				...robotSource.options,
				model: fallback
			};
		}
		let game = tipping ? TIPPING_FIELD_ID : void 0;
		if (game === void 0) {
			const year = (id) => Number(/(20\d{2})/.exec(id)?.[1] ?? -1);
			game = fields.filter((field) => field.isFTC && field.id !== "FTC:BioBuzz Sim Field").reduce((best, field) => best === void 0 || year(field.id) > year(best) ? field.id : best, void 0);
		}
		this.notice = tipping || fields.length === 0 ? null : "Tipping field not installed: HIVEs won't tip on screen (the sim still weighs them) and the stock field's own pieces stay put.";
		this.field3d.restoreState({
			...base,
			sources,
			...game !== void 0 ? { game } : {}
		});
	}
	start3d() {
		if (this.live || this.starting3d || !this.display3d()) return;
		this.starting3d = true;
		setTimeout(() => {
			this.starting3d = false;
			if (this.live || !this.display3d()) return;
			if (DriveSimController.liveOwner !== null && DriveSimController.liveOwner !== this) DriveSimController.liveOwner.stop3d();
			if (window.selection.getCurrentLiveTime() !== null) {
				this.force2d = true;
				this.notice = "A live source is connected, so the 3D display is off. Disconnect it to drive in 3D.";
				return;
			}
			if (!this.recording) {
				this.setRecording(true);
				this.autoRecording = true;
			}
			this.live = true;
			DriveSimController.liveOwner = this;
			window.selection.setLiveConnected(() => Math.max(0, this.state.time - this.recordStart));
			this.watchdog = setInterval(() => {
				if (Date.now() - this.lastCommandMs > 2500) this.stop3d();
			}, 1e3);
		}, 0);
	}
	stop3d() {
		if (this.watchdog !== null) clearInterval(this.watchdog);
		this.watchdog = null;
		this.stopLive();
		if (this.autoRecording && this.recording) this.setRecording(false);
		this.autoRecording = false;
	}
	stopLive() {
		if (!this.live) return;
		this.live = false;
		if (DriveSimController.liveOwner === this) DriveSimController.liveOwner = null;
		window.selection.setLiveDisconnected();
	}
	toggleRecording() {
		if (this.recording && this.display3d() && this.live) return;
		this.autoRecording = false;
		this.setRecording(!this.recording);
		this.STAGE.focus();
	}
	setRecording(on) {
		this.recording = on;
		if (!on) this.stopLive();
		if (on) {
			window.log.deleteFieldsWithPrefix(DRIVE_SIM_LOG_PREFIX);
			this.recordStart = this.state.time;
			this.lastRecordTime = -Infinity;
			this.recordButton.innerText = "■ Stop recording";
			this.recordButton.classList.add("recording");
		} else {
			this.recordButton.innerText = "● Record";
			this.recordButton.classList.remove("recording");
		}
		window.sidebar.refresh();
		window.tabs.refresh();
	}
	readInput() {
		const k = (code) => this.keys.has(code) ? 1 : 0;
		const keyboard = {
			up: k("KeyW") + k("ArrowUp") - k("KeyS") - k("ArrowDown"),
			left: k("KeyA") - k("KeyD"),
			turn: k("ArrowLeft") - k("ArrowRight"),
			shoot: this.keys.has("Space"),
			intake: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.keys.has("KeyX"),
			reverse: false,
			speed: 1
		};
		const keyboardActive = keyboard.up !== 0 || keyboard.left !== 0 || keyboard.turn !== 0 || keyboard.shoot || keyboard.intake || keyboard.reverse;
		let pad = null;
		try {
			pad = Array.from(navigator.getGamepads?.() ?? []).find((g) => g !== null && g.connected) ?? null;
		} catch {
			pad = null;
		}
		this.gamepadConnected = pad !== null;
		this.updatePadStatus(pad);
		if (pad !== null) {
			const axis = (i) => pad.axes.length > i ? pad.axes[i] : 0;
			const pressed = (i) => pad.buttons.length > i && pad.buttons[i].pressed;
			const gp = {
				up: -deadband(axis(1)),
				left: -deadband(axis(0)),
				turn: -deadband(axis(2)),
				shoot: pressed(5),
				intake: pressed(2),
				reverse: false,
				speed: 1
			};
			const buttons = pad.buttons.map((b) => b.pressed);
			const edge = (i) => buttons[i] === true && !this.gamepadButtons[i];
			if (edge(4)) this.clearMode = "precise";
			if (edge(3)) this.clearMode = "fast";
			if (edge(16) || edge(17)) this.clearMode = "none";
			if (edge(8) && this.session === null) this.resetRobot();
			if (edge(9)) this.newMatch();
			this.gamepadButtons = buttons;
			if ((gp.up !== 0 || gp.left !== 0 || gp.turn !== 0 || gp.shoot || gp.intake || gp.reverse) && !keyboardActive) {
				this.inputSource = "gamepad";
				return gp;
			}
		}
		if (keyboardActive || this.inputSource !== "gamepad") this.inputSource = document.activeElement === this.STAGE ? "keyboard" : this.gamepadConnected ? "gamepad" : "none";
		return keyboard;
	}
	updatePadStatus(pad) {
		const windowFocused = document.hasFocus();
		if (pad === null) {
			this.padStatus = {
				...this.padStatus,
				connected: false,
				active: false,
				windowFocused,
				name: "",
				buttons: []
			};
			return;
		}
		const axis = (i) => pad.axes.length > i ? pad.axes[i] : 0;
		const buttons = pad.buttons.map((b) => b.pressed);
		const triggers = [pad.buttons[6]?.value ?? 0, pad.buttons[7]?.value ?? 0];
		if (pad.axes.some((a) => Math.abs(a) > .15) || buttons.some((b) => b) || triggers[0] > .1 || triggers[1] > .1) this.lastPadInputMs = Date.now();
		this.padStatus = {
			connected: true,
			name: pad.id,
			standard: pad.mapping === "standard",
			active: Date.now() - this.lastPadInputMs < 700,
			windowFocused,
			sticks: [
				axis(0),
				axis(1),
				axis(2),
				axis(3)
			],
			buttons,
			triggers
		};
	}
	screenView() {
		if (this.config.view !== "driver") return this.config.view;
		return this.myAlliance() === "blue" ? "x-down" : "x-up";
	}
	myAlliance() {
		const mine = this.myRobot();
		return mine !== void 0 ? mine.alliance : this.shotConfig.game.alliance;
	}
	myRobot() {
		const session = this.session;
		return session === null ? void 0 : session.match.robot(session.mySlot);
	}
	toDriveInput(up, left, turn, scale) {
		let x = up;
		let y = left;
		if (this.config.fieldCentric) {
			const view = this.display3d() ? this.myAlliance() === "blue" ? "x-down" : "x-up" : this.screenView();
			if (view === "x-right") {
				x = -left;
				y = up;
			} else if (view === "x-down") {
				x = -up;
				y = -left;
			}
		}
		return {
			x: x * scale,
			y: y * scale,
			turn: turn * scale
		};
	}
	refreshShotConfig() {
		const config = getSharedShotLabConfig();
		config.game.upCell = this.world.upCell(config.game.alliance);
		this.shotConfig = applyGamePreset(config);
	}
	fire(t) {
		this.burstIndex = t - this.lastShotTime < 1 ? this.burstIndex + 1 : 0;
		const solution = computeSolution(this.shotConfig, this.state, this.shootingOptions());
		this.solution = solution;
		const alliance = this.shotConfig.game.alliance;
		const cell = this.world.upCell(alliance);
		const shot = fireShot({
			...this.shotConfig,
			game: {
				...this.shotConfig.game,
				hiveAngles: this.world.hiveAngles()
			}
		}, this.state, this.shootingOptions(), turretCalibrated(this.config.turret) && this.config.shooting.aim === "turret" ? {
			...solution,
			turretYawDeg: this.turretYaw
		} : solution, this.rng, this.nextShotId++, this.burstIndex);
		this.shots.push({
			...shot,
			revealed: false,
			cell,
			alliance
		});
		this.firedCount++;
		this.world.held--;
		this.lastShotTime = t;
		this.lastShotCell = cell;
		const samples = shot.trajectory.samples;
		const end = (shot.trajectory.target?.time ?? shot.trajectory.landing?.time ?? 2) + .05;
		this.lastShotTrail = samples.filter((sample, i) => sample.time <= end && i % 5 === 0).map((sample) => simToLogTranslation([
			sample.position[0],
			sample.position[1],
			sample.position[2]
		]));
		if (this.recording) this.recordShot(shot);
	}
	step() {
		if (this.session !== null) return;
		const now = performance.now();
		const dt = this.lastFrameMs === null ? 0 : Math.min(.05, Math.max(0, (now - this.lastFrameMs) / 1e3));
		this.lastFrameMs = now;
		this.refreshShotConfig();
		const input = this.readInput();
		if (dt > 0) this.state = advanceDrive(this.state, this.toDriveInput(input.up, input.left, input.turn, input.speed), this.config.drivetrain, this.config.fieldCentric, dt, this.preset()?.obstacles ?? []);
		const t = this.state.time;
		const tipsBefore = this.world.hives[0].tips + this.world.hives[1].tips;
		this.world.update(dt, this.state, input.intake && !input.reverse);
		if (this.world.hives[0].tips + this.world.hives[1].tips > tipsBefore) {
			const hive = this.world.hives.find((h) => h.alliance === this.shotConfig.game.alliance) ?? this.world.hives[0];
			this.feed.unshift({
				text: "HIVE TIP · " + hive.alliance + " " + hive.tips + " total",
				hit: true,
				time: t
			});
			this.feed = this.feed.slice(0, 5);
		}
		if (input.intake || input.reverse) this.clearMode = "none";
		this.lastIntake = input.intake && !input.reverse;
		this.lastReverse = input.reverse;
		this.runIntake(input);
		if (t - this.lastSolveTime > .12 || dt === 0) {
			this.solution = computeSolution(this.shotConfig, this.state, this.shootingOptions());
			this.lastSolveTime = t;
		}
		this.turretYaw = this.shootingOptions().aim === "turret" ? stepTurret(this.turretYaw, aimYawDeg(this.shotConfig, this.state, this.solution), this.config.turret, dt) : 0;
		const clearing = this.clearMode !== "none";
		const rate = this.clearMode === "fast" ? FAST_CLEAR_RATE : this.clearMode === "precise" ? PRECISE_CLEAR_RATE : this.config.shooting.shotsPerSecond;
		if ((input.shoot || clearing) && this.world.held > 0 && t - this.lastShotTime >= 1 / Math.max(.1, rate)) {
			const tolerance = this.clearMode === "fast" ? 10 : 4;
			const onTarget = this.shootingOptions().aim !== "turret" || Math.abs(this.turretYaw - aimYawDeg(this.shotConfig, this.state, this.solution)) <= tolerance;
			if ((this.clearMode !== "precise" || this.solution.valid) && onTarget) this.fire(t);
		}
		if (this.clearMode !== "none" && this.world.held === 0) this.clearMode = "none";
		for (const shot of this.shots) {
			const age = t - shot.fireTime;
			const revealTime = shot.trajectory.target?.time ?? shot.trajectory.landing?.time ?? Infinity;
			if (!shot.revealed && (age >= revealTime || shotPositionAt(shot, age) === null)) {
				shot.revealed = true;
				this.shotCount++;
				if (shot.hit) {
					this.hitCount++;
					const crossing = shotPositionAt(shot, age) ?? shotPositionAt(shot, Math.max(0, age - .02));
					this.world.addToCell(shot.alliance, shot.cell, "pollen", crossing ?? void 0);
				}
				this.feed.unshift({
					text: (shot.hit ? "Hit" : "Miss") + " · " + shot.exitSpeed.toFixed(2) + " m/s" + (shot.robotSpeed > .1 ? " · moving " + shot.robotSpeed.toFixed(1) + " m/s" : "") + (shot.bumped ? " · bumped" : ""),
					hit: shot.hit,
					time: t
				});
				this.feed = this.feed.slice(0, 5);
			}
		}
		this.shots = this.shots.filter((shot) => !(shot.revealed && shot.hit));
		const finished = this.shots.filter((s) => s.revealed && shotPositionAt(s, t - s.fireTime) === null);
		for (const s of finished) {
			const p = shotFinalPosition(s);
			if (Math.abs(p[0]) <= FTC_FIELD.halfX && Math.abs(p[1]) <= FTC_FIELD.halfY) this.world.addFloorPiece(p[0], p[1]);
		}
		this.shots = this.shots.filter((s) => !finished.includes(s));
		if (this.world.free.length > 90) this.world.free = this.world.free.slice(-90);
		if (t - this.lastTrailTime > .05) {
			this.trail.push([this.state.x, this.state.y]);
			this.trail = this.trail.slice(-80);
			this.lastTrailTime = t;
		}
		if (this.recording) this.record();
	}
	flightPositions() {
		return this.shots.map((shot) => shotPositionAt(shot, this.state.time - shot.fireTime)).filter((p) => p !== null);
	}
	record() {
		const t = this.state.time - this.recordStart;
		if (t - this.lastRecordTime < .02) return;
		this.lastRecordTime = t;
		const log = window.log;
		const s = this.state;
		log.putPose("/SolversSim/Drive/Pose", t, {
			translation: simToLogTranslation([s.x, s.y]),
			rotation: simToLogHeading(s.heading)
		});
		const c = Math.cos(s.heading);
		const sn = Math.sin(s.heading);
		log.putNumber("/SolversSim/Drive/Velocity/Forward", t, s.vx * c + s.vy * sn);
		log.putNumber("/SolversSim/Drive/Velocity/Left", t, -s.vx * sn + s.vy * c);
		log.putNumber("/SolversSim/Drive/Velocity/TurnRateDegPerSec", t, s.omega / DEG);
		log.putNumber("/SolversSim/Drive/Speed", t, Math.hypot(s.vx, s.vy));
		log.putNumber("/SolversSim/Drive/WheelLoad", t, s.wheelLoad);
		log.putNumber("/SolversSim/Drive/BatteryVolts", t, isFinite(s.batteryVolts) ? s.batteryVolts : this.config.drivetrain.batteryVolts);
		log.putNumber("/SolversSim/Drive/BatteryRestVolts", t, isFinite(s.batteryRest) ? s.batteryRest : this.config.drivetrain.batteryVolts);
		log.putBoolean("/SolversSim/Drive/WallContact", t, s.wallContact);
		log.putBoolean("/SolversSim/Drive/ShotSolutionValid", t, this.solution.valid);
		log.putNumber("/SolversSim/Drive/TargetDistance", t, this.solution.distance);
		log.putNumber("/SolversSim/Drive/TurretYawDeg", t, this.turretYaw);
		this.putParts("/SolversSim/Drive/Components", t, this.turretYaw, this.solution.distance);
		log.putNumber("/SolversSim/Drive/Shots/Fired", t, this.firedCount);
		log.putNumber("/SolversSim/Drive/Held", t, this.world.held);
		log.putNumber("/SolversSim/Drive/Shots/Hits", t, this.hitCount);
		log.putBoolean("/SolversSim/Drive/Intake", t, this.lastIntake);
		log.putNumber("/SolversSim/Drive/Hive/redTips", t, this.world.hives[0].tips);
		log.putNumber("/SolversSim/Drive/Hive/blueTips", t, this.world.hives[1].tips);
		const flight = this.flightPositions();
		log.putTranslation3dArray("/SolversSim/Drive/GamePieces", t, flight.map((p) => simToLogTranslation(p)));
		const F = "/SolversSim/Drive/Field/";
		log.putTranslation3dArray("/SolversSim/Drive/Field/Pollen", t, [...this.world.pollenLog(), ...flight.map((p) => simToLogTranslation(p))]);
		log.putTranslation3dArray("/SolversSim/Drive/Field/HeldPollen", t, this.world.heldLog(s));
		log.putTranslation3dArray("/SolversSim/Drive/Field/NectarRed", t, this.world.nectarLog("red"));
		log.putTranslation3dArray("/SolversSim/Drive/Field/NectarBlue", t, this.world.nectarLog("blue"));
		for (const alliance of ["red", "blue"]) {
			const pose = this.world.hivePose(alliance);
			log.putPose3d(F + (alliance === "red" ? "HiveRed" : "HiveBlue"), t, pose.translation, pose.quaternion);
		}
		log.putTranslation3dArray("/SolversSim/Drive/Field/LastShot", t, this.lastShotTrail);
		const nowMs = Date.now();
		if (nowMs - this.lastSidebarRefresh > 1e3) {
			this.lastSidebarRefresh = nowMs;
			window.sidebar.refresh();
		}
	}
	recordShot(shot) {
		const t = this.state.time - this.recordStart;
		window.log.putNumber("/SolversSim/Drive/Shots/ExitSpeed", t, shot.exitSpeed);
		window.log.putNumber("/SolversSim/Drive/Shots/RobotSpeedAtShot", t, shot.robotSpeed);
		window.log.putBoolean("/SolversSim/Drive/Shots/Hit", t, shot.hit);
	}
	shootingOptions() {
		const turret = this.config.shooting.aim === "turret" && turretCalibrated(this.config.turret);
		return {
			...this.config.shooting,
			aim: turret ? "turret" : "fixed"
		};
	}
	putParts(prefix, t, turretYawDeg, distance) {
		robotParts(turretYawDeg, hoodForDistance(distance)).forEach((part, i) => window.log.putPose3d(prefix + "/" + i, t, part.translation, part.quaternion));
	}
	buildPlayPanel() {
		const panel = document.createElement("div");
		panel.className = "drivesim-play";
		panel.innerHTML = "<div class=\"play-mode\" role=\"group\" aria-label=\"Play mode\"><button type=\"button\" data-mode=\"solo\" title=\"Drive on your own field (free practice)\">Solo</button><button type=\"button\" data-mode=\"multi\" title=\"Play a match with others online; AI bots fill empty spots\">Multiplayer</button></div><div class=\"play-online\"></div><div class=\"play-lobby\"></div><div class=\"play-buttons\"><button type=\"button\" class=\"play-again primary\" title=\"Play another round (it starts once every player has pressed it) · Enter / Start\">Play again</button><button type=\"button\" class=\"play-start\" title=\"Fill the empty spots with bots and start now\">Start now with bots</button><button type=\"button\" class=\"play-leave\" title=\"Leave the lobby and go back to solo practice\">Leave</button><button type=\"button\" class=\"play-leaderboard\" title=\"Your stats and the leaderboards (every multiplayer match you finish counts) · Alt+R\">🏆 Leaderboard</button></div><details class=\"play-server\"><summary>Robot &amp; online</summary><label title=\"Your robot in Solo and in matches. Others see it if they have the same robot installed (else the team CAD).\">Your robot CAD <select class=\"play-cad\"></select></label><label class=\"check\"><input type=\"checkbox\" class=\"play-counted\" /> Count me as online</label><div class=\"play-server-note\">Matches run only on the Seattle Solvers server, up to 4 players per field. When a field is full, the next players get a new one.</div></details>";
		this.form.addNote(panel);
		this.playPanel = panel;
		const q = (selector) => panel.querySelector(selector);
		panel.querySelectorAll(".play-mode button").forEach((button) => button.addEventListener("click", () => this.setPlayMode(button.dataset.mode === "multi" ? "multi" : "solo")));
		q(".play-start").addEventListener("click", () => {
			this.session?.startNow();
			this.STAGE.focus();
		});
		q(".play-leave").addEventListener("click", () => this.setPlayMode("solo"));
		q(".play-leaderboard").addEventListener("click", () => window.tabs.openOrSelect(TabType_default.Leaderboard));
		q(".play-again").addEventListener("click", () => {
			this.session?.playAgain();
			this.updatePlayPanel();
			this.STAGE.focus();
		});
		q(".play-counted").checked = isCountedOnline();
		q(".play-cad").addEventListener("change", () => {
			this.config.robotModel = q(".play-cad").value;
			this.applyFieldState();
		});
		q(".play-counted").addEventListener("change", () => {
			setCountedOnline(q(".play-counted").checked);
			this.updatePlayPanel();
		});
		OnlineService.get().onChange(() => this.updatePlayPanel());
		OnlineService.get().start();
		this.updatePlayPanel();
	}
	fillCadSelect() {
		const select = this.playPanel?.querySelector(".play-cad");
		if (select === null || select === void 0) return;
		const robots = [...window.assets?.robots ?? []].filter((r) => !isHiveModel(r.name)).sort((a, b) => Number(b.isFTC) - Number(a.isFTC));
		const key = robots.map((r) => r.name).join("|") + "#" + this.config.robotModel;
		if (select.dataset.key === key) return;
		select.dataset.key = key;
		select.replaceChildren();
		const team = document.createElement("option");
		team.value = "";
		team.innerText = "Team CAD (default)";
		select.appendChild(team);
		for (const robot of robots) {
			const option = document.createElement("option");
			option.value = robot.name;
			option.innerText = robot.name;
			select.appendChild(option);
		}
		if (this.config.robotModel !== "" && !robots.some((r) => r.name === this.config.robotModel)) {
			const missing = document.createElement("option");
			missing.value = this.config.robotModel;
			missing.innerText = this.config.robotModel + " (not installed)";
			select.appendChild(missing);
		}
		select.value = this.config.robotModel;
	}
	updatePlayPanel() {
		this.lastPanelUpdate = Date.now();
		const panel = this.playPanel;
		if (panel === void 0) return;
		this.fillCadSelect();
		const online = OnlineService.get();
		const esc = (text) => text.replace(/[&<>"']/g, (c) => ({
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		})[c]);
		panel.querySelectorAll(".play-mode button").forEach((button) => button.classList.toggle("active", button.dataset.mode === this.playMode));
		const onlineText = online.status === "online" && online.count !== null ? "<span class=\"dot on\"></span>" + online.count + " online in SolversScope" : online.status === "connecting" ? "<span class=\"dot wait\"></span>Connecting…" : online.status === "error" ? "<span class=\"dot bad\"></span>Can't reach the server" : "<span class=\"dot\"></span>Not counted as online";
		let lobbyHtml = "";
		const session = this.session;
		if (session !== null) {
			const view = session.view();
			lobbyHtml = "<div class=\"status\">" + esc(view.status) + "</div>" + (session.note !== null && view.mode === "local" ? "<div class=\"note\">" + esc(session.note) + "</div>" : "") + "<ul class=\"roster\">" + view.roster.map((r) => "<li class=\"" + r.alliance + (r.me ? " me" : "") + "\"><span class=\"swatch\"></span>" + esc(r.name) + (r.bot ? " <span class=\"tag\">BOT</span>" : "") + (r.me ? " <span class=\"tag\">YOU</span>" : "") + "</li>").join("") + "</ul>";
		}
		const html = onlineText + "|" + lobbyHtml;
		if (html !== this.lastPanelHtml) {
			this.lastPanelHtml = html;
			panel.querySelector(".play-online").innerHTML = onlineText;
			panel.querySelector(".play-lobby").innerHTML = lobbyHtml;
		}
		const view = session?.view();
		panel.querySelector(".play-start").hidden = !(view?.canStartNow ?? false);
		panel.querySelector(".play-again").hidden = !(view?.canPlayAgain ?? false);
		panel.querySelector(".play-leave").hidden = session === null;
		if (this.newMatchButton !== null) {
			this.newMatchButton.disabled = view !== void 0 && !view.canNewMatch;
			this.newMatchButton.title = view === void 0 ? "Restock the field (FLOWERs, GARDENs, NECTAR), level the HIVEs and reload the robot with 4 (C)" : view.canNewMatch ? this.session?.match.phase === "post" ? "Play again: back to the lobby for the next match (C / Start)" : "End this match and go back to the lobby for a new one (C / Start)" : this.session?.match.phase === "pregame" ? "Waiting for the match to start" : "Others are playing this match: New match works when it ends";
		}
	}
	setPlayMode(mode) {
		if (mode === this.playMode) return;
		this.playMode = mode;
		if (mode === "multi") {
			this.session = new MultiplayerSession(getSharedShotLabConfig(), () => this.config.drivetrain, () => this.config.robotModel, () => this.config.shooting.aim === "turret" ? this.config.turret : {
				rangeDeg: 0,
				speedDegPerSec: 0
			});
			this.session.onMatchResult = (result) => Leaderboard.get().recordMatch(result);
			this.lastEventSeen = -Infinity;
			this.lastFrameMs = null;
			this.smoother.clear();
			this.ticker = setInterval(() => this.tickMulti(), 1e3 / 60);
		} else {
			if (this.ticker !== null) clearInterval(this.ticker);
			this.ticker = null;
			this.session?.close();
			this.session = null;
			this.lastFrameMs = null;
			this.smoother.clear();
			this.resetRobot();
		}
		this.feed = [];
		this.trail = [];
		this.multiSourcesKey = "";
		this.applyFieldState();
		if (this.recording) {
			const auto = this.autoRecording;
			this.setRecording(false);
			this.setRecording(true);
			this.autoRecording = auto;
			if (this.live || this.display3d()) {
				this.live = false;
				this.start3d();
			}
		}
		this.updatePlayPanel();
		this.STAGE.focus();
	}
	otherRobots() {
		const session = this.session;
		if (session === null) return [];
		return session.match.robots.filter((r) => r.slot !== session.mySlot);
	}
	drawState(robot) {
		const pose = this.smoothPoses.get(robot.id + "#" + robot.slot);
		return pose === void 0 ? robot.state : {
			...robot.state,
			x: pose.x,
			y: pose.y,
			heading: pose.heading
		};
	}
	tickMulti() {
		const session = this.session;
		if (session === null) return;
		if (!this.STAGE.isConnected) {
			this.setPlayMode("solo");
			return;
		}
		const now = performance.now();
		let dt = this.lastFrameMs === null ? 0 : Math.min(.25, Math.max(0, (now - this.lastFrameMs) / 1e3));
		this.lastFrameMs = now;
		if (now - this.lastShotConfigMs > 2e3) {
			this.lastShotConfigMs = now;
			session.match.setShotConfig(getSharedShotLabConfig());
		}
		const input = this.readInput();
		const mine = this.myRobot();
		const matchInput = {
			...this.toDriveInput(input.up, input.left, input.turn, input.speed),
			fieldCentric: this.config.fieldCentric,
			intake: input.intake && !input.reverse,
			reverse: input.reverse,
			shoot: input.shoot,
			clear: this.clearMode
		};
		this.clearMode = "none";
		this.lastIntake = matchInput.intake;
		this.lastReverse = input.reverse;
		while (dt > 1e-6) {
			const h = Math.min(.05, dt);
			session.tick(h, matchInput);
			dt -= h;
		}
		const after = this.myRobot() ?? mine;
		const prevTime = this.state.time;
		const frame = (now - (this.lastTickMs ?? now)) / 1e3;
		this.lastTickMs = now;
		this.smoothPoses = this.smoother.update(new Map(this.otherRobots().map((robot) => [robot.id + "#" + robot.slot, robot.state])), Math.max(0, Math.min(.25, frame)));
		if (after !== void 0) this.state = {
			...after.state,
			time: prevTime + Math.max(0, Math.min(.25, frame))
		};
		else this.state = {
			...this.state,
			time: prevTime + Math.max(0, Math.min(.25, frame))
		};
		for (const event of session.match.events) {
			if (event.time <= this.lastEventSeen) continue;
			if (event.slot === -1 || event.slot === session.mySlot) this.feed.unshift({
				text: event.text,
				hit: event.good,
				time: this.state.time
			});
		}
		const lastEvent = session.match.events[session.match.events.length - 1];
		if (lastEvent !== void 0) this.lastEventSeen = Math.max(this.lastEventSeen, lastEvent.time);
		if (lastEvent !== void 0 && lastEvent.time < this.lastEventSeen - 5) this.lastEventSeen = lastEvent.time;
		this.feed = this.feed.slice(0, 5);
		if (this.state.time - this.lastTrailTime > .05) {
			this.trail.push([this.state.x, this.state.y]);
			this.trail = this.trail.slice(-80);
			this.lastTrailTime = this.state.time;
		}
		const key = (this.myRobot()?.alliance ?? "-") + ":" + this.otherRobots().map((r) => r.alliance[0] + r.model).join("|");
		if (key !== this.multiSourcesKey) {
			this.multiSourcesKey = key;
			this.applyFieldState();
		}
		if (this.recording) this.recordMulti();
	}
	lastTickMs = null;
	lastShotConfigMs = 0;
	makeBoard(score) {
		const session = this.session;
		const titles = {
			pregame: "Waiting for players",
			auto: "AUTO",
			transition: "AUTO Complete",
			teleop: "TELEOP",
			post: "Match Complete"
		};
		const names = (alliance) => session.match.robots.filter((r) => r.alliance === alliance).map((r) => (r.bot ? "🤖 " : "") + r.name);
		const side = (a) => ({
			leavePark: a.leavePark,
			hive: a.hive,
			flower: a.flower,
			garden: a.garden,
			foul: a.foul,
			total: a.total
		});
		const wait = session.view().waitLeft;
		return {
			title: titles[score.phase] ?? "",
			clockSeconds: score.phase === "pregame" ? wait ?? 0 : score.clock,
			final: score.final,
			red: side(score.red),
			blue: side(score.blue),
			teams: {
				red: names("red"),
				blue: names("blue")
			}
		};
	}
	recordMulti() {
		const session = this.session;
		if (session === null) return;
		const t = this.state.time - this.recordStart;
		if (t - this.lastRecordTime < .02) return;
		this.lastRecordTime = t;
		const F = "/SolversSim/Drive/Field/";
		const log = window.log;
		const match = session.match;
		const world = match.world;
		const mine = this.myRobot();
		const s = this.state;
		log.putPose("/SolversSim/Drive/Pose", t, {
			translation: simToLogTranslation([s.x, s.y]),
			rotation: simToLogHeading(s.heading)
		});
		this.putParts("/SolversSim/Drive/Components", t, mine?.turretYaw ?? 0, mine?.solution.distance ?? 0);
		log.putNumber("/SolversSim/Drive/Speed", t, Math.hypot(s.vx, s.vy));
		log.putNumber("/SolversSim/Drive/Held", t, mine?.held ?? 0);
		log.putBoolean("/SolversSim/Drive/Intake", t, this.lastIntake);
		if (mine !== void 0) {
			log.putBoolean("/SolversSim/Drive/ShotSolutionValid", t, mine.solution.valid);
			log.putNumber("/SolversSim/Drive/TargetDistance", t, mine.solution.distance);
			log.putNumber("/SolversSim/Drive/Shots/Fired", t, mine.shots);
			log.putNumber("/SolversSim/Drive/Shots/Hits", t, mine.hits);
		}
		this.otherRobots().forEach((robot, k) => {
			const r = this.drawState(robot);
			this.putParts("/SolversSim/Drive/Robots/" + k + "/Components", t, robot.turretYaw, robot.solution.distance);
			log.putPose("/SolversSim/Drive/Robots/" + k + "/Pose", t, {
				translation: simToLogTranslation([r.x, r.y]),
				rotation: simToLogHeading(r.heading)
			});
		});
		log.putNumber("/SolversSim/Drive/Hive/redTips", t, world.hives[0].tips);
		log.putNumber("/SolversSim/Drive/Hive/blueTips", t, world.hives[1].tips);
		const score = match.score();
		log.putNumber("/SolversSim/Drive/Match/RedScore", t, score.red.total);
		log.putNumber("/SolversSim/Drive/Match/BlueScore", t, score.blue.total);
		log.putString("/SolversSim/Drive/Match/Phase", t, score.phase);
		const flight = match.flightPositions().map((p) => simToLogTranslation(p));
		log.putTranslation3dArray("/SolversSim/Drive/GamePieces", t, flight);
		log.putTranslation3dArray("/SolversSim/Drive/Field/Pollen", t, [...world.pollenLog(), ...flight]);
		log.putTranslation3dArray("/SolversSim/Drive/Field/HeldPollen", t, match.robots.flatMap((robot) => world.heldLog(robot.slot === session.mySlot ? s : this.drawState(robot), robot.held)));
		log.putTranslation3dArray("/SolversSim/Drive/Field/NectarRed", t, world.nectarLog("red"));
		log.putTranslation3dArray("/SolversSim/Drive/Field/NectarBlue", t, world.nectarLog("blue"));
		for (const alliance of ["red", "blue"]) {
			const pose = world.hivePose(alliance);
			log.putPose3d(F + (alliance === "red" ? "HiveRed" : "HiveBlue"), t, pose.translation, pose.quaternion);
		}
		log.putTranslation3dArray("/SolversSim/Drive/Field/LastShot", t, mine?.lastShotTrail ?? []);
		const nowMs = Date.now();
		if (nowMs - this.lastSidebarRefresh > 1e3) {
			this.lastSidebarRefresh = nowMs;
			window.sidebar.refresh();
		}
	}
	multiCommand() {
		const session = this.session;
		const match = session.match;
		const mine = this.myRobot();
		const s = this.state;
		const d = this.config.drivetrain;
		const alliance = this.myAlliance();
		const config = match.shotConfig(alliance);
		const solution = mine?.solution ?? {
			valid: false,
			exitSpeed: 0,
			turretYawDeg: 0,
			distance: 0
		};
		const score = match.score();
		const board = this.makeBoard(score);
		const radius = config.piece.diameterM / 2;
		let field3d = this.display3d() ? this.field3d.getCommand() : null;
		if (field3d !== null) {
			const liveScore = {
				board,
				elapsed: match.elapsed(),
				tips: 0,
				tipPoints: 0,
				leave: false,
				park: false,
				final: score.final,
				total: 0,
				cellBalls: 0,
				shots: 0,
				alliance
			};
			const tags = [...mine !== void 0 ? [{
				translation: simToLogTranslation([
					s.x,
					s.y,
					0
				]),
				alliance,
				me: true
			}] : [], ...this.otherRobots().map((r) => ({
				translation: simToLogTranslation([
					r.state.x,
					r.state.y,
					0
				]),
				alliance: r.alliance,
				me: false
			}))];
			field3d = {
				...field3d,
				liveScore,
				tags
			};
		}
		const view = session.view();
		return {
			view: this.screenView(),
			field: {
				halfX: FTC_FIELD.halfX,
				halfY: FTC_FIELD.halfY
			},
			robot: {
				x: s.x,
				y: s.y,
				heading: s.heading,
				length: d.length,
				width: d.width,
				frameOffset: d.frameOffset ?? 0,
				vx: s.vx,
				vy: s.vy,
				drivetrain: d.type,
				turretYaw: (mine?.turretYaw ?? 0) * DEG,
				shooterOffset: config.shooter.offsetX,
				wallContact: mine?.touching ?? false
			},
			others: this.otherRobots().map((r) => ({
				x: this.drawState(r).x,
				y: this.drawState(r).y,
				heading: this.drawState(r).heading,
				alliance: r.alliance,
				name: r.name,
				bot: r.bot,
				held: r.held,
				length: r.drivetrain.length,
				width: r.drivetrain.width,
				frameOffset: r.drivetrain.frameOffset ?? 0
			})),
			match: {
				status: view.status,
				phase: score.phase,
				board,
				me: alliance,
				roster: view.roster
			},
			trail: this.trail,
			balls: match.flightPositions().map((p) => ({
				x: p[0],
				y: p[1],
				z: p[2],
				radius
			})),
			rests: match.world.free.filter((p) => p.nectar === void 0).map((p) => ({
				x: p.x,
				y: p.y,
				hit: false
			})),
			target: {
				x: config.target.x,
				y: config.target.y,
				sizeX: config.target.sizeX,
				sizeY: config.target.sizeY,
				z: config.target.z
			},
			game: this.gameLayer(match.world, alliance),
			hud: {
				speed: Math.hypot(s.vx, s.vy),
				headingDeg: s.heading / DEG,
				fieldCentric: this.config.fieldCentric,
				intake: this.lastIntake,
				reverse: this.lastReverse,
				input: this.inputSource,
				shots: mine?.shots ?? 0,
				hits: mine?.hits ?? 0,
				held: mine?.held ?? 0,
				capacity: 4,
				solution: {
					valid: solution.valid,
					exitSpeed: solution.exitSpeed,
					distance: solution.distance
				},
				aim: "turret",
				battery: isFinite(s.batteryVolts) ? s.batteryVolts : d.batteryVolts,
				wheelLoad: s.wheelLoad,
				recording: this.recording,
				recordTime: this.recording ? s.time - this.recordStart : 0,
				focused: document.activeElement === this.STAGE,
				gamepadConnected: this.gamepadConnected,
				gamepad: this.padStatus
			},
			feed: this.feed.map((f) => ({
				text: f.text,
				hit: f.hit,
				age: s.time - f.time
			})),
			field3d,
			world: {
				tips: {
					red: match.world.hives[0].tips,
					blue: match.world.hives[1].tips
				},
				upCellGrams: match.world.cellLoad(alliance, match.world.upCell(alliance)).grams,
				tipGrams: 186,
				flowers: [...match.world.flowers],
				floor: match.world.free.length
			},
			notice: this.notice
		};
	}
	saveState() {
		return this.config;
	}
	restoreState(state) {
		this.config = mergeConfig(state);
		this.force2d = false;
		this.form.sync();
		this.resetRobot();
		this.fillCadSelect();
		this.applyFieldState();
	}
	refresh() {
		this.field3d.refresh();
	}
	newAssets() {
		this.field3d.newAssets();
		this.applyFieldState();
	}
	getActiveFields() {
		return this.display3d() ? this.field3d.getActiveFields() : [];
	}
	showTimeline() {
		return false;
	}
	preset() {
		return getGamePreset(this.shotConfig.game.preset);
	}
	gameLayer(world = this.world, alliance = this.shotConfig.game.alliance) {
		const preset = this.preset();
		if (preset === null) return null;
		const piece = this.session !== null ? "pollen" : this.shotConfig.game.piece;
		return {
			name: preset.name + " " + preset.season,
			zones: preset.zones.map((z) => ({
				kind: z.kind,
				alliance: z.alliance,
				minX: z.minX,
				maxX: z.maxX,
				minY: z.minY,
				maxY: z.maxY
			})),
			frame: preset.frame,
			legs: preset.obstacles,
			hives: preset.hives.map((h) => ({
				alliance: h.alliance,
				x: h.x,
				y: h.y
			})),
			cells: preset.cells.map((c) => {
				const up = world.upCell(c.alliance) === c.hiveCell;
				return {
					alliance: c.alliance,
					x: c.x,
					y: c.y,
					sizeX: c.sizeX,
					sizeY: c.sizeY,
					up,
					active: c.alliance === alliance && up,
					facing: c.mouth !== void 0 ? [c.mouth.normal[0], c.mouth.normal[1]].map((v) => v / (Math.hypot(c.mouth.normal[0], c.mouth.normal[1]) || 1)) : null
				};
			}),
			flowers: preset.flowers.map((f) => ({
				x: f.x,
				y: f.y,
				diameter: f.sizeX
			})),
			alliance,
			pieceColor: piece === "nectar" ? alliance === "red" ? "#e5484d" : "#3b82f6" : preset.pieces.find((p) => p.id === piece)?.color ?? "#f2c94c"
		};
	}
	getCommand() {
		this.lastCommandMs = Date.now();
		if (this.display3d()) this.start3d();
		this.step();
		if (Date.now() - this.lastPanelUpdate > 250) this.updatePlayPanel();
		if (this.session !== null) return this.multiCommand();
		const s = this.state;
		const d = this.config.drivetrain;
		const t = this.shotConfig.target;
		const radius = this.shotConfig.piece.diameterM / 2;
		const alliance = this.shotConfig.game.alliance;
		return {
			view: this.screenView(),
			field: {
				halfX: FTC_FIELD.halfX,
				halfY: FTC_FIELD.halfY
			},
			robot: {
				x: s.x,
				y: s.y,
				heading: s.heading,
				length: d.length,
				width: d.width,
				frameOffset: d.frameOffset ?? 0,
				vx: s.vx,
				vy: s.vy,
				drivetrain: d.type,
				turretYaw: (this.shootingOptions().aim === "turret" ? this.turretYaw : this.shotConfig.shooter.turretYawDeg) * DEG,
				shooterOffset: this.shotConfig.shooter.offsetX,
				wallContact: s.wallContact
			},
			trail: this.trail,
			balls: this.flightPositions().map((p) => ({
				x: p[0],
				y: p[1],
				z: p[2],
				radius
			})),
			rests: this.world.free.filter((p) => p.nectar === void 0).map((p) => ({
				x: p.x,
				y: p.y,
				hit: false
			})),
			target: {
				x: t.x,
				y: t.y,
				sizeX: t.sizeX,
				sizeY: t.sizeY,
				z: t.z
			},
			game: this.gameLayer(),
			hud: {
				speed: Math.hypot(s.vx, s.vy),
				headingDeg: s.heading / DEG,
				fieldCentric: this.config.fieldCentric,
				intake: this.lastIntake,
				reverse: this.lastReverse,
				input: this.inputSource,
				shots: this.shotCount,
				hits: this.hitCount,
				held: this.world.held,
				capacity: 4,
				solution: {
					valid: this.solution.valid,
					exitSpeed: this.solution.exitSpeed,
					distance: this.solution.distance
				},
				aim: this.shootingOptions().aim,
				battery: isFinite(s.batteryVolts) ? s.batteryVolts : d.batteryVolts,
				wheelLoad: s.wheelLoad,
				recording: this.recording,
				recordTime: this.recording ? s.time - this.recordStart : 0,
				focused: document.activeElement === this.STAGE,
				gamepadConnected: this.gamepadConnected,
				gamepad: this.padStatus
			},
			feed: this.feed.map((f) => ({
				text: f.text,
				hit: f.hit,
				age: s.time - f.time
			})),
			others: [],
			match: null,
			field3d: this.display3d() ? this.field3d.getCommand() : null,
			world: {
				tips: {
					red: this.world.hives[0].tips,
					blue: this.world.hives[1].tips
				},
				upCellGrams: this.world.cellLoad(alliance, this.world.upCell(alliance)).grams,
				tipGrams: 186,
				flowers: [...this.world.flowers],
				floor: this.world.free.length
			},
			notice: this.notice
		};
	}
};
//#endregion
//#region src/hub/controllers/Field2dController_Config.ts
const Field2dController_Config = {
	title: "Poses",
	autoAdvance: true,
	allowChildrenFromDrag: false,
	typeMemoryId: "field2d",
	types: [
		{
			key: "robot",
			display: "Robot",
			symbol: "nearme",
			showInTypeName: true,
			color: "bumpers",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]"
			],
			showDocs: true,
			options: [{
				key: "bumpers",
				display: "Bumpers",
				showInTypeName: false,
				values: [{
					key: "",
					display: "Alliance Color"
				}, ...NeonColors]
			}],
			parentKey: "robot",
			previewType: "Pose2d"
		},
		{
			key: "ghost",
			display: "Ghost",
			symbol: "nearmeoutline",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}],
			initialSelectionOption: "color",
			parentKey: "robot",
			previewType: "Pose2d"
		},
		{
			key: "vision",
			display: "Vision Target",
			symbol: "target",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d",
				"Translation3d",
				"Translation2d[]",
				"Translation3d[]"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [{
					key: "normal",
					display: "Normal"
				}, {
					key: "bold",
					display: "Bold"
				}]
			}],
			childOf: "robot",
			previewType: "Translation2d"
		},
		{
			key: "swerveModuleVelocities",
			display: "Swerve Module Velocities",
			symbol: "zoomoutmap",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["SwerveModuleVelocity[]", "SwerveModuleState[]"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors_RedStart
			}, {
				key: "arrangement",
				display: "Arrangement",
				showInTypeName: false,
				values: SwerveArrangementValues
			}],
			initialSelectionOption: "color",
			childOf: "robot",
			previewType: "ModuleVelocities"
		},
		{
			key: "rotationOverride",
			display: "Rotation Override",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Rotation2d", "Rotation3d"],
			showDocs: true,
			options: [],
			childOf: "robot",
			previewType: "Rotation2d"
		},
		{
			key: "rotationOverrideLegacy",
			display: "Rotation Override",
			symbol: "360",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Number"],
			showDocs: false,
			options: [{
				key: "units",
				display: "Rotation Units",
				showInTypeName: false,
				values: [{
					key: "radians",
					display: "Radians"
				}, {
					key: "degrees",
					display: "Degrees"
				}]
			}],
			childOf: "robot",
			previewType: "Rotation2d"
		},
		{
			key: "trajectory",
			display: "Trajectory",
			symbol: "conversionpath",
			showInTypeName: true,
			color: "color",
			sourceTypes: [
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d[]",
				"Translation3d[]",
				"Trajectory",
				"DifferentialSample[]",
				"SwerveSample[]"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: NeonColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [{
					key: "normal",
					display: "Normal"
				}, {
					key: "bold",
					display: "Bold"
				}]
			}],
			previewType: "Translation2d"
		},
		{
			key: "heatmap",
			display: "Heatmap",
			symbol: "map",
			showInTypeName: true,
			color: "#ff0000",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"Translation2d",
				"Translation3d",
				"Translation2d[]",
				"Translation3d[]"
			],
			showDocs: true,
			options: [{
				key: "timeRange",
				display: "Time Range",
				showInTypeName: false,
				values: [
					{
						key: "enabled",
						display: "Enabled"
					},
					{
						key: "auto",
						display: "Auto"
					},
					{
						key: "teleop",
						display: "Teleop"
					},
					{
						key: "teleop-no-endgame",
						display: "Teleop (No Endgame)"
					},
					{
						key: "full",
						display: "Full Log"
					},
					{
						key: "visible",
						display: "Visible Range"
					}
				]
			}],
			initialSelectionOption: "timeRange",
			previewType: null
		},
		{
			key: "arrow",
			display: "Arrow",
			symbol: "arrowcircleup",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Pose2d",
				"Pose3d",
				"Pose2d[]",
				"Pose3d[]",
				"Transform2d",
				"Transform3d",
				"Transform2d[]",
				"Transform3d[]",
				"DifferentialSample[]",
				"SwerveSample[]",
				"Trajectory"
			],
			showDocs: true,
			options: [{
				key: "position",
				display: "Position",
				showInTypeName: true,
				values: [
					{
						key: "center",
						display: "Center"
					},
					{
						key: "back",
						display: "Back"
					},
					{
						key: "front",
						display: "Front"
					}
				]
			}],
			initialSelectionOption: "position",
			previewType: "Pose2d"
		}
	]
};
//#endregion
//#region src/hub/controllers/TabController.ts
var NoopController = class {
	UUID = createUUID();
	saveState() {
		return null;
	}
	restoreState() {}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		return [];
	}
	showTimeline() {
		return false;
	}
	getCommand() {
		return null;
	}
};
function setupKeyboardControls(element) {
	element.addEventListener("keydown", (event) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			element.click();
		}
	});
}
//#endregion
//#region src/hub/controllers/Field2dController.ts
var Field2dController = class Field2dController {
	UUID = createUUID();
	static TRAIL_LENGTH_SECS = 3;
	static TRAIL_DT = .1;
	SETTINGS;
	ORIENTATION_SWITCHER;
	SIZE_SWITCHER;
	FIELD_SELECT;
	FIELD_SOURCE;
	sourceList;
	orientationSetting = Orientation.DEG_0;
	sizeSetting = "large";
	lastCoordinateSystemAlert = "none";
	constructor(root) {
		this.sourceList = new SourceList(root.getElementsByClassName("field-2d-sources")[0], Field2dController_Config, []);
		this.SETTINGS = root.getElementsByClassName("field-2d-settings")[0];
		this.ORIENTATION_SWITCHER = this.SETTINGS.getElementsByClassName("orientation-switcher")[0];
		this.SIZE_SWITCHER = this.SETTINGS.getElementsByClassName("size-switcher")[0];
		this.FIELD_SELECT = this.SETTINGS.getElementsByClassName("field-select")[0];
		this.FIELD_SOURCE = this.SETTINGS.getElementsByClassName("field-source")[0];
		this.FIELD_SELECT.addEventListener("change", () => {
			let isFTC = window.assets?.field2ds.find((field) => field.id === this.FIELD_SELECT.value)?.isFTC;
			if (isFTC !== void 0) {
				if (window.preferences) window.preferences.prefersFTC = isFTC;
				window.sendMainMessage("update-preferences", { prefersFTC: isFTC });
			}
			this.updateFieldDependentControls();
		});
		this.FIELD_SOURCE.addEventListener("click", () => {
			window.sendMainMessage("open-link", window.assets?.field2ds.find((field) => field.id === this.FIELD_SELECT.value)?.sourceUrl);
		});
		this.updateFieldOptions();
		setupKeyboardControls(this.ORIENTATION_SWITCHER.children[0]);
		this.ORIENTATION_SWITCHER.children[0].addEventListener("click", () => {
			this.orientationSetting++;
			if (this.orientationSetting > 3) this.orientationSetting = 0;
		});
		setupKeyboardControls(this.ORIENTATION_SWITCHER.children[1]);
		this.ORIENTATION_SWITCHER.children[1].addEventListener("click", () => {
			this.orientationSetting--;
			if (this.orientationSetting < 0) this.orientationSetting = 3;
		});
		[
			"large",
			"medium",
			"small"
		].forEach((value, index) => {
			setupKeyboardControls(this.SIZE_SWITCHER.children[index]);
			this.SIZE_SWITCHER.children[index].addEventListener("click", () => {
				this.sizeSetting = value;
				this.updateSwitchers();
			});
		});
		this.updateSwitchers();
	}
	updateFieldOptions() {
		let value = this.FIELD_SELECT.value;
		let frcGroup = this.FIELD_SELECT.firstElementChild;
		let ftcGroup = this.FIELD_SELECT.lastElementChild;
		while (frcGroup.firstChild) frcGroup.removeChild(frcGroup.firstChild);
		while (ftcGroup.firstChild) ftcGroup.removeChild(ftcGroup.firstChild);
		let options = [];
		if (window.assets !== null) window.assets.field2ds.forEach((field) => {
			let option = document.createElement("option");
			option.innerText = field.name;
			option.value = field.id;
			options.push(field.id);
			(field.isFTC ? ftcGroup : frcGroup).appendChild(option);
		});
		if (options.includes(value)) this.FIELD_SELECT.value = value;
		else this.selectDefaultField();
		this.updateFieldDependentControls();
	}
	selectDefaultField() {
		let prefersFTC = window.preferences?.prefersFTC ?? true;
		let primaryGroup = prefersFTC ? this.FIELD_SELECT.lastElementChild : this.FIELD_SELECT.firstElementChild;
		let secondaryGroup = prefersFTC ? this.FIELD_SELECT.firstElementChild : this.FIELD_SELECT.lastElementChild;
		if (primaryGroup.children.length > 0) this.FIELD_SELECT.value = newestSeasonOption(primaryGroup).value;
		else if (secondaryGroup.children.length > 0) this.FIELD_SELECT.value = newestSeasonOption(secondaryGroup).value;
		else this.FIELD_SELECT.selectedIndex = 0;
	}
	updateFieldDependentControls() {
		let fieldConfig = window.assets?.field2ds.find((field) => field.id === this.FIELD_SELECT.value);
		this.FIELD_SOURCE.hidden = fieldConfig !== void 0 && fieldConfig.sourceUrl === void 0;
		if (fieldConfig?.isFTC) {
			this.SETTINGS.classList.add("ftc");
			this.SETTINGS.classList.remove("frc");
		} else {
			this.SETTINGS.classList.add("frc");
			this.SETTINGS.classList.remove("ftc");
		}
	}
	updateSwitchers() {
		{
			let selectedIndex = [
				"large",
				"medium",
				"small"
			].indexOf(this.sizeSetting);
			if (selectedIndex === -1) selectedIndex = 0;
			for (let i = 0; i < 3; i++) if (i === selectedIndex) this.SIZE_SWITCHER.children[i].classList.add("selected");
			else this.SIZE_SWITCHER.children[i].classList.remove("selected");
		}
	}
	saveState() {
		return {
			sources: this.sourceList.getState(),
			field: this.FIELD_SELECT.value,
			orientation: this.orientationSetting,
			size: this.sizeSetting
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		this.updateFieldOptions();
		if ("sources" in state) this.sourceList.setState(state.sources);
		if ("field" in state && typeof state.field === "string") {
			this.FIELD_SELECT.value = state.field;
			if (this.FIELD_SELECT.value === "") this.selectDefaultField();
		}
		if ("orientation" in state && (state.orientation === Orientation.DEG_0 || state.orientation === Orientation.DEG_90 || state.orientation === Orientation.DEG_180 || state.orientation === Orientation.DEG_270)) this.orientationSetting = state.orientation;
		if ("size" in state && (state.size === "large" || state.size === "medium" || state.size === "small")) this.sizeSetting = state.size;
		this.updateFieldDependentControls();
		this.updateSwitchers();
	}
	refresh() {
		this.sourceList.refresh();
	}
	newAssets() {
		this.updateFieldOptions();
	}
	getActiveFields() {
		return [...this.sourceList.getActiveFields(), ...ALLIANCE_KEYS];
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		let time = window.selection.getRenderTime();
		let fieldData = window.assets?.field2ds.find((game) => game.id === this.FIELD_SELECT.value);
		let fieldWidth = fieldData === void 0 ? 0 : Units.convert(fieldData.widthInches, "inches", "meters");
		let fieldHeight = fieldData === void 0 ? 0 : Units.convert(fieldData.heightInches, "inches", "meters");
		let coordinateSystem = (window.preferences?.coordinateSystem === "automatic" ? fieldData?.coordinateSystem : window.preferences?.coordinateSystem) ?? "center-red";
		if (fieldData !== void 0 && window.preferences !== null) {
			let currentAlert = "none";
			if (!fieldData.isFTC && fieldData.coordinateSystem !== "center-red") currentAlert = "frc";
			else if (fieldData.isFTC && fieldData.coordinateSystem === "center-red") currentAlert = "ftc";
			if (currentAlert !== this.lastCoordinateSystemAlert) {
				if (window.preferences.coordinateSystem === "automatic") {
					if (currentAlert === "frc") window.sendMainMessage("frc-coordinate-system-warning");
					else if (currentAlert === "ftc") window.sendMainMessage("ftc-coordinate-system-warning");
				}
				this.lastCoordinateSystemAlert = currentAlert;
			}
		}
		let isRedAlliance = time === null ? false : getIsRedAlliance(window.log, time);
		let objects = [];
		let sources = this.sourceList.getState(true);
		for (let i = 0; i < sources.length; i++) {
			let source = sources[i];
			if (Field2dController_Config.types.find((typeConfig) => typeConfig.key === source.type)?.childOf !== void 0) continue;
			let children = [];
			while (sources.length > i + 1 && Field2dController_Config.types.find((typeConfig) => typeConfig.key === sources[i + 1].type)?.childOf !== void 0) {
				i++;
				children.push(sources[i]);
			}
			let isHeatmap = source.type === "heatmap";
			let pose3ds = [];
			if (!isHeatmap) {
				if (time !== null) pose3ds = grabPosesAuto(window.log, source.logKey, source.logType, time, this.UUID);
			} else {
				let timeRange = "enabled";
				if ("timeRange" in source.options) {
					let timeRangeRaw = source.options.timeRange;
					timeRange = timeRangeRaw === "enabled" || timeRangeRaw === "auto" || timeRangeRaw === "teleop" || timeRangeRaw === "teleop-no-endgame" || timeRangeRaw === "full" || timeRangeRaw === "visible" ? timeRangeRaw : "enabled";
				}
				pose3ds = grabHeatmapData(window.log, source.logKey, source.logType, timeRange, this.UUID);
			}
			let poses = pose3ds.map(annotatedPose3dTo2d);
			let trails = Array(poses.length).fill([]);
			if (time !== null) {
				if (source.type === "robot") {
					let startTime = Math.max(window.log.getTimestampRange()[0], time - Field2dController.TRAIL_LENGTH_SECS);
					let endTime = Math.min(window.log.getTimestampRange()[1], time + Field2dController.TRAIL_LENGTH_SECS);
					let timestamps = [startTime];
					for (let sampleTime = Math.ceil(startTime / Field2dController.TRAIL_DT) * Field2dController.TRAIL_DT; sampleTime < endTime; sampleTime += Field2dController.TRAIL_DT) timestamps.push(sampleTime);
					timestamps.push(endTime);
					timestamps.forEach((sampleTime) => {
						let poses = grabPosesAuto(window.log, source.logKey, source.logType, sampleTime, this.UUID).map((x) => annotatedPose3dTo2d(x));
						if (poses.length !== trails.length) return;
						if (fieldData !== void 0) poses = convertFromCoordinateSystem(poses, coordinateSystem, isRedAlliance ? "red" : "blue", fieldWidth, fieldHeight);
						poses.forEach((pose, index) => {
							trails[index].push(pose.pose.translation);
						});
					});
				}
			}
			let visionTargets = [];
			let swerveModuleVelocities = [];
			children.forEach((child) => {
				switch (child.type) {
					case "rotationOverride":
					case "rotationOverrideLegacy": {
						let numberRotationUnits = "radians";
						if ("units" in child.options) numberRotationUnits = child.options.units === "degrees" ? "degrees" : "radians";
						let rotations = grabPosesAuto(window.log, child.logKey, child.logType, time, this.UUID, numberRotationUnits);
						if (rotations.length > 0) poses.forEach((value) => {
							value.pose.rotation = rotation3dTo2d(rotations[0].pose.rotation);
						});
						break;
					}
					case "vision": {
						let visionPose3ds = grabPosesAuto(window.log, child.logKey, child.logType, time, this.UUID);
						visionPose3ds.forEach((annotatedPose) => {
							annotatedPose.annotation.visionColor = child.options.color;
							annotatedPose.annotation.visionSize = child.options.size;
						});
						visionTargets = visionTargets.concat(visionPose3ds.map(annotatedPose3dTo2d));
						break;
					}
					case "swerveModuleVelocities": {
						let moduleVelocities = grabModuleVelocities(window.log, child.logKey, time, child.options.arrangement, this.UUID);
						swerveModuleVelocities.push({
							values: moduleVelocities,
							color: child.options.color
						});
						break;
					}
				}
			});
			visionTargets.reverse();
			swerveModuleVelocities.reverse();
			if (fieldData !== void 0) {
				poses = convertFromCoordinateSystem(poses, coordinateSystem, isRedAlliance ? "red" : "blue", fieldWidth, fieldHeight);
				visionTargets = convertFromCoordinateSystem(visionTargets, coordinateSystem, isRedAlliance ? "red" : "blue", fieldWidth, fieldHeight);
			}
			switch (source.type) {
				case "robot":
					objects.push({
						type: "robot",
						poses,
						trails,
						bumperColor: source.options.bumpers === "" ? isRedAlliance ? "#ff0000" : "#0000ff" : source.options.bumpers,
						visionTargets,
						swerveModuleVelocities
					});
					break;
				case "ghost":
					objects.push({
						type: "ghost",
						poses,
						color: source.options.color,
						visionTargets,
						swerveModuleVelocities
					});
					break;
				case "trajectory":
					objects.push({
						type: "trajectory",
						color: source.options.color,
						size: source.options.size,
						poses
					});
					break;
				case "heatmap":
					objects.push({
						type: "heatmap",
						poses
					});
					break;
				case "arrow":
					let positionRaw = source.options.position;
					let position = positionRaw === "center" || positionRaw === "back" || positionRaw === "front" ? positionRaw : "center";
					objects.push({
						type: "arrow",
						poses,
						position
					});
					break;
			}
		}
		let size = 0;
		switch (this.sizeSetting) {
			case "large":
				size = fieldData?.isFTC ? 18 : 30;
				break;
			case "medium":
				size = fieldData?.isFTC ? 16 : 27;
				break;
			case "small":
				size = fieldData?.isFTC ? 14 : 24;
				break;
		}
		objects.reverse();
		return {
			field: this.FIELD_SELECT.value,
			orientation: this.orientationSetting,
			size,
			objects
		};
	}
};
function newestSeasonOption(group) {
	const options = Array.from(group.children);
	const season = (o) => {
		const match = /(20\d{2})[^0-9]?(20\d{2})?/.exec(o.value + " " + o.innerText);
		return match ? Number(match[1]) : -1;
	};
	return options.reduce((best, o) => season(o) > season(best) ? o : best, options[0]);
}
//#endregion
//#region src/shared/log/LogJoystickState.ts
const JOYSTICK_KEYS = [
	"/DriverStation/Joystick",
	"NT:/AdvantageKit/DriverStation/Joystick",
	"DS:joystick",
	"DS:/Dscomm/Control/Robot/ControlData/Joysticks/"
];
const BlankJoystickState = {
	mapping: "sdl",
	buttons: [],
	axes: [],
	povs: [],
	touchpads: []
};
function getJoystickState(log, joystickId, time) {
	let state = jsonCopy(BlankJoystickState);
	if (joystickId < 0 || joystickId > 5 || joystickId % 1 !== 0) return state;
	let tablePrefix = "";
	let sourceType = null;
	let mapping = null;
	log.getFieldKeys().forEach((key) => {
		if (tablePrefix !== "") return;
		JOYSTICK_KEYS.forEach((joystickKey) => {
			if (tablePrefix !== "") return;
			if (removeMergePrefix(key).startsWith(joystickKey + joystickId.toString())) {
				tablePrefix = key.slice(0, key.indexOf(joystickKey)) + joystickKey + joystickId.toString() + "/";
				if (joystickKey.endsWith("/DriverStation/Joystick")) {
					sourceType = "akit";
					if (log.getField(tablePrefix + "ButtonsAvailable") === null) mapping = "ni";
					else mapping = "sdl";
				} else if (joystickKey.endsWith("DS:joystick")) {
					sourceType = "datalog";
					if (log.getField(tablePrefix.slice(0, -10) + "opMode") === null) mapping = "ni";
					else mapping = "sdl";
				} else if (joystickKey.endsWith("DS:/Dscomm/Control/Robot/ControlData/Joysticks/")) {
					sourceType = "ds";
					mapping = "sdl";
				}
			}
		});
	});
	if (tablePrefix === "" || sourceType === null || mapping === null) return state;
	state.mapping = mapping;
	switch (sourceType) {
		case "akit":
			switch (mapping) {
				case "sdl":
					{
						let buttonsAvailable = 0n;
						let buttonValues = 0n;
						let buttonsAvailableData = log.getNumber(tablePrefix + "ButtonsAvailable", time, time);
						if (buttonsAvailableData && buttonsAvailableData.timestamps[0] <= time) buttonsAvailable = BigInt(buttonsAvailableData.values[0]);
						let buttonValuesData = log.getNumber(tablePrefix + "ButtonValues", time, time);
						if (buttonValuesData && buttonValuesData.timestamps[0] <= time) buttonValues = BigInt(buttonValuesData.values[0]);
						for (let i = 0; i < 64; i++) if ((buttonsAvailable >> BigInt(i) & 1n) > 0n) state.buttons.push({
							id: i,
							state: (buttonValues >> BigInt(i) & 1n) > 0n
						});
						let axesAvailable = 0;
						let axisValues = [];
						let axesAvailableData = log.getNumber(tablePrefix + "AxesAvailable", time, time);
						if (axesAvailableData && axesAvailableData.timestamps[0] <= time) axesAvailable = axesAvailableData.values[0];
						let axisValuesData = log.getNumberArray(tablePrefix + "AxisValues", time, time);
						if (axisValuesData && axisValuesData.timestamps[0] <= time) axisValues = axisValuesData.values[0];
						for (let i = 0; i < Math.min(axisValues.length, 16); i++) if ((axesAvailable >> i & 1) > 0) state.axes.push({
							id: i,
							value: axisValues[i]
						});
						let povsAvailable = 0;
						let povValues = [];
						let povsAvailableData = log.getNumber(tablePrefix + "POVsAvailable", time, time);
						if (povsAvailableData && povsAvailableData.timestamps[0] <= time) povsAvailable = povsAvailableData.values[0];
						let povValuesData = log.getNumberArray(tablePrefix + "POVValues", time, time);
						if (povValuesData && povValuesData.timestamps[0] <= time) povValues = povValuesData.values[0];
						for (let i = 0; i < Math.min(povValues.length, 8); i++) if ((povsAvailable >> i & 1) > 0) state.povs.push({
							id: i,
							angle: decodePovBitfield(povValues[i])
						});
						let touchpadCount = 0;
						let touchpadCountData = log.getNumber(tablePrefix + "TouchpadCount", time, time);
						if (touchpadCountData && touchpadCountData.timestamps[0] <= time) touchpadCount = touchpadCountData.values[0];
						for (let t = 0; t < Math.min(touchpadCount, 2); t++) {
							let fingerCount = 0;
							let fingerCountData = log.getNumber(tablePrefix + `Touchpad/${t}/FingerCount`, time, time);
							if (fingerCountData && fingerCountData.timestamps[0] <= time) fingerCount = fingerCountData.values[0];
							let touchpad = [];
							for (let f = 0; f < Math.min(fingerCount, 2); f++) {
								let down = false;
								let x = 0;
								let y = 0;
								let downData = log.getBoolean(tablePrefix + `Touchpad/${t}/Finger/${f}/Down`, time, time);
								if (downData && downData.timestamps[0] <= time) down = downData.values[0];
								let xData = log.getNumber(tablePrefix + `Touchpad/${t}/Finger/${f}/X`, time, time);
								if (xData && xData.timestamps[0] <= time) x = xData.values[0];
								let yData = log.getNumber(tablePrefix + `Touchpad/${t}/Finger/${f}/Y`, time, time);
								if (yData && yData.timestamps[0] <= time) y = yData.values[0];
								touchpad.push({
									x,
									y,
									down
								});
							}
							state.touchpads.push(touchpad);
						}
					}
					break;
				case "ni":
					{
						let buttonCount = 0;
						let buttonCountData = log.getNumber(tablePrefix + "ButtonCount", time, time);
						if (buttonCountData && buttonCountData.timestamps[0] <= time) buttonCount = buttonCountData.values[0];
						let buttonValueData = log.getNumber(tablePrefix + "ButtonValues", time, time);
						state.buttons = [];
						if (buttonValueData && buttonValueData.timestamps[0] <= time) for (let i = 0; i < buttonCount; i++) state.buttons.push({
							id: i + 1,
							state: (1 << i & buttonValueData.values[0]) !== 0
						});
						let axisData = log.getNumberArray(tablePrefix + "AxisValues", time, time);
						if (axisData && axisData.timestamps[0] <= time) state.axes = axisData.values[0].map((value, index) => {
							return {
								id: index,
								value
							};
						});
						let povData = log.getNumberArray(tablePrefix + "POVs", time, time);
						if (povData && povData.timestamps[0] <= time) state.povs = povData.values[0].map((angle, index) => {
							return {
								id: index,
								angle
							};
						});
					}
					break;
			}
			break;
		case "datalog":
			{
				let buttonData = log.getBooleanArray(tablePrefix + "buttons", time, time);
				if (buttonData && buttonData.timestamps[0] <= time) state.buttons = buttonData.values[0].map((state, index) => {
					return {
						id: index + (mapping === "ni" ? 1 : 0),
						state
					};
				});
				let axisData = log.getNumberArray(tablePrefix + "axes", time, time);
				if (axisData && axisData.timestamps[0] <= time) state.axes = axisData.values[0].map((value, index) => {
					return {
						id: index,
						value
					};
				});
				let povData = log.getNumberArray(tablePrefix + "povs", time, time);
				if (povData && povData.timestamps[0] <= time) state.povs = povData.values[0].map((value, index) => {
					return {
						id: index,
						angle: mapping === "sdl" ? decodePovBitfield(value) : value
					};
				});
			}
			break;
		case "ds":
			{
				let buttonsAvailable = 0n;
				let buttonValues = 0n;
				let buttonsAvailableHighData = log.getNumber(tablePrefix + "AvailableButtons/high", time, time);
				let buttonsAvailableLowData = log.getNumber(tablePrefix + "AvailableButtons/low", time, time);
				if (buttonsAvailableHighData && buttonsAvailableHighData.timestamps[0] <= time && buttonsAvailableLowData && buttonsAvailableLowData.timestamps[0] <= time) {
					let high = BigInt(buttonsAvailableHighData.values[0]) & 4294967295n;
					let low = BigInt(buttonsAvailableLowData.values[0]) & 4294967295n;
					buttonsAvailable = high << 32n | low;
				}
				let buttonValuesHighData = log.getNumber(tablePrefix + "Buttons/high", time, time);
				let buttonValuesLowData = log.getNumber(tablePrefix + "Buttons/low", time, time);
				if (buttonValuesHighData && buttonValuesHighData.timestamps[0] <= time && buttonValuesLowData && buttonValuesLowData.timestamps[0] <= time) {
					let high = BigInt(buttonValuesHighData.values[0]) & 4294967295n;
					let low = BigInt(buttonValuesLowData.values[0]) & 4294967295n;
					buttonValues = high << 32n | low;
				}
				for (let i = 0; i < 64; i++) if ((buttonsAvailable >> BigInt(i) & 1n) > 0n) state.buttons.push({
					id: i,
					state: (buttonValues >> BigInt(i) & 1n) > 0n
				});
				let axesAvailable = 0;
				let axisValues = [];
				let axesAvailableData = log.getNumber(tablePrefix + "AvailableAxes", time, time);
				if (axesAvailableData && axesAvailableData.timestamps[0] <= time) axesAvailable = axesAvailableData.values[0];
				let axisValuesData = log.getNumberArray(tablePrefix + "Axes", time, time);
				if (axisValuesData && axisValuesData.timestamps[0] <= time) axisValues = axisValuesData.values[0];
				for (let i = 0; i < Math.min(axisValues.length, 16); i++) if ((axesAvailable >> i & 1) > 0) state.axes.push({
					id: i,
					value: axisValues[i] / 32768
				});
				let povCount = 0;
				let povCountData = log.getNumber(tablePrefix + "POVCount", time, time);
				if (povCountData && povCountData.timestamps[0] <= time) povCount = povCountData.values[0];
				let povs = 0;
				let povData = log.getNumber(tablePrefix + "POVs", time, time);
				if (povData && povData.timestamps[0] <= time) povs = povData.values[0];
				for (let i = 0; i < Math.min(povCount, 8); i++) {
					let value = povs >> 4 * i & 15;
					state.povs.push({
						id: i,
						angle: decodePovBitfield(value)
					});
				}
				let touchpadCount = 0;
				let touchpadCountData = log.getNumber(tablePrefix + "Touchpads/length", time, time);
				if (touchpadCountData && touchpadCountData.timestamps[0] <= time) touchpadCount = touchpadCountData.values[0];
				for (let t = 0; t < Math.min(touchpadCount, 2); t++) {
					let fingerCount = 0;
					let fingerCountData = log.getNumber(tablePrefix + `Touchpads/${t}/Fingers/length`, time, time);
					if (fingerCountData && fingerCountData.timestamps[0] <= time) fingerCount = fingerCountData.values[0];
					let touchpad = [];
					for (let f = 0; f < Math.min(fingerCount, 2); f++) {
						let down = false;
						let x = 0;
						let y = 0;
						let downData = log.getBoolean(tablePrefix + `Touchpads/${t}/Fingers/${f}/Down`, time, time);
						if (downData && downData.timestamps[0] <= time) down = downData.values[0];
						let xData = log.getNumber(tablePrefix + `Touchpads/${t}/Fingers/${f}/X`, time, time);
						if (xData && xData.timestamps[0] <= time) x = xData.values[0];
						let yData = log.getNumber(tablePrefix + `Touchpads/${t}/Fingers/${f}/Y`, time, time);
						if (yData && yData.timestamps[0] <= time) y = yData.values[0];
						touchpad.push({
							x: x / 65535,
							y: y / 65535,
							down
						});
					}
					state.touchpads.push(touchpad);
				}
			}
			break;
	}
	return state;
}
function decodePovBitfield(value) {
	let upValue = (value & 1) !== 0;
	let rightValue = (value & 2) !== 0;
	let downValue = (value & 4) !== 0;
	let leftValue = (value & 8) !== 0;
	if (upValue && rightValue) return 45;
	else if (rightValue && downValue) return 135;
	else if (downValue && leftValue) return 225;
	else if (leftValue && upValue) return 315;
	else if (upValue) return 0;
	else if (rightValue) return 90;
	else if (downValue) return 180;
	else if (leftValue) return 270;
	return -1;
}
//#endregion
//#region src/hub/controllers/JoysticksController.ts
var JoysticksController = class {
	UUID = createUUID();
	SELECTS;
	constructor(root) {
		this.SELECTS = Array.from(root.getElementsByTagName("select"));
		this.resetLayoutOptions();
	}
	resetLayoutOptions() {
		let options = ["None", "Generic Joystick"];
		if (window.assets !== null) options = [...options, ...window.assets.joysticks.map((joystick) => joystick.name)];
		this.SELECTS.forEach((select) => {
			let value = select.value;
			while (select.firstChild) select.removeChild(select.firstChild);
			options.forEach((title) => {
				let option = document.createElement("option");
				option.innerText = title;
				select.appendChild(option);
			});
			if (options.includes(value)) select.value = value;
			else select.value = options[0];
		});
	}
	saveState() {
		return this.SELECTS.map((element) => element.value);
	}
	restoreState(state) {
		if (!checkArrayType(state, "string")) return;
		state.forEach((value, index) => {
			if (index < this.SELECTS.length) {
				let select = this.SELECTS[index];
				select.value = value;
				if (select.value === "") select.selectedIndex = 0;
			}
		});
	}
	refresh() {}
	newAssets() {
		this.resetLayoutOptions();
	}
	getActiveFields() {
		let activeFields = [];
		this.SELECTS.forEach((select, index) => {
			if (select.value !== "None") activeFields = activeFields.concat(JOYSTICK_KEYS.map((key) => key + index.toString()));
		});
		return activeFields;
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		let command = [];
		let time = window.selection.getRenderTime();
		this.SELECTS.forEach((select, index) => {
			if (select.value !== "None") command.push({
				layout: select.value,
				state: time === null ? BlankJoystickState : getJoystickState(window.log, index, time)
			});
		});
		return command;
	}
};
//#endregion
//#region src/hub/controllers/LineGraphController_Config.ts
const LineGraphController_NumericConfig = {
	title: "Numeric Axis",
	autoAdvance: "color",
	allowChildrenFromDrag: true,
	types: [
		{
			key: "stepped",
			display: "Stepped",
			symbol: "floor",
			showInTypeName: false,
			color: "color",
			sourceTypes: ["Number"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [
					{
						key: "normal",
						display: "Normal"
					},
					{
						key: "bold",
						display: "Bold"
					},
					{
						key: "verybold",
						display: "Very Bold"
					}
				]
			}]
		},
		{
			key: "smooth",
			display: "Smooth",
			symbol: "gesture",
			showInTypeName: false,
			color: "color",
			sourceTypes: ["Number"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}, {
				key: "size",
				display: "Thickness",
				showInTypeName: false,
				values: [
					{
						key: "normal",
						display: "Normal"
					},
					{
						key: "bold",
						display: "Bold"
					},
					{
						key: "verybold",
						display: "Very Bold"
					}
				]
			}]
		},
		{
			key: "points",
			display: "Points",
			symbol: "scatterplot",
			showInTypeName: false,
			color: "color",
			sourceTypes: ["Number"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}]
		}
	]
};
const LineGraphController_DiscreteConfig = {
	title: "Discrete Fields",
	autoAdvance: "color",
	allowChildrenFromDrag: false,
	types: [
		{
			key: "stripes",
			display: "Stripes",
			symbol: "barcode",
			showInTypeName: false,
			color: "color",
			sourceTypes: [
				"Raw",
				"Boolean",
				"Number",
				"String",
				"BooleanArray",
				"NumberArray",
				"StringArray"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}]
		},
		{
			key: "graph",
			display: "Graph",
			symbol: "earthquake",
			showInTypeName: false,
			color: "color",
			sourceTypes: [
				"Raw",
				"Boolean",
				"Number",
				"String",
				"BooleanArray",
				"NumberArray",
				"StringArray"
			],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}]
		},
		{
			key: "alerts",
			display: "Alerts",
			symbol: "list",
			showInTypeName: false,
			color: "#ffaa00",
			sourceTypes: ["Alerts"],
			showDocs: true,
			options: []
		}
	]
};
//#endregion
//#region src/hub/controllers/LineGraphController.ts
var LineGraphController = class {
	UUID = createUUID();
	RANGE_MARGIN = .05;
	MIN_AXIS_RANGE = 1e-5;
	MAX_AXIS_RANGE = 0x56bc75e2d63100000;
	MAX_VALUE = 0x56bc75e2d63100000;
	PREVIEW_FORMAT = new Intl.NumberFormat("en-US", {
		maximumFractionDigits: 6,
		useGrouping: false
	});
	leftSourceList;
	discreteSourceList;
	rightSourceList;
	leftLockedRange = null;
	rightLockedRange = null;
	leftUnitConversion = {
		autoTarget: null,
		preset: null
	};
	rightUnitConversion = {
		autoTarget: null,
		preset: null
	};
	leftFilter = LineGraphFilter_default.None;
	rightFilter = LineGraphFilter_default.None;
	leftNumericCommandCache = {};
	rightNumericCommandCache = {};
	leftUnitCache = null;
	rightUnitCache = null;
	showRobotMode = false;
	constructor(root) {
		this.leftSourceList = new SourceList(root.getElementsByClassName("line-graph-left")[0], LineGraphController_NumericConfig, [() => this.rightSourceList.getState(), () => this.discreteSourceList.getState()], (rect) => {
			let source = this.leftSourceList.getState();
			let autoTarget = this.getAxisUnitAutoTarget(source, this.leftUnitConversion, true);
			let autoUnitGroup = "none";
			let autoUnitSelected = null;
			switch (autoTarget.status) {
				case "success":
					autoUnitGroup = Units.GROUP_BY_UNIT[autoTarget.unit];
					autoUnitSelected = this.leftUnitConversion.preset === null ? autoTarget.unit : null;
					break;
				case "inconsistent":
					autoUnitGroup = "inconsistent";
					break;
			}
			let sourceVisible = source.filter((item) => item.visible && window.log.getField(item.logKey) !== null);
			window.sendMainMessage("ask-edit-axis", {
				rect,
				legend: "left",
				lockedRange: this.leftLockedRange,
				autoUnitGroup,
				autoUnitSelected,
				autoUnitDefault: sourceVisible.length === 1 ? window.log.getUnit(sourceVisible[0].logKey) : null,
				unitConversion: this.leftUnitConversion,
				filter: this.leftFilter,
				config: LineGraphController_NumericConfig
			});
		}, (key, time) => this.getPreview(key, time, this.leftNumericCommandCache, this.leftUnitCache, this.leftFilter));
		this.leftSourceList.setTitle("Left Axis");
		this.rightSourceList = new SourceList(root.getElementsByClassName("line-graph-right")[0], LineGraphController_NumericConfig, [() => this.leftSourceList.getState(), () => this.discreteSourceList.getState()], (rect) => {
			let source = this.rightSourceList.getState();
			let autoTarget = this.getAxisUnitAutoTarget(source, this.rightUnitConversion, true);
			let autoUnitGroup = "none";
			let autoUnitSelected = null;
			switch (autoTarget.status) {
				case "success":
					autoUnitGroup = Units.GROUP_BY_UNIT[autoTarget.unit];
					autoUnitSelected = this.rightUnitConversion.preset === null ? autoTarget.unit : null;
					break;
				case "inconsistent":
					autoUnitGroup = "inconsistent";
					break;
			}
			let sourceVisible = source.filter((item) => item.visible && window.log.getField(item.logKey) !== null);
			window.sendMainMessage("ask-edit-axis", {
				rect,
				legend: "right",
				lockedRange: this.rightLockedRange,
				unitConversion: this.rightUnitConversion,
				autoUnitGroup,
				autoUnitSelected,
				autoUnitDefault: sourceVisible.length === 1 ? window.log.getUnit(sourceVisible[0].logKey) : null,
				filter: this.rightFilter,
				config: LineGraphController_NumericConfig
			});
		}, (key, time) => this.getPreview(key, time, this.rightNumericCommandCache, this.rightUnitCache, this.rightFilter));
		this.rightSourceList.setTitle("Right Axis");
		this.discreteSourceList = new SourceList(root.getElementsByClassName("line-graph-discrete")[0], LineGraphController_DiscreteConfig, [() => this.leftSourceList.getState(), () => this.rightSourceList.getState()], (rect) => {
			window.sendMainMessage("ask-edit-axis", {
				rect,
				legend: "discrete",
				showRobotMode: this.showRobotMode,
				config: LineGraphController_DiscreteConfig
			});
		});
	}
	saveState() {
		return {
			leftSources: this.leftSourceList.getState(),
			rightSources: this.rightSourceList.getState(),
			discreteSources: this.discreteSourceList.getState(),
			leftLockedRange: this.leftLockedRange,
			rightLockedRange: this.rightLockedRange,
			leftUnitConversion: this.leftUnitConversion,
			rightUnitConversion: this.rightUnitConversion,
			leftFilter: this.leftFilter,
			rightFilter: this.rightFilter,
			showRobotMode: this.showRobotMode
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		if ("leftLockedRange" in state) this.leftLockedRange = state.leftLockedRange;
		if ("rightLockedRange" in state) this.rightLockedRange = state.rightLockedRange;
		if ("leftUnitConversion" in state) this.leftUnitConversion = state.leftUnitConversion;
		if ("rightUnitConversion" in state) this.rightUnitConversion = state.rightUnitConversion;
		if ("leftFilter" in state) this.leftFilter = state.leftFilter;
		if ("rightFilter" in state) this.rightFilter = state.rightFilter;
		if ("showRobotMode" in state) this.showRobotMode = state.showRobotMode;
		this.updateAxisLabels();
		if ("leftSources" in state) this.leftSourceList.setState(state.leftSources);
		if ("rightSources" in state) this.rightSourceList.setState(state.rightSources);
		if ("discreteSources" in state) this.discreteSourceList.setState(state.discreteSources);
	}
	updateAxisLabels() {
		let leftLabels = [];
		if (this.leftLockedRange !== null) leftLabels.push("Locked");
		if (this.leftUnitConversion.preset !== null) if (this.leftUnitConversion.preset.type !== null || this.leftUnitConversion.preset.factor !== 1) leftLabels.push("Converted");
		else leftLabels.push("No Units");
		switch (this.leftFilter) {
			case LineGraphFilter_default.Differentiate:
				leftLabels.push("Differentiated");
				break;
			case LineGraphFilter_default.Integrate:
				leftLabels.push("Integrated");
				break;
		}
		if (leftLabels.length > 0) this.leftSourceList.setTitle("Left Axis [" + leftLabels.join(", ") + "]");
		else this.leftSourceList.setTitle("Left Axis");
		let rightLabels = [];
		if (this.rightLockedRange !== null) rightLabels.push("Locked");
		if (this.rightUnitConversion.preset !== null) if (this.rightUnitConversion.preset.type !== null || this.rightUnitConversion.preset.factor !== 1) rightLabels.push("Converted");
		else rightLabels.push("No Units");
		switch (this.rightFilter) {
			case LineGraphFilter_default.Differentiate:
				rightLabels.push("Differentiated");
				break;
			case LineGraphFilter_default.Integrate:
				rightLabels.push("Integrated");
				break;
		}
		if (rightLabels.length > 0) this.rightSourceList.setTitle("Right Axis [" + rightLabels.join(", ") + "]");
		else this.rightSourceList.setTitle("Right Axis");
	}
	editAxis(legend, lockedRange, unitConversion, filter) {
		switch (legend) {
			case "left":
				if (lockedRange === null) this.leftLockedRange = null;
				else if (lockedRange[0] === null && lockedRange[1] === null) this.leftLockedRange = this.getCommand().leftRange;
				else this.leftLockedRange = lockedRange;
				this.leftUnitConversion = unitConversion;
				this.leftFilter = filter;
				break;
			case "right":
				if (lockedRange === null) this.rightLockedRange = null;
				else if (lockedRange[0] === null && lockedRange[1] === null) this.rightLockedRange = this.getCommand().rightRange;
				else this.rightLockedRange = lockedRange;
				this.rightUnitConversion = unitConversion;
				this.rightFilter = filter;
				break;
		}
		this.updateAxisLabels();
	}
	clearAxis(legend) {
		switch (legend) {
			case "left":
				this.leftSourceList.clear();
				break;
			case "right":
				this.rightSourceList.clear();
				break;
			case "discrete":
				this.discreteSourceList.clear();
				break;
		}
	}
	setRobotModeVisible(showRobotMode) {
		this.showRobotMode = showRobotMode;
		window.requestAnimationFrame(() => this.refresh());
	}
	refresh() {
		this.leftSourceList.refresh();
		this.discreteSourceList.refresh();
		this.rightSourceList.refresh();
	}
	newAssets() {}
	getActiveFields() {
		return [
			...this.leftSourceList.getActiveFields(),
			...this.discreteSourceList.getActiveFields(),
			...this.rightSourceList.getActiveFields()
		];
	}
	showTimeline() {
		return false;
	}
	getPreview(key, time, commandCache, unitCache, filter) {
		if (!(key in commandCache)) return null;
		if (time < window.selection.getTimelineRange()[0] || time > window.selection.getTimelineRange()[1] && window.selection.getMode() !== SelectionMode.Locked) return null;
		let command = commandCache[key];
		let index = upperBound(command.timestamps, time) - 1;
		if (index === -1) return null;
		let output = this.PREVIEW_FORMAT.format(command.values[index]);
		if (unitCache !== null && command.hasUnit) {
			let suffix = Units.getSuffixForFilter(unitCache.suffix, filter);
			output += suffix.length > 1 ? " " : "";
			output += suffix;
			if (filter === LineGraphFilter_default.None && unitCache.pluralizeSuffix && command.values[index] !== 1) output += "s";
		}
		return output;
	}
	getAxisUnitAutoTarget(source, options, ignorePreset = false) {
		if (!ignorePreset && options.preset !== null) return { status: "manual" };
		let sourceVisible = source.filter((item) => item.visible && window.log.getField(item.logKey) !== null);
		if (sourceVisible.length === 0) return { status: "none" };
		if (options.autoTarget !== null && options.autoTarget in Units.GROUP_BY_UNIT) {
			let autoTargetGroup = Units.GROUP_BY_UNIT[options.autoTarget];
			if (sourceVisible.every((item) => {
				let itemUnit = window.log.getUnit(item.logKey);
				return itemUnit !== null && itemUnit in Units.GROUP_BY_UNIT && Units.GROUP_BY_UNIT[itemUnit] === autoTargetGroup;
			})) return {
				status: "success",
				unit: options.autoTarget
			};
		}
		let firstUnit = null;
		let firstUnitGroup = null;
		let unitsConsistent = true;
		for (let i = 0; i < sourceVisible.length; i++) {
			let unit = window.log.getUnit(sourceVisible[i].logKey);
			if (unit !== null && unit in Units.GROUP_BY_UNIT) {
				if (firstUnit === null) {
					firstUnit = unit;
					firstUnitGroup = Units.GROUP_BY_UNIT[unit];
				} else if (Units.GROUP_BY_UNIT[unit] !== firstUnitGroup) {
					unitsConsistent = false;
					break;
				}
			} else {
				unitsConsistent = false;
				break;
			}
		}
		if (firstUnit === null) return { status: "none" };
		else if (!unitsConsistent) return { status: "inconsistent" };
		else return {
			status: "success",
			unit: firstUnit
		};
	}
	getCommand() {
		let leftDataRange = [Infinity, -Infinity];
		let rightDataRange = [Infinity, -Infinity];
		let leftFieldsCommand = [];
		let rightFieldsCommand = [];
		let discreteFieldsCommand = [];
		const timeRange = window.selection.getTimelineRange();
		this.leftNumericCommandCache = {};
		this.rightNumericCommandCache = {};
		this.leftUnitCache = null;
		this.rightUnitCache = null;
		const akitTimestampField = window.log.getFieldKeys().find((key) => AKIT_TIMESTAMP_KEYS.includes(key));
		const akitTimestamps = akitTimestampField === void 0 ? void 0 : window.log.getNumber(akitTimestampField, -Infinity, Infinity)?.timestamps;
		let addNumeric = (source, dataRange, command, unitConversion, setUnits, filter, commandCache) => {
			let autoTargetResult = this.getAxisUnitAutoTarget(source, unitConversion);
			if (autoTargetResult.status === "success") setUnits(autoTargetResult.unit);
			else if (unitConversion.preset?.to) setUnits(unitConversion.preset.to);
			source.forEach((fieldItem) => {
				let data = window.log.getNumber(fieldItem.logKey, filter === LineGraphFilter_default.Integrate ? -Infinity : timeRange[0], timeRange[1], void 0, filter === LineGraphFilter_default.Differentiate ? -1 : 0);
				if (data === void 0) return;
				if (akitTimestamps !== void 0) {
					if (fieldItem.type !== "stepped" || filter !== LineGraphFilter_default.None) {
						let newData = {
							timestamps: [],
							values: []
						};
						let sourceIndex = 0;
						let akitIndex = lowerBound(akitTimestamps, data.timestamps[0]);
						while (akitIndex < akitTimestamps.length && akitTimestamps[akitIndex] <= data.timestamps[data.timestamps.length - 1]) {
							while (sourceIndex < data.timestamps.length - 1 && akitTimestamps[akitIndex] >= data.timestamps[sourceIndex + 1]) sourceIndex++;
							newData.timestamps.push(akitTimestamps[akitIndex]);
							newData.values.push(data.values[sourceIndex]);
							akitIndex++;
						}
						data = newData;
					}
				}
				switch (filter) {
					case LineGraphFilter_default.Differentiate:
						{
							let newValues = [];
							for (let i = 1; i < data.values.length; i++) {
								let prevIndex = Math.max(0, i - 1);
								let nextIndex = Math.min(data.values.length - 1, i + 1);
								newValues.push((data.values[nextIndex] - data.values[prevIndex]) / (data.timestamps[nextIndex] - data.timestamps[prevIndex]));
							}
							data.values = newValues;
							data.timestamps.splice(0, 1);
						}
						break;
					case LineGraphFilter_default.Integrate:
						{
							let newValues = [];
							let startIndex = void 0;
							let integral = 0;
							for (let i = 0; i < data.values.length; i++) {
								let prevIndex = Math.max(0, i - 1);
								if (data.timestamps[i] > timeRange[0] && startIndex === void 0) startIndex = Math.max(0, i - 1);
								integral += (data.timestamps[i] - data.timestamps[prevIndex]) * (data.values[i] + data.values[prevIndex]) * .5;
								newValues.push(integral);
							}
							data.values = newValues.slice(startIndex);
							data.timestamps = data.timestamps.slice(startIndex);
						}
						break;
				}
				let hasUnit = false;
				if (autoTargetResult.status === "success") {
					let sourceUnit = window.log.getUnit(fieldItem.logKey);
					if (sourceUnit !== null && sourceUnit in Units.GROUP_BY_UNIT && autoTargetResult.unit in Units.GROUP_BY_UNIT && Units.GROUP_BY_UNIT[sourceUnit] === Units.GROUP_BY_UNIT[autoTargetResult.unit]) {
						data.values = data.values.map((value) => Units.convert(value, sourceUnit, autoTargetResult.unit));
						hasUnit = true;
					}
				} else if (unitConversion.preset !== void 0) {
					data.values = data.values.map((value) => Units.convertWithPreset(value, unitConversion.preset === null ? Units.NoopUnitConversion : unitConversion.preset));
					hasUnit = true;
				}
				data.values = data.values.map((value) => clampValue(value, -this.MAX_VALUE, this.MAX_VALUE));
				if (data.timestamps.length > 0 && data.timestamps[0] < timeRange[0]) switch (fieldItem.type) {
					case "stepped":
						data.timestamps[0] = timeRange[0];
						break;
					case "smooth":
						if (data.timestamps.length >= 2) {
							data.values[0] = scaleValueClamped(timeRange[0], [data.timestamps[0], data.timestamps[1]], [data.values[0], data.values[1]]);
							data.timestamps[0] = timeRange[0];
						}
						break;
					case "points":
						data.timestamps.shift();
						data.values.shift();
						break;
				}
				if (data.timestamps.length > 0 && data.timestamps[data.timestamps.length - 1] > timeRange[1]) switch (fieldItem.type) {
					case "stepped":
					case "points":
						data.timestamps.pop();
						data.values.pop();
						break;
					case "smooth":
						if (data.timestamps.length >= 2) {
							data.values[data.values.length - 1] = scaleValueClamped(timeRange[1], [data.timestamps[data.timestamps.length - 2], data.timestamps[data.timestamps.length - 1]], [data.values[data.values.length - 2], data.values[data.values.length - 1]]);
							data.timestamps[data.timestamps.length - 1] = timeRange[1];
						}
						break;
				}
				else if (fieldItem.type === "smooth" && data.timestamps.length >= 1 && data.timestamps[data.timestamps.length - 1] < timeRange[1]) {
					data.timestamps.push(timeRange[1]);
					data.values.push(data.values[data.values.length - 1]);
				}
				if (fieldItem.visible) data.values.forEach((value) => {
					if (value < dataRange[0]) dataRange[0] = value;
					if (value > dataRange[1]) dataRange[1] = value;
				});
				let itemCommand = {
					timestamps: data.timestamps,
					values: data.values,
					color: ensureThemeContrast(fieldItem.options.color),
					type: fieldItem.type,
					size: fieldItem.options.size ?? "normal",
					hasUnit
				};
				if (fieldItem.visible) command.push(itemCommand);
				commandCache[fieldItem.logKey] = itemCommand;
			});
		};
		addNumeric(this.leftSourceList.getState(), leftDataRange, leftFieldsCommand, this.leftUnitConversion, (unit) => this.leftUnitCache = unit === null ? null : Units.ALL_UNITS[unit], this.leftFilter, this.leftNumericCommandCache);
		addNumeric(this.rightSourceList.getState(), rightDataRange, rightFieldsCommand, this.rightUnitConversion, (unit) => this.rightUnitCache = unit === null ? null : Units.ALL_UNITS[unit], this.rightFilter, this.rightNumericCommandCache);
		if (this.showRobotMode) {
			let relevantRanges = getRobotStateRanges(window.log).filter((range) => range.start <= timeRange[1] && (range.end === void 0 || range.end > timeRange[0]));
			if (relevantRanges.length > 0) {
				let timestamps = [];
				let values = [];
				relevantRanges.forEach((range) => {
					let start = Math.max(range.start, timeRange[0]);
					let value = range.mode.charAt(0).toUpperCase() + range.mode.slice(1);
					if (timestamps.length > 0 && start <= timestamps[timestamps.length - 1]) values[values.length - 1] = value;
					else {
						timestamps.push(start);
						values.push(value);
					}
				});
				let lastEnd = relevantRanges[relevantRanges.length - 1].end;
				if (lastEnd !== void 0 && lastEnd <= timeRange[1]) {
					timestamps.push(lastEnd);
					values.push("");
				}
				let light = !window.matchMedia("(prefers-color-scheme: dark)").matches;
				let colorMap = {
					Disabled: light ? "#dddddd" : "#444444",
					Teleop: light ? "#5a83ff" : "#3957dd",
					Auto: light ? "#efab28" : "#c38615",
					Utility: light ? "#888888" : "#777777"
				};
				discreteFieldsCommand.push({
					timestamps,
					values,
					color: colorMap["Disabled"],
					colorMap,
					type: "stripes",
					toggleReference: false
				});
			}
		}
		this.discreteSourceList.getState().forEach((fieldItem) => {
			if (!fieldItem.visible || fieldItem.type === "alerts") return;
			let data = window.log.getRange(fieldItem.logKey, timeRange[0], timeRange[1]);
			if (data === void 0) return;
			let toggleReference = window.log.getTimestamps([fieldItem.logKey]).indexOf(data.timestamps[0]) % 2 === 0;
			toggleReference = toggleReference !== window.log.getStripingReference(fieldItem.logKey);
			if (typeof data.values[0] === "boolean") toggleReference = !data.values[0];
			if (data.timestamps.length > 0 && data.timestamps[0] < timeRange[0]) data.timestamps[0] = timeRange[0];
			if (data.timestamps.length > 0 && data.timestamps[data.timestamps.length - 1] > timeRange[1]) {
				data.timestamps.pop();
				data.values.pop();
			}
			let logType = window.log.getType(fieldItem.logKey);
			if (logType === null) return;
			data.values = data.values.map((value) => getLogValueText(value, logType));
			discreteFieldsCommand.push({
				timestamps: data.timestamps,
				values: data.values,
				color: ensureThemeContrast(fieldItem.options.color),
				type: fieldItem.type,
				toggleReference
			});
		});
		let alerts = [];
		[
			"error",
			"warning",
			"info"
		].forEach((alertType) => {
			this.discreteSourceList.getState().forEach((fieldItem) => {
				if (!fieldItem.visible || fieldItem.type !== "alerts") return;
				let valueSet = window.log.getStringArray(fieldItem.logKey + "/" + alertType + "s", -Infinity, Infinity);
				if (valueSet === void 0) return;
				let allAlerts = [];
				for (let i = 0; i < valueSet.values.length; i++) {
					new Set(valueSet.values[i]).forEach((alertText) => {
						let currentCount = valueSet.values[i].filter((x) => x === alertText).length;
						let activeCount = allAlerts.filter((x) => x.text === alertText && !isFinite(x.range[1])).length;
						if (currentCount > activeCount) for (let count = 0; count < currentCount - activeCount; count++) allAlerts.push({
							type: alertType,
							text: alertText,
							range: [valueSet.timestamps[i], Infinity]
						});
					});
					new Set(allAlerts.map((x) => x.text)).forEach((alertText) => {
						let currentCount = valueSet.values[i].filter((x) => x === alertText).length;
						let activeCount = allAlerts.filter((x) => x.text === alertText && !isFinite(x.range[1])).length;
						if (activeCount > currentCount) for (let count = 0; count < activeCount - currentCount; count++) allAlerts.find((alert) => alert.text === alertText && !isFinite(alert.range[1])).range[1] = valueSet.timestamps[i];
					});
				}
				allAlerts.forEach((alert) => {
					if (alert.range[1] === Infinity) alert.range[1] = timeRange[1];
				});
				allAlerts.forEach((alert) => {
					let row = -1;
					do {
						row++;
						while (alerts.length <= row) alerts.push([]);
					} while (!alerts[row].every((other) => other.range[1] <= alert.range[0] || other.range[0] >= alert.range[1]));
					alerts[row].push(alert);
				});
			});
		});
		alerts = alerts.map((row) => row.filter((alert) => !(alert.range[0] > timeRange[1] && alert.range[1] > timeRange[1]) && !(alert.range[0] < timeRange[0] && alert.range[1] < timeRange[0])));
		alerts = alerts.filter((row) => row.length > 0);
		let calcRange = (dataRange, lockedRange) => {
			let range;
			if (lockedRange === null) {
				let margin = (dataRange[1] - dataRange[0]) * this.RANGE_MARGIN;
				range = [dataRange[0] - margin, dataRange[1] + margin];
			} else range = lockedRange;
			if (!isFinite(range[0])) range[0] = -1;
			if (!isFinite(range[1])) range[1] = 1;
			return this.limitAxisRange(range);
		};
		let leftRange = calcRange(leftDataRange, this.leftLockedRange);
		let rightRange = calcRange(rightDataRange, this.rightLockedRange);
		let showLeftAxis = this.leftLockedRange !== null || leftFieldsCommand.length > 0;
		let showRightAxis = this.rightLockedRange !== null || rightFieldsCommand.length > 0;
		if (!showLeftAxis && !showRightAxis) showLeftAxis = true;
		leftFieldsCommand.reverse();
		rightFieldsCommand.reverse();
		return {
			timeRange,
			displayOffset: window.log.getTimestampDisplayOffset(),
			selectionMode: window.selection.getMode(),
			selectedTime: window.selection.getSelectedTime(),
			hoveredTime: window.selection.getHoveredTime(),
			grabZoomRange: window.selection.getGrabZoomRange(),
			leftRange,
			rightRange,
			showLeftAxis,
			showRightAxis,
			leftUnits: this.leftUnitCache,
			rightUnits: this.rightUnitCache,
			leftFilter: this.leftFilter,
			rightFilter: this.rightFilter,
			priorityAxis: this.leftLockedRange === null && this.rightLockedRange !== null || leftFieldsCommand.length === 0 && rightFieldsCommand.length > 0 ? "right" : "left",
			leftFields: leftFieldsCommand,
			rightFields: rightFieldsCommand,
			discreteFields: discreteFieldsCommand,
			alerts
		};
	}
	limitAxisRange(range) {
		let adjustedRange = [range[0], range[1]];
		if (adjustedRange[0] > this.MAX_VALUE) adjustedRange[0] = this.MAX_VALUE;
		if (adjustedRange[1] > this.MAX_VALUE) adjustedRange[1] = this.MAX_VALUE;
		if (adjustedRange[0] < -this.MAX_VALUE) adjustedRange[0] = -this.MAX_VALUE;
		if (adjustedRange[1] < -this.MAX_VALUE) adjustedRange[1] = -this.MAX_VALUE;
		if (adjustedRange[0] === adjustedRange[1]) if (Math.abs(adjustedRange[0]) >= this.MAX_VALUE) if (adjustedRange[0] > 0) adjustedRange[0] *= .8;
		else adjustedRange[1] *= .8;
		else {
			adjustedRange[0]--;
			adjustedRange[1]++;
		}
		if (adjustedRange[1] - adjustedRange[0] > this.MAX_AXIS_RANGE) if (adjustedRange[0] + this.MAX_AXIS_RANGE < this.MAX_VALUE) adjustedRange[1] = adjustedRange[0] + this.MAX_AXIS_RANGE;
		else adjustedRange[0] = adjustedRange[1] - this.MAX_AXIS_RANGE;
		if (adjustedRange[1] - adjustedRange[0] < this.MIN_AXIS_RANGE) adjustedRange[1] = adjustedRange[0] + this.MIN_AXIS_RANGE;
		return adjustedRange;
	}
};
//#endregion
//#region src/hub/controllers/MechanismController_Config.ts
const MechanismController_Config = {
	title: "Sources",
	autoAdvance: false,
	allowChildrenFromDrag: false,
	types: [{
		key: "mechanism",
		display: "Mechanism",
		symbol: "settings",
		showInTypeName: false,
		color: "#888888",
		sourceTypes: ["Mechanism2d"],
		showDocs: true,
		options: []
	}]
};
//#endregion
//#region src/hub/controllers/MechanismController.ts
var MechanismController = class {
	UUID = createUUID();
	sourceList;
	constructor(root) {
		this.sourceList = new SourceList(root.firstElementChild, MechanismController_Config, []);
	}
	saveState() {
		return this.sourceList.getState();
	}
	restoreState(state) {
		this.sourceList.setState(state);
	}
	refresh() {
		this.sourceList.refresh();
	}
	newAssets() {}
	getActiveFields() {
		return this.sourceList.getActiveFields();
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		let time = window.selection.getRenderTime();
		if (time === null) time = window.log.getTimestampRange()[1];
		let states = [];
		this.sourceList.getState(true).forEach((item) => {
			let state = getMechanismState(window.log, item.logKey, time);
			if (state !== null) states.push(state);
		});
		states.reverse();
		if (states.length === 0) return null;
		else return mergeMechanismStates(states);
	}
};
//#endregion
//#region src/hub/controllers/MetadataController.ts
var MetadataController = class {
	UUID = createUUID();
	command = {};
	constructor() {
		this.refresh();
	}
	getActiveFields() {
		return METADATA_KEYS;
	}
	refresh() {
		this.command = {};
		window.log.getFieldKeys().forEach((key) => {
			let unmergedKey = removeMergePrefix(key);
			let mergePrefix = extractMergePrefix(key);
			METADATA_KEYS.forEach((metadataKey) => {
				if (unmergedKey.startsWith(metadataKey)) {
					let cleanKey = mergePrefix + unmergedKey.slice(metadataKey.length);
					if (!(cleanKey in this.command)) this.command[cleanKey] = {
						generic: null,
						real: null,
						replay: null
					};
					let logData = window.log.getString(key, Infinity, Infinity);
					if (logData) if (metadataKey.includes("RealMetadata")) this.command[cleanKey]["real"] = logData.values[0];
					else if (metadataKey.includes("ReplayMetadata")) this.command[cleanKey]["replay"] = logData.values[0];
					else this.command[cleanKey]["generic"] = logData.values[0];
				}
			});
		});
	}
	showTimeline() {
		return false;
	}
	getCommand() {
		return this.command;
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	newAssets() {}
};
//#endregion
//#region src/hub/runPicker.ts
const MAX_RUNS = 3;
const FOLDER_KEY = "solversscope.runsFolder";
let request$1 = null;
let dialog$2 = null;
function storedFolder() {
	try {
		return window.localStorage.getItem(FOLDER_KEY);
	} catch {
		return null;
	}
}
function rememberRunFolder(file) {
	const index = Math.max(file.lastIndexOf("\\"), file.lastIndexOf("/"));
	if (index <= 0) return;
	try {
		window.localStorage.setItem(FOLDER_KEY, file.slice(0, index));
	} catch {}
}
function openRunPicker(uuid, pane) {
	request$1 = {
		uuid,
		pane
	};
	build$1();
	window.sendMainMessage("list-runs", { folder: storedFolder() });
}
function close$2() {
	dialog$2?.remove();
	dialog$2 = null;
	request$1 = null;
}
function el$2(tag, className, text) {
	const element = document.createElement(tag);
	element.className = className;
	if (text !== void 0) element.textContent = text;
	return element;
}
function build$1() {
	dialog$2?.remove();
	const backdrop = el$2("div", "runpicker-backdrop");
	const box = el$2("div", "runpicker");
	box.setAttribute("role", "dialog");
	box.setAttribute("aria-label", "Choose runs");
	const header = el$2("div", "runpicker-header");
	const titles = el$2("div", "runpicker-titles");
	titles.append(el$2("div", "runpicker-title", "Choose runs"), el$2("div", "runpicker-subtitle", "Tick up to 3. Each one gets its own field, all playing together."));
	const closeButton = el$2("button", "runpicker-close", "✕");
	closeButton.title = "Close";
	closeButton.addEventListener("click", close$2);
	header.append(titles, closeButton);
	const folderRow = el$2("div", "runpicker-folder");
	const folderText = el$2("span", "runpicker-folder-path", "Looking for your runs…");
	const changeFolder = el$2("button", "multifield-button", "Change folder…");
	changeFolder.addEventListener("click", () => window.sendMainMessage("browse-runs-folder"));
	folderRow.append(el$2("span", "runpicker-folder-label", "Folder"), folderText, changeFolder);
	const search = el$2("input", "runpicker-search");
	search.placeholder = "Search runs…";
	const list = el$2("div", "runpicker-list");
	const footer = el$2("div", "runpicker-footer");
	const count = el$2("span", "runpicker-count", "None picked");
	const browse = el$2("button", "runpicker-link", "Browse files instead…");
	browse.title = "Use the system file window";
	browse.addEventListener("click", () => {
		if (request$1 !== null) window.sendMainMessage("choose-run-for-field", request$1);
		close$2();
	});
	const cancel = el$2("button", "multifield-button", "Cancel");
	cancel.addEventListener("click", close$2);
	const show = el$2("button", "multifield-button runpicker-show", "Show");
	show.disabled = true;
	footer.append(count, browse, cancel, show);
	box.append(header, folderRow, search, list, footer);
	backdrop.appendChild(box);
	backdrop.addEventListener("mousedown", (event) => {
		if (event.target === backdrop) close$2();
	});
	backdrop.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			event.stopPropagation();
			close$2();
		}
	});
	document.body.appendChild(backdrop);
	dialog$2 = backdrop;
	search.focus();
}
function handleRunsList(data) {
	if (dialog$2 === null || request$1 === null) return;
	const folderText = dialog$2.querySelector(".runpicker-folder-path");
	const list = dialog$2.querySelector(".runpicker-list");
	const search = dialog$2.querySelector(".runpicker-search");
	const count = dialog$2.querySelector(".runpicker-count");
	const show = dialog$2.querySelector(".runpicker-show");
	folderText.textContent = data.folder ?? "No runs folder found yet";
	folderText.title = data.folder ?? "";
	if (data.folder !== null) try {
		window.localStorage.setItem(FOLDER_KEY, data.folder);
	} catch {}
	const picked = [];
	const submit = (files) => {
		if (request$1 === null || files.length === 0) return;
		window.sendMainMessage("runs-chosen", {
			files,
			uuid: request$1.uuid,
			pane: request$1.pane
		});
		close$2();
	};
	const update = () => {
		count.textContent = picked.length === 0 ? "None picked" : picked.length + " of 3 picked";
		show.disabled = picked.length === 0;
		show.textContent = picked.length > 1 ? "Show " + picked.length + " runs" : "Show";
		list.querySelectorAll("input").forEach((box) => {
			const input = box;
			input.disabled = !input.checked && picked.length >= MAX_RUNS;
			input.closest(".runpicker-row")?.classList.toggle("disabled", input.disabled);
		});
	};
	show.onclick = () => submit([...picked]);
	list.replaceChildren();
	if (data.runs.length === 0) list.appendChild(el$2("div", "runpicker-empty", data.folder === null ? "Press “Change folder…” and pick the folder with your runs (in the robot code: TeamCode\\build\\sim)." : "No runs in this folder. Press “Change folder…” to pick another one."));
	const format = new Intl.DateTimeFormat(void 0, {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
	for (const run of data.runs) {
		const row = el$2("label", "runpicker-row");
		const box = el$2("input", "runpicker-check");
		box.type = "checkbox";
		box.addEventListener("change", () => {
			const index = picked.indexOf(run.path);
			if (box.checked && index < 0) picked.push(run.path);
			if (!box.checked && index >= 0) picked.splice(index, 1);
			update();
		});
		row.addEventListener("dblclick", (event) => {
			event.preventDefault();
			submit([run.path]);
		});
		row.append(box, el$2("span", "runpicker-name", run.name.replace(/\.[^.]+$/, "")), el$2("span", "runpicker-date", format.format(new Date(run.modified))));
		row.dataset.name = run.name.toLowerCase();
		list.appendChild(row);
	}
	search.oninput = () => {
		const query = search.value.trim().toLowerCase();
		list.querySelectorAll(".runpicker-row").forEach((row) => {
			row.hidden = query !== "" && !(row.dataset.name ?? "").includes(query);
		});
	};
	update();
}
//#endregion
//#region src/hub/autoPicker.ts
const MAX_AUTOS = 3;
let request = null;
let dialog$1 = null;
let running = false;
let current = "";
let problems = [];
let picked = [];
let branch = "";
function runName(auto) {
	return auto.method.charAt(0).toUpperCase() + auto.method.slice(1);
}
function pickName(pick) {
	return runName(pick.auto) + (pick.branch === "" ? "" : " @" + pick.branch);
}
function el$1(tag, className, text) {
	const element = document.createElement(tag);
	element.className = className;
	if (text !== void 0) element.textContent = text;
	return element;
}
function openAutoPicker(uuid) {
	if (running && dialog$1 !== null) return;
	request = { uuid };
	picked = [];
	build();
	window.sendMainMessage("list-sim-autos", {
		folder: storedFolder(),
		branch
	});
}
function close$1() {
	if (running) return;
	dialog$1?.remove();
	dialog$1 = null;
	request = null;
}
function q(selector) {
	return dialog$1.querySelector(selector);
}
function build() {
	dialog$1?.remove();
	const backdrop = el$1("div", "runpicker-backdrop");
	const box = el$1("div", "runpicker autopicker");
	box.setAttribute("role", "dialog");
	box.setAttribute("aria-label", "Run autos");
	const header = el$1("div", "runpicker-header");
	const titles = el$1("div", "runpicker-titles");
	titles.append(el$1("div", "runpicker-title", "Run autos"), el$1("div", "runpicker-subtitle", "Tick up to 3 autos. Switch “Robot code” to pick from another branch (e.g. the same auto on two branches)."));
	const closeButton = el$1("button", "runpicker-close", "✕");
	closeButton.title = "Close";
	closeButton.addEventListener("click", close$1);
	header.append(titles, closeButton);
	const repoRow = el$1("div", "runpicker-folder");
	const branchSelect = el$1("select", "autopicker-branch");
	branchSelect.title = "Which robot code to run: your checkout as it is on disk, or a branch as committed";
	branchSelect.addEventListener("change", () => {
		branch = branchSelect.value;
		q(".runpicker-list").replaceChildren(el$1("div", "runpicker-empty", "Reading the autos on " + (branch === "" ? "your checkout" : branch) + "…"));
		window.sendMainMessage("list-sim-autos", {
			folder: storedFolder(),
			branch
		});
	});
	repoRow.append(el$1("span", "runpicker-folder-label", "Robot code"), branchSelect, el$1("span", "runpicker-folder-path autopicker-repo", "Looking for the robot code…"));
	const search = el$1("input", "runpicker-search");
	search.placeholder = "Search autos…";
	const list = el$1("div", "runpicker-list");
	const progress = el$1("div", "autopicker-progress");
	progress.hidden = true;
	progress.append(el$1("div", "autopicker-stage", "Starting the robot sim…"), el$1("pre", "autopicker-log"));
	const footer = el$1("div", "runpicker-footer");
	const count = el$1("span", "runpicker-count", "None picked");
	const cancel = el$1("button", "multifield-button autopicker-cancel", "Close");
	cancel.addEventListener("click", () => {
		if (running) {
			window.sendMainMessage("cancel-sim-autos");
			q(".autopicker-stage").textContent = "Stopping…";
		} else close$1();
	});
	const run = el$1("button", "multifield-button runpicker-show autopicker-run", "Run");
	run.disabled = true;
	run.addEventListener("click", start);
	footer.append(count, cancel, run);
	box.append(header, repoRow, search, list, progress, footer);
	backdrop.appendChild(box);
	backdrop.addEventListener("mousedown", (event) => {
		if (event.target === backdrop) close$1();
	});
	backdrop.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			event.stopPropagation();
			close$1();
		}
	});
	document.body.appendChild(backdrop);
	dialog$1 = backdrop;
	search.focus();
}
function updatePicked() {
	if (dialog$1 === null) return;
	const count = q(".runpicker-count");
	const run = q(".autopicker-run");
	count.textContent = picked.length === 0 ? "None picked" : picked.map(pickName).join(" · ") + "  (" + picked.length + "/3)";
	count.title = count.textContent;
	run.disabled = picked.length === 0;
	run.textContent = picked.length > 1 ? "Run " + picked.length + " autos" : "Run";
	dialog$1.querySelectorAll(".runpicker-list input").forEach((input) => {
		input.disabled = !input.checked && picked.length >= MAX_AUTOS;
		input.closest(".runpicker-row")?.classList.toggle("disabled", input.disabled);
	});
}
function handleSimAutosList(data) {
	if (dialog$1 === null || running || data.branch !== branch) return;
	const repo = q(".autopicker-repo");
	const list = q(".runpicker-list");
	const search = q(".runpicker-search");
	const select = q(".autopicker-branch");
	repo.textContent = data.repo ?? "Not found";
	repo.title = data.repo ?? "";
	select.replaceChildren();
	const option = (value, text) => {
		const element = el$1("option", "", text);
		element.value = value;
		select.appendChild(element);
	};
	option("", "Your checkout" + (data.current !== null ? " (" + data.current + ")" : ""));
	data.branches.forEach((name) => option(name, name));
	if (branch !== "" && !data.branches.includes(branch)) option(branch, branch);
	select.value = branch;
	list.replaceChildren();
	if (data.autos.length === 0) list.appendChild(el$1("div", "runpicker-empty", (data.error ?? "No autos found.") + (data.repo === null ? " Open a run from the robot project once (Choose runs… → Change folder… → its TeamCode\\build\\sim) so SolversScope knows where it is." : "")));
	for (const auto of data.autos) {
		const row = el$1("label", "runpicker-row autopicker-row");
		const box = el$1("input", "runpicker-check");
		box.type = "checkbox";
		const pickedIndex = () => picked.findIndex((pick) => pick.auto.method === auto.method && pick.branch === branch);
		box.checked = pickedIndex() >= 0;
		box.addEventListener("change", () => {
			const index = pickedIndex();
			if (box.checked && index < 0) picked.push({
				auto,
				branch
			});
			if (!box.checked && index >= 0) picked.splice(index, 1);
			updatePicked();
		});
		const text = el$1("span", "autopicker-text");
		text.append(el$1("span", "runpicker-name", runName(auto)));
		if (auto.description !== "") text.append(el$1("span", "autopicker-desc", auto.description));
		row.append(box, text);
		row.dataset.name = (runName(auto) + " " + auto.description).toLowerCase();
		list.appendChild(row);
	}
	const filter = () => {
		const query = search.value.trim().toLowerCase();
		list.querySelectorAll(".runpicker-row").forEach((row) => {
			row.hidden = query !== "" && !(row.dataset.name ?? "").includes(query);
		});
	};
	search.oninput = filter;
	filter();
	updatePicked();
}
function start() {
	if (request === null || picked.length === 0 || dialog$1 === null) return;
	running = true;
	problems = [];
	q(".runpicker-search").hidden = true;
	q(".runpicker-list").hidden = true;
	q(".autopicker-branch").disabled = true;
	q(".autopicker-progress").hidden = false;
	q(".autopicker-log").textContent = "";
	const stage = q(".autopicker-stage");
	stage.classList.remove("autopicker-error");
	stage.textContent = "Starting the robot sim for " + picked.map(pickName).join(", ") + "… (the first run also builds the code)";
	q(".autopicker-run").hidden = true;
	q(".autopicker-cancel").textContent = "Cancel";
	window.sendMainMessage("run-sim-autos", {
		uuid: request.uuid,
		folder: storedFolder(),
		picks: picked.map((pick) => ({
			method: pick.auto.method,
			branch: pick.branch
		}))
	});
}
function handleSimAutosProgress(line) {
	if (dialog$1 === null || !running) return;
	const log = q(".autopicker-log");
	const lines = (log.textContent ?? "").split("\n").filter((l) => l !== "");
	lines.push(line);
	log.textContent = lines.slice(-400).join("\n");
	log.scrollTop = log.scrollHeight;
	const stage = q(".autopicker-stage");
	if (line.startsWith("!!! ")) {
		problems.push(line.slice(4));
		return;
	}
	const next = /^=== Running (\S+) \((\d+) of (\d+)\)/.exec(line);
	if (next !== null) {
		current = next[1] + " (" + next[2] + " of " + next[3] + ")";
		stage.textContent = "Preparing " + current + "…";
		return;
	}
	const task = /^> Task (\S+)/.exec(line);
	if (task !== null) {
		const name = task[1].split(":").pop() ?? task[1];
		stage.textContent = name.toLowerCase().includes("test") ? "Running " + current + " in the robot sim…" : "Building the robot code for " + current + " (" + name + ")…";
	}
}
function handleSimAutosDone(result) {
	running = false;
	if (dialog$1 === null) return;
	const stage = q(".autopicker-stage");
	const cancel = q(".autopicker-cancel");
	cancel.textContent = "Close";
	if (result.cancelled) {
		stage.textContent = "Stopped.";
		return;
	}
	if (result.failed.length === 0) {
		close$1();
		return;
	}
	stage.classList.add("autopicker-error");
	stage.textContent = (result.files.length > 0 ? "Showing the runs that finished. " : "") + (problems.length > 0 ? problems.join(" · ") : "No new run from " + result.failed.join(", ") + ". The output below says why.");
}
const RUN_COLORS = [
	"#f2ce00",
	"#38c6ff",
	"#ff5cd6"
];
var MultiFieldController = class {
	UUID = createUUID();
	PANES;
	ADD_BUTTON;
	OVERLAY_BUTTON;
	COMPARE_BUTTON;
	overlay = false;
	showCompare = true;
	prefixes = [];
	prefixAge = Infinity;
	panes = [];
	constructor(root) {
		root.classList.add("multifield-controls");
		const toolbar = document.createElement("div");
		toolbar.className = "multifield-toolbar";
		this.ADD_BUTTON = document.createElement("button");
		this.ADD_BUTTON.className = "multifield-button";
		this.ADD_BUTTON.textContent = "+ Add field";
		this.ADD_BUTTON.title = "Add another field (up to 3)";
		this.ADD_BUTTON.addEventListener("click", () => this.addPane());
		const runAutos = document.createElement("button");
		runAutos.className = "multifield-button multifield-primary";
		runAutos.textContent = "▶ Run autos…";
		runAutos.title = "Pick up to 3 robot autos: the robot code sim runs them and they play here side by side";
		runAutos.addEventListener("click", () => openAutoPicker(this.UUID));
		const compare = document.createElement("button");
		compare.className = "multifield-button";
		compare.textContent = "Choose runs…";
		compare.title = "Tick up to 3 runs: this tab shows exactly those, one field each";
		compare.addEventListener("click", () => openRunPicker(this.UUID, 0));
		this.OVERLAY_BUTTON = document.createElement("button");
		this.OVERLAY_BUTTON.className = "multifield-button multifield-toggle";
		this.OVERLAY_BUTTON.textContent = "Overlay";
		this.OVERLAY_BUTTON.title = "Show every run's robot on one field (the other runs as colored ghosts)";
		this.OVERLAY_BUTTON.addEventListener("click", () => this.setOverlay(!this.overlay));
		this.COMPARE_BUTTON = document.createElement("button");
		this.COMPARE_BUTTON.className = "multifield-button multifield-toggle";
		this.COMPARE_BUTTON.textContent = "Compare";
		this.COMPARE_BUTTON.title = "Show or hide the telemetry comparison under the fields";
		this.COMPARE_BUTTON.addEventListener("click", () => this.setShowCompare(!this.showCompare));
		const hint = document.createElement("span");
		hint.className = "multifield-hint";
		hint.textContent = "“Run autos…” runs up to 3 autos and plays them side by side.";
		const help = document.createElement("button");
		help.className = "multifield-help";
		help.textContent = "?";
		help.title = "How to compare runs (opens the guide)";
		help.addEventListener("click", () => window.sendMainMessage("open-guide", "compare"));
		toolbar.append(runAutos, compare, this.ADD_BUTTON, this.OVERLAY_BUTTON, this.COMPARE_BUTTON, hint, help);
		this.PANES = document.createElement("div");
		this.PANES.className = "multifield-panes";
		root.append(toolbar, this.PANES);
		this.addPane();
		this.setOverlay(false);
		this.setShowCompare(true);
	}
	setOverlay(overlay) {
		this.overlay = overlay;
		this.OVERLAY_BUTTON.classList.toggle("active", overlay);
	}
	setShowCompare(show) {
		this.showCompare = show;
		this.COMPARE_BUTTON.classList.toggle("active", show);
	}
	addPane(title, field3dState) {
		if (this.panes.length >= 3) return;
		const template = document.getElementById("controller3");
		if (template === null) return;
		const controls = template.cloneNode(true);
		controls.removeAttribute("id");
		controls.classList.add("multifield-pane-controls");
		const element = document.createElement("div");
		element.className = "multifield-pane";
		const header = document.createElement("div");
		header.className = "multifield-pane-header";
		const titleInput = document.createElement("input");
		titleInput.className = "multifield-pane-title";
		titleInput.value = title ?? "Field " + (this.panes.length + 1);
		titleInput.title = "Name shown on this field";
		const choose = document.createElement("button");
		choose.className = "multifield-button multifield-choose";
		choose.textContent = "Choose run…";
		choose.title = "Pick one log for this field, or up to 3 logs to show them all side by side";
		const details = document.createElement("button");
		details.className = "multifield-details";
		details.textContent = "Details ▸";
		details.title = "Show what this field draws and which field model it uses";
		const remove = document.createElement("button");
		remove.className = "multifield-remove";
		remove.textContent = "✕";
		remove.title = "Remove this field";
		header.append(titleInput, choose, details, remove);
		element.append(header, controls);
		this.PANES.appendChild(element);
		const controller = new Field3dController(controls);
		if (field3dState !== void 0) controller.restoreState(field3dState);
		const pane = {
			controller,
			element,
			titleInput,
			detailsOpen: false
		};
		this.panes.push(pane);
		const showDetails = (open) => {
			pane.detailsOpen = open;
			controls.hidden = !open;
			details.textContent = open ? "Details ▾" : "Details ▸";
			if (open) window.tabs?.ensureControlsHeight(this.UUID, 260);
		};
		showDetails(false);
		details.addEventListener("click", () => showDetails(!pane.detailsOpen));
		choose.addEventListener("click", () => openRunPicker(this.UUID, this.panes.indexOf(pane)));
		remove.addEventListener("click", () => this.removePane(this.panes.indexOf(pane)));
		this.updateButtons();
	}
	removePane(index) {
		if (index < 0 || this.panes.length <= 1) return;
		this.panes[index].element.remove();
		this.panes.splice(index, 1);
		this.prefixAge = Infinity;
		this.updateButtons();
	}
	updateButtons() {
		this.ADD_BUTTON.disabled = this.panes.length >= 3;
		this.PANES.style.gridTemplateColumns = "repeat(" + this.panes.length + ", minmax(0, 1fr))";
		this.panes.forEach((pane, i) => {
			pane.element.getElementsByClassName("multifield-remove")[0].disabled = this.panes.length <= 1;
			pane.titleInput.style.borderLeft = "3px solid " + RUN_COLORS[i % RUN_COLORS.length];
		});
		if (this.OVERLAY_BUTTON !== void 0) this.OVERLAY_BUTTON.disabled = this.panes.length < 2;
	}
	saveState() {
		return {
			panes: this.panes.map((pane) => ({
				title: pane.titleInput.value,
				field3d: pane.controller.saveState()
			})),
			overlay: this.overlay,
			showCompare: this.showCompare
		};
	}
	restoreState(state) {
		const panes = state?.panes;
		if (!Array.isArray(panes) || panes.length === 0) return;
		this.panes.forEach((pane) => pane.element.remove());
		this.panes = [];
		panes.slice(0, 3).forEach((pane) => this.addPane(pane.title, pane.field3d));
		const saved = state;
		this.setOverlay(saved.overlay === true && this.panes.length > 1);
		this.setShowCompare(saved.showCompare !== false);
		this.prefixAge = Infinity;
	}
	refresh() {
		this.panes.forEach((pane) => pane.controller.refresh());
	}
	newAssets() {
		this.panes.forEach((pane) => pane.controller.newAssets());
	}
	getActiveFields() {
		return this.panes.flatMap((pane) => pane.controller.getActiveFields());
	}
	showTimeline() {
		return true;
	}
	getPrefixes() {
		this.prefixAge++;
		if (this.prefixAge < 30 && this.prefixes.length === this.panes.length) return this.prefixes;
		this.prefixAge = 0;
		this.prefixes = this.panes.map((pane) => {
			const sources = pane.controller.saveState().sources ?? [];
			return sources.length === 0 ? null : extractMergePrefix(sources[0].logKey);
		});
		return this.prefixes;
	}
	getRunViews(prefixes) {
		const time = window.selection.getRenderTime();
		return this.panes.map((pane, i) => {
			const prefix = prefixes[i];
			const summary = prefix === null ? null : getMultisimSummary(prefix);
			const usable = prefix !== null && summary !== null && summary.isSim;
			return {
				title: pane.titleInput.value,
				color: RUN_COLORS[i % RUN_COLORS.length],
				summary: usable ? summary : null,
				live: usable && time !== null ? getMultisimLive(prefix, summary, time) : null
			};
		});
	}
	overlayCommand(commands) {
		const base = commands[0];
		const objects = [...base.objects];
		const models = new Set(base.allRobotModels);
		commands.slice(1).forEach((command, i) => {
			command.objects.forEach((object) => {
				if (object.type !== "robot") return;
				const ghost = {
					...object,
					type: "ghost",
					color: RUN_COLORS[(i + 1) % RUN_COLORS.length]
				};
				objects.push(ghost);
				models.add(object.model);
			});
		});
		return {
			...base,
			objects,
			allRobotModels: [...models]
		};
	}
	getCommand() {
		const panes = this.panes.map((pane) => ({
			title: pane.titleInput.value,
			empty: (pane.controller.saveState().sources ?? []).length === 0,
			command: pane.controller.getCommand()
		}));
		const prefixes = this.getPrefixes();
		const runs = this.showCompare ? this.getRunViews(prefixes) : null;
		if (this.overlay && panes.length > 1) return {
			panes: [{
				title: "Overlay · " + panes.map((pane) => pane.title).join(" + "),
				empty: panes.every((pane) => pane.empty),
				command: this.overlayCommand(panes.map((pane) => pane.command))
			}],
			overlay: true,
			runs
		};
		return {
			panes,
			overlay: false,
			runs
		};
	}
};
//#endregion
//#region src/hub/controllers/PointsController_Config.ts
const PointsController_Config = {
	title: "Sources",
	autoAdvance: false,
	allowChildrenFromDrag: false,
	typeMemoryId: "points",
	types: [
		{
			key: "plus",
			display: "Plus",
			symbol: "add",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Translation2d",
				"Translation2d[]",
				"TargetCorner:16f6ac0dedc8eaccb951f4895d9e18b6[]"
			],
			showDocs: true,
			options: [{
				key: "size",
				display: "Size",
				showInTypeName: false,
				values: [
					{
						key: "medium",
						display: "Medium"
					},
					{
						key: "large",
						display: "Large"
					},
					{
						key: "small",
						display: "Small"
					}
				]
			}, {
				key: "groupSize",
				display: "Group Size",
				showInTypeName: false,
				values: indexArray(10).map((num) => {
					return {
						key: num.toString(),
						display: num.toString()
					};
				})
			}],
			previewType: null
		},
		{
			key: "cross",
			display: "Cross",
			symbol: "close",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Translation2d",
				"Translation2d[]",
				"TargetCorner:16f6ac0dedc8eaccb951f4895d9e18b6[]"
			],
			showDocs: true,
			options: [{
				key: "size",
				display: "Size",
				showInTypeName: false,
				values: [
					{
						key: "medium",
						display: "Medium"
					},
					{
						key: "large",
						display: "Large"
					},
					{
						key: "small",
						display: "Small"
					}
				]
			}, {
				key: "groupSize",
				display: "Group Size",
				showInTypeName: false,
				values: indexArray(10).map((num) => {
					return {
						key: num.toString(),
						display: num.toString()
					};
				})
			}],
			previewType: null
		},
		{
			key: "circle",
			display: "Circle",
			symbol: "circle",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: [
				"Translation2d",
				"Translation2d[]",
				"TargetCorner:16f6ac0dedc8eaccb951f4895d9e18b6[]"
			],
			showDocs: true,
			options: [{
				key: "size",
				display: "Size",
				showInTypeName: false,
				values: [
					{
						key: "medium",
						display: "Medium"
					},
					{
						key: "large",
						display: "Large"
					},
					{
						key: "small",
						display: "Small"
					}
				]
			}, {
				key: "groupSize",
				display: "Group Size",
				showInTypeName: false,
				values: indexArray(10).map((num) => {
					return {
						key: num.toString(),
						display: num.toString()
					};
				})
			}],
			previewType: null
		},
		{
			key: "plusSplit",
			display: "Plus/Split",
			symbol: "add",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["NumberArray"],
			parentKey: "split",
			showDocs: true,
			options: [
				{
					key: "component",
					display: "Component",
					showInTypeName: true,
					values: [{
						key: "x",
						display: "X"
					}, {
						key: "y",
						display: "Y"
					}]
				},
				{
					key: "size",
					display: "Size",
					showInTypeName: false,
					values: [
						{
							key: "medium",
							display: "Medium"
						},
						{
							key: "large",
							display: "Large"
						},
						{
							key: "small",
							display: "Small"
						}
					]
				},
				{
					key: "groupSize",
					display: "Group Size",
					showInTypeName: false,
					values: indexArray(10).map((num) => {
						return {
							key: num.toString(),
							display: num.toString()
						};
					})
				}
			],
			initialSelectionOption: "component",
			previewType: null
		},
		{
			key: "crossSplit",
			display: "Cross/Split",
			symbol: "close",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["NumberArray"],
			parentKey: "split",
			showDocs: true,
			options: [
				{
					key: "component",
					display: "Component",
					showInTypeName: true,
					values: [{
						key: "x",
						display: "X"
					}, {
						key: "y",
						display: "Y"
					}]
				},
				{
					key: "size",
					display: "Size",
					showInTypeName: false,
					values: [
						{
							key: "medium",
							display: "Medium"
						},
						{
							key: "large",
							display: "Large"
						},
						{
							key: "small",
							display: "Small"
						}
					]
				},
				{
					key: "groupSize",
					display: "Group Size",
					showInTypeName: false,
					values: indexArray(10).map((num) => {
						return {
							key: num.toString(),
							display: num.toString()
						};
					})
				}
			],
			initialSelectionOption: "component",
			previewType: null
		},
		{
			key: "circleSplit",
			display: "Circle/Split",
			symbol: "circle",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["NumberArray"],
			parentKey: "split",
			showDocs: true,
			options: [
				{
					key: "component",
					display: "Component",
					showInTypeName: true,
					values: [{
						key: "x",
						display: "X"
					}, {
						key: "y",
						display: "Y"
					}]
				},
				{
					key: "size",
					display: "Size",
					showInTypeName: false,
					values: [
						{
							key: "medium",
							display: "Medium"
						},
						{
							key: "large",
							display: "Large"
						},
						{
							key: "small",
							display: "Small"
						}
					]
				},
				{
					key: "groupSize",
					display: "Group Size",
					showInTypeName: false,
					values: indexArray(10).map((num) => {
						return {
							key: num.toString(),
							display: num.toString()
						};
					})
				}
			],
			initialSelectionOption: "component",
			previewType: null
		},
		{
			key: "component",
			display: "Component",
			symbol: "numbers",
			showInTypeName: false,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["NumberArray"],
			childOf: "split",
			showDocs: true,
			options: [{
				key: "component",
				display: "Component",
				showInTypeName: true,
				values: [{
					key: "x",
					display: "X"
				}, {
					key: "y",
					display: "Y"
				}]
			}],
			previewType: null
		}
	]
};
//#endregion
//#region src/hub/controllers/PointsController.ts
var PointsController = class {
	UUID = createUUID();
	WIDTH;
	HEIGHT;
	ORIENTATION;
	ORIGIN;
	sourceList;
	constructor(root) {
		this.sourceList = new SourceList(root.firstElementChild, PointsController_Config, []);
		let settings = root.getElementsByClassName("points-settings")[0];
		this.WIDTH = settings.getElementsByClassName("dimensions-width")[0];
		this.HEIGHT = settings.getElementsByClassName("dimensions-height")[0];
		this.ORIENTATION = settings.getElementsByClassName("orientation")[0];
		this.ORIGIN = settings.getElementsByClassName("origin")[0];
		[this.WIDTH, this.HEIGHT].forEach((input, index) => {
			input.addEventListener("change", () => {
				if (Number(input.value) % 1 !== 0) input.value = Math.round(Number(input.value)).toString();
				if (index === 2) {
					if (Number(input.value) < 0) input.value = "0";
				} else if (Number(input.value) <= 0) input.value = "1";
			});
		});
	}
	saveState() {
		return {
			sources: this.sourceList.getState(),
			width: Number(this.WIDTH.value),
			height: Number(this.HEIGHT.value),
			orientation: this.ORIENTATION.value,
			origin: this.ORIGIN.value
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		if ("sources" in state) this.sourceList.setState(state.sources);
		if ("width" in state && typeof state.width === "number") this.WIDTH.value = state.width.toString();
		if ("height" in state && typeof state.height === "number") this.HEIGHT.value = state.height.toString();
		if ("orientation" in state && typeof state.orientation === "string") this.ORIENTATION.value = state.orientation.toString();
		if ("origin" in state && typeof state.origin === "string") this.ORIGIN.value = state.origin.toString();
	}
	refresh() {
		this.sourceList.refresh();
	}
	newAssets() {}
	getActiveFields() {
		return this.sourceList.getActiveFields();
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		let time = window.selection.getRenderTime();
		if (time === null) time = window.log.getTimestampRange()[1];
		let sets = [];
		let sources = this.sourceList.getState(true);
		for (let i = 0; i < sources.length; i++) {
			let source = sources[i];
			if (PointsController_Config.types.find((typeConfig) => typeConfig.key === source.type)?.childOf !== void 0) continue;
			let children = [];
			while (sources.length > i + 1 && PointsController_Config.types.find((typeConfig) => typeConfig.key === sources[i + 1].type)?.childOf !== void 0) {
				i++;
				children.push(sources[i]);
			}
			let shape = "plus";
			if (source.type.startsWith("plus")) shape = "plus";
			if (source.type.startsWith("cross")) shape = "cross";
			if (source.type.startsWith("circle")) shape = "circle";
			let size = "medium";
			if ("size" in source.options) {
				let sizeRaw = source.options.size;
				size = sizeRaw === "small" || sizeRaw === "medium" || sizeRaw === "large" ? sizeRaw : "medium";
			}
			let groupSize = 0;
			if ("groupSize" in source.options) groupSize = Number(source.options.groupSize);
			switch (source.type) {
				case "plus":
				case "cross":
				case "circle":
					let poses = grabPosesAuto(window.log, source.logKey, source.logType, time, this.UUID);
					sets.push({
						points: poses.map((x) => translation3dTo2d(x.pose.translation)),
						shape,
						size,
						groupSize
					});
					break;
				case "plusSplit":
				case "crossSplit":
				case "circleSplit":
					let values = getOrDefault(window.log, source.logKey, LoggableType_default.NumberArray, time, [], this.UUID);
					let points;
					if (source.options.component === "x") points = values.map((x) => [x, 0]);
					else points = values.map((y) => [0, y]);
					sets.push({
						points,
						shape,
						size,
						groupSize
					});
					break;
			}
			children.forEach((child) => {
				let points = sets[sets.length - 1].points;
				getOrDefault(window.log, child.logKey, LoggableType_default.NumberArray, time, [], this.UUID).forEach((value, index) => {
					if (index < points.length) if (child.options.component === "x") points[index][0] = value;
					else points[index][1] = value;
				});
			});
		}
		let dimensions = [Number(this.WIDTH.value), Number(this.HEIGHT.value)];
		sets.forEach((set) => {
			set.points.forEach((point) => {
				let newPoint = point;
				switch (this.ORIENTATION.value) {
					case "xr,yd": break;
					case "xr,yu":
						newPoint = [newPoint[0], -newPoint[1]];
						break;
					case "xu,yl":
						newPoint = [-newPoint[1], -newPoint[0]];
						break;
				}
				switch (this.ORIGIN.value) {
					case "ul": break;
					case "ur":
						newPoint = [newPoint[0] + dimensions[0], newPoint[1]];
						break;
					case "ll":
						newPoint = [newPoint[0], newPoint[1] + dimensions[1]];
						break;
					case "lr":
						newPoint = [newPoint[0] + dimensions[0], newPoint[1] + dimensions[1]];
						break;
					case "c":
						newPoint = [newPoint[0] + dimensions[0] / 2, newPoint[1] + dimensions[1] / 2];
						break;
				}
				point[0] = newPoint[0];
				point[1] = newPoint[1];
			});
		});
		sets.reverse();
		return {
			dimensions,
			sets
		};
	}
};
//#endregion
//#region src/shared/physics/ShotCalibration.ts
function isUsableShot(s) {
	return s.exitSpeed > .5 && s.landingDistance > .1 && s.hoodAngleDeg > 0 && s.hoodAngleDeg < 90 && s.launchHeight >= 0;
}
function fitRestitution(dropHeight, bounceHeight) {
	if (!(dropHeight > 0) || !(bounceHeight >= 0) || bounceHeight > dropHeight) return null;
	return Math.sqrt(bounceHeight / dropHeight);
}
function simulateLandingDistance(piece, shot, spin) {
	const robot = {
		x: -FTC_FIELD.halfX + .05,
		y: 0,
		heading: 0,
		vx: 0,
		vy: 0,
		omega: 0
	};
	const shooter = {
		offset: [
			0,
			0,
			shot.launchHeight
		],
		hoodAngleDeg: shot.hoodAngleDeg,
		turretYawDeg: 0,
		exitSpeed: shot.exitSpeed,
		spinMode: spin.mode,
		spinRpm: spin.rpm,
		inheritRobotVelocity: false
	};
	const engine = new PhysicsEngine(piece, DEFAULT_ENVIRONMENT, {
		halfX: 50,
		halfY: 50,
		wallHeight: 0
	});
	const start = computeLaunchState({
		...robot,
		x: 0
	}, shooter);
	const result = engine.simulate(start, {
		duration: 6,
		timeStep: .001,
		sampleInterval: .05,
		stopAfterLanding: true
	});
	if (result.landing === null) return null;
	return result.landing.position[0] - start.position[0];
}
function fitDragCoefficient(piece, shots, spin, bounds = [0, 2.5]) {
	const usable = shots.filter(isUsableShot);
	if (usable.length === 0) return null;
	const cost = (cd) => {
		let sum = 0;
		for (const s of usable) {
			const d = simulateLandingDistance({
				...piece,
				dragCoefficient: cd
			}, s, spin);
			sum += d === null ? 100 : (d - s.landingDistance) ** 2;
		}
		return sum;
	};
	const phi = (Math.sqrt(5) - 1) / 2;
	let [a, b] = bounds;
	let c = b - phi * (b - a);
	let d = a + phi * (b - a);
	let fc = cost(c);
	let fd = cost(d);
	for (let i = 0; i < 40 && b - a > 1e-4; i++) if (fc < fd) {
		b = d;
		d = c;
		fd = fc;
		c = b - phi * (b - a);
		fc = cost(c);
	} else {
		a = c;
		c = d;
		fc = fd;
		d = a + phi * (b - a);
		fd = cost(d);
	}
	const cd = (a + b) / 2;
	const perShot = usable.map((s) => ({
		measured: s.landingDistance,
		simulated: simulateLandingDistance({
			...piece,
			dragCoefficient: cd
		}, s, spin) ?? NaN
	}));
	const rmsError = Math.sqrt(perShot.reduce((sum, p) => sum + (p.simulated - p.measured) ** 2, 0) / perShot.length);
	const span = bounds[1] - bounds[0];
	return {
		dragCoefficient: cd,
		rmsError,
		perShot,
		atBound: cd - bounds[0] < span * .01 || bounds[1] - cd < span * .01
	};
}
//#endregion
//#region src/hub/controllers/ShotLabController.ts
const SPIN_LABELS = {
	none: "None",
	backspin: "Backspin",
	topspin: "Topspin",
	"sidespin-left": "Sidespin (curve left)",
	"sidespin-right": "Sidespin (curve right)"
};
const SECTIONS = [
	{
		title: "Game",
		fields: [
			{
				kind: "select",
				path: "game.preset",
				label: "Season",
				options: [...GAME_PRESETS.map((p) => ({
					value: p.id,
					label: p.name + " " + p.season
				})), {
					value: "custom",
					label: "Custom target"
				}],
				hint: BIOBUZZ.source
			},
			{
				kind: "select",
				path: "game.alliance",
				label: "Alliance",
				options: [{
					value: "red",
					label: "Red"
				}, {
					value: "blue",
					label: "Blue"
				}]
			},
			{
				kind: "select",
				path: "game.upCell",
				label: "HIVE CELL facing up",
				options: [{
					value: "rear",
					label: "Rear (away from audience)"
				}, {
					value: "audience",
					label: "Audience side"
				}],
				hint: "Each HIVE is bi-stable: launch into whichever CELL currently faces up"
			},
			{
				kind: "select",
				path: "game.piece",
				label: "Game piece",
				options: BIOBUZZ.pieces.map((p) => ({
					value: p.id,
					label: p.name
				}))
			}
		]
	},
	{
		title: "Shooter",
		fields: [
			{
				kind: "number",
				path: "shooter.exitSpeed",
				label: "Exit speed",
				unit: "m/s",
				step: .05,
				min: 0
			},
			{
				kind: "number",
				path: "shooter.hoodAngleDeg",
				label: "Hood angle",
				unit: "°",
				step: .5,
				min: 0,
				max: 90
			},
			{
				kind: "number",
				path: "shooter.turretYawDeg",
				label: "Turret yaw",
				unit: "°",
				step: .5
			},
			{
				kind: "select",
				path: "shooter.spinMode",
				label: "Spin",
				options: SPIN_MODES.map((mode) => ({
					value: mode,
					label: SPIN_LABELS[mode]
				}))
			},
			{
				kind: "number",
				path: "shooter.spinRpm",
				label: "Spin rate",
				unit: "RPM",
				step: 50,
				min: 0
			},
			{
				kind: "number",
				path: "shooter.launchHeight",
				label: "Launch height",
				unit: "m",
				step: .01,
				min: 0
			},
			{
				kind: "number",
				path: "shooter.offsetX",
				label: "Exit ahead of center",
				unit: "m",
				step: .01
			},
			{
				kind: "checkbox",
				path: "shooter.inheritRobotVelocity",
				label: "Add robot velocity to shot"
			}
		]
	},
	{
		title: "Robot",
		fields: [
			{
				kind: "number",
				path: "robot.x",
				label: "X",
				unit: "m",
				step: .05,
				min: -1.83,
				max: 1.83
			},
			{
				kind: "number",
				path: "robot.y",
				label: "Y",
				unit: "m",
				step: .05,
				min: -1.83,
				max: 1.83
			},
			{
				kind: "number",
				path: "robot.headingDeg",
				label: "Heading",
				unit: "°",
				step: 1
			},
			{
				kind: "number",
				path: "robot.vx",
				label: "Velocity X",
				unit: "m/s",
				step: .1
			},
			{
				kind: "number",
				path: "robot.vy",
				label: "Velocity Y",
				unit: "m/s",
				step: .1
			},
			{
				kind: "number",
				path: "robot.omegaDegPerSec",
				label: "Turn rate",
				unit: "°/s",
				step: 5
			},
			{
				kind: "checkbox",
				path: "autoAim",
				label: "Solve also aims the robot (leads when moving)"
			}
		]
	},
	{
		title: "Target",
		collapsed: true,
		fields: [
			{
				kind: "number",
				path: "target.x",
				label: "Center X",
				unit: "m",
				step: .05
			},
			{
				kind: "number",
				path: "target.y",
				label: "Center Y",
				unit: "m",
				step: .05
			},
			{
				kind: "number",
				path: "target.z",
				label: "Center height",
				unit: "m",
				step: .01,
				min: 0
			},
			{
				kind: "number",
				path: "target.sizeX",
				label: "Opening X",
				unit: "m",
				step: .01,
				min: .01
			},
			{
				kind: "number",
				path: "target.sizeY",
				label: "Opening Y",
				unit: "m",
				step: .01,
				min: .01
			},
			{
				kind: "number",
				path: "target.depth",
				label: "Depth",
				unit: "m",
				step: .01,
				min: .01
			},
			{
				kind: "checkbox",
				path: "target.requireDescending",
				label: "Must enter falling"
			}
		]
	},
	{
		title: "Game piece",
		collapsed: true,
		fields: [
			{
				kind: "number",
				path: "piece.massKg",
				label: "Mass",
				unit: "kg",
				step: .001,
				min: .001
			},
			{
				kind: "number",
				path: "piece.diameterM",
				label: "Diameter",
				unit: "m",
				step: .001,
				min: .01
			},
			{
				kind: "number",
				path: "piece.dragCoefficient",
				label: "Drag coeff.",
				unit: "Cd",
				step: .01,
				min: 0
			},
			{
				kind: "number",
				path: "piece.magnusScale",
				label: "Magnus scale",
				unit: "×",
				step: .05,
				min: 0
			},
			{
				kind: "number",
				path: "piece.restitution",
				label: "Bounciness",
				unit: "e",
				step: .05,
				min: 0,
				max: 1
			}
		]
	},
	{
		title: "Error sources",
		fields: [{
			kind: "select",
			path: "error.preset",
			label: "Values",
			options: [{
				value: "typical",
				label: "Typical estimates"
			}, {
				value: "zero",
				label: "None (perfect robot)"
			}]
		}, ...ERROR_SOURCES.map((source) => ({
			kind: "checkbox",
			path: "error.enabled." + source.key,
			label: source.label,
			hint: source.description
		}))]
	},
	{
		title: "Calibrate game piece",
		collapsed: true,
		fields: [
			{
				kind: "number",
				path: "measurements.dropHeight",
				label: "Drop test: drop height",
				unit: "m",
				step: .05,
				min: .1,
				hint: "Drop the piece (no spin) onto a field tile from this height (bottom of the ball)"
			},
			{
				kind: "number",
				path: "measurements.bounceHeight",
				label: "Drop test: bounce height",
				unit: "m",
				step: .01,
				min: 0,
				hint: "Peak height of the first bounce (bottom of the ball); film it against a tape measure"
			},
			...[
				0,
				1,
				2
			].flatMap((i) => [
				{
					kind: "number",
					path: "measurements.shots." + i + ".exitSpeed",
					label: "Shot " + (i + 1) + ": exit speed",
					unit: "m/s",
					step: .05,
					min: 0,
					hint: "From video: distance travelled in the first few frames / time (0 = unused row)"
				},
				{
					kind: "number",
					path: "measurements.shots." + i + ".hoodAngleDeg",
					label: "Shot " + (i + 1) + ": hood",
					unit: "°",
					step: .5,
					min: 1,
					max: 89
				},
				{
					kind: "number",
					path: "measurements.shots." + i + ".launchHeight",
					label: "Shot " + (i + 1) + ": exit height",
					unit: "m",
					step: .01,
					min: 0
				},
				{
					kind: "number",
					path: "measurements.shots." + i + ".landingDistance",
					label: "Shot " + (i + 1) + ": landed at",
					unit: "m",
					step: .01,
					min: 0,
					hint: "Floor distance from where the piece left the robot to its first touch of the floor"
				}
			])
		]
	},
	{
		title: "Monte Carlo",
		collapsed: true,
		fields: [
			{
				kind: "number",
				path: "monteCarlo.samples",
				label: "Shots",
				unit: "",
				step: 50,
				min: 10,
				max: 5e3
			},
			{
				kind: "number",
				path: "monteCarlo.burstSize",
				label: "Rapid-fire burst",
				unit: "shots",
				step: 1,
				min: 1
			},
			{
				kind: "number",
				path: "monteCarlo.seed",
				label: "Random seed",
				unit: "",
				step: 1
			}
		]
	}
];
var ShotLabController = class {
	UUID = createUUID();
	config = defaultShotLabConfig();
	form;
	command = {
		version: 0,
		status: {
			text: "BIOBUZZ preset loaded (red HIVE, audience CELL up, POLLEN) with the robot in front of the CELL mouth, and solved. Press Run to see how errors spread the shots.",
			kind: "info"
		},
		result: null
	};
	busy = false;
	constructor(root) {
		const container = root.getElementsByClassName("shotlab-form")[0];
		this.form = new SimForm(container, SECTIONS, () => this.config, (spec) => this.onFieldChange(spec.path));
		this.form.addAction("Solve", "Find the exit speed (and aim) that puts an error-free shot in the target center", false, () => this.solve());
		this.form.addAction("Run", "Simulate the shot with error and write the results to the log", true, () => this.run(false));
		this.form.addAction("Run + error budget", "Also test each error source by itself (slower)", false, () => this.run(true));
		this.form.addAction("Reset", "Restore default settings", false, () => {
			this.config = defaultShotLabConfig();
			this.syncInputs();
		});
		this.form.addSectionAction("Calibrate game piece", "Fit bounciness", "Bounciness = square root of (bounce height / drop height)", () => this.fitBounce());
		this.form.addSectionAction("Calibrate game piece", "Fit drag", "Find the drag coefficient that makes the simulated landing spots match your shots (uses the Shooter spin settings)", () => this.fitDrag());
		this.form.addSectionAction("Calibrate game piece", "Clear calibration", "Go back to the preset's estimated values for this game piece", () => {
			delete this.config.calibration[this.config.game.piece];
			applyGamePreset(this.config);
			this.syncInputs();
			this.setStatus("Calibration cleared: " + this.pieceName() + " uses the preset's estimates again.", "info");
		});
		this.syncInputs();
		window.setTimeout(() => this.run(false), 400);
	}
	pieceName() {
		return (getGamePreset(this.config.game.preset)?.pieces.find((p) => p.id === this.config.game.piece))?.name.split(" (")[0] ?? "the game piece";
	}
	calibrate(values) {
		Object.assign(this.config.piece, values);
		if (this.config.game.preset !== "custom") {
			const id = this.config.game.piece;
			this.config.calibration[id] = {
				...this.config.calibration[id],
				...values
			};
		}
		this.syncInputs();
	}
	fitBounce() {
		const m = this.config.measurements;
		const e = fitRestitution(m.dropHeight, m.bounceHeight);
		if (e === null) {
			this.setStatus("Enter a drop height and a bounce height (the bounce must be lower than the drop).", "warn");
			return;
		}
		this.calibrate({ restitution: Math.round(e * 1e3) / 1e3 });
		this.setStatus("Bounciness fit: e = " + e.toFixed(3) + " for " + this.pieceName() + ". Saved as calibrated.", "ok");
	}
	fitDrag() {
		const fit = fitDragCoefficient(buildGamePiece(this.config), this.config.measurements.shots, {
			mode: this.config.shooter.spinMode,
			rpm: this.config.shooter.spinRpm
		});
		if (fit === null) {
			this.setStatus("Enter at least one shot with an exit speed and where it landed.", "warn");
			return;
		}
		this.calibrate({ dragCoefficient: Math.round(fit.dragCoefficient * 1e3) / 1e3 });
		const shots = fit.perShot.map((p, i) => "shot " + (i + 1) + ": " + p.simulated.toFixed(2) + " m vs " + p.measured.toFixed(2) + " m").join(", ");
		this.setStatus("Drag fit: Cd = " + fit.dragCoefficient.toFixed(3) + " for " + this.pieceName() + " (RMS error " + (fit.rmsError * 100).toFixed(1) + " cm; " + shots + ")." + (fit.atBound ? " The fit hit its limit: check the exit speeds, or the spin settings in Shooter." : " Saved as calibrated; press Solve to re-aim."), fit.atBound || fit.rmsError > .15 ? "warn" : "ok");
	}
	onFieldChange(path) {
		if (path.startsWith("game.")) {
			if (path === "game.alliance") {
				const r = this.config.robot;
				const ownSide = this.config.game.alliance === "red" ? -1 : 1;
				if (Math.sign(r.x) !== ownSide) {
					r.x = -r.x;
					r.y = -r.y;
					r.headingDeg = r.headingDeg + 180;
					r.vx = -r.vx;
					r.vy = -r.vy;
					this.config.game.upCell = mirrorCell(this.config.game.upCell);
				}
			}
			applyGamePreset(this.config);
			placeRobotForCell(this.config);
			this.syncInputs();
			this.solve(true);
			return;
		}
		if (path.startsWith("piece.") && this.config.game.preset !== "custom") {
			const key = path.slice(6);
			this.calibrate({ [key]: this.config.piece[key] });
			this.setStatus("Saved " + key + " as a measured value for " + this.pieceName() + ".", "ok");
		}
		if (path.startsWith("target.") && this.config.game.preset !== "custom") {
			this.config.game.preset = "custom";
			this.form.sync();
			this.setStatus("Switched to a custom target (preset target values were edited).", "info");
		}
		publishShotLabConfig(this.config);
	}
	syncInputs() {
		this.form.sync();
		publishShotLabConfig(this.config);
	}
	setStatus(text, kind) {
		this.command = {
			...this.command,
			status: {
				text,
				kind
			}
		};
	}
	setBusy(busy) {
		this.busy = busy;
		this.form.setDisabled(busy);
	}
	targetName() {
		const preset = getGamePreset(this.config.game.preset);
		if (preset === null) return "the target";
		const cell = preset.cells.find((c) => c.alliance === this.config.game.alliance && c.hiveCell === this.config.game.upCell);
		const piece = preset.pieces.find((p) => p.id === this.config.game.piece);
		return (cell?.name ?? "the target") + " with " + (piece?.name.split(" (")[0] ?? "the piece");
	}
	solve(fromPresetChange = false) {
		if (this.busy) return;
		const solution = solveShot(this.config);
		if (!solution.converged) {
			const t = this.config.target;
			const distance = Math.hypot(t.x - this.config.robot.x, t.y - this.config.robot.y);
			const minimum = minimumShotDistance(this.config);
			this.setStatus(distance < minimum ? "Too close to come down into " + this.targetName() + ": at a " + this.config.shooter.hoodAngleDeg.toFixed(0) + "° hood the robot must be at least " + minimum.toFixed(2) + " m away (it's " + distance.toFixed(2) + " m). Back up or raise the hood angle." : "Couldn't find an exit speed that reaches " + this.targetName() + " at a " + this.config.shooter.hoodAngleDeg.toFixed(0) + "° hood angle. Try a different hood angle or position.", "warn");
			publishShotLabConfig(this.config);
			return;
		}
		this.config.shooter.exitSpeed = Math.round(solution.exitSpeed * 1e3) / 1e3;
		if (this.config.autoAim) this.config.robot.headingDeg = Math.round(solution.headingDeg * 100) / 100;
		this.syncInputs();
		this.setStatus("Solved: exit speed " + this.config.shooter.exitSpeed.toFixed(2) + " m/s" + (this.config.autoAim ? ", heading " + this.config.robot.headingDeg.toFixed(1) + "°" : "") + (fromPresetChange ? " for " + this.targetName() : "") + ". Press Run to add error.", "ok");
	}
	run(includeBudget) {
		if (this.busy) return;
		this.setBusy(true);
		const label = includeBudget ? "Monte Carlo + error budget" : "Monte Carlo";
		this.setStatus("Running " + label + "…", "busy");
		const startMs = Date.now();
		WorkerManager.request("../bundles/shotLabWorker.js", {
			config: JSON.parse(JSON.stringify(this.config)),
			includeBudget
		}, (progress) => {
			if (progress > 0) this.setStatus("Running error budget (each source alone)…", "busy");
		}).then((run) => {
			const range = window.log.getTimestampRange();
			const ownDataOnly = window.log.getFieldKeys().every((key) => key.startsWith(SHOT_LAB_LOG_PREFIX));
			writeShotLabToLog(window.log, run, ownDataOnly ? 0 : range[0]);
			window.sidebar.refresh();
			window.tabs.refresh();
			this.command = {
				version: this.command.version + 1,
				status: {
					text: "Done in " + ((Date.now() - startMs) / 1e3).toFixed(2) + " s. Data is in the sidebar under " + SHOT_LAB_LOG_PREFIX + " (drag Nominal/Ball to a 3D Field as a game piece).",
					kind: "ok"
				},
				result: buildResult(run)
			};
		}).catch((error) => {
			console.error(error);
			this.setStatus("Simulation failed. Check the inputs (e.g. a shot that never leaves the robot).", "warn");
		}).finally(() => this.setBusy(false));
	}
	saveState() {
		return this.config;
	}
	restoreState(state) {
		this.config = mergeShotLabConfig(state);
		this.syncInputs();
	}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		return [];
	}
	showTimeline() {
		return false;
	}
	getCommand() {
		return this.command;
	}
};
function buildResult(run) {
	const { scenario, nominal, monteCarlo: mc } = run;
	const tz = scenario.target;
	const cx = (tz.min[0] + tz.max[0]) / 2;
	const cy = (tz.min[1] + tz.max[1]) / 2;
	const rx = scenario.robot.x;
	const ry = scenario.robot.y;
	const dl = Math.hypot(cx - rx, cy - ry) || 1;
	const ux = (cx - rx) / dl;
	const uy = (cy - ry) / dl;
	const along = (p) => [(p[0] - rx) * ux + (p[1] - ry) * uy, p[2]];
	const halfAlong = (Math.abs(ux) * (tz.max[0] - tz.min[0]) + Math.abs(uy) * (tz.max[1] - tz.min[1])) / 2;
	const thin = (items, n) => items.length <= n ? items : items.filter((_, i) => i % Math.ceil(items.length / n) === 0);
	const d = mc.dispersion;
	const ci = mc.hitRateInterval;
	const pct = (x) => (x * 100).toFixed(1) + "%";
	const cm = (x) => isFinite(x) ? (x * 100).toFixed(1) + " cm" : "—";
	return {
		cards: [
			{
				label: "Hit rate",
				value: pct(mc.hitRate),
				detail: "95% CI " + pct(ci[0]) + "–" + pct(ci[1]) + " (" + mc.hits + "/" + mc.samples + ")",
				kind: mc.hitRate >= .9 ? "good" : mc.hitRate < .6 ? "bad" : "neutral"
			},
			{
				label: "Error-free shot",
				value: nominal.target?.hit ? "Hit" : "Miss",
				detail: isNaN(run.nominalMiss.range) ? "never crosses the target plane" : (run.nominalMiss.range >= 0 ? "long " : "short ") + cm(Math.abs(run.nominalMiss.range)) + ", " + (run.nominalMiss.lateral >= 0 ? "left " : "right ") + cm(Math.abs(run.nominalMiss.lateral)),
				kind: nominal.target?.hit ? "good" : "bad"
			},
			{
				label: "Spread (1 sd)",
				value: cm(d.stdDevRange) + " / " + cm(d.stdDevLateral),
				detail: "range / side-to-side at the target plane"
			},
			{
				label: "Average miss offset",
				value: cm(Math.hypot(d.bias[0], d.bias[1])),
				detail: "mean impact vs. target center"
			},
			{
				label: "Entry angle",
				value: mc.entryAngleDeg ? mc.entryAngleDeg.mean.toFixed(1) + "°" : "—",
				detail: mc.entrySpeed ? "entry speed " + mc.entrySpeed.mean.toFixed(2) + " m/s" : "no hits"
			},
			{
				label: "Apex",
				value: nominal.apex.position[2].toFixed(2) + " m",
				detail: "flight to target " + (nominal.target?.time ?? NaN).toFixed(2) + " s"
			}
		],
		side: {
			nominal: thin(nominal.samples, 300).map((s) => along(s.position)),
			samples: mc.shots.filter((s) => s.trajectory !== null).map((s) => ({
				points: thin(s.trajectory.samples, 60).map((x) => along(x.position)),
				hit: s.hit
			})),
			target: {
				near: dl - halfAlong,
				far: dl + halfAlong,
				bottom: tz.min[2],
				top: tz.max[2]
			},
			launch: along(nominal.samples[0].position)
		},
		top: {
			points: mc.shots.filter((s) => s.crossing !== null).map((s) => ({
				x: s.crossing[0] - cx,
				y: s.crossing[1] - cy,
				hit: s.hit
			})),
			halfX: (tz.max[0] - tz.min[0]) / 2,
			halfY: (tz.max[1] - tz.min[1]) / 2,
			direction: [ux, uy],
			mean: isFinite(d.bias[0]) ? [d.bias[0], d.bias[1]] : null
		},
		budget: run.budget === null ? null : run.budget.map((e) => ({
			label: e.label,
			hitRate: e.hitRate,
			cost: e.hitRateCost,
			share: e.varianceShare,
			rangeStd: e.dispersion.stdDevRange,
			lateralStd: e.dispersion.stdDevLateral,
			summary: e.key === "none" || e.key === "all"
		}))
	};
}
//#endregion
//#region node_modules/simple-statistics/dist/simple-statistics.mjs
function sum(x) {
	if (x.length === 0) return 0;
	var sum = x[0];
	var correction = 0;
	var transition;
	if (typeof sum !== "number") return NaN;
	for (var i = 1; i < x.length; i++) {
		if (typeof x[i] !== "number") return NaN;
		transition = sum + x[i];
		if (Math.abs(sum) >= Math.abs(x[i])) correction += sum - transition + x[i];
		else correction += x[i] - transition + sum;
		sum = transition;
	}
	return sum + correction;
}
function mean(x) {
	if (x.length === 0) throw new Error("mean requires at least one data point");
	return sum(x) / x.length;
}
function sumNthPowerDeviations(x, n) {
	var meanValue = mean(x);
	var sum = 0;
	var tempValue;
	var i;
	if (n === 2) for (i = 0; i < x.length; i++) {
		tempValue = x[i] - meanValue;
		sum += tempValue * tempValue;
	}
	else for (i = 0; i < x.length; i++) sum += Math.pow(x[i] - meanValue, n);
	return sum;
}
function modeSorted(sorted) {
	if (sorted.length === 0) throw new Error("mode requires at least one data point");
	if (sorted.length === 1) return sorted[0];
	var last = sorted[0];
	var value = NaN;
	var maxSeen = 0;
	var seenThis = 1;
	for (var i = 1; i < sorted.length + 1; i++) if (sorted[i] !== last) {
		if (seenThis > maxSeen) {
			maxSeen = seenThis;
			value = last;
		}
		seenThis = 1;
		last = sorted[i];
	} else seenThis++;
	return value;
}
function minSorted(x) {
	return x[0];
}
function maxSorted(x) {
	return x[x.length - 1];
}
function quantileSorted(x, p) {
	var idx = x.length * p;
	if (x.length === 0) throw new Error("quantile requires at least one data point.");
	else if (p < 0 || p > 1) throw new Error("quantiles must be between 0 and 1");
	else if (p === 1) return x[x.length - 1];
	else if (p === 0) return x[0];
	else if (idx % 1 !== 0) return x[Math.ceil(idx) - 1];
	else if (x.length % 2 === 0) return (x[idx - 1] + x[idx]) / 2;
	else return x[idx];
}
function quickselect(arr, k, left, right) {
	left = left || 0;
	right = right || arr.length - 1;
	while (right > left) {
		if (right - left > 600) {
			var n = right - left + 1;
			var m = k - left + 1;
			var z = Math.log(n);
			var s = .5 * Math.exp(2 * z / 3);
			var sd = .5 * Math.sqrt(z * s * (n - s) / n);
			if (m - n / 2 < 0) sd *= -1;
			quickselect(arr, k, Math.max(left, Math.floor(k - m * s / n + sd)), Math.min(right, Math.floor(k + (n - m) * s / n + sd)));
		}
		var t = arr[k];
		var i = left;
		var j = right;
		swap(arr, left, k);
		if (arr[right] > t) swap(arr, left, right);
		while (i < j) {
			swap(arr, i, j);
			i++;
			j--;
			while (arr[i] < t) i++;
			while (arr[j] > t) j--;
		}
		if (arr[left] === t) swap(arr, left, j);
		else {
			j++;
			swap(arr, j, right);
		}
		if (j <= k) left = j + 1;
		if (k <= j) right = j - 1;
	}
}
function swap(arr, i, j) {
	var tmp = arr[i];
	arr[i] = arr[j];
	arr[j] = tmp;
}
function quantile(x, p) {
	var copy = x.slice();
	if (Array.isArray(p)) {
		multiQuantileSelect(copy, p);
		var results = [];
		for (var i = 0; i < p.length; i++) results[i] = quantileSorted(copy, p[i]);
		return results;
	} else {
		quantileSelect(copy, quantileIndex(copy.length, p), 0, copy.length - 1);
		return quantileSorted(copy, p);
	}
}
function quantileSelect(arr, k, left, right) {
	if (k % 1 === 0) quickselect(arr, k, left, right);
	else {
		k = Math.floor(k);
		quickselect(arr, k, left, right);
		quickselect(arr, k + 1, k + 1, right);
	}
}
function multiQuantileSelect(arr, p) {
	var indices = [0];
	for (var i = 0; i < p.length; i++) indices.push(quantileIndex(arr.length, p[i]));
	indices.push(arr.length - 1);
	indices.sort(compare);
	var stack = [0, indices.length - 1];
	while (stack.length) {
		var r = Math.ceil(stack.pop());
		var l = Math.floor(stack.pop());
		if (r - l <= 1) continue;
		var m = Math.floor((l + r) / 2);
		quantileSelect(arr, indices[m], Math.floor(indices[l]), Math.ceil(indices[r]));
		stack.push(l, m, m, r);
	}
}
function compare(a, b) {
	return a - b;
}
function quantileIndex(len, p) {
	var idx = len * p;
	if (p === 1) return len - 1;
	else if (p === 0) return 0;
	else if (idx % 1 !== 0) return Math.ceil(idx) - 1;
	else if (len % 2 === 0) return idx - .5;
	else return idx;
}
function interquartileRange(x) {
	var q1 = quantile(x, .75);
	var q2 = quantile(x, .25);
	if (typeof q1 === "number" && typeof q2 === "number") return q1 - q2;
}
function median(x) {
	return +quantile(x, .5);
}
function medianAbsoluteDeviation(x) {
	var medianValue = median(x);
	var medianAbsoluteDeviations = [];
	for (var i = 0; i < x.length; i++) medianAbsoluteDeviations.push(Math.abs(x[i] - medianValue));
	return median(medianAbsoluteDeviations);
}
function sampleVariance(x) {
	if (x.length < 2) throw new Error("sampleVariance requires at least two data points");
	return sumNthPowerDeviations(x, 2) / (x.length - 1);
}
function sampleStandardDeviation(x) {
	var sampleVarianceX = sampleVariance(x);
	return Math.sqrt(sampleVarianceX);
}
function sampleSkewness(x) {
	if (x.length < 3) throw new Error("sampleSkewness requires at least three data points");
	var meanValue = mean(x);
	var tempValue;
	var sumSquaredDeviations = 0;
	var sumCubedDeviations = 0;
	for (var i = 0; i < x.length; i++) {
		tempValue = x[i] - meanValue;
		sumSquaredDeviations += tempValue * tempValue;
		sumCubedDeviations += tempValue * tempValue * tempValue;
	}
	var besselsCorrection = x.length - 1;
	var theSampleStandardDeviation = Math.sqrt(sumSquaredDeviations / besselsCorrection);
	var n = x.length;
	var cubedS = Math.pow(theSampleStandardDeviation, 3);
	return n * sumCubedDeviations / ((n - 1) * (n - 2) * cubedS);
}
function harmonicMean(x) {
	if (x.length === 0) throw new Error("harmonicMean requires at least one data point");
	var reciprocalSum = 0;
	for (var i = 0; i < x.length; i++) {
		if (x[i] <= 0) throw new Error("harmonicMean requires only positive numbers as input");
		reciprocalSum += 1 / x[i];
	}
	return x.length / reciprocalSum;
}
function medianSorted(sorted) {
	return quantileSorted(sorted, .5);
}
function rootMeanSquare(x) {
	if (x.length === 0) throw new Error("rootMeanSquare requires at least one data point");
	var sumOfSquares = 0;
	for (var i = 0; i < x.length; i++) sumOfSquares += Math.pow(x[i], 2);
	return Math.sqrt(sumOfSquares / x.length);
}
var BayesianClassifier = function BayesianClassifier() {
	this.totalCount = 0;
	this.data = {};
};
BayesianClassifier.prototype.train = function train(item, category) {
	if (!this.data[category]) this.data[category] = {};
	for (var k in item) {
		var v = item[k];
		if (this.data[category][k] === void 0) this.data[category][k] = {};
		if (this.data[category][k][v] === void 0) this.data[category][k][v] = 0;
		this.data[category][k][v]++;
	}
	this.totalCount++;
};
BayesianClassifier.prototype.score = function score(item) {
	var odds = {};
	var category;
	for (var k in item) {
		var v = item[k];
		for (category in this.data) {
			odds[category] = {};
			if (this.data[category][k]) odds[category][k + "_" + v] = (this.data[category][k][v] || 0) / this.totalCount;
			else odds[category][k + "_" + v] = 0;
		}
	}
	var oddsSums = {};
	for (category in odds) {
		oddsSums[category] = 0;
		for (var combination in odds[category]) oddsSums[category] += odds[category][combination];
	}
	return oddsSums;
};
var PerceptronModel = function PerceptronModel() {
	this.weights = [];
	this.bias = 0;
};
PerceptronModel.prototype.predict = function predict(features) {
	if (features.length !== this.weights.length) return null;
	var score = 0;
	for (var i = 0; i < this.weights.length; i++) score += this.weights[i] * features[i];
	score += this.bias;
	if (score > 0) return 1;
	else return 0;
};
PerceptronModel.prototype.train = function train(features, label) {
	if (label !== 0 && label !== 1) return null;
	if (features.length !== this.weights.length) {
		this.weights = features;
		this.bias = 1;
	}
	var prediction = this.predict(features);
	if (typeof prediction === "number" && prediction !== label) {
		var gradient = label - prediction;
		for (var i = 0; i < this.weights.length; i++) this.weights[i] += gradient * features[i];
		this.bias += gradient;
	}
	return this;
};
Math.log(Math.sqrt(2 * Math.PI));
Math.sqrt(2 * Math.PI);
var SQRT_2PI = Math.sqrt(2 * Math.PI);
function cumulativeDistribution(z) {
	var sum = z;
	var tmp = z;
	for (var i = 1; i < 15; i++) {
		tmp *= z * z / (2 * i + 1);
		sum += tmp;
	}
	return Math.round((.5 + sum / SQRT_2PI * Math.exp(-z * z / 2)) * 1e4) / 1e4;
}
var standardNormalTable = [];
for (var z = 0; z <= 3.09; z += .01) standardNormalTable.push(cumulativeDistribution(z));
//#endregion
//#region src/hub/controllers/StatisticsController_Config.ts
const StatisticsController_Config = {
	title: "Measurements",
	autoAdvance: "color",
	allowChildrenFromDrag: true,
	typeMemoryId: "statistics",
	types: [
		{
			key: "independent",
			display: "Independent",
			symbol: "menu",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["Number"],
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}],
			previewType: null
		},
		{
			key: "reference",
			display: "Reference",
			symbol: "anchor",
			showInTypeName: true,
			color: "#000000",
			darkColor: "#ffffff",
			sourceTypes: ["Number"],
			parentKey: "reference",
			showDocs: true,
			options: [],
			previewType: null
		},
		{
			key: "relativeError",
			display: "Relative Error",
			symbol: "verticalaligncenter",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["Number"],
			childOf: "reference",
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}],
			previewType: null
		},
		{
			key: "absoluteError",
			display: "Absolute Error",
			symbol: "verticalalignbottom",
			showInTypeName: true,
			color: "color",
			sourceTypes: ["Number"],
			childOf: "reference",
			showDocs: true,
			options: [{
				key: "color",
				display: "Color",
				showInTypeName: false,
				values: GraphColors
			}],
			previewType: null
		}
	]
};
//#endregion
//#region src/hub/controllers/StatisticsController.ts
var StatisticsController = class {
	UUID = createUUID();
	UPDATE_PERIOD_MS = 100;
	DEFAULT_DT = .02;
	MAX_BINS = 1e3;
	TIME_RANGE;
	RANGE_MIN;
	RANGE_MAX;
	STEP_SIZE;
	sourceList;
	command = {
		changeCounter: 0,
		bins: [],
		stepSize: 1,
		fields: []
	};
	shouldUpdate = true;
	lastSourceStr = "";
	lastTimelineRange = [0, 0];
	lastUpdateTime = 0;
	constructor(root) {
		this.sourceList = new SourceList(root.firstElementChild, StatisticsController_Config, []);
		this.TIME_RANGE = root.getElementsByClassName("time-range")[0];
		this.RANGE_MIN = root.getElementsByClassName("range-min")[0];
		this.RANGE_MAX = root.getElementsByClassName("range-max")[0];
		this.STEP_SIZE = root.getElementsByClassName("step-size")[0];
		[
			this.TIME_RANGE,
			this.RANGE_MIN,
			this.RANGE_MAX,
			this.STEP_SIZE
		].forEach((input) => input.addEventListener("change", () => this.shouldUpdate = true));
		[
			this.RANGE_MIN,
			this.RANGE_MAX,
			this.STEP_SIZE
		].forEach((input) => input.addEventListener("change", () => this.updateHistogramInputs()));
		this.RANGE_MIN.value = "0";
		this.RANGE_MAX.value = "10";
		this.STEP_SIZE.value = "1";
		this.updateHistogramInputs();
	}
	updateHistogramInputs() {
		if (Number(this.STEP_SIZE.value) <= 0) this.STEP_SIZE.value = cleanFloat(Number(this.STEP_SIZE.step) * .9).toString();
		let range = Math.abs(Number(this.RANGE_MAX.value) - Number(this.RANGE_MIN.value));
		if (range / Number(this.STEP_SIZE.value) > this.MAX_BINS) this.STEP_SIZE.value = cleanFloat(range / this.MAX_BINS).toString();
		let step = Math.pow(10, Math.floor(Math.log10(Number(this.STEP_SIZE.value))));
		this.STEP_SIZE.step = step.toString();
		let minMaxStep = Math.pow(10, Math.ceil(Math.log10(Number(this.STEP_SIZE.value))));
		this.RANGE_MIN.step = minMaxStep.toString();
		this.RANGE_MAX.step = minMaxStep.toString();
	}
	saveState() {
		return {
			sources: this.sourceList.getState(),
			timeRange: this.TIME_RANGE.value,
			rangeMin: Number(this.RANGE_MIN.value),
			rangeMax: Number(this.RANGE_MAX.value),
			stepSize: Number(this.STEP_SIZE.value)
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		if ("sources" in state) this.sourceList.setState(state.sources);
		if ("timeRange" in state && typeof state.timeRange === "string") this.TIME_RANGE.value = state.timeRange;
		if ("rangeMin" in state && typeof state.rangeMin === "number") this.RANGE_MIN.value = state.rangeMin.toString();
		if ("rangeMax" in state && typeof state.rangeMax === "number") this.RANGE_MAX.value = state.rangeMax.toString();
		if ("stepSize" in state && typeof state.stepSize === "number") this.STEP_SIZE.value = state.stepSize.toString();
		this.updateHistogramInputs();
	}
	refresh() {
		this.sourceList.refresh();
		this.shouldUpdate = true;
	}
	newAssets() {}
	getActiveFields() {
		return this.sourceList.getActiveFields();
	}
	showTimeline() {
		return this.TIME_RANGE.value === "visible";
	}
	getCommand() {
		let isLive = window.selection.getCurrentLiveTime() !== null;
		Array.from(this.TIME_RANGE.children).forEach((option) => {
			if (option.classList.contains("live-only")) option.disabled = !isLive;
		});
		let sourcesStr = JSON.stringify(this.sourceList.getState());
		let currentTime = (/* @__PURE__ */ new Date()).getTime();
		let isLiveMode = window.selection.getCurrentLiveTime() !== null && this.TIME_RANGE.value.startsWith("live");
		let visibleChanged = this.TIME_RANGE.value === "visible" && !arraysEqual(window.selection.getTimelineRange(), this.lastTimelineRange);
		if ((this.shouldUpdate || sourcesStr !== this.lastSourceStr || isLiveMode || visibleChanged) && currentTime - this.lastUpdateTime > this.UPDATE_PERIOD_MS) {
			this.shouldUpdate = false;
			this.lastSourceStr = sourcesStr;
			this.lastTimelineRange = [...window.selection.getTimelineRange()];
			this.lastUpdateTime = currentTime;
			this.updateHistogramInputs;
			let min = Number(this.RANGE_MIN.value);
			let max = Number(this.RANGE_MAX.value);
			let step = Number(this.STEP_SIZE.value);
			if (step <= 0) step = 1;
			let bins = [];
			for (let i = min; i < max && bins.length < this.MAX_BINS; i += step) bins.push(i);
			let stateRanges = getRobotStateRanges(window.log);
			let isValid = (timestamp) => {
				let liveTime = window.selection.getCurrentLiveTime();
				if (liveTime === null) liveTime = window.log.getTimestampRange()[1];
				let timelineRange = window.selection.getTimelineRange();
				switch (this.TIME_RANGE.value) {
					case "full": return true;
					case "visible": return timestamp >= timelineRange[0] && timestamp <= timelineRange[1];
					case "live-30": return timestamp >= liveTime - 30;
					case "live-10": return timestamp >= liveTime - 10;
				}
				if (stateRanges === null) return false;
				let currentRange = stateRanges.findLast((range) => range.start <= timestamp);
				switch (this.TIME_RANGE.value) {
					case "enabled": return currentRange?.mode !== "disabled";
					case "auto": return currentRange?.mode === "auto";
					case "teleop": return currentRange?.mode === "teleop";
				}
				return false;
			};
			const akitTimestampKey = window.log.getFieldKeys().find((key) => AKIT_TIMESTAMP_KEYS.includes(key));
			let sampleTimes = [];
			if (akitTimestampKey !== void 0) {
				const akitTimestamps = window.log.getNumber(akitTimestampKey, -Infinity, Infinity);
				if (akitTimestamps !== void 0) sampleTimes = akitTimestamps.timestamps.filter(isValid);
			} else for (let sampleTime = window.log.getTimestampRange()[0]; sampleTime < window.log.getTimestampRange()[1]; sampleTime += this.DEFAULT_DT) if (isValid(sampleTime)) sampleTimes.push(sampleTime);
			let fields = [];
			let sources = this.sourceList.getState(true);
			for (let i = 0; i < sources.length; i++) {
				let source = sources[i];
				if (StatisticsController_Config.types.find((typeConfig) => typeConfig.key === source.type)?.childOf !== void 0) continue;
				let children = [];
				while (sources.length > i + 1 && StatisticsController_Config.types.find((typeConfig) => typeConfig.key === sources[i + 1].type)?.childOf !== void 0) {
					i++;
					children.push(sources[i]);
				}
				let addField = (source, refSource) => {
					let data = window.log.getNumber(source.logKey, -Infinity, Infinity);
					let refData = refSource === void 0 ? void 0 : window.log.getNumber(refSource.logKey, -Infinity, Infinity);
					if (data === null) return;
					let index = 0;
					let samples = sampleTimes.map((sampleTime) => {
						while (index < data.timestamps.length && data.timestamps[index + 1] < sampleTime) index++;
						return data.values[index];
					});
					index = 0;
					let refSamples = refData === void 0 ? void 0 : sampleTimes.map((sampleTime) => {
						while (index < refData.timestamps.length && refData.timestamps[index + 1] < sampleTime) index++;
						return refData.values[index];
					});
					if (refSamples !== void 0) switch (source.type) {
						case "relativeError":
							samples = samples.map((x, index) => x - refSamples[index]);
							break;
						case "absoluteError":
							samples = samples.map((x, index) => Math.abs(x - refSamples[index]));
							break;
					}
					samples.sort((a, b) => a - b);
					let histogramCounts = bins.map(() => 0);
					samples.forEach((value) => {
						if (value !== null) {
							let binIndex = Math.floor((value - min) / step);
							if (binIndex >= 0 && binIndex < bins.length) histogramCounts[binIndex]++;
						}
					});
					let samplesNonNegative = samples.filter((x) => x >= 0);
					let samplesPositive = samples.filter((x) => x > 0);
					let statistics = {
						count: samples.length,
						min: samples.length === 0 ? NaN : minSorted(samples),
						max: samples.length === 0 ? NaN : maxSorted(samples),
						mean: samples.length === 0 ? NaN : mean(samples),
						median: samples.length === 0 ? NaN : medianSorted(samples),
						mode: samples.length === 0 ? NaN : modeSorted(samples),
						geometricMean: samplesNonNegative.length === 0 ? NaN : logAverage(samplesNonNegative),
						harmonicMean: samplesPositive.length === 0 ? NaN : harmonicMean(samplesPositive),
						quadraticMean: samples.length === 0 ? NaN : rootMeanSquare(samples),
						standardDeviation: samples.length < 2 ? NaN : sampleStandardDeviation(samples),
						medianAbsoluteDeviation: samples.length === 0 ? NaN : medianAbsoluteDeviation(samples),
						interquartileRange: samples.length === 0 ? NaN : interquartileRange(samples),
						skewness: samples.length < 3 ? NaN : sampleSkewness(samples),
						percentile01: samples.length === 0 ? NaN : quantileSorted(samples, .01),
						percentile05: samples.length === 0 ? NaN : quantileSorted(samples, .05),
						percentile10: samples.length === 0 ? NaN : quantileSorted(samples, .1),
						percentile25: samples.length === 0 ? NaN : quantileSorted(samples, .25),
						percentile50: samples.length === 0 ? NaN : quantileSorted(samples, .5),
						percentile75: samples.length === 0 ? NaN : quantileSorted(samples, .75),
						percentile90: samples.length === 0 ? NaN : quantileSorted(samples, .9),
						percentile95: samples.length === 0 ? NaN : quantileSorted(samples, .95),
						percentile99: samples.length === 0 ? NaN : quantileSorted(samples, .99)
					};
					fields.push({
						title: source.logKey,
						color: source.options.color,
						histogramCounts,
						stats: statistics
					});
				};
				if (source.type === "independent") addField(source);
				else children.forEach((child) => {
					addField(child, source);
				});
			}
			this.command = {
				changeCounter: this.command.changeCounter + 1,
				bins,
				stepSize: step,
				fields
			};
		}
		return this.command;
	}
};
function logAverage(x) {
	if (x.length === 0) throw new Error("logAverage requires at least one data point");
	let value = 0;
	for (let i = 0; i < x.length; i++) {
		if (x[i] < 0) throw new Error("logAverage requires only non-negative numbers as input");
		value += Math.log(x[i]);
	}
	return Math.exp(value / x.length);
}
//#endregion
//#region src/hub/controllers/SwerveController.ts
var SwerveController = class {
	UUID = createUUID();
	MAX_SPEED;
	SIZE_X;
	SIZE_Y;
	ORIENTATION_SWITCHER;
	sourceList;
	orientation = Orientation.DEG_90;
	constructor(root) {
		this.sourceList = new SourceList(root.firstElementChild, SwerveController_Config, []);
		let settings = root.getElementsByClassName("swerve-settings")[0];
		this.MAX_SPEED = settings.getElementsByClassName("max-speed")[0];
		this.SIZE_X = settings.getElementsByClassName("size-x")[0];
		this.SIZE_Y = settings.getElementsByClassName("size-y")[0];
		this.ORIENTATION_SWITCHER = settings.getElementsByClassName("orientation-switcher")[0];
		this.MAX_SPEED.addEventListener("change", () => {
			if (Number(this.MAX_SPEED.value) <= 0) this.MAX_SPEED.value = "0.1";
		});
		this.SIZE_X.addEventListener("change", () => {
			if (Number(this.SIZE_X.value) <= 0) this.SIZE_X.value = "0.1";
		});
		this.SIZE_Y.addEventListener("change", () => {
			if (Number(this.SIZE_Y.value) <= 0) this.SIZE_Y.value = "0.1";
		});
		setupKeyboardControls(this.ORIENTATION_SWITCHER.children[0]);
		this.ORIENTATION_SWITCHER.children[0].addEventListener("click", () => {
			this.orientation++;
			if (this.orientation > 3) this.orientation = 0;
		});
		setupKeyboardControls(this.ORIENTATION_SWITCHER.children[1]);
		this.ORIENTATION_SWITCHER.children[1].addEventListener("click", () => {
			this.orientation--;
			if (this.orientation < 0) this.orientation = 3;
		});
	}
	saveState() {
		return {
			sources: this.sourceList.getState(),
			maxSpeed: Number(this.MAX_SPEED.value),
			sizeX: Number(this.SIZE_X.value),
			sizeY: Number(this.SIZE_Y.value),
			orientation: this.orientation
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		if ("sources" in state) this.sourceList.setState(state.sources);
		if ("maxSpeed" in state && typeof state.maxSpeed === "number") this.MAX_SPEED.value = state.maxSpeed.toString();
		if ("sizeX" in state && typeof state.sizeX === "number") this.SIZE_X.value = state.sizeX.toString();
		if ("sizeY" in state && typeof state.sizeY === "number") this.SIZE_Y.value = state.sizeY.toString();
		if ("orientation" in state && (state.orientation === Orientation.DEG_0 || state.orientation === Orientation.DEG_90 || state.orientation === Orientation.DEG_180 || state.orientation === Orientation.DEG_270)) this.orientation = state.orientation;
	}
	refresh() {
		this.sourceList.refresh();
	}
	newAssets() {}
	getActiveFields() {
		return this.sourceList.getActiveFields();
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		let time = window.selection.getRenderTime();
		if (time === null) time = window.log.getTimestampRange()[1];
		let rotation = 0;
		let commandModuleVelocities = [];
		let commandRobotVelocities = [];
		let sources = this.sourceList.getState(true);
		for (let i = 0; i < sources.length; i++) {
			let source = sources[i];
			let units = "radians";
			if ("units" in source.options) units = source.options.units === "degrees" ? "degrees" : "radians";
			if (source.type === "moduleVelocities") {
				let moduleVelocities = grabModuleVelocities(window.log, source.logKey, time, source.options.arrangement, this.UUID);
				moduleVelocities.forEach((state) => {
					state.velocity = clampValue(state.velocity / Number(this.MAX_SPEED.value), -1, 1);
				});
				commandModuleVelocities.push({
					values: moduleVelocities,
					color: source.options.color
				});
			} else if (source.type === "robotVelocities") {
				let speeds = grabRobotVelocities(window.log, source.logKey, time, this.UUID);
				let angle = Math.atan2(speeds.vy, speeds.vx);
				let length = Math.hypot(speeds.vx, speeds.vy);
				length = clampValue(length / Number(this.MAX_SPEED.value), -1, 1);
				speeds.vx = Math.cos(angle) * length;
				speeds.vy = Math.sin(angle) * length;
				commandRobotVelocities.push({
					value: speeds,
					color: source.options.color
				});
			} else {
				let poses = grabPosesAuto(window.log, source.logKey, source.logType, time, this.UUID, units);
				if (poses.length > 0) rotation = rotation3dTo2d(poses[0].pose.rotation);
			}
		}
		rotation += this.orientation * (Math.PI / 2);
		commandModuleVelocities.reverse();
		commandRobotVelocities.reverse();
		return {
			rotation,
			frameAspectRatio: Number(this.SIZE_Y.value) / Number(this.SIZE_X.value),
			moduleVelocities: commandModuleVelocities,
			robotVelocities: commandRobotVelocities
		};
	}
};
//#endregion
//#region src/hub/controllers/TableController.ts
var TableController = class {
	UUID = createUUID();
	DRAG_THRESHOLD_PX = 5;
	ROOT;
	TABLE_CONTAINER;
	TABLE_BODY;
	HEADER;
	DRAG_HIGHLIGHT;
	DRAG_ITEM = document.getElementById("dragItem");
	fields = [];
	ranges = {};
	constructor(root) {
		this.ROOT = root;
		this.TABLE_CONTAINER = root.getElementsByClassName("data-table-container")[0];
		this.TABLE_BODY = root.getElementsByClassName("data-table")[0].firstElementChild;
		this.HEADER = this.TABLE_BODY.firstElementChild;
		this.DRAG_HIGHLIGHT = root.getElementsByClassName("data-table-drag-highlight")[0];
		window.addEventListener("drag-update", (event) => {
			this.handleDrag(event.detail);
		});
		this.ROOT.addEventListener("close-field", (event) => {
			let index = event.detail;
			if (index < this.fields.length) this.fields.splice(index, 1);
		});
		let mouseDownInfo = null;
		root.addEventListener("mousedown", (event) => {
			if (event.clientY < this.HEADER.firstElementChild.getBoundingClientRect().bottom) mouseDownInfo = [event.clientX, event.clientY];
		});
		root.addEventListener("mouseup", () => {
			mouseDownInfo = null;
		});
		root.addEventListener("mousemove", (event) => {
			if (mouseDownInfo !== null && (Math.abs(event.clientX - mouseDownInfo[0]) >= this.DRAG_THRESHOLD_PX || Math.abs(event.clientY - mouseDownInfo[1]) >= this.DRAG_THRESHOLD_PX)) {
				let index = -1;
				Array.from(this.HEADER.children).forEach((element, i) => {
					if (i === 0) return;
					let rect = element.getBoundingClientRect();
					if (mouseDownInfo[0] >= rect.left && mouseDownInfo[0] <= rect.right && mouseDownInfo[1] >= rect.top && mouseDownInfo[1] <= rect.bottom) index = i;
				});
				mouseDownInfo = null;
				if (index === -1) return;
				while (this.DRAG_ITEM.firstChild) this.DRAG_ITEM.removeChild(this.DRAG_ITEM.firstChild);
				let element = this.HEADER.children[index];
				let keyContainer = element.firstElementChild;
				let dragContainer = document.createElement("div");
				dragContainer.style.position = "absolute";
				dragContainer.style.width = Math.min(keyContainer.clientWidth, keyContainer.firstElementChild.offsetWidth).toString() + "px";
				dragContainer.style.height = "30px";
				dragContainer.style.left = "0px";
				dragContainer.style.top = "0px";
				dragContainer.style.margin = "none";
				dragContainer.style.padding = "none";
				let keyContainerClone = keyContainer.cloneNode(true);
				keyContainerClone.style.width = "100%";
				keyContainerClone.style.fontWeight = "bold";
				keyContainerClone.style.fontSize = "14px";
				dragContainer.appendChild(keyContainerClone);
				this.DRAG_ITEM.appendChild(dragContainer);
				let itemRect = element.getBoundingClientRect();
				window.startDrag(event.clientX, event.clientY, event.clientX - itemRect.left, event.clientY - itemRect.top, { tableIndex: index - 1 });
			}
		});
	}
	saveState() {
		return this.fields;
	}
	restoreState(state) {
		if (checkArrayType(state, "string")) this.fields = state;
	}
	handleDrag(dragData) {
		if (this.ROOT.hidden) return;
		const isField = "fields" in dragData.data;
		const isColumn = "tableIndex" in dragData.data;
		if (!isField && !isColumn) return;
		let dragFields = [];
		if (isField) {
			dragFields = dragData.data.fields;
			dragFields = dragFields.filter((field) => window.log.getType(field) !== LoggableType_default.Empty);
			if (dragFields.length === 0) return;
		}
		let tableBox = this.TABLE_CONTAINER.getBoundingClientRect();
		let selected = null;
		let selectedX = null;
		if (dragData.y > tableBox.y) for (let i = 0; i < this.HEADER.childElementCount; i++) {
			let targetX = 0;
			if (i === 0 && this.fields.length > 0) targetX = this.HEADER.children[1].getBoundingClientRect().left;
			else targetX = this.HEADER.children[i].getBoundingClientRect().right;
			if (targetX < this.HEADER.firstElementChild.getBoundingClientRect().right) continue;
			let leftBound = i === 0 ? tableBox.x : targetX - this.HEADER.children[i].getBoundingClientRect().width / 2;
			let rightBound = i === this.HEADER.childElementCount - 1 ? Infinity : targetX + this.HEADER.children[i + 1].getBoundingClientRect().width / 2;
			if (leftBound < dragData.x && rightBound > dragData.x) {
				selected = i;
				selectedX = targetX;
			}
		}
		if (dragData.end) {
			this.DRAG_HIGHLIGHT.hidden = true;
			if (selected !== null) {
				if (isField) this.fields.splice(selected, 0, ...dragFields);
				else if (isColumn) {
					let sourceIndex = dragData.data.tableIndex;
					let fields = this.fields.splice(sourceIndex, 1)[0];
					if (selected <= sourceIndex) this.fields.splice(selected, 0, fields);
					else this.fields.splice(selected - 1, 0, fields);
				}
			}
		} else {
			this.DRAG_HIGHLIGHT.hidden = selected === null;
			if (selected !== null && selectedX !== null) this.DRAG_HIGHLIGHT.style.left = (selectedX - tableBox.x - 12.5).toString() + "px";
		}
	}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		return this.fields;
	}
	showTimeline() {
		return false;
	}
	addRendererRange(uuid, range) {
		if (range === null) {
			if (uuid in this.ranges) delete this.ranges[uuid];
		} else this.ranges[uuid] = range;
	}
	getCommand() {
		const availableKeys = window.log.getFieldKeys();
		let ranges = Object.values(this.ranges);
		ranges.sort((a, b) => a[0] - b[0]);
		const mergedRanges = [];
		for (const range of ranges) if (mergedRanges.length === 0 || range[0] > mergedRanges[mergedRanges.length - 1][1]) mergedRanges.push(range);
		else mergedRanges[mergedRanges.length - 1][1] = Math.max(mergedRanges[mergedRanges.length - 1][1], range[1]);
		let fieldData = this.fields.map((key) => {
			if (!availableKeys.includes(key)) return {
				key,
				isAvailable: false,
				data: null,
				type: null
			};
			else {
				let data = {
					timestamps: [],
					values: []
				};
				mergedRanges.forEach((range) => {
					let newData = window.log.getRange(key, range[0], range[1], this.UUID);
					if (newData !== void 0) {
						data.timestamps = data.timestamps.concat(newData.timestamps);
						data.values = data.values.concat(newData.values);
					}
				});
				return {
					key,
					isAvailable: true,
					data,
					type: window.log.getType(key)
				};
			}
		});
		return {
			timestamps: window.log.getTimestamps(this.fields, this.UUID),
			displayOffset: window.log.getTimestampDisplayOffset(),
			fields: fieldData,
			selectionMode: window.selection.getMode(),
			selectedTime: window.selection.getSelectedTime(),
			hoveredTime: window.selection.getHoveredTime()
		};
	}
};
//#endregion
//#region src/hub/cinematic/Recorder.ts
let state = {
	start: null,
	end: null,
	recording: false
};
function recordNow() {
	return window.selection.getCurrentLiveTime() ?? window.selection.getRenderTime() ?? window.log.getTimestampRange()[1];
}
const recorder = {
	get() {
		return { ...state };
	},
	start() {
		state = {
			start: recordNow(),
			end: null,
			recording: true
		};
		return this.get();
	},
	stop() {
		if (state.recording) state = {
			...state,
			end: recordNow(),
			recording: false
		};
		return this.get();
	}
};
//#endregion
//#region src/hub/dataSources/LiveDataSource.ts
var LiveDataSource = class {
	UUID = createUUID();
	status = LiveDataSourceStatus.Waiting;
	log = null;
	address = null;
	statusCallback = null;
	outputCallback = null;
	clearDataCallback = null;
	timeSupplier = null;
	connect(address, statusCallback, outputCallback, enableClearData = true) {
		this.address = address;
		this.statusCallback = statusCallback;
		this.outputCallback = (log, timeSupplier) => {
			this.timeSupplier = timeSupplier;
			outputCallback(log, timeSupplier);
		};
		this.setStatus(LiveDataSourceStatus.Connecting);
		if (enableClearData) this.clearDataCallback = setInterval(() => {
			if (this.log && this.timeSupplier) {
				let liveDiscardSecs = window.preferences?.liveDiscard;
				if (liveDiscardSecs !== void 0 && liveDiscardSecs !== -1) {
					let minTime = this.timeSupplier() - liveDiscardSecs;
					this.log.clearBeforeTime(Math.max(0, minTime), false);
				}
			}
		}, 1e3 / 60);
	}
	stop() {
		this.setStatus(LiveDataSourceStatus.Stopped);
		if (this.clearDataCallback) clearInterval(this.clearDataCallback);
	}
	handleMainMessage(data) {}
	getTuner() {
		return null;
	}
	setStatus(status) {
		if (status !== this.status && this.status !== LiveDataSourceStatus.Stopped) {
			this.status = status;
			if (this.statusCallback !== null) this.statusCallback(status);
		}
		if (status !== LiveDataSourceStatus.Active) this.timeSupplier = null;
	}
};
var LiveDataSourceStatus;
(function(LiveDataSourceStatus) {
	LiveDataSourceStatus[LiveDataSourceStatus["Waiting"] = 0] = "Waiting";
	LiveDataSourceStatus[LiveDataSourceStatus["Connecting"] = 1] = "Connecting";
	LiveDataSourceStatus[LiveDataSourceStatus["Active"] = 2] = "Active";
	LiveDataSourceStatus[LiveDataSourceStatus["Error"] = 3] = "Error";
	LiveDataSourceStatus[LiveDataSourceStatus["Stopped"] = 4] = "Stopped";
})(LiveDataSourceStatus || (LiveDataSourceStatus = {}));
//#endregion
//#region src/hub/dataSources/ftcdashboard/configReducer.ts
function inflate(v) {
	if (v.__type === "custom") {
		const value = v.__value;
		if (value === null) return {
			__type: "custom",
			__value: null
		};
		else return {
			__type: "custom",
			__value: Object.keys(value).reduce((acc, key) => ({
				...acc,
				[key]: inflate(value[key])
			}), {})
		};
	} else return {
		...v,
		__newValue: v.__value,
		__valid: true
	};
}
function mergeModified(base, latest) {
	if (base.__type === "custom" && latest.__type === "custom") {
		const latestValue = latest.__value;
		if (latestValue === null) return {
			__type: "custom",
			__value: null
		};
		else return {
			__type: "custom",
			__value: Object.keys(latestValue).reduce((acc, key) => base.__value !== null && key in base.__value ? {
				...acc,
				[key]: mergeModified(base.__value[key], latestValue[key])
			} : {
				...acc,
				[key]: inflate(latestValue[key])
			}, {})
		};
	} else if (base.__type === "enum" && latest.__type === "enum" && base.__enumClass === latest.__enumClass && base.__value !== base.__newValue) return {
		...base,
		__value: latest.__value
	};
	else if (base.__type === latest.__type && base.__type !== "custom" && latest.__type !== "custom" && base.__value !== base.__newValue) return {
		...base,
		__value: latest.__value
	};
	else return inflate(latest);
}
function revertModified(state) {
	if (state.__type === "custom") {
		const value = state.__value;
		if (value === null) return {
			__type: "custom",
			__value: null
		};
		else return {
			__type: "custom",
			__value: Object.keys(value).reduce((acc, key) => ({
				...acc,
				[key]: inflate(value[key])
			}), {})
		};
	} else return {
		...state,
		__newValue: state.__value
	};
}
const initialState = { configRoot: {
	__type: "custom",
	__value: {}
} };
const configReducer = (state = initialState, action) => {
	switch (action.type) {
		case "RECEIVE_CONFIG": return {
			...state,
			configRoot: mergeModified(state.configRoot, action.configRoot)
		};
		case "UPDATE_CONFIG": return {
			...state,
			configRoot: action.configRoot
		};
		case "REFRESH_CONFIG": return {
			...state,
			configRoot: revertModified(state.configRoot)
		};
		default: return state;
	}
};
//#endregion
//#region src/hub/dataSources/ftcdashboard/FTCDashboardSource.ts
const TELEMETRY_LINES_KEY = "/_Telemetry/Lines";
var FTCDashboardSource = class extends LiveDataSource {
	FTCDASHBOARD_PORT = 8e3;
	FTCDASHBOARD_PING_TIMEOUT_MS = 1e3;
	liveZeroTime = 0;
	configState = initialState;
	tunableKeysTypes = /* @__PURE__ */ new Map();
	socket = null;
	robotClockSkew = 0;
	running = false;
	connect(address, statusCallback, outputCallback) {
		super.connect(address, statusCallback, outputCallback);
		if (window.preferences === null) this.setStatus(LiveDataSourceStatus.Error);
		else {
			this.socket?.close();
			let url = "ws://" + address + ":" + this.FTCDASHBOARD_PORT;
			setInterval(() => {
				if (this.socket === null || this.socket.readyState === WebSocket.CLOSED) {
					this.setStatus(LiveDataSourceStatus.Connecting);
					this.log = new Log();
					this.liveZeroTime = 0;
					this.robotClockSkew = 0;
					this.configState = initialState;
					this.tunableKeysTypes = /* @__PURE__ */ new Map();
					this.socket = new WebSocket(url);
					this.socket.onmessage = (evt) => {
						this.decodeData(evt.data);
					};
					this.socket.onopen = () => {
						this.setStatus(LiveDataSourceStatus.Active);
					};
					this.socket.onclose = () => {
						this.setStatus(LiveDataSourceStatus.Connecting);
					};
				} else if (this.socket.readyState === WebSocket.OPEN) this.socket.send(JSON.stringify({ type: "GET_ROBOT_STATUS" }));
			}, this.FTCDASHBOARD_PING_TIMEOUT_MS);
		}
	}
	decodeData(data) {
		if (this.log === null) return;
		if (this.status === LiveDataSourceStatus.Stopped) return;
		if (this.liveZeroTime === 0) this.liveZeroTime = (/* @__PURE__ */ new Date()).getTime() / 1e3;
		this.setStatus(LiveDataSourceStatus.Active);
		let decoded = null;
		try {
			decoded = JSON.parse(data);
		} catch {}
		if (decoded !== null) {
			let timestamp = (/* @__PURE__ */ new Date()).getTime() / 1e3 - this.liveZeroTime;
			if (Object.hasOwn(decoded, "configRoot")) {
				this.configState = configReducer(this.configState, decoded);
				this.parseConfigState(this.configState.configRoot, timestamp);
			}
			if (Object.hasOwn(decoded, "telemetry")) {
				let packets = decoded.telemetry;
				for (const packet of packets) {
					if (Object.hasOwn(packet, "timestamp")) {
						let packetTimestamp = packet.timestamp / 1e3 - this.liveZeroTime;
						if (this.robotClockSkew === 0) this.robotClockSkew = timestamp - packetTimestamp;
						packetTimestamp += this.robotClockSkew;
						timestamp = packetTimestamp;
					}
					if (Object.hasOwn(packet, "data")) {
						if (!this.running) {
							this.running = true;
							this.log.putBoolean("RUNNING", timestamp, this.running);
						}
						this.logObject(packet.data, timestamp);
					}
					if (Array.isArray(packet.log) && packet.log.length > 0) this.log.putString(TELEMETRY_LINES_KEY, timestamp, packet.log.join("\n"));
				}
			}
			if (Object.hasOwn(decoded, "status")) {
				this.logObject(decoded.status, timestamp, "/_Status/");
				if (Object.hasOwn(decoded.status, "activeOpMode") && Object.hasOwn(decoded.status, "activeOpModeStatus")) {
					this.running = decoded.status.activeOpMode != "$Stop$Robot$" && decoded.status.activeOpModeStatus == "RUNNING";
					this.log.putBoolean("RUNNING", timestamp, this.running);
				}
			}
		}
		if (this.outputCallback !== null) this.outputCallback(this.log, () => {
			if (this.log) return (/* @__PURE__ */ new Date()).getTime() / 1e3 - this.liveZeroTime;
			else return 0;
		});
	}
	logObject(obj, timestamp, path = "") {
		if (!this.log) return;
		let foundPoses = /* @__PURE__ */ new Map();
		for (const name of Object.getOwnPropertyNames(obj)) {
			let data = obj[name];
			let key = path + name;
			let label;
			if (name.endsWith(" heading (deg)") || name === "heading (deg)") label = name.split(" ").slice(0, -2).join(" ") + " Pose";
			else label = name.split(" ").slice(0, -1).join(" ") + " Pose";
			if (name.endsWith(" x") || name === "x") {
				if (!foundPoses.has(label)) foundPoses.set(label, {
					translation: [Units.convert(Number(data), "inches", "meters"), 0],
					rotation: 0
				});
				else {
					let cur = foundPoses.get(label);
					foundPoses.set(label, {
						translation: [Number(data) / 39.37008, cur.translation.at(1)],
						rotation: cur.rotation
					});
				}
				continue;
			}
			if (name.endsWith(" y") || name === "y") {
				if (!foundPoses.has(label)) foundPoses.set(label, {
					translation: [0, Units.convert(Number(data), "inches", "meters")],
					rotation: 0
				});
				else {
					let cur = foundPoses.get(label);
					foundPoses.set(label, {
						translation: [cur.translation.at(0), Units.convert(Number(data), "inches", "meters")],
						rotation: cur.rotation
					});
				}
				continue;
			}
			if (name.endsWith(" heading") || name === "heading") {
				if (!foundPoses.has(label)) foundPoses.set(label, {
					translation: [0, 0],
					rotation: Number(data)
				});
				else {
					let cur = foundPoses.get(label);
					foundPoses.set(label, {
						translation: cur.translation,
						rotation: Number(data)
					});
				}
				continue;
			}
			if (name.endsWith(" heading (deg)") || name === "heading (deg)") {
				if (!foundPoses.has(label)) foundPoses.set(label, {
					translation: [0, 0],
					rotation: Units.convert(Number(data), "degrees", "radians")
				});
				else {
					let cur = foundPoses.get(label);
					foundPoses.set(label, {
						translation: cur.translation,
						rotation: Units.convert(Number(data), "degrees", "radians")
					});
				}
				continue;
			}
			switch (typeof data) {
				case "string":
					if (!isNaN(Number(data)) && !isNaN(parseFloat(data))) {
						let num = Number(data);
						this.log.putNumber(key, timestamp, num);
					} else this.log.putString(key, timestamp, data);
					break;
				case "boolean":
					this.log.putBoolean(key, timestamp, data);
					break;
				case "number":
					this.log.putNumber(key, timestamp, data);
					break;
				case "bigint":
					this.log.putNumber(key, timestamp, Number(data));
					break;
			}
		}
		for (const label of foundPoses.keys()) this.log.putPose(label, timestamp, foundPoses.get(label));
	}
	parseConfigState(state, timestamp, path = "/_Config") {
		switch (state.__type) {
			case "boolean":
				this.log.putBoolean(path, timestamp, state.__value);
				this.tunableKeysTypes.set(path, state.__type);
				break;
			case "double":
			case "float":
			case "int":
			case "long":
				this.log.putNumber(path, timestamp, Number(state.__value));
				this.tunableKeysTypes.set(path, state.__type);
				break;
			case "string":
				this.log.putString(path, timestamp, state.__value);
				this.tunableKeysTypes.set(path, state.__type);
				break;
			case "custom": if (state.__value === null) break;
			else {
				for (const entry of Object.keys(state.__value)) this.parseConfigState(state.__value[entry], timestamp, path + "/" + entry);
				break;
			}
		}
	}
	hasTunableFields() {
		return this.configState !== initialState;
	}
	isTunable(key) {
		return this.tunableKeysTypes.get(key) !== void 0;
	}
	publish(key, value) {
		if (!this.isTunable(key)) return;
		let path = key.split("/");
		if (path[0] === "" && path[1] === "_Config") path = path.slice(2);
		else return;
		let saveAction = {
			type: "SAVE_CONFIG",
			configDiff: this.generateConfigDiff(path, value, this.tunableKeysTypes.get(key))
		};
		let saveMsg = JSON.stringify(saveAction);
		this.socket.send(saveMsg);
	}
	generateConfigDiff(path, value, type) {
		if (path.length === 0) return {
			__type: type,
			__value: value
		};
		else return {
			__type: "custom",
			__value: { [path[0]]: this.generateConfigDiff(path.slice(1), value, type) }
		};
	}
	unpublish(_key) {}
	getTuner() {
		return this;
	}
};
//#endregion
//#region src/hub/telemetryReport.ts
const MAX_EVENTS = 300;
const BOOLEAN_SAMPLES = 400;
function md(text) {
	return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").replace(/([*_`])/g, "\\$1");
}
function num(value) {
	if (!isFinite(value)) return "—";
	const abs = Math.abs(value);
	if (abs >= 1e4) return value.toFixed(0);
	if (abs >= 100) return value.toFixed(1);
	if (abs >= 1) return value.toFixed(3);
	if (abs === 0) return "0";
	return value.toPrecision(3);
}
function rel(t, start) {
	return (t - start).toFixed(2) + " s";
}
function valueAt(set, t) {
	if (set === void 0 || set.values.length === 0) return null;
	let index = -1;
	for (let i = 0; i < set.timestamps.length && set.timestamps[i] <= t; i++) index = i;
	return index >= 0 ? set.values[index] : null;
}
function buildTelemetryReport(input, generatedAt = /* @__PURE__ */ new Date()) {
	const { start, end } = input;
	const duration = Math.max(0, end - start);
	const out = [];
	out.push("# Telemetry report");
	out.push("");
	out.push("_SolversScope · FTC Team 23511 Seattle Solvers_");
	out.push("");
	out.push("| | |");
	out.push("|---|---|");
	out.push("| Log | " + md(input.logName) + " |");
	out.push("| Source | " + md(input.sourceLabel) + " |");
	out.push("| Window | " + input.windowKind + ": " + start.toFixed(2) + " s to " + end.toFixed(2) + " s (" + duration.toFixed(2) + " s) |");
	if (input.opMode !== null) out.push("| OpMode | " + md(input.opMode) + " |");
	if (input.states.length > 0) out.push("| States seen | " + md(input.states.join(" → ")) + " |");
	if (input.battery !== null) out.push("| Battery | " + input.battery.start.toFixed(2) + " V at start, " + input.battery.min.toFixed(2) + " V lowest, " + input.battery.end.toFixed(2) + " V at end |");
	out.push("| Generated | " + generatedAt.toLocaleString() + " |");
	out.push("");
	const numeric = [];
	const booleans = [];
	const events = [];
	for (const field of input.fields) {
		const type = window.log.getType(field.key);
		if (type === LoggableType_default.Number) {
			const set = window.log.getNumber(field.key, start, end);
			if (set === void 0 || set.values.length === 0) continue;
			const inWindow = set.values.filter((_, i) => set.timestamps[i] >= start && set.timestamps[i] <= end);
			const finite = (inWindow.length > 0 ? inWindow : [set.values[0]]).filter((v) => isFinite(v));
			if (finite.length === 0) continue;
			const first = valueAt(set, start) ?? finite[0];
			const last = valueAt(set, end) ?? finite[finite.length - 1];
			const mean = finite.reduce((a, b) => a + b, 0) / finite.length;
			numeric.push("| " + md(field.label) + " | " + num(first) + " | " + num(last) + " | " + num(Math.min(...finite)) + " | " + num(mean) + " | " + num(Math.max(...finite)) + " | " + num(last - first) + " |");
		} else if (type === LoggableType_default.Boolean) {
			const set = window.log.getBoolean(field.key, start, end);
			if (set === void 0 || set.values.length === 0) continue;
			let trueCount = 0;
			for (let i = 0; i < BOOLEAN_SAMPLES; i++) if (valueAt(set, start + duration * (i + .5) / BOOLEAN_SAMPLES) === true) trueCount++;
			let changes = 0;
			for (let i = 1; i < set.values.length; i++) if (set.values[i] !== set.values[i - 1] && set.timestamps[i] >= start && set.timestamps[i] <= end) changes++;
			const final = valueAt(set, end);
			booleans.push("| " + md(field.label) + " | " + Math.round(trueCount / BOOLEAN_SAMPLES * 100) + "% | " + changes + " | " + (final === null ? "—" : final ? "true" : "false") + " |");
		} else if (type === LoggableType_default.String) {
			const set = window.log.getString(field.key, start, end);
			if (set === void 0) continue;
			let previous = null;
			set.values.forEach((value, i) => {
				const t = set.timestamps[i];
				if (value !== previous && t >= start && t <= end) events.push({
					t,
					label: field.label,
					value
				});
				previous = value;
			});
		}
	}
	out.push("## Numbers");
	out.push("");
	if (numeric.length === 0) out.push("_No numeric fields in this window._");
	else {
		out.push("| Field | Start | End | Min | Avg | Max | Change |");
		out.push("|---|---:|---:|---:|---:|---:|---:|");
		out.push(...numeric);
	}
	out.push("");
	if (booleans.length > 0) {
		out.push("## On / off");
		out.push("");
		out.push("| Field | Time true | Switches | At end |");
		out.push("|---|---:|---:|---|");
		out.push(...booleans);
		out.push("");
	}
	out.push("## Events");
	out.push("");
	if (events.length === 0) out.push("_No text values changed in this window._");
	else {
		events.sort((a, b) => a.t - b.t);
		out.push("| Time | Field | Value |");
		out.push("|---:|---|---|");
		events.slice(0, MAX_EVENTS).forEach((e) => out.push("| " + rel(e.t, start) + " | " + md(e.label) + " | " + md(e.value) + " |"));
		if (events.length > MAX_EVENTS) out.push("", "_" + (events.length - MAX_EVENTS) + " more events not shown._");
	}
	out.push("");
	out.push("## Driver Station at the end");
	out.push("");
	if (input.finalLines.length === 0 && input.freeLines.length === 0) out.push("_No telemetry at the end of the window._");
	else {
		out.push("```");
		const width = Math.min(40, Math.max(0, ...input.finalLines.map((l) => l.label.length)));
		input.finalLines.forEach((l) => out.push(l.label.padEnd(width) + " : " + l.value));
		input.freeLines.forEach((line) => out.push(line));
		out.push("```");
	}
	out.push("");
	return out.join("\n");
}
//#endregion
//#region src/hub/controllers/TelemetryController.ts
const SOURCE_LABELS = {
	auto: "Automatic",
	ftc: "FTC Dashboard telemetry",
	robot: "Robot code (RealOutputs)",
	drive: "Drive Sim",
	shotlab: "Shot Lab",
	all: "Everything in the log"
};
const MAX_METRICS = 48;
const HISTORY_POINTS = 80;
const STATUS_PREFIX = "/_Status/";
const ROBOT_PREFIX = "RealOutputs/";
const ROBOT_LEG_KEY = "RealOutputs/Auto/leg";
const ROBOT_OPMODE_KEY = "RealMetadata/OpMode";
const ROBOT_TABLES = /^(Real|Replay)(Outputs|Metadata)\/|^(SystemStats|DriverStation|PowerDistribution|Timestamp|AdvantageKit|PsiKit)(\/|$)/;
const ROBOT_SKIP = /(^RealOutputs\/Field\/|\/Mechanisms\/|\/translation\/|\/rotation\/|\/length$)/;
var TelemetryController = class {
	UUID = createUUID();
	SOURCE;
	FILTER;
	WINDOW;
	RECORD;
	DOWNLOAD;
	REC_STATUS;
	record = {
		start: null,
		end: null,
		recording: false
	};
	state = {
		source: "auto",
		filter: "",
		windowSec: 10
	};
	constructor(root) {
		this.SOURCE = root.getElementsByClassName("telemetry-source")[0];
		this.FILTER = root.getElementsByClassName("telemetry-filter")[0];
		this.WINDOW = root.getElementsByClassName("telemetry-window")[0];
		Object.keys(SOURCE_LABELS).forEach((id) => {
			const option = document.createElement("option");
			option.value = id;
			option.innerText = SOURCE_LABELS[id];
			this.SOURCE.appendChild(option);
		});
		this.SOURCE.addEventListener("change", () => this.state.source = this.SOURCE.value);
		this.FILTER.addEventListener("input", () => this.state.filter = this.FILTER.value);
		this.WINDOW.addEventListener("change", () => this.state.windowSec = Number(this.WINDOW.value));
		this.RECORD = root.getElementsByClassName("telemetry-record")[0];
		this.DOWNLOAD = root.getElementsByClassName("telemetry-download")[0];
		this.REC_STATUS = root.getElementsByClassName("telemetry-rec-status")[0];
		this.RECORD.addEventListener("click", () => this.toggleRecord());
		this.DOWNLOAD.addEventListener("click", () => this.downloadReport());
		this.syncInputs();
		this.updateRecordUi();
	}
	now() {
		return window.selection.getCurrentLiveTime() ?? window.selection.getRenderTime() ?? window.log.getTimestampRange()[1];
	}
	toggleRecord() {
		if (this.record.recording) recorder.stop();
		else recorder.start();
		this.updateRecordUi();
	}
	updateRecordUi() {
		this.record = recorder.get();
		const r = this.record;
		this.RECORD.innerText = r.recording ? "■ Stop" : "● Record";
		this.RECORD.classList.toggle("recording", r.recording);
		let status = "Report: whole log";
		if (r.recording && r.start !== null) status = "Recording · " + Math.max(0, this.now() - r.start).toFixed(1) + " s";
		else if (r.start !== null && r.end !== null) status = "Report: recorded " + (r.end - r.start).toFixed(1) + " s";
		if (this.REC_STATUS.textContent !== status) this.REC_STATUS.textContent = status;
	}
	downloadReport() {
		const keys = window.log.getFieldKeys();
		if (keys.length === 0) {
			window.sendMainMessage("error", {
				title: "Nothing to report",
				content: "Open a log, connect to the robot, or record a sim run first."
			});
			return;
		}
		const range = window.log.getTimestampRange();
		const recorded = this.record.start !== null;
		const start = recorded ? this.record.start : range[0];
		const end = this.record.recording ? this.now() : recorded && this.record.end !== null ? this.record.end : range[1];
		const source = this.resolveSource(keys);
		const finalCommand = this.buildCommand(end, false);
		let opMode = finalCommand.header.opMode;
		const stateKey = source === "robot" ? ROBOT_LEG_KEY : "/_Status/activeOpModeStatus";
		const states = [];
		const stateSet = window.log.getType(stateKey) === LoggableType_default.String ? window.log.getString(stateKey, start, end) : void 0;
		stateSet?.values.forEach((v, i) => {
			if (stateSet.timestamps[i] <= end && v.length > 0 && states[states.length - 1] !== v) states.push(v);
		});
		if (source === "robot" && opMode === null) opMode = "Robot code";
		let battery = null;
		for (const key of ["/_Status/batteryVoltage", "/SolversSim/Drive/BatteryVolts"]) {
			if (window.log.getType(key) !== LoggableType_default.Number) continue;
			const values = window.log.getNumber(key, start, end)?.values.filter((v) => v > 0) ?? [];
			if (values.length === 0) continue;
			battery = {
				start: values[0],
				min: Math.min(...values),
				end: values[values.length - 1]
			};
			break;
		}
		const title = (document.title.split(" — ")[0].split(/[\\/]/).pop() ?? "").trim();
		const logName = title.length > 0 && !title.startsWith("SolversScope") ? title : "Live session";
		let content = buildTelemetryReport({
			logName,
			sourceLabel: SOURCE_LABELS[source],
			fields: this.selectFields(keys, source),
			start,
			end,
			windowKind: recorded ? "recorded" : "full log",
			finalLines: finalCommand.lines.map((l) => ({
				label: l.label,
				value: l.value
			})),
			freeLines: finalCommand.freeLines,
			opMode,
			states,
			battery
		});
		const autoCheck = getLatestAutoCheck();
		if (autoCheck !== null && source === "robot") content += "\n" + autoCheckMarkdown(autoCheck);
		const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace("T", " ").replace(":", "-");
		const base = logName.replace(/\.[a-z0-9]+$/i, "").replace(/[\\/:*?"<>|]+/g, "_");
		window.sendMainMessage("export-telemetry-report", {
			fileName: "Telemetry " + base + " " + stamp + ".md",
			content
		});
	}
	syncInputs() {
		this.SOURCE.value = this.state.source;
		this.FILTER.value = this.state.filter;
		this.WINDOW.value = this.state.windowSec.toString();
	}
	isFtcKey(key) {
		return !key.startsWith("/") && key !== "RUNNING" && !ROBOT_TABLES.test(key);
	}
	resolveSource(keys) {
		if (this.state.source !== "auto") return this.state.source;
		if (keys.some((k) => this.isFtcKey(k))) return "ftc";
		if (keys.some((k) => k.startsWith(ROBOT_PREFIX))) return "robot";
		if (keys.some((k) => k.startsWith("/SolversSim/Drive/"))) return "drive";
		if (keys.some((k) => k.startsWith("/SolversSim/ShotLab/"))) return "shotlab";
		return "all";
	}
	selectFields(keys, source) {
		const valueTypes = [
			LoggableType_default.Number,
			LoggableType_default.Boolean,
			LoggableType_default.String
		];
		let prefix = "";
		let match;
		switch (source) {
			case "ftc":
				match = (k) => this.isFtcKey(k);
				break;
			case "robot":
				prefix = ROBOT_PREFIX;
				match = (k) => k.startsWith(ROBOT_PREFIX) && !ROBOT_SKIP.test(k);
				break;
			case "drive":
				prefix = "/SolversSim/Drive/";
				match = (k) => k.startsWith(prefix);
				break;
			case "shotlab":
				prefix = SHOT_LAB_LOG_PREFIX + "/";
				match = (k) => k.startsWith(prefix);
				break;
			case "all":
				match = (k) => !k.startsWith("/_Config") && !k.startsWith(STATUS_PREFIX) && k !== "RUNNING";
				break;
		}
		const filter = this.state.filter.trim().toLowerCase();
		return keys.filter((k) => match(k) && k !== "/_Telemetry/Lines").filter((k) => valueTypes.includes(window.log.getType(k))).map((k) => ({
			key: k,
			label: prefix.length > 0 ? k.slice(prefix.length) : k.replace(/^\//, "")
		})).filter((f) => filter.length === 0 || f.label.toLowerCase().includes(filter));
	}
	valueAt(key, t) {
		const type = window.log.getType(key);
		let set;
		if (type === LoggableType_default.Number) set = window.log.getNumber(key, t, t);
		else if (type === LoggableType_default.Boolean) set = window.log.getBoolean(key, t, t);
		else if (type === LoggableType_default.String) set = window.log.getString(key, t, t);
		if (set === void 0 || set.values.length === 0 || set.timestamps[0] > t) return null;
		return set.values[0];
	}
	history(key, t, numeric) {
		const start = t - this.state.windowSec;
		const set = numeric ? window.log.getNumber(key, start, t) : window.log.getBoolean(key, start, t);
		if (set === void 0 || set.values.length === 0) return [];
		const out = [];
		let j = 0;
		for (let i = 0; i < HISTORY_POINTS; i++) {
			const ts = start + i / (HISTORY_POINTS - 1) * (t - start);
			while (j + 1 < set.timestamps.length && set.timestamps[j + 1] <= ts) j++;
			if (set.timestamps[j] <= ts) out.push(set.values[j]);
		}
		return out;
	}
	saveState() {
		return this.state;
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		const s = state;
		if (s.source && s.source in SOURCE_LABELS) this.state.source = s.source;
		if (typeof s.filter === "string") this.state.filter = s.filter;
		if (typeof s.windowSec === "number" && s.windowSec > 0) this.state.windowSec = s.windowSec;
		this.syncInputs();
	}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		const roots = new Set([""]);
		for (const key of window.log.getFieldKeys()) {
			const parts = key.split("/");
			roots.add(key.startsWith("/") ? "/" + parts[1] : parts[0]);
		}
		return [...roots];
	}
	showTimeline() {
		return true;
	}
	getCommand() {
		if (this.record.recording) this.updateRecordUi();
		const range = window.log.getTimestampRange();
		return this.buildCommand(window.selection.getRenderTime() ?? range[1], true);
	}
	buildCommand(t, withMetrics) {
		const keys = window.log.getFieldKeys();
		const header = {
			title: "",
			opMode: null,
			state: null,
			battery: null,
			warning: null,
			error: null,
			time: null
		};
		const empty = (text) => ({
			header,
			lines: [],
			freeLines: [],
			metrics: [],
			empty: text
		});
		if (keys.length === 0) return empty("No data yet. Connect to the robot with FTC Dashboard running (File → Connect to Robot), open a log, or record a run in the Drive Sim tab.");
		const source = this.resolveSource(keys);
		header.title = SOURCE_LABELS[source];
		header.time = t;
		if (source === "ftc" || source === "all") {
			const str = (k) => {
				const v = this.valueAt(STATUS_PREFIX + k, t);
				return typeof v === "string" && v.length > 0 ? v : null;
			};
			const opMode = str("activeOpMode");
			header.opMode = opMode === "$Stop$Robot$" ? "No OpMode" : opMode;
			header.state = str("activeOpModeStatus");
			const battery = this.valueAt("/_Status/batteryVoltage", t);
			header.battery = typeof battery === "number" && battery > 0 ? battery : null;
			header.warning = str("warningMessage");
			header.error = str("errorMessage");
		} else if (source === "robot") {
			const leg = this.valueAt(ROBOT_LEG_KEY, t);
			const opModeName = this.valueAt(ROBOT_OPMODE_KEY, t);
			header.opMode = typeof opModeName === "string" && opModeName.length > 0 ? opModeName : "Robot code";
			header.state = typeof leg === "string" && leg.length > 0 ? leg : "SIM";
		} else {
			header.opMode = source === "drive" ? "Drive Sim" : "Shot Lab";
			header.state = "SIM";
			const battery = this.valueAt("/SolversSim/Drive/BatteryVolts", t);
			header.battery = source === "drive" && typeof battery === "number" ? battery : null;
		}
		const fields = this.selectFields(keys, source);
		if (fields.length === 0) return {
			...empty(this.state.filter.trim().length > 0 ? "No fields match \"" + this.state.filter.trim() + "\"." : "Nothing from " + SOURCE_LABELS[source] + " in this log."),
			header
		};
		const lines = [];
		const metrics = [];
		for (const field of fields) {
			const value = this.valueAt(field.key, t);
			if (value === null) continue;
			if (typeof value === "number") {
				lines.push({
					label: field.label,
					value: formatLineNumber(value),
					kind: "number"
				});
				if (withMetrics && metrics.length < MAX_METRICS) {
					const history = this.history(field.key, t, true).filter((v) => typeof v === "number" && isFinite(v));
					const finite = history.length > 0 ? history : [value];
					metrics.push({
						kind: "number",
						key: field.key,
						label: field.label,
						value,
						history,
						min: Math.min(...finite),
						max: Math.max(...finite),
						mean: finite.reduce((a, b) => a + b, 0) / finite.length
					});
				}
			} else if (typeof value === "boolean") {
				lines.push({
					label: field.label,
					value: value ? "true" : "false",
					kind: "boolean"
				});
				if (withMetrics && metrics.length < MAX_METRICS) {
					const history = this.history(field.key, t, false);
					metrics.push({
						kind: "boolean",
						key: field.key,
						label: field.label,
						value,
						trueFraction: history.length > 0 ? history.filter((v) => v === true).length / history.length : value ? 1 : 0
					});
				}
			} else lines.push({
				label: field.label,
				value: String(value),
				kind: "string"
			});
		}
		const free = this.valueAt(TELEMETRY_LINES_KEY, t);
		return {
			header,
			lines,
			freeLines: source === "ftc" && typeof free === "string" ? free.split("\n") : [],
			metrics,
			empty: null
		};
	}
};
function formatLineNumber(value) {
	if (!isFinite(value)) return String(value);
	if (Number.isInteger(value)) return value.toString();
	return Number(value.toFixed(4)).toString();
}
//#endregion
//#region src/shared/VideoSource.ts
var VideoSource;
(function(VideoSource) {
	VideoSource[VideoSource["Local"] = 0] = "Local";
})(VideoSource || (VideoSource = {}));
var VideoSource_default = VideoSource;
//#endregion
//#region src/hub/controllers/VideoController.ts
var VideoController = class {
	UUID = createUUID();
	LOCAL_SOURCE;
	LOCK_BUTTON;
	UNLOCK_BUTTON;
	PLAY_BUTTON;
	PAUSE_BUTTON;
	FRAME_BACK_BUTTON;
	FRAME_FORWARD_BUTTON;
	SKIP_BACK_BUTTON;
	SKIP_FORWARD_BUTTON;
	VIDEO_TIMELINE_INPUT;
	VIDEO_TIMELINE_PROGRESS;
	imgFolder = null;
	lastImgFolder = null;
	fps = null;
	totalFrames = null;
	completedFrames = null;
	autoEndFrame = -1;
	locked = false;
	lockedStartLog = 0;
	playing = false;
	playStartFrame = 0;
	playStartReal = 0;
	constructor(root) {
		let sourceSection = root.getElementsByClassName("video-source")[0];
		let timelineSection = root.getElementsByClassName("video-timeline-section")[0];
		let timelineControlsSection = root.getElementsByClassName("video-timeline-controls")[0];
		this.LOCAL_SOURCE = sourceSection.children[0];
		this.LOCK_BUTTON = timelineSection.children[0];
		this.UNLOCK_BUTTON = timelineSection.children[1];
		this.PLAY_BUTTON = timelineControlsSection.children[2];
		this.PAUSE_BUTTON = timelineControlsSection.children[3];
		this.FRAME_BACK_BUTTON = timelineControlsSection.children[1];
		this.FRAME_FORWARD_BUTTON = timelineControlsSection.children[4];
		this.SKIP_BACK_BUTTON = timelineControlsSection.children[0];
		this.SKIP_FORWARD_BUTTON = timelineControlsSection.children[5];
		this.VIDEO_TIMELINE_INPUT = timelineSection.lastElementChild?.children[0];
		this.VIDEO_TIMELINE_PROGRESS = timelineSection.lastElementChild?.children[1].firstElementChild;
		this.LOCAL_SOURCE.addEventListener("click", () => {
			window.sendMainMessage("select-video", {
				uuid: this.UUID,
				source: VideoSource_default.Local,
				matchInfo: null,
				menuCoordinates: null
			});
		});
		let toggleLock = () => {
			if (!this.hasData()) return;
			this.locked = !this.locked;
			if (this.locked) {
				this.playing = false;
				let selectedTime = window.selection.getSelectedTime();
				if (selectedTime === null) selectedTime = 0;
				this.lockedStartLog = selectedTime - (Number(this.VIDEO_TIMELINE_INPUT.value) - 1) / this.fps;
			}
			this.updateButtons();
		};
		this.LOCK_BUTTON.addEventListener("click", () => toggleLock());
		this.UNLOCK_BUTTON.addEventListener("click", () => toggleLock());
		let togglePlayPause = () => {
			if (this.locked || !this.hasData()) return;
			this.playing = !this.playing;
			if (this.playing) {
				this.playStartFrame = Number(this.VIDEO_TIMELINE_INPUT.value);
				this.playStartReal = (/* @__PURE__ */ new Date()).getTime() / 1e3;
			}
			this.updateButtons();
		};
		let changeFrame = (delta) => {
			if (this.locked || !this.hasData() || this.playing) return;
			this.VIDEO_TIMELINE_INPUT.value = (Number(this.VIDEO_TIMELINE_INPUT.value) + delta).toString();
		};
		let skipTime = (delta) => {
			if (this.locked || !this.hasData()) return;
			if (this.fps) {
				this.VIDEO_TIMELINE_INPUT.value = (Number(this.VIDEO_TIMELINE_INPUT.value) + delta * this.fps).toString();
				if (this.playing) {
					this.playStartFrame = Number(this.VIDEO_TIMELINE_INPUT.value);
					this.playStartReal = (/* @__PURE__ */ new Date()).getTime() / 1e3;
				}
			}
		};
		this.PLAY_BUTTON.addEventListener("click", () => togglePlayPause());
		this.PAUSE_BUTTON.addEventListener("click", () => togglePlayPause());
		this.VIDEO_TIMELINE_INPUT.addEventListener("input", () => {
			if (this.playing) {
				this.playStartFrame = Number(this.VIDEO_TIMELINE_INPUT.value);
				this.playStartReal = (/* @__PURE__ */ new Date()).getTime() / 1e3;
			}
		});
		this.FRAME_BACK_BUTTON.addEventListener("click", () => changeFrame(-1));
		this.FRAME_FORWARD_BUTTON.addEventListener("click", () => changeFrame(1));
		this.SKIP_BACK_BUTTON.addEventListener("click", () => skipTime(-5));
		this.SKIP_FORWARD_BUTTON.addEventListener("click", () => skipTime(5));
		window.addEventListener("keydown", (event) => {
			if (root === null || root.hidden || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLElement && event.target.isContentEditable || (window.platform === "darwin" ? event.metaKey : event.ctrlKey)) return;
			switch (event.code) {
				case "ArrowUp":
				case "ArrowDown":
					toggleLock();
					break;
				case "Slash":
					togglePlayPause();
					break;
				case "Comma":
					skipTime(-5);
					break;
				case "Period":
					skipTime(5);
					break;
				case "ArrowLeft":
					changeFrame(-1);
					break;
				case "ArrowRight":
					changeFrame(1);
					break;
			}
		});
		this.updateButtons();
	}
	isLocked() {
		return this.locked;
	}
	hasData() {
		return this.imgFolder !== null && this.fps !== null && this.totalFrames !== null && this.completedFrames !== null;
	}
	updateButtons() {
		this.LOCK_BUTTON.disabled = !this.hasData();
		this.UNLOCK_BUTTON.disabled = !this.hasData();
		this.LOCK_BUTTON.hidden = this.locked;
		this.UNLOCK_BUTTON.hidden = !this.locked;
		this.PLAY_BUTTON.hidden = this.playing;
		this.PAUSE_BUTTON.hidden = !this.playing;
		let disableControls = this.locked || !this.hasData();
		this.PLAY_BUTTON.disabled = disableControls;
		this.PAUSE_BUTTON.disabled = disableControls;
		this.FRAME_BACK_BUTTON.disabled = disableControls;
		this.FRAME_FORWARD_BUTTON.disabled = disableControls;
		this.SKIP_BACK_BUTTON.disabled = disableControls;
		this.SKIP_FORWARD_BUTTON.disabled = disableControls;
		this.VIDEO_TIMELINE_INPUT.disabled = disableControls;
	}
	processVideoData(data) {
		if (data.uuid !== this.UUID) return;
		if ("error" in data) return;
		else if ("fps" in data) {
			this.imgFolder = data.imgFolder;
			this.fps = data.fps;
			this.totalFrames = data.totalFrames;
			this.completedFrames = data.completedFrames;
			if (this.totalFrames === null || this.completedFrames === null) return;
			this.VIDEO_TIMELINE_PROGRESS.style.width = (this.completedFrames / this.totalFrames * 100).toString() + "%";
			this.VIDEO_TIMELINE_INPUT.max = this.totalFrames.toString();
			if (this.imgFolder !== this.lastImgFolder) this.lastImgFolder = this.imgFolder;
			if (this.autoEndFrame <= 0 && data.autoEndFrame > 0 && !this.locked) {
				let autoEndTime = null;
				let enabledData = getEnabledData(window.log);
				if (enabledData) {
					let wasEnabledLastCycle = false;
					for (let i = 0; i < enabledData.timestamps.length; i++) {
						if (wasEnabledLastCycle && !enabledData.values[i]) {
							autoEndTime = enabledData.timestamps[i];
							break;
						}
						wasEnabledLastCycle = enabledData.values[i];
					}
				}
				if (autoEndTime !== null) {
					this.playing = false;
					this.locked = true;
					this.lockedStartLog = autoEndTime - (data.autoEndFrame - 1) / this.fps;
				}
			}
			this.autoEndFrame = data.autoEndFrame;
		} else {
			this.locked = false;
			this.playing = false;
		}
		this.updateButtons();
	}
	getCommand() {
		if (this.hasData()) {
			let renderTime = window.selection.getRenderTime();
			if (this.locked && renderTime !== null) this.VIDEO_TIMELINE_INPUT.value = (Math.floor((renderTime - this.lockedStartLog) * this.fps) + 1).toString();
			if (this.playing) this.VIDEO_TIMELINE_INPUT.value = (((/* @__PURE__ */ new Date()).getTime() / 1e3 - this.playStartReal) * this.fps + this.playStartFrame).toString();
			let frame = Number(this.VIDEO_TIMELINE_INPUT.value);
			if (frame >= 1 && frame <= this.completedFrames) {
				let filename = frame.toString();
				while (filename.length < 8) filename = "0" + filename;
				return this.imgFolder + filename + ".jpg";
			}
		}
		return "";
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	refresh() {}
	newAssets() {}
	getActiveFields() {
		return [];
	}
	showTimeline() {
		return true;
	}
};
//#endregion
//#region src/hub/Tabs.ts
var Tabs = class {
	TAB_DRAG_THRESHOLD_PX = 5;
	DEFAULT_CONTROLS_HEIGHT = 200;
	TIMELINE_CONTAINER = document.getElementsByClassName("timeline")[0];
	TAB_BAR = document.getElementsByClassName("tab-bar")[0];
	SHADOW_LEFT = document.getElementsByClassName("tab-bar-shadow-left")[0];
	SHADOW_RIGHT = document.getElementsByClassName("tab-bar-shadow-right")[0];
	SCROLL_OVERLAY = document.getElementsByClassName("tab-bar-scroll")[0];
	DRAG_ITEM = document.getElementById("dragItem");
	DRAG_HIGHLIGHT = document.getElementsByClassName("tab-bar-drag-highlight")[0];
	RENDERER_CONTENT = document.getElementsByClassName("renderer-content")[0];
	CONTROLS_CONTENT = document.getElementsByClassName("controls-content")[0];
	CONTROLS_HANDLE = document.getElementsByClassName("controls-handle")[0];
	CLOSE_BUTTON = document.getElementsByClassName("close")[0];
	POPUP_BUTTON = document.getElementsByClassName("popup")[0];
	ADD_BUTTON = document.getElementsByClassName("add-tab")[0];
	FIXED_CONTROL_HEIGHTS = /* @__PURE__ */ new Map();
	tabsScrollSensor;
	timeline;
	tabList = [];
	selectedTab = 0;
	activeSatellites = [];
	controlsHandleActive = false;
	constructor() {
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Documentation, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.LineGraph, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Table, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Console, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Statistics, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Field2d, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Field3d, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Video, 85);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Joysticks, 85);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Swerve, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Mechanism, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Points, void 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Metadata, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.ShotLab, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.DriveSim, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Telemetry, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.AutoCheck, 0);
		this.FIXED_CONTROL_HEIGHTS.set(TabType_default.Leaderboard, 0);
		let mouseDownInfo = null;
		this.SCROLL_OVERLAY.addEventListener("mousedown", (event) => {
			mouseDownInfo = [event.clientX, event.clientY];
		});
		this.SCROLL_OVERLAY.addEventListener("mouseup", (event) => {
			if (mouseDownInfo === null) return;
			if (Math.abs(event.clientX - mouseDownInfo[0]) < this.TAB_DRAG_THRESHOLD_PX && Math.abs(event.clientY - mouseDownInfo[1]) < this.TAB_DRAG_THRESHOLD_PX) this.tabList.forEach((tab, index) => {
				let rect = tab.titleElement.getBoundingClientRect();
				if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) this.setSelected(index);
			});
			mouseDownInfo = null;
		});
		this.SCROLL_OVERLAY.addEventListener("mousemove", (event) => {
			this.tabList.forEach((tab) => {
				let rect = tab.titleElement.getBoundingClientRect();
				if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) tab.titleElement.classList.add("tab-hovered");
				else tab.titleElement.classList.remove("tab-hovered");
			});
			if (mouseDownInfo !== null && (Math.abs(event.clientX - mouseDownInfo[0]) >= this.TAB_DRAG_THRESHOLD_PX || Math.abs(event.clientY - mouseDownInfo[1]) >= this.TAB_DRAG_THRESHOLD_PX)) {
				let tabIndex = 0;
				this.tabList.forEach((tab, index) => {
					let rect = tab.titleElement.getBoundingClientRect();
					if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) tabIndex = index;
				});
				if (tabIndex === 0 && DISTRIBUTION !== Distribution.LiteDS) return;
				while (this.DRAG_ITEM.firstChild) this.DRAG_ITEM.removeChild(this.DRAG_ITEM.firstChild);
				let tab = document.createElement("div");
				tab.classList.add("tab");
				if (tabIndex === this.selectedTab) tab.classList.add("tab-selected");
				tab.innerText = this.tabList[tabIndex].titleElement.innerText;
				this.DRAG_ITEM.appendChild(tab);
				let tabRect = this.tabList[tabIndex].titleElement.getBoundingClientRect();
				window.startDrag(event.clientX, event.clientY, event.clientX - tabRect.left, event.clientY - tabRect.top, { tabIndex });
				mouseDownInfo = null;
			}
		});
		this.SCROLL_OVERLAY.addEventListener("mouseout", () => {
			this.tabList.forEach((tab) => {
				tab.titleElement.classList.remove("tab-hovered");
			});
		});
		this.SCROLL_OVERLAY.addEventListener("contextmenu", (event) => {
			mouseDownInfo = null;
			this.tabList.forEach((tab, index) => {
				if (index === 0 && DISTRIBUTION !== Distribution.LiteDS) return;
				let rect = tab.titleElement.getBoundingClientRect();
				if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) window.sendMainMessage("ask-rename-tab", {
					index,
					name: this.tabList[index].title === "" ? getDefaultTabTitle(this.tabList[index].type) : this.tabList[index].title,
					rect: {
						x: rect.x,
						y: rect.y,
						width: rect.width,
						height: rect.height
					}
				});
			});
		});
		this.CONTROLS_HANDLE.addEventListener("mousedown", () => {
			this.controlsHandleActive = true;
			document.body.style.cursor = "row-resize";
		});
		window.addEventListener("mouseup", () => {
			this.controlsHandleActive = false;
			document.body.style.cursor = "initial";
		});
		window.addEventListener("mousemove", (event) => {
			if (this.controlsHandleActive) {
				this.tabList[this.selectedTab].controlsHeight = window.innerHeight - event.clientY;
				this.updateControlsHeight();
			}
		});
		let lastClick = 0;
		this.CONTROLS_HANDLE.addEventListener("click", () => {
			let now = (/* @__PURE__ */ new Date()).getTime();
			if (now - lastClick < 400) {
				this.toggleControlsVisible();
				lastClick = 0;
			} else lastClick = now;
		});
		this.updateControlsHeight();
		this.CLOSE_BUTTON.addEventListener("click", () => this.close(this.selectedTab));
		this.POPUP_BUTTON.addEventListener("click", () => this.newSatellite());
		this.ADD_BUTTON.addEventListener("click", () => {
			const rect = this.ADD_BUTTON.getBoundingClientRect();
			window.sendMainMessage("ask-new-tab", {
				x: rect.x,
				y: rect.y,
				width: rect.width,
				height: rect.height
			});
		});
		window.addEventListener("drag-update", (event) => {
			let dragData = event.detail;
			if (!("tabIndex" in dragData.data)) return;
			let end = dragData.end;
			let x = dragData.x;
			let y = dragData.y;
			let tabIndex = dragData.data.tabIndex;
			if (y > this.SCROLL_OVERLAY.getBoundingClientRect().bottom + 100) {
				this.DRAG_HIGHLIGHT.hidden = true;
				return;
			}
			let closestDist = Infinity;
			let closestIndex = 0;
			if (DISTRIBUTION === Distribution.LiteDS && this.tabList.length > 0) {
				closestDist = Math.abs(x - this.tabList[0].titleElement.getBoundingClientRect().left);
				closestIndex = -1;
			}
			this.tabList.forEach((tab, index) => {
				let dist = Math.abs(x - tab.titleElement.getBoundingClientRect().right);
				if (dist < closestDist) {
					closestDist = dist;
					closestIndex = index;
				}
			});
			if (end) {
				this.DRAG_HIGHLIGHT.hidden = true;
				if (closestIndex >= tabIndex) this.shift(tabIndex, closestIndex - tabIndex);
				else this.shift(tabIndex, closestIndex - tabIndex + 1);
			} else {
				this.DRAG_HIGHLIGHT.hidden = false;
				let highlightX = 0;
				if (closestIndex === -1) highlightX = this.tabList[0].titleElement.getBoundingClientRect().left - this.SCROLL_OVERLAY.getBoundingClientRect().left + 10;
				else highlightX = this.tabList[closestIndex].titleElement.getBoundingClientRect().right - this.SCROLL_OVERLAY.getBoundingClientRect().left + 10;
				this.DRAG_HIGHLIGHT.style.left = highlightX.toString() + "px";
			}
		});
		if (DISTRIBUTION === Distribution.LiteDS) {
			this.addTab(TabType_default.LineGraph);
			this.addTab(TabType_default.Console);
			this.addTab(TabType_default.Joysticks);
			this.setSelected(0);
		} else {
			this.addTab(TabType_default.Documentation);
			this.addTab(TabType_default.LineGraph);
			this.addTab(TabType_default.Field2d);
			this.addTab(TabType_default.Field3d);
			this.setSelected(1);
		}
		this.tabsScrollSensor = new ScrollSensor(this.SCROLL_OVERLAY, (dx, dy) => {
			this.TAB_BAR.scrollLeft += dx + dy;
		}, ScrollSensorMouseControl.None);
		this.timeline = new Timeline(this.TIMELINE_CONTAINER);
		let periodic = () => {
			this.SHADOW_LEFT.style.opacity = Math.floor(this.TAB_BAR.scrollLeft) <= 0 ? "0" : "1";
			this.SHADOW_RIGHT.style.opacity = Math.ceil(this.TAB_BAR.scrollLeft) >= this.TAB_BAR.scrollWidth - this.TAB_BAR.clientWidth ? "0" : "1";
			this.tabsScrollSensor.periodic();
			this.timeline.periodic();
			this.updateControlsHeight();
			this.updateTimelineVisibility();
			this.tabList.forEach((tab, index) => {
				let activeLocal = index === this.selectedTab;
				let activeSatellite = this.activeSatellites.includes(tab.controller.UUID);
				if (activeLocal || activeSatellite) {
					if (tab.type === TabType_default.Table) {
						let renderer = tab.renderer;
						tab.controller.addRendererRange(renderer.UUID, activeLocal ? renderer.getTimestampRange() : null);
					}
					let command = tab.controller.getCommand();
					if (activeLocal) tab.renderer.render(command);
					if (activeSatellite) {
						let title = tab.type === TabType_default.Documentation ? "Documentation" : tab.title === "" ? getDefaultTabTitle(tab.type) : tab.title;
						window.sendMainMessage("update-satellite", {
							uuid: tab.controller.UUID,
							command,
							title
						});
					}
				}
			});
			window.requestAnimationFrame(periodic);
		};
		window.requestAnimationFrame(periodic);
	}
	updateControlsHeight() {
		let availableHeight = window.innerHeight - this.RENDERER_CONTENT.getBoundingClientRect().top;
		availableHeight -= 150;
		if (this.selectedTab < 0 || this.selectedTab >= this.tabList.length) return;
		let selectedTab = this.tabList[this.selectedTab];
		let fixedHeight = this.FIXED_CONTROL_HEIGHTS.get(selectedTab.type);
		let appliedHeight = clampValue(selectedTab.controlsHeight, 0, availableHeight);
		if (fixedHeight !== void 0) appliedHeight = appliedHeight > 30 ? fixedHeight : 0;
		else {
			if (appliedHeight >= 30 && appliedHeight < 100) appliedHeight = 100;
			if (appliedHeight > availableHeight) appliedHeight = 0;
			if (appliedHeight < 30) appliedHeight = 0;
		}
		selectedTab.controlsHeight = appliedHeight;
		this.CONTROLS_HANDLE.hidden = fixedHeight === 0;
		this.CONTROLS_CONTENT.hidden = appliedHeight === 0;
		document.documentElement.style.setProperty("--tab-controls-height", appliedHeight.toString() + "px");
		document.documentElement.style.setProperty("--show-tab-controls", appliedHeight === 0 ? "0" : "1");
	}
	saveState() {
		return {
			selected: this.selectedTab,
			tabs: this.tabList.map((tab) => {
				return {
					type: tab.type,
					title: tab.title,
					controller: tab.controller.saveState(),
					controllerUUID: tab.controller.UUID,
					renderer: tab.renderer.saveState(),
					controlsHeight: tab.controlsHeight
				};
			})
		};
	}
	restoreState(state) {
		this.tabList.forEach((tab) => {
			this.RENDERER_CONTENT.removeChild(tab.rendererElement);
			this.CONTROLS_CONTENT.removeChild(tab.controlsElement);
		});
		this.tabList = [];
		this.selectedTab = 0;
		state.tabs.forEach((tabState, index) => {
			this.addTab(tabState.type);
			if (tabState.title) this.renameTab(index, tabState.title);
			this.tabList[index].controller.UUID = tabState.controllerUUID;
			this.tabList[index].controller.restoreState(tabState.controller);
			this.tabList[index].renderer.restoreState(tabState.renderer);
			let tabConfig = this.FIXED_CONTROL_HEIGHTS.get(tabState.type);
			if (tabState.controlsHeight === 0 || tabConfig === void 0) this.tabList[index].controlsHeight = tabState.controlsHeight;
		});
		this.selectedTab = state.selected >= this.tabList.length ? this.tabList.length - 1 : state.selected;
		this.updateElements();
		this.updateControlsHeight();
	}
	refresh() {
		this.tabList.forEach((tab) => {
			tab.controller.refresh();
		});
	}
	newAssets() {
		this.tabList.forEach((tab) => {
			tab.controller.newAssets();
		});
	}
	getActiveFields() {
		let activeFields = /* @__PURE__ */ new Set();
		this.tabList.forEach((tab) => {
			tab.controller.getActiveFields().forEach((field) => {
				activeFields.add(field);
			});
		});
		let enabledKey = getEnabledKey(window.log);
		if (enabledKey !== void 0) activeFields.add(enabledKey);
		let autonomousKey = getAutonomousKey(window.log);
		if (autonomousKey !== void 0) activeFields.add(autonomousKey);
		let utilityKey = getUtilityKey(window.log);
		if (utilityKey !== void 0) activeFields.add(utilityKey);
		return activeFields;
	}
	toggleControlsVisible() {
		let fixedHeight = this.FIXED_CONTROL_HEIGHTS.get(this.tabList[this.selectedTab].type);
		if (this.tabList[this.selectedTab].controlsHeight === 0) this.tabList[this.selectedTab].controlsHeight = fixedHeight === void 0 ? this.DEFAULT_CONTROLS_HEIGHT : fixedHeight;
		else this.tabList[this.selectedTab].controlsHeight *= -1;
		this.updateControlsHeight();
	}
	ensureControlsHeight(controllerUUID, minHeight) {
		const tab = this.tabList.find((entry) => entry.controller.UUID === controllerUUID);
		if (tab === void 0 || tab.controlsHeight >= minHeight) return;
		tab.controlsHeight = minHeight;
		this.updateControlsHeight();
	}
	addTab(type) {
		if (type === TabType_default.Metadata) {
			let existingIndex = this.tabList.findIndex((tab) => tab.type === TabType_default.Metadata);
			if (existingIndex >= 0) {
				this.setSelected(existingIndex);
				return;
			}
		}
		let controlsElement = document.getElementById("controller" + type.toString())?.cloneNode(true);
		let rendererElement = document.getElementById("renderer" + type.toString())?.cloneNode(true);
		controlsElement.removeAttribute("id");
		rendererElement.removeAttribute("id");
		let controller;
		let renderer;
		switch (type) {
			case TabType_default.Documentation:
				controller = new NoopController();
				renderer = new DocumentationRenderer(rendererElement);
				break;
			case TabType_default.LineGraph:
				controller = new LineGraphController(controlsElement);
				renderer = new LineGraphRenderer(rendererElement, true);
				break;
			case TabType_default.Field2d:
				controller = new Field2dController(controlsElement);
				renderer = new Field2dRenderer(rendererElement);
				break;
			case TabType_default.Field3d:
				controller = new Field3dController(controlsElement);
				renderer = new Field3dRenderer(rendererElement);
				break;
			case TabType_default.Table:
				controller = new TableController(rendererElement);
				renderer = new TableRenderer(rendererElement, true);
				break;
			case TabType_default.Console:
				controller = new ConsoleController(rendererElement);
				renderer = new ConsoleRenderer(rendererElement, true);
				break;
			case TabType_default.Statistics:
				controller = new StatisticsController(controlsElement);
				renderer = new StatisticsRenderer(rendererElement);
				break;
			case TabType_default.Video:
				controller = new VideoController(controlsElement);
				renderer = new VideoRenderer(rendererElement);
				break;
			case TabType_default.Joysticks:
				controller = new JoysticksController(controlsElement);
				renderer = new JoysticksRenderer(rendererElement);
				break;
			case TabType_default.Swerve:
				controller = new SwerveController(controlsElement);
				renderer = new SwerveRenderer(rendererElement);
				break;
			case TabType_default.Mechanism:
				controller = new MechanismController(controlsElement);
				renderer = new MechanismRenderer(rendererElement);
				break;
			case TabType_default.Points:
				controller = new PointsController(controlsElement);
				renderer = new PointsRenderer(rendererElement);
				break;
			case TabType_default.Metadata:
				controller = new MetadataController();
				renderer = new MetadataRenderer(rendererElement);
				break;
			case TabType_default.ShotLab:
				controller = new ShotLabController(rendererElement);
				renderer = new ShotLabRenderer(rendererElement);
				break;
			case TabType_default.DriveSim:
				controller = new DriveSimController(rendererElement);
				renderer = new DriveSimRenderer(rendererElement);
				break;
			case TabType_default.Telemetry:
				controller = new TelemetryController(rendererElement);
				renderer = new TelemetryRenderer(rendererElement);
				break;
			case TabType_default.AutoCheck:
				controller = new AutoCheckController(rendererElement);
				renderer = new AutoCheckRenderer(rendererElement);
				break;
			case TabType_default.MultiField:
				controller = new MultiFieldController(controlsElement);
				renderer = new MultiFieldRenderer(rendererElement);
				break;
			case TabType_default.CameraPov:
				controller = new CameraPovController(controlsElement);
				renderer = new CameraPovRenderer(rendererElement);
				break;
			case TabType_default.Leaderboard:
				controller = new LeaderboardController(rendererElement);
				renderer = new NoopRenderer();
				break;
			default:
				controller = new NoopController();
				renderer = new NoopRenderer();
				break;
		}
		let titleElement = document.createElement("div");
		titleElement.classList.add("tab");
		titleElement.innerText = getTabIcon(type) + " " + getDefaultTabTitle(type);
		titleElement.tabIndex = 0;
		titleElement.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				let index = this.tabList.findIndex((t) => t.titleElement === titleElement);
				if (index !== -1) this.setSelected(index);
			}
		});
		if (this.tabList.length === 0) this.selectedTab = -1;
		let controlsHeightConfig = this.FIXED_CONTROL_HEIGHTS.get(type);
		this.tabList.splice(this.selectedTab + 1, 0, {
			type,
			title: "",
			titleElement,
			controlsElement,
			rendererElement,
			controller,
			renderer,
			controlsHeight: type === TabType_default.MultiField ? 96 : type === TabType_default.CameraPov ? 150 : controlsHeightConfig === void 0 ? this.DEFAULT_CONTROLS_HEIGHT : controlsHeightConfig
		});
		this.selectedTab += 1;
		this.CONTROLS_CONTENT.appendChild(controlsElement);
		this.RENDERER_CONTENT.appendChild(rendererElement);
		this.updateElements();
	}
	addTabInSatellite(type, controllerState) {
		const previous = this.selectedTab;
		this.addTab(type);
		this.tabList[this.selectedTab].controller.restoreState(controllerState);
		this.newSatellite();
		if (previous >= 0) this.setSelected(previous);
	}
	openOrSelect(type) {
		const index = this.tabList.findIndex((tab) => tab.type === type);
		if (index >= 0) this.setSelected(index);
		else this.addTab(type);
	}
	newSatellite() {
		if (this.selectedTab >= 0) window.sendMainMessage("create-satellite", {
			uuid: this.tabList[this.selectedTab].controller.UUID,
			type: this.tabList[this.selectedTab].type
		});
	}
	close(index, force = false) {
		if (index < (DISTRIBUTION === Distribution.LiteDS ? this.tabList.length > 1 ? 0 : 1 : 1) || index > this.tabList.length - 1) return;
		this.RENDERER_CONTENT.removeChild(this.tabList[index].rendererElement);
		this.CONTROLS_CONTENT.removeChild(this.tabList[index].controlsElement);
		this.tabList.splice(index, 1);
		if (this.selectedTab > index) this.selectedTab--;
		if (this.selectedTab > this.tabList.length - 1) this.selectedTab = this.tabList.length - 1;
		this.updateElements();
	}
	findControllers(type) {
		const matches = this.tabList.map((tab, index) => ({
			tab,
			index
		})).filter((entry) => entry.tab.type === type);
		matches.sort((a, b) => Number(b.index === this.selectedTab) - Number(a.index === this.selectedTab));
		return matches.map((entry) => entry.tab.controller);
	}
	findRenderer(controller) {
		return this.tabList.find((tab) => tab.controller === controller)?.renderer ?? null;
	}
	getSelectedTab() {
		return this.selectedTab;
	}
	getSelectedTabType() {
		return this.tabList[this.selectedTab].type;
	}
	setSelected(index) {
		if (index < 0 || index > this.tabList.length - 1) return;
		this.selectedTab = index;
		this.updateElements();
	}
	shift(index, shift) {
		let minIndex = DISTRIBUTION === Distribution.LiteDS ? 0 : 1;
		if (index < minIndex) return;
		if (index + shift < minIndex) shift = minIndex - index;
		if (index + shift > this.tabList.length - 1) shift = this.tabList.length - 1 - index;
		if (this.selectedTab === index) this.selectedTab += shift;
		else if (index > this.selectedTab && shift <= this.selectedTab - index) this.selectedTab++;
		else if (index < this.selectedTab && shift >= this.selectedTab - index) this.selectedTab--;
		let tab = this.tabList.splice(index, 1)[0];
		this.tabList.splice(index + shift, 0, tab);
		this.updateElements();
	}
	setActiveSatellites(activeSatellites) {
		this.activeSatellites = activeSatellites;
	}
	isValidUUID(uuid) {
		for (let i = 0; i < this.tabList.length; i++) if (uuid === this.tabList[i].controller.UUID) return true;
		return false;
	}
	renameTab(index, name) {
		let tab = this.tabList[index];
		if (name === getDefaultTabTitle(tab.type)) name = "";
		tab.title = name;
		tab.titleElement.innerText = getTabIcon(tab.type) + " " + (name === "" ? getDefaultTabTitle(tab.type) : name);
	}
	editAxis(legend, lockedRange, unitConversion, filter) {
		if (this.tabList[this.selectedTab].type === TabType_default.LineGraph) this.tabList[this.selectedTab].controller.editAxis(legend, lockedRange, unitConversion, filter);
	}
	clearAxis(legend) {
		if (this.tabList[this.selectedTab].type === TabType_default.LineGraph) this.tabList[this.selectedTab].controller.clearAxis(legend);
	}
	setRobotModeVisible(showRobotMode) {
		if (this.tabList[this.selectedTab].type === TabType_default.LineGraph) this.tabList[this.selectedTab].controller.setRobotModeVisible(showRobotMode);
	}
	set3DCamera(index) {
		if (this.tabList[this.selectedTab].type === TabType_default.Field3d) this.tabList[this.selectedTab].renderer.set3DCamera(index);
	}
	set2DCamera(index) {
		if (this.tabList[this.selectedTab].type === TabType_default.Field2d) this.tabList[this.selectedTab].renderer.set2DCamera(index);
	}
	setFov(fov) {
		if (this.tabList[this.selectedTab].type === TabType_default.Field3d) this.tabList[this.selectedTab].renderer.setFov(fov);
	}
	addTableRange(controllerUUID, rendererUUID, range) {
		this.tabList.forEach((tab) => {
			if (tab.type === TabType_default.Table && tab.controller.UUID === controllerUUID) this.tabList[this.selectedTab].controller.addRendererRange(rendererUUID, range);
		});
	}
	isUnlockedVideoSelected() {
		if (this.tabList[this.selectedTab].type === TabType_default.Video) return !this.tabList[this.selectedTab].controller.isLocked();
		else return false;
	}
	processVideoData(data) {
		this.tabList.forEach((tab) => {
			if (tab.type === TabType_default.Video) tab.controller.processVideoData(data);
		});
	}
	updateElements() {
		while (this.TAB_BAR.firstChild) this.TAB_BAR.removeChild(this.TAB_BAR.firstChild);
		this.tabList.forEach((item, index) => {
			this.TAB_BAR.appendChild(item.titleElement);
			if (index === this.selectedTab) {
				item.titleElement.classList.add("tab-selected");
				item.rendererElement.hidden = false;
				item.controlsElement.hidden = false;
			} else {
				item.titleElement.classList.remove("tab-selected");
				item.rendererElement.hidden = true;
				item.controlsElement.hidden = true;
			}
		});
		this.updateTimelineVisibility();
	}
	updateTimelineVisibility() {
		let show = this.tabList[this.selectedTab].controller.showTimeline();
		document.documentElement.style.setProperty("--show-timeline", show ? "1" : "0");
		this.TIMELINE_CONTAINER.hidden = !show;
	}
};
//#endregion
//#region src/shared/cinematic/CameraPresets.ts
function needTarget(name, p) {
	if (!p.target) throw new Error(`preset ${name} needs a target entity id`);
	return p.target;
}
function resolvePreset(name, p, ctx) {
	const [cx, cy, cz] = ctx.fieldCenter;
	const [w, h] = ctx.fieldSize;
	const size = Math.max(w, h);
	const duration = p.duration ?? 6;
	const t0 = p.start;
	const t1 = t0 + duration;
	switch (name) {
		case "establishing_wide": {
			const far = [
				cx - size * .62,
				cy - size * .62,
				cz + size * .5
			];
			const near = [
				cx - size * .5,
				cy - size * .5,
				cz + size * .4
			];
			return {
				mode: "dolly",
				startTime: t0,
				fov: 55,
				keyframes: [{
					t: t0,
					position: far,
					lookAt: [
						cx,
						cy,
						cz
					]
				}, {
					t: t1,
					position: near,
					lookAt: [
						cx,
						cy,
						cz
					]
				}]
			};
		}
		case "follow_chase": return {
			mode: "follow",
			startTime: t0,
			fov: 60,
			follow: {
				target: needTarget(name, p),
				offset: [
					-.9,
					0,
					.55
				],
				offsetFrame: "target-local",
				lookAtOffset: [
					.25,
					0,
					.15
				],
				positionOmega: 3,
				lookAtOmega: 5,
				preroll: 1
			}
		};
		case "low_angle_hero": {
			const target = needTarget(name, p);
			const pose = ctx.entityPose(target, t0);
			if (pose === null) throw new Error(`entity "${target}" is not present at t=${t0}`);
			const [x, y] = pose.translation;
			return {
				mode: "dolly",
				startTime: t0,
				fov: 35,
				keyframes: [{
					t: t0,
					position: [
						x + 1,
						y - .9,
						cz + .12
					],
					lookAt: {
						entity: target,
						offset: [
							0,
							0,
							.2
						]
					}
				}, {
					t: t1,
					position: [
						x + 1.2,
						y - .5,
						cz + .1
					],
					lookAt: {
						entity: target,
						offset: [
							0,
							0,
							.22
						]
					}
				}]
			};
		}
		case "top_down": {
			const fov = 50;
			return {
				mode: "static",
				startTime: t0,
				fov,
				up: [
					1,
					0,
					0
				],
				keyframes: [{
					t: t0,
					position: [
						cx,
						cy,
						cz + size / 2 / Math.tan(fov / 2 * (Math.PI / 180)) * 1.08
					],
					lookAt: [
						cx,
						cy,
						cz
					]
				}]
			};
		}
		case "orbit_robot": return {
			mode: "orbit",
			startTime: t0,
			fov: 50,
			orbit: {
				center: { entity: needTarget(name, p) },
				radius: 1.6,
				height: .9,
				angularSpeed: .5,
				startAngle: -Math.PI / 2,
				lookAtOffset: [
					0,
					0,
					.15
				]
			}
		};
		case "crane_reveal": {
			const aim = p.target ? {
				entity: p.target,
				offset: [
					0,
					0,
					.15
				]
			} : ctx.fieldCenter;
			return {
				mode: "crane",
				startTime: t0,
				fov: 50,
				keyframes: [
					{
						t: t0,
						position: [
							cx - size * .55,
							cy,
							cz + .25
						],
						lookAt: aim,
						fov: 40
					},
					{
						t: (t0 + t1) / 2,
						position: [
							cx - size * .7,
							cy - size * .25,
							cz + size * .3
						],
						lookAt: aim
					},
					{
						t: t1,
						position: [
							cx - size * .55,
							cy - size * .55,
							cz + size * .65
						],
						lookAt: ctx.fieldCenter,
						fov: 55
					}
				]
			};
		}
	}
}
//#endregion
//#region src/shared/cinematic/ReplayMath.ts
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function lerp3(a, b, t) {
	return [
		lerp(a[0], b[0], t),
		lerp(a[1], b[1], t),
		lerp(a[2], b[2], t)
	];
}
function dist3(a, b) {
	return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
function isFinite3(a) {
	for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) return false;
	return true;
}
function normalizeQuat(q) {
	const n = Math.hypot(q[0], q[1], q[2], q[3]);
	return n < 1e-12 ? [
		1,
		0,
		0,
		0
	] : [
		q[0] / n,
		q[1] / n,
		q[2] / n,
		q[3] / n
	];
}
function slerp(a, b, t) {
	let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
	let bw = b;
	if (dot < 0) {
		dot = -dot;
		bw = [
			-b[0],
			-b[1],
			-b[2],
			-b[3]
		];
	}
	let s0;
	let s1;
	if (dot > .9995) {
		s0 = 1 - t;
		s1 = t;
	} else {
		const theta = Math.acos(Math.min(1, dot));
		const sin = Math.sin(theta);
		s0 = Math.sin((1 - t) * theta) / sin;
		s1 = Math.sin(t * theta) / sin;
	}
	return normalizeQuat([
		a[0] * s0 + bw[0] * s1,
		a[1] * s0 + bw[1] * s1,
		a[2] * s0 + bw[2] * s1,
		a[3] * s0 + bw[3] * s1
	]);
}
const FOLLOW_SUBSTEP = 1 / 240;
const sub = (a, b) => [
	a[0] - b[0],
	a[1] - b[1],
	a[2] - b[2]
];
const add = (a, b) => [
	a[0] + b[0],
	a[1] + b[1],
	a[2] + b[2]
];
const scale = (a, s) => [
	a[0] * s,
	a[1] * s,
	a[2] * s
];
const cross = (a, b) => [
	a[1] * b[2] - a[2] * b[1],
	a[2] * b[0] - a[0] * b[2],
	a[0] * b[1] - a[1] * b[0]
];
const norm = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => {
	const n = norm(a);
	return n < 1e-12 ? [
		1,
		0,
		0
	] : [
		a[0] / n,
		a[1] / n,
		a[2] / n
	];
};
const smoothstep = (x) => {
	const c = Math.min(1, Math.max(0, x));
	return c * c * (3 - 2 * c);
};
function rotateVec(q, v) {
	const [w, x, y, z] = q;
	const t = scale(cross([
		x,
		y,
		z
	], v), 2);
	return add(add(v, scale(t, w)), cross([
		x,
		y,
		z
	], t));
}
function yawQuat(q) {
	const yaw = Math.atan2(2 * (q[0] * q[3] + q[1] * q[2]), 1 - 2 * (q[2] * q[2] + q[3] * q[3]));
	return [
		Math.cos(yaw / 2),
		0,
		0,
		Math.sin(yaw / 2)
	];
}
function lookAtQuat(position, target, up = [
	0,
	0,
	1
]) {
	const f = unit(sub(target, position));
	let left = cross(up, f);
	if (norm(left) < 1e-6) left = cross(Math.abs(f[0]) < .9 ? [
		1,
		0,
		0
	] : [
		0,
		1,
		0
	], f);
	left = unit(left);
	const u = cross(f, left);
	const m00 = f[0], m10 = f[1], m20 = f[2];
	const m01 = left[0], m11 = left[1], m21 = left[2];
	const m02 = u[0], m12 = u[1], m22 = u[2];
	const trace = m00 + m11 + m22;
	let q;
	if (trace > 0) {
		const s = .5 / Math.sqrt(trace + 1);
		q = [
			.25 / s,
			(m21 - m12) * s,
			(m02 - m20) * s,
			(m10 - m01) * s
		];
	} else if (m00 > m11 && m00 > m22) {
		const s = 2 * Math.sqrt(1 + m00 - m11 - m22);
		q = [
			(m21 - m12) / s,
			.25 * s,
			(m01 + m10) / s,
			(m02 + m20) / s
		];
	} else if (m11 > m22) {
		const s = 2 * Math.sqrt(1 + m11 - m00 - m22);
		q = [
			(m02 - m20) / s,
			(m01 + m10) / s,
			.25 * s,
			(m12 + m21) / s
		];
	} else {
		const s = 2 * Math.sqrt(1 + m22 - m00 - m11);
		q = [
			(m10 - m01) / s,
			(m02 + m20) / s,
			(m12 + m21) / s,
			.25 * s
		];
	}
	return normalizeQuat(q);
}
function catmullRomCentripetal(p0, p1, p2, p3, u) {
	const knot = (a, b) => Math.max(Math.sqrt(dist3(a, b)), 1e-4);
	const t0 = 0;
	const t1 = t0 + knot(p0, p1);
	const t2 = t1 + knot(p1, p2);
	const t3 = t2 + knot(p2, p3);
	const t = lerp(t1, t2, u);
	const mix = (a, b, ta, tb) => lerp3(a, b, (t - ta) / (tb - ta));
	const a1 = mix(p0, p1, t0, t1);
	const a2 = mix(p1, p2, t1, t2);
	const a3 = mix(p2, p3, t2, t3);
	return mix(mix(a1, a2, t0, t2), mix(a2, a3, t1, t3), t1, t2);
}
function splinePosition(times, points, t) {
	const n = points.length;
	if (n === 1 || t <= times[0]) return points[0];
	if (t >= times[n - 1]) return points[n - 1];
	let i = 0;
	while (i < n - 2 && times[i + 1] <= t) i++;
	const p0 = i === 0 ? sub(scale(points[0], 2), points[1]) : points[i - 1];
	const p3 = i + 2 >= n ? sub(scale(points[n - 1], 2), points[n - 2]) : points[i + 2];
	const u = (t - times[i]) / (times[i + 1] - times[i]);
	return catmullRomCentripetal(p0, points[i], points[i + 1], p3, u);
}
function springStep(s, goal, omega, dt) {
	const e = Math.exp(-omega * dt);
	const x = [
		0,
		0,
		0
	];
	const v = [
		0,
		0,
		0
	];
	for (let a = 0; a < 3; a++) {
		const delta = s.x[a] - goal[a];
		const temp = (s.v[a] + omega * delta) * dt;
		x[a] = goal[a] + (delta + temp) * e;
		v[a] = (s.v[a] - omega * temp) * e;
	}
	return {
		x,
		v
	};
}
var FollowIntegrator = class {
	params;
	resolve;
	shotStart;
	cacheK = -1;
	cachePos = null;
	cacheLook = null;
	constructor(params, resolve, shotStart) {
		this.params = params;
		this.resolve = resolve;
		this.shotStart = shotStart;
	}
	goals(t) {
		const pose = this.resolve(this.params.target, t);
		if (pose === null) return null;
		const frame = (this.params.offsetFrame ?? "target-local") === "target-local" ? yawQuat(pose.rotation) : [
			1,
			0,
			0,
			0
		];
		const place = (o) => add(pose.translation, rotateVec(frame, o));
		return {
			position: place(this.params.offset),
			look: place(this.params.lookAtOffset ?? [
				0,
				0,
				0
			])
		};
	}
	at(t) {
		const preroll = this.params.preroll ?? 1;
		const t0 = this.shotStart - preroll;
		const wp = this.params.positionOmega ?? 3;
		const wl = this.params.lookAtOmega ?? 5;
		const steps = Math.max(0, Math.floor((t - t0) / FOLLOW_SUBSTEP + 1e-9));
		let k = 0;
		let pos;
		let look;
		if (this.cacheK >= 0 && this.cacheK <= steps && this.cachePos && this.cacheLook) {
			k = this.cacheK;
			pos = this.cachePos;
			look = this.cacheLook;
		} else {
			const g = this.goals(t0);
			if (g === null) throw new Error(`follow target "${this.params.target}" is not present at t=${t0.toFixed(3)}`);
			pos = {
				x: g.position,
				v: [
					0,
					0,
					0
				]
			};
			look = {
				x: g.look,
				v: [
					0,
					0,
					0
				]
			};
		}
		for (; k < steps; k++) {
			const g = this.goals(t0 + k * FOLLOW_SUBSTEP);
			if (g !== null) {
				pos = springStep(pos, g.position, wp, FOLLOW_SUBSTEP);
				look = springStep(look, g.look, wl, FOLLOW_SUBSTEP);
			}
		}
		this.cacheK = steps;
		this.cachePos = pos;
		this.cacheLook = look;
		const rest = t - (t0 + steps * FOLLOW_SUBSTEP);
		if (rest > 1e-12) {
			const g = this.goals(t0 + steps * FOLLOW_SUBSTEP);
			if (g !== null) return {
				position: springStep(pos, g.position, wp, rest).x,
				look: springStep(look, g.look, wl, rest).x
			};
		}
		return {
			position: pos.x,
			look: look.x
		};
	}
};
function validateShot(shot) {
	const errors = [];
	const isVec = (v) => Array.isArray(v) && v.length === 3 && v.every((x) => Number.isFinite(x));
	const isTarget = (v) => isVec(v) || typeof v === "object" && v !== null && typeof v.entity === "string";
	const modes = [
		"static",
		"dolly",
		"orbit",
		"follow",
		"crane"
	];
	if (!modes.includes(shot.mode)) {
		errors.push({
			path: "mode",
			message: `mode must be one of ${modes.join(", ")}`
		});
		return errors;
	}
	if (shot.fov !== void 0 && !(shot.fov > 1 && shot.fov < 150)) errors.push({
		path: "fov",
		message: "fov must be between 1 and 150 degrees (vertical)"
	});
	if (shot.mode === "orbit") {
		const o = shot.orbit;
		if (!o) errors.push({
			path: "orbit",
			message: "orbit mode needs an `orbit` object"
		});
		else {
			if (!isTarget(o.center)) errors.push({
				path: "orbit.center",
				message: "center must be [x,y,z] or {entity, offset?}"
			});
			if (!(o.radius > 0)) errors.push({
				path: "orbit.radius",
				message: "radius must be > 0 (meters)"
			});
			if (!Number.isFinite(o.height)) errors.push({
				path: "orbit.height",
				message: "height must be a number (meters)"
			});
			if (!Number.isFinite(o.angularSpeed)) errors.push({
				path: "orbit.angularSpeed",
				message: "angularSpeed must be a number (rad/s)"
			});
		}
	} else if (shot.mode === "follow") {
		const f = shot.follow;
		if (!f) errors.push({
			path: "follow",
			message: "follow mode needs a `follow` object"
		});
		else {
			if (typeof f.target !== "string") errors.push({
				path: "follow.target",
				message: "target must be an entity id"
			});
			if (!isVec(f.offset)) errors.push({
				path: "follow.offset",
				message: "offset must be [x,y,z] (meters)"
			});
			if (f.positionOmega !== void 0 && !(f.positionOmega > 0)) errors.push({
				path: "follow.positionOmega",
				message: "must be > 0 (rad/s)"
			});
			if (f.lookAtOmega !== void 0 && !(f.lookAtOmega > 0)) errors.push({
				path: "follow.lookAtOmega",
				message: "must be > 0 (rad/s)"
			});
			if (f.preroll !== void 0 && !(f.preroll >= 0)) errors.push({
				path: "follow.preroll",
				message: "must be >= 0 (s)"
			});
		}
	} else {
		const k = shot.keyframes;
		const min = shot.mode === "static" ? 1 : 2;
		if (!k || k.length < min) errors.push({
			path: "keyframes",
			message: `${shot.mode} needs at least ${min} keyframe(s)`
		});
		else {
			k.forEach((kf, i) => {
				if (!Number.isFinite(kf.t)) errors.push({
					path: `keyframes[${i}].t`,
					message: "t must be a number (replay seconds)"
				});
				if (!isVec(kf.position)) errors.push({
					path: `keyframes[${i}].position`,
					message: "position must be [x,y,z] (meters)"
				});
				if (kf.rotation === void 0 && kf.lookAt === void 0) errors.push({
					path: `keyframes[${i}]`,
					message: "give either `rotation` [w,x,y,z] or `lookAt`"
				});
				if (kf.lookAt !== void 0 && !isTarget(kf.lookAt)) errors.push({
					path: `keyframes[${i}].lookAt`,
					message: "lookAt must be [x,y,z] or {entity, offset?}"
				});
				if (kf.rotation !== void 0 && !(Array.isArray(kf.rotation) && kf.rotation.length === 4 && kf.rotation.every(Number.isFinite))) errors.push({
					path: `keyframes[${i}].rotation`,
					message: "rotation must be [w,x,y,z]"
				});
				if (kf.fov !== void 0 && !(kf.fov > 1 && kf.fov < 150)) errors.push({
					path: `keyframes[${i}].fov`,
					message: "fov must be between 1 and 150"
				});
			});
			if (k && new Set(k.map((x) => x.t)).size !== k.length) errors.push({
				path: "keyframes",
				message: "keyframe times must be distinct"
			});
		}
	}
	return errors;
}
function shotEntityRefs(shot) {
	const ids = [];
	const add = (t) => {
		if (t && !Array.isArray(t)) ids.push(t.entity);
	};
	shot.keyframes?.forEach((k) => add(k.lookAt));
	if (shot.orbit) add(shot.orbit.center);
	if (shot.follow) ids.push(shot.follow.target);
	return ids;
}
var ShotEvaluator = class {
	shot;
	resolve;
	follow = null;
	keyframes;
	start;
	fovDefault;
	up;
	constructor(shot, resolve, replayStart) {
		this.shot = shot;
		this.resolve = resolve;
		const errors = validateShot(shot);
		if (errors.length > 0) throw new Error(errors.map((e) => `${e.path}: ${e.message}`).join("; "));
		this.keyframes = [...shot.keyframes ?? []].sort((a, b) => a.t - b.t);
		this.start = shot.startTime ?? replayStart;
		this.fovDefault = shot.fov ?? 50;
		this.up = shot.up ?? [
			0,
			0,
			1
		];
		if (shot.mode === "follow") this.follow = new FollowIntegrator(shot.follow, resolve, this.start);
	}
	targetPoint(target, t) {
		if (Array.isArray(target)) return target;
		const pose = this.resolve(target.entity, t);
		if (pose === null) throw new Error(`entity "${target.entity}" is not present at t=${t.toFixed(3)}`);
		return add(pose.translation, target.offset ?? [
			0,
			0,
			0
		]);
	}
	stateAt(t) {
		switch (this.shot.mode) {
			case "static": return this.keyframed(t, true);
			case "dolly": return this.keyframed(t, false);
			case "crane": {
				const t0 = this.keyframes[0].t;
				const t1 = this.keyframes[this.keyframes.length - 1].t;
				const eased = t1 > t0 ? t0 + smoothstep((t - t0) / (t1 - t0)) * (t1 - t0) : t0;
				return this.keyframed(eased, false, t);
			}
			case "orbit": return this.orbit(t);
			case "follow": return this.followState(t);
		}
	}
	keyframed(t, hold, aimT = t) {
		const k = this.keyframes;
		const first = k[0];
		const position = hold || k.length === 1 ? first.position : splinePosition(k.map((x) => x.t), k.map((x) => x.position), t);
		let i = 0;
		if (!hold) while (i < k.length - 2 && k[i + 1].t <= t) i++;
		const a = k[hold ? 0 : i];
		const b = k[hold ? 0 : Math.min(i + 1, k.length - 1)];
		const u = hold || b.t === a.t ? 0 : Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
		const fov = lerp(a.fov ?? this.fovDefault, b.fov ?? this.fovDefault, smoothstep(u));
		let rotation;
		if (a.lookAt !== void 0 && b.lookAt !== void 0) rotation = lookAtQuat(position, lerp3(this.targetPoint(a.lookAt, aimT), this.targetPoint(b.lookAt, aimT), u), this.up);
		else rotation = slerp(this.keyRotation(a, aimT), this.keyRotation(b, aimT), u);
		return {
			position,
			rotation,
			fov
		};
	}
	keyRotation(kf, t) {
		if (kf.rotation) return normalizeQuat(kf.rotation);
		return lookAtQuat(kf.position, this.targetPoint(kf.lookAt, t), this.up);
	}
	orbit(t) {
		const o = this.shot.orbit;
		const center = this.targetPoint(o.center, t);
		const angle = (o.startAngle ?? 0) + o.angularSpeed * (t - this.start);
		const position = [
			center[0] + o.radius * Math.cos(angle),
			center[1] + o.radius * Math.sin(angle),
			center[2] + o.height
		];
		return {
			position,
			rotation: lookAtQuat(position, add(center, o.lookAtOffset ?? [
				0,
				0,
				0
			]), this.up),
			fov: this.fovDefault
		};
	}
	followState(t) {
		const { position, look } = this.follow.at(t);
		return {
			position,
			rotation: lookAtQuat(position, look, this.up),
			fov: this.fovDefault
		};
	}
};
//#endregion
//#region src/shared/cinematic/PieceTracker.ts
const DEFAULT_TRACKER_OPTIONS = {
	maxSpeed: 30,
	minGate: .05,
	maxGate: .75,
	ambiguityRatio: 1.5,
	ambiguityMargin: .02
};
function associate(predicted, next, gate, opts) {
	const n0 = predicted.length;
	const match = new Int32Array(n0).fill(-1);
	const candidates = [];
	const bestForI = new Float64Array(n0).fill(Infinity);
	const secondForI = new Float64Array(n0).fill(Infinity);
	const bestForJ = new Float64Array(next.length).fill(Infinity);
	const secondForJ = new Float64Array(next.length).fill(Infinity);
	for (let i = 0; i < n0; i++) {
		if (!isFinite3(predicted[i])) continue;
		for (let j = 0; j < next.length; j++) {
			if (!isFinite3(next[j])) continue;
			const cost = dist3(predicted[i], next[j]);
			if (cost > gate) continue;
			candidates.push({
				i,
				j,
				cost
			});
			if (cost < bestForI[i]) {
				secondForI[i] = bestForI[i];
				bestForI[i] = cost;
			} else if (cost < secondForI[i]) secondForI[i] = cost;
			if (cost < bestForJ[j]) {
				secondForJ[j] = bestForJ[j];
				bestForJ[j] = cost;
			} else if (cost < secondForJ[j]) secondForJ[j] = cost;
		}
	}
	candidates.sort((a, b) => a.cost - b.cost || a.i - b.i || a.j - b.j);
	const takenJ = new Uint8Array(next.length);
	const threshold = (best) => Math.max(opts.ambiguityRatio * best, best + opts.ambiguityMargin);
	for (const c of candidates) {
		if (match[c.i] !== -1 || takenJ[c.j]) continue;
		const ambiguous = secondForI[c.i] < threshold(c.cost) || secondForJ[c.j] < threshold(c.cost);
		takenJ[c.j] = 1;
		if (!ambiguous) match[c.i] = c.j;
	}
	return match;
}
var PieceTracker = class {
	stable;
	opts;
	positions = [];
	times = [];
	matches = [];
	ids = [];
	nextId = 0;
	seen = /* @__PURE__ */ new Map();
	constructor(stable, opts = DEFAULT_TRACKER_OPTIONS) {
		this.stable = stable;
		this.opts = opts;
	}
	get sampleCount() {
		return this.positions.length;
	}
	addSample(time, positions) {
		const k = this.positions.length;
		this.positions.push(positions);
		this.times.push(time);
		let ids;
		if (k === 0) ids = positions.map(() => this.nextId++);
		else if (this.stable) {
			this.matches.push(Int32Array.from(this.positions[k - 1].map((_, i) => i < positions.length ? i : -1)));
			ids = positions.map((_, j) => j);
			this.nextId = Math.max(this.nextId, positions.length);
		} else {
			const match = this.computeMatch(k - 1);
			this.matches.push(match);
			ids = new Array(positions.length).fill(-1);
			match.forEach((j, i) => {
				if (j >= 0) ids[j] = this.ids[k - 1][i];
			});
			for (let j = 0; j < ids.length; j++) if (ids[j] === -1) ids[j] = this.nextId++;
		}
		this.ids.push(ids);
		ids.forEach((id) => {
			const entry = this.seen.get(id);
			if (entry === void 0) this.seen.set(id, [k, k]);
			else entry[1] = k;
		});
	}
	matchFor(k) {
		return this.matches[k];
	}
	idsFor(k) {
		return this.ids[k];
	}
	lifetime(id) {
		return this.seen.get(id);
	}
	trackIds() {
		return [...this.seen.keys()];
	}
	computeMatch(k) {
		const p0 = this.positions[k];
		const p1 = this.positions[k + 1];
		const dt = Math.max(1e-6, this.times[k + 1] - this.times[k]);
		const gate = Math.min(this.opts.maxGate, Math.max(this.opts.minGate, this.opts.maxSpeed * dt));
		const inverse = new Int32Array(p0.length).fill(-1);
		if (k > 0) this.matches[k - 1].forEach((j, i) => j >= 0 ? inverse[j] = i : 0);
		const dtPrev = k > 0 ? Math.max(1e-6, this.times[k] - this.times[k - 1]) : 1;
		return associate(p0.map((p, i) => {
			const prev = inverse[i] >= 0 ? this.positions[k - 1][inverse[i]] : null;
			if (prev === null || !isFinite3(p) || !isFinite3(prev)) return p;
			let v = [
				(p[0] - prev[0]) / dtPrev,
				(p[1] - prev[1]) / dtPrev,
				(p[2] - prev[2]) / dtPrev
			];
			const speed = Math.hypot(v[0], v[1], v[2]);
			if (speed > this.opts.maxSpeed) v = [
				0,
				0,
				0
			].map((_, a) => v[a] * this.opts.maxSpeed / speed);
			return [
				p[0] + v[0] * dt,
				p[1] + v[1] * dt,
				p[2] + v[2] * dt
			];
		}), p1, gate, this.opts);
	}
};
//#endregion
//#region src/shared/cinematic/ReplaySource.ts
const DEFAULT_INTERPOLATION = {
	maxRobotSpeed: 25,
	tracker: DEFAULT_TRACKER_OPTIONS
};
function isParked(pose) {
	const t = pose.translation;
	return !isFinite3(t) || Math.abs(t[0]) > 1e3 || Math.abs(t[1]) > 1e3 || t[2] < -100;
}
const ROBOT_LIKE = new Set(["robot", "ghost"]);
var InterpolatingReplaySource = class {
	provider;
	options;
	startTime;
	endTime;
	duration;
	frame;
	sampleTimes;
	rawCache = /* @__PURE__ */ new Map();
	trackers = /* @__PURE__ */ new Map();
	entityTable = null;
	constructor(provider, options = DEFAULT_INTERPOLATION) {
		this.provider = provider;
		this.options = options;
		const times = provider.times;
		this.sampleTimes = times;
		if (times.length === 0) throw new Error("ReplaySource needs at least one sample time");
		this.startTime = times[0];
		this.endTime = times[times.length - 1];
		this.duration = this.endTime - this.startTime;
		const first = this.raw(0);
		this.frame = {
			field: first.field,
			coordinateSystem: first.coordinateSystem
		};
	}
	raw(k) {
		let command = this.rawCache.get(k);
		if (command !== void 0) {
			this.rawCache.delete(k);
			this.rawCache.set(k, command);
			return command;
		}
		command = this.provider.commandAt(this.provider.times[k]);
		this.rawCache.set(k, command);
		if (this.rawCache.size > 16) this.rawCache.delete(this.rawCache.keys().next().value);
		return command;
	}
	indexAt(t) {
		const times = this.provider.times;
		let lo = 0;
		let hi = times.length - 1;
		while (lo < hi) {
			const mid = lo + hi + 1 >> 1;
			if (times[mid] <= t) lo = mid;
			else hi = mid - 1;
		}
		return lo;
	}
	piecePositions(command, objIndex) {
		const obj = command.objects[objIndex];
		return obj !== void 0 && obj.type === "gamePiece" ? obj.poses.map((p) => p.pose.translation) : [];
	}
	trackerFor(objIndex, k) {
		let tracker = this.trackers.get(objIndex);
		if (tracker === void 0) {
			const obj = this.raw(0).objects[objIndex];
			tracker = new PieceTracker(obj.stableIds === true, this.options.tracker);
			this.trackers.set(objIndex, tracker);
		}
		const last = Math.min(k + 1, this.provider.times.length - 1);
		while (tracker.sampleCount <= last) {
			const i = tracker.sampleCount;
			tracker.addSample(this.provider.times[i], this.piecePositions(this.raw(i), objIndex));
		}
		return tracker;
	}
	entityId(command, objIndex, poseIndex, trackId) {
		const obj = command.objects[objIndex];
		const ordinal = command.objects.slice(0, objIndex).filter((o) => o.type === obj.type).length;
		switch (obj.type) {
			case "robot":
			case "ghost": return obj.poses.length > 1 ? `${obj.type}.${ordinal}.${poseIndex}` : `${obj.type}.${ordinal}`;
			case "gamePiece": return `piece.${ordinal}.${trackId}`;
			default: return `${obj.type}.${ordinal}.${poseIndex}`;
		}
	}
	sample(t) {
		t = Math.min(this.endTime, Math.max(this.startTime, t));
		const k = this.indexAt(t);
		const times = this.provider.times;
		const c0 = this.raw(k);
		const hasNext = k + 1 < times.length;
		const alpha = hasNext && t > times[k] ? (t - times[k]) / (times[k + 1] - times[k]) : 0;
		const dt = hasNext ? times[k + 1] - times[k] : 1;
		const c1 = alpha > 0 ? this.raw(k + 1) : c0;
		const entityIds = [];
		const objects = c0.objects.map((obj0, objIndex) => {
			const obj1 = c1.objects[objIndex];
			const sameKind = obj1 !== void 0 && obj1.type === obj0.type;
			if (obj0.type === "gamePiece") {
				const tracker = this.trackerFor(objIndex, k);
				const trackIds = tracker.idsFor(k);
				entityIds.push(obj0.poses.map((_, i) => this.entityId(c0, objIndex, i, trackIds[i])));
				if (alpha === 0 || !sameKind) return {
					...obj0,
					time: t
				};
				const match = tracker.matchFor(k);
				const next = obj1.poses;
				return {
					...obj0,
					time: t,
					poses: obj0.poses.map((p, i) => {
						const j = match[i];
						if (j < 0 || j >= next.length) return p;
						return this.blendPose(p, next[j], alpha, dt, this.options.tracker.maxSpeed);
					})
				};
			}
			entityIds.push(obj0.poses.map((_, i) => this.entityId(c0, objIndex, i, i)));
			if (alpha === 0 || !sameKind) return obj0;
			return this.blendObject(obj0, obj1, alpha, dt);
		});
		const cameraOverride = alpha > 0 && c0.cameraOverride !== null && c1.cameraOverride !== null ? this.blendPose(c0.cameraOverride, c1.cameraOverride, alpha, dt, this.options.maxRobotSpeed) : c0.cameraOverride;
		return {
			time: t,
			command: {
				...c0,
				objects,
				cameraOverride
			},
			entityIds
		};
	}
	blendPose(a, b, alpha, dt, maxSpeed) {
		const ta = a.pose.translation;
		const tb = b.pose.translation;
		if (!isFinite3(ta) || !isFinite3(tb) || isParked(a.pose) || isParked(b.pose)) return a;
		if (dist3(ta, tb) > Math.max(.05, maxSpeed * dt)) return a;
		return {
			pose: {
				translation: lerp3(ta, tb, alpha),
				rotation: slerp(a.pose.rotation, b.pose.rotation, alpha)
			},
			annotation: a.annotation
		};
	}
	blendList(a, b, alpha, dt, maxSpeed) {
		if (a.length !== b.length) return a;
		return a.map((p, i) => this.blendPose(p, b[i], alpha, dt, maxSpeed));
	}
	blendMechanism(a, b, alpha) {
		if (a === null || b === null || a.lines.length !== b.lines.length) return a;
		const lines = a.lines.map((la, i) => {
			const lb = b.lines[i];
			if (la.color !== lb.color) return la;
			return {
				...la,
				start: [lerp(la.start[0], lb.start[0], alpha), lerp(la.start[1], lb.start[1], alpha)],
				end: [lerp(la.end[0], lb.end[0], alpha), lerp(la.end[1], lb.end[1], alpha)],
				weight: lerp(la.weight, lb.weight, alpha)
			};
		});
		return {
			...a,
			lines
		};
	}
	blendObject(a, b, alpha, dt) {
		const speed = this.options.maxRobotSpeed;
		if (ROBOT_LIKE.has(a.type) && "mechanisms" in a && "mechanisms" in b) return {
			...a,
			poses: this.blendList(a.poses, b.poses, alpha, dt, speed),
			components: this.blendList(a.components, b.components, alpha, dt, speed),
			mechanisms: {
				xz: this.blendMechanism(a.mechanisms.xz, b.mechanisms.xz, alpha),
				yz: this.blendMechanism(a.mechanisms.yz, b.mechanisms.yz, alpha)
			}
		};
		if (a.type === "axes" || a.type === "cone") return {
			...a,
			poses: this.blendList(a.poses, b.poses, alpha, dt, speed)
		};
		return a;
	}
	entities() {
		if (this.entityTable !== null) return this.entityTable;
		const times = this.provider.times;
		const table = /* @__PURE__ */ new Map();
		const last = times.length - 1;
		const first = this.raw(0);
		const addObject = (command, objIndex, k) => {
			const obj = command.objects[objIndex];
			if (obj.type !== "robot" && obj.type !== "ghost") return;
			obj.poses.forEach((_, i) => {
				const id = this.entityId(command, objIndex, i, i);
				const group = obj.model;
				const existing = table.get(id);
				if (existing === void 0) table.set(id, {
					id,
					type: obj.type,
					name: group,
					group,
					firstTime: times[k],
					lastTime: times[k]
				});
				else existing.lastTime = times[k];
			});
		};
		[0, last].forEach((k) => {
			const command = this.raw(k);
			command.objects.forEach((_, objIndex) => addObject(command, objIndex, k));
		});
		first.objects.forEach((obj, objIndex) => {
			if (obj.type !== "gamePiece") return;
			const tracker = this.trackerFor(objIndex, last);
			tracker.trackIds().forEach((trackId) => {
				const [k0, k1] = tracker.lifetime(trackId);
				const id = this.entityId(first, objIndex, 0, trackId);
				table.set(id, {
					id,
					type: "gamePiece",
					name: `${obj.variant} #${trackId}`,
					group: obj.variant,
					firstTime: times[k0],
					lastTime: times[k1]
				});
			});
		});
		this.entityTable = [...table.values()].sort((a, b) => a.id < b.id ? -1 : 1);
		return this.entityTable;
	}
	entityStates(t) {
		const sample = this.sample(t);
		const info = new Map(this.entities().map((e) => [e.id, e]));
		const out = [];
		sample.command.objects.forEach((obj, objIndex) => {
			if (obj.type === "aprilTagBuiltIn" || obj.type === "trajectory" || obj.type === "heatmap") return;
			obj.poses.forEach((p, i) => {
				const id = sample.entityIds[objIndex][i];
				const entity = id === null ? void 0 : info.get(id);
				if (entity === void 0) return;
				out.push({
					...entity,
					pose: obj.type === "gamePiece" && isParked(p.pose) ? null : p.pose
				});
			});
		});
		return out;
	}
	entityPose(id, t) {
		const sample = this.sample(t);
		for (let o = 0; o < sample.entityIds.length; o++) {
			const i = sample.entityIds[o].indexOf(id);
			if (i < 0) continue;
			const obj = sample.command.objects[o];
			const pose = obj.poses[i].pose;
			return obj.type === "gamePiece" && isParked(pose) ? null : pose;
		}
		return null;
	}
};
//#endregion
//#region src/hub/cinematic/RlogReplaySource.ts
function sampleTimesForKeys(keys) {
	const wanted = new Set(keys);
	const fieldKeys = window.log.getFieldKeys().filter((fieldKey) => wanted.has(fieldKey) || keys.some((key) => fieldKey.startsWith(key + "/")));
	return window.log.getTimestamps(fieldKeys);
}
function makeRlogReplaySource(controller) {
	let times = sampleTimesForKeys(controller.getReplayKeys());
	if (times.length === 0) times = [...window.log.getTimestampRange()];
	return new InterpolatingReplaySource({
		times,
		commandAt: (t) => controller.getCommand(t)
	});
}
//#endregion
//#region src/hub/cinematic/CinematicHub.ts
var CinematicError = class extends Error {
	code;
	details;
	constructor(code, message, details) {
		super(message);
		this.code = code;
		this.details = details;
	}
};
let session = null;
const evaluators = /* @__PURE__ */ new Map();
function findController() {
	const controllers = window.tabs.findControllers(TabType_default.Field3d);
	if (controllers.length === 0) throw new CinematicError("no_field_tab", "Open a log and add a 3D Field tab (File > Open, then Tabs > 3D Field) first.");
	return controllers[0];
}
function getSession() {
	const controller = findController();
	const range = window.log.getTimestampRange();
	const key = [
		controller.UUID,
		JSON.stringify(controller.getReplayKeys()),
		range[0],
		range[1],
		window.log.getFieldCount()
	].join("|");
	if (session === null || session.key !== key) {
		if (window.log.getFieldCount() === 0) throw new CinematicError("no_replay", "No log is open.");
		session = {
			controller,
			replay: makeRlogReplaySource(controller),
			key
		};
		evaluators.clear();
	}
	return session;
}
function checkTime(replay, t, what = "t") {
	if (!Number.isFinite(t) || t < replay.startTime - 1e-9 || t > replay.endTime + 1e-9) throw new CinematicError("t_out_of_range", `${what}=${t} is outside the replay [${replay.startTime}, ${replay.endTime}] seconds`, {
		min: replay.startTime,
		max: replay.endTime
	});
}
function evaluatorFor(replay, shot) {
	const errors = validateShot(shot);
	if (errors.length > 0) throw new CinematicError("invalid_shot", errors.map((e) => `${e.path}: ${e.message}`).join("; "), errors);
	const known = new Set(replay.entities().map((e) => e.id));
	const missing = shotEntityRefs(shot).filter((id) => !known.has(id));
	if (missing.length > 0) throw new CinematicError("unknown_entity", `Unknown entity id(s): ${missing.join(", ")}. Call get_scene for valid ids.`, { missing });
	const key = JSON.stringify(shot);
	let evaluator = evaluators.get(key);
	if (evaluator === void 0) {
		evaluator = new ShotEvaluator(shot, (id, t) => replay.entityPose(id, t), replay.startTime);
		evaluators.set(key, evaluator);
		if (evaluators.size > 8) evaluators.delete(evaluators.keys().next().value);
	}
	return evaluator;
}
function fieldInfo(replay) {
	const config = [...window.assets?.field3ds ?? [], ...BuiltIn3dFields].find((f) => f.id === replay.frame.field);
	const widthM = (config?.widthInches ?? 144) * .0254;
	const heightM = (config?.heightInches ?? 144) * .0254;
	const wall = replay.frame.coordinateSystem === "wall-alliance" || replay.frame.coordinateSystem === "wall-blue";
	return {
		id: replay.frame.field,
		isFTC: config?.isFTC ?? true,
		sizeMeters: [widthM, heightM],
		centerInLogFrame: wall ? [
			widthM / 2,
			heightM / 2,
			0
		] : [
			0,
			0,
			0
		]
	};
}
const COORDINATE_DOCS = {
	"center-red": "Origin at the field center, +X facing away from the red alliance wall, +Y to the left of +X (Systemcore).",
	"center-rotated": "Origin at the field center, +X facing to the right from the perspective of the red alliance wall (FTC traditional, 2024-2025 to 2026-2027).",
	"wall-blue": "Origin at the rightmost corner of the blue alliance wall, +X facing the red alliance wall (FRC 2023-2026).",
	"wall-alliance": "Origin at the rightmost corner of the robot's current alliance wall, +X facing the opposite alliance wall (FRC 2022)."
};
function scene(data) {
	const { replay } = getSession();
	const t = data.t ?? replay.startTime;
	checkTime(replay, t);
	return {
		startTime: replay.startTime,
		endTime: replay.endTime,
		duration: replay.duration,
		samples: (() => {
			const times = replay.sampleTimes;
			const gaps = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
			return {
				count: times.length,
				medianInterval: gaps[Math.floor(gaps.length / 2)] ?? 0,
				maxInterval: gaps[gaps.length - 1] ?? 0
			};
		})(),
		frame: {
			coordinateSystem: replay.frame.coordinateSystem,
			description: COORDINATE_DOCS[replay.frame.coordinateSystem] ?? replay.frame.coordinateSystem,
			units: {
				length: "meters",
				time: "seconds",
				angle: "radians",
				fov: "degrees (vertical)"
			},
			axes: "Right-handed, +Z up. Pose translation is [x, y, z] in the log's field frame.",
			quaternion: "[w, x, y, z] (w first)",
			cameraAxes: "Camera local +X forward, +Y left, +Z up (identity rotation looks along field +X)"
		},
		field: fieldInfo(replay),
		entities: replay.entityStates(t).map((e) => ({
			id: e.id,
			type: e.type,
			name: e.name,
			group: e.group,
			pose: e.pose === null ? null : {
				translation: e.pose.translation,
				rotation: e.pose.rotation
			},
			firstTime: e.firstTime,
			lastTime: e.lastTime
		})),
		t
	};
}
function sample(data) {
	const { replay } = getSession();
	const evaluator = evaluatorFor(replay, data.shot);
	return data.items.map((item) => ({
		t: item.t,
		subframes: item.subs.map((sub) => {
			checkTime(replay, sub.t, item.subs.length > 1 ? "subframe t" : "t");
			let camera;
			try {
				camera = evaluator.stateAt(sub.t);
			} catch (error) {
				throw new CinematicError("shot_failed", String(error.message));
			}
			return {
				command: replay.sample(sub.t).command,
				camera,
				weight: sub.weight
			};
		})
	}));
}
function preset(data) {
	const { replay } = getSession();
	const field = fieldInfo(replay);
	const params = {
		...data.params,
		start: data.params.start ?? replay.startTime
	};
	checkTime(replay, params.start, "start");
	if (params.target !== void 0 && !replay.entities().some((e) => e.id === params.target)) throw new CinematicError("unknown_entity", `Unknown entity id: ${params.target}. Call get_scene for valid ids.`);
	try {
		return resolvePreset(data.preset, params, {
			fieldCenter: field.centerInLogFrame,
			fieldSize: field.sizeMeters,
			entityPose: (id, t) => replay.entityPose(id, t)
		});
	} catch (error) {
		throw new CinematicError("invalid_preset", String(error.message));
	}
}
function record(data) {
	if (window.log.getFieldCount() === 0) throw new CinematicError("no_replay", "No log or live data is open, so there is nothing to record.");
	const before = recorder.get();
	if (data.action === "start") {
		if (before.recording) throw new CinematicError("already_recording", "Already recording. Call record_stop first.");
		recorder.start();
	} else if (data.action === "stop") {
		if (!before.recording) throw new CinematicError("not_recording", "Not recording. Call record_start first.");
		recorder.stop();
	}
	const state = recorder.get();
	return {
		recording: state.recording,
		start: state.start,
		end: state.end,
		duration: state.start !== null && state.end !== null ? state.end - state.start : null,
		live: window.selection.getCurrentLiveTime() !== null
	};
}
function liveLook(data) {
	const { replay, controller } = getSession();
	checkTime(replay, data.t);
	const camera = evaluatorFor(replay, data.shot).stateAt(data.t);
	const renderer = window.tabs.findRenderer(controller);
	if (renderer === null) throw new CinematicError("no_field_tab", "No renderer for the 3D Field tab");
	const index = window.tabs.getSelectedTab();
	window.selection.pause();
	window.selection.setSelectedTime(data.t);
	const applied = renderer.lookThroughCinematicPose(camera.position, camera.rotation, camera.fov);
	const robotOf = (c) => c.objects.find((o) => o.type === "robot")?.poses[0]?.pose;
	const diagnostics = {
		selectedTabType: window.tabs.getSelectedTabType(),
		field3dControllers: window.tabs.findControllers(TabType_default.Field3d).length,
		canvases: Array.from(document.querySelectorAll("canvas.field-3d-canvas")).map((c) => Math.round(c.getBoundingClientRect().width)),
		renderTime: window.selection.getRenderTime(),
		liveRobot: robotOf(controller.getCommand()),
		offlineRobot: robotOf(replay.sample(data.t).command),
		liveDrawnRobot: renderer.debugPrimaryRobot()
	};
	const rect = document.querySelector("canvas.field-3d-canvas").getBoundingClientRect();
	return {
		rect: {
			x: rect.x,
			y: rect.y,
			width: rect.width,
			height: rect.height
		},
		selectedTab: index,
		camera,
		applied,
		diagnostics
	};
}
function handleCinematicMessage(name, data) {
	const reply = (body) => window.sendMainMessage("cin-response", {
		requestId: data.requestId,
		...body
	});
	try {
		switch (name) {
			case "cin-scene": return reply({
				ok: true,
				result: scene(data)
			});
			case "cin-sample": return reply({
				ok: true,
				result: sample(data)
			});
			case "cin-record": return reply({
				ok: true,
				result: record(data)
			});
			case "cin-preset": return reply({
				ok: true,
				result: preset(data)
			});
			case "cin-live-look": return reply({
				ok: true,
				result: liveLook(data)
			});
			default: return reply({
				ok: false,
				error: {
					code: "unknown_message",
					message: name
				}
			});
		}
	} catch (error) {
		if (error instanceof CinematicError) reply({
			ok: false,
			error: {
				code: error.code,
				message: error.message,
				details: error.details
			}
		});
		else reply({
			ok: false,
			error: {
				code: "internal_error",
				message: String(error?.stack ?? error)
			}
		});
	}
}
let pending = null;
let pendingFields = [];
function queueRunForField(file, prefix, uuid, pane) {
	pendingFields = pendingFields.filter((entry) => !(entry.uuid === uuid && entry.pane === pane));
	pendingFields.push({
		file,
		prefix,
		uuid,
		pane
	});
}
async function fillQueuedFields(keys) {
	const ready = pendingFields.filter((entry) => entry.prefix === "" ? keys.length > 0 : keys.some((key) => key.startsWith(entry.prefix + "/")));
	if (ready.length === 0) return;
	pendingFields = pendingFields.filter((entry) => !ready.includes(entry));
	const states = await Promise.all(ready.map((entry) => stateForRun(entry.file, entry.prefix, keys)));
	const tabs = window.tabs.saveState();
	ready.forEach((entry, i) => {
		const panes = tabs.tabs.find((t) => t.controllerUUID === entry.uuid)?.controller?.panes;
		if (panes === void 0 || entry.pane < 0 || entry.pane >= panes.length) return;
		panes[entry.pane] = {
			title: baseName(entry.file),
			field3d: states[i]
		};
	});
	window.tabs.restoreState(tabs);
	const starts = ready.map((entry) => runStart(entry.prefix)).filter((t) => t !== null);
	if (starts.length > 0) window.selection.setSelectedTime(Math.min(...starts));
	window.selection.play();
}
function beginCompare(files, targetUuid = null) {
	const used = files.slice(0, 3);
	pending = {
		files: used,
		targetUuid
	};
	return used;
}
function baseName(file) {
	const parts = file.split(/[\\/]/);
	return parts[parts.length - 1].replace(/\.[^.]+$/, "");
}
function fieldExists(id) {
	return (window.assets?.field3ds ?? []).some((field) => field.id === id);
}
function ftcField(seasonStart) {
	const fields = (window.assets?.field3ds ?? []).filter((field) => field.isFTC);
	const year = (id) => Number(/(20\d{2})/.exec(id)?.[1] ?? -1);
	if (seasonStart !== void 0) {
		const match = fields.find((field) => year(field.id) === seasonStart);
		if (match !== void 0) return match.id;
	}
	return fields.reduce((best, field) => best === void 0 || year(field.id) > year(best.id) ? field : best, void 0)?.id;
}
function findRobotPose(prefix, keys) {
	const scored = [];
	for (const key of keys) {
		if (prefix !== "" && !key.startsWith(prefix + "/")) continue;
		const type = window.log.getStructuredType(key);
		if (type !== "Pose2d" && type !== "Pose3d") continue;
		const name = key.slice(prefix.length).toLowerCase();
		let score = type === "Pose2d" ? 1 : 0;
		if (/robot(pose)?$|\/pose$|odometry|estimated|fieldpose/.test(name)) score += 4;
		if (/robot/.test(name)) score += 2;
		if (/belief|target|ghost|setpoint|vision|camera|tag/.test(name)) score -= 3;
		scored.push({
			key,
			type,
			score
		});
	}
	scored.sort((a, b) => b.score - a.score || a.key.length - b.key.length);
	return scored.length > 0 ? {
		key: scored[0].key,
		type: scored[0].type
	} : null;
}
async function stateForRun(file, prefix, keys) {
	const P = (key) => applyKeyPrefix(prefix, key);
	const isBioBuzzSim = keys.includes(P("RealOutputs/Field/Robot")) && keys.includes(P("RealOutputs/Field/HiveRed"));
	const teamCad = (window.assets?.robots ?? []).some((robot) => robot.name === TEAM_CAD);
	if (isBioBuzzSim) try {
		const field3d = (await (await fetch(SIM_LAYOUT_URL)).json()).hubs[0].state.tabs.tabs.find((tab) => tab.type === TabType_default.Field3d);
		const controller = JSON.parse(JSON.stringify(field3d.controller));
		controller.sources.forEach((source) => {
			source.logKey = P(source.logKey);
			if ((source.type === "robot" || source.type === "ghost") && source.options.model === "BioBuzz CAD" && !teamCad) delete source.options.model;
		});
		controller.game = fieldExists("FTC:BioBuzz Sim Field") ? TIPPING_FIELD_ID : ftcField(2026);
		return controller;
	} catch (error) {
		console.error("Could not load the BioBuzz sim layout", error);
	}
	const sources = [];
	const pose = findRobotPose(prefix, keys);
	if (pose !== null) sources.push({
		type: "robot",
		logKey: pose.key,
		logType: pose.type,
		visible: true,
		options: teamCad ? { model: TEAM_CAD } : {}
	});
	const text = (file + " " + keys.slice(0, 400).join(" ")).toLowerCase();
	const game = ftcField(/decode|artifact|2025-?26/.test(text) ? 2025 : /biobuzz|pollen|hive|2026-?27/.test(text) ? 2026 : void 0);
	return {
		sources,
		...game !== void 0 ? { game } : {}
	};
}
function isReplaceable(controller) {
	return (controller?.panes ?? []).every((pane) => {
		const sources = pane.field3d?.sources ?? [];
		return sources.length === 0 || sources.every((source) => /^\/Log\d+\//.test(source.logKey));
	});
}
function runStart(prefix) {
	const leg = applyKeyPrefix(prefix, "RealOutputs/Auto/leg");
	if (window.log.getType(leg) === LoggableType_default.String) {
		const legs = window.log.getString(leg, -Infinity, Infinity);
		const index = legs?.values.findIndex((value) => value === "START") ?? -1;
		if (legs !== void 0 && index >= 0) return legs.timestamps[index];
	}
	return null;
}
async function maybeSetUpCompare() {
	const keys = window.log.getFieldKeys();
	if (pendingFields.length > 0) await fillQueuedFields(keys);
	if (pending === null) return;
	const files = pending.files;
	const targetUuid = pending.targetUuid;
	const prefixes = files.length > 1 ? files.map((_, i) => "/Log" + i.toString()) : [""];
	if (!prefixes.every((prefix) => prefix === "" ? keys.length > 0 : keys.some((k) => k.startsWith(prefix + "/")))) return;
	pending = null;
	const panes = [];
	for (let i = 0; i < files.length; i++) panes.push({
		title: baseName(files[i]),
		field3d: await stateForRun(files[i], prefixes[i], keys)
	});
	const state = window.tabs.saveState();
	const target = targetUuid === null ? -1 : state.tabs.findIndex((tab) => tab.controllerUUID === targetUuid);
	if (target >= 0) {
		state.tabs[target].controller.panes = panes;
		window.tabs.restoreState({
			selected: target,
			tabs: state.tabs
		});
		playFromStart(prefixes);
		return;
	}
	const kept = state.tabs.filter((tab) => tab.type !== TabType_default.MultiField || !isReplaceable(tab.controller));
	kept.push({
		type: TabType_default.MultiField,
		title: "Compare",
		controller: { panes },
		controllerUUID: createUUID(),
		renderer: null,
		controlsHeight: 96
	});
	window.tabs.restoreState({
		selected: kept.length - 1,
		tabs: kept
	});
	playFromStart(prefixes);
}
function playFromStart(prefixes) {
	const starts = prefixes.map((prefix) => runStart(prefix)).filter((t) => t !== null);
	window.selection.setSelectedTime(starts.length > 0 ? Math.min(...starts) : window.log.getTimestampRange()[0]);
	window.selection.play();
}
//#endregion
//#region src/hub/dataSources/HistoricalDataSource.ts
var HistoricalDataSource = class HistoricalDataSource {
	UUID = createUUID();
	WORKER_NAMES = {
		".rlog": "rlogWorker.js",
		".wpilog": "wpilogWorker.js",
		".wpilogxz": "wpilogWorker.js",
		".hoot": "wpilogWorker.js",
		".revlog": "wpilogWorker.js",
		".log": "roadRunnerWorker.js",
		".csv": "csvWorker.js",
		".dslog": "dsLogWorker.js",
		".dsevents": "dsLogWorker.js"
	};
	path = "";
	keyPrefix = "";
	mockProgress = 0;
	mockProgressActive = true;
	status = HistoricalDataSourceStatus.Waiting;
	statusCallback = null;
	progressCallback = null;
	refreshCallback = null;
	loadAllCallbacks = [];
	customError = null;
	log = null;
	worker = null;
	logIsPartial = false;
	finishedFields = /* @__PURE__ */ new Set();
	requestedFields = /* @__PURE__ */ new Set();
	fieldRequestInterval = null;
	lastRawRequestFields = /* @__PURE__ */ new Set();
	childSources = /* @__PURE__ */ new Map();
	openRaw(log, data, extension, keyPrefix, statusCallback, progressCallback, refreshCallback) {
		this.log = log;
		this.path = "child." + extension;
		this.keyPrefix = keyPrefix;
		this.statusCallback = statusCallback;
		this.progressCallback = progressCallback;
		this.refreshCallback = refreshCallback;
		this.setStatus(HistoricalDataSourceStatus.Reading);
		if ([
			"wpilog",
			"rlog",
			"csv",
			"log"
		].includes(extension)) setTimeout(() => {
			this.handleMainMessage({
				uuid: this.UUID,
				files: [data],
				error: null
			});
		}, 0);
		else window.sendMainMessage("historical-start-raw", {
			uuid: this.UUID,
			data,
			extension
		});
		this.fieldRequestInterval = window.setInterval(() => this.updateFieldRequest(), 50);
		let startTime = (/* @__PURE__ */ new Date()).getTime();
		let sendMockProgress = () => {
			if (this.mockProgressActive) {
				let time = ((/* @__PURE__ */ new Date()).getTime() - startTime) / 1e3;
				this.mockProgress = calcMockProgress(time);
				if (this.progressCallback !== null) this.progressCallback(this.mockProgress);
				window.requestAnimationFrame(sendMockProgress);
			}
		};
		window.requestAnimationFrame(sendMockProgress);
	}
	openFile(log, path, keyPrefix, statusCallback, progressCallback, refreshCallback) {
		this.log = log;
		this.path = path;
		this.keyPrefix = keyPrefix;
		this.statusCallback = statusCallback;
		this.progressCallback = progressCallback;
		this.refreshCallback = refreshCallback;
		if (this.path.endsWith(".dsevents")) this.path = this.path.slice(0, -8) + "dslog";
		this.setStatus(HistoricalDataSourceStatus.Reading);
		window.sendMainMessage("historical-start", {
			uuid: this.UUID,
			path: this.path
		});
		this.fieldRequestInterval = window.setInterval(() => this.updateFieldRequest(), 50);
		let startTime = (/* @__PURE__ */ new Date()).getTime();
		let sendMockProgress = () => {
			if (this.mockProgressActive) {
				let time = ((/* @__PURE__ */ new Date()).getTime() - startTime) / 1e3;
				this.mockProgress = calcMockProgress(time);
				if (this.progressCallback !== null) this.progressCallback(this.mockProgress);
				window.requestAnimationFrame(sendMockProgress);
			}
		};
		window.requestAnimationFrame(sendMockProgress);
	}
	stop() {
		this.setStatus(HistoricalDataSourceStatus.Stopped);
		this.childSources.forEach((source) => source.stop());
	}
	getCustomError() {
		return this.customError;
	}
	getLoadingFields() {
		let fields = new Set(this.requestedFields);
		this.childSources.forEach((childSource, key) => {
			if (childSource.status === HistoricalDataSourceStatus.Reading || childSource.status === HistoricalDataSourceStatus.DecodingInitial) fields.add(key);
			childSource.getLoadingFields().forEach((field) => fields.add(field));
		});
		return fields;
	}
	handleMainMessage(message) {
		if (message.uuid !== this.UUID) {
			this.childSources.forEach((child) => child.handleMainMessage(message));
			return;
		}
		if (this.status !== HistoricalDataSourceStatus.Reading) return;
		this.setStatus(HistoricalDataSourceStatus.DecodingInitial);
		this.customError = message.error;
		let fileContents = message.files;
		if (fileContents.every((buffer) => buffer === null)) {
			this.setStatus(HistoricalDataSourceStatus.Error);
			return;
		}
		let selectedWorkerName = null;
		Object.entries(this.WORKER_NAMES).forEach(([extension, workerName]) => {
			if (this.path.endsWith(extension)) selectedWorkerName = workerName;
		});
		if (selectedWorkerName === null) {
			this.setStatus(HistoricalDataSourceStatus.Error);
			return;
		}
		this.worker = new Worker("../bundles/" + selectedWorkerName, { type: "module" });
		let request = {
			type: "start",
			data: fileContents
		};
		this.worker.postMessage(request, fileContents.map((array) => array === null ? /* @__PURE__ */ new ArrayBuffer(0) : array.buffer));
		let offset = 0;
		this.worker.onmessage = (event) => {
			let message = event.data;
			switch (message.type) {
				case "progress":
					this.mockProgressActive = false;
					if (this.progressCallback !== null) this.progressCallback(scaleValue(message.value, [0, 1], [this.mockProgress, 1]));
					return;
				case "initial":
					if (this.log !== null) offset = this.log.mergeWith(Log.fromSerialized(message.log), this.keyPrefix);
					this.logIsPartial = message.isPartial;
					break;
				case "failed":
					this.setStatus(HistoricalDataSourceStatus.Error);
					return;
				case "fields":
					if (this.logIsPartial) message.fields.forEach((field) => {
						let key = applyKeyPrefix(this.keyPrefix, field.key);
						field.data.timestamps = field.data.timestamps.map((timestamp) => timestamp + offset);
						this.log?.setField(key, LogField.fromSerialized(field.data));
						if (field.generatedParent) this.log?.setGeneratedParent(key);
						this.requestedFields.delete(key);
						this.finishedFields.add(key);
						let extension = getChildLogExtension(this.log?.getWpilibType(key), this.log?.getStructuredType(key));
						if (extension !== null) {
							if (!this.childSources.has(key) && this.log) {
								let capturedLog = this.log;
								let rawData = capturedLog.getField(key)?.getRaw(-Infinity, Infinity);
								if (rawData) setTimeout(async () => {
									let totalLength = rawData.values.reduce((sum, arr) => sum + arr.length, 0);
									let concatenated = new Uint8Array(totalLength);
									let arrayOffset = 0;
									for (let i = 0; i < rawData.values.length; i++) {
										concatenated.set(rawData.values[i], arrayOffset);
										arrayOffset += rawData.values[i].length;
										if (i % 1e3 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
									}
									let childSource = new HistoricalDataSource();
									this.childSources.set(key, childSource);
									childSource.openRaw(capturedLog, concatenated, extension, key, (status) => {}, (progress) => {}, (hasNewFields) => {
										if (this.refreshCallback !== null) this.refreshCallback(hasNewFields);
									});
								}, 0);
							}
						}
					});
					break;
			}
			this.setStatus(this.requestedFields.size > 0 && this.logIsPartial ? HistoricalDataSourceStatus.DecodingField : HistoricalDataSourceStatus.Idle);
			if (this.refreshCallback !== null && this.log !== null && (this.requestedFields.size === 0 || !this.logIsPartial)) {
				this.refreshCallback(true);
				this.loadAllCallbacks.forEach((callback) => callback());
				this.loadAllCallbacks = [];
			}
		};
	}
	loadAllFields() {
		this.updateFieldRequest(true);
		if (this.requestedFields.size === 0) return new Promise((resolve) => resolve());
		else return new Promise((resolve) => {
			this.loadAllCallbacks.push(resolve);
		});
	}
	updateFieldRequest(loadEverything = false, forwardedRequests = null) {
		if ((this.status === HistoricalDataSourceStatus.Idle || this.status === HistoricalDataSourceStatus.DecodingField) && this.worker !== null && this.logIsPartial) {
			let requestFields = /* @__PURE__ */ new Set();
			if (!loadEverything) {
				window.tabs.getActiveFields().forEach((field) => requestFields.add(field));
				window.sidebar.getActiveFields().forEach((field) => requestFields.add(field));
				getURCLKeys(window.log).forEach((field) => requestFields.add(field));
				if (forwardedRequests) forwardedRequests.forEach((field) => requestFields.add(field));
			} else this.log?.getFieldKeys().forEach((key) => {
				requestFields.add(key);
			});
			if (!setsEqual(requestFields, this.lastRawRequestFields)) {
				this.lastRawRequestFields = new Set([...requestFields]);
				this.log?.getFieldKeys().forEach((key) => {
					if (isSchema(key)) requestFields.add(key);
					if (isChildLog(this.log?.getWpilibType(key), this.log?.getStructuredType(key))) requestFields.add(key);
				});
				[
					...ENABLED_KEYS,
					...AUTONOMOUS_KEYS,
					...UTILITY_KEYS,
					...ALLIANCE_KEYS,
					...DRIVER_STATION_KEYS,
					...SYSTEM_TIME_KEYS,
					...AKIT_TIMESTAMP_KEYS,
					...EVENT_KEYS,
					...MATCH_TYPE_KEYS,
					...MATCH_NUMBER_KEYS
				].forEach((key) => requestFields.add(key));
				requestFields.forEach((field) => {
					this.log?.getFieldKeys().forEach((existingField) => {
						if (this.log?.getType(existingField) === LoggableType_default.Empty) return;
						if (existingField === field || existingField.startsWith(field + "/") || field.startsWith(existingField + "/")) requestFields.add(existingField);
					});
				});
				let childRequests = /* @__PURE__ */ new Map();
				for (let childKey of this.childSources.keys()) childRequests.set(childKey, /* @__PURE__ */ new Set());
				requestFields.forEach((field) => {
					let isMergePrefixLocal = this.keyPrefix.length === 0 && isMergePrefix(field);
					let matchesPrefix = this.keyPrefix.length === 0 ? true : field.startsWith(this.keyPrefix + "/");
					if (this.requestedFields.has(field) || this.finishedFields.has(field) || this.log?.getField(field) === null || this.log?.isGenerated(field) || !matchesPrefix || isMergePrefixLocal) requestFields.delete(field);
					else for (let childKey of this.childSources.keys()) if (field.startsWith(childKey + "/")) {
						childRequests.get(childKey)?.add(field);
						requestFields.delete(field);
						break;
					}
				});
				for (let [childKey, childSource] of this.childSources.entries()) {
					let localChildRequests = /* @__PURE__ */ new Set();
					childRequests.get(childKey)?.forEach((field) => {
						localChildRequests.add(field.slice(childKey.length));
					});
					childSource.updateFieldRequest(loadEverything, localChildRequests);
				}
				let requestFieldsArray = Array.from(requestFields);
				requestFieldsArray = [...requestFieldsArray.filter((field) => isSchema(field) || field.includes("URCL/Raw/Aliases") || field.includes("URCL/Raw/Persistent") || isChildLog(this.log?.getWpilibType(field), this.log?.getStructuredType(field))), ...requestFieldsArray.filter((field) => !isSchema(field) && !field.includes("URCL/Raw/Aliases") && !field.includes("URCL/Raw/Persistent") && !isChildLog(this.log?.getWpilibType(field), this.log?.getStructuredType(field)))];
				requestFieldsArray.forEach((field) => {
					let request = {
						type: "parseField",
						key: field.slice(this.keyPrefix.length)
					};
					this.requestedFields.add(field);
					this.worker?.postMessage(request);
				});
				if (requestFieldsArray.length > 0 && this.refreshCallback !== null) this.refreshCallback(false);
			}
			this.setStatus(this.requestedFields.size > 0 ? HistoricalDataSourceStatus.DecodingField : HistoricalDataSourceStatus.Idle);
		}
	}
	setStatus(status) {
		if (status !== this.status && this.status !== HistoricalDataSourceStatus.Stopped) {
			this.status = status;
			if (this.status === HistoricalDataSourceStatus.Stopped || this.status === HistoricalDataSourceStatus.Error) {
				this.worker?.terminate();
				this.mockProgressActive = false;
				if (this.fieldRequestInterval !== null) window.clearInterval(this.fieldRequestInterval);
			}
			if (this.statusCallback !== null) this.statusCallback(status);
		}
	}
};
var HistoricalDataSourceStatus;
(function(HistoricalDataSourceStatus) {
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["Waiting"] = 0] = "Waiting";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["Reading"] = 1] = "Reading";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["DecodingInitial"] = 2] = "DecodingInitial";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["DecodingField"] = 3] = "DecodingField";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["Idle"] = 4] = "Idle";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["Error"] = 5] = "Error";
	HistoricalDataSourceStatus[HistoricalDataSourceStatus["Stopped"] = 6] = "Stopped";
})(HistoricalDataSourceStatus || (HistoricalDataSourceStatus = {}));
//#endregion
//#region src/hub/dataSources/PhoenixDiagnosticsSource.ts
var PhoenixDiagnosticsSource = class extends LiveDataSource {
	PORT = 1250;
	GET_DEVICES_PERIOD = 1e3;
	GET_DEVICES_TIMEOUT = 3e3;
	GET_SIGNALS_TIMEOUT = 3e3;
	PLOT_PERIOD = 50;
	PLOT_TIMEOUT = this.PLOT_PERIOD - 10;
	PLOT_RESOLUTION = this.PLOT_PERIOD;
	getDevicesInterval = null;
	plotInterval = null;
	deviceDescriptions = {};
	deviceSignals = {};
	liveStartRealTime = null;
	liveStartLogTime = null;
	connect(address, statusCallback, outputCallback) {
		super.connect(address, statusCallback, outputCallback);
		let getDevicesPeriodic = () => {
			this.getDevices().then((devices) => {
				let initialConnection = this.status !== LiveDataSourceStatus.Active;
				if (initialConnection) {
					this.log = new Log();
					this.deviceDescriptions = {};
					this.deviceSignals = {};
					this.liveStartRealTime = (/* @__PURE__ */ new Date()).getTime() / 1e3;
					this.liveStartLogTime = null;
				}
				this.setStatus(LiveDataSourceStatus.Active);
				devices.forEach((device) => {
					if (!device.IsPROApplication) return;
					let deviceName = this.getDeviceName(device);
					if (!(deviceName in this.deviceDescriptions)) this.deviceDescriptions[deviceName] = device;
					if (!(deviceName in this.deviceSignals)) this.deviceSignals[deviceName] = [];
					if (this.deviceSignals[deviceName].length === 0) this.getSignals(device).then((signals) => {
						this.deviceSignals[deviceName] = signals;
						signals.forEach((signal) => {
							let key = PHOENIX_PREFIX + "/" + deviceName + "/" + signal.Name;
							let isEnum = signal.Name in PhoenixEnums;
							this.log?.createBlankField(key, isEnum ? LoggableType_default.String : LoggableType_default.Number);
							if (signal.Units.length > 0) this.log?.setMetadataString(key, JSON.stringify({
								units: signal.Units,
								description: signal.Summary
							}));
						});
						this.newOutput();
					});
				});
				if (initialConnection) this.newOutput();
			}).catch(() => {
				this.setStatus(LiveDataSourceStatus.Connecting);
			});
		};
		getDevicesPeriodic();
		this.getDevicesInterval = setInterval(getDevicesPeriodic, this.GET_DEVICES_PERIOD);
		this.plotInterval = setInterval(() => {
			let activeSignals = {};
			window.tabs.getActiveFields().forEach((activeField) => {
				if (!activeField.startsWith("Phoenix6")) return;
				let splitKey = activeField.split("/");
				let deviceName, signalName;
				if (splitKey.length === 3) {
					deviceName = splitKey[1];
					signalName = splitKey[2];
				} else if (splitKey.length === 4) {
					deviceName = splitKey[1] + "/" + splitKey[2];
					signalName = splitKey[3];
				} else return;
				if (!(deviceName in activeSignals)) activeSignals[deviceName] = [];
				if (!(deviceName in this.deviceSignals)) return;
				let signal = this.deviceSignals[deviceName].find((signal) => signal.Name === signalName);
				if (signal === void 0) return;
				if (activeSignals[deviceName].find((prevSignal) => prevSignal.Id === signal.Id) !== void 0) return;
				activeSignals[deviceName].push(signal);
			});
			let deviceCount = Object.keys(activeSignals).length;
			Object.keys(activeSignals).forEach((deviceName, deviceIndex) => {
				window.setTimeout(() => {
					let signals = activeSignals[deviceName];
					if (!(deviceName in this.deviceDescriptions)) return;
					let device = this.deviceDescriptions[deviceName];
					this.getPlotData(device, signals.map((signal) => signal.Id)).then((points) => {
						if (this.liveStartLogTime === null && this.liveStartRealTime !== null && points.length > 0) this.liveStartLogTime = points[points.length - 1].Timestamp - ((/* @__PURE__ */ new Date()).getTime() / 1e3 - this.liveStartRealTime);
						points.forEach((point) => {
							Object.entries(point.Signals).forEach(([signalIdStr, value]) => {
								let signalId = Number(signalIdStr);
								let signal = signals.find((signal) => signal.Id === signalId);
								if (signal === void 0) return;
								let fieldKey = PHOENIX_PREFIX + "/" + deviceName + "/" + signal.Name;
								let timestamp = point.Timestamp - this.liveStartLogTime;
								if (signal.Name in PhoenixEnums) {
									let valueStr = PhoenixEnums[signal.Name][value];
									if (valueStr === void 0) valueStr = "";
									this.log?.putString(fieldKey, timestamp, valueStr);
								} else this.log?.putNumber(fieldKey, timestamp, value);
							});
						});
						this.newOutput();
					});
				}, this.PLOT_PERIOD / deviceCount * deviceIndex);
			});
		}, this.PLOT_PERIOD);
	}
	stop() {
		if (this.getDevicesInterval) clearInterval(this.getDevicesInterval);
		if (this.plotInterval) clearInterval(this.plotInterval);
		super.stop();
	}
	newOutput() {
		if (this.outputCallback !== null && this.log !== null && this.status !== LiveDataSourceStatus.Stopped) {
			this.log.clearBeforeTime(0);
			this.outputCallback(this.log, () => {
				if (this.liveStartRealTime !== null) return (/* @__PURE__ */ new Date()).getTime() / 1e3 - this.liveStartRealTime;
				else return 0;
			});
		}
	}
	getDeviceName(device) {
		let name = device.Model.replaceAll(" ", "");
		let nameLower = name.toLowerCase();
		if (nameLower.startsWith("cancoder")) name = "CANcoder";
		else if (nameLower.startsWith("talonfxs")) name = "TalonFXS";
		else if (nameLower.startsWith("talonfx")) name = "TalonFX";
		else if (nameLower.startsWith("pigeon2")) name = "Pigeon2";
		else if (nameLower.startsWith("canrage")) name = "CANrange";
		else if (nameLower.startsWith("candi")) name = "CANdi";
		name = name + "-" + (device.Name.startsWith(device.Model) ? device.ID.toString() : device.Name);
		if (device.CANivoreDevName.length > 0) name = "CANivore-" + device.CANivoreDevName + "/" + name;
		return name;
	}
	async getDevices() {
		let json = await (await fetch("http://" + this.address + ":" + this.PORT.toString() + "/?action=getdevices", { signal: AbortSignal.timeout(this.GET_DEVICES_TIMEOUT) })).json();
		if (json.GeneralReturn.Error !== 0) throw "Non-zero error code";
		return json.DeviceArray;
	}
	async getSignals(device) {
		let json = await (await fetch("http://" + this.address + ":" + this.PORT.toString() + "/?action=getsignals&model=" + encodeURIComponent(device.Model) + "&id=" + device.ID.toString() + "&canbus=" + encodeURIComponent(device.CANbus), { signal: AbortSignal.timeout(this.GET_SIGNALS_TIMEOUT) })).json();
		if (json.GeneralReturn.Error !== 0) throw "Non-zero error code";
		return json.Signals;
	}
	async getPlotData(device, signals) {
		let json = await (await fetch("http://" + this.address + ":" + this.PORT.toString() + "/?action=plotpro&model=" + encodeURIComponent(device.Model) + "&id=" + device.ID.toString() + "&canbus=" + encodeURIComponent(device.CANbus) + "&signals=" + signals.map((value) => value.toString()).join(",") + "&resolution=" + this.PLOT_RESOLUTION.toString(), { signal: AbortSignal.timeout(this.PLOT_TIMEOUT) })).json();
		if (json.GeneralReturn.Error !== 0) throw "Non-zero error code";
		return json.Points;
	}
};
const PhoenixEnums = {
	AppliedRotorPolarity: {
		0: "PositiveIsCounterClockwise",
		1: "PositiveIsClockwise"
	},
	BridgeOutput: {
		0: "BridgeReq_Coast",
		1: "BridgeReq_Brake",
		6: "BridgeReq_Trapez",
		7: "BridgeReq_FOCTorque",
		8: "BridgeReq_MusicTone",
		9: "BridgeReq_FOCEasy",
		12: "BridgeReq_FaultBrake",
		13: "BridgeReq_FaultCoast",
		14: "BridgeReq_ActiveBrake",
		15: "BridgeReq_VariableBrake"
	},
	ConnectedMotor: {
		0: "Unknown",
		1: "Falcon500_Integrated",
		2: "KrakenX60_Integrated",
		3: "KrakenX44_Integrated",
		4: "Minion_JST",
		5: "Brushed_AB",
		6: "Brushed_AC",
		7: "Brushed_BC",
		8: "NEO_JST",
		9: "NEO550_JST",
		10: "VORTEX_JST",
		11: "CustomBrushless"
	},
	ControlMode: {
		0: "DisabledOutput",
		1: "NeutralOut",
		2: "StaticBrake",
		3: "DutyCycleOut",
		4: "PositionDutyCycle",
		5: "VelocityDutyCycle",
		6: "MotionMagicDutyCycle",
		7: "DutyCycleFOC",
		8: "PositionDutyCycleFOC",
		9: "VelocityDutyCycleFOC",
		10: "MotionMagicDutyCycleFOC",
		11: "VoltageOut",
		12: "PositionVoltage",
		13: "VelocityVoltage",
		14: "MotionMagicVoltage",
		15: "VoltageFOC",
		16: "PositionVoltageFOC",
		17: "VelocityVoltageFOC",
		18: "MotionMagicVoltageFOC",
		19: "TorqueCurrentFOC",
		20: "PositionTorqueCurrentFOC",
		21: "VelocityTorqueCurrentFOC",
		22: "MotionMagicTorqueCurrentFOC",
		23: "Follower",
		24: "Reserved",
		25: "CoastOut",
		26: "UnauthorizedDevice",
		27: "MusicTone",
		28: "MotionMagicVelocityDutyCycle",
		29: "MotionMagicVelocityDutyCycleFOC",
		30: "MotionMagicVelocityVoltage",
		31: "MotionMagicVelocityVoltageFOC",
		32: "MotionMagicVelocityTorqueCurrentFOC",
		33: "MotionMagicExpoDutyCycle",
		34: "MotionMagicExpoDutyCycleFOC",
		35: "MotionMagicExpoVoltage",
		36: "MotionMagicExpoVoltageFOC",
		37: "MotionMagicExpoTorqueCurrentFOC"
	},
	DeviceEnable: {
		1: "Enabled",
		0: "Disabled"
	},
	DifferentialControlMode: {
		0: "DisabledOutput",
		1: "NeutralOut",
		2: "StaticBrake",
		3: "DutyCycleOut",
		4: "PositionDutyCycle",
		5: "VelocityDutyCycle",
		6: "MotionMagicDutyCycle",
		7: "DutyCycleFOC",
		8: "PositionDutyCycleFOC",
		9: "VelocityDutyCycleFOC",
		10: "MotionMagicDutyCycleFOC",
		11: "VoltageOut",
		12: "PositionVoltage",
		13: "VelocityVoltage",
		14: "MotionMagicVoltage",
		15: "VoltageFOC",
		16: "PositionVoltageFOC",
		17: "VelocityVoltageFOC",
		18: "MotionMagicVoltageFOC",
		19: "TorqueCurrentFOC",
		20: "PositionTorqueCurrentFOC",
		21: "VelocityTorqueCurrentFOC",
		22: "MotionMagicTorqueCurrentFOC",
		23: "Follower",
		24: "Reserved",
		25: "CoastOut",
		26: "UnauthorizedDevice",
		27: "MusicTone",
		28: "MotionMagicVelocityDutyCycle",
		29: "MotionMagicVelocityDutyCycleFOC",
		30: "MotionMagicVelocityVoltage",
		31: "MotionMagicVelocityVoltageFOC",
		32: "MotionMagicVelocityTorqueCurrentFOC",
		33: "MotionMagicExpoDutyCycle",
		34: "MotionMagicExpoDutyCycleFOC",
		35: "MotionMagicExpoVoltage",
		36: "MotionMagicExpoVoltageFOC",
		37: "MotionMagicExpoTorqueCurrentFOC"
	},
	ExternalMotorTempStatus: {
		0: "Collecting",
		1: "Disconnected",
		2: "TooHot",
		3: "Normal",
		4: "NotUsed",
		5: "WrongMotorOrShorted"
	},
	ForwardLimit: {
		0: "ClosedToGround",
		1: "Open"
	},
	IsProLicensed: {
		0: "NotLicensed",
		1: "Licensed"
	},
	MagnetHealth: {
		1: "Magnet_Red",
		2: "Magnet_Orange",
		3: "Magnet_Green",
		0: "Magnet_Invalid"
	},
	MeasurementHealth: {
		0: "Good",
		1: "Limited",
		2: "Bad"
	},
	MotionMagicIsRunning: {
		1: "Enabled",
		0: "Disabled"
	},
	MotorOutputStatus: {
		0: "Unknown",
		1: "Off",
		2: "StaticBraking",
		3: "Motoring",
		4: "DiscordantMotoring",
		5: "RegenBraking"
	},
	MotorType: {
		0: "Unknown",
		1: "Falcon500",
		2: "KrakenX60"
	},
	ReverseLimit: {
		0: "ClosedToGround",
		1: "Open"
	},
	RobotEnable: {
		0: "Disabled",
		1: "Enabled"
	}
};
//#endregion
//#region src/hub/dataSources/nt4/NT4.ts
const NT4_PORTS_DEFAULT = [5810];
const NT4_PORTS_DS = [6767];
const NT4_PORTS_SYSTEMCORE = [6810];
const typestrIdxLookup = {
	boolean: 0,
	double: 1,
	int: 2,
	float: 3,
	string: 4,
	json: 4,
	raw: 5,
	rpc: 5,
	msgpack: 5,
	protobuf: 5,
	"boolean[]": 16,
	"double[]": 17,
	"int[]": 18,
	"float[]": 19,
	"string[]": 20
};
var NT4_Subscription = class {
	uid = -1;
	topics = /* @__PURE__ */ new Set();
	options = new NT4_SubscriptionOptions();
	toSubscribeObj() {
		return {
			topics: Array.from(this.topics),
			subuid: this.uid,
			options: this.options.toObj()
		};
	}
	toUnsubscribeObj() {
		return { subuid: this.uid };
	}
};
var NT4_SubscriptionOptions = class {
	periodic = .1;
	all = false;
	topicsOnly = false;
	prefix = false;
	toObj() {
		return {
			periodic: this.periodic,
			all: this.all,
			topicsonly: this.topicsOnly,
			prefix: this.prefix
		};
	}
};
var NT4_Topic = class {
	uid = -1;
	name = "";
	type = "";
	properties = {};
	toPublishObj() {
		return {
			name: this.name,
			type: this.type,
			pubuid: this.uid,
			properties: this.properties
		};
	}
	toUnpublishObj() {
		return { pubuid: this.uid };
	}
	getTypeIdx() {
		if (this.type in typestrIdxLookup) return typestrIdxLookup[this.type];
		else return 5;
	}
};
var NT4_Client = class {
	RTT_PERIOD_MS_V40 = 1e3;
	RTT_PERIOD_MS_V41 = 250;
	TIMEOUT_MS_V40 = 5e3;
	TIMEOUT_MS_V41 = 1e3;
	appName;
	onTopicAnnounce;
	onTopicUnannounce;
	onTopicPropertiesUpdate;
	onNewTopicData;
	onConnect;
	onDisconnect;
	serverAddr;
	serverPorts;
	activeServerPort = null;
	ws = null;
	rttWs = null;
	timestampInterval = null;
	rttWsTimestampInterval = null;
	disconnectTimeout = null;
	serverConnectionActive = false;
	serverConnectionRequested = false;
	serverTimeOffset_us = null;
	networkLatency_us = 0;
	subscriptions = /* @__PURE__ */ new Map();
	publishedTopics = /* @__PURE__ */ new Map();
	serverTopics = /* @__PURE__ */ new Map();
	msgpackDecoder = new Decoder();
	msgpackEncoder = new Encoder();
	constructor(serverAddr, serverPorts, appName, onTopicAnnounce, onTopicUnannounce, onTopicPropertiesUpdate, onNewTopicData, onConnect, onDisconnect) {
		this.serverAddr = serverAddr;
		this.serverPorts = serverPorts;
		this.appName = appName;
		this.onTopicAnnounce = onTopicAnnounce;
		this.onTopicUnannounce = onTopicUnannounce;
		this.onTopicPropertiesUpdate = onTopicPropertiesUpdate;
		this.onNewTopicData = onNewTopicData;
		this.onConnect = onConnect;
		this.onDisconnect = onDisconnect;
		this.timestampInterval = setInterval(() => {
			if (this.rttWs === null) this.ws_sendTimestamp();
		}, this.RTT_PERIOD_MS_V40);
		this.rttWsTimestampInterval = setInterval(() => {
			if (this.rttWs !== null) this.ws_sendTimestamp();
		}, this.RTT_PERIOD_MS_V41);
	}
	async connectOnAlive() {
		if (!this.serverConnectionRequested) return;
		let result = null;
		let requestStart = (/* @__PURE__ */ new Date()).getTime();
		try {
			result = await Promise.any(this.serverPorts.map((port) => fetch("http://" + this.serverAddr + ":" + port.toString(), { signal: AbortSignal.timeout(250) })));
		} catch (err) {}
		if (result === null || !result.ok) {
			let requestLength = (/* @__PURE__ */ new Date()).getTime() - requestStart;
			setTimeout(() => this.connectOnAlive(), 350 - requestLength);
		} else {
			this.activeServerPort = parseInt(result.url.split(":")[2].split("/")[0]);
			this.ws_connect();
		}
	}
	connect() {
		if (!this.serverConnectionRequested) {
			this.serverConnectionRequested = true;
			this.connectOnAlive();
		}
	}
	disconnect() {
		if (this.serverConnectionRequested) {
			this.serverConnectionRequested = false;
			if (this.serverConnectionActive && this.ws) this.ws_onClose(new CloseEvent("close"), this.ws);
			if (this.timestampInterval !== null) clearInterval(this.timestampInterval);
			if (this.rttWsTimestampInterval !== null) clearInterval(this.rttWsTimestampInterval);
			if (this.disconnectTimeout !== null) clearTimeout(this.disconnectTimeout);
		}
	}
	subscribe(topicPatterns, prefixMode, sendAll = false, periodic = .1) {
		let newSub = new NT4_Subscription();
		newSub.uid = this.getNewUID();
		newSub.topics = new Set(topicPatterns);
		newSub.options.prefix = prefixMode;
		newSub.options.all = sendAll;
		newSub.options.periodic = periodic;
		this.subscriptions.set(newSub.uid, newSub);
		if (this.serverConnectionActive) this.ws_subscribe(newSub);
		return newSub.uid;
	}
	subscribeTopicsOnly(topicPatterns, prefixMode) {
		let newSub = new NT4_Subscription();
		newSub.uid = this.getNewUID();
		newSub.topics = new Set(topicPatterns);
		newSub.options.prefix = prefixMode;
		newSub.options.topicsOnly = true;
		this.subscriptions.set(newSub.uid, newSub);
		if (this.serverConnectionActive) this.ws_subscribe(newSub);
		return newSub.uid;
	}
	unsubscribe(subscriptionId) {
		let subscription = this.subscriptions.get(subscriptionId);
		if (!subscription) throw "Unknown subscription ID \"" + subscriptionId + "\"";
		this.subscriptions.delete(subscriptionId);
		if (this.serverConnectionActive) this.ws_unsubscribe(subscription);
	}
	clearAllSubscriptions() {
		for (const subscriptionId of this.subscriptions.keys()) this.unsubscribe(subscriptionId);
	}
	setProperties(topic, properties) {
		let updateTopic = (toUpdate) => {
			for (const key of Object.keys(properties)) {
				let value = properties[key];
				if (value === null) delete toUpdate.properties[key];
				else toUpdate.properties[key] = value;
			}
		};
		let publishedTopic = this.publishedTopics.get(topic);
		if (publishedTopic) updateTopic(publishedTopic);
		let serverTopic = this.serverTopics.get(topic);
		if (serverTopic) updateTopic(serverTopic);
		if (this.serverConnectionActive) this.ws_setproperties(topic, properties);
	}
	setPersistent(topic, isPersistent) {
		this.setProperties(topic, { persistent: isPersistent });
	}
	setRetained(topic, isRetained) {
		this.setProperties(topic, { retained: isRetained });
	}
	publishTopic(topic, type) {
		if (this.publishedTopics.has(topic)) return;
		let newTopic = new NT4_Topic();
		newTopic.name = topic;
		newTopic.uid = this.getNewUID();
		newTopic.type = type;
		this.publishedTopics.set(topic, newTopic);
		if (this.serverConnectionActive) this.ws_publish(newTopic);
	}
	unpublishTopic(topic) {
		let topicObj = this.publishedTopics.get(topic);
		if (!topicObj) throw "Topic \"" + topic + "\" not found";
		this.publishedTopics.delete(topic);
		if (this.serverConnectionActive) this.ws_unpublish(topicObj);
	}
	addSample(topic, value) {
		let timestamp = this.getServerTime_us();
		if (timestamp === null) timestamp = 0;
		this.addTimestampedSample(topic, timestamp, value);
	}
	addTimestampedSample(topic, timestamp, value) {
		let topicObj = this.publishedTopics.get(topic);
		if (!topicObj) throw "Topic \"" + topic + "\" not found";
		let txData = this.msgpackEncoder.encode([
			topicObj.uid,
			timestamp,
			topicObj.getTypeIdx(),
			value
		]);
		this.ws_sendBinary(txData);
	}
	getClientTime_us() {
		return (/* @__PURE__ */ new Date()).getTime() * 1e3;
	}
	getServerTime_us(clientTime) {
		if (this.serverTimeOffset_us === null) return null;
		else return (clientTime === void 0 ? this.getClientTime_us() : clientTime) + this.serverTimeOffset_us;
	}
	getNetworkLatency_us() {
		return this.networkLatency_us;
	}
	ws_sendTimestamp() {
		let timeToSend = this.getClientTime_us();
		let txData = this.msgpackEncoder.encode([
			-1,
			0,
			typestrIdxLookup["int"],
			timeToSend
		]);
		this.ws_sendBinary(txData, this.rttWs !== null);
	}
	ws_handleReceiveTimestamp(serverTimestamp, clientTimestamp) {
		let rxTime = this.getClientTime_us();
		let rtt = rxTime - clientTimestamp;
		this.networkLatency_us = rtt / 2;
		let serverTimeAtRx = serverTimestamp + this.networkLatency_us;
		this.serverTimeOffset_us = serverTimeAtRx - rxTime;
	}
	ws_subscribe(subscription) {
		this.ws_sendJSON("subscribe", subscription.toSubscribeObj());
	}
	ws_unsubscribe(subscription) {
		this.ws_sendJSON("unsubscribe", subscription.toUnsubscribeObj());
	}
	ws_publish(topic) {
		this.ws_sendJSON("publish", topic.toPublishObj());
	}
	ws_unpublish(topic) {
		this.ws_sendJSON("unpublish", topic.toUnpublishObj());
	}
	ws_setproperties(topic, newProperties) {
		this.ws_sendJSON("setproperties", {
			name: topic,
			update: newProperties
		});
	}
	ws_sendJSON(method, params) {
		if (this.ws && this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify([{
			method,
			params
		}]));
	}
	ws_sendBinary(data, rttWs = false) {
		let ws = rttWs ? this.rttWs : this.ws;
		if (ws && ws.readyState === WebSocket.OPEN) ws.send(data);
	}
	ws_onOpen(ws) {
		this.serverConnectionActive = true;
		console.log("[NT4] Connected with protocol \"" + ws.protocol + "\"");
		if (ws.protocol === "v4.1.networktables.first.wpi.edu") this.ws_connect(true);
		else this.ws_sendTimestamp();
		if (ws.protocol !== "rtt.networktables.first.wpi.edu") {
			for (const topic of this.publishedTopics.values()) this.ws_publish(topic);
			for (const subscription of this.subscriptions.values()) this.ws_subscribe(subscription);
			this.onConnect();
		}
	}
	ws_onClose(event, source) {
		if (source !== this.ws) return;
		this.ws?.close();
		this.rttWs?.close();
		this.ws = null;
		this.rttWs = null;
		if (this.disconnectTimeout !== null) clearTimeout(this.disconnectTimeout);
		if (this.serverConnectionActive) {
			this.onDisconnect();
			this.serverConnectionActive = false;
		}
		this.serverTopics.clear();
		if (event.reason !== "") console.log("[NT4] Socket is closed: ", event.reason);
		if (this.serverConnectionRequested) this.connectOnAlive();
	}
	ws_onError(source) {
		if (source !== this.ws) return;
		this.ws?.close();
		this.rttWs?.close();
	}
	ws_onMessage(event, rttOnly) {
		this.ws_resetTimeout();
		if (typeof event.data === "string") {
			if (rttOnly) console.warn("[NT4] Ignoring text message, received by RTT only connection.");
			let msgData = JSON.parse(event.data);
			if (!Array.isArray(msgData)) {
				console.warn("[NT4] Ignoring text message, JSON parsing did not produce an array at the top level.");
				return;
			}
			msgData.forEach((msg) => {
				if (typeof msg !== "object") {
					console.warn("[NT4] Ignoring text message, JSON parsing did not produce an object.");
					return;
				}
				if (!("method" in msg) || !("params" in msg)) {
					console.warn("[NT4] Ignoring text message, JSON parsing did not find all required fields.");
					return;
				}
				let method = msg["method"];
				let params = msg["params"];
				if (typeof method !== "string") {
					console.warn("[NT4] Ignoring text message, JSON parsing found \"method\", but it wasn't a string.");
					return;
				}
				if (typeof params !== "object") {
					console.warn("[NT4] Ignoring text message, JSON parsing found \"params\", but it wasn't an object.");
					return;
				}
				if (method === "announce") {
					let newTopic = new NT4_Topic();
					newTopic.uid = params.id;
					newTopic.name = params.name;
					newTopic.type = params.type;
					newTopic.properties = params.properties;
					this.serverTopics.set(newTopic.name, newTopic);
					this.onTopicAnnounce(newTopic);
				} else if (method === "unannounce") {
					let removedTopic = this.serverTopics.get(params.name);
					if (!removedTopic) {
						console.warn("[NT4] Ignoring unannounce, topic was not previously announced.");
						return;
					}
					this.serverTopics.delete(removedTopic.name);
					this.onTopicUnannounce(removedTopic);
				} else if (method === "properties") {
					let topic = this.serverTopics.get(params.name);
					if (!topic) {
						console.warn("[NT4] Ignoring set properties, topic was not previously announced.");
						return;
					}
					for (const key of Object.keys(params.update)) {
						let value = params.update[key];
						if (value === null) delete topic.properties[key];
						else topic.properties[key] = value;
					}
					this.onTopicPropertiesUpdate(topic);
				} else {
					console.warn("[NT4] Ignoring text message - unknown method " + method);
					return;
				}
			});
		} else for (let unpackedData of this.msgpackDecoder.decodeMulti(event.data)) {
			let topicID = unpackedData[0];
			let timestamp_us = unpackedData[1];
			let typeIdx = unpackedData[2];
			let value = unpackedData[3];
			if (typeof topicID !== "number") {
				console.warn("[NT4] Ignoring binary data, topic ID is not a number");
				return;
			}
			if (typeof timestamp_us !== "number") {
				console.warn("[NT4] Ignoring binary data, timestamp is not a number");
				return;
			}
			if (typeof typeIdx !== "number") {
				console.warn("[NT4] Ignoring binary data, type index is not a number");
				return;
			}
			if (topicID >= 0) {
				if (rttOnly) console.warn("[NT4] Ignoring binary data, not an RTT message but received by RTT only connection");
				let topic = null;
				for (let serverTopic of this.serverTopics.values()) if (serverTopic.uid === topicID) {
					topic = serverTopic;
					break;
				}
				if (!topic) {
					console.warn("[NT4] Ignoring binary data - unknown topic ID " + topicID.toString());
					return;
				}
				this.onNewTopicData(topic, timestamp_us, value);
			} else if (topicID === -1) this.ws_handleReceiveTimestamp(timestamp_us, value);
			else console.warn("[NT4] Ignoring binary data - invalid topic ID " + topicID.toString());
		}
	}
	ws_resetTimeout() {
		if (this.disconnectTimeout !== null) clearTimeout(this.disconnectTimeout);
		const timeout = this.rttWs === null ? this.TIMEOUT_MS_V40 : this.TIMEOUT_MS_V41;
		this.disconnectTimeout = setTimeout(() => {
			console.log("[NT4] No data for " + timeout.toString() + "ms, closing");
			if (this.ws) this.ws_onClose(new CloseEvent("close"), this.ws);
		}, timeout);
	}
	ws_connect(rttWs = false) {
		if (this.activeServerPort === null) return;
		let ws = new WebSocket("ws://" + this.serverAddr + ":" + this.activeServerPort.toString() + "/nt/" + this.appName, rttWs ? ["rtt.networktables.first.wpi.edu"] : ["v4.1.networktables.first.wpi.edu", "networktables.first.wpi.edu"]);
		if (rttWs) this.rttWs = ws;
		else this.ws = ws;
		ws.binaryType = "arraybuffer";
		ws.addEventListener("open", () => this.ws_onOpen(ws));
		ws.addEventListener("message", (event) => this.ws_onMessage(event, rttWs));
		if (!rttWs) {
			ws.addEventListener("error", () => this.ws_onError(ws));
			ws.addEventListener("close", (event) => this.ws_onClose(event, ws));
		}
	}
	getNewUID() {
		return Math.floor(Math.random() * 99999999);
	}
};
//#endregion
//#region src/hub/dataSources/nt4/NT4Publisher.ts
var NT4Publisher = class {
	PERIOD = .02;
	client;
	statusCallback;
	interval = null;
	stopped = false;
	publishedTopics = {};
	constructor(isSim, statusCallback) {
		this.statusCallback = statusCallback;
		let address = "";
		if (isSim) address = "127.0.0.1";
		else if (window.preferences) address = getRobotAddress(window.preferences, window.platform);
		statusCallback(NT4PublisherStatus.Connecting);
		this.client = new NT4_Client(address, NT4_PORTS_DEFAULT, "SolversScope", () => {}, () => {}, () => {}, () => {}, () => {
			if (!this.stopped) statusCallback(NT4PublisherStatus.Active);
		}, () => {
			if (!this.stopped) statusCallback(NT4PublisherStatus.Connecting);
		});
		this.client.connect();
		this.interval = window.setInterval(() => this.periodic(), this.PERIOD * 1e3);
	}
	stop() {
		this.stopped = true;
		this.statusCallback(NT4PublisherStatus.Stopped);
		this.client.disconnect();
		if (this.interval !== null) window.clearInterval(this.interval);
	}
	periodic() {
		let serverTime = this.client.getServerTime_us();
		if (serverTime === null) serverTime = 0;
		if (!window.preferences) return;
		let topicsToPublish = filterFieldByPrefixes(window.log.getFieldKeys(), window.preferences.publishFilter, true, true).filter((topic) => !topic.startsWith("$") && !window.log.isGenerated(topic) && window.log.getType(topic) != LoggableType_default.Empty);
		topicsToPublish.forEach((topic) => {
			if (!(topic in this.publishedTopics)) {
				let type = "";
				switch (window.log.getType(topic)) {
					case LoggableType_default.Raw:
						type = "raw";
						break;
					case LoggableType_default.Boolean:
						type = "boolean";
						break;
					case LoggableType_default.Number:
						type = "double";
						break;
					case LoggableType_default.String:
						type = "string";
						break;
					case LoggableType_default.BooleanArray:
						type = "boolean[]";
						break;
					case LoggableType_default.NumberArray:
						type = "double[]";
						break;
					case LoggableType_default.StringArray:
						type = "string[]";
						break;
				}
				let wpilibType = window.log.getWpilibType(topic);
				if (wpilibType !== null) {
					type = wpilibType;
					if (type === "int64") type = "int";
					if (type === "int64[]") type = "int[]";
				}
				this.client.publishTopic(topic.slice(3), type);
				this.publishedTopics[topic] = null;
			}
		});
		Object.keys(this.publishedTopics).forEach((topic) => {
			if (!topicsToPublish.includes(topic)) {
				this.client.unpublishTopic(topic.slice(3));
				delete this.publishedTopics[topic];
			}
		});
		let time;
		let hoveredTime = window.selection.getHoveredTime();
		let selectedTime = window.selection.getSelectedTime();
		if (selectedTime !== null) time = selectedTime;
		else if (hoveredTime !== null) time = hoveredTime;
		else time = window.log.getTimestampRange()[0];
		Object.keys(this.publishedTopics).forEach((topic) => {
			let lastValue = this.publishedTopics[topic];
			let value = null;
			let type = window.log.getType(topic);
			switch (type) {
				case LoggableType_default.Raw:
					value = getOrDefault(window.log, topic, LoggableType_default.Raw, time, new Uint8Array());
					break;
				case LoggableType_default.Boolean:
					value = getOrDefault(window.log, topic, LoggableType_default.Boolean, time, false);
					break;
				case LoggableType_default.Number:
					value = getOrDefault(window.log, topic, LoggableType_default.Number, time, 0);
					break;
				case LoggableType_default.String:
					value = getOrDefault(window.log, topic, LoggableType_default.String, time, "");
					break;
				case LoggableType_default.BooleanArray:
					value = getOrDefault(window.log, topic, LoggableType_default.BooleanArray, time, []);
					break;
				case LoggableType_default.NumberArray:
					value = getOrDefault(window.log, topic, LoggableType_default.NumberArray, time, []);
					break;
				case LoggableType_default.StringArray:
					value = getOrDefault(window.log, topic, LoggableType_default.StringArray, time, []);
					break;
			}
			if (lastValue === null || !logValuesEqual(type, value, lastValue)) {
				this.publishedTopics[topic] = value;
				if (value !== null) this.client.addTimestampedSample(topic.slice(3), serverTime, value);
			}
		});
	}
};
var NT4PublisherStatus;
(function(NT4PublisherStatus) {
	NT4PublisherStatus[NT4PublisherStatus["Connecting"] = 0] = "Connecting";
	NT4PublisherStatus[NT4PublisherStatus["Active"] = 1] = "Active";
	NT4PublisherStatus[NT4PublisherStatus["Stopped"] = 2] = "Stopped";
})(NT4PublisherStatus || (NT4PublisherStatus = {}));
//#endregion
//#region src/hub/dataSources/nt4/NT4Tuner.ts
var NT4Tuner = class {
	client;
	mode;
	constructor(client, mode) {
		this.client = client;
		this.mode = mode;
	}
	hasTunableFields() {
		switch (this.mode) {
			case NT4Mode.Default: return true;
			case NT4Mode.AdvantageKit: return !window.log.getFieldKeys().every((key) => !key.startsWith(AKIT_TUNING_PREFIX));
			case NT4Mode.Systemcore:
			case NT4Mode.DriverStation: return false;
		}
	}
	isTunable(key) {
		const remoteKey = this.getRemoteKey(key);
		const type = window.log.getType(key);
		if (type !== LoggableType_default.Number && type !== LoggableType_default.Boolean || remoteKey.startsWith("/AdvantageKit") || window.log.getField("NT:/Robot/DogLog/Options") !== null && remoteKey.startsWith("/Robot") || window.log.isGenerated(key)) return false;
		const metadata = window.log.getMetadataString(key);
		if (metadata !== "") try {
			const parsed = JSON.parse(metadata);
			if (typeof parsed === "object" && parsed !== null && typeof parsed.mutable === "boolean") return parsed.mutable;
		} catch {}
		return true;
	}
	publish(key, value) {
		if (!this.isTunable(key)) return;
		const remoteKey = this.getRemoteKey(key);
		const type = window.log.getWpilibType(key);
		if (type === null) return;
		this.client.publishTopic(remoteKey, type);
		let timestamp = this.client.getServerTime_us();
		if (timestamp !== null) if (typeof value === "number") {
			let cleanValue = type.startsWith("int") ? Math.floor(value) : value;
			this.client.addTimestampedSample(remoteKey, timestamp, cleanValue);
			window.log.putNumber(key, timestamp, cleanValue);
		} else {
			this.client.addTimestampedSample(remoteKey, timestamp, value);
			window.log.putBoolean(key, timestamp, value);
		}
	}
	unpublish(key) {
		const remoteKey = this.getRemoteKey(key);
		this.client.unpublishTopic(remoteKey);
	}
	getRemoteKey(key) {
		if (this.mode === NT4Mode.AdvantageKit) if (key.startsWith("/Tuning")) return key;
		else return AKIT_PREFIX + key;
		else return key.slice(3);
	}
};
const AKIT_PREFIX = "/AdvantageKit";
const AKIT_TUNING_PREFIX = "/Tuning";
var NT4Mode;
(function(NT4Mode) {
	NT4Mode[NT4Mode["Default"] = 0] = "Default";
	NT4Mode[NT4Mode["AdvantageKit"] = 1] = "AdvantageKit";
	NT4Mode[NT4Mode["Systemcore"] = 2] = "Systemcore";
	NT4Mode[NT4Mode["DriverStation"] = 3] = "DriverStation";
})(NT4Mode || (NT4Mode = {}));
var NT4Source = class extends LiveDataSource {
	mode;
	client = null;
	shouldRunOutputCallback = false;
	connectTime = null;
	periodicCallback = null;
	noFieldsTimeout = null;
	loggingSubscription = null;
	lowBandwidthTopicSubscription = null;
	lowBandwidthDataSubscriptions = {};
	constructor(mode) {
		super();
		this.mode = mode;
		if (window.requestIdleCallback !== void 0) {
			let periodic = () => {
				this.periodic();
				window.requestIdleCallback(periodic, { timeout: 100 });
			};
			window.requestIdleCallback(periodic, { timeout: 100 });
		} else {
			let periodic = () => {
				this.periodic();
				window.requestAnimationFrame(periodic);
			};
			window.requestAnimationFrame(periodic);
		}
	}
	periodic() {
		if (this.client !== null && this.connectTime !== null) {
			let connectServerTime = this.client.getServerTime_us(this.connectTime);
			if (connectServerTime !== null) window.log.clearBeforeTime(connectServerTime / 1e6);
		}
		if (this.client !== null) if (window.preferences?.liveSubscribeMode === "logging") {
			Object.values(this.lowBandwidthDataSubscriptions).forEach((subscriptionId) => {
				this.client?.unsubscribe(subscriptionId);
			});
			this.lowBandwidthDataSubscriptions = {};
			if (this.lowBandwidthTopicSubscription !== null) {
				this.client.unsubscribe(this.lowBandwidthTopicSubscription);
				this.lowBandwidthTopicSubscription = null;
			}
			if (this.loggingSubscription === null) this.loggingSubscription = this.client.subscribe(this.mode === NT4Mode.AdvantageKit ? ["/AdvantageKit/", "/Tuning/"] : [""], true, true, .02);
		} else {
			if (this.loggingSubscription !== null) {
				this.client.unsubscribe(this.loggingSubscription);
				this.loggingSubscription = null;
			}
			if (this.lowBandwidthTopicSubscription === null) this.lowBandwidthTopicSubscription = this.client.subscribeTopicsOnly(this.mode === NT4Mode.AdvantageKit ? ["/AdvantageKit/", "/Tuning/"] : [""], true);
			let activeFields = /* @__PURE__ */ new Set();
			if (window.log === this.log) {
				let announcedKeys = this.log.getFieldKeys().filter((key) => this.log?.getType(key) !== LoggableType_default.Empty);
				let initialKeys;
				switch (this.mode) {
					case NT4Mode.AdvantageKit:
						initialKeys = ["/.schema", "/Timestamp"];
						break;
					case NT4Mode.DriverStation:
						initialKeys = ["DS:/.schema"];
						break;
					default:
						initialKeys = [
							"NT:/.schema",
							"NT:/AdvantageKit/.schema",
							"NT:/AdvantageKit/Timestamp"
						];
						break;
				}
				[
					...initialKeys,
					...ENABLED_KEYS,
					...AUTONOMOUS_KEYS,
					...UTILITY_KEYS,
					...window.tabs.getActiveFields(),
					...window.sidebar.getActiveFields(),
					...getURCLKeys(window.log)
				].forEach((key) => {
					announcedKeys.forEach((announcedKey) => {
						let subscribeKey = null;
						if (announcedKey.startsWith(key)) subscribeKey = key;
						else if (key.startsWith(announcedKey)) subscribeKey = announcedKey;
						if (subscribeKey !== null) if (this.mode === NT4Mode.AdvantageKit) if (subscribeKey.startsWith("/Tuning")) activeFields.add(subscribeKey);
						else activeFields.add(AKIT_PREFIX + subscribeKey);
						else activeFields.add(subscribeKey.slice(this.getLogPrefix().length));
					});
				});
			}
			let activeFieldsCopy = new Set(activeFields);
			activeFieldsCopy.forEach((field0) => {
				activeFieldsCopy.forEach((field1) => {
					if (field0 !== field1 && field0.startsWith(field1)) activeFields.delete(field0);
				});
			});
			activeFields.forEach((field) => {
				if (this.client === null) return;
				if (!(field in this.lowBandwidthDataSubscriptions)) this.lowBandwidthDataSubscriptions[field] = this.client.subscribe([field], true, true, .02);
			});
			Object.entries(this.lowBandwidthDataSubscriptions).forEach(([field, subscriptionId]) => {
				if (!activeFields.has(field)) {
					this.client?.unsubscribe(subscriptionId);
					delete this.lowBandwidthDataSubscriptions[field];
				}
			});
		}
		if (!this.shouldRunOutputCallback || this.status === LiveDataSourceStatus.Stopped || !this.outputCallback || !this.log) return;
		this.shouldRunOutputCallback = false;
		this.outputCallback(this.log, () => {
			if (this.client) {
				let serverTime = this.client.getServerTime_us();
				if (serverTime === null) return 10;
				else return (serverTime - this.client.getNetworkLatency_us()) / 1e6;
			} else return 10;
		});
	}
	connect(address, statusCallback, outputCallback) {
		super.connect(address, statusCallback, outputCallback);
		this.shouldRunOutputCallback = false;
		if (window.preferences === null) this.setStatus(LiveDataSourceStatus.Error);
		else {
			this.log = new Log();
			let ports;
			switch (this.mode) {
				case NT4Mode.Systemcore:
					ports = NT4_PORTS_SYSTEMCORE;
					break;
				case NT4Mode.DriverStation:
					ports = NT4_PORTS_DS;
					break;
				default:
					ports = NT4_PORTS_DEFAULT;
					break;
			}
			this.client = new NT4_Client(address, ports, IS_LITE ? "SolversScopeLite" : "SolversScope", (topic) => {
				if (!this.log) return;
				if (this.noFieldsTimeout) clearTimeout(this.noFieldsTimeout);
				if (topic.name === "") return;
				let modifiedKey = this.getKeyFromTopic(topic);
				let structuredType = getStructuredTypeFromRaw(topic.type);
				this.log.createBlankField(modifiedKey, this.getLogType(topic.type));
				this.log.setWpilibType(modifiedKey, topic.type);
				this.log.setStructuredType(modifiedKey, structuredType);
				this.log.setMetadataString(modifiedKey, Object.keys(topic.properties).length > 0 ? JSON.stringify(topic.properties) : "");
				this.shouldRunOutputCallback = true;
			}, (topic) => {}, (topic) => {
				if (!this.log) return;
				if (topic.name === "") return;
				let modifiedKey = this.getKeyFromTopic(topic);
				this.log.setMetadataString(modifiedKey, Object.keys(topic.properties).length > 0 ? JSON.stringify(topic.properties) : "");
				this.shouldRunOutputCallback = true;
			}, (topic, timestamp_us, value) => {
				if (!this.log || !this.client || topic.name === "") return;
				let key = this.getKeyFromTopic(topic);
				let timestamp = Math.max(timestamp_us, this.log.getTimestampRange()[0]) / 1e6;
				let updated = false;
				switch (topic.type) {
					case "boolean":
						if (typeof value === "boolean") {
							this.log?.putBoolean(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a boolean value for \"" + key + "\" but got:", value);
						break;
					case "int":
					case "float":
					case "double":
						if (typeof value === "number") {
							this.log?.putNumber(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a number value for \"" + key + "\" but got:", value);
						break;
					case "string":
						if (typeof value === "string") {
							this.log?.putString(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a string value for \"" + key + "\" but got:", value);
						break;
					case "boolean[]":
						if (checkArrayType(value, "boolean")) {
							this.log?.putBooleanArray(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a boolean[] value for \"" + key + "\" but got:", value);
						break;
					case "int[]":
					case "float[]":
					case "double[]":
						if (checkArrayType(value, "number")) {
							this.log?.putNumberArray(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a number[] value for \"" + key + "\" but got:", value);
						break;
					case "string[]":
						if (checkArrayType(value, "string")) {
							this.log?.putStringArray(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a string[] value for \"" + key + "\" but got:", value);
						break;
					case "json":
						if (typeof value === "string") {
							this.log?.putJSON(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a string value for \"" + key + "\" but got:", value);
						break;
					case "msgpack":
						if (value instanceof Uint8Array) {
							this.log?.putMsgpack(key, timestamp, value);
							updated = true;
						} else console.warn("Expected a raw value for \"" + key + "\" but got:", value);
						break;
					default:
						if (value instanceof Uint8Array) {
							if (topic.type.startsWith("struct:")) {
								let schemaType = topic.type.split(STRUCT_PREFIX)[1];
								if (schemaType.endsWith("[]")) this.log?.putStruct(key, timestamp, value, schemaType.slice(0, -2), true);
								else this.log?.putStruct(key, timestamp, value, schemaType, false);
							} else if (topic.type.startsWith("photonstruct:")) {
								let schemaType = topic.type.split(PHOTON_PREFIX)[1];
								this.log?.putPhotonStruct(key, timestamp, value, schemaType);
							} else if (topic.type.startsWith("proto:")) {
								let schemaType = topic.type.split(PROTO_PREFIX)[1];
								this.log?.putProto(key, timestamp, value, schemaType);
							} else {
								this.log?.putRaw(key, timestamp, value);
								if (CustomSchemas.has(topic.type)) {
									try {
										CustomSchemas.get(topic.type)(this.log, key, timestamp, value);
									} catch {
										console.error("Failed to decode custom schema \"" + topic.type + "\"");
									}
									this.log.setGeneratedParent(key);
								}
							}
							updated = true;
						} else console.warn("Expected a raw value for \"" + key + "\" but got:", value);
						break;
				}
				if (updated) this.shouldRunOutputCallback = true;
			}, () => {
				this.setStatus(LiveDataSourceStatus.Active);
				this.log = new Log();
				this.shouldRunOutputCallback = true;
				if (!this.connectTime && this.client !== null) this.connectTime = this.client.getClientTime_us();
				if (this.mode === NT4Mode.AdvantageKit) this.noFieldsTimeout = setTimeout(() => {
					window.sendMainMessage("error", {
						title: "Problem with NT4 connection",
						content: "No fields were received from the server. AdvantageKit mode is selected. Are you connecting to a server without AdvantageKit?"
					});
				}, 5e3);
			}, () => {
				this.setStatus(LiveDataSourceStatus.Connecting);
				this.shouldRunOutputCallback = false;
				this.connectTime = null;
				if (this.noFieldsTimeout) clearTimeout(this.noFieldsTimeout);
			});
			this.client.connect();
		}
	}
	stop() {
		super.stop();
		this.client?.disconnect();
		if (this.periodicCallback !== null) clearInterval(this.periodicCallback);
	}
	getTuner() {
		if (this.client === null || this.log === null) throw "Cannot create NT4 tuner before starting connection";
		else return new NT4Tuner(this.client, this.mode);
	}
	getLogPrefix() {
		return this.mode === NT4Mode.DriverStation ? "DS:" : "NT:";
	}
	getKeyFromTopic(topic) {
		if (this.mode === NT4Mode.AdvantageKit) if (topic.name.startsWith("/AdvantageKit")) return topic.name.slice(13);
		else return topic.name;
		else return this.getLogPrefix() + topic.name;
	}
	getLogType(ntType) {
		switch (ntType) {
			case "boolean": return LoggableType_default.Boolean;
			case "int":
			case "float":
			case "double": return LoggableType_default.Number;
			case "string":
			case "json": return LoggableType_default.String;
			case "boolean[]": return LoggableType_default.BooleanArray;
			case "int[]":
			case "float[]":
			case "double[]": return LoggableType_default.NumberArray;
			case "string[]": return LoggableType_default.StringArray;
			default: return LoggableType_default.Raw;
		}
	}
};
//#endregion
//#region src/hub/dataSources/rlog/RLOGServerSource.ts
var RLOGServerSource = class extends LiveDataSource {
	RECONNECT_DELAY_MS = 500;
	TIME_SYNC_INTERVAL = .5;
	decoder = null;
	timeout = null;
	liveShiftInterval = null;
	lastTimeSync = 0;
	liveZeroTime = 0;
	targetLiveZeroTime = 0;
	connect(address, statusCallback, outputCallback) {
		super.connect(address, statusCallback, outputCallback, false);
		if (window.preferences === null) this.setStatus(LiveDataSourceStatus.Error);
		else {
			this.log = new Log();
			this.decoder = new RLOGDecoder(false);
			window.sendMainMessage("live-rlog-start", {
				uuid: this.UUID,
				address,
				port: window.preferences.rlogPort
			});
		}
		this.liveShiftInterval = setInterval(() => {
			this.liveZeroTime = this.liveZeroTime * .98 + this.targetLiveZeroTime * .02;
		}, 1e3 / 60);
	}
	stop() {
		super.stop();
		if (this.timeout !== null) clearTimeout(this.timeout);
		if (this.liveShiftInterval !== null) clearInterval(this.liveShiftInterval);
		window.sendMainMessage("live-rlog-stop");
	}
	handleMainMessage(data) {
		if (this.log === null || this.decoder === null) return;
		if (data.uuid !== this.UUID) return;
		if (this.status === LiveDataSourceStatus.Stopped) return;
		if (this.timeout !== null) {
			clearTimeout(this.timeout);
			this.timeout = null;
		}
		if (data.success) if (this.decoder.decode(this.log, data.raw)) {
			let now = (/* @__PURE__ */ new Date()).getTime() / 1e3;
			if (this.status === LiveDataSourceStatus.Connecting) {
				this.liveZeroTime = now;
				this.targetLiveZeroTime = now;
				this.lastTimeSync = now;
			}
			this.setStatus(LiveDataSourceStatus.Active);
			if (this.log.getFieldKeys().length > 0 && now - this.lastTimeSync > this.TIME_SYNC_INTERVAL) {
				let logRange = window.log.getTimestampRange();
				let newLiveZeroTime = now - (logRange[1] - logRange[0]);
				this.targetLiveZeroTime = newLiveZeroTime;
				this.lastTimeSync = now;
			}
			if (this.outputCallback !== null) this.outputCallback(this.log, () => {
				if (this.log) return (/* @__PURE__ */ new Date()).getTime() / 1e3 - this.liveZeroTime + this.log.getTimestampRange()[0];
				else return 0;
			});
		} else this.reconnect();
		else this.reconnect();
	}
	reconnect() {
		this.setStatus(LiveDataSourceStatus.Connecting);
		window.sendMainMessage("live-rlog-stop");
		this.timeout = setTimeout(() => {
			if (window.preferences === null) this.setStatus(LiveDataSourceStatus.Error);
			else {
				this.log = new Log();
				this.decoder = new RLOGDecoder(false);
				this.liveZeroTime = 0;
				this.targetLiveZeroTime = 0;
				window.sendMainMessage("live-rlog-start", {
					uuid: this.UUID,
					address: this.address,
					port: window.preferences.rlogPort
				});
			}
		}, this.RECONNECT_DELAY_MS);
	}
};
//#endregion
//#region src/hub/robotCadImport.ts
let dialog = null;
let statusLine = null;
let installed = null;
function el(tag, className, text) {
	const element = document.createElement(tag);
	element.className = className;
	if (text !== void 0) element.textContent = text;
	return element;
}
function isCadFile(name) {
	return name.toLowerCase().endsWith(".glb");
}
function importCadFile(path) {
	setStatus(path === null ? "Choose your robot's .glb file…" : "Adding…");
	window.sendMainMessage("import-robot-cad", path === null ? {} : { file: path });
}
function setStatus(text, good = false) {
	if (statusLine === null) return;
	statusLine.textContent = text;
	statusLine.classList.toggle("good", good);
}
function close() {
	dialog?.remove();
	dialog = null;
	statusLine = null;
	installed = null;
}
function refreshInstalled() {
	if (installed === null) return;
	const robots = (window.assets?.robots ?? []).filter((robot) => !/Robot_FTCSimpleDriveBase|Robot_FRCKitBot|Robot_BioBuzzHive/.test(robot.path));
	installed.textContent = robots.length === 0 ? "" : "Robots you have: " + robots.map((robot) => robot.name).join(", ");
}
function openRobotCadImport() {
	if (dialog !== null) return;
	const backdrop = el("div", "cadimport-backdrop");
	const box = el("div", "cadimport");
	box.setAttribute("role", "dialog");
	box.setAttribute("aria-label", "Import robot CAD");
	const header = el("div", "cadimport-header");
	const titles = el("div", "cadimport-titles");
	titles.append(el("div", "cadimport-title", "Import robot CAD"), el("div", "cadimport-subtitle", "Drop your robot's .glb file here, or search for it. It is saved, so you only do this once."));
	const closeButton = el("button", "cadimport-close", "✕");
	closeButton.title = "Close";
	closeButton.addEventListener("click", close);
	header.append(titles, closeButton);
	const zone = el("div", "cadimport-zone");
	zone.append(el("div", "cadimport-zone-big", "Drag & drop your robot CAD"), el("div", "cadimport-zone-small", ".glb file"));
	const browse = el("button", "cadimport-browse", "Search for file…");
	zone.append(browse);
	zone.addEventListener("dragover", (event) => {
		event.preventDefault();
		event.stopPropagation();
		zone.classList.add("over");
	});
	zone.addEventListener("dragleave", () => zone.classList.remove("over"));
	zone.addEventListener("drop", (event) => {
		event.preventDefault();
		event.stopPropagation();
		zone.classList.remove("over");
		const file = event.dataTransfer?.files[0];
		if (file === void 0) return;
		if (!isCadFile(file.name)) {
			setStatus("That isn't a .glb file. Export your robot as GLB (glTF binary) and try again.");
			return;
		}
		importCadFile(window.electron.getFilePath(file));
	});
	browse.addEventListener("click", () => importCadFile(null));
	zone.addEventListener("click", (event) => {
		if (event.target === zone) importCadFile(null);
	});
	statusLine = el("div", "cadimport-status");
	installed = el("div", "cadimport-installed");
	const hint = el("div", "cadimport-hint", "Tip: export from Onshape, Fusion or SolidWorks as glTF/GLB. If it sits sideways, edit rotations in its config.json.");
	box.append(header, zone, statusLine, installed, hint);
	backdrop.append(box);
	backdrop.addEventListener("mousedown", (event) => {
		if (event.target === backdrop) close();
	});
	backdrop.addEventListener("keydown", (event) => {
		if (event.key === "Escape") close();
	});
	document.body.append(backdrop);
	dialog = backdrop;
	refreshInstalled();
	browse.focus();
}
function robotCadAdded(name) {
	setStatus("✓ Added “" + name + "”. It is now your robot on the 3D fields.", true);
	refreshInstalled();
}
//#endregion
//#region src/hub/hub.ts
const STATE_SAVE_PERIOD_MS = 250;
const TYPE_MEMORY_SAVE_PERIOD_MS = 1e3;
const DRAG_ITEM = document.getElementById("dragItem");
const UPDATE_BUTTON = document.getElementsByClassName("update")[0];
const FEEDBACK_BUTTON = document.getElementsByClassName("feedback")[0];
window.log = new Log();
window.preferences = null;
window.assets = null;
window.typeMemory = {};
window.platform = "";
window.platformRelease = "";
window.isFullscreen = false;
window.isFocused = true;
window.isBattery = false;
window.fps = false;
window.selection = new SelectionImpl();
window.sidebar = new Sidebar(() => historicalSources.map((entry) => {
	let components = entry.path.split(window.platform === "win32" ? "\\" : "/");
	return components[components.length - 1];
}));
window.tabs = new Tabs();
OnlineService.get().start();
window.tuner = null;
window.messagePort = null;
let historicalSources = [];
let liveSource = null;
let publisher = null;
let isExporting = false;
let logFriendlyName = null;
let liveActive = false;
let liveConnected = false;
let liveAutoStartComplete = false;
let dragActive = false;
let dragOffsetX = 0;
let dragOffsetY = 0;
let dragLastX = 0;
let dragLastY = 0;
let dragData = null;
function setWindowTitle(name, status) {
	let title = htmlEncode(name) + (status ? " (" + htmlEncode(status) + ")" : "") + " &mdash; SolversScope" + (IS_LITE ? " Lite" : "") + (DISTRIBUTION === Distribution.LiteDS ? " (DS)" : "");
	document.getElementsByTagName("title")[0].innerHTML = title;
	document.getElementsByClassName("title-bar-text")[0].innerHTML = title;
}
function setLoading(progress) {
	let showLoadingGlowProperty = progress !== null ? "1" : "0";
	if (document.documentElement.style.getPropertyValue("--show-loading-glow") !== showLoadingGlowProperty) document.documentElement.style.setProperty("--show-loading-glow", showLoadingGlowProperty);
	if (progress !== null) document.documentElement.style.setProperty("--loading-glow-progress", progress.toString());
}
function updateFancyWindow() {
	let releaseSplit = window.platformRelease.split(".");
	if (window.platform === "darwin" && !window.isFullscreen) document.body.classList.add("fancy-title-bar-mac");
	else document.body.classList.remove("fancy-title-bar-mac");
	if (window.platform === "win32") document.body.classList.add("fancy-title-bar-win");
	else document.body.classList.remove("fancy-title-bar-win");
	if (window.platform === "linux") document.body.classList.add("fancy-title-bar-linux");
	else document.body.classList.remove("fancy-title-bar-linux");
	if (window.platform === "lite") document.body.classList.add("fancy-title-bar-lite");
	else document.body.classList.remove("fancy-title-bar-lite");
	if (window.platform === "darwin") {
		document.body.classList.add("fancy-side-bar-mac");
		if (Number(releaseSplit[0]) >= 27) document.body.classList.add("fancy-side-bar-mac-27");
		else document.body.classList.remove("fancy-side-bar-mac-27");
	} else document.body.classList.remove("fancy-side-bar-mac");
	if (window.platform === "win32" && Number(releaseSplit[releaseSplit.length - 1]) >= 22621) document.body.classList.add("fancy-side-bar-win");
	else document.body.classList.remove("fancy-side-bar-win");
}
function setExporting(exporting) {
	if (exporting !== isExporting) {
		isExporting = exporting;
		window.sendMainMessage("set-exporting", exporting);
	}
}
function saveState() {
	return {
		sidebar: window.sidebar.saveState(),
		tabs: window.tabs.saveState()
	};
}
function restoreState(state) {
	window.sidebar.restoreState(state.sidebar);
	window.tabs.restoreState(state.tabs);
	syncFieldToLog();
}
setInterval(() => {
	window.sendMainMessage("save-state", saveState());
}, STATE_SAVE_PERIOD_MS);
setInterval(() => {
	window.sendMainMessage("save-type-memory", window.typeMemory);
}, TYPE_MEMORY_SAVE_PERIOD_MS);
window.startDrag = (x, y, offsetX, offsetY, data) => {
	dragActive = true;
	dragOffsetX = offsetX;
	dragOffsetY = offsetY;
	dragLastX = x;
	dragLastY = y;
	dragData = data;
	DRAG_ITEM.hidden = false;
	DRAG_ITEM.style.left = (x - offsetX).toString() + "px";
	DRAG_ITEM.style.top = (y - offsetY).toString() + "px";
	document.body.style.cursor = "grabbing";
};
function dragMove(x, y) {
	if (dragActive) {
		DRAG_ITEM.style.left = (x - dragOffsetX).toString() + "px";
		DRAG_ITEM.style.top = (y - dragOffsetY).toString() + "px";
		dragLastX = x;
		dragLastY = y;
		window.dispatchEvent(new CustomEvent("drag-update", { detail: {
			end: false,
			x,
			y,
			data: dragData
		} }));
	}
}
window.addEventListener("mousemove", (event) => {
	dragMove(event.clientX, event.clientY);
});
function dragEnd() {
	if (dragActive) {
		dragActive = false;
		DRAG_ITEM.hidden = true;
		document.body.style.cursor = "";
		window.dispatchEvent(new CustomEvent("drag-update", { detail: {
			end: true,
			x: dragLastX,
			y: dragLastY,
			data: dragData
		} }));
	}
}
window.addEventListener("mouseup", () => {
	dragEnd();
});
const fpsDiv = document.getElementsByClassName("fps")[0];
const sampleLength = 10;
let frameTimes = [];
let periodic = () => {
	frameTimes.push(window.performance.now());
	while (frameTimes.length > sampleLength) frameTimes.shift();
	let fps = 0;
	if (frameTimes.length > 1) fps = 1e3 / ((frameTimes[frameTimes.length - 1] - frameTimes[0]) / (frameTimes.length - 1));
	fpsDiv.hidden = !window.fps;
	if (window.fps) fpsDiv.innerText = "FPS: " + fps.toFixed(1);
	window.requestAnimationFrame(periodic);
};
window.requestAnimationFrame(periodic);
function checkLiveAutoStart() {
	if (IS_LITE && window.preferences !== null && !liveAutoStartComplete) {
		startLive(DISTRIBUTION === Distribution.LiteDS ? "ds" : "robot");
		liveAutoStartComplete = true;
	}
}
window.getLoadingFields = () => {
	let output = /* @__PURE__ */ new Set();
	historicalSources.forEach((entry) => {
		entry.source.getLoadingFields().forEach((field) => output.add(field));
	});
	return output;
};
function startHistorical(path, clear = true, merge = false) {
	clear = clear || !merge;
	let originalTimelineRange = null;
	let originalTimelineIsMaxZoom = null;
	if (clear) {
		historicalSources.forEach((entry) => entry.source.stop());
		historicalSources = [];
		originalTimelineRange = window.selection.getTimelineRange();
		originalTimelineIsMaxZoom = window.selection.getTimelineIsMaxZoom();
		window.log = new Log();
		window.sidebar.refresh();
		window.tabs.refresh();
		syncFieldToLog();
	}
	liveSource?.stop();
	window.tuner = null;
	liveActive = false;
	liveConnected = false;
	setLoading(null);
	let updateLoading = () => {
		if (historicalSources.every((entry) => entry.progress === null)) historicalSources.forEach((entry) => entry.progressIncluded = false);
		let totalProgress = 0;
		let progressCount = 0;
		historicalSources.forEach((entry) => {
			if (!entry.progressIncluded) return;
			totalProgress += entry.progress === null ? 1 : entry.progress;
			progressCount++;
		});
		if (progressCount === 0) setLoading(null);
		else setLoading(totalProgress / progressCount);
	};
	rememberRunFolder(path);
	let source = new HistoricalDataSource();
	let sourceEntry = {
		source,
		path,
		progress: 0,
		progressIncluded: true
	};
	historicalSources.push(sourceEntry);
	source.openFile(window.log, path, merge ? "/Log" + (historicalSources.length - 1).toString() : "", (status) => {
		if (historicalSources.length === 1) {
			let components = historicalSources[0].path.split(window.platform === "win32" ? "\\" : "/");
			logFriendlyName = components[components.length - 1];
		} else logFriendlyName = historicalSources.length.toString() + " Log Files";
		switch (status) {
			case HistoricalDataSourceStatus.Reading:
			case HistoricalDataSourceStatus.DecodingInitial:
				setWindowTitle(logFriendlyName, "Loading");
				break;
			case HistoricalDataSourceStatus.DecodingField:
			case HistoricalDataSourceStatus.Idle:
				setWindowTitle(logFriendlyName);
				sourceEntry.progress = null;
				updateLoading();
				if (originalTimelineRange !== null && originalTimelineIsMaxZoom !== null) {
					window.selection.setTimelineRange(originalTimelineRange, originalTimelineIsMaxZoom);
					let newTimelineRange = window.selection.getTimelineRange();
					if (window.selection.getTimelineIsMaxZoom() && originalTimelineRange[0] >= 0 && newTimelineRange[0] < 0) window.selection.setTimelineRange([0, newTimelineRange[1]], false);
					originalTimelineRange = null;
					originalTimelineIsMaxZoom = null;
				}
				if (status === HistoricalDataSourceStatus.Idle || status === HistoricalDataSourceStatus.DecodingField) {
					maybeApplySimLayout(path);
					maybeSetUpCompare();
				}
				break;
			case HistoricalDataSourceStatus.Error:
				setWindowTitle(logFriendlyName, "Error");
				sourceEntry.progress = null;
				updateLoading();
				let message = "There was a problem while reading the log file. " + (path.endsWith(".csv") ? "Please check the documentation for more information on the required format of CSV files." : "Please try again.");
				if (source.getCustomError() !== null) message = source.getCustomError();
				window.sendMainMessage("error", {
					title: "Failed to open log",
					content: message
				});
				break;
			case HistoricalDataSourceStatus.Stopped: break;
		}
	}, (progress) => {
		sourceEntry.progress = progress;
		updateLoading();
	}, (hasNewFields) => {
		window.sidebar.refresh();
		if (hasNewFields) window.tabs.refresh();
	});
}
function startLive(sourceType) {
	historicalSources.forEach((entry) => entry.source.stop());
	historicalSources = [];
	liveSource?.stop();
	publisher?.stop();
	liveActive = true;
	setLoading(null);
	if (!window.preferences) return;
	if (sourceType === "ds") liveSource = new NT4Source(NT4Mode.DriverStation);
	else switch (window.preferences.liveMode) {
		case "nt4":
			liveSource = new NT4Source(NT4Mode.Default);
			break;
		case "nt4-akit":
			liveSource = new NT4Source(NT4Mode.AdvantageKit);
			break;
		case "nt4-systemcore":
			liveSource = new NT4Source(NT4Mode.Systemcore);
			break;
		case "phoenix":
			liveSource = new PhoenixDiagnosticsSource();
			break;
		case "rlog":
			liveSource = new RLOGServerSource();
			break;
		case "ftcdashboard":
			liveSource = new FTCDashboardSource();
			break;
	}
	let address = "";
	if (IS_LITE) address = window.location.hostname;
	else if (sourceType === "sim" || sourceType === "ds") address = "127.0.0.1";
	else if (window.preferences) address = getRobotAddress(window.preferences, window.platform);
	liveSource.connect(address, (status) => {
		switch (status) {
			case LiveDataSourceStatus.Connecting:
				setWindowTitle(address, "Searching");
				break;
			case LiveDataSourceStatus.Active:
				setWindowTitle(address);
				break;
			case LiveDataSourceStatus.Error:
				setWindowTitle(address, "Error");
				window.sendMainMessage("error", {
					title: "Problem with live source",
					content: "There was a problem while connecting to the live source. Please check your connection settings and try again."
				});
				break;
		}
		if (status !== LiveDataSourceStatus.Active) window.selection.setLiveDisconnected();
	}, (log, timeSupplier) => {
		liveConnected = true;
		window.log = log;
		window.selection.setLiveConnected(timeSupplier);
		window.sidebar.refresh();
		window.tabs.refresh();
	});
	window.tuner = liveSource.getTuner();
}
document.addEventListener("dragover", (event) => {
	event.preventDefault();
});
document.addEventListener("drop", (event) => {
	event.preventDefault();
	event.stopPropagation();
	if (event.dataTransfer) {
		let files = [];
		for (const file of event.dataTransfer.files) files.push(window.electron.getFilePath(file));
		const cad = files.filter((file) => isCadFile(file));
		if (cad.length > 0 && cad.length === files.length) importCadFile(cad[0]);
		else if (files.length > 0) window.sendMainMessage("open-files-request", { files });
	}
});
window.sendMainMessage = (name, data) => {
	if (window.messagePort !== null) {
		let message = {
			name,
			data
		};
		window.messagePort.postMessage(message);
	}
};
window.addEventListener("message", (event) => {
	if (event.data === "port") {
		window.messagePort = event.ports[0];
		window.messagePort.onmessage = (event) => {
			let message = event.data;
			handleMainMessage(message);
		};
	}
});
document.getElementsByClassName("import-cad-button")[0].addEventListener("click", () => openRobotCadImport());
UPDATE_BUTTON.addEventListener("click", () => {
	window.sendMainMessage("prompt-update");
});
setInterval(() => {
	if (window.platform === "darwin") {
		let range = window.log.getTimestampRange();
		let liveTime = window.selection.getCurrentLiveTime();
		if (liveTime !== null) range[1] = liveTime;
		let selectedTime = window.selection.getSelectedTime();
		if (selectedTime === null) selectedTime = range[0];
		let timePercent = clampValue(scaleValue(selectedTime, range, [0, 1]), 0, 1);
		window.sendMainMessage("update-touch-bar-slider", timePercent);
	}
}, 1e3 / 60);
async function handleMainMessage(message) {
	switch (message.name) {
		case "show-when-ready":
			window.requestAnimationFrame(() => {
				window.sendMainMessage("show");
			});
			break;
		case "restore-state":
			restoreState(message.data);
			if (window.preferences?.plainMode) removeSolversTabs();
			break;
		case "restore-type-memory":
			window.typeMemory = message.data;
			break;
		case "set-fullscreen":
			window.isFullscreen = message.data;
			updateFancyWindow();
			break;
		case "set-focused":
			window.isFocused = message.data;
			Array.from(document.getElementsByTagName("button")).forEach((button) => {
				if (window.isFocused) button.classList.remove("blurred");
				else button.classList.add("blurred");
			});
			break;
		case "set-battery":
			window.isBattery = message.data;
			break;
		case "cin-scene":
		case "cin-sample":
		case "cin-preset":
		case "cin-record":
		case "cin-live-look":
			handleCinematicMessage(message.name, message.data);
			break;
		case "set-version":
			window.platform = message.data.platform;
			window.platformRelease = message.data.platformRelease;
			window.platformArch = message.data.platformArch;
			window.appVersion = message.data.appVersion;
			updateFancyWindow();
			break;
		case "robot-cad-installed":
			useRobotModel(message.data, true);
			robotCadAdded(message.data);
			break;
		case "open-robot-cad-import":
			openRobotCadImport();
			break;
		case "set-preferences":
			window.preferences = message.data;
			if (window.preferences?.plainMode) removeSolversTabs();
			checkLiveAutoStart();
			break;
		case "set-assets":
			if (JSON.stringify(window.assets) !== JSON.stringify(message.data)) {
				let oldHadFailed = window.assets && window.assets.loadFailures.length > 0;
				let newHasFailed = message.data && message.data.loadFailures.length > 0;
				window.assets = message.data;
				window.tabs.newAssets();
				retryRobotModelCheck();
				syncFieldToLog();
				if (newHasFailed) console.warn("Failed to load: " + window.assets.loadFailures.join(", ") + ". Check that all assets follow the format described in the SolversScope documentation.");
				if (newHasFailed && !oldHadFailed) window.sendMainMessage("error", {
					title: "Failed to load assets",
					content: "Some asset files failed to load. Check the developer console for details."
				});
				if (!newHasFailed && oldHadFailed) console.log("All assets loaded successfully");
			}
			break;
		case "set-active-satellites":
			window.tabs.setActiveSatellites(message.data);
			break;
		case "call-selection-setter":
			let uuid = message.data.uuid;
			let name = message.data.name;
			let args = message.data.args;
			if (window.tabs.isValidUUID(uuid)) switch (name) {
				case "setHoveredTime":
					window.selection.setHoveredTime(args[0]);
					break;
				case "setSelectedTime":
					window.selection.setSelectedTime(args[0]);
					break;
				case "goIdle":
					window.selection.goIdle();
					break;
				case "play":
					window.selection.play();
					break;
				case "pause":
					window.selection.pause();
					break;
				case "togglePlayback":
					window.selection.togglePlayback();
					break;
				case "lock":
					window.selection.lock();
					break;
				case "unlock":
					window.selection.unlock();
					break;
				case "toggleLock":
					window.selection.toggleLock();
					break;
				case "stepCycle":
					window.selection.stepCycle(args[0]);
					break;
				case "setGrabZoomRange":
					window.selection.setGrabZoomRange(args[0]);
					break;
				case "finishGrabZoom":
					window.selection.finishGrabZoom();
					break;
				case "applyTimelineScroll":
					window.selection.applyTimelineScroll(args[0], args[1], args[2]);
					break;
			}
			break;
		case "zoom-enabled":
			{
				let enabledData = getEnabledData(window.log);
				let range = window.log.getTimestampRange();
				let firstEnableIndex = enabledData === null ? -1 : enabledData.values.findIndex((value) => value);
				let lastDisableIndex = -1;
				if (firstEnableIndex !== -1) {
					range[0] = enabledData.timestamps[firstEnableIndex];
					lastDisableIndex = enabledData === null ? -1 : enabledData.values.findLastIndex((value) => !value);
					if (enabledData !== null && enabledData.values.length > 0 && enabledData.values[enabledData.values.length - 1]) lastDisableIndex = -1;
					if (lastDisableIndex < firstEnableIndex) lastDisableIndex = -1;
					if (lastDisableIndex !== -1) range[1] = enabledData.timestamps[lastDisableIndex];
				}
				window.selection.unlock();
				window.selection.setTimelineRange(range, false);
			}
			break;
		case "show-update-button":
			document.documentElement.style.setProperty("--show-update-button", message.data ? "1" : "0");
			UPDATE_BUTTON.hidden = !message.data;
			break;
		case "show-feedback-button":
			document.documentElement.style.setProperty("--show-feedback-button", message.data ? "1" : "0");
			FEEDBACK_BUTTON.hidden = !message.data;
			break;
		case "historical-data":
			historicalSources.forEach((entry) => {
				entry.source.handleMainMessage(message.data);
			});
			break;
		case "live-data":
			if (liveSource !== null) liveSource.handleMainMessage(message.data);
			break;
		case "open-files":
			let files = message.data.files;
			let merge = message.data.merge;
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot open file" + (files.length !== 1 ? "s" : ""),
				content: "Please wait for the export to finish, then try again."
			});
			else if (merge && (liveActive || historicalSources.length === 0)) window.sendMainMessage("error", {
				title: "Cannot insert file" + (files.length !== 1 ? "s" : ""),
				content: "No log files are currently loaded. Choose \"Open Log(s)\" to load new files."
			});
			else files.forEach((file, index) => {
				if (merge) startHistorical(file, false, true);
				else startHistorical(file, index === 0, files.length > 1);
			});
			break;
		case "compare-runs":
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot compare runs",
				content: "Please wait for the export to finish, then try again."
			});
			else {
				const runs = beginCompare(message.data.files);
				runs.forEach((file, index) => startHistorical(file, index === 0, runs.length > 1));
			}
			break;
		case "runs-list":
			handleRunsList(message.data);
			break;
		case "sim-autos-list":
			handleSimAutosList(message.data);
			break;
		case "sim-autos-progress":
			handleSimAutosProgress(message.data);
			break;
		case "sim-autos-done":
			handleSimAutosDone(message.data);
			break;
		case "load-runs-into-tab":
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot load the runs",
				content: "Please wait for the export to finish, then try again."
			});
			else {
				const runs = beginCompare(message.data.files, message.data.uuid);
				runs.forEach((file, index) => startHistorical(file, index === 0, runs.length > 1));
			}
			break;
		case "load-run-into-field":
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot load the run",
				content: "Please wait for the export to finish, then try again."
			});
			else {
				const first = liveActive || historicalSources.length === 0;
				const prefix = first ? "" : "/Log" + historicalSources.length.toString();
				queueRunForField(message.data.file, prefix, message.data.uuid, message.data.pane);
				startHistorical(message.data.file, first, !first);
			}
			break;
		case "start-live":
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot connect",
				content: "Please wait for the export to finish, then try again."
			});
			else startLive(message.data);
			break;
		case "start-publish":
			if (liveActive) window.sendMainMessage("error", {
				title: "Cannot publish",
				content: "Publishing is not allowed from a live source."
			});
			else if (!("NT" in window.log.getFieldTree())) window.sendMainMessage("error", {
				title: "Cannot publish",
				content: "Please open a log file with NetworkTables data, then try again."
			});
			else {
				let mockProgress = 0;
				let mockProgressStart = (/* @__PURE__ */ new Date()).getTime();
				let mockProgressInterval = setInterval(() => {
					mockProgress = calcMockProgress(((/* @__PURE__ */ new Date()).getTime() - mockProgressStart) / 1e3, 1);
					setLoading(mockProgress);
				}, 1e3 / 60);
				if (historicalSources.length > 0) await historicalSources[0].source.loadAllFields();
				clearInterval(mockProgressInterval);
				publisher?.stop();
				publisher = new NT4Publisher(message.data, (status) => {
					if (logFriendlyName === null) return;
					switch (status) {
						case NT4PublisherStatus.Connecting:
							setWindowTitle(logFriendlyName, "Searching");
							break;
						case NT4PublisherStatus.Active:
							setWindowTitle(logFriendlyName, "Publishing");
							break;
						case NT4PublisherStatus.Stopped:
							setWindowTitle(logFriendlyName);
							break;
					}
				});
			}
			break;
		case "stop-publish":
			publisher?.stop();
			break;
		case "set-playback-options":
			window.selection.setPlaybackSpeed(message.data.speed);
			window.selection.setPlaybackLooping(message.data.looping);
			break;
		case "toggle-sidebar":
			window.sidebar.toggleVisible();
			break;
		case "toggle-controls":
			window.tabs.toggleControlsVisible();
			break;
		case "new-tab":
			window.tabs.addTab(message.data);
			break;
		case "new-satellite":
			window.tabs.newSatellite();
			break;
		case "move-tab":
			window.tabs.setSelected(window.tabs.getSelectedTab() + message.data);
			break;
		case "shift-tab":
			window.tabs.shift(window.tabs.getSelectedTab(), message.data);
			break;
		case "close-tab":
			window.tabs.close(window.tabs.getSelectedTab(), message.data);
			break;
		case "rename-tab":
			window.tabs.renameTab(message.data.index, message.data.name);
			break;
		case "source-list-type-response":
			{
				let uuid = message.data.uuid;
				let state = message.data.state;
				if (uuid in SourceList.typePromptCallbacks) SourceList.typePromptCallbacks[uuid](state);
			}
			break;
		case "source-list-clear-response":
			{
				let uuid = message.data.uuid;
				if (uuid in SourceList.clearPromptCallbacks) SourceList.clearPromptCallbacks[uuid]();
			}
			break;
		case "set-robot-mode-visible":
			window.tabs.setRobotModeVisible(message.data.showRobotMode);
			break;
		case "edit-axis":
			window.tabs.editAxis(message.data.legend, message.data.lockedRange, message.data.unitConversion, message.data.filter);
			break;
		case "clear-axis":
			window.tabs.clearAxis(message.data);
			break;
		case "set-3d-camera":
			window.tabs.set3DCamera(message.data);
			break;
		case "set-2d-camera":
			window.tabs.set2DCamera(message.data);
			break;
		case "edit-fov":
			window.tabs.setFov(message.data);
			break;
		case "add-table-range":
			window.tabs.addTableRange(message.data.controllerUUID, message.data.rendererUUID, message.data.range);
			break;
		case "video-data":
			window.tabs.processVideoData(message.data);
			break;
		case "start-export":
			let logPath = historicalSources.length > 0 ? historicalSources[0].path : null;
			if (isExporting) window.sendMainMessage("error", {
				title: "Cannot export data",
				content: "Please wait for the previous export to finish, then try again."
			});
			else if (logPath === null && !liveConnected) window.sendMainMessage("error", {
				title: "Cannot export data",
				content: "Please open a log file or connect to a live source, then try again."
			});
			else {
				setExporting(true);
				const incompleteWarning = liveConnected && (window.preferences?.liveSubscribeMode === "low-bandwidth" || window.preferences?.liveMode === "phoenix");
				const supportsAkit = window.log.getFieldKeys().find((key) => AKIT_TIMESTAMP_KEYS.includes(key)) !== void 0;
				window.sendMainMessage("prompt-export", {
					path: logPath,
					incompleteWarning,
					supportsAkit
				});
			}
			break;
		case "cancel-export":
			setExporting(false);
			break;
		case "prepare-export":
			let mockProgress = 0;
			let mockProgressStart = (/* @__PURE__ */ new Date()).getTime();
			let mockProgressInterval = setInterval(() => {
				mockProgress = calcMockProgress(((/* @__PURE__ */ new Date()).getTime() - mockProgressStart) / 1e3, .25);
				setLoading(mockProgress);
			}, 1e3 / 60);
			await Promise.all(historicalSources.map((entry) => entry.source.loadAllFields()));
			try {
				const content = await WorkerManager.request("../bundles/exportWorker.js", {
					options: message.data.options,
					log: window.log.toSerialized()
				}, (progress) => {
					clearInterval(mockProgressInterval);
					setLoading(scaleValue(progress, [0, 1], [mockProgress, 1]));
				});
				window.sendMainMessage("write-export", {
					path: message.data.path,
					content
				});
			} catch {
				window.sendMainMessage("error", {
					title: "Failed to export data",
					content: "There was a problem while converting to the export format. Please try again."
				});
				setLoading(null);
			} finally {
				setExporting(false);
			}
			break;
		case "finish-export":
			setLoading(null);
			break;
		case "update-touch-bar-slider":
			let range = window.log.getTimestampRange();
			let liveTime = window.selection.getCurrentLiveTime();
			if (liveTime !== null) range[1] = liveTime;
			window.selection.setSelectedTime(scaleValue(message.data, [0, 1], range));
			break;
		default:
			console.warn("Unknown message from main process", message);
			break;
	}
}
//#endregion
