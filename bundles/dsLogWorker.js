// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
//#region src/hub/dataSources/dslog/DSUtil.ts
function convertLVTime(seconds, fractional) {
	let time = -2082826800;
	time += Number(seconds);
	time += Number(fractional) / Math.pow(2, 64);
	return time;
}
function getPDType(id) {
	if (id === 33) return PowerDistributionType.REV;
	if (id === 25) return PowerDistributionType.CTRE;
	return PowerDistributionType.None;
}
var PowerDistributionType;
(function(PowerDistributionType) {
	PowerDistributionType[PowerDistributionType["REV"] = 0] = "REV";
	PowerDistributionType[PowerDistributionType["CTRE"] = 1] = "CTRE";
	PowerDistributionType[PowerDistributionType["None"] = 2] = "None";
})(PowerDistributionType || (PowerDistributionType = {}));
//#endregion
//#region src/hub/dataSources/dslog/DSEventsReader.ts
var DSEventsReader = class {
	data;
	dataView;
	textDecoder = new TextDecoder("UTF-8");
	constructor(data) {
		this.data = data;
		this.dataView = new DataView(data.buffer);
	}
	getVersion() {
		return this.dataView.getInt32(0);
	}
	isSupportedVersion() {
		return this.getVersion() === 4;
	}
	getTimestamp() {
		return convertLVTime(this.dataView.getBigInt64(4), this.dataView.getBigUint64(12));
	}
	forEach(callback) {
		if (!this.isSupportedVersion()) throw "Log is not a supported version";
		let position = 20;
		let startTime = this.getTimestamp();
		while (true) {
			let timestamp = convertLVTime(this.dataView.getBigInt64(position), this.dataView.getBigUint64(position + 8));
			position += 16;
			let length = this.dataView.getInt32(position);
			position += 4;
			let text = this.textDecoder.decode(this.data.subarray(position, position + length));
			position += length;
			let adjustedTimestamp = timestamp - startTime;
			[
				"<TagVersion>",
				"<time>",
				"<count>",
				"<flags>",
				"<Code>",
				"<location>",
				"<stack>"
			].forEach((tag) => {
				while (text.includes(tag)) {
					let tagIndex = text.indexOf(tag);
					let nextIndex = text.indexOf("<", tagIndex + 1);
					text = text.slice(0, tagIndex) + text.slice(nextIndex);
				}
			});
			text = text.replaceAll("<message> ", "");
			text = text.replaceAll("<details> ", "");
			text = text.trim();
			callback({
				timestamp: adjustedTimestamp,
				text
			});
			if (position >= this.data.length) break;
		}
	}
};
//#endregion
//#region src/hub/dataSources/dslog/DSLogReader.ts
var DSLogReader = class {
	PERIOD_SECS = .02;
	data;
	dataView;
	constructor(data) {
		this.data = data;
		this.dataView = new DataView(data.buffer);
	}
	getVersion() {
		return this.dataView.getInt32(0);
	}
	isSupportedVersion() {
		return this.getVersion() === 4;
	}
	getTimestamp() {
		return convertLVTime(this.dataView.getBigInt64(4), this.dataView.getBigUint64(12));
	}
	forEach(callback) {
		if (!this.isSupportedVersion()) throw "Log is not a supported version";
		let position = 20;
		let timestamp = 0;
		let lastBatteryVolts = 0;
		try {
			while (true) {
				let mask = this.dataView.getUint8(position + 5);
				let batteryVolts = this.dataView.getUint16(position + 2) / Math.pow(2, 8);
				if (batteryVolts > 20) batteryVolts = lastBatteryVolts;
				else lastBatteryVolts = batteryVolts;
				let entry = {
					timestamp,
					tripTimeMs: this.dataView.getUint8(position) * .5,
					packetLoss: Math.min(Math.max(this.dataView.getInt8(position + 1) * 4 * .01, 0), 1),
					batteryVolts,
					cpuUtilization: this.dataView.getUint8(position + 4) * .5 * .01,
					brownout: (mask & 128) === 0,
					watchdog: (mask & 64) === 0,
					dsTeleop: (mask & 32) === 0,
					dsDisabled: (mask & 8) === 0,
					robotTeleop: (mask & 4) === 0,
					robotAuto: (mask & 2) === 0,
					robotDisabled: (mask & 1) === 0,
					canUtilization: this.dataView.getUint8(position + 6) * .5 * .01,
					wifiDb: this.dataView.getUint8(position + 7) * .5,
					wifiMb: this.dataView.getUint16(position + 8) / Math.pow(2, 8),
					powerDistributionCurrents: []
				};
				position += 10;
				let pdType = getPDType(this.dataView.getUint8(position + 3));
				position += 4;
				let currents = [];
				switch (pdType) {
					case PowerDistributionType.REV:
						position += 1;
						let revBooleans = [];
						this.data.subarray(position, position + 27).forEach((byte) => {
							for (let i = 0; i < 8; i++) revBooleans.push((byte & 1 << i) !== 0);
						});
						position += 27;
						for (let i = 0; i < 20; i++) {
							let readPosition = Math.floor(i / 3) * 32 + i % 3 * 10;
							let value = 0;
							for (let i = 0; i < 10; i++) value += revBooleans[readPosition + i] ? Math.pow(2, i) : 0;
							currents.push(value / 8);
						}
						for (let i = 0; i < 4; i++) currents[i + 20] = this.data[position + i] / 16;
						position += 4;
						position += 1;
						break;
					case PowerDistributionType.CTRE:
						position += 1;
						let ctreBooleans = [];
						this.data.subarray(position, position + 21).forEach((byte) => {
							for (let i = 0; i < 8; i++) ctreBooleans.push((byte & 1 << i) !== 0);
						});
						for (let i = 0; i < 16; i++) {
							let readPosition = Math.floor(i / 6) * 64 + i % 6 * 10;
							let value = 0;
							for (let i = 0; i < 8; i++) value += ctreBooleans[readPosition + i] ? Math.pow(2, i) : 0;
							currents.push(value / 8);
						}
						position += 24;
						break;
					case PowerDistributionType.None: break;
				}
				entry.powerDistributionCurrents = currents;
				callback(entry);
				timestamp += this.PERIOD_SECS;
				if (position >= this.data.length) break;
			}
		} catch (error) {
			console.error("Problem reading DS log file, see below");
			console.error(error);
		}
	}
};
//#endregion
//#region src/hub/dataSources/dslog/dsLogWorker.ts
function sendResponse(response) {
	self.postMessage(response);
}
self.onmessage = (event) => {
	let request = event.data;
	if (request.type !== "start") return;
	sendResponse({
		type: "progress",
		value: 1
	});
	let log = new Log();
	if (request.data[0] !== null) {
		let dsLog = new DSLogReader(request.data[0]);
		if (!dsLog.isSupportedVersion()) {
			sendResponse({ type: "failed" });
			return;
		}
		dsLog.forEach((entry) => {
			log.putNumber("/DSLog/TripTimeMS", entry.timestamp, entry.tripTimeMs);
			log.putNumber("/DSLog/PacketLoss", entry.timestamp, entry.packetLoss);
			log.putNumber("/DSLog/BatteryVoltage", entry.timestamp, entry.batteryVolts);
			log.putNumber("/DSLog/CPUUtilization", entry.timestamp, entry.cpuUtilization);
			log.putBoolean("/DSLog/Status/Brownout", entry.timestamp, entry.brownout);
			log.putBoolean("/DSLog/Status/Watchdog", entry.timestamp, entry.watchdog);
			log.putBoolean("/DSLog/Status/DSTeleop", entry.timestamp, entry.dsTeleop);
			log.putBoolean("/DSLog/Status/DSDisabled", entry.timestamp, entry.dsDisabled);
			log.putBoolean("/DSLog/Status/RobotTeleop", entry.timestamp, entry.robotTeleop);
			log.putBoolean("/DSLog/Status/RobotAuto", entry.timestamp, entry.robotAuto);
			log.putBoolean("/DSLog/Status/RobotDisabled", entry.timestamp, entry.robotDisabled);
			log.putNumber("/DSLog/CANUtilization", entry.timestamp, entry.canUtilization);
			log.putNumberArray("/DSLog/PowerDistributionCurrents", entry.timestamp, entry.powerDistributionCurrents);
		});
	}
	if (request.data[1] !== null) {
		let dsEvents = new DSEventsReader(request.data[1]);
		if (!dsEvents.isSupportedVersion()) {
			sendResponse({ type: "failed" });
			return;
		}
		dsEvents.forEach((entry) => {
			log.putString("/DSEvents", entry.timestamp, entry.text);
		});
	}
	sendResponse({
		type: "initial",
		log: log.toSerialized(),
		isPartial: false
	});
};
//#endregion
