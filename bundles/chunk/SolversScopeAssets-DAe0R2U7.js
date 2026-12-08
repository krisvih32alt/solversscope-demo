// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Units } from "./units-BF5kJkqA.js";
//#region src/hub/WorkerManager.ts
var WorkerManager = class WorkerManager {
	static globalRequestId = 0;
	static workers = {};
	static request(script, payload, progressCallback) {
		const requestId = this.globalRequestId++;
		return new Promise((resolve, reject) => {
			const worker = new Worker(script, { type: "module" });
			this.workers[requestId] = {
				worker,
				resolve,
				reject,
				progress: progressCallback
			};
			worker.onmessage = this.handleResponse;
			worker.postMessage({
				id: requestId,
				payload
			});
		});
	}
	static handleResponse(event) {
		let message = event.data;
		let deleteWorker = () => {
			WorkerManager.workers[message.id].worker.terminate();
			delete WorkerManager.workers[message.id];
		};
		if (message.id in WorkerManager.workers) if ("payload" in message) {
			let resolve = WorkerManager.workers[message.id].resolve;
			deleteWorker();
			resolve(message.payload);
		} else if ("progress" in message) {
			let progress = WorkerManager.workers[message.id].progress;
			if (progress !== void 0) progress(message.progress);
		} else {
			let reject = WorkerManager.workers[message.id].reject;
			deleteWorker();
			reject(null);
		}
	}
};
//#endregion
//#region src/shared/SolversScopeAssets.ts
const FRC_STANDARD_FIELD_LENGTH = Units.convert(54, "feet", "meters");
const FRC_STANDARD_FIELD_WIDTH = Units.convert(27, "feet", "meters");
const FTC_STANDARD_FIELD_LENGTH = Units.convert(12, "feet", "meters");
const FTC_STANDARD_FIELD_WIDTH = Units.convert(12, "feet", "meters");
const ALLIANCE_STATION_WIDTH = Units.convert(69, "inches", "meters");
const DEFAULT_DRIVER_STATIONS_FRC = [
	[FRC_STANDARD_FIELD_LENGTH / 2, -ALLIANCE_STATION_WIDTH],
	[FRC_STANDARD_FIELD_LENGTH / 2, 0],
	[FRC_STANDARD_FIELD_LENGTH / 2, ALLIANCE_STATION_WIDTH],
	[-FRC_STANDARD_FIELD_LENGTH / 2, ALLIANCE_STATION_WIDTH],
	[-FRC_STANDARD_FIELD_LENGTH / 2, 0],
	[-FRC_STANDARD_FIELD_LENGTH / 2, -ALLIANCE_STATION_WIDTH]
];
const DEFAULT_DRIVER_STATION_Y_OFFSET_FTC = FTC_STANDARD_FIELD_LENGTH / 2 + Units.convert(39, "inches", "meters");
const DEFAULT_DRIVER_STATIONS_FTC = [
	[DEFAULT_DRIVER_STATION_Y_OFFSET_FTC, -FTC_STANDARD_FIELD_WIDTH / 6],
	[DEFAULT_DRIVER_STATION_Y_OFFSET_FTC, FTC_STANDARD_FIELD_WIDTH / 6],
	[-DEFAULT_DRIVER_STATION_Y_OFFSET_FTC, FTC_STANDARD_FIELD_WIDTH / 6],
	[-DEFAULT_DRIVER_STATION_Y_OFFSET_FTC, -FTC_STANDARD_FIELD_WIDTH / 6]
];
const BuiltIn3dFields = [
	{
		name: "Evergreen",
		path: "",
		id: "FRC:Evergreen",
		isFTC: false,
		coordinateSystem: "center-red",
		useGrid: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: Units.convert(FRC_STANDARD_FIELD_LENGTH, "meters", "inches"),
		heightInches: Units.convert(FRC_STANDARD_FIELD_WIDTH, "meters", "inches"),
		driverStations: DEFAULT_DRIVER_STATIONS_FRC,
		gamePieces: [],
		aprilTags: []
	},
	{
		name: "Evergreen",
		path: "",
		id: "FTC:Evergreen",
		isFTC: true,
		coordinateSystem: "center-red",
		useGrid: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: Units.convert(FTC_STANDARD_FIELD_LENGTH, "meters", "inches"),
		heightInches: Units.convert(FTC_STANDARD_FIELD_WIDTH, "meters", "inches"),
		driverStations: DEFAULT_DRIVER_STATIONS_FTC,
		gamePieces: [],
		aprilTags: []
	},
	{
		name: "Axes",
		path: "",
		id: "FRC:Axes",
		isFTC: false,
		coordinateSystem: "center-red",
		useGrid: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: Units.convert(FRC_STANDARD_FIELD_LENGTH, "meters", "inches"),
		heightInches: Units.convert(FRC_STANDARD_FIELD_WIDTH, "meters", "inches"),
		driverStations: DEFAULT_DRIVER_STATIONS_FRC,
		gamePieces: [],
		aprilTags: []
	},
	{
		name: "Axes",
		path: "",
		id: "FTC:Axes",
		isFTC: true,
		coordinateSystem: "center-red",
		useGrid: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: Units.convert(FTC_STANDARD_FIELD_LENGTH, "meters", "inches"),
		heightInches: Units.convert(FTC_STANDARD_FIELD_WIDTH, "meters", "inches"),
		driverStations: DEFAULT_DRIVER_STATIONS_FTC,
		gamePieces: [],
		aprilTags: []
	}
];
//#endregion
export { FRC_STANDARD_FIELD_LENGTH as a, FTC_STANDARD_FIELD_WIDTH as c, DEFAULT_DRIVER_STATIONS_FTC as i, WorkerManager as l, BuiltIn3dFields as n, FRC_STANDARD_FIELD_WIDTH as o, DEFAULT_DRIVER_STATIONS_FRC as r, FTC_STANDARD_FIELD_LENGTH as s, ALLIANCE_STATION_WIDTH as t };
