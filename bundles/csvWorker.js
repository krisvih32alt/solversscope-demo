// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
//#region src/hub/dataSources/csv/CSVDecoder.ts
var CSVDecoder = class {
	parseEntry(log, timestamp, key, valueRaw) {
		if (valueRaw == "(empty)") {
			log.putRaw(key, timestamp, new Uint8Array());
			return;
		}
		if (/^([0123456789abcdef]{2}-)+[0123456789abcdef]{2}(-\.\.\.)?$/.test(valueRaw)) try {
			const valueSplit = valueRaw.split("-");
			if (valueSplit.at(-1) === "...") valueSplit.pop();
			for (const byte of valueSplit) if (byte.length != 2) throw "Invalid byte: " + byte;
			const value = valueSplit.map((value) => Number.parseInt(value, 16));
			for (const byte of value) if (!Number.isInteger(byte) || byte < 0 || byte > 255) throw "Invalid byte: " + byte;
			log.putRaw(key, timestamp, Uint8Array.from(value));
			return;
		} catch (e) {
			console.error("Failed to parse raw: " + valueRaw, e);
		}
		if (valueRaw.startsWith("[") && valueRaw.endsWith("]")) try {
			let value = valueRaw.slice(1, -1).split("; ");
			if (value.length === 1 && value[0].length === 0) value = [];
			if (value.at(-1) === "...") value.pop();
			value = value.map((value) => JSON.parse(value));
			log.putUnknownStruct(key, timestamp, value, true);
			return;
		} catch (e) {
			console.error("Failed to parse array: " + valueRaw, e);
		}
		try {
			const value = JSON.parse(valueRaw);
			log.putUnknownStruct(key, timestamp, value, true);
		} catch (e) {
			if (/^[0123456789abcdef]{2}$/.test(valueRaw)) {
				const value = Number.parseInt(valueRaw, 16);
				if (Number.isInteger(value) && value >= 0 && value <= 255) {
					log.putRaw(key, timestamp, Uint8Array.from([value]));
					return;
				}
			}
			throw e;
		}
	}
	decode(log, data, progressCallback) {
		const rows = data.split("\n");
		if (rows[0] == [
			"Timestamp",
			"Key",
			"Value"
		].join(",")) rows.forEach((row, rowIndex) => {
			if (rowIndex == 0 || row.length == 0) return;
			const columns = row.split(",");
			if (columns.length != 3) throw `Invalid number of columns (expected 3): ${columns.length}`;
			const [timestampRaw, key, valueRaw] = columns;
			const timestamp = Number.parseFloat(timestampRaw);
			this.parseEntry(log, timestamp, key, valueRaw);
			if (progressCallback !== void 0) progressCallback(rowIndex / rows.length);
		});
		else if (rows[0].startsWith("Timestamp")) {
			let keys = rows[0].split(",");
			rows.forEach((row, rowIndex) => {
				if (rowIndex == 0 || row.length == 0) return;
				const columns = row.split(",");
				if (columns.length != keys.length) throw `Invalid number of columns (expected ${keys.length}): ${columns.length}`;
				const timestamp = Number.parseFloat(columns[0]);
				columns.forEach((column, columnIndex) => {
					if (columnIndex == 0) return;
					this.parseEntry(log, timestamp, keys[columnIndex], column);
				});
				if (progressCallback !== void 0) progressCallback(rowIndex / rows.length);
			});
		} else throw `Could not recognize columns: ${rows[0]}`;
	}
};
//#endregion
//#region src/hub/dataSources/csv/csvWorker.ts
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
	try {
		let decodedData = new TextDecoder().decode(request.data[0]);
		let log = new Log(false);
		new CSVDecoder().decode(log, decodedData, progress);
		log.getChangedFields();
		progress(1);
		sendResponse({
			type: "initial",
			log: log.toSerialized(),
			isPartial: false
		});
	} catch (e) {
		console.error(e);
		sendResponse({ type: "failed" });
		return;
	}
};
//#endregion
