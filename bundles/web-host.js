// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { i as mergePreferences, n as getLiveModeName, t as DEFAULT_PREFS } from "./chunk/Preferences-V8eaWBZe.js";
import { i as Distribution, n as COPYRIGHT, r as DISTRIBUTION, t as BUILD_DATE } from "./chunk/buildConstants-D3_xkFkO.js";
import { n as LineGraphFilter_default, t as Units } from "./chunk/units-BF5kJkqA.js";
import { o as checkArrayType, u as formatDate } from "./chunk/util-BgHlotQN.js";
import { a as getNewTabTypes, i as getDefaultTabTitle, o as getTabAccelerator, r as TabType_default, s as getTabIcon, t as Field2dCameraMode } from "./chunk/Field2dCameraMode-alg72JTJ.js";
import { i as ensureThemeContrast } from "./chunk/Colors-B1I1agdB.js";
import { i as DEFAULT_DRIVER_STATIONS_FTC, l as WorkerManager, r as DEFAULT_DRIVER_STATIONS_FRC } from "./chunk/SolversScopeAssets-DAe0R2U7.js";
import { a as ALT, c as closeMenu, d as withShortcut, i as withBuild, l as initMenus, n as initPopups, o as MODIFIER, r as openPopupWindow, s as checked, t as closePopupWindow, u as openMenu } from "./chunk/popups-33dvtVr0.js";
//#region src/main/lite/dsLayout.ts
const DEFAULT_DS_LAYOUT = {
	sidebar: {
		width: 300,
		expanded: ["/Control", "/Status"]
	},
	tabs: {
		selected: DISTRIBUTION !== Distribution.LiteDS ? 1 : 0,
		tabs: [
			...DISTRIBUTION !== Distribution.LiteDS ? [{
				type: TabType_default.Documentation,
				title: "",
				controller: null,
				controllerUUID: "0",
				renderer: "",
				controlsHeight: 0
			}] : [],
			{
				type: TabType_default.Console,
				title: "",
				controller: "DS:/Dscomm/Console",
				controllerUUID: "1",
				renderer: { highlight: true },
				controlsHeight: 0
			},
			{
				type: TabType_default.LineGraph,
				title: "Communication",
				controller: {
					leftSources: [{
						type: "stepped",
						logKey: "DS:/Dscomm/Status/Timing/Rtt",
						logType: "Number",
						visible: true,
						options: {
							color: "#3b875a",
							size: "normal"
						}
					}],
					rightSources: [{
						type: "stepped",
						logKey: "DS:/Dscomm/Status/Timing/LostPackets",
						logType: "Number",
						visible: true,
						options: {
							color: "#e5b31b",
							size: "normal"
						}
					}],
					discreteSources: [
						{
							type: "stripes",
							logKey: "DS:/Dscomm/Status/Connection/HasTcpConn",
							logType: "Boolean",
							visible: true,
							options: { color: "#2b66a2" }
						},
						{
							type: "stripes",
							logKey: "DS:/Dscomm/Status/Robot/HasUserCode",
							logType: "Boolean",
							visible: true,
							options: { color: "#80588e" }
						},
						{
							type: "stripes",
							logKey: "DS:/Dscomm/Status/Robot/HasUserCodeReady",
							logType: "Boolean",
							visible: true,
							options: { color: "#e48b32" }
						}
					],
					leftLockedRange: null,
					rightLockedRange: null,
					leftUnitConversion: {
						autoTarget: null,
						preset: null
					},
					rightUnitConversion: {
						autoTarget: null,
						preset: null
					},
					leftFilter: 0,
					rightFilter: 0,
					showRobotMode: true
				},
				controllerUUID: "2",
				renderer: null,
				controlsHeight: 200
			},
			{
				type: TabType_default.LineGraph,
				title: "Power",
				controller: {
					leftSources: [{
						type: "stepped",
						logKey: "DS:/Dscomm/Status/Power/Battery",
						logType: "Number",
						visible: true,
						options: {
							color: "#e5b31b",
							size: "normal"
						}
					}],
					rightSources: [],
					discreteSources: [],
					leftLockedRange: null,
					rightLockedRange: null,
					leftUnitConversion: {
						autoTarget: null,
						preset: null
					},
					rightUnitConversion: {
						autoTarget: null,
						preset: null
					},
					leftFilter: 0,
					rightFilter: 0,
					showRobotMode: true
				},
				controllerUUID: "3",
				renderer: null,
				controlsHeight: 200
			},
			{
				type: TabType_default.LineGraph,
				title: "CPU",
				controller: {
					leftSources: [{
						type: "stepped",
						logKey: "DS:/Dscomm/Status/Resources/CPU",
						logType: "Number",
						visible: true,
						options: {
							color: "#af2437",
							size: "bold"
						}
					}, {
						type: "stepped",
						logKey: "DS:/Dscomm/Status/DriverStation/DsCpuUtilization",
						logType: "Number",
						visible: true,
						options: {
							color: "#80588e",
							size: "normal"
						}
					}],
					rightSources: [],
					discreteSources: [],
					leftLockedRange: null,
					rightLockedRange: null,
					leftUnitConversion: {
						autoTarget: null,
						preset: null
					},
					rightUnitConversion: {
						autoTarget: null,
						preset: null
					},
					leftFilter: 0,
					rightFilter: 0,
					showRobotMode: true
				},
				controllerUUID: "4",
				renderer: null,
				controlsHeight: 200
			},
			{
				type: TabType_default.Joysticks,
				title: "",
				controller: [
					"Generic Joystick",
					"None",
					"None",
					"None",
					"None",
					"None"
				],
				controllerUUID: "5",
				renderer: null,
				controlsHeight: 85
			}
		]
	}
};
//#endregion
//#region web/src/host/storageKeys.ts
const PREFS_STORAGE_KEY = "SolversScopeWeb/prefs";
const THEME_STORAGE_KEY = "SolversScopeWeb/theme";
const STATE_STORAGE_KEY = "SolversScopeWeb/state";
const TYPE_MEMORY_STORAGE_KEY = "SolversScopeWeb/type-memory";
const RECENT_UNITS_STORAGE_KEY = "SolversScopeWeb/recent-units";
const SIDEBAR_WIDTH_STORAGE_KEY = "SolversScopeWeb/sidebar-width";
const SATELLITES_STORAGE_KEY = "SolversScopeWeb/satellites";
const FIELD_NOTICE_STORAGE_KEY = "SolversScopeWeb/field-notice-hidden-until";
const WATCH_SIM_FOLDER_STORAGE_KEY = "SolversScopeWeb/watch-sim-folder";
const VIDEO_FRAMES_STORAGE_KEY = "SolversScopeWeb/video-frames";
const FIELD_DOWNLOAD_STORAGE_KEY = "SolversScopeWeb/field-download-started";
const FIELD_SWITCHED_STORAGE_KEY = "SolversScopeWeb/field-tabs-switched";
const SIM_MODELS_MADE_STORAGE_KEY = "SolversScopeWeb/sim-models-made-from";
//#endregion
//#region web/src/host/storage.ts
function readJson(key) {
	try {
		const raw = localStorage.getItem(key);
		return raw === null ? null : JSON.parse(raw);
	} catch {
		return null;
	}
}
function writeJson(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (error) {
		console.error("Could not save " + key, error);
	}
}
function getPrefs() {
	const prefs = structuredClone(DEFAULT_PREFS);
	const saved = readJson(PREFS_STORAGE_KEY);
	if (saved !== null) mergePreferences(prefs, saved);
	prefs.userAssetsFolder = null;
	return prefs;
}
function savePrefs(prefs) {
	writeJson(PREFS_STORAGE_KEY, prefs);
	try {
		localStorage.setItem(THEME_STORAGE_KEY, prefs.theme);
	} catch {}
	window.__solversScopeTheme?.set(prefs.theme);
}
function getState() {
	return readJson(STATE_STORAGE_KEY);
}
function saveState(state) {
	writeJson(STATE_STORAGE_KEY, state);
	if (state?.sidebar?.width !== void 0) writeJson(SIDEBAR_WIDTH_STORAGE_KEY, state.sidebar.width);
}
function getTypeMemory() {
	return readJson(TYPE_MEMORY_STORAGE_KEY);
}
function mergeTypeMemory(update) {
	const typeMemory = getTypeMemory() ?? {};
	const before = JSON.stringify(typeMemory);
	Object.entries(update).forEach(([memoryId, fields]) => {
		typeMemory[memoryId] = memoryId in typeMemory ? {
			...typeMemory[memoryId],
			...fields
		} : fields;
	});
	if (JSON.stringify(typeMemory) !== before) writeJson(TYPE_MEMORY_STORAGE_KEY, typeMemory);
}
function getRecentUnits() {
	return readJson("SolversScopeWeb/recent-units") ?? [];
}
function addRecentUnits(preset) {
	const text = JSON.stringify(preset);
	if (text === JSON.stringify(Units.NoopUnitConversion)) return;
	let recent = getRecentUnits().filter((item) => JSON.stringify(item) !== text);
	recent.splice(0, 0, preset);
	while (recent.length > Units.MAX_RECENT_UNITS) recent.pop();
	writeJson(RECENT_UNITS_STORAGE_KEY, recent);
}
function getSidebarWidth() {
	return readJson(SIDEBAR_WIDTH_STORAGE_KEY);
}
//#endregion
//#region web/src/host/appMenus.ts
const LIVE_MODES = [
	"nt4",
	"nt4-akit",
	"nt4-systemcore",
	"phoenix",
	"rlog",
	"ftcdashboard"
];
const SHORTCUTS = {
	preferences: `${MODIFIER} ,`,
	open: `${MODIFIER} O`,
	add: `⇧ ${MODIFIER} O`,
	compare: `${ALT} ${MODIFIER} O`,
	robot: `${MODIFIER} K`,
	sim: `⇧ ${MODIFIER} K`,
	ds: `${ALT} ⇧ ${MODIFIER} K`,
	download: `${MODIFIER} D`,
	export: `${MODIFIER} E`,
	publishRobot: `${MODIFIER} P`,
	publishSim: `⇧ ${MODIFIER} P`,
	publishStop: `${ALT} ${MODIFIER} P`,
	zoomEnabled: `${MODIFIER} \\`,
	sidebar: `${MODIFIER} .`,
	controls: `${MODIFIER} /`,
	fullscreen: "F11",
	previousTab: `${MODIFIER} ←`,
	nextTab: `${MODIFIER} →`,
	shiftLeft: `${MODIFIER} [`,
	shiftRight: `${MODIFIER} ]`,
	closeTab: `⇧ ${MODIFIER} E`,
	guide: "F1"
};
function liveModeItems(actions, type, currentMode) {
	return [
		{
			content: withShortcut("Default: " + getLiveModeName(currentMode), type === "robot" ? SHORTCUTS.robot : SHORTCUTS.sim),
			callback: () => actions.startLive(type)
		},
		"-",
		...LIVE_MODES.map((mode) => ({
			content: getLiveModeName(mode),
			callback: () => actions.startLive(type, mode)
		}))
	];
}
function buildAppMenu(index, actions) {
	const prefs = getPrefs();
	switch (index) {
		case 0: {
			const items = [{
				content: "About SolversScope",
				callback: () => actions.about()
			}, {
				content: withShortcut("Show Preferences...", SHORTCUTS.preferences),
				callback: () => actions.openPreferences()
			}];
			if (actions.checkForUpdates) items.push({
				content: "Check for Updates...",
				callback: () => actions.checkForUpdates()
			});
			items.push({
				content: "Show Licenses...",
				callback: () => actions.openLicenses()
			});
			items.push("-");
			if (actions.manageAssets) items.push({
				content: "Manage Assets...",
				callback: () => actions.manageAssets()
			});
			if (actions.customAssetsFolder) {
				const folder = actions.customAssetsFolder;
				items.push({
					content: checked("Use Custom Assets Folder", folder.active),
					className: folder.supported ? "" : "disabled",
					callback: () => folder.toggle()
				});
			}
			if (actions.getOfficialField) items.push({
				content: "Get the Official Field...",
				callback: () => actions.getOfficialField()
			});
			if (actions.importSimModels) items.push({
				content: "Import Sim Models...",
				callback: () => actions.importSimModels()
			});
			if (actions.makeAvailableOffline) {
				const offline = actions.makeAvailableOffline;
				items.push("-");
				items.push({
					content: checked("Make Available Offline", offline.active),
					callback: () => offline.toggle()
				});
			}
			return items;
		}
		case 1: {
			const watch = actions.watchSimFolder;
			return [
				{
					content: withShortcut("Open Log(s)...", SHORTCUTS.open),
					callback: () => actions.openLogs(false)
				},
				{
					content: withShortcut("Add New Log(s)...", SHORTCUTS.add),
					callback: () => actions.openLogs(true)
				},
				{
					content: "Import Robot CAD...",
					callback: () => actions.importRobotCad()
				},
				{
					content: withShortcut("Compare Runs (up to 3)...", SHORTCUTS.compare),
					callback: () => actions.compareRuns()
				},
				...watch ? [{
					content: checked("Watch Sim Folder for New Runs...", watch.active),
					callback: () => watch.toggle()
				}] : [],
				{
					content: "Connect to Robot",
					items: liveModeItems(actions, "robot", prefs.liveMode)
				},
				{
					content: "Connect to Simulator",
					items: liveModeItems(actions, "sim", prefs.liveMode)
				},
				{
					content: withShortcut("Connect to Driver Station", SHORTCUTS.ds),
					callback: () => actions.startLive("ds")
				},
				{
					content: withShortcut("Download Logs...", SHORTCUTS.download),
					callback: () => actions.downloadLogs()
				},
				"-",
				{
					content: checked("Use Systemcore USB Address", prefs.systemcoreStaticAddress === "usb"),
					callback: () => actions.setSystemcoreAddress(prefs.systemcoreStaticAddress === "usb" ? "" : "usb")
				},
				{
					content: checked("Use Systemcore Wi-Fi Address", prefs.systemcoreStaticAddress === "wifi"),
					callback: () => actions.setSystemcoreAddress(prefs.systemcoreStaticAddress === "wifi" ? "" : "wifi")
				},
				"-",
				{
					content: withShortcut("Export Data...", SHORTCUTS.export),
					callback: () => actions.startExport()
				},
				{
					content: "Publish NT Data",
					items: [
						{
							content: withShortcut("Connect to Robot", SHORTCUTS.publishRobot),
							callback: () => actions.startPublish(false)
						},
						{
							content: withShortcut("Connect to Simulator", SHORTCUTS.publishSim),
							callback: () => actions.startPublish(true)
						},
						{
							content: withShortcut("Stop Publishing", SHORTCUTS.publishStop),
							callback: () => actions.stopPublish()
						}
					]
				},
				"-",
				{
					content: "Export Layout...",
					callback: () => actions.exportLayout()
				},
				{
					content: "Import Layout...",
					callback: () => actions.importLayout()
				},
				{
					content: "Reset to DS Layout",
					callback: () => actions.resetDsLayout()
				},
				"-",
				{
					content: "New Window",
					callback: () => actions.newWindow()
				}
			];
		}
		case 2: return [
			{
				content: withShortcut("Zoom to Enabled Range", SHORTCUTS.zoomEnabled),
				callback: () => actions.zoomEnabled()
			},
			"-",
			{
				content: withShortcut("Toggle Sidebar", SHORTCUTS.sidebar),
				callback: () => actions.toggleSidebar()
			},
			{
				content: withShortcut("Toggle Controls", SHORTCUTS.controls),
				callback: () => actions.toggleControls()
			},
			{
				content: withShortcut("Toggle Full Screen", SHORTCUTS.fullscreen),
				callback: () => actions.toggleFullscreen()
			},
			"-",
			{
				content: checked("Plain Mode", prefs.plainMode),
				callback: () => actions.togglePlainMode()
			}
		];
		case 3: return [
			{
				content: "New Tab",
				items: getNewTabTypes(prefs.plainMode).map((tabType) => {
					const accelerator = getTabAccelerator(tabType).replace("Alt+", ALT + " ");
					return {
						content: `${getTabIcon(tabType)} ${getDefaultTabTitle(tabType)}` + (accelerator ? ` (${accelerator})` : ""),
						callback: () => actions.newTab(tabType)
					};
				})
			},
			{
				content: "New Pop-Out",
				callback: () => actions.newPopOut()
			},
			"-",
			{
				content: withShortcut("Previous Tab", SHORTCUTS.previousTab),
				callback: () => actions.moveTab(-1)
			},
			{
				content: withShortcut("Next Tab", SHORTCUTS.nextTab),
				callback: () => actions.moveTab(1)
			},
			"-",
			{
				content: withShortcut("Shift Left", SHORTCUTS.shiftLeft),
				callback: () => actions.shiftTab(-1)
			},
			{
				content: withShortcut("Shift Right", SHORTCUTS.shiftRight),
				callback: () => actions.shiftTab(1)
			},
			"-",
			{
				content: withShortcut("Close Tab", SHORTCUTS.closeTab),
				callback: () => actions.closeTab()
			}
		];
		case 4: {
			const items = [{
				content: "Bring Pop-Outs to Front",
				callback: () => actions.bringPopOutsToFront()
			}];
			if (actions.reopenPopOuts) {
				const reopen = actions.reopenPopOuts;
				items.push({
					content: "Reopen Pop-Outs",
					className: reopen.available ? "" : "disabled",
					callback: () => reopen.run()
				});
			}
			return items;
		}
		case 5: return [
			{
				content: withShortcut("How to Use SolversScope", SHORTCUTS.guide),
				callback: () => actions.openGuide()
			},
			{
				content: "About the Web Version...",
				callback: () => actions.openWebInfo()
			},
			"-",
			{
				content: "WPILib Documentation",
				callback: () => actions.openLink("https://docs.wpilib.org")
			}
		];
	}
	return [];
}
//#endregion
//#region src/main/assetUtil.ts
function parseField2d(configRaw) {
	if (configRaw === null || typeof configRaw !== "object") return "invalid";
	let config = {
		name: "",
		path: "",
		id: "",
		isFTC: false,
		useGrid: true,
		coordinateSystem: "center-red",
		topLeft: [-1, -1],
		bottomRight: [-1, -1],
		widthInches: 0,
		heightInches: 0
	};
	if ("name" in configRaw && typeof configRaw.name === "string") config.name = configRaw.name;
	if ("isFTC" in configRaw && typeof configRaw.isFTC === "boolean") config.isFTC = configRaw.isFTC;
	else return "skip";
	if ("coordinateSystem" in configRaw && typeof configRaw.coordinateSystem === "string" && (configRaw.coordinateSystem === "wall-alliance" || configRaw.coordinateSystem === "wall-blue" || configRaw.coordinateSystem === "center-rotated" || configRaw.coordinateSystem === "center-red")) config.coordinateSystem = configRaw.coordinateSystem;
	if ("useGrid" in configRaw && typeof configRaw.useGrid === "boolean") config.useGrid = configRaw.useGrid;
	if ("sourceUrl" in configRaw && typeof configRaw.sourceUrl === "string") config.sourceUrl = configRaw.sourceUrl;
	if ("topLeft" in configRaw && checkArrayType(configRaw.topLeft, "number") && configRaw.topLeft.length === 2) config.topLeft = configRaw.topLeft;
	if ("bottomRight" in configRaw && checkArrayType(configRaw.bottomRight, "number") && configRaw.bottomRight.length === 2) config.bottomRight = configRaw.bottomRight;
	if ("widthInches" in configRaw && typeof configRaw.widthInches === "number") config.widthInches = configRaw.widthInches;
	if ("heightInches" in configRaw && typeof configRaw.heightInches === "number") config.heightInches = configRaw.heightInches;
	if (config.name.length > 0 && config.topLeft[0] >= 0 && config.topLeft[1] >= 0 && config.bottomRight[0] >= 0 && config.bottomRight[1] >= 0 && config.widthInches > 0 && config.heightInches > 0) {
		config.id = (config.isFTC ? "FTC" : "FRC") + ":" + config.name;
		return config;
	}
	return "invalid";
}
function parseField3d(configRaw) {
	if (configRaw === null || typeof configRaw !== "object") return "invalid";
	let config = {
		name: "",
		path: "",
		id: "",
		isFTC: false,
		coordinateSystem: "center-red",
		useGrid: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: 0,
		heightInches: 0,
		driverStations: DEFAULT_DRIVER_STATIONS_FRC,
		gamePieces: [],
		aprilTags: []
	};
	if ("name" in configRaw && typeof configRaw.name === "string") config.name = configRaw.name;
	if ("isFTC" in configRaw && typeof configRaw.isFTC === "boolean") {
		config.isFTC = configRaw.isFTC;
		if (config.isFTC) config.driverStations = DEFAULT_DRIVER_STATIONS_FTC;
	} else return "skip";
	if ("coordinateSystem" in configRaw && typeof configRaw.coordinateSystem === "string" && (configRaw.coordinateSystem === "wall-alliance" || configRaw.coordinateSystem === "wall-blue" || configRaw.coordinateSystem === "center-rotated" || configRaw.coordinateSystem === "center-red")) config.coordinateSystem = configRaw.coordinateSystem;
	if ("useGrid" in configRaw && typeof configRaw.useGrid === "boolean") config.useGrid = configRaw.useGrid;
	if ("rotations" in configRaw && Array.isArray(configRaw.rotations) && configRaw.rotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) config.rotations = configRaw.rotations;
	if ("position" in configRaw && checkArrayType(configRaw.position, "number") && configRaw.position.length === 3) config.position = configRaw.position;
	if ("widthInches" in configRaw && typeof configRaw.widthInches === "number") config.widthInches = configRaw.widthInches;
	if ("heightInches" in configRaw && typeof configRaw.heightInches === "number") config.heightInches = configRaw.heightInches;
	if ("driverStations" in configRaw && Array.isArray(configRaw.driverStations) && configRaw.driverStations.length === (config.isFTC ? 4 : 6) && configRaw.driverStations.every((position) => checkArrayType(position, "number") && position.length === 2)) config.driverStations = configRaw.driverStations;
	if ("gamePieces" in configRaw && Array.isArray(configRaw.gamePieces)) configRaw.gamePieces.forEach((gamePieceRaw) => {
		let gamePiece = {
			name: "",
			rotations: [],
			position: [
				0,
				0,
				0
			],
			stagedObjects: []
		};
		config.gamePieces.push(gamePiece);
		if ("name" in gamePieceRaw && typeof gamePieceRaw.name === "string") gamePiece.name = gamePieceRaw.name;
		if ("rotations" in gamePieceRaw && Array.isArray(gamePieceRaw.rotations) && gamePieceRaw.rotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) gamePiece.rotations = gamePieceRaw.rotations;
		if ("position" in gamePieceRaw && checkArrayType(gamePieceRaw.position, "number") && gamePieceRaw.position.length === 3) gamePiece.position = gamePieceRaw.position;
		if ("stagedObjects" in gamePieceRaw && checkArrayType(gamePieceRaw.stagedObjects, "string")) gamePiece.stagedObjects = gamePieceRaw.stagedObjects;
	});
	if ("aprilTags" in configRaw && Array.isArray(configRaw.aprilTags)) configRaw.aprilTags.forEach((aprilTagRaw) => {
		let aprilTag = {
			variant: "36h11-6.5in",
			id: 0,
			rotations: [],
			position: [
				0,
				0,
				0
			]
		};
		if ("variant" in aprilTagRaw && typeof aprilTagRaw.variant === "string") {
			let variant = aprilTagRaw.variant;
			switch (variant) {
				case "frc-36h11":
					variant = "36h11-6.5in";
					break;
				case "frc-16h5":
					variant = "16h5-6in";
					break;
				case "ftc-2in":
					variant = "36h11-2in";
					break;
				case "ftc-3in":
					variant = "36h11-3in";
					break;
				case "ftc-4in":
					variant = "36h11-4in";
					break;
				case "ftc-5in":
					variant = "36h11-5in";
					break;
			}
			const parts = variant.split("-");
			if (parts.length === 2 && (parts[0] === "36h11" || parts[0] === "16h5") && parts[1].endsWith("in") && !isNaN(parseFloat(parts[1].slice(0, -2)))) aprilTag.variant = variant;
			else return;
		} else return;
		if ("id" in aprilTagRaw && typeof aprilTagRaw.id === "number") aprilTag.id = aprilTagRaw.id;
		if ("rotations" in aprilTagRaw && Array.isArray(aprilTagRaw.rotations) && aprilTagRaw.rotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) aprilTag.rotations = aprilTagRaw.rotations;
		if ("position" in aprilTagRaw && checkArrayType(aprilTagRaw.position, "number") && aprilTagRaw.position.length === 3) aprilTag.position = aprilTagRaw.position;
		config.aprilTags.push(aprilTag);
	});
	if (config.name.length > 0 && config.widthInches > 0 && config.heightInches > 0) {
		config.id = (config.isFTC ? "FTC" : "FRC") + ":" + config.name;
		return config;
	}
	return "invalid";
}
function parseRobot(configRaw) {
	if (configRaw === null || typeof configRaw !== "object") return "invalid";
	let config = {
		name: "",
		path: "",
		isFTC: false,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		cameras: [],
		components: [],
		disableSimplification: false
	};
	if ("name" in configRaw && typeof configRaw.name === "string") config.name = configRaw.name;
	if ("isFTC" in configRaw && typeof configRaw.isFTC === "boolean") config.isFTC = configRaw.isFTC;
	if ("disableSimplification" in configRaw && typeof configRaw.disableSimplification === "boolean") config.disableSimplification = configRaw.disableSimplification;
	if ("rotations" in configRaw && Array.isArray(configRaw.rotations) && configRaw.rotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) config.rotations = configRaw.rotations;
	if ("position" in configRaw && checkArrayType(configRaw.position, "number") && configRaw.position.length === 3) config.position = configRaw.position;
	if ("cameras" in configRaw && Array.isArray(configRaw.cameras)) configRaw.cameras.forEach((cameraRaw) => {
		let camera = {
			name: "",
			rotations: [],
			position: [
				0,
				0,
				0
			],
			resolution: [200, 100],
			fov: 90
		};
		config.cameras.push(camera);
		if ("name" in cameraRaw && typeof cameraRaw.name === "string") camera.name = cameraRaw.name;
		if ("rotations" in cameraRaw && Array.isArray(cameraRaw.rotations) && cameraRaw.rotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) camera.rotations = cameraRaw.rotations;
		if ("position" in cameraRaw && checkArrayType(cameraRaw.position, "number") && cameraRaw.position.length === 3) camera.position = cameraRaw.position;
		if ("resolution" in cameraRaw && checkArrayType(cameraRaw.resolution, "number") && cameraRaw.resolution.length === 2) camera.resolution = cameraRaw.resolution;
		if ("fov" in cameraRaw && typeof cameraRaw.fov === "number") camera.fov = cameraRaw.fov;
	});
	if ("components" in configRaw && Array.isArray(configRaw.components)) configRaw.components.forEach((componentRaw) => {
		let component = {
			zeroedRotations: [],
			zeroedPosition: [
				0,
				0,
				0
			]
		};
		config.components.push(component);
		if ("zeroedRotations" in componentRaw && Array.isArray(componentRaw.zeroedRotations) && componentRaw.zeroedRotations.every((rotation) => typeof rotation === "object" && "axis" in rotation && (rotation.axis === "x" || rotation.axis === "y" || rotation.axis === "z") && "degrees" in rotation && typeof rotation.degrees === "number")) component.zeroedRotations = componentRaw.zeroedRotations;
		if ("zeroedPosition" in componentRaw && checkArrayType(componentRaw.zeroedPosition, "number") && componentRaw.zeroedPosition.length === 3) component.zeroedPosition = componentRaw.zeroedPosition;
	});
	if (config.name.length > 0 && config.cameras.every((camera) => camera.name.length > 0)) return config;
	return "invalid";
}
function parseJoystick(configRaw) {
	if (configRaw === null || typeof configRaw !== "object") return "invalid";
	let config = {
		name: "",
		path: "",
		components: []
	};
	if ("name" in configRaw && typeof configRaw.name === "string") config.name = configRaw.name;
	if ("components" in configRaw && Array.isArray(configRaw.components)) configRaw.components.forEach((componentRaw) => {
		let isYellow = false;
		if ("isYellow" in componentRaw && typeof componentRaw.isYellow === "boolean") isYellow = componentRaw.isYellow;
		let centerPx = [0, 0];
		if ("centerPx" in componentRaw && checkArrayType(componentRaw.centerPx, "number") && componentRaw.centerPx.length === 2) centerPx = componentRaw.centerPx;
		if ("type" in componentRaw && typeof componentRaw.type === "string") switch (componentRaw.type) {
			case "button":
				let buttonComponent = {
					type: "button",
					isYellow,
					isEllipse: false,
					centerPx,
					sizePx: [0, 0]
				};
				if ("isEllipse" in componentRaw && typeof componentRaw.isEllipse === "boolean") buttonComponent.isEllipse = componentRaw.isEllipse;
				if ("sizePx" in componentRaw && checkArrayType(componentRaw.sizePx, "number") && componentRaw.sizePx.length === 2) buttonComponent.sizePx = componentRaw.sizePx;
				if ("sdlSourceIndex" in componentRaw && typeof componentRaw.sdlSourceIndex === "number") buttonComponent.sdlSourceIndex = componentRaw.sdlSourceIndex;
				if ("sdlSourcePov" in componentRaw && typeof componentRaw.sdlSourcePov === "string" && (componentRaw.sdlSourcePov === "up" || componentRaw.sdlSourcePov === "right" || componentRaw.sdlSourcePov === "down" || componentRaw.sdlSourcePov === "left")) buttonComponent.sdlSourcePov = componentRaw.sdlSourcePov;
				if ("niSourceIndex" in componentRaw && typeof componentRaw.niSourceIndex === "number") buttonComponent.niSourceIndex = componentRaw.niSourceIndex;
				else if ("sourceIndex" in componentRaw && typeof componentRaw.sourceIndex === "number") buttonComponent.niSourceIndex = componentRaw.sourceIndex;
				if ("niSourcePov" in componentRaw && typeof componentRaw.niSourcePov === "string" && (componentRaw.niSourcePov === "up" || componentRaw.niSourcePov === "right" || componentRaw.niSourcePov === "down" || componentRaw.niSourcePov === "left")) buttonComponent.niSourcePov = componentRaw.niSourcePov;
				else if ("sourcePov" in componentRaw && typeof componentRaw.sourcePov === "string" && (componentRaw.sourcePov === "up" || componentRaw.sourcePov === "right" || componentRaw.sourcePov === "down" || componentRaw.sourcePov === "left")) buttonComponent.niSourcePov = componentRaw.sourcePov;
				config.components.push(buttonComponent);
				break;
			case "joystick":
				let joystickComponent = {
					type: "joystick",
					isYellow,
					centerPx,
					radiusPx: 0
				};
				if ("radiusPx" in componentRaw && typeof componentRaw.radiusPx === "number") joystickComponent.radiusPx = componentRaw.radiusPx;
				if ("sdlXSourceIndex" in componentRaw && typeof componentRaw.sdlXSourceIndex === "number") joystickComponent.sdlXSourceIndex = componentRaw.sdlXSourceIndex;
				if ("sdlXSourceInverted" in componentRaw && typeof componentRaw.sdlXSourceInverted === "boolean") joystickComponent.sdlXSourceInverted = componentRaw.sdlXSourceInverted;
				if ("sdlYSourceIndex" in componentRaw && typeof componentRaw.sdlYSourceIndex === "number") joystickComponent.sdlYSourceIndex = componentRaw.sdlYSourceIndex;
				if ("sdlYSourceInverted" in componentRaw && typeof componentRaw.sdlYSourceInverted === "boolean") joystickComponent.sdlYSourceInverted = componentRaw.sdlYSourceInverted;
				if ("sdlButtonSourceIndex" in componentRaw && typeof componentRaw.sdlButtonSourceIndex === "number") joystickComponent.sdlButtonSourceIndex = componentRaw.sdlButtonSourceIndex;
				if ("niXSourceIndex" in componentRaw && typeof componentRaw.niXSourceIndex === "number") joystickComponent.niXSourceIndex = componentRaw.niXSourceIndex;
				else if ("xSourceIndex" in componentRaw && typeof componentRaw.xSourceIndex === "number") joystickComponent.niXSourceIndex = componentRaw.xSourceIndex;
				if ("niXSourceInverted" in componentRaw && typeof componentRaw.niXSourceInverted === "boolean") joystickComponent.niXSourceInverted = componentRaw.niXSourceInverted;
				else if ("xSourceInverted" in componentRaw && typeof componentRaw.xSourceInverted === "boolean") joystickComponent.niXSourceInverted = componentRaw.xSourceInverted;
				if ("niYSourceIndex" in componentRaw && typeof componentRaw.niYSourceIndex === "number") joystickComponent.niYSourceIndex = componentRaw.niYSourceIndex;
				else if ("ySourceIndex" in componentRaw && typeof componentRaw.ySourceIndex === "number") joystickComponent.niYSourceIndex = componentRaw.ySourceIndex;
				if ("niYSourceInverted" in componentRaw && typeof componentRaw.niYSourceInverted === "boolean") joystickComponent.niYSourceInverted = componentRaw.niYSourceInverted;
				else if ("ySourceInverted" in componentRaw && typeof componentRaw.ySourceInverted === "boolean") joystickComponent.niYSourceInverted = componentRaw.ySourceInverted;
				if ("niButtonSourceIndex" in componentRaw && typeof componentRaw.niButtonSourceIndex === "number") joystickComponent.niButtonSourceIndex = componentRaw.niButtonSourceIndex;
				else if ("buttonSourceIndex" in componentRaw && typeof componentRaw.buttonSourceIndex === "number") joystickComponent.niButtonSourceIndex = componentRaw.buttonSourceIndex;
				config.components.push(joystickComponent);
				break;
			case "axis":
				let axisComponent = {
					type: "axis",
					isYellow,
					centerPx,
					sizePx: [0, 0]
				};
				if ("sizePx" in componentRaw && checkArrayType(componentRaw.sizePx, "number") && componentRaw.sizePx.length === 2) axisComponent.sizePx = componentRaw.sizePx;
				if ("sdlSourceIndex" in componentRaw && typeof componentRaw.sdlSourceIndex === "number") axisComponent.sdlSourceIndex = componentRaw.sdlSourceIndex;
				if ("sdlSourceRange" in componentRaw && checkArrayType(componentRaw.sdlSourceRange, "number") && componentRaw.sdlSourceRange.length === 2) axisComponent.sdlSourceRange = componentRaw.sdlSourceRange;
				if ("niSourceIndex" in componentRaw && typeof componentRaw.niSourceIndex === "number") axisComponent.niSourceIndex = componentRaw.niSourceIndex;
				else if ("sourceIndex" in componentRaw && typeof componentRaw.sourceIndex === "number") axisComponent.niSourceIndex = componentRaw.sourceIndex;
				if ("niSourceRange" in componentRaw && checkArrayType(componentRaw.niSourceRange, "number") && componentRaw.niSourceRange.length === 2) axisComponent.niSourceRange = componentRaw.niSourceRange;
				else if ("sourceRange" in componentRaw && checkArrayType(componentRaw.sourceRange, "number") && componentRaw.sourceRange.length === 2) axisComponent.niSourceRange = componentRaw.sourceRange;
				config.components.push(axisComponent);
				break;
			case "touchpad":
				let touchpadComponent = {
					type: "touchpad",
					isYellow,
					centerPx,
					sizePx: [0, 0],
					sdlSourceIndex: -1
				};
				if ("sizePx" in componentRaw && checkArrayType(componentRaw.sizePx, "number") && componentRaw.sizePx.length === 2) touchpadComponent.sizePx = componentRaw.sizePx;
				if ("sdlSourceIndex" in componentRaw && typeof componentRaw.sdlSourceIndex === "number") touchpadComponent.sdlSourceIndex = componentRaw.sdlSourceIndex;
				config.components.push(touchpadComponent);
				break;
		}
	});
	if (config.name.length > 0 && config.components.every((component) => {
		switch (component.type) {
			case "button": return component.sizePx[0] > 0 && component.sizePx[1] > 0 && (component.sdlSourceIndex !== void 0 || component.niSourceIndex !== void 0);
			case "joystick": return component.radiusPx > 0 && (component.sdlXSourceIndex !== void 0 && component.sdlYSourceIndex !== void 0 || component.niXSourceIndex !== void 0 && component.niYSourceIndex !== void 0);
			case "axis": return component.sizePx[0] > 0 && component.sizePx[1] > 0 && (component.sdlSourceIndex !== void 0 || component.niSourceIndex !== void 0);
			case "touchpad": return component.sizePx[0] > 0 && component.sizePx[1] > 0 && component.sdlSourceIndex >= 0;
		}
	})) return config;
	return "invalid";
}
function filterAndSortAssets(assets) {
	let uniqueAssets = {
		field2ds: [],
		field3ds: [],
		robots: [],
		joysticks: [],
		loadFailures: assets.loadFailures
	};
	assets.field2ds.forEach((asset) => {
		if (uniqueAssets.field2ds.find((other) => other.id === asset.id) === void 0) uniqueAssets.field2ds.push(asset);
	});
	assets.field3ds.forEach((asset) => {
		if (uniqueAssets.field3ds.find((other) => other.id === asset.id) === void 0) uniqueAssets.field3ds.push(asset);
	});
	assets.robots.forEach((asset) => {
		if (uniqueAssets.robots.find((other) => other.name === asset.name) === void 0) uniqueAssets.robots.push(asset);
	});
	assets.joysticks.forEach((asset) => {
		if (uniqueAssets.joysticks.find((other) => other.name === asset.name) === void 0) uniqueAssets.joysticks.push(asset);
	});
	uniqueAssets.field2ds.sort((a, b) => {
		if (a.name === "Evergreen") return 1;
		if (b.name === "Evergreen") return -1;
		return a.name > b.name ? -1 : b.name > a.name ? 1 : 0;
	});
	uniqueAssets.field3ds.sort((a, b) => a.name > b.name ? -1 : b.name > a.name ? 1 : 0);
	uniqueAssets.robots.sort((a, b) => {
		if (/^\d/.test(a.name) && /^\d/.test(b.name)) return -a.name.localeCompare(b.name, void 0, { numeric: true });
		else return a.name.localeCompare(b.name, void 0, { numeric: true });
	});
	uniqueAssets.joysticks.sort((a, b) => a.name > b.name ? -1 : b.name > a.name ? 1 : 0);
	uniqueAssets.loadFailures.sort((a, b) => a.localeCompare(b, void 0, { numeric: true }));
	return uniqueAssets;
}
//#endregion
//#region web/src/host/assets.ts
const APP_BASE = location.pathname.replace(/[^/]*$/, "");
let extraSources = async () => [];
function setExtraAssetSources(provider) {
	extraSources = provider;
}
let latestLoad = null;
function startAssetLoad() {
	latestLoad = loadAssets();
	return latestLoad;
}
async function latestAssets() {
	for (;;) {
		const load = latestLoad ?? startAssetLoad();
		const assets = await load;
		if (load === latestLoad) return assets;
	}
}
async function loadBuiltInIndex() {
	try {
		const response = await fetch(APP_BASE + "assets/index.json", { cache: "no-cache" });
		if (!response.ok) return {};
		return await response.json();
	} catch {
		return {};
	}
}
async function loadAssets() {
	const assets = {
		field2ds: [],
		field3ds: [],
		robots: [],
		joysticks: [],
		loadFailures: []
	};
	const sources = [];
	let user = [];
	try {
		user = await extraSources();
	} catch (error) {
		console.error("Could not read this browser's assets", error);
	}
	sources.push(...user);
	sources.push({
		prefix: APP_BASE + "assets/",
		index: await loadBuiltInIndex()
	});
	const seen = /* @__PURE__ */ new Set();
	for (const source of sources) {
		const configPaths = Object.keys(source.index).filter((path) => path.endsWith("/config.json") && path.split("/").length === 2).sort((a, b) => a < b ? 1 : a > b ? -1 : 0);
		for (const configPath of configPaths) {
			const name = configPath.split("/")[0];
			if (seen.has(name)) continue;
			seen.add(name);
			let configRaw = source.index[configPath];
			assets.loadFailures.push(name);
			if (configRaw === null || configRaw === void 0) try {
				configRaw = await (await fetch(source.prefix + configPath)).json();
			} catch {
				continue;
			}
			const has = (file) => `${name}/${file}` in source.index;
			const folderUrl = source.prefix + encodeURIComponent(name) + "/";
			const succeed = () => assets.loadFailures.splice(assets.loadFailures.indexOf(name), 1);
			if (name.startsWith("Field2d_")) {
				const config = parseField2d(configRaw);
				if (config === "skip") {
					succeed();
					continue;
				} else if (config === "invalid") continue;
				config.path = folderUrl + "image.png";
				if (has("image.png")) {
					assets.field2ds.push(config);
					succeed();
				}
			} else if (name.startsWith("Field3d_")) {
				const config = parseField3d(configRaw);
				if (config === "skip") {
					succeed();
					continue;
				} else if (config === "invalid") continue;
				config.path = folderUrl + "model.glb";
				if (has("model.glb") && config.gamePieces.every((_, index) => has(`model_${index}.glb`))) {
					assets.field3ds.push(config);
					succeed();
				}
			} else if (name.startsWith("Robot_")) {
				const config = parseRobot(configRaw);
				if (config === "invalid") continue;
				config.path = folderUrl + "model.glb";
				if (has("model.glb") && config.components.every((_, index) => has(`model_${index}.glb`))) {
					assets.robots.push(config);
					succeed();
				}
			} else if (name.startsWith("Joystick_")) {
				const config = parseJoystick(configRaw);
				if (config === "invalid") continue;
				config.path = folderUrl + "image.png";
				if (has("image.png")) {
					assets.joysticks.push(config);
					succeed();
				}
			}
		}
	}
	return filterAndSortAssets(assets);
}
//#endregion
//#region web/src/host/context.ts
let hubPort = null;
const preferenceListeners = /* @__PURE__ */ new Set();
const assetListeners = /* @__PURE__ */ new Set();
let lastAssets = null;
function setHubPort(port) {
	hubPort = port;
}
const queued = [];
function queueForHub(name, data) {
	if (hubReady) sendToHub(name, data);
	else queued.push({
		name,
		data
	});
}
let hubReady = false;
function flushQueuedHubMessages() {
	hubReady = true;
	queued.splice(0).forEach((message) => sendToHub(message.name, message.data));
}
function sendToHub(name, data, transfer = []) {
	if (hubPort === null) return false;
	try {
		hubPort.postMessage({
			name,
			data
		}, transfer);
		return true;
	} catch (error) {
		console.error("Could not send " + name + " to the hub", error);
		return false;
	}
}
function sendAllPreferences(prefs) {
	savePrefs(prefs);
	sendToHub("set-preferences", prefs);
	preferenceListeners.forEach((listener) => listener(prefs));
}
function onPreferences(listener) {
	preferenceListeners.add(listener);
	return () => preferenceListeners.delete(listener);
}
function sendAssets(assets) {
	if (JSON.stringify(assets) === JSON.stringify(lastAssets)) return;
	if (!sendToHub("set-assets", assets)) return;
	lastAssets = assets;
	assetListeners.forEach((listener) => listener(assets));
}
function getLastAssets() {
	return lastAssets;
}
function onAssets(listener) {
	assetListeners.add(listener);
	return () => assetListeners.delete(listener);
}
function getOsPlatform() {
	const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
	if (/win/i.test(platform)) return "win32";
	if (/mac|iphone|ipad/i.test(platform)) return "darwin";
	return "linux";
}
//#endregion
//#region web/src/host/contextMenus.ts
function playbackMenu(data, reply) {
	const items = [
		.25,
		.5,
		1,
		1.5,
		2,
		4,
		8
	].map((value) => ({
		content: checked(value * 100 + "%", value === data.speed),
		callback() {
			reply("set-playback-options", {
				speed: value,
				looping: data.looping
			});
		}
	}));
	items.push("-");
	items.push({
		content: checked("Loop Visible Range", data.looping),
		callback() {
			reply("set-playback-options", {
				speed: data.speed,
				looping: !data.looping
			});
		}
	});
	return items;
}
function newTabMenu(reply) {
	return getNewTabTypes(getPrefs().plainMode).map((tabType) => {
		const accelerator = getTabAccelerator(tabType).replace("Alt+", ALT + " ");
		return {
			content: `${getTabIcon(tabType)} ${getDefaultTabTitle(tabType)}` + (accelerator ? ` (${accelerator})` : ""),
			callback() {
				reply("new-tab", tabType);
			}
		};
	});
}
function sourceListTypeMenu(data, reply, openHelp) {
	const { uuid, config, state } = data;
	const items = [];
	const respond = () => reply("source-list-type-response", {
		uuid,
		state
	});
	const getStyle = (value) => {
		if (!value.startsWith("#")) return "";
		const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		return `color: ${ensureThemeContrast(value, isDark)};`;
	};
	const currentTypeConfig = config.types.find((typeConfig) => typeConfig.key === state.type);
	if (currentTypeConfig.options.length === 1) {
		const optionConfig = currentTypeConfig.options[0];
		optionConfig.values.forEach((optionValue) => {
			items.push({
				content: checked(optionValue.display, optionValue.key === state.options[optionConfig.key]),
				style: getStyle(optionValue.key),
				callback() {
					state.options[optionConfig.key] = optionValue.key;
					respond();
				}
			});
		});
	} else currentTypeConfig.options.forEach((optionConfig) => {
		items.push({
			content: optionConfig.display,
			items: optionConfig.values.map((optionValue) => ({
				content: checked(optionValue.display, optionValue.key === state.options[optionConfig.key]),
				style: getStyle(optionValue.key),
				callback() {
					state.options[optionConfig.key] = optionValue.key;
					respond();
				}
			}))
		});
	});
	const carryOptions = (typeConfig) => {
		const newOptions = {};
		typeConfig.options.forEach((optionConfig) => {
			const valid = optionConfig.values.map((valueConfig) => valueConfig.key);
			newOptions[optionConfig.key] = optionConfig.key in state.options && valid.includes(state.options[optionConfig.key]) ? state.options[optionConfig.key] : optionConfig.values[0].key;
		});
		return newOptions;
	};
	const validTypes = config.types.filter((typeConfig) => typeConfig.sourceTypes.includes(state.logType) && typeConfig.childOf === currentTypeConfig.childOf);
	if (validTypes.length > 1) {
		if (items.length > 0) items.push("-");
		validTypes.forEach((typeConfig) => {
			const current = state.type === typeConfig.key;
			const optionConfig = current ? void 0 : typeConfig.options.find((option) => option.key === typeConfig.initialSelectionOption);
			if (optionConfig === void 0) items.push({
				content: checked(typeConfig.display, current),
				callback() {
					state.type = typeConfig.key;
					state.options = carryOptions(typeConfig);
					respond();
				}
			});
			else items.push({
				content: typeConfig.display,
				items: optionConfig.values.map((optionValue) => ({
					content: optionValue.display,
					style: getStyle(optionValue.key),
					callback() {
						state.type = typeConfig.key;
						state.options = carryOptions(typeConfig);
						state.options[typeConfig.initialSelectionOption] = optionValue.key;
						respond();
					}
				}))
			});
		});
	}
	if (items.length === 0) items.push({
		content: "No Options",
		className: "disabled"
	});
	items.push("-");
	items.push({
		content: "Help",
		callback() {
			openHelp(config);
		}
	});
	return items;
}
function sourceListClearMenu(data, reply) {
	return [{
		content: "Clear All",
		callback() {
			reply("source-list-clear-response", { uuid: data.uuid });
		}
	}];
}
function editAxisMenu(data, reply, openPopup, openHelp) {
	const legend = data.legend;
	const items = [];
	if (legend === "discrete") {
		const showRobotMode = data.showRobotMode;
		items.push({
			content: checked("Show Robot Mode", showRobotMode),
			callback() {
				reply("set-robot-mode-visible", { showRobotMode: !showRobotMode });
			}
		});
		items.push("-");
	} else {
		const lockedRange = data.lockedRange;
		const autoUnitGroup = data.autoUnitGroup;
		const autoUnitSelected = data.autoUnitSelected;
		const autoUnitDefault = data.autoUnitDefault;
		const unitConversion = data.unitConversion;
		const filter = data.filter;
		const send = (changes) => reply("edit-axis", {
			legend,
			lockedRange: "lockedRange" in changes ? changes.lockedRange : lockedRange,
			unitConversion,
			filter: changes.filter ?? filter
		});
		items.push({
			content: checked("Lock Axis", lockedRange !== null),
			callback() {
				send({ lockedRange: lockedRange === null ? [null, null] : null });
			}
		});
		items.push({
			content: "Edit Range...",
			className: lockedRange !== null ? "" : "disabled",
			callback() {
				openPopup("www/editRange.html", [300, 108], lockedRange, (range) => send({ lockedRange: range }));
			}
		});
		items.push("-");
		switch (autoUnitGroup) {
			case "none":
				items.push({
					content: "(No Unit Metadata)",
					className: "disabled"
				});
				break;
			case "inconsistent":
				items.push({
					content: "(Inconsistent Units)",
					className: "disabled"
				});
				break;
			default:
				Object.keys(Units.UNIT_GROUPS[autoUnitGroup]).forEach((unit) => {
					items.push({
						content: checked(unit.charAt(0).toUpperCase() + unit.slice(1) + (unit === autoUnitDefault ? " [Default]" : ""), autoUnitSelected === unit),
						callback() {
							unitConversion.autoTarget = unit;
							unitConversion.preset = null;
							send({});
						}
					});
				});
				break;
		}
		const recentUnits = getRecentUnits();
		const presetLabel = (preset) => {
			const capitalize = (text) => text.replace(/(^\w|\s\w|\/\w)/g, (match) => match.toUpperCase());
			const fromTo = preset.from === void 0 || preset.to === void 0 ? "" : capitalize(preset.from) + " → " + capitalize(preset.to);
			const factor = preset.factor === 1 ? "" : "x" + preset.factor.toString();
			return fromTo + (fromTo.length > 0 && factor.length > 0 ? ", " : "") + factor;
		};
		items.push({
			content: "Manual Units",
			items: [
				{
					content: "Edit Conversion...",
					callback() {
						openPopup("www/unitConversion.html", [300, 162], unitConversion.preset ?? Units.NoopUnitConversion, (result) => {
							if (result === null) return;
							unitConversion.autoTarget = null;
							unitConversion.preset = result;
							send({});
							addRecentUnits(result);
						});
					}
				},
				{
					content: checked("Disable Automatic Units", unitConversion.preset !== null),
					callback() {
						unitConversion.autoTarget = null;
						unitConversion.preset = unitConversion.preset === null ? Units.NoopUnitConversion : null;
						send({});
					}
				},
				{
					content: "Reset Conversion",
					className: unitConversion.preset !== null && JSON.stringify(unitConversion.preset) !== JSON.stringify(Units.NoopUnitConversion) ? "" : "disabled",
					callback() {
						unitConversion.autoTarget = null;
						unitConversion.preset = Units.NoopUnitConversion;
						send({});
					}
				},
				...recentUnits.length > 0 ? [{
					content: "— Recent Presets —",
					className: "disabled"
				}] : [],
				...recentUnits.map((preset) => ({
					content: presetLabel(preset),
					callback() {
						unitConversion.autoTarget = null;
						unitConversion.preset = preset;
						send({});
						addRecentUnits(preset);
					}
				}))
			]
		});
		items.push("-");
		items.push({
			content: checked("Differentiate", filter === LineGraphFilter_default.Differentiate),
			callback() {
				send({ filter: filter === LineGraphFilter_default.Differentiate ? LineGraphFilter_default.None : LineGraphFilter_default.Differentiate });
			}
		});
		items.push({
			content: checked("Integrate", filter === LineGraphFilter_default.Integrate),
			callback() {
				send({ filter: filter === LineGraphFilter_default.Integrate ? LineGraphFilter_default.None : LineGraphFilter_default.Integrate });
			}
		});
		items.push("-");
	}
	items.push({
		content: "Help",
		callback() {
			openHelp(data.config);
		}
	});
	items.push({
		content: "Clear All",
		callback() {
			reply("clear-axis", legend);
		}
	});
	return items;
}
function renameTabMenu(data, reply, openPopup) {
	return [{
		content: "Rename...",
		callback() {
			openPopup("www/renameTab.html", [300, 81], data.name, (name) => reply("rename-tab", {
				index: data.index,
				name
			}));
		}
	}];
}
function camera3dMenu(data, reply, openPopup) {
	const { options, selectedIndex, fov, isFTC } = data;
	const camera = (label, index) => ({
		content: checked(label, selectedIndex === index),
		callback() {
			reply("set-3d-camera", index);
		}
	});
	const items = [
		camera("Orbit Field", -1),
		camera("Orbit Robot", -2),
		isFTC ? {
			content: "Driver View",
			items: [
				camera("Blue Left", -4),
				camera("Blue Right", -5),
				camera("Red Left", -6),
				camera("Red Right", -7)
			]
		} : {
			content: "Driver Station",
			items: [
				camera("Auto", -3),
				camera("Blue 1", -4),
				camera("Blue 2", -5),
				camera("Blue 3", -6),
				camera("Red 1", -7),
				camera("Red 2", -8),
				camera("Red 3", -9)
			]
		},
		{
			content: "Set FOV...",
			callback() {
				openPopup("www/editFov.html", [300, 81], fov, (newFov) => reply("edit-fov", newFov));
			}
		}
	];
	if (options.length > 0) items.push("-");
	options.forEach((option, index) => items.push(camera(option, index)));
	return items;
}
function camera2dMenu(data, reply) {
	const mode = (label, value) => ({
		content: checked(label, data.selectedIndex === value),
		callback() {
			reply("set-2d-camera", value);
		}
	});
	return [
		mode("Unlocked", Field2dCameraMode.Unlocked),
		mode("Locked to Robot", Field2dCameraMode.Robot),
		mode("Locked to Robot & Rotation", Field2dCameraMode.RobotAndRotation)
	];
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
	} catch {
		const area = document.createElement("textarea");
		area.value = text;
		area.style.position = "fixed";
		area.style.opacity = "0";
		document.body.appendChild(area);
		area.select();
		document.execCommand("copy");
		area.remove();
	}
}
function sidebarContextMenu(data) {
	return [{
		content: `Copy "${data.title}" to clipboard`,
		callback() {
			copyText(data.title);
		}
	}, {
		content: `Copy "${data.fullTitle}" to clipboard`,
		callback() {
			copyText(data.fullTitle);
		}
	}];
}
function tuningContextMenu(data) {
	return [{
		content: "Copy Tuned Values",
		className: data.isTuningMode ? "" : "disabled",
		callback() {
			copyText(data.values);
		}
	}];
}
//#endregion
//#region web/src/host/dialog.ts
const queue$1 = [];
let showing = false;
function runNext() {
	if (showing) return;
	const next = queue$1.shift();
	if (next) next();
}
function showMessageBox(options) {
	return new Promise((resolve) => {
		queue$1.push(() => {
			showing = true;
			const buttons = options.buttons && options.buttons.length > 0 ? options.buttons : ["OK"];
			const cancelId = options.cancelId ?? (buttons.length > 1 ? buttons.length - 1 : 0);
			const backdrop = document.createElement("div");
			backdrop.className = "web-dialog-backdrop";
			const box = document.createElement("div");
			box.className = "web-dialog web-dialog-" + (options.type ?? "none");
			box.setAttribute("role", options.type === "error" || options.type === "warning" ? "alertdialog" : "dialog");
			box.setAttribute("aria-modal", "true");
			backdrop.appendChild(box);
			if (options.title) {
				const title = document.createElement("div");
				title.className = "web-dialog-title";
				title.textContent = options.title;
				box.appendChild(title);
			}
			const message = document.createElement("div");
			message.className = "web-dialog-message";
			message.textContent = options.message;
			box.appendChild(message);
			if (options.detail) {
				const detail = document.createElement("div");
				detail.className = "web-dialog-detail";
				detail.textContent = options.detail;
				box.appendChild(detail);
			}
			if (options.link) {
				const link = document.createElement("a");
				link.className = "web-dialog-link";
				link.textContent = options.link.text;
				link.href = options.link.url;
				link.target = "_blank";
				link.rel = "noopener noreferrer";
				box.appendChild(link);
			}
			let checkbox = null;
			if (options.checkboxLabel) {
				const label = document.createElement("label");
				label.className = "web-dialog-checkbox";
				checkbox = document.createElement("input");
				checkbox.type = "checkbox";
				checkbox.checked = options.checkboxChecked ?? false;
				label.appendChild(checkbox);
				label.appendChild(document.createTextNode(" " + options.checkboxLabel));
				box.appendChild(label);
			}
			const row = document.createElement("div");
			row.className = "web-dialog-buttons";
			box.appendChild(row);
			const finish = (response) => {
				document.removeEventListener("keydown", onKey, true);
				backdrop.remove();
				showing = false;
				resolve({
					response,
					checkboxChecked: checkbox?.checked ?? false
				});
				runNext();
			};
			const buttonElements = buttons.map((text, index) => {
				const button = document.createElement("button");
				button.textContent = text;
				if (index === (options.defaultId ?? 0)) button.classList.add("default");
				button.addEventListener("click", (event) => {
					event.stopPropagation();
					finish(index);
				});
				row.appendChild(button);
				return button;
			});
			const onKey = (event) => {
				if (event.key === "Escape") {
					event.preventDefault();
					event.stopPropagation();
					finish(cancelId);
				} else if (event.key === "Enter" && document.activeElement?.tagName !== "BUTTON") {
					event.preventDefault();
					event.stopPropagation();
					finish(options.defaultId ?? 0);
				}
			};
			document.addEventListener("keydown", onKey, true);
			backdrop.addEventListener("mousedown", (event) => event.stopPropagation());
			document.body.appendChild(backdrop);
			window.focus();
			buttonElements[options.defaultId ?? 0]?.focus();
		});
		runNext();
	});
}
async function showError(title, content) {
	await showMessageBox({
		type: "error",
		title,
		message: title,
		detail: content
	});
}
async function confirmBox(options) {
	return (await showMessageBox({
		type: "question",
		...options,
		buttons: [options.okLabel ?? "OK", "Cancel"],
		defaultId: 0,
		cancelId: 1
	})).response === 0;
}
//#endregion
//#region web/src/host/files.ts
const LOG_EXTENSIONS = [
	"rlog",
	"wpilog",
	"wpilogxz",
	"hoot",
	"revlog",
	"log",
	"csv",
	"dslog",
	"dsevents"
];
const folders = /* @__PURE__ */ new Map();
let dropBatch = null;
function randomId() {
	const bytes = crypto.getRandomValues(new Uint8Array(6));
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function newFolderId() {
	return randomId();
}
function useFolder(id, label, handle) {
	const existing = folders.get(id);
	if (existing) {
		existing.label = label;
		if (handle !== null) existing.handle = handle;
		return existing;
	}
	const folder = {
		id,
		label,
		handle,
		files: /* @__PURE__ */ new Map()
	};
	folders.set(id, folder);
	return folder;
}
function folderPath(folder) {
	return "/vfs/" + folder.id;
}
function folderFromPath(path) {
	const match = /^\/vfs\/([0-9a-f]+)\/?$/.exec(path);
	return match === null ? null : folders.get(match[1]) ?? null;
}
async function readFromHandle(folder, name) {
	if (folder.handle === null) return null;
	try {
		const file = await (await folder.handle.getFileHandle(name)).getFile();
		folder.files.set(name, file);
		return file;
	} catch {
		return null;
	}
}
function safeName(name) {
	return name.replace(/[\\/]/g, "_");
}
function createFolder(label, handle = null) {
	const folder = {
		id: randomId(),
		label,
		handle,
		files: /* @__PURE__ */ new Map()
	};
	folders.set(folder.id, folder);
	return folder;
}
function addFileToFolder(folder, file) {
	const name = safeName(file.name);
	folder.files.set(name, file);
	return "/vfs/" + folder.id + "/" + name;
}
function registerFile(file) {
	if (dropBatch === null) {
		dropBatch = createFolder("Dropped files");
		setTimeout(() => dropBatch = null, 0);
	}
	return addFileToFolder(dropBatch, file);
}
function registerFiles(files, label = "Opened files", handle = null) {
	const folder = createFolder(label, handle);
	return files.map((file) => addFileToFolder(folder, file));
}
function parsePath(path) {
	const match = /^\/vfs\/([0-9a-f]+)\/([^/]+)$/.exec(path);
	if (match === null) return null;
	const folder = folders.get(match[1]);
	if (folder === void 0) return null;
	return {
		folder,
		name: match[2]
	};
}
function getFileName(path) {
	const parts = path.split("/");
	return parts[parts.length - 1];
}
async function getFile$1(path) {
	const parsed = parsePath(path);
	if (parsed === null) return null;
	const fresh = await readFromHandle(parsed.folder, parsed.name);
	if (fresh) return fresh;
	const known = parsed.folder.files.get(parsed.name);
	if (known) return known;
	return await getSibling(path, parsed.name, /\.dslog$/i.test(parsed.name));
}
async function getSibling(path, siblingName, anyFolder = false) {
	const parsed = parsePath(path);
	if (parsed === null) return null;
	const fresh = await readFromHandle(parsed.folder, siblingName);
	if (fresh) return fresh;
	const known = parsed.folder.files.get(siblingName);
	if (known) return known;
	if (anyFolder) {
		let latest = null;
		folders.forEach((folder) => {
			latest = folder.files.get(siblingName) ?? latest;
		});
		return latest;
	}
	return null;
}
async function readHead(path, length) {
	const file = await getFile$1(path);
	if (file === null) return null;
	return new Uint8Array(await file.slice(0, length).arrayBuffer());
}
const supportsFileSystemAccess = typeof window.showOpenFilePicker === "function" && typeof window.showSaveFilePicker === "function";
const supportsDirectoryPicker = typeof window.showDirectoryPicker === "function";
function isAbort(error) {
	return error instanceof DOMException && error.name === "AbortError";
}
async function pickFiles(options) {
	if (supportsFileSystemAccess) try {
		const handles = await window.showOpenFilePicker({
			id: options.id,
			startIn: options.startIn,
			multiple: options.multiple,
			excludeAcceptAllOption: false,
			types: [{
				description: options.description,
				accept: { "application/octet-stream": options.extensions.map((extension) => "." + extension) }
			}]
		});
		return await Promise.all(handles.map((handle) => handle.getFile()));
	} catch (error) {
		if (isAbort(error)) return [];
	}
	return await pickWithInput(options.extensions.map((extension) => "." + extension).join(","), options.multiple, false);
}
function pickWithInput(accept, multiple, directory) {
	return new Promise((resolve) => {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = accept;
		input.multiple = multiple;
		if (directory) input.webkitdirectory = true;
		input.style.display = "none";
		let settled = false;
		const finish = (files) => {
			if (settled) return;
			settled = true;
			input.remove();
			resolve(files);
		};
		input.addEventListener("change", () => finish(Array.from(input.files ?? [])));
		input.addEventListener("cancel", () => finish([]));
		document.body.appendChild(input);
		input.click();
	});
}
async function pickDirectory(id) {
	if (!supportsDirectoryPicker) return null;
	try {
		return await window.showDirectoryPicker({
			id,
			mode: "read"
		});
	} catch {
		return null;
	}
}
async function chooseSaveTarget(options) {
	if (supportsFileSystemAccess) try {
		const handle = await window.showSaveFilePicker({
			id: options.id,
			suggestedName: options.suggestedName,
			types: [{
				description: options.description,
				accept: { [options.mime]: options.extensions.map((extension) => "." + extension) }
			}]
		});
		return {
			name: handle.name,
			async write(data) {
				const writable = await handle.createWritable();
				await writable.write(data);
				await writable.close();
			}
		};
	} catch (error) {
		if (isAbort(error)) return null;
	}
	return {
		name: options.suggestedName,
		async write(data) {
			downloadBlob(data instanceof Blob ? data : new Blob([data], { type: options.mime }), options.suggestedName);
		}
	};
}
function downloadBlob(blob, name) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.rel = "noopener";
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
const pendingSaves = /* @__PURE__ */ new Map();
function rememberSaveTarget(target) {
	const path = "/save/" + randomId() + "/" + safeName(target.name);
	pendingSaves.set(path, target);
	return path;
}
function takeSaveTarget(path) {
	const target = pendingSaves.get(path) ?? null;
	pendingSaves.delete(path);
	return target;
}
//#endregion
//#region web/src/host/idb.ts
const DB_NAME = "SolversScopeWeb";
const STORES = [
	"handoff",
	"handles",
	"assets"
];
let dbPromise = null;
function openDatabase() {
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve, reject) => {
		const request = indexedDB.open(DB_NAME, 1);
		request.onupgradeneeded = () => {
			const db = request.result;
			for (const store of STORES) if (!db.objectStoreNames.contains(store)) db.createObjectStore(store);
		};
		request.onsuccess = () => {
			request.result.onversionchange = () => {
				request.result.close();
				dbPromise = null;
			};
			resolve(request.result);
		};
		request.onerror = () => {
			dbPromise = null;
			reject(request.error);
		};
	});
	return dbPromise;
}
function run(store, mode, action) {
	return openDatabase().then((db) => new Promise((resolve, reject) => {
		const transaction = db.transaction(store, mode);
		const request = action(transaction.objectStore(store));
		transaction.oncomplete = () => resolve(request.result);
		transaction.onerror = () => reject(transaction.error ?? request.error);
		transaction.onabort = () => reject(transaction.error ?? /* @__PURE__ */ new Error("IndexedDB transaction aborted"));
	}));
}
function idbGet(store, key) {
	return run(store, "readonly", (objectStore) => objectStore.get(key));
}
function idbSet(store, key, value) {
	return run(store, "readwrite", (objectStore) => objectStore.put(value, key));
}
function idbDelete(store, key) {
	return run(store, "readwrite", (objectStore) => objectStore.delete(key));
}
function idbKeys(store) {
	return run(store, "readonly", (objectStore) => objectStore.getAllKeys());
}
//#endregion
//#region web/src/host/handoff.ts
async function openTabWithHandoff(appUrl, handoff) {
	const id = crypto.randomUUID();
	await idbSet("handoff", id, {
		...handoff,
		createdAt: Date.now()
	});
	if (window.open(appUrl + "?handoff=" + encodeURIComponent(id), "_blank") === null) {
		await idbDelete("handoff", id);
		return false;
	}
	return true;
}
async function takeHandoff(id) {
	try {
		const handoff = await idbGet("handoff", id);
		await idbDelete("handoff", id);
		const keys = await idbKeys("handoff");
		for (const key of keys) {
			const value = await idbGet("handoff", String(key));
			if (value && Date.now() - value.createdAt > 24 * 3600 * 1e3) await idbDelete("handoff", String(key));
		}
		return handoff ?? null;
	} catch {
		return null;
	}
}
//#endregion
//#region web/src/host/keyboard.ts
function processKeydown(event, actions) {
	const modifier = event.metaKey || event.ctrlKey;
	const shift = event.shiftKey;
	const alt = event.altKey;
	const key = event.key.toLowerCase();
	const code = event.code;
	let triggered = true;
	if (modifier && !shift && !alt && key === ",") actions.openPreferences();
	else if (modifier && !shift && !alt && code === "KeyO") actions.openLogs(false);
	else if (modifier && shift && !alt && code === "KeyO") actions.openLogs(true);
	else if (modifier && !shift && alt && code === "KeyO") actions.compareRuns();
	else if (modifier && !shift && !alt && code === "KeyK") actions.startLive("robot");
	else if (modifier && shift && !alt && code === "KeyK") actions.startLive("sim");
	else if (modifier && shift && alt && code === "KeyK") actions.startLive("ds");
	else if (modifier && !shift && !alt && code === "KeyD") actions.downloadLogs();
	else if (modifier && !shift && !alt && code === "KeyE") actions.startExport();
	else if (modifier && shift && !alt && code === "KeyE") actions.closeTab();
	else if (modifier && !shift && !alt && code === "KeyP") actions.startPublish(false);
	else if (modifier && shift && !alt && code === "KeyP") actions.startPublish(true);
	else if (modifier && !shift && alt && code === "KeyP") actions.stopPublish();
	else if (modifier && !shift && !alt && key === "\\") actions.zoomEnabled();
	else if (modifier && !shift && !alt && key === ".") actions.toggleSidebar();
	else if (modifier && !shift && !alt && key === "/") actions.toggleControls();
	else if (modifier && !shift && !alt && key === "arrowleft") actions.moveTab(-1);
	else if (modifier && !shift && !alt && key === "arrowright") actions.moveTab(1);
	else if (modifier && !shift && !alt && key === "[") actions.shiftTab(-1);
	else if (modifier && !shift && !alt && key === "]") actions.shiftTab(1);
	else if (!modifier && !shift && !alt && key === "f1") actions.openGuide();
	else if (!modifier && !shift && alt && !code.startsWith("Alt")) {
		triggered = false;
		for (const tabType of getNewTabTypes(getPrefs().plainMode)) {
			const accelerator = getTabAccelerator(tabType).replace("Alt+", "").toLowerCase();
			if (accelerator.length > 0 && code.slice(-1).toLowerCase() === accelerator) {
				actions.newTab(tabType);
				triggered = true;
				break;
			}
		}
	} else if (code === "Escape") {
		triggered = false;
		actions.closePopup();
	} else triggered = false;
	if (triggered) {
		event.preventDefault();
		event.stopPropagation();
	}
	return triggered;
}
//#endregion
//#region web/src/host/registry.ts
const hubHandlers = /* @__PURE__ */ new Map();
const actionExtensions = [];
function addHubHandler(name, handler) {
	hubHandlers.set(name, handler);
}
function getHubHandler(name) {
	return hubHandlers.get(name);
}
function extendActions(extra) {
	actionExtensions.push(extra);
}
function applyActionExtensions(actions) {
	for (const extra of actionExtensions) Object.assign(actions, extra);
}
const hooks = {
	bringPopOutsToFront: () => {},
	promptUpdate: () => location.reload(),
	importSatellites: (_satellites) => {},
	currentSatellites: () => [],
	activeSatellites: () => [],
	hubTabUuids: () => [],
	takeAssetFiles: async (paths) => paths
};
const readyCallbacks = [];
let ready = false;
function onHostReady(callback) {
	if (ready) callback();
	else readyCallbacks.push(callback);
}
function markHostReady() {
	ready = true;
	readyCallbacks.splice(0).forEach((callback) => callback());
}
//#endregion
//#region web/src/host/logs.ts
const HOOT_MESSAGE = "Hoot logs (CTRE) can only be opened in the SolversScope desktop app: decoding them needs CTRE's owlet program. Convert the file to .wpilog with Phoenix Tuner X, or open it in the desktop app.";
function extensionOf(path) {
	const name = getFileName(path);
	const dot = name.lastIndexOf(".");
	return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}
function reply(uuid, files, error) {
	const transfer = files.filter((file) => file !== null).map((file) => file.buffer);
	sendToHub("historical-data", {
		uuid,
		files,
		error
	}, Array.from(new Set(transfer)));
}
async function readBytes(file) {
	return new Uint8Array(await file.arrayBuffer());
}
async function decompressWpilogXz(data) {
	return await WorkerManager.request(APP_BASE + "bundles/xzWorker.js", data);
}
async function convertRevlog(data, name) {
	try {
		return await WorkerManager.request(APP_BASE + "bundles/web-revlog-worker.js", {
			data,
			name
		});
	} catch {
		return {
			data: null,
			error: "Failed to convert the REVLOG file."
		};
	}
}
async function handleHistoricalStart(uuid, path) {
	const extension = extensionOf(path);
	if (extension === "hoot") {
		reply(uuid, [null], HOOT_MESSAGE);
		return;
	}
	if (extension === "dslog") {
		const base = getFileName(path).slice(0, -5);
		const dslog = await getFile$1(path);
		const dsevents = await getSibling(path, base + "dsevents", true);
		if (dslog === null) {
			reply(uuid, [null, null], "The matching .dslog file wasn't opened. Select the .dslog and .dsevents files together (or drop both).");
			return;
		}
		reply(uuid, [await readBytes(dslog), dsevents ? await readBytes(dsevents) : null], null);
		return;
	}
	const file = await getFile$1(path);
	if (file === null) {
		reply(uuid, [null], "This file is no longer available in this browser tab. Open it again.");
		return;
	}
	let data;
	try {
		data = await readBytes(file);
	} catch {
		reply(uuid, [null], "The file could not be read (it may have been changed or moved). Open it again.");
		return;
	}
	if (extension === "wpilogxz") {
		const decompressed = await decompressWpilogXz(data);
		reply(uuid, [decompressed.length === 0 ? null : decompressed], decompressed.length === 0 ? "Failed to decompress WPILOG file." : null);
	} else if (extension === "revlog") {
		const converted = await convertRevlog(data, file.name);
		reply(uuid, [converted.data], converted.error);
	} else reply(uuid, [data], null);
}
async function handleHistoricalStartRaw(uuid, data, extension) {
	if (extension.includes("/") || extension.includes("\\") || extension.includes("..")) {
		reply(uuid, [null], "Invalid log extension");
		return;
	}
	switch (extension.toLowerCase()) {
		case "hoot":
			reply(uuid, [null], HOOT_MESSAGE);
			break;
		case "wpilogxz": {
			const decompressed = await decompressWpilogXz(data);
			reply(uuid, [decompressed.length === 0 ? null : decompressed], decompressed.length === 0 ? "Failed to decompress WPILOG file." : null);
			break;
		}
		case "revlog": {
			const converted = await convertRevlog(data, "log.revlog");
			reply(uuid, [converted.data], converted.error);
			break;
		}
		default:
			reply(uuid, [data], null);
			break;
	}
}
async function isDsLog(path) {
	const expected = new TextEncoder().encode("DS Log File");
	const head = await readHead(path, 12 + expected.length);
	if (head === null || head.length < 12 + expected.length) return false;
	if (new TextDecoder("ascii").decode(head.subarray(0, 6)) !== "WPILOG") return false;
	if (head[7] !== 1) return false;
	if (new DataView(head.buffer, head.byteOffset, head.byteLength).getUint32(8, true) !== expected.length) return false;
	return head.subarray(12).every((byte, index) => byte === expected[index]);
}
//#endregion
//#region web/src/host/links.ts
function isSafeLink(url) {
	try {
		const parsed = new URL(url, location.href);
		return parsed.protocol === "https:" || parsed.protocol === "http:";
	} catch {
		return false;
	}
}
function openLink(url) {
	if (isSafeLink(url)) window.open(url, "_blank", "noopener,noreferrer");
}
//#endregion
//#region web/src/host/banner.ts
function showBanner(options) {
	const area = document.querySelector("div.web-banner-area");
	const root = document.createElement("div");
	root.className = "web-banner";
	root.setAttribute("role", "status");
	if (options.kind) root.dataset.kind = options.kind;
	const title = document.createElement("div");
	title.className = "web-banner-title";
	const text = document.createElement("div");
	text.className = "web-banner-text";
	const progressOuter = document.createElement("div");
	progressOuter.className = "web-banner-progress";
	const progressInner = document.createElement("div");
	progressOuter.appendChild(progressInner);
	const buttons = document.createElement("div");
	buttons.className = "web-banner-buttons";
	root.append(title, text, progressOuter);
	if (options.extra) root.append(options.extra);
	root.append(buttons);
	area.appendChild(root);
	let timer = null;
	const banner = {
		update(next) {
			if (next.title !== void 0) title.textContent = next.title;
			if (next.text !== void 0) {
				text.textContent = next.text;
				text.hidden = next.text.length === 0;
			}
			if (next.progress !== void 0) {
				progressOuter.hidden = next.progress === null;
				if (next.progress !== null) progressInner.style.width = (Math.max(0, Math.min(1, next.progress)) * 100).toFixed(1) + "%";
			}
			if (next.buttons !== void 0) {
				buttons.replaceChildren(...next.buttons.map((button) => {
					const element = document.createElement("button");
					element.textContent = button.label;
					if (button.default) element.className = "default";
					element.addEventListener("click", () => button.onClick());
					return element;
				}));
				buttons.hidden = next.buttons.length === 0;
			}
		},
		close() {
			if (timer !== null) window.clearTimeout(timer);
			root.remove();
		}
	};
	banner.update({
		title: options.title,
		text: options.text ?? "",
		progress: options.progress ?? null,
		buttons: options.buttons ?? []
	});
	if (options.timeout !== void 0) timer = window.setTimeout(() => banner.close(), options.timeout);
	return banner;
}
//#endregion
//#region web/src/host/localNetwork.ts
const RANK = {
	public: 0,
	local: 1,
	loopback: 2
};
const LOCAL_SUFFIXES = [
	".local",
	".lan",
	".home",
	".home.arpa",
	".internal",
	".localdomain"
];
function addressSpace(host) {
	let name = host.trim().toLowerCase();
	if (name.startsWith("[") && name.endsWith("]")) name = name.slice(1, -1);
	if (name.endsWith(".")) name = name.slice(0, -1);
	if (name === "localhost" || name.endsWith(".localhost")) return "loopback";
	const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(name);
	if (v4 !== null) {
		const a = Number(v4[1]);
		const b = Number(v4[2]);
		if (a === 127) return "loopback";
		if (a === 10 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 169 && b === 254) return "local";
		return "public";
	}
	if (name.includes(":")) {
		if (name === "::1") return "loopback";
		const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(name);
		if (mapped !== null) return addressSpace(mapped[1]);
		if (/^f[cd]/.test(name) || /^fe[89ab]/.test(name)) return "local";
		return "public";
	}
	if (!name.includes(".") || LOCAL_SUFFIXES.some((suffix) => name.endsWith(suffix))) return "local";
	return "public";
}
function needsPermission(host) {
	if (location.protocol !== "https:") return false;
	return RANK[addressSpace(host)] > RANK[addressSpace(location.hostname)];
}
const PERMISSION_NAMES = {
	local: ["local-network", "local-network-access"],
	loopback: ["loopback-network", "local-network-access"]
};
async function queryPermission(host) {
	const space = addressSpace(host);
	if (space === "public" || !navigator.permissions?.query) return null;
	for (const name of PERMISSION_NAMES[space]) try {
		return await navigator.permissions.query({ name });
	} catch {}
	return null;
}
//#endregion
//#region web/src/host/live.ts
let current = null;
const dismissed = /* @__PURE__ */ new Set();
const checking = /* @__PURE__ */ new Set();
let blockedReported = false;
function describe(host) {
	return addressSpace(host) === "loopback" ? "programs on this computer (a simulator or the Driver Station)" : "the robot at " + host;
}
function closeNotice() {
	if (current === null) return;
	if (current.status !== null) current.status.onchange = null;
	current.banner.close();
	current = null;
}
function showNotice(host, title, text, status = null) {
	const buttons = [{
		label: "Dismiss",
		onClick: () => {
			dismissed.add(host);
			closeNotice();
		}
	}];
	if (current !== null && current.host === host) {
		current.banner.update({
			title,
			text,
			buttons
		});
		if (status !== null) current.status = status;
		return;
	}
	closeNotice();
	current = {
		host,
		banner: showBanner({
			title,
			text,
			buttons,
			kind: "live"
		}),
		status
	};
}
function showBlocked(host) {
	showNotice(host, "This browser blocks live data", "This browser doesn't let secure web pages open ws:// connections to devices on your network, so SolversScope can't reach " + describe(host) + ". Open SolversScope in Chrome or Edge (they ask for local network access instead), or use the desktop app.");
}
async function explain(host) {
	const status = await queryPermission(host);
	if (status === null) {
		if (blockedReported) showBlocked(host);
		else if (addressSpace(host) !== "loopback") showNotice(host, "Live data may not work in this browser", "Secure web pages can reach devices on your local network only in Chrome and Edge, which ask for local network access first. This browser may block the connection to " + describe(host) + ". If SolversScope stays on \"Searching\", open it in Chrome or Edge, or use the desktop app.");
		return;
	}
	const render = () => {
		if (dismissed.has(host)) return;
		switch (status.state) {
			case "granted":
				if (current?.host === host) closeNotice();
				break;
			case "prompt":
				showNotice(host, "Allow local network access", "Your browser will ask to let this site reach devices on your local network. Choose \"Allow\" so SolversScope can connect to " + describe(host) + ".", status);
				break;
			case "denied":
				showNotice(host, "Local network access is blocked", "SolversScope can't reach " + describe(host) + " because this site isn't allowed to use your local network. To allow it, click the icon at the left of the address bar, open the site settings and allow local network access for this site. SolversScope connects as soon as it is allowed.", status);
				break;
		}
	};
	if (status.state === "granted") return;
	render();
	status.onchange = render;
}
function connectingTo(url) {
	let host;
	try {
		const parsed = new URL(url);
		if (parsed.protocol !== "ws:") return;
		host = parsed.hostname;
	} catch {
		return;
	}
	if (!needsPermission(host) || dismissed.has(host) || checking.has(host) || current?.host === host) return;
	checking.add(host);
	explain(host).catch(() => {}).finally(() => checking.delete(host));
}
function reportBlockedSocket(url) {
	let host = url;
	try {
		host = new URL(url).hostname;
	} catch {}
	blockedReported = true;
	if (!dismissed.has(host)) showBlocked(host);
}
function resetLiveNotices() {
	dismissed.clear();
}
//#endregion
//#region web/src/host/popOuts.ts
const DEFAULT_WIDTH = 900;
const DEFAULT_HEIGHT = 500;
const SESSION_KEY = "SolversScopeWeb/session-satellites";
const CLOSED_POLL_MS = 500;
const SAVE_DELAY_MS = 1e3;
const ASPECT_SNAP_DELAY_MS = 500;
const popOuts = [];
let onBattery = false;
let waiting = [];
let waitingBanner = null;
let lastVisit = [];
let lastVisitDismissed = false;
function isOpen(popOut) {
	try {
		return !popOut.win.closed;
	} catch {
		return false;
	}
}
function pageOf(win) {
	try {
		return win.__solversScopePopOut ?? null;
	} catch {
		return null;
	}
}
function post(popOut, name, data) {
	if (popOut.port === null) return;
	try {
		popOut.port.postMessage({
			name,
			data
		});
	} catch (error) {
		console.error("Could not send " + name + " to a pop-out", error);
	}
}
function sendActiveSatellites() {
	sendToHub("set-active-satellites", activeUuids());
	updateKeepRendering();
}
function activeUuids() {
	return [...new Set(popOuts.filter(isOpen).map((popOut) => popOut.uuid))];
}
function updateKeepRendering() {
	const hub = document.querySelector("iframe.hub-frame")?.contentWindow;
	try {
		hub?.__solversScopeTicker?.setKeepRendering(popOuts.some(isOpen));
	} catch {}
}
function openWindow(uuid, type, state, bounds) {
	const width = Math.round(bounds?.width ?? DEFAULT_WIDTH);
	const height = Math.round(bounds?.height ?? DEFAULT_HEIGHT);
	const features = `popup,width=${width},height=${height},left=${Math.round(bounds?.x ?? window.screenX + (window.outerWidth - width) / 2)},top=${Math.round(bounds?.y ?? window.screenY + (window.outerHeight - height) / 2)}`;
	const win = window.open(APP_BASE + withBuild("www/satellite.html"), "_blank", features);
	if (win === null) return false;
	popOuts.push({
		uuid,
		win,
		port: null,
		type,
		state,
		aspect: null
	});
	sendActiveSatellites();
	scheduleSave();
	return true;
}
function openWaiting() {
	while (waiting.length > 0) {
		const next = waiting[0];
		if (!openWindow(next.uuid, next.type, next.state, next.bounds)) break;
		waiting.shift();
	}
	if (waiting.length === 0) {
		waitingBanner?.close();
		waitingBanner = null;
		return;
	}
	const count = waiting.length;
	const options = {
		title: count === 1 ? "The browser blocked a pop-out window" : `The browser blocked ${count} pop-out windows`,
		text: "Browsers open a window only right after a click. Click Open" + (count > 1 ? " once for each window" : "") + ", or allow pop-ups for this site (the icon at the end of the address bar) and click Open to open " + (count > 1 ? "them all." : "it."),
		buttons: [{
			label: count > 1 ? `Open (${count} left)` : "Open",
			default: true,
			onClick: () => openWaiting()
		}, {
			label: "Cancel",
			onClick: () => {
				waiting = [];
				waitingBanner?.close();
				waitingBanner = null;
			}
		}]
	};
	if (waitingBanner === null) waitingBanner = showBanner({
		...options,
		kind: "pop-outs"
	});
	else waitingBanner.update(options);
}
function queue(items) {
	waiting = waiting.concat(items);
	openWaiting();
}
function popOutReady(win) {
	let popOut = popOuts.find((entry) => entry.win === win);
	const page = pageOf(win);
	if (page === null) return;
	if (popOut === void 0) {
		if (page.uuid === null) return;
		popOut = {
			uuid: page.uuid,
			win,
			port: null,
			type: null,
			state: null,
			aspect: null
		};
		popOuts.push(popOut);
		sendActiveSatellites();
	}
	connect(popOut, page);
}
function connect(popOut, page) {
	const fresh = !page.started;
	page.uuid = popOut.uuid;
	page.started = true;
	popOut.port?.close();
	const channel = new MessageChannel();
	popOut.win.postMessage("port", location.origin, [channel.port1]);
	popOut.port = channel.port2;
	const target = popOut;
	channel.port2.onmessage = (event) => handlePopOutMessage(target, event.data);
	post(popOut, "set-assets", getLastAssets());
	post(popOut, "set-battery", onBattery);
	if (fresh) {
		if (popOut.state !== null) post(popOut, "restore-state", popOut.state);
		else if (popOut.type !== null) post(popOut, "set-type", popOut.type);
	}
	post(popOut, "set-preferences", getPrefs());
	let snapTimer = null;
	popOut.win.addEventListener("resize", () => {
		if (snapTimer !== null) clearTimeout(snapTimer);
		snapTimer = window.setTimeout(() => snapToAspect(target), ASPECT_SNAP_DELAY_MS);
	});
}
function resizeContent(win, width, height) {
	try {
		win.resizeTo(Math.round(width + win.outerWidth - win.innerWidth), Math.round(height + win.outerHeight - win.innerHeight));
	} catch {}
}
function snapToAspect(popOut) {
	if (popOut.aspect === null || !isOpen(popOut)) return;
	const win = popOut.win;
	if (win.document.fullscreenElement !== null || win.outerWidth >= win.screen.availWidth - 4 || win.outerHeight >= win.screen.availHeight - 4 || win.innerWidth <= 0 || win.innerHeight <= 0) return;
	const current = win.innerWidth / win.innerHeight;
	if (Math.abs(current - popOut.aspect) / popOut.aspect < .02) return;
	resizeContent(win, win.innerWidth, win.innerWidth / popOut.aspect);
}
function handlePopOutMessage(popOut, message) {
	const data = message.data;
	const reply = (name, value) => post(popOut, name, value);
	switch (message.name) {
		case "set-aspect-ratio": {
			const aspectRatio = data.aspectRatio;
			popOut.aspect = aspectRatio !== null && data.lock ? aspectRatio : null;
			if (aspectRatio !== null && isOpen(popOut)) {
				const area = popOut.win.innerWidth * popOut.win.innerHeight;
				const height = Math.sqrt(area / aspectRatio);
				resizeContent(popOut.win, aspectRatio * height, height);
			}
			break;
		}
		case "ask-3d-camera": {
			const page = pageOf(popOut.win);
			const openValue = (path, size, initial, onResult) => page?.openValuePopup(path, size, initial, onResult);
			page?.openMenu(point(data.position), camera3dMenu(data, reply, openValue));
			break;
		}
		case "ask-2d-camera":
			pageOf(popOut.win)?.openMenu(point(data.position), camera2dMenu(data, reply));
			break;
		case "add-table-range":
			sendToHub("add-table-range", {
				controllerUUID: popOut.uuid,
				rendererUUID: data.uuid,
				range: data.range
			});
			break;
		case "save-state":
			popOut.state = data;
			scheduleSave();
			break;
		case "update-preferences": {
			const prefs = getPrefs();
			mergePreferences(prefs, data);
			sendAllPreferences(prefs);
			break;
		}
		case "call-selection-setter":
			sendToHub("call-selection-setter", {
				...data,
				uuid: popOut.uuid
			});
			break;
		case "open-link":
			openLink(String(data));
			break;
		default:
			console.warn("Unknown message from pop-out", message);
			break;
	}
}
function point(position) {
	return {
		x: position[0],
		y: position[1],
		width: 0,
		height: 0
	};
}
let saveTimer = null;
function scheduleSave() {
	if (saveTimer !== null) return;
	saveTimer = window.setTimeout(() => {
		saveTimer = null;
		save();
	}, SAVE_DELAY_MS);
}
function currentSatellites() {
	return popOuts.filter(isOpen).map((popOut) => {
		const win = popOut.win;
		return {
			uuid: popOut.uuid,
			x: win.screenX,
			y: win.screenY,
			width: win.outerWidth,
			height: win.outerHeight,
			state: popOut.state ?? (popOut.type !== null ? { type: popOut.type } : void 0)
		};
	});
}
function save() {
	const list = currentSatellites();
	try {
		sessionStorage.setItem(SESSION_KEY, JSON.stringify(list));
	} catch {}
	try {
		localStorage.setItem(SATELLITES_STORAGE_KEY, JSON.stringify(lastVisitDismissed ? list : [...list, ...lastVisit]));
	} catch {}
}
function readList(storage, key) {
	try {
		const text = storage.getItem(key);
		if (text === null) return null;
		const list = JSON.parse(text);
		return Array.isArray(list) ? list.filter((item) => item && typeof item.uuid === "string") : null;
	} catch {
		return null;
	}
}
function typeOf(state) {
	const type = state?.type;
	return typeof type === "number" ? type : null;
}
function toWaiting(saved) {
	return saved.map((item) => {
		const hasVisualizer = item.state !== void 0 && item.state?.visualizer !== void 0;
		return {
			uuid: item.uuid,
			type: typeOf(item.state),
			state: hasVisualizer ? item.state : null,
			bounds: item
		};
	});
}
addHubHandler("create-satellite", (data) => {
	queue([{
		uuid: data.uuid,
		type: data.type,
		state: null,
		bounds: null
	}]);
});
addHubHandler("update-satellite", (data) => {
	for (const popOut of popOuts) {
		if (popOut.uuid !== data.uuid || popOut.port === null) continue;
		let visible = false;
		try {
			visible = !popOut.win.closed && popOut.win.document.visibilityState === "visible";
		} catch {}
		if (visible) post(popOut, "render", {
			command: data.command,
			title: data.title
		});
	}
});
hooks.activeSatellites = activeUuids;
hooks.currentSatellites = currentSatellites;
hooks.bringPopOutsToFront = () => {
	popOuts.filter(isOpen).forEach((popOut) => popOut.win.focus());
};
hooks.importSatellites = (satellites) => {
	popOuts.filter(isOpen).forEach((popOut) => popOut.win.close());
	waiting = [];
	lastVisit = [];
	const items = Array.isArray(satellites) ? satellites.filter((item) => item && typeof item.uuid === "string") : [];
	if (items.length > 0) queue(toWaiting(items));
};
extendActions({ reopenPopOuts: {
	get available() {
		return lastVisit.length > 0;
	},
	run() {
		const items = lastVisit;
		lastVisit = [];
		queue(toWaiting(items));
	}
} });
onPreferences((prefs) => popOuts.forEach((popOut) => post(popOut, "set-preferences", prefs)));
onAssets((assets) => popOuts.forEach((popOut) => post(popOut, "set-assets", assets)));
window.setInterval(() => {
	updateKeepRendering();
	const closed = popOuts.filter((popOut) => !isOpen(popOut));
	if (closed.length === 0) return;
	closed.forEach((popOut) => {
		popOut.port?.close();
		popOuts.splice(popOuts.indexOf(popOut), 1);
	});
	sendActiveSatellites();
	scheduleSave();
}, CLOSED_POLL_MS);
(async () => {
	try {
		const battery = await navigator.getBattery?.();
		if (!battery) return;
		onBattery = !battery.charging;
		battery.addEventListener("chargingchange", () => {
			onBattery = !battery.charging;
			popOuts.forEach((popOut) => post(popOut, "set-battery", onBattery));
		});
	} catch {}
})();
const reloaded = readList(sessionStorage, SESSION_KEY) !== null;
const openedWithHandoff = new URLSearchParams(location.search).has("handoff");
onHostReady(() => {
	if (reloaded || openedWithHandoff) return;
	const saved = readList(localStorage, "SolversScopeWeb/satellites") ?? [];
	if (saved.length === 0) return;
	let tries = 0;
	const offer = () => {
		const tabs = hooks.hubTabUuids();
		if (tabs.length === 0 && ++tries < 20) {
			window.setTimeout(offer, 500);
			return;
		}
		const open = activeUuids();
		lastVisit = saved.filter((item) => tabs.includes(item.uuid) && !open.includes(item.uuid));
		if (lastVisit.length === 0) return;
		const count = lastVisit.length;
		const banner = showBanner({
			title: count === 1 ? "Reopen your pop-out window?" : `Reopen your ${count} pop-out windows?`,
			text: "They were open when SolversScope was last closed. Window › Reopen Pop-Outs also opens them later.",
			kind: "reopen-pop-outs",
			buttons: [{
				label: "Reopen",
				default: true,
				onClick: () => {
					banner.close();
					const items = lastVisit;
					lastVisit = [];
					queue(toWaiting(items));
				}
			}, {
				label: "Not Now",
				onClick: () => {
					banner.close();
					lastVisitDismissed = true;
					save();
				}
			}]
		});
	};
	window.setTimeout(offer, 500);
});
//#endregion
//#region web/src/host/assetStore.ts
const STORE = "assets";
const FOLDER = "folder:";
const FILE = "file:";
const WWW = "www:";
function prefixRange(prefix) {
	return IDBKeyRange.bound(prefix, prefix + "￿");
}
async function transaction(mode, work) {
	const db = await openDatabase();
	return new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, mode);
		const request = work(tx.objectStore(STORE));
		tx.oncomplete = () => resolve(request ? request.result : void 0);
		tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("IndexedDB error"));
		tx.onabort = () => reject(tx.error ?? /* @__PURE__ */ new Error("IndexedDB transaction aborted (is the browser's storage full?)"));
	});
}
async function listFolders() {
	return (await transaction("readonly", (store) => store.getAll(prefixRange(FOLDER))) ?? []).sort((a, b) => a.name.localeCompare(b.name));
}
async function getFolder(name) {
	return transaction("readonly", (store) => store.get(FOLDER + name));
}
async function getFile(folder, file) {
	return transaction("readonly", (store) => store.get(FILE + folder + "/" + file));
}
async function putFolder(folder, files) {
	await transaction("readwrite", (store) => {
		store.delete(prefixRange(FILE + folder.name + "/"));
		for (const [file, blob] of files) store.put(blob, FILE + folder.name + "/" + file);
		store.put(folder, FOLDER + folder.name);
	});
}
async function deleteFolder(name) {
	await transaction("readwrite", (store) => {
		store.delete(prefixRange(FILE + name + "/"));
		store.delete(FOLDER + name);
	});
}
async function getWwwFile(path) {
	return transaction("readonly", (store) => store.get(WWW + path));
}
async function putWwwFile(path, blob) {
	await transaction("readwrite", (store) => {
		store.put(blob, WWW + path);
	});
}
async function deleteWwwFile(path) {
	await transaction("readwrite", (store) => {
		store.delete(WWW + path);
	});
}
const TYPES = {
	glb: "model/gltf-binary",
	png: "image/png",
	json: "application/json",
	webp: "image/webp",
	jpg: "image/jpeg",
	jpeg: "image/jpeg"
};
function contentType(file) {
	return TYPES[file.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
}
//#endregion
//#region web/src/host/officialAssets.ts
const OFFICIAL_ASSETS = [{
	folder: "Field3d_20262027FTCFieldV1",
	label: "3D field",
	size: 7683093,
	sha256: "181229d853a50680ee030d0aaf7af2765a7704a09535fdc138712870d4fbc7bd",
	url: "https://github.com/Mechanical-Advantage/AdvantageScopeAssets/releases/download/default-assets-v2/Field3d_20262027FTCFieldV1.zip"
}, {
	folder: "Field2d_20262027FTCFieldV1",
	label: "2D field",
	size: 622828,
	sha256: "41215ccc90e604a80f6b8f48daf5f0a9151cdbe7a6b64f970f35773a033849c3",
	url: "https://github.com/Mechanical-Advantage/AdvantageScopeAssets/releases/download/default-assets-v2/Field2d_20262027FTCFieldV1.zip"
}];
const SIM_FOLDERS = [
	"Field3d_BioBuzzSim",
	"Robot_BioBuzzHiveRed",
	"Robot_BioBuzzHiveBlue"
];
const SIM_SOURCE_FIELD = "Field3d_20262027FTCFieldV1";
const SIGN_FILE = "biobuzz-sign.webp";
const SIGN_PATH = "www/textures/biobuzz-sign.webp";
//#endregion
//#region web/src/host/zip.ts
var ZipError = class extends Error {};
const EOCD = 101010256;
const ZIP64_LOCATOR = 117853008;
const ZIP64_EOCD = 101075792;
const CENTRAL = 33639248;
const LOCAL = 67324752;
async function bytesOf(blob, start, end) {
	return new DataView(await blob.slice(start, end).arrayBuffer());
}
function u64(view, offset) {
	const value = view.getBigUint64(offset, true);
	if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new ZipError("The zip is too large.");
	return Number(value);
}
function cleanPath(raw) {
	const path = raw.replace(/\\/g, "/");
	if (path.endsWith("/")) return null;
	const parts = path.split("/").filter((part) => part !== "" && part !== ".");
	if (parts.length === 0) return null;
	if (path.startsWith("/") || /^[A-Za-z]:/.test(path) || parts.includes("..")) throw new ZipError("The zip contains an unsafe path (\"" + raw + "\").");
	if (parts[0] === "__MACOSX" || parts[parts.length - 1].startsWith("._") || parts[parts.length - 1] === ".DS_Store") return null;
	return parts.join("/");
}
async function listZip(blob) {
	const tail = await bytesOf(blob, Math.max(0, blob.size - 65557), blob.size);
	let eocd = -1;
	for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === EOCD) {
		eocd = i;
		break;
	}
	if (eocd < 0) throw new ZipError("This file is not a zip file (or it is damaged).");
	let count = tail.getUint16(eocd + 10, true);
	let directorySize = tail.getUint32(eocd + 12, true);
	let directoryOffset = tail.getUint32(eocd + 16, true);
	if (count === 65535 || directorySize === 4294967295 || directoryOffset === 4294967295) {
		const locatorAt = eocd - 20;
		if (locatorAt < 0 || tail.getUint32(locatorAt, true) !== ZIP64_LOCATOR) throw new ZipError("The zip is damaged.");
		const zip64At = u64(tail, locatorAt + 8);
		const zip64 = await bytesOf(blob, zip64At, zip64At + 56);
		if (zip64.getUint32(0, true) !== ZIP64_EOCD) throw new ZipError("The zip is damaged.");
		count = u64(zip64, 32);
		directorySize = u64(zip64, 40);
		directoryOffset = u64(zip64, 48);
	}
	if (directoryOffset + directorySize > blob.size) throw new ZipError("The zip is damaged (it may not have downloaded completely).");
	if (count > 1e4) throw new ZipError("The zip has too many files.");
	const directory = await bytesOf(blob, directoryOffset, directoryOffset + directorySize);
	const decoder = new TextDecoder();
	const entries = [];
	let at = 0;
	for (let index = 0; index < count; index++) {
		if (at + 46 > directory.byteLength || directory.getUint32(at, true) !== CENTRAL) throw new ZipError("The zip is damaged.");
		const flags = directory.getUint16(at + 8, true);
		const method = directory.getUint16(at + 10, true);
		const crc32 = directory.getUint32(at + 16, true);
		let compressedSize = directory.getUint32(at + 20, true);
		let size = directory.getUint32(at + 24, true);
		const nameLength = directory.getUint16(at + 28, true);
		const extraLength = directory.getUint16(at + 30, true);
		const commentLength = directory.getUint16(at + 32, true);
		let localHeaderOffset = directory.getUint32(at + 42, true);
		const name = decoder.decode(new Uint8Array(directory.buffer, directory.byteOffset + at + 46, nameLength));
		let extra = at + 46 + nameLength;
		const extraEnd = extra + extraLength;
		while (extra + 4 <= extraEnd) {
			const id = directory.getUint16(extra, true);
			const length = directory.getUint16(extra + 2, true);
			if (id === 1) {
				let field = extra + 4;
				if (size === 4294967295) {
					size = u64(directory, field);
					field += 8;
				}
				if (compressedSize === 4294967295) {
					compressedSize = u64(directory, field);
					field += 8;
				}
				if (localHeaderOffset === 4294967295) localHeaderOffset = u64(directory, field);
			}
			extra += 4 + length;
		}
		at = extraEnd + commentLength;
		const path = cleanPath(name);
		if (path === null) continue;
		if (flags & 1) throw new ZipError("The zip is password protected.");
		if (method !== 0 && method !== 8) throw new ZipError("\"" + path + "\" uses a compression method this app can't read.");
		entries.push({
			path,
			size,
			compressedSize,
			method,
			crc32,
			localHeaderOffset
		});
	}
	return entries;
}
let crcTable = null;
function crc32Update(crc, bytes) {
	if (crcTable === null) {
		crcTable = new Uint32Array(256);
		for (let n = 0; n < 256; n++) {
			let c = n;
			for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
			crcTable[n] = c >>> 0;
		}
	}
	let c = crc ^ 4294967295;
	for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ c >>> 8;
	return (c ^ 4294967295) >>> 0;
}
async function readZipEntry(blob, entry, type = "") {
	const header = await bytesOf(blob, entry.localHeaderOffset, entry.localHeaderOffset + 30);
	if (header.getUint32(0, true) !== LOCAL) throw new ZipError("The zip is damaged.");
	const dataStart = entry.localHeaderOffset + 30 + header.getUint16(26, true) + header.getUint16(28, true);
	if (dataStart + entry.compressedSize > blob.size) throw new ZipError("The zip is damaged (it may not have downloaded completely).");
	const data = blob.slice(dataStart, dataStart + entry.compressedSize);
	const chunks = [];
	let length = 0;
	let crc = 0;
	const take = (chunk) => {
		length += chunk.length;
		if (length > entry.size) throw new ZipError("\"" + entry.path + "\" is larger than the zip says.");
		crc = crc32Update(crc, chunk);
		chunks.push(chunk);
	};
	if (entry.method === 0) take(new Uint8Array(await data.arrayBuffer()));
	else {
		const reader = data.stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				take(value);
			}
		} catch (error) {
			await reader.cancel().catch(() => {});
			throw error instanceof ZipError ? error : new ZipError("\"" + entry.path + "\" in the zip is damaged.");
		}
	}
	if (length !== entry.size || crc !== entry.crc32) throw new ZipError("\"" + entry.path + "\" in the zip is damaged.");
	return new Blob(chunks, { type });
}
//#endregion
//#region web/src/host/assetImport.ts
const FOLDER_PATTERN = /^(Field2d|Field3d|Robot|Joystick)_[A-Za-z0-9_. -]+$/;
const ASSET_FILE = /^(config\.json|image\.png|model\.glb|model_\d+\.glb)$/;
const MAX_FILE_BYTES = 500 * 1024 * 1024;
const MAX_IMPORT_BYTES = 2 * 1024 * 1024 * 1024;
const basename = (path) => path.split("/").pop() ?? path;
const dirname = (path) => path.split("/").slice(0, -1).join("/");
async function sha256(blob) {
	const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
	return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function folderNameFromZip(name) {
	return basename(name).replace(/\.zip$/i, "").replace(/\s*\(\d+\)$/, "").trim();
}
function robotFromGlb(fileName, blob) {
	const name = basename(fileName).replace(/\.glb$/i, "").trim() || "Robot CAD";
	return {
		name,
		folder: "Robot_" + name.replace(/[^A-Za-z0-9_-]+/g, "_"),
		config: {
			name,
			isFTC: true,
			disableSimplification: true,
			rotations: [{
				axis: "x",
				degrees: 90
			}],
			position: [
				0,
				0,
				0
			],
			cameras: [],
			components: []
		}
	};
}
async function isGlb(blob) {
	const head = new Uint8Array(await blob.slice(0, 4).arrayBuffer());
	return head.length === 4 && head[0] === 103 && head[1] === 108 && head[2] === 84 && head[3] === 70;
}
const GLB_HELP = "SolversScope reads robot CAD as .glb files. Export your robot from Onshape, Fusion or SolidWorks as glTF/GLB (or convert a STEP file at products.aspose.app/3d/conversion or in Blender), then add it again.";
async function checkFolder(name, files) {
	if (!FOLDER_PATTERN.test(name)) return { error: "\"" + name + "\" is not an asset folder name (it must start with Field2d_, Field3d_, Robot_ or Joystick_)." };
	const configBlob = files.get("config.json");
	if (!configBlob) return { error: name + " has no config.json." };
	let raw;
	try {
		raw = JSON.parse(await configBlob.text());
	} catch {
		return { error: name + "/config.json is not valid JSON." };
	}
	const need = (file) => files.has(file) ? null : name + " is missing " + file + ".";
	let missing = null;
	if (name.startsWith("Field2d_")) {
		const config = parseField2d(raw);
		if (config === "skip") return { error: name + " uses the pre-2026 asset format, which SolversScope no longer reads." };
		if (config === "invalid") return { error: name + "/config.json is not a valid 2D field config." };
		missing = need("image.png");
	} else if (name.startsWith("Field3d_")) {
		const config = parseField3d(raw);
		if (config === "skip") return { error: name + " uses the pre-2026 asset format, which SolversScope no longer reads." };
		if (config === "invalid") return { error: name + "/config.json is not a valid 3D field config." };
		missing = need("model.glb") ?? config.gamePieces.map((_, index) => need("model_" + index + ".glb")).find((m) => m !== null) ?? null;
	} else if (name.startsWith("Robot_")) {
		const config = parseRobot(raw);
		if (config === "invalid") return { error: name + "/config.json is not a valid robot config." };
		missing = need("model.glb") ?? config.components.map((_, index) => need("model_" + index + ".glb")).find((m) => m !== null) ?? null;
	} else {
		if (parseJoystick(raw) === "invalid") return { error: name + "/config.json is not a valid joystick config." };
		missing = need("image.png");
	}
	if (missing !== null) return { error: missing };
	return { config: raw };
}
function groupByConfig(paths, read, origin) {
	const configDirs = paths.filter((path) => basename(path) === "config.json" && dirname(path) !== "").map(dirname);
	return Promise.all([...new Set(configDirs)].map(async (dir) => {
		const files = /* @__PURE__ */ new Map();
		for (const path of paths) if (dirname(path) === dir && ASSET_FILE.test(basename(path))) files.set(basename(path), await read(path));
		return {
			name: basename(dir),
			files,
			origin,
			verified: false,
			unverifiedOfficial: null
		};
	}));
}
async function planImport(items) {
	const plan = {
		folders: [],
		sign: null,
		skipped: []
	};
	const candidates = [];
	let total = 0;
	const count = (blob, label) => {
		if (blob.size > MAX_FILE_BYTES) throw new ZipError(label + " is larger than 500 MB.");
		total += blob.size;
		if (total > MAX_IMPORT_BYTES) throw new ZipError("That is more than 2 GB of files; add fewer at a time.");
		return blob;
	};
	const loose = [];
	for (const item of items) {
		const lower = item.path.toLowerCase();
		if (lower.endsWith(".zip")) try {
			const entries = await listZip(item.blob);
			const byPath = new Map(entries.map((entry) => [entry.path, entry]));
			const read = async (path) => {
				const entry = byPath.get(path);
				if (entry.size > MAX_FILE_BYTES) throw new ZipError(basename(item.path) + ": " + path + " is larger than 500 MB.");
				return count(await readZipEntry(item.blob, entry, contentType(path)), path);
			};
			const sign = entries.find((entry) => basename(entry.path) === SIGN_FILE);
			if (sign) plan.sign = await read(sign.path);
			if (byPath.has("config.json")) {
				const hash = await sha256(item.blob);
				const official = OFFICIAL_ASSETS.find((asset) => asset.sha256 === hash) ?? null;
				const name = official?.folder ?? folderNameFromZip(item.path);
				const files = /* @__PURE__ */ new Map();
				for (const entry of entries) if (!entry.path.includes("/") && ASSET_FILE.test(entry.path)) files.set(entry.path, await read(entry.path));
				const claimed = official === null ? OFFICIAL_ASSETS.find((asset) => asset.folder === name) ?? null : null;
				candidates.push({
					name,
					files,
					origin: basename(item.path),
					verified: official !== null,
					unverifiedOfficial: claimed
				});
			} else {
				const found = await groupByConfig(entries.map((entry) => entry.path), read, basename(item.path));
				if (found.length === 0 && !sign) plan.skipped.push(basename(item.path) + " has no SolversScope assets in it (no config.json).");
				candidates.push(...found);
			}
		} catch (error) {
			plan.skipped.push(basename(item.path) + ": " + (error instanceof Error ? error.message : String(error)));
		}
		else if (basename(lower) === "biobuzz-sign.webp") plan.sign = count(item.blob, item.path);
		else loose.push(item);
	}
	const byPath = new Map(loose.map((item) => [item.path, item]));
	const grouped = await groupByConfig([...byPath.keys()], async (path) => count(byPath.get(path).blob, path), "a folder");
	candidates.push(...grouped);
	const inFolders = new Set(grouped.map((folder) => folder.name));
	for (const item of loose) {
		if (inFolders.has(basename(dirname(item.path)))) continue;
		if (item.path.toLowerCase().endsWith(".glb") && !item.path.includes("/")) {
			if (!await isGlb(item.blob)) {
				plan.skipped.push(basename(item.path) + " is not a binary glTF (.glb) model. SolversScope reads robot CAD as .glb files. Export your robot from Onshape, Fusion or SolidWorks as glTF/GLB (or convert a STEP file at products.aspose.app/3d/conversion or in Blender), then add it again.");
				continue;
			}
			const robot = robotFromGlb(item.path, item.blob);
			const files = new Map([["model.glb", count(item.blob, item.path)], ["config.json", new Blob([JSON.stringify(robot.config, null, 2)], { type: "application/json" })]]);
			candidates.push({
				name: robot.folder,
				files,
				origin: basename(item.path),
				verified: false,
				unverifiedOfficial: null
			});
		} else if (items.length === 1) plan.skipped.push(basename(item.path) + " is not an asset. Add an asset zip, a folder of assets or a robot's .glb file.");
	}
	const seen = /* @__PURE__ */ new Map();
	for (const candidate of candidates) {
		const result = await checkFolder(candidate.name, candidate.files);
		if ("error" in result) {
			plan.skipped.push(result.error);
			continue;
		}
		let size = 0;
		candidate.files.forEach((blob) => size += blob.size);
		seen.set(candidate.name, {
			name: candidate.name,
			files: candidate.files,
			config: result.config,
			size,
			verified: candidate.verified,
			unverifiedOfficial: candidate.unverifiedOfficial,
			origin: candidate.origin,
			replaces: await getFolder(candidate.name).catch(() => void 0) !== void 0
		});
	}
	plan.folders = [...seen.values()];
	return plan;
}
var StorageFullError = class extends Error {};
async function installPlan(plan, source) {
	try {
		await navigator.storage?.persist?.();
	} catch {}
	const installed = [];
	try {
		for (const folder of plan.folders) {
			await putFolder({
				name: folder.name,
				config: folder.config,
				files: [...folder.files.keys()].sort(),
				size: folder.size,
				installed: Date.now(),
				source: folder.verified ? "official" : source,
				verified: folder.verified,
				origin: folder.origin
			}, folder.files);
			installed.push(folder.name);
		}
		if (plan.sign) await putWwwFile(SIGN_PATH, plan.sign);
	} catch (error) {
		if (error?.name === "QuotaExceededError" || /quota|full/i.test(String(error))) throw new StorageFullError("This browser has no room left for SolversScope's assets" + (installed.length > 0 ? " (added: " + installed.join(", ") + ")" : "") + ". Free some disk space or remove assets you don't use.");
		throw error;
	}
	return installed;
}
//#endregion
//#region web/src/host/assetsPanel.ts
let backdrop = null;
let body = null;
let currentApi = null;
function el(tag, className = "", text) {
	const element = document.createElement(tag);
	if (className) element.className = className;
	if (text !== void 0) element.textContent = text;
	return element;
}
function button(label, onClick, primary = false) {
	const element = el("button", primary ? "default" : "", label);
	element.addEventListener("click", (event) => {
		event.stopPropagation();
		onClick();
	});
	return element;
}
function buttons(...items) {
	const row = el("div", "web-dialog-buttons web-assets-actions");
	row.append(...items);
	return row;
}
function formatSize$2(bytes) {
	return bytes >= 1024 * 1024 ? (bytes / 1024 / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
}
function kindOf(name) {
	if (name.startsWith("Field2d_")) return "2D field";
	if (name.startsWith("Field3d_")) return "3D field";
	if (name.startsWith("Robot_")) return "Robot";
	return "Joystick";
}
function statusRow(label, ok, extra) {
	const row = el("div", "web-assets-row");
	row.append(el("span", "web-assets-state " + (ok ? "good" : "missing"), ok ? "✔ Added" : "Not added"), el("span", "web-assets-label", label));
	if (extra) row.append(extra);
	return row;
}
async function render() {
	const api = currentApi;
	if (body === null || api === null) return;
	const folders = await api.listFolders().catch(() => []);
	const names = new Map(folders.map((folder) => [folder.name, folder]));
	const sign = await api.hasSign().catch(() => false);
	const sections = [];
	if (!api.hasServiceWorker()) sections.push(el("p", "web-assets-warning", "Assets added here are shown through SolversScope's offline support (a service worker), which isn't running for this page. Reload the page. Some browsers turn it off in private windows."));
	const official = el("section");
	official.id = "web-assets-official";
	official.append(el("h3", "", "Official 2026-27 FTC (BIOBUZZ) field"), el("p", "", "FIRST's field models aren't part of the web app. Download them once from AdvantageScopeAssets (the same files the desktop installer includes), then add them here. Each file is checked against its published SHA-256."));
	for (const asset of OFFICIAL_ASSETS) {
		const link = el("a", "web-assets-link", "Download (" + formatSize$2(asset.size) + ")");
		link.href = asset.url;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		const stored = names.get(asset.folder);
		official.append(statusRow(asset.label + (stored && !stored.verified ? " (not the official file)" : ""), stored !== void 0, link));
	}
	official.append(buttons(button("Add Downloaded Files…", () => api.addFiles(true), true)), el("p", "web-assets-hint", "Or drop the downloaded .zip files on this window."));
	sections.push(official);
	const sim = el("section");
	sim.id = "web-assets-sim";
	sim.append(el("h3", "", "BioBuzz sim models"), el("p", "", "Robot-sim logs use a field with tipping HIVEs. SolversScope makes it in this browser from the official 3D field as soon as that's added (nothing else to download)."));
	for (const folder of SIM_FOLDERS) sim.append(statusRow(folder, names.has(folder)));
	const signRow = statusRow("BIOBUZZ sign artwork (optional: a drawn sign is used without it)", sign);
	if (sign) signRow.append(button("Remove", () => api.removeSign()));
	const hasField = names.has(SIM_SOURCE_FIELD);
	const allMade = SIM_FOLDERS.every((folder) => names.has(folder));
	const make = button(allMade ? "Make Them Again" : "Make From the Official Field", () => api.makeSimModels(), hasField && !allMade);
	make.disabled = !hasField;
	sim.append(signRow, buttons(make, button("Import from a Folder…", () => api.addFolder()), button("Import a Zip…", () => api.addFiles(false))), el("p", "web-assets-hint", hasField ? "Import is only needed for sim models changed by hand (from a desktop install's userAssets folder or a teammate's zip)." : "Add the official 3D field above first."));
	sections.push(sim);
	const mine = el("section");
	mine.id = "web-assets-mine";
	mine.append(el("h3", "", "Assets in this browser"));
	if (folders.length === 0) mine.append(el("p", "web-assets-hint", "None yet. The built-in Evergreen fields and robots are always there."));
	else {
		const table = el("table", "web-assets-table");
		for (const folder of folders) {
			const row = el("tr");
			const added = new Date(folder.installed).toLocaleDateString();
			const from = folder.verified ? "official file ✔" : folder.origin;
			row.append(el("td", "web-assets-name", folder.name), el("td", "", kindOf(folder.name)), el("td", "", formatSize$2(folder.size)), el("td", "web-assets-dim", added + " · " + from));
			const cell = el("td");
			cell.append(button("Remove", () => api.remove(folder.name)));
			row.append(cell);
			table.append(row);
		}
		mine.append(table);
	}
	mine.append(buttons(button("Add Assets…", () => api.addFiles(false), true), button("Add a Folder…", () => api.addFolder()), button("Import Robot CAD…", () => {
		close();
		api.importRobotCad();
	})));
	sections.push(mine);
	const custom = el("section");
	custom.id = "web-assets-custom";
	const state = api.customFolder();
	custom.append(el("h3", "", "Custom assets folder"));
	if (!state.supported) custom.append(el("p", "web-assets-hint", "Reading a folder live needs Chrome or Edge. Add its assets with Add a Folder instead."));
	else if (state.name === null) custom.append(el("p", "", "Also use the assets in a folder on this computer, read live like the desktop app's custom assets folder (edit a config.json, then come back to this tab)."), buttons(button("Use a Folder…", () => api.useCustomFolder())));
	else custom.append(el("p", "", "Using \"" + state.name + "\"" + (state.allowed ? "." : " (waiting for your permission: click Allow in the notice).")), buttons(button("Reload", () => api.reload()), button("Stop Using It", () => api.stopCustomFolder())));
	sections.push(custom);
	const storage = el("p", "web-assets-dim web-assets-storage");
	sections.push(storage);
	(async () => {
		try {
			const estimate = await navigator.storage?.estimate?.();
			const persisted = await navigator.storage?.persisted?.();
			if (estimate?.usage !== void 0) storage.textContent = "SolversScope uses " + formatSize$2(estimate.usage) + " of this browser's storage" + (persisted ? " (kept until you remove it)." : " (the browser may clear it if the disk gets full).");
		} catch {}
	})();
	body.replaceChildren(...sections);
}
function refreshAssetsPanel() {
	if (backdrop !== null) render();
}
function close() {
	document.removeEventListener("keydown", onKey, true);
	backdrop?.remove();
	backdrop = null;
	body = null;
}
function onKey(event) {
	if (event.key === "Escape" && document.querySelector(".web-dialog-backdrop:not(.web-assets-backdrop)") === null) {
		event.preventDefault();
		close();
	}
}
function openAssetsPanel(api, focus) {
	currentApi = api;
	if (backdrop === null) {
		backdrop = el("div", "web-dialog-backdrop web-assets-backdrop");
		const box = el("div", "web-dialog web-assets");
		box.setAttribute("role", "dialog");
		box.setAttribute("aria-modal", "true");
		box.setAttribute("aria-label", "Manage Assets");
		const header = el("div", "web-assets-header");
		header.append(el("div", "web-dialog-message", "Manage Assets"), button("Close", () => close()));
		body = el("div", "web-assets-body");
		box.append(header, body);
		backdrop.append(box);
		backdrop.addEventListener("mousedown", (event) => {
			event.stopPropagation();
			if (event.target === backdrop) close();
		});
		backdrop.addEventListener("dragover", (event) => {
			event.preventDefault();
			box.classList.add("dropping");
		});
		backdrop.addEventListener("dragleave", () => box.classList.remove("dropping"));
		backdrop.addEventListener("drop", (event) => {
			event.preventDefault();
			box.classList.remove("dropping");
			const transfer = event.dataTransfer;
			if (!transfer) return;
			const entries = [];
			for (const item of Array.from(transfer.items)) {
				if (item.kind !== "file") continue;
				const getHandle = item.getAsFileSystemHandle;
				entries.push({
					file: item.getAsFile(),
					handle: getHandle ? getHandle.call(item).catch(() => null) : Promise.resolve(null)
				});
			}
			api.addDropped(entries);
		});
		document.addEventListener("keydown", onKey, true);
		document.body.append(backdrop);
	}
	render().then(() => {
		if (focus) document.getElementById("web-assets-" + focus)?.scrollIntoView({ block: "start" });
	});
}
//#endregion
//#region web/src/host/fieldSetup.ts
const AUTO_DOWNLOAD_EVERY_MS = 24 * 3600 * 1e3;
let banner = null;
let countdown = null;
let missingNow = [];
function formatSize$1(bytes) {
	return (bytes / 1024 / 1024).toFixed(1) + " MB";
}
function startDownloads(assets) {
	assets.forEach((asset, index) => {
		window.setTimeout(() => {
			const link = document.createElement("a");
			link.href = asset.url;
			link.rel = "noopener noreferrer";
			link.hidden = true;
			document.body.append(link);
			link.click();
			link.remove();
		}, index * 1500);
	});
	try {
		localStorage.setItem(FIELD_DOWNLOAD_STORAGE_KEY, String(Date.now()));
	} catch {}
}
function estimateSeconds(bytes) {
	const mbps = Number(navigator.connection?.downlink) || 0;
	const seconds = mbps > 0 ? bytes * 8 / (mbps * 1e6) + 4 : 12;
	return Math.max(6, Math.min(90, Math.ceil(seconds)));
}
function stopCountdown() {
	if (countdown !== null) window.clearInterval(countdown);
	countdown = null;
}
function dropZone(api) {
	const zone = document.createElement("div");
	zone.className = "web-field-drop";
	const label = document.createElement("div");
	label.textContent = "Drop the downloaded zips here";
	const links = document.createElement("div");
	links.className = "web-field-links";
	links.append("Download didn't start? ");
	missingNow.forEach((asset, index) => {
		if (index > 0) links.append(" · ");
		const link = document.createElement("a");
		link.href = asset.url;
		link.rel = "noopener noreferrer";
		link.textContent = asset.label;
		links.append(link);
	});
	links.append(" · ");
	const manage = document.createElement("a");
	manage.href = "#";
	manage.className = "web-field-manage";
	manage.textContent = "Manage Assets";
	manage.addEventListener("click", (event) => {
		event.preventDefault();
		api.openManageAssets();
	});
	links.append(manage);
	zone.append(label, links);
	zone.addEventListener("dragover", (event) => {
		event.preventDefault();
		event.stopPropagation();
		zone.classList.add("dropping");
	});
	zone.addEventListener("dragleave", () => zone.classList.remove("dropping"));
	zone.addEventListener("drop", (event) => {
		event.preventDefault();
		event.stopPropagation();
		zone.classList.remove("dropping");
		const files = Array.from(event.dataTransfer?.files ?? []);
		if (files.length > 0) api.addDropped(files);
	});
	return zone;
}
function startFieldSetup(missing, api) {
	if (banner !== null || missing.length === 0) return;
	missingNow = missing;
	const total = missing.reduce((sum, asset) => sum + asset.size, 0);
	const what = missing.length === 1 ? "1 zip" : missing.length + " zips";
	const last = Number(localStorage.getItem("SolversScopeWeb/field-download-started") ?? "0");
	const autoDownload = Date.now() - last > AUTO_DOWNLOAD_EVERY_MS && !navigator.webdriver;
	if (autoDownload) startDownloads(missing);
	banner = showBanner({
		kind: "field-notice",
		title: "Getting the official 2026-27 FTC (BIOBUZZ) field",
		extra: dropZone(api),
		buttons: [
			{
				label: "Add the Zips…",
				default: true,
				onClick: () => void api.pickZips()
			},
			{
				label: "Download Again",
				onClick: () => {
					startDownloads(missing);
					runCountdown();
				}
			},
			{
				label: "Not Now",
				onClick: () => {
					closeFieldSetup();
					api.notNow();
				}
			}
		]
	});
	const runCountdown = () => {
		stopCountdown();
		let left = estimateSeconds(total);
		const tick = () => {
			if (left > 0) {
				banner?.update({
					text: "Downloading " + what + " (" + formatSize$1(total) + ") from FIRST's official source to your Downloads folder. Ready in about " + left + " s…",
					progress: 1 - left / estimateSeconds(total)
				});
				left--;
			} else {
				stopCountdown();
				banner?.update({
					text: "The " + what + " should be in your Downloads folder now. Add " + (missing.length === 1 ? "it" : "them") + " with the button or drop " + (missing.length === 1 ? "it" : "them") + " below.",
					progress: null
				});
			}
		};
		tick();
		countdown = window.setInterval(tick, 1e3);
	};
	if (autoDownload) runCountdown();
	else banner.update({ text: "FIRST's field models aren't part of the web app. Add the " + what + " (" + formatSize$1(total) + ") you downloaded, or download " + (missing.length === 1 ? "it" : "them") + " again." });
}
function updateFieldSetup(missing) {
	if (banner === null) return;
	if (missing.length === 0) {
		closeFieldSetup();
		return;
	}
	if (missing.length < missingNow.length) {
		stopCountdown();
		missingNow = missing;
		banner.update({
			text: "Added. Still missing: " + missing.map((asset) => asset.label).join(", ") + ".",
			progress: null
		});
	}
}
function closeFieldSetup() {
	stopCountdown();
	banner?.close();
	banner = null;
}
//#endregion
//#region web/src/host/fieldSwitch.ts
const EVERGREEN = "FTC:Evergreen";
const WAIT_MS = 1e4;
function hubDocument() {
	const frame = document.querySelector("iframe.hub-frame");
	try {
		return frame?.contentDocument ?? null;
	} catch {
		return null;
	}
}
function switchEvergreenTabs(fieldIds) {
	const started = Date.now();
	let moved = 0;
	return new Promise((resolve) => {
		const attempt = () => {
			const doc = hubDocument();
			const selects = doc ? Array.from(doc.querySelectorAll("select.field-select")) : [];
			const onEvergreen = selects.filter((select) => select.value === EVERGREEN);
			const EventType = doc?.defaultView?.Event ?? Event;
			let waiting = selects.length === 0;
			for (const select of onEvergreen) {
				const target = fieldIds.find((id) => Array.from(select.options).some((option) => option.value === id));
				if (target === void 0) {
					waiting = true;
					continue;
				}
				select.value = target;
				select.dispatchEvent(new EventType("change", { bubbles: true }));
				moved++;
			}
			if (waiting && Date.now() - started < WAIT_MS) window.setTimeout(attempt, 250);
			else resolve(moved);
		};
		attempt();
	});
}
//#endregion
//#region web/src/host/simModels.ts
const SIM_FIELD = "Field3d_BioBuzzSim";
const HIVE_RED = "Robot_BioBuzzHiveRed";
const HIVE_BLUE = "Robot_BioBuzzHiveBlue";
const SIM_DROPPED = /^am-585[123]\b/;
const HIVE_MATRIX = {
	red: [
		0,
		1,
		0,
		0,
		.49999999999999994,
		0,
		.8660254037844387,
		0,
		.8660254037844387,
		0,
		-.49999999999999994,
		0,
		-.5581649999999999,
		.32384999999999997,
		-.9667701390066825,
		1
	],
	blue: [
		0,
		1,
		0,
		0,
		-.49999999999999994,
		0,
		.8660254037844387,
		0,
		.8660254037844387,
		0,
		.49999999999999994,
		0,
		.5581649999999999,
		-.32384999999999997,
		-.9667701390066825,
		1
	]
};
const HIVE_NODE = {
	red: "am-5853-Red Hive <1>",
	blue: "am-5853-Blue Hive <1>"
};
var SimModelError = class extends Error {};
const MAGIC = 1179937895;
const JSON_CHUNK = 1313821514;
const BIN_CHUNK = 5130562;
function readGlb(bytes) {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	if (bytes.byteLength < 28 || view.getUint32(0, true) !== MAGIC || view.getUint32(4, true) !== 2) throw new SimModelError("The 3D field's model.glb isn't a glTF 2.0 binary file.");
	const jsonLength = view.getUint32(12, true);
	if (view.getUint32(16, true) !== JSON_CHUNK || 20 + jsonLength > bytes.byteLength) throw new SimModelError("The 3D field's model.glb is damaged.");
	const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + jsonLength)));
	const binStart = 20 + jsonLength;
	if (binStart + 8 > bytes.byteLength || view.getUint32(binStart + 4, true) !== BIN_CHUNK) throw new SimModelError("The 3D field's model.glb has no binary data.");
	const binLength = view.getUint32(binStart, true);
	if (binStart + 8 + binLength > bytes.byteLength) throw new SimModelError("The 3D field's model.glb is cut short.");
	return {
		json,
		bin: bytes.subarray(binStart + 8, binStart + 8 + binLength),
		binChunk: bytes.subarray(binStart, binStart + 8 + binLength)
	};
}
function pad4(length) {
	return length + 3 & -4;
}
function writeGlb(json, binChunk) {
	const text = new TextEncoder().encode(JSON.stringify(json));
	const jsonLength = pad4(text.byteLength);
	const total = 20 + jsonLength + binChunk.byteLength;
	const out = new Uint8Array(total);
	const view = new DataView(out.buffer);
	view.setUint32(0, MAGIC, true);
	view.setUint32(4, 2, true);
	view.setUint32(8, total, true);
	view.setUint32(12, jsonLength, true);
	view.setUint32(16, JSON_CHUNK, true);
	out.set(text, 20);
	out.fill(32, 20 + text.byteLength, 20 + jsonLength);
	out.set(binChunk, 20 + jsonLength);
	return out;
}
function frameBin(data) {
	const length = pad4(data.byteLength);
	const chunk = new Uint8Array(8 + length);
	const view = new DataView(chunk.buffer);
	view.setUint32(0, length, true);
	view.setUint32(4, BIN_CHUNK, true);
	chunk.set(data, 8);
	return chunk;
}
function fieldRoot(json) {
	const roots = (json.scenes?.[json.scene ?? 0])?.nodes ?? [];
	if (roots.length !== 1 || !Array.isArray(json.nodes?.[roots[0]]?.children)) throw new SimModelError("This 3D field isn't laid out like the 2026-27 BIOBUZZ field SolversScope knows.");
	const root = roots[0];
	const node = json.nodes[root];
	if (node.matrix !== void 0 || node.translation !== void 0 || node.rotation !== void 0 || node.scale !== void 0) throw new SimModelError("This 3D field's root is moved, which SolversScope doesn't expect.");
	return root;
}
function findHive(json, root, color) {
	const matches = json.nodes[root].children.filter((index) => json.nodes[index]?.name === HIVE_NODE[color]);
	if (matches.length !== 1) throw new SimModelError("The " + color + " HIVE isn't in this 3D field.");
	const node = json.nodes[matches[0]];
	if (node.matrix !== void 0 || node.translation !== void 0 || node.rotation !== void 0 || node.scale !== void 0) throw new SimModelError("The " + color + " HIVE in this 3D field is moved, which SolversScope doesn't expect.");
	return matches[0];
}
function makeSimFieldConfig(officialConfig) {
	const config = structuredClone(officialConfig);
	config.name = "BioBuzz Sim Field";
	delete config.locales;
	for (const piece of config.gamePieces ?? []) piece.stagedObjects = [];
	return config;
}
function makeSimFieldModel(officialModel) {
	const glb = readGlb(officialModel);
	const json = glb.json;
	const root = fieldRoot(json);
	findHive(json, root, "red");
	findHive(json, root, "blue");
	json.nodes[root].children = json.nodes[root].children.filter((index) => !SIM_DROPPED.test(json.nodes[index]?.name ?? ""));
	return writeGlb(json, glb.binChunk);
}
const COMPONENTS = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT2: 4,
	MAT3: 9,
	MAT4: 16
};
const COMPONENT_BYTES = {
	5120: 1,
	5121: 1,
	5122: 2,
	5123: 2,
	5125: 4,
	5126: 4
};
function makeHiveModel(officialModel, color) {
	const glb = readGlb(officialModel);
	const src = glb.json;
	const hive = findHive(src, fieldRoot(src), color);
	const nodes = [{
		name: "hive",
		matrix: HIVE_MATRIX[color],
		children: [1]
	}];
	const meshes = [];
	const materials = [];
	const accessors = [];
	const bufferViews = [];
	const meshMap = /* @__PURE__ */ new Map();
	const materialMap = /* @__PURE__ */ new Map();
	const accessorMap = /* @__PURE__ */ new Map();
	const parts = [];
	let offset = 0;
	const copyAccessor = (index) => {
		const known = accessorMap.get(index);
		if (known !== void 0) return known;
		const accessor = src.accessors[index];
		if (accessor === void 0 || accessor.sparse !== void 0 || accessor.bufferView === void 0) throw new SimModelError("The HIVE in this 3D field uses data SolversScope can't copy.");
		const view = src.bufferViews[accessor.bufferView];
		if ((view.buffer ?? 0) !== 0) throw new SimModelError("The HIVE in this 3D field uses an external buffer.");
		const element = COMPONENTS[accessor.type] * COMPONENT_BYTES[accessor.componentType];
		if (!(element > 0)) throw new SimModelError("The HIVE in this 3D field has an unknown data type.");
		const stride = view.byteStride ?? element;
		const start = (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
		const data = new Uint8Array(element * accessor.count);
		for (let k = 0; k < accessor.count; k++) {
			const from = start + k * stride;
			if (from + element > glb.bin.byteLength) throw new SimModelError("The 3D field's model.glb is damaged.");
			data.set(glb.bin.subarray(from, from + element), k * element);
		}
		const aligned = pad4(offset);
		if (aligned > offset) parts.push(new Uint8Array(aligned - offset));
		parts.push(data);
		bufferViews.push({
			buffer: 0,
			byteOffset: aligned,
			byteLength: data.byteLength
		});
		offset = aligned + data.byteLength;
		const copy = {
			...accessor,
			bufferView: bufferViews.length - 1
		};
		delete copy.byteOffset;
		accessors.push(copy);
		accessorMap.set(index, accessors.length - 1);
		return accessors.length - 1;
	};
	const copyMaterial = (index) => {
		const known = materialMap.get(index);
		if (known !== void 0) return known;
		const material = src.materials[index];
		if (/"index"\s*:/.test(JSON.stringify(material))) throw new SimModelError("The HIVE in this 3D field uses textures, which SolversScope can't copy.");
		materials.push(structuredClone(material));
		materialMap.set(index, materials.length - 1);
		return materials.length - 1;
	};
	const copyMesh = (index) => {
		const known = meshMap.get(index);
		if (known !== void 0) return known;
		const primitives = src.meshes[index].primitives.map((primitive) => {
			if (primitive.targets !== void 0 || primitive.extensions !== void 0) throw new SimModelError("The HIVE in this 3D field uses mesh features SolversScope can't copy.");
			const out = { attributes: {} };
			for (const [key, accessor] of Object.entries(primitive.attributes)) out.attributes[key] = copyAccessor(accessor);
			if (primitive.indices !== void 0) out.indices = copyAccessor(primitive.indices);
			if (primitive.material !== void 0) out.material = copyMaterial(primitive.material);
			if (primitive.mode !== void 0) out.mode = primitive.mode;
			return out;
		});
		meshes.push({ primitives });
		meshMap.set(index, meshes.length - 1);
		return meshes.length - 1;
	};
	const copyNode = (index) => {
		const node = src.nodes[index];
		if (node.skin !== void 0 || node.camera !== void 0) throw new SimModelError("The HIVE in this 3D field has parts SolversScope can't copy.");
		const out = {};
		for (const key of [
			"name",
			"matrix",
			"translation",
			"rotation",
			"scale"
		]) if (node[key] !== void 0) out[key] = node[key];
		nodes.push(out);
		if (node.mesh !== void 0) out.mesh = copyMesh(node.mesh);
		const children = node.children ?? [];
		if (children.length > 0) {
			out.children = [];
			for (const child of children) {
				out.children.push(nodes.length);
				copyNode(child);
			}
		}
	};
	copyNode(hive);
	const data = new Uint8Array(offset);
	let at = 0;
	for (const part of parts) {
		data.set(part, at);
		at += part.byteLength;
	}
	return writeGlb({
		asset: { version: "2.0" },
		scene: 0,
		scenes: [{ nodes: [0] }],
		nodes,
		meshes,
		materials,
		accessors,
		bufferViews,
		buffers: [{ byteLength: data.byteLength }]
	}, frameBin(data));
}
function makeHiveConfig(color) {
	return {
		name: color === "red" ? "BioBuzz HIVE Red" : "BioBuzz HIVE Blue",
		isFTC: true,
		disableSimplification: true,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		cameras: [],
		components: []
	};
}
function makeSimModels(officialConfig, officialFiles) {
	const model = officialFiles.get("model.glb");
	if (model === void 0) throw new SimModelError("The 3D field has no model.glb.");
	const fieldFiles = /* @__PURE__ */ new Map();
	fieldFiles.set("model.glb", makeSimFieldModel(model));
	for (const [file, bytes] of officialFiles) if (/^model_\d+\.glb$/.test(file)) fieldFiles.set(file, bytes);
	const folders = [{
		name: SIM_FIELD,
		config: makeSimFieldConfig(officialConfig),
		files: fieldFiles
	}];
	for (const [name, color] of [[HIVE_RED, "red"], [HIVE_BLUE, "blue"]]) folders.push({
		name,
		config: makeHiveConfig(color),
		files: new Map([["model.glb", makeHiveModel(model, color)]])
	});
	for (const folder of folders) folder.files.set("config.json", new TextEncoder().encode(JSON.stringify(folder.config, null, 2)));
	return folders;
}
//#endregion
//#region web/src/host/userAssets.ts
function hasServiceWorker$1() {
	return navigator.serviceWorker?.controller !== null && navigator.serviceWorker?.controller !== void 0;
}
let waitingForWorker = false;
let waitingNotice = null;
navigator.serviceWorker?.addEventListener("controllerchange", () => {
	waitingNotice?.close();
	waitingNotice = null;
	if (!waitingForWorker) return;
	waitingForWorker = false;
	reloadAssets();
});
async function storedSources() {
	const folders = await listFolders();
	if (folders.length > 0 && !hasServiceWorker$1()) {
		if (!waitingForWorker) navigator.serviceWorker?.ready.then((registration) => registration.active?.postMessage({ type: "claim" }));
		waitingForWorker = true;
		waitingNotice ??= showBanner({
			kind: "assets-waiting",
			title: "Getting SolversScope ready",
			text: "Saving the app in this browser for offline use. Your added fields and models appear as soon as that's done.",
			progress: null
		});
		return [];
	}
	return folders.map((folder) => {
		const index = { [folder.name + "/config.json"]: folder.config };
		for (const file of folder.files) if (file !== "config.json") index[folder.name + "/" + file] = null;
		return {
			prefix: APP_BASE + "user-assets/" + folder.installed + "/",
			index
		};
	});
}
async function* directoryEntries$1(directory) {
	for await (const entry of directory.entries()) yield entry;
}
let customHandle = null;
let customAllowed = false;
const CUSTOM_HANDLE_KEY = "custom-assets-folder";
async function customSources() {
	if (customHandle === null || !customAllowed) return [];
	if (!hasServiceWorker$1()) {
		waitingForWorker = true;
		return [];
	}
	const sources = [];
	for await (const [name, entry] of directoryEntries$1(customHandle)) {
		if (entry.kind !== "directory" || !FOLDER_PATTERN.test(name)) continue;
		const index = {};
		let version = 0;
		let config = void 0;
		for await (const [fileName, fileEntry] of directoryEntries$1(entry)) {
			if (fileEntry.kind !== "file" || !ASSET_FILE.test(fileName)) continue;
			const file = await fileEntry.getFile();
			version = Math.max(version, file.lastModified);
			if (fileName === "config.json") try {
				config = JSON.parse(await file.text());
			} catch {
				config = void 0;
			}
			else index[name + "/" + fileName] = null;
		}
		if (config === void 0) continue;
		index[name + "/config.json"] = config;
		sources.push({
			prefix: APP_BASE + "user-folder/" + version + "/",
			index
		});
	}
	return sources;
}
setExtraAssetSources(async () => {
	return [...await customSources().catch((error) => {
		console.error("Could not read the custom assets folder", error);
		return [];
	}), ...await storedSources()];
});
async function reloadAssets() {
	startAssetLoad();
	sendAssets(await latestAssets());
	refreshAssetsPanel();
	updateFieldSetup(await missingOfficial().catch(() => []));
	switchFieldTabsOnce();
}
async function switchFieldTabsOnce() {
	if (!hasServiceWorker$1()) return;
	const installed = (await Promise.all(OFFICIAL_ASSETS.map((asset) => getFolder(asset.folder).catch(() => void 0)))).filter((folder) => folder !== void 0);
	if (installed.length === 0) return;
	const key = installed.map((folder) => folder.name + "@" + folder.installed).join(",");
	if (localStorage.getItem("SolversScopeWeb/field-tabs-switched") === key) return;
	localStorage.setItem(FIELD_SWITCHED_STORAGE_KEY, key);
	const moved = await switchEvergreenTabs(installed.map((folder) => {
		const config = folder.config;
		return (config.isFTC ? "FTC" : "FRC") + ":" + config.name;
	}));
	if (moved > 0) console.log("Moved " + moved + " field tab(s) from Evergreen to the official field");
}
async function readCustomFile(folder, file) {
	if (customHandle === null || !customAllowed) return null;
	if (!FOLDER_PATTERN.test(folder) || !ASSET_FILE.test(file)) return null;
	try {
		return await (await (await customHandle.getDirectoryHandle(folder)).getFileHandle(file)).getFile();
	} catch {
		return null;
	}
}
navigator.serviceWorker?.addEventListener("message", (event) => {
	const data = event.data;
	if (data?.type !== "read-user-folder") return;
	const port = event.ports[0];
	readCustomFile(String(data.folder), String(data.file)).then((blob) => port?.postMessage({ blob }), () => port?.postMessage({ blob: null }));
});
navigator.serviceWorker?.startMessages?.();
let permissionBanner$1 = null;
async function restoreCustomFolder() {
	const handle = await idbGet("handles", CUSTOM_HANDLE_KEY).catch(() => void 0);
	if (!handle) return;
	customHandle = handle;
	customAllowed = await handle.queryPermission?.({ mode: "read" }).catch(() => "denied") === "granted";
	if (customAllowed) return;
	permissionBanner$1 = showBanner({
		title: "Allow your assets folder",
		text: "SolversScope uses the assets in the folder \"" + handle.name + "\". Your browser asks again after it restarts.",
		buttons: [{
			label: "Allow",
			default: true,
			onClick: async () => {
				customAllowed = await handle.requestPermission?.({ mode: "read" }).catch(() => "denied") === "granted";
				if (customAllowed) {
					permissionBanner$1?.close();
					permissionBanner$1 = null;
					await reloadAssets();
				}
			}
		}, {
			label: "Stop Using It",
			onClick: () => void stopCustomFolder(false)
		}]
	});
}
async function useCustomFolder() {
	if (!supportsDirectoryPicker) {
		await showError("Custom assets folder", "This browser can't keep a folder open between visits. Use Chrome or Edge, or add the folder's assets to this browser with Manage Assets › Add Assets.");
		return;
	}
	const handle = await pickDirectory("solversscope-assets");
	if (handle === null) return;
	await idbSet("handles", CUSTOM_HANDLE_KEY, handle);
	customHandle = handle;
	customAllowed = true;
	permissionBanner$1?.close();
	permissionBanner$1 = null;
	await reloadAssets();
	showBanner({
		title: "Custom assets folder",
		text: "Using the assets in \"" + handle.name + "\". Changes there show up when you come back to this tab.",
		timeout: 6e3
	});
}
async function stopCustomFolder(ask = true) {
	if (customHandle === null) return;
	if (ask && !await confirmBox({
		title: "Custom assets folder",
		message: "Stop using the assets in \"" + customHandle.name + "\"?",
		detail: "The folder and its files stay as they are.",
		okLabel: "Stop Using It"
	})) return;
	await idbDelete("handles", CUSTOM_HANDLE_KEY).catch(() => {});
	customHandle = null;
	customAllowed = false;
	permissionBanner$1?.close();
	permissionBanner$1 = null;
	await reloadAssets();
}
window.addEventListener("focus", () => {
	if (customHandle !== null && customAllowed) reloadAssets();
});
async function walkDirectory(handle) {
	const items = [];
	const visit = async (directory, prefix, depth) => {
		for await (const [name, entry] of directoryEntries$1(directory)) {
			if (items.length >= 5e3) return;
			if (entry.kind === "file") {
				if (/\.(json|png|glb|webp|zip)$/i.test(name)) items.push({
					path: prefix + name,
					blob: await entry.getFile()
				});
			} else if (depth < 3 && !name.startsWith(".") && name !== "node_modules") await visit(entry, prefix + name + "/", depth + 1);
		}
	};
	await visit(handle, handle.name + "/", 0);
	return items;
}
async function pickFolderItems() {
	if (supportsDirectoryPicker) {
		const handle = await pickDirectory("solversscope-import");
		return handle === null ? null : walkDirectory(handle);
	}
	const files = await pickWithInput("", true, true);
	if (files.length === 0) return null;
	return files.map((file) => ({
		path: file.webkitRelativePath || file.name,
		blob: file
	}));
}
async function pickFileItems(official) {
	const files = await pickFiles({
		extensions: [
			"zip",
			"glb",
			"webp"
		],
		description: official ? "Field downloads (.zip)" : "Asset zips, robot CAD (.glb)",
		multiple: true,
		id: official ? void 0 : "solversscope-import",
		startIn: official ? "downloads" : void 0
	});
	return files.length === 0 ? null : files.map((file) => ({
		path: file.name,
		blob: file
	}));
}
function formatSize(bytes) {
	return bytes >= 1024 * 1024 ? (bytes / 1024 / 1024).toFixed(1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
}
async function runImport(items, source = "import") {
	if (items.length === 0) return [];
	const progress = showBanner({
		title: "Adding assets",
		text: "Reading " + (items.length === 1 ? getFileName(items[0].path) : items.length + " files") + "…",
		progress: null
	});
	let plan;
	try {
		plan = await planImport(items);
	} catch (error) {
		progress.close();
		await showError("Could not add the assets", error instanceof Error ? error.message : String(error));
		return [];
	}
	progress.close();
	for (const folder of [...plan.folders]) {
		if (folder.unverifiedOfficial === null) continue;
		if (!await confirmBox({
			type: "warning",
			title: "Not the official file",
			message: folder.origin + " isn't the official " + folder.unverifiedOfficial.label + " download SolversScope expects.",
			detail: "Its contents don't match the file published in AdvantageScopeAssets (SHA-256). It may be damaged, changed, or a newer version. Download it again from the official link in Manage Assets, or add it anyway if you trust where it came from.",
			okLabel: "Add Anyway"
		})) {
			plan.folders = plan.folders.filter((other) => other !== folder);
			plan.skipped.push(folder.origin + " was left out (not the official file).");
		}
	}
	if (plan.folders.length === 0 && plan.sign === null) {
		if (plan.skipped.length > 0) await showError("Nothing was added", plan.skipped.join("\n"));
		return [];
	}
	let added;
	try {
		added = await installPlan(plan, source);
	} catch (error) {
		await showError("Could not add the assets", error instanceof StorageFullError || error instanceof Error ? error.message : String(error));
		await reloadAssets();
		return [];
	}
	await reloadAssets();
	const lines = plan.folders.map((folder) => (folder.replaces ? "Replaced " : "Added ") + folder.name + " (" + formatSize(folder.size) + (folder.verified ? ", official file ✔" : "") + ")");
	if (plan.sign) lines.push("Added the BIOBUZZ sign artwork");
	if (plan.skipped.length > 0) await showMessageBox({
		type: "warning",
		title: "Assets",
		message: "Some files were left out",
		detail: [
			...lines,
			"",
			...plan.skipped
		].join("\n")
	});
	else showBanner({
		title: "Assets added",
		text: lines.join("\n"),
		timeout: 7e3
	});
	if (added.includes("Field3d_20262027FTCFieldV1")) await makeSimModelsFromField(false);
	return added;
}
let making = null;
function makeSimModelsFromField(force) {
	if (making === null) making = makeSimModelsNow(force).finally(() => {
		making = null;
	});
	return making;
}
async function makeSimModelsNow(force) {
	const field = await getFolder(SIM_SOURCE_FIELD).catch(() => void 0);
	if (field === void 0) return;
	if (!force && localStorage.getItem("SolversScopeWeb/sim-models-made-from") === String(field.installed)) return;
	const existing = await Promise.all(SIM_FOLDERS.map((name) => getFolder(name).catch(() => void 0)));
	const targets = SIM_FOLDERS.filter((_, k) => force || existing[k] === void 0 || existing[k].source === "made");
	const markDone = () => localStorage.setItem(SIM_MODELS_MADE_STORAGE_KEY, String(field.installed));
	if (targets.length === 0) {
		markDone();
		return;
	}
	const progress = showBanner({
		title: "BioBuzz sim models",
		text: "Making the tipping-HIVE sim field from the official 3D field…",
		progress: null
	});
	let made;
	try {
		const files = /* @__PURE__ */ new Map();
		for (const file of field.files) {
			if (!/\.glb$/i.test(file)) continue;
			const blob = await getFile(SIM_SOURCE_FIELD, file);
			if (blob === void 0) throw new SimModelError("The official 3D field's " + file + " is missing from this browser. Add the field again.");
			files.set(file, new Uint8Array(await blob.arrayBuffer()));
		}
		made = makeSimModels(field.config, files).filter((folder) => targets.includes(folder.name));
	} catch (error) {
		progress.close();
		markDone();
		const message = error instanceof Error ? error.message : String(error);
		if (force || error instanceof SimModelError) await showError("Could not make the sim models", message + "\n\nSim logs still open, on the normal field.");
		else console.error("Could not make the sim models", error);
		return;
	}
	try {
		await navigator.storage?.persist?.();
	} catch {}
	try {
		for (const folder of made) {
			const blobs = /* @__PURE__ */ new Map();
			let size = 0;
			for (const [file, bytes] of folder.files) {
				blobs.set(file, new Blob([bytes], { type: contentType(file) }));
				size += bytes.byteLength;
			}
			await putFolder({
				name: folder.name,
				config: folder.config,
				files: [...blobs.keys()].sort(),
				size,
				installed: Date.now(),
				source: "made",
				verified: false,
				origin: "made from the official field"
			}, blobs);
		}
	} catch (error) {
		progress.close();
		await showError("Could not make the sim models", error?.name === "QuotaExceededError" || /quota|full/i.test(String(error)) ? "This browser has no room left for SolversScope's assets. Free some disk space or remove assets you don't use." : String(error));
		await reloadAssets();
		return;
	}
	markDone();
	progress.close();
	await reloadAssets();
	showBanner({
		title: "BioBuzz sim models ready",
		text: "Made the tipping-HIVE sim field and HIVE models (" + made.map((folder) => folder.name).join(", ") + ") from the official 3D field. Robot-sim logs now use them.",
		timeout: 8e3
	});
}
hooks.takeAssetFiles = async (paths) => {
	const zips = paths.filter((path) => /\.zip$/i.test(path));
	if (zips.length === 0) return paths;
	const items = [];
	for (const path of zips) {
		const file = await getFile$1(path);
		if (file) items.push({
			path: file.name,
			blob: file
		});
	}
	runImport(items);
	return paths.filter((path) => !/\.zip$/i.test(path));
};
async function installRobotCad(items) {
	let plan;
	try {
		plan = await planImport(items);
	} catch (error) {
		await showError("Could not add the robot CAD", error instanceof Error ? error.message : String(error));
		return null;
	}
	const robot = plan.folders.find((folder) => folder.name.startsWith("Robot_"));
	if (!robot) {
		await showError("Could not add the robot CAD", plan.skipped.length > 0 ? plan.skipped.join("\n") : GLB_HELP);
		return null;
	}
	try {
		await installPlan({
			folders: [robot],
			sign: null,
			skipped: []
		}, "robot-cad");
	} catch (error) {
		await showError("Could not add the robot CAD", error instanceof Error ? error.message : String(error));
		return null;
	}
	await reloadAssets();
	const config = robot.config;
	return typeof config.name === "string" ? config.name : robot.name;
}
async function pickRobotCad() {
	const files = await pickFiles({
		extensions: ["glb", "zip"],
		description: "Robot model (glTF binary)",
		multiple: false,
		id: "solversscope-robot-cad"
	});
	return files.length === 0 ? null : [{
		path: files[0].name,
		blob: files[0]
	}];
}
addHubHandler("import-robot-cad", async (data) => {
	let items;
	if (typeof data?.file === "string") {
		const file = await getFile$1(data.file);
		if (file === null) {
			await showError("Could not add the robot CAD", "The file is no longer available. Add it again.");
			return;
		}
		items = [{
			path: file.name,
			blob: file
		}];
	} else items = await pickRobotCad();
	if (items === null) return;
	const name = await installRobotCad(items);
	if (name !== null) sendToHub("robot-cad-installed", name);
});
addHubHandler("prompt-robot-cad", async () => {
	if (getPrefs().skipRobotCadPrompt) return;
	const answer = await showMessageBox({
		type: "question",
		title: "Robot CAD",
		message: "No robot CAD found",
		detail: "This log's robot is drawn with a generic model. Choose your robot's CAD (a .glb file) to see your own robot on the field. It is saved in this browser, so you only do this once.",
		buttons: ["Choose CAD…", "Use Default Robot"],
		defaultId: 0,
		cancelId: 1,
		checkboxLabel: "Don't ask again"
	});
	if (answer.checkboxChecked) {
		const latest = getPrefs();
		latest.skipRobotCadPrompt = true;
		sendAllPreferences(latest);
	}
	if (answer.response !== 0) return;
	const items = await pickRobotCad();
	if (items === null) return;
	const name = await installRobotCad(items);
	if (name !== null) sendToHub("robot-cad-installed", name);
});
const panelApi = {
	listFolders,
	hasSign: async () => await getWwwFile(SIGN_PATH).catch(() => void 0) !== void 0,
	async addFiles(official) {
		const items = await pickFileItems(official);
		if (items) await runImport(items);
	},
	async addFolder() {
		const items = await pickFolderItems();
		if (items) await runImport(items);
	},
	async addDropped(entries) {
		const items = [];
		for (const entry of entries) {
			const handle = await entry.handle;
			if (handle?.kind === "directory") items.push(...await walkDirectory(handle));
			else if (entry.file !== null) items.push({
				path: entry.file.name,
				blob: entry.file
			});
		}
		await runImport(items);
	},
	async remove(name) {
		if (!await confirmBox({
			title: "Remove asset",
			message: "Remove " + name + " from this browser?",
			detail: "You can add it again later.",
			okLabel: "Remove"
		})) return;
		await deleteFolder(name);
		await reloadAssets();
	},
	async removeSign() {
		await deleteWwwFile(SIGN_PATH);
		refreshAssetsPanel();
	},
	makeSimModels: () => makeSimModelsFromField(true),
	importRobotCad: () => sendToHub("open-robot-cad-import"),
	customFolder: () => ({
		supported: supportsDirectoryPicker,
		name: customHandle?.name ?? null,
		allowed: customAllowed
	}),
	useCustomFolder,
	stopCustomFolder: () => stopCustomFolder(true),
	reload: reloadAssets,
	hasServiceWorker: hasServiceWorker$1
};
extendActions({
	manageAssets: () => openAssetsPanel(panelApi),
	getOfficialField: () => openAssetsPanel(panelApi, "official"),
	importSimModels: () => openAssetsPanel(panelApi, "sim"),
	customAssetsFolder: {
		get supported() {
			return supportsDirectoryPicker;
		},
		get active() {
			return customHandle !== null;
		},
		toggle: () => void (customHandle === null ? useCustomFolder() : stopCustomFolder(true))
	}
});
async function missingOfficial() {
	const installed = new Set((await listFolders()).map((folder) => folder.name));
	return OFFICIAL_ASSETS.filter((asset) => !installed.has(asset.folder));
}
async function showFieldNotice() {
	const hiddenUntil = Number(localStorage.getItem("SolversScopeWeb/field-notice-hidden-until") ?? "0");
	if (Date.now() < hiddenUntil) return;
	startFieldSetup(await missingOfficial(), {
		async pickZips() {
			const items = await pickFileItems(true);
			if (items) await runImport(items);
		},
		async addDropped(files) {
			await runImport(files.map((file) => ({
				path: file.name,
				blob: file
			})));
		},
		openManageAssets: () => openAssetsPanel(panelApi, "official"),
		notNow: () => localStorage.setItem(FIELD_NOTICE_STORAGE_KEY, String(Date.now() + 336 * 3600 * 1e3))
	});
}
onHostReady(() => {
	(async () => {
		await restoreCustomFolder().catch(() => {});
		const folders = await listFolders().catch(() => []);
		if (customHandle !== null && customAllowed) await reloadAssets();
		if (!hasServiceWorker$1() && navigator.serviceWorker && (folders.length > 0 || customHandle !== null)) (await navigator.serviceWorker.ready).active?.postMessage({ type: "claim" });
		if (waitingForWorker && hasServiceWorker$1()) {
			waitingForWorker = false;
			await reloadAssets();
		}
		await showFieldNotice().catch(() => {});
		await switchFieldTabsOnce().catch(() => {});
		await makeSimModelsFromField(false).catch((error) => console.error("Could not make the sim models", error));
	})();
});
//#endregion
//#region web/src/host/runs.ts
const RUN_EXTENSIONS = [
	".rlog",
	".wpilog",
	".wpilogxz",
	".hoot",
	".revlog",
	".csv"
];
const RUNS_FOLDER_KEY = "runs-folder";
let saved = void 0;
const folderListeners = /* @__PURE__ */ new Set();
function isRunFile(name) {
	const lower = name.toLowerCase();
	return RUN_EXTENSIONS.some((extension) => lower.endsWith(extension));
}
async function getRunsFolder() {
	if (saved === void 0) saved = await idbGet("handles", RUNS_FOLDER_KEY).catch(() => void 0) ?? null;
	return saved;
}
async function setRunsFolder(handle) {
	const previous = await getRunsFolder();
	const folder = {
		id: previous !== null && await previous.handle.isSameEntry(handle).catch(() => false) ? previous.id : newFolderId(),
		handle
	};
	await idbSet("handles", RUNS_FOLDER_KEY, folder).catch(() => {});
	saved = folder;
	useFolder(folder.id, handle.name, handle);
	folderListeners.forEach((listener) => listener(folder));
	return folder;
}
function onRunsFolderChange(listener) {
	folderListeners.add(listener);
}
async function canRead(handle, ask) {
	const query = handle.queryPermission;
	const state = query ? await query.call(handle, { mode: "read" }).catch(() => "denied") : "granted";
	if (state === "granted") return true;
	if (!ask || state === "denied") return false;
	try {
		return await handle.requestPermission({ mode: "read" }) === "granted";
	} catch {
		return false;
	}
}
async function* directoryEntries(directory) {
	for await (const entry of directory.entries()) yield entry;
}
async function listFolderRuns(folder) {
	const runs = [];
	const add = (name, file) => runs.push({
		name,
		path: folderPath(folder) + "/" + name,
		modified: file.lastModified,
		sizeKb: Math.round(file.size / 1024)
	});
	if (folder.handle !== null) for await (const [name, entry] of directoryEntries(folder.handle)) {
		if (entry.kind !== "file" || !isRunFile(name)) continue;
		try {
			add(name, await entry.getFile());
		} catch {}
	}
	else folder.files.forEach((file, name) => {
		if (isRunFile(name)) add(name, file);
	});
	runs.sort((a, b) => b.modified - a.modified);
	return runs;
}
async function resolveFolder(path, ask) {
	const remembered = path === null ? null : folderFromPath(path);
	const runsFolder = await getRunsFolder();
	let folder = null;
	if (remembered !== null && remembered.handle !== null) folder = remembered;
	else if (runsFolder !== null) folder = useFolder(runsFolder.id, runsFolder.handle.name, runsFolder.handle);
	else if (remembered !== null && remembered.files.size > 0) folder = remembered;
	if (folder?.handle && !await canRead(folder.handle, ask)) return {
		folder,
		blocked: true
	};
	return {
		folder,
		blocked: false
	};
}
function showFolderName(path, name) {
	const element = (document.querySelector("iframe.hub-frame")?.contentDocument)?.querySelector(".runpicker-folder-path");
	if (!element) return;
	const apply = () => {
		if (element.textContent !== path) return false;
		element.textContent = name;
		element.setAttribute("title", name + " (browsers don't show a folder's full path)");
		return true;
	};
	if (apply()) return;
	const observer = new MutationObserver(() => {
		if (apply()) observer.disconnect();
	});
	observer.observe(element, {
		childList: true,
		characterData: true,
		subtree: true
	});
	setTimeout(() => observer.disconnect(), 5e3);
}
function sendRunsList(folder, runs) {
	const list = {
		folder: folder === null ? null : folderPath(folder),
		runs
	};
	if (folder !== null) showFolderName(list.folder, folder.label);
	sendToHub("runs-list", list);
}
addHubHandler("list-runs", async (data) => {
	const { folder, blocked } = await resolveFolder(typeof data?.folder === "string" ? data.folder : null, true);
	sendRunsList(folder, folder === null || blocked ? [] : await listFolderRuns(folder));
});
addHubHandler("browse-runs-folder", async () => {
	if (supportsDirectoryPicker) {
		const handle = await pickDirectory("solversscope-runs");
		if (handle === null) return;
		const folder = useFolder((await setRunsFolder(handle)).id, handle.name, handle);
		sendRunsList(folder, await listFolderRuns(folder));
		return;
	}
	const files = await pickWithInput("", true, true);
	if (files.length === 0) return;
	const folder = createFolder(files[0].webkitRelativePath?.split("/")[0] || "Picked folder");
	for (const file of files) if ((file.webkitRelativePath ?? file.name).split("/").length === 2 && isRunFile(file.name)) addFileToFolder(folder, file);
	sendRunsList(folder, await listFolderRuns(folder));
});
async function deliverChosenRuns(files, uuid, pane) {
	const count = files.length;
	if (count === 0) return;
	if (count > 3) {
		await showMessageBox({
			type: "info",
			title: "Choose runs",
			message: "Pick up to three runs",
			detail: count + " were selected. A Multi Field tab shows at most three fields at a time."
		});
		return;
	}
	if (count > 1) sendToHub("load-runs-into-tab", {
		files,
		uuid
	});
	else sendToHub("load-run-into-field", {
		file: files[0],
		uuid,
		pane
	});
}
addHubHandler("runs-chosen", (data) => {
	deliverChosenRuns(Array.isArray(data?.files) ? data.files.filter((file) => typeof file === "string") : [], String(data?.uuid ?? ""), typeof data?.pane === "number" ? data.pane : 0);
});
addHubHandler("choose-run-for-field", async (data) => {
	const files = await pickFiles({
		extensions: LOG_EXTENSIONS,
		description: "Robot logs",
		multiple: true,
		id: "solversscope-runs",
		startIn: (await getRunsFolder())?.handle
	});
	if (files.length === 0) return;
	await deliverChosenRuns(registerFiles(files, "Chosen runs"), String(data?.uuid ?? ""), typeof data?.pane === "number" ? data.pane : 0);
});
const AUTOS_DESKTOP_ONLY = "Running autos needs the SolversScope desktop app: it starts the robot code's sim with Gradle, which a web page can't do. On a computer with the robot code, run ./gradlew.bat :TeamCode:simAuto -Pauto=AutoMax (or AutoMaxBlue), then show the runs here with Choose run….";
addHubHandler("list-sim-autos", (data) => {
	sendToHub("sim-autos-list", {
		repo: "Desktop app only",
		autos: [],
		branch: typeof data?.branch === "string" ? data.branch : "",
		current: null,
		branches: [],
		error: AUTOS_DESKTOP_ONLY
	});
});
addHubHandler("run-sim-autos", (data) => {
	sendToHub("sim-autos-done", {
		files: [],
		failed: (Array.isArray(data?.picks) ? data.picks : []).map((pick) => String(pick?.method ?? "")),
		cancelled: false,
		exitCode: null
	});
});
addHubHandler("cancel-sim-autos", () => {});
//#endregion
//#region web/src/host/simWatch.ts
const ENABLED_KEY = WATCH_SIM_FOLDER_STORAGE_KEY;
const POLL_MS = 1e3;
const STABLE_POLLS = 2;
const WATCHED = /\.(rlog|wpilog)$/i;
let folder = null;
let timer = null;
let busy = false;
let known = /* @__PURE__ */ new Map();
const growing = /* @__PURE__ */ new Map();
let permissionBanner = null;
function enabled() {
	return localStorage.getItem(ENABLED_KEY) === "1";
}
async function* files(directory) {
	for await (const [name, entry] of directory.entries()) {
		if (entry.kind !== "file" || !WATCHED.test(name)) continue;
		try {
			yield [name, await entry.getFile()];
		} catch {}
	}
}
async function snapshot(handle) {
	known = /* @__PURE__ */ new Map();
	growing.clear();
	for await (const [name, file] of files(handle)) known.set(name, file.lastModified);
}
function open(name) {
	if (folder === null) return;
	sendToHub("open-files", {
		files: [folderPath(useFolder(folder.id, folder.handle.name, folder.handle)) + "/" + name],
		merge: false
	});
}
async function poll() {
	if (folder === null || busy) return;
	busy = true;
	try {
		const finished = [];
		for await (const [name, file] of files(folder.handle)) {
			if (known.get(name) === file.lastModified) continue;
			const last = growing.get(name);
			if (last !== void 0 && last.size === file.size && last.modified === file.lastModified) {
				last.polls++;
				if (last.polls >= STABLE_POLLS) {
					growing.delete(name);
					known.set(name, file.lastModified);
					finished.push({
						name,
						modified: file.lastModified
					});
				}
			} else growing.set(name, {
				size: file.size,
				modified: file.lastModified,
				polls: 0
			});
		}
		finished.sort((a, b) => b.modified - a.modified);
		if (finished.length > 0) open(finished[0].name);
	} catch (error) {
		stopTimer();
		showBanner({
			title: "Stopped watching the sim folder",
			text: "SolversScope can no longer read \"" + folder.handle.name + "\". Choose it again with File › Watch Sim Folder for New Runs.",
			timeout: 15e3
		});
		localStorage.removeItem(ENABLED_KEY);
		console.warn("Watch Sim Folder stopped", error);
	} finally {
		busy = false;
	}
}
function stopTimer() {
	if (timer !== null) window.clearInterval(timer);
	timer = null;
}
async function start(runsFolder) {
	stopTimer();
	folder = runsFolder;
	await snapshot(runsFolder.handle);
	timer = window.setInterval(() => void poll(), POLL_MS);
}
async function turnOn() {
	if (!supportsDirectoryPicker) {
		await showMessageBox({
			type: "info",
			title: "Watch Sim Folder",
			message: "This needs Chrome or Edge",
			detail: "Watching a folder for new runs needs a browser that can keep a folder open (Chrome or Edge), or the desktop app, which opens each sim run by itself. Here, open each run with File › Open Log(s) or Choose run… in a Multi Field tab."
		});
		return;
	}
	const handle = await pickDirectory("solversscope-runs");
	if (handle === null) return;
	const runsFolder = await setRunsFolder(handle);
	localStorage.setItem(ENABLED_KEY, "1");
	permissionBanner?.close();
	permissionBanner = null;
	await start(runsFolder);
	showBanner({
		title: "Watching the sim folder",
		text: "New runs in \"" + handle.name + "\" open here as soon as the sim finishes them, while this tab is open.",
		timeout: 8e3
	});
}
function turnOff() {
	stopTimer();
	folder = null;
	localStorage.removeItem(ENABLED_KEY);
	permissionBanner?.close();
	permissionBanner = null;
}
onRunsFolderChange((runsFolder) => {
	if (enabled() && timer !== null) start(runsFolder);
});
extendActions({ watchSimFolder: {
	get supported() {
		return supportsDirectoryPicker;
	},
	get active() {
		return enabled() && supportsDirectoryPicker;
	},
	toggle: () => void (enabled() ? turnOff() : turnOn())
} });
onHostReady(() => {
	if (!enabled() || !supportsDirectoryPicker) return;
	(async () => {
		const runsFolder = await getRunsFolder();
		if (runsFolder === null) {
			localStorage.removeItem(ENABLED_KEY);
			return;
		}
		if (await canRead(runsFolder.handle, false)) {
			await start(runsFolder);
			return;
		}
		permissionBanner = showBanner({
			title: "Keep watching the sim folder?",
			text: "New runs in \"" + runsFolder.handle.name + "\" open here automatically. Your browser asks again after it restarts.",
			buttons: [{
				label: "Allow",
				default: true,
				onClick: async () => {
					if (!await canRead(runsFolder.handle, true)) return;
					permissionBanner?.close();
					permissionBanner = null;
					await start(runsFolder);
				}
			}, {
				label: "Stop Watching",
				onClick: () => turnOff()
			}]
		});
	})();
});
//#endregion
//#region web/src/host/video.ts
const FRAMES_CACHE = "solversscope-video-frames";
const MAX_WIDTH = 1920;
const JPEG_QUALITY = .85;
const HEARTBEAT_MS = 30 * 1e3;
const STALE_MS = 180 * 1e3;
const VIDEO_EXTENSIONS = [
	"3g2",
	"3gp",
	"aaf",
	"asf",
	"avchd",
	"avi",
	"drc",
	"flv",
	"m2v",
	"m3u8",
	"m4p",
	"m4v",
	"mkv",
	"mng",
	"mov",
	"mp2",
	"mp4",
	"mpe",
	"mpeg",
	"mpg",
	"mpv",
	"mxf",
	"nsv",
	"ogg",
	"ogv",
	"qt",
	"rm",
	"rmvb",
	"roq",
	"svi",
	"vob",
	"webm",
	"wmv",
	"yuv"
];
const TIMER_RECTS = [
	{
		left: 1040 / 1920,
		top: 760 / 1080,
		width: 80 / 1920,
		height: 40 / 1080
	},
	{
		left: 895 / 1920,
		top: 905 / 1080,
		width: 130 / 1920,
		height: 80 / 1080
	},
	{
		left: 895 / 1920,
		top: 80 / 1080,
		width: 130 / 1920,
		height: 80 / 1080
	},
	{
		left: 925 / 1920,
		top: 1005 / 1080,
		width: 75 / 1920,
		height: 30 / 1080
	},
	{
		left: 865 / 1920,
		top: 980 / 1080,
		width: 200 / 1920,
		height: 90 / 1080
	},
	{
		left: 865 / 1920,
		top: 160 / 1080,
		width: 200 / 1920,
		height: 90 / 1080
	},
	{
		left: 900 / 1920,
		top: 960 / 1080,
		width: 120 / 1920,
		height: 68 / 1080
	},
	{
		left: 900 / 1920,
		top: 65 / 1080,
		width: 120 / 1920,
		height: 68 / 1080
	}
];
const sessions = /* @__PURE__ */ new Map();
const zfill = (n) => String(n).padStart(8, "0");
const absolute = (path) => new URL(path, location.href).href;
function newId() {
	const bytes = crypto.getRandomValues(new Uint8Array(8));
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function hasServiceWorker() {
	return navigator.serviceWorker?.controller !== null && navigator.serviceWorker?.controller !== void 0;
}
addHubHandler("select-video", (data) => {
	selectVideo(data.uuid);
});
async function selectVideo(uuid) {
	if (typeof window.VideoDecoder !== "function" || typeof window.OffscreenCanvas !== "function") {
		await showMessageBox({
			type: "error",
			title: "Video",
			message: "This browser can't open videos",
			detail: "The Video tab decodes the video inside the browser, which needs a current Chrome, Edge or Firefox (Safari 17 or newer). Update the browser, or use the desktop app."
		});
		return;
	}
	if (!hasServiceWorker()) {
		await showMessageBox({
			type: "error",
			title: "Video",
			message: "The video frames can't be shown yet",
			detail: "SolversScope keeps the frames in this browser and shows them through its offline service worker, which isn't running in this tab. Reload the page normally (a hard reload with Shift or Ctrl skips it) and try again. In a private window, or with site data blocked, the browser turns the service worker off: use a normal window or the desktop app."
		});
		return;
	}
	const files = await pickFiles({
		extensions: VIDEO_EXTENSIONS,
		description: "Videos",
		multiple: false,
		id: "video"
	});
	if (files.length === 0) return;
	const file = files[0];
	stopSession(uuid, true);
	sendToHub("video-data", { uuid });
	const id = newId();
	const imgFolder = absolute(APP_BASE + "video-frames/" + id + "/");
	const worker = new Worker(absolute(APP_BASE + "bundles/web-video-worker.js"), {
		type: "module",
		name: "SolversScope video"
	});
	const session = {
		uuid,
		id,
		imgFolder,
		worker,
		fps: 0,
		totalFrames: 0,
		width: 0,
		height: 0,
		completedFrames: 0,
		done: false,
		autoEndFrame: -1,
		timerSample: 0,
		timerValues: [],
		timerStartFound: false
	};
	sessions.set(uuid, session);
	touch(id);
	worker.onmessage = (event) => {
		if (sessions.get(uuid) !== session) return;
		const message = event.data;
		switch (message?.type) {
			case "info":
				session.fps = message.fps;
				session.totalFrames = message.totalFrames;
				session.width = message.width;
				session.height = message.height;
				send(session);
				break;
			case "progress":
				session.completedFrames = message.completedFrames;
				send(session);
				findTimer(session);
				break;
			case "done":
				session.completedFrames = message.completedFrames;
				session.totalFrames = message.completedFrames;
				session.done = true;
				worker.terminate();
				send(session);
				findTimer(session);
				break;
			case "error":
				failed(session, message.reason, message.detail);
				break;
		}
	};
	worker.onerror = (event) => {
		event.preventDefault();
		if (sessions.get(uuid) === session) failed(session, "decode", event.message || "the video worker stopped");
	};
	worker.postMessage({
		type: "start",
		file,
		base: imgFolder,
		cacheName: FRAMES_CACHE,
		maxWidth: MAX_WIDTH,
		quality: JPEG_QUALITY
	});
}
function send(session) {
	if (session.fps <= 0) return;
	sendToHub("video-data", {
		uuid: session.uuid,
		imgFolder: session.imgFolder,
		fps: session.fps,
		totalFrames: session.totalFrames,
		completedFrames: session.completedFrames,
		autoEndFrame: session.autoEndFrame
	});
}
function failed(session, reason, detail) {
	stopSession(session.uuid, true);
	sendToHub("video-data", {
		uuid: session.uuid,
		error: true
	});
	const name = (detail ?? "").replace(/^Error:\s*/, "");
	const messages = {
		format: {
			message: "SolversScope can't read this video file",
			detail: "In the browser, SolversScope reads MP4, MOV, M4V, WebM and MKV files. Convert the video to MP4 (H.264), or open it in the desktop app, which reads every format through FFmpeg. (" + name + ")"
		},
		codec: {
			message: "This browser can't decode this video",
			detail: "The browser has no decoder for this video (" + name + "). Try Chrome or Edge, convert the video to MP4 (H.264), or use the desktop app."
		},
		storage: {
			message: "Not enough storage for the video frames",
			detail: "SolversScope keeps every frame of the video in this browser and it ran out of space. Free up disk space, use a shorter video, or use the desktop app. (" + name + ")"
		},
		decode: {
			message: "Failed to process video",
			detail: "There was a problem while processing the video. Please try again. (" + name + ")"
		}
	};
	const text = messages[reason] ?? messages.decode;
	showMessageBox({
		type: "error",
		title: "Error",
		message: text.message,
		detail: text.detail
	});
}
function stopSession(uuid, deleteFrames) {
	const session = sessions.get(uuid);
	if (!session) return;
	sessions.delete(uuid);
	session.worker.postMessage({ type: "cancel" });
	session.worker.terminate();
	if (deleteFrames) {
		forget(session.id);
		deleteFramesOf([session.id]);
	}
}
function findTimer(session) {
	if (session.timerStartFound || session.fps <= 0) return;
	while (true) {
		const sampleFrame = Math.round(session.timerSample * session.fps) + 1;
		if (sampleFrame > session.completedFrames) break;
		session.timerSample++;
		readTimerText(session, sampleFrame).then(async (timerText) => {
			if (session.timerStartFound || sessions.get(session.uuid) !== session) return;
			session.timerValues.push({
				frame: sampleFrame,
				text: timerText
			});
			session.timerValues.sort((a, b) => a.frame - b.frame);
			let lastIs4 = false;
			let secs4Frame = null;
			for (let i = 0; i < session.timerValues.length; i++) {
				const is4 = session.timerValues[i].text.includes("04");
				const is3 = !is4 && session.timerValues[i].text.includes("03");
				if (lastIs4 && is3) {
					secs4Frame = session.timerValues[i - 1].frame;
					break;
				}
				lastIs4 = is4;
			}
			if (secs4Frame === null) return;
			session.timerStartFound = true;
			const jobs = [];
			for (let frame = secs4Frame; frame < secs4Frame + session.fps; frame++) jobs.push(readTimerText(session, frame));
			(await Promise.all(jobs)).forEach((text, index) => {
				if (session.autoEndFrame > 0) return;
				if (text.includes("03")) session.autoEndFrame = Math.round(secs4Frame + index + session.fps * 3);
			});
			if (sessions.get(session.uuid) === session) send(session);
		}).catch((error) => console.warn("Video auto-sync: couldn't read the match timer", error));
	}
}
async function readTimerText(session, frame) {
	if (sessions.get(session.uuid) !== session) return "";
	const response = await (await caches.open(FRAMES_CACHE)).match(session.imgFolder + zfill(frame) + ".jpg");
	if (!response) return "";
	const image = await response.blob();
	const scheduler = await getScheduler();
	return (await Promise.all(TIMER_RECTS.map((rect) => scheduler.addJob("recognize", image, { rectangle: {
		left: Math.round(rect.left * session.width),
		top: Math.round(rect.top * session.height),
		width: Math.round(rect.width * session.width),
		height: Math.round(rect.height * session.height)
	} })))).map((result) => result?.data?.text ?? "").join("");
}
let schedulerPromise = null;
function getScheduler() {
	schedulerPromise ??= (async () => {
		const vendor = absolute(APP_BASE + "vendor/tesseract/");
		const module = await import(vendor + "tesseract.esm.min.js");
		const Tesseract = module.default ?? module;
		const scheduler = Tesseract.createScheduler();
		const count = Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 2) / 2)));
		(await Promise.all(Array.from({ length: count }, () => Tesseract.createWorker("eng", 1, {
			workerPath: vendor + "worker.min.js",
			corePath: vendor,
			langPath: vendor,
			workerBlobURL: false,
			gzip: true,
			cacheMethod: "none"
		})))).forEach((worker) => scheduler.addWorker(worker));
		return scheduler;
	})();
	schedulerPromise.catch(() => schedulerPromise = null);
	return schedulerPromise;
}
function readMarks() {
	try {
		const value = JSON.parse(localStorage.getItem("SolversScopeWeb/video-frames") ?? "{}");
		return value && typeof value === "object" ? value : {};
	} catch {
		return {};
	}
}
function writeMarks(marks) {
	try {
		localStorage.setItem(VIDEO_FRAMES_STORAGE_KEY, JSON.stringify(marks));
	} catch {}
}
function touch(id) {
	const marks = readMarks();
	marks[id] = Date.now();
	writeMarks(marks);
}
function forget(id) {
	const marks = readMarks();
	delete marks[id];
	writeMarks(marks);
}
async function deleteFramesOf(ids) {
	if (ids.length === 0 || typeof caches === "undefined") return;
	const prefixes = ids.map((id) => absolute(APP_BASE + "video-frames/" + id + "/"));
	try {
		const cache = await caches.open(FRAMES_CACHE);
		for (const request of await cache.keys()) if (prefixes.some((prefix) => request.url.startsWith(prefix))) await cache.delete(request);
	} catch {}
}
async function cleanUp() {
	if (typeof caches === "undefined") return;
	const marks = readMarks();
	const now = Date.now();
	const own = new Set(Array.from(sessions.values(), (session) => session.id));
	const stale = /* @__PURE__ */ new Set();
	for (const [id, time] of Object.entries(marks)) if (!own.has(id) && !(typeof time === "number" && now - time < STALE_MS)) stale.add(id);
	try {
		const cache = await caches.open(FRAMES_CACHE);
		const base = absolute(APP_BASE + "video-frames/");
		for (const request of await cache.keys()) {
			if (!request.url.startsWith(base)) continue;
			const id = request.url.slice(base.length).split("/")[0];
			if (!own.has(id) && !(id in marks)) stale.add(id);
		}
	} catch {}
	if (stale.size === 0) return;
	const kept = readMarks();
	for (const id of stale) delete kept[id];
	writeMarks(kept);
	await deleteFramesOf([...stale]);
}
setInterval(() => {
	if (sessions.size > 0) {
		const marks = readMarks();
		for (const session of sessions.values()) marks[session.id] = Date.now();
		writeMarks(marks);
	}
}, HEARTBEAT_MS);
setTimeout(() => void cleanUp(), 15 * 1e3);
setInterval(() => void cleanUp(), 600 * 1e3);
//#endregion
//#region web/src/host/responsive.ts
const NARROW_WIDTH = 700;
onHostReady(() => {
	if (window.innerWidth >= NARROW_WIDTH) return;
	const started = Date.now();
	const timer = setInterval(() => {
		if (Date.now() - started > 3e4) {
			clearInterval(timer);
			return;
		}
		if (!document.body.classList.contains("hub-shown")) return;
		const sidebar = (document.querySelector("iframe.hub-frame")?.contentWindow)?.sidebar;
		if (!sidebar) return;
		clearInterval(timer);
		if (window.innerWidth < NARROW_WIDTH && sidebar.saveState().width > 0) sidebar.toggleVisible();
	}, 200);
});
//#endregion
//#region web/src/host/offline.ts
let registration = null;
let offlineEnabled = false;
let offlineBusy = false;
let reloadOnControllerChange = false;
let updateShown = false;
const supported = "serviceWorker" in navigator && window.isSecureContext;
function watchFirstInstall(registration) {
	if (registration.active !== null) return;
	const watch = (worker) => {
		worker?.addEventListener("statechange", () => {
			if (worker.state !== "redundant" || registration.active !== null) return;
			const notice = showBanner({
				kind: "offline-failed",
				title: "SolversScope couldn't finish setting up",
				text: "Its offline support didn't install (the connection may have dropped). Until it does, fields and models added to this browser won't show.",
				buttons: [{
					label: "Try Again",
					default: true,
					onClick: () => {
						notice.close();
						registration.update().then(() => watch(registration.installing), () => location.reload());
					}
				}, {
					label: "Reload Page",
					onClick: () => location.reload()
				}]
			});
		});
	};
	watch(registration.installing ?? registration.waiting);
}
function megabytes(bytes) {
	return (bytes / 1024 / 1024).toFixed(0) + " MB";
}
function ask(worker, message, onMessage) {
	return new Promise((resolve) => {
		const channel = new MessageChannel();
		channel.port1.onmessage = (event) => {
			if (onMessage === void 0 || onMessage(event.data)) {
				channel.port1.close();
				resolve(event.data);
			}
		};
		worker.postMessage(message, [channel.port2]);
	});
}
function isUpdateShown() {
	return updateShown;
}
function showUpdateButton() {
	if (updateShown) return;
	updateShown = true;
	sendToHub("show-update-button", true);
}
function watchForUpdates(reg) {
	let hadController = navigator.serviceWorker.controller !== null;
	if (reg.waiting && hadController) showUpdateButton();
	reg.addEventListener("updatefound", () => {
		const installing = reg.installing;
		if (!installing) return;
		installing.addEventListener("statechange", () => {
			if (installing.state === "installed" && navigator.serviceWorker.controller) showUpdateButton();
		});
	});
	navigator.serviceWorker.addEventListener("controllerchange", () => {
		if (reloadOnControllerChange) location.reload();
		else if (hadController) showUpdateButton();
		hadController = true;
	});
	setInterval(() => reg.update().catch(() => {}), 3600 * 1e3);
}
async function promptUpdate() {
	const waiting = registration?.waiting ?? null;
	if ((await showMessageBox({
		type: "info",
		title: "Update SolversScope",
		message: waiting ? "A new version of SolversScope is ready" : "SolversScope was updated in another tab",
		detail: "Reload this tab to use it. Your tabs and layout are kept; open logs and live connections need to be opened again." + (waiting ? " Other open SolversScope tabs keep their version until they reload." : ""),
		buttons: ["Reload Now", "Later"],
		defaultId: 0,
		cancelId: 1
	})).response !== 0) return;
	if (waiting) {
		reloadOnControllerChange = true;
		waiting.postMessage({ type: "activate-update" });
		setTimeout(() => location.reload(), 3e3);
	} else location.reload();
}
async function checkForUpdates() {
	if (!supported || registration === null) {
		await showMessageBox({
			type: "info",
			title: "Check for Updates",
			message: "Updates load when the page is reloaded",
			detail: "This browser doesn't keep a copy of SolversScope, so every visit already uses the newest version."
		});
		return;
	}
	if (registration.waiting) {
		await promptUpdate();
		return;
	}
	const reg = registration;
	await reg.update().catch(() => {});
	const incoming = reg.installing ?? reg.waiting;
	if (incoming !== null && incoming.state !== "installed") {
		const banner = showBanner({
			title: "Downloading the new version of SolversScope",
			progress: null
		});
		await new Promise((resolve) => {
			const done = () => {
				if (incoming.state !== "installing") resolve();
			};
			incoming.addEventListener("statechange", done);
			setTimeout(resolve, 18e4);
			done();
		});
		banner.close();
	}
	if (reg.waiting) {
		showUpdateButton();
		await promptUpdate();
	} else if (reg.installing) await showMessageBox({
		type: "info",
		title: "Check for Updates",
		message: "Still downloading the new version",
		detail: "The update button appears when it is ready."
	});
	else if (incoming !== null) await showMessageBox({
		type: "warning",
		title: "Check for Updates",
		message: "Could not download the new version",
		detail: "Check the internet connection and try again later."
	});
	else {
		const status = reg.active ? await ask(reg.active, { type: "status" }) : null;
		await showMessageBox({
			type: "info",
			title: "Check for Updates",
			message: "SolversScope is up to date",
			detail: status?.buildDate ? `Version ${status.version}, published ${new Date(status.buildDate).toLocaleString()}.` : "This is the newest version."
		});
	}
}
async function toggleOffline() {
	if (!supported || registration === null) {
		await showMessageBox({
			type: "info",
			title: "Make Available Offline",
			message: "Not available in this browser",
			detail: "This browser can't keep SolversScope for use without internet (it needs a secure https:// address and service worker support)."
		});
		return;
	}
	if (offlineBusy) return;
	const worker = registration.active ?? (await navigator.serviceWorker.ready).active;
	if (!worker) return;
	const enable = !offlineEnabled;
	if (!enable) {
		if ((await showMessageBox({
			type: "question",
			title: "Make Available Offline",
			message: "Stop keeping all of SolversScope offline?",
			detail: "The app, its fields and robot models still open without internet. Pictures in the documentation are downloaded again when viewed.",
			buttons: ["Stop", "Cancel"],
			defaultId: 0,
			cancelId: 1
		})).response !== 0) return;
	} else await navigator.storage?.persist?.().catch(() => false);
	offlineBusy = true;
	const banner = showBanner({
		title: enable ? "Saving SolversScope for offline use" : "Removing offline files",
		progress: enable ? 0 : null
	});
	const result = await ask(worker, {
		type: "set-offline",
		enabled: enable
	}, (data) => {
		if (data.type === "progress") {
			banner.update({
				text: `${megabytes(data.done)} of ${megabytes(data.total)}`,
				progress: data.total > 0 ? data.done / data.total : 0
			});
			return false;
		}
		return true;
	});
	offlineBusy = false;
	if (result.type === "done") {
		offlineEnabled = result.status.offline;
		banner.update({
			title: enable ? "SolversScope works offline" : "Offline files removed",
			text: enable ? `Saved ${megabytes(result.status.cachedBytes)} in this browser.` : "",
			progress: null
		});
		setTimeout(() => banner.close(), 6e3);
	} else {
		banner.close();
		await showMessageBox({
			type: "error",
			title: "Make Available Offline",
			message: "Could not save SolversScope for offline use",
			detail: String(result.error ?? "Unknown error") + ". Check the internet connection and try again."
		});
	}
}
function initOffline() {
	if (!supported) return;
	hooks.promptUpdate = () => {
		promptUpdate();
	};
	extendActions({
		checkForUpdates: () => checkForUpdates(),
		makeAvailableOffline: {
			get active() {
				return offlineEnabled;
			},
			toggle: () => {
				toggleOffline();
			}
		}
	});
	const register = async () => {
		try {
			registration = await navigator.serviceWorker.register(APP_BASE + "sw.js", {
				scope: APP_BASE,
				updateViaCache: "none"
			});
			watchFirstInstall(registration);
			watchForUpdates(registration);
			const ready = await navigator.serviceWorker.ready;
			if (ready.active) offlineEnabled = (await ask(ready.active, { type: "status" })).offline;
		} catch (error) {
			console.warn("Offline support is not available:", error);
		}
	};
	if (document.readyState === "complete") register();
	else window.addEventListener("load", () => register(), { once: true });
}
//#endregion
//#region web/src/host/main.ts
const WEB_VERSION = document.querySelector("meta[name=\"solversscope-version\"]")?.content ?? "";
const APP_VERSION = WEB_VERSION.split("-")[0];
let HUB_FRAME;
let POPUP_FRAME;
let TOO_SMALL_WARNING;
let hubShown = false;
let lastHubState = null;
let isExporting = false;
const SESSION_STATE_KEY = "SolversScopeWeb/session-state";
window.__solversScopeHost = {
	registerFile,
	connectingTo,
	reportBlockedSocket,
	popOutReady
};
hooks.hubTabUuids = () => (lastHubState?.tabs?.tabs ?? []).map((tab) => tab.controllerUUID).filter((uuid) => typeof uuid === "string");
function hubFrameOffset() {
	const rect = HUB_FRAME.getBoundingClientRect();
	return {
		x: rect.x,
		y: rect.y
	};
}
function openMenuInHub(rect, items) {
	openMenu(rect, items, hubFrameOffset());
}
function openMenuAtPoint(position, items) {
	openMenuInHub({
		x: position[0],
		y: position[1],
		width: 0,
		height: 0
	}, items);
}
const openValuePopup = (path, size, initial, onResult) => {
	openPopupWindow(path, size, "pixels", (message) => {
		closePopupWindow();
		onResult(message);
	}).then((port) => port.postMessage(initial));
};
function openSourceListHelp(config) {
	openPopupWindow("www/sourceListHelp.html", [350, 500], "pixels").then((port) => port.postMessage({
		name: "set-config",
		data: config
	}));
}
function openGuide(section) {
	const hash = section && /^[a-z0-9-]+$/.test(section) ? "#" + section : "";
	window.open(APP_BASE + "www/guide/index.html" + hash, "solversscope-guide");
}
function openPreferences() {
	openPopupWindow("www/preferences.html", [400, 473], "pixels", (message) => {
		closePopupWindow();
		if (message && typeof message === "object") {
			const prefs = getPrefs();
			mergePreferences(prefs, message);
			sendAllPreferences(prefs);
		}
	}).then((port) => port.postMessage({
		platform: getOsPlatform(),
		prefs: getPrefs()
	}));
}
function openLicenses() {
	openPopupWindow("www/licenses.html", [600, 625], "pixels");
}
function showAbout() {
	const detail = [
		"Version: " + (APP_VERSION || "Development"),
		"Distribution: Seattle Solvers (web)",
		"Build: " + WEB_VERSION,
		"Build Date: " + BUILD_DATE,
		"Browser: " + navigator.userAgent
	].join("\n");
	showMessageBox({
		type: "info",
		title: "About",
		message: "SolversScope",
		detail: COPYRIGHT + "\n\n" + detail,
		buttons: ["Close", "Copy & Close"],
		defaultId: 0
	}).then((result) => {
		if (result.response === 1) navigator.clipboard?.writeText(detail).catch(() => {});
	});
}
function showDesktopOnly(feature, why, alternative) {
	showMessageBox({
		type: "info",
		title: "Desktop app feature",
		message: feature + " needs the SolversScope desktop app",
		detail: why + "\n\n" + alternative,
		link: {
			text: "Download the desktop app",
			url: "https://github.com/theBestJavaDev/SolversScope/releases/latest"
		}
	});
}
async function openFilesSmart(files) {
	files = await hooks.takeAssetFiles(files);
	if (files.length === 0) return;
	if (files.length !== 1 || !await isDsLog(files[0])) {
		sendToHub("open-files", {
			files,
			merge: false
		});
		return;
	}
	if (isDsLayout(lastHubState)) {
		sendToHub("open-files", {
			files,
			merge: false
		});
		return;
	}
	const result = await showMessageBox({
		type: "question",
		title: "Open DS log",
		message: "Open this log using the DS layout?",
		detail: "The Driver Station layout can be opened in a new browser tab without changing your current layout.",
		buttons: [
			"Open in New Tab",
			"Open in This Tab",
			"Cancel"
		],
		defaultId: 0,
		cancelId: 2
	});
	if (result.response === 0) {
		const file = await getFile$1(files[0]);
		const events = await getSibling(files[0], getFileName(files[0]).replace(/dslog$/i, "dsevents"), true);
		if (file === null || !await openTabWithHandoff(APP_BASE, {
			state: DEFAULT_DS_LAYOUT,
			files: [file],
			siblings: events ? [events] : []
		})) await showError("Could not open a new tab", "Allow pop-ups for this site, or choose \"Open in This Tab\".");
	} else if (result.response === 1) sendToHub("open-files", {
		files,
		merge: false
	});
}
function isDsLayout(state) {
	if (state?.tabs?.tabs === void 0) return false;
	const signature = (tabs) => JSON.stringify(tabs.map((tab) => [tab.type, tab.title]));
	return signature(state.tabs.tabs) === signature(DEFAULT_DS_LAYOUT.tabs.tabs);
}
async function openLogs(merge) {
	const files = await pickFiles({
		extensions: LOG_EXTENSIONS,
		description: "Robot logs",
		multiple: true,
		id: "logs"
	});
	if (files.length === 0) return;
	const paths = registerFiles(files);
	if (merge) sendToHub("open-files", {
		files: paths,
		merge: true
	});
	else openFilesSmart(paths);
}
async function compareRuns() {
	const files = await pickFiles({
		extensions: LOG_EXTENSIONS,
		description: "Robot logs",
		multiple: true,
		id: "logs"
	});
	if (files.length === 0) return;
	if (files.length > 3) {
		await showMessageBox({
			type: "info",
			title: "Compare Runs",
			message: "Pick up to 3 runs",
			detail: "Compare Runs shows at most 3 runs side by side."
		});
		return;
	}
	sendToHub("compare-runs", { files: registerFiles(files, "Compare Runs") });
}
function startExportWindow(supportsAkit, currentLogPath) {
	let preparing = false;
	openPopupWindow("www/export.html", [300, 189], "pixels", async (message) => {
		if (message === null) closePopupWindow(true);
		else if (typeof message === "string") openLink(message);
		else if (typeof message === "object" && "format" in message) {
			const extension = message.format.startsWith("csv") ? "csv" : message.format;
			const base = currentLogPath ? getFileName(currentLogPath).replace(/\.[^.]*$/, "") : "SolversScope " + formatDate();
			const types = {
				csv: ["Comma-separated values", "text/csv"],
				wpilog: ["WPILib robot log", "application/octet-stream"],
				mcap: ["MCAP log", "application/octet-stream"]
			};
			const target = await chooseSaveTarget({
				suggestedName: base + "." + extension,
				description: types[extension][0],
				mime: types[extension][1],
				extensions: [extension],
				id: "export"
			});
			if (target === null) return;
			preparing = true;
			closePopupWindow(true);
			sendToHub("prepare-export", {
				path: rememberSaveTarget(target),
				options: message
			});
		}
	}, { onClose: () => {
		if (!preparing) sendToHub("cancel-export");
	} }).then((port) => port.postMessage({ supportsAkit }));
}
async function saveText(content, suggestedName, description, mime, extension) {
	const target = await chooseSaveTarget({
		suggestedName,
		description,
		mime,
		extensions: [extension],
		id: extension
	});
	if (target === null) return;
	try {
		await target.write(content);
	} catch (error) {
		await showError("Could not save the file", String(error));
	}
}
function currentApplicationState() {
	return {
		hubs: [{
			x: window.screenX,
			y: window.screenY,
			width: window.outerWidth,
			height: window.outerHeight,
			state: lastHubState
		}],
		satellites: hooks.currentSatellites(),
		version: APP_VERSION
	};
}
async function exportLayout() {
	await saveText(JSON.stringify(currentApplicationState(), null, 2), "SolversScope " + formatDate() + ".json", "JSON files", "application/json", "json");
}
function isLayout(data) {
	return data !== null && typeof data === "object" && "version" in data && "hubs" in data && Array.isArray(data.hubs) && "satellites" in data && Array.isArray(data.satellites);
}
async function importLayout() {
	const files = await pickFiles({
		extensions: ["json"],
		description: "JSON files",
		multiple: true,
		id: "layouts"
	});
	if (files.length === 0) return;
	let data;
	try {
		data = JSON.parse(await files[0].text());
	} catch {
		data = null;
	}
	if (!isLayout(data)) {
		await showMessageBox({
			type: "error",
			title: "Error",
			message: "Failed to import layout",
			detail: data !== null && typeof data === "object" && "layout" in data && Array.isArray(data.layout) ? "The selected layout file uses an older format which is not compatible with the current version of SolversScope." : "The selected layout file was not a recognized format."
		});
		return;
	}
	for (const file of files.slice(1)) try {
		const extra = JSON.parse(await file.text());
		if (isLayout(extra) && extra.version === data.version) {
			data.hubs = data.hubs.concat(extra.hubs);
			data.satellites = data.satellites.concat(extra.satellites);
		}
	} catch {}
	if (APP_VERSION && data.version !== APP_VERSION) {
		if ((await showMessageBox({
			type: "warning",
			title: "Warning",
			message: "Version mismatch",
			detail: "The layout file was generated by a different version of SolversScope. Compatibility is not guaranteed.",
			buttons: ["Continue", "Cancel"],
			defaultId: 0,
			cancelId: 1
		})).response !== 0) return;
	}
	const hubs = data.hubs;
	if (hubs.length > 0 && hubs[0].state) sendToHub("restore-state", hubs[0].state);
	for (const hub of hubs.slice(1)) if (hub.state && !await openTabWithHandoff(APP_BASE, { state: hub.state })) {
		await showError("Could not open a new tab", "Allow pop-ups for this site to open every window of the layout.");
		break;
	}
	hooks.importSatellites(data.satellites);
}
function startLive(type, mode) {
	const prefs = getPrefs();
	const effective = type === "ds" ? "nt4" : mode ?? prefs.liveMode;
	if (effective === "rlog") {
		showDesktopOnly("RLOG Server live mode", "It streams over a raw TCP socket, and web pages can't open TCP connections.", "For live data from an FTC robot, use the \"FTC Dashboard\" live mode. Robots whose AdvantageKit also publishes to NetworkTables can use \"NetworkTables (AdvantageKit)\". Or open the desktop app.");
		return;
	}
	if (effective === "phoenix") {
		showDesktopOnly("Phoenix Diagnostics", "Phoenix Tuner's diagnostics server doesn't allow requests from web pages (no CORS headers).", "Use Phoenix Tuner X, or open the desktop app.");
		return;
	}
	if (mode !== void 0 && mode !== prefs.liveMode) {
		prefs.liveMode = mode;
		sendAllPreferences(prefs);
	}
	resetLiveNotices();
	sendToHub("start-live", type);
}
const actions = {
	about: showAbout,
	openPreferences,
	openLicenses,
	openLogs: (merge) => openLogs(merge),
	importRobotCad: () => sendToHub("open-robot-cad-import"),
	compareRuns: () => compareRuns(),
	startLive,
	downloadLogs: () => showDesktopOnly("Download Logs", "It copies logs from the robot over SSH, and web pages can't open SSH connections.", "Copy the log files to this computer (for example over USB) and open them with File › Open Log(s)."),
	setSystemcoreAddress: (value) => {
		const prefs = getPrefs();
		prefs.systemcoreStaticAddress = value;
		sendAllPreferences(prefs);
	},
	startExport: () => sendToHub("start-export"),
	startPublish: (sim) => {
		resetLiveNotices();
		sendToHub("start-publish", sim);
	},
	stopPublish: () => sendToHub("stop-publish"),
	exportLayout: () => exportLayout(),
	importLayout: () => importLayout(),
	resetDsLayout: async () => {
		if ((await showMessageBox({
			type: "warning",
			title: "Warning",
			message: "Reset to DS Layout?",
			detail: "The layout of this tab will be replaced with the DS layout. This cannot be undone.",
			buttons: ["Reset", "Cancel"],
			defaultId: 0,
			cancelId: 1
		})).response === 0) sendToHub("restore-state", DEFAULT_DS_LAYOUT);
	},
	newWindow: () => window.open(APP_BASE, "_blank"),
	zoomEnabled: () => sendToHub("zoom-enabled"),
	toggleSidebar: () => sendToHub("toggle-sidebar"),
	toggleControls: () => sendToHub("toggle-controls"),
	toggleFullscreen: () => {
		if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
		else document.documentElement.requestFullscreen().catch(() => {});
	},
	togglePlainMode: () => {
		const prefs = getPrefs();
		prefs.plainMode = !prefs.plainMode;
		sendAllPreferences(prefs);
	},
	newTab: (type) => sendToHub("new-tab", type),
	newPopOut: () => sendToHub("new-satellite"),
	moveTab: (delta) => sendToHub("move-tab", delta),
	shiftTab: (delta) => sendToHub("shift-tab", delta),
	closeTab: () => sendToHub("close-tab", false),
	bringPopOutsToFront: () => hooks.bringPopOutsToFront(),
	openGuide: () => openGuide(),
	openWebInfo: () => openPopupWindow("web/about-web.html", [62, 80], "percent"),
	openLink,
	closePopup: () => closePopupWindow()
};
const coordinateNotesOpen = /* @__PURE__ */ new Set();
async function handleHubMessage(message) {
	const data = message.data;
	const extra = getHubHandler(message.name);
	if (extra) {
		extra(data);
		return;
	}
	switch (message.name) {
		case "show":
			if (!hubShown) {
				hubShown = true;
				HUB_FRAME.style.opacity = "100%";
				document.body.classList.add("hub-shown");
			}
			break;
		case "cin-response":
		case "update-touch-bar-slider": break;
		case "alert":
			showMessageBox({
				type: "info",
				title: data.title,
				message: data.title,
				detail: data.content
			});
			break;
		case "error":
			showError(data.title, data.content);
			break;
		case "open-files-request":
			openFilesSmart(data.files);
			break;
		case "save-state":
			lastHubState = data;
			saveState(data);
			try {
				sessionStorage.setItem(SESSION_STATE_KEY, JSON.stringify(data));
			} catch {}
			break;
		case "save-type-memory":
			mergeTypeMemory(data);
			break;
		case "update-preferences": {
			const prefs = getPrefs();
			mergePreferences(prefs, data);
			sendAllPreferences(prefs);
			break;
		}
		case "historical-start":
			handleHistoricalStart(data.uuid, data.path);
			break;
		case "historical-start-raw":
			handleHistoricalStartRaw(data.uuid, data.data, data.extension);
			break;
		case "frc-coordinate-system-warning":
		case "ftc-coordinate-system-warning": {
			const ftc = message.name === "ftc-coordinate-system-warning";
			const prefs = getPrefs();
			if (ftc ? prefs.skipFTCCoordinateSystemWarning : prefs.skipFRCCoordinateSystemWarning) break;
			if (coordinateNotesOpen.has(message.name)) break;
			coordinateNotesOpen.add(message.name);
			const result = await showMessageBox({
				type: "info",
				title: "Alert",
				message: ftc ? "Systemcore Coordinate System" : "Legacy Coordinate System",
				detail: ftc ? "This field uses the Systemcore coordinate system by default. If your robot code uses the traditional FTC coordinate system, you can change the \"Coordinate System\" option in the SolversScope preferences. See the documentation for details." : "This field uses a legacy coordinate system by default for compatibility with pre-2027 WPILib. If your robot code uses 2027 WPILib, you can change the \"Coordinate System\" option in the SolversScope preferences. See the documentation for details.",
				buttons: ["OK"],
				checkboxLabel: "Don't Show Again"
			});
			coordinateNotesOpen.delete(message.name);
			if (result.checkboxChecked) {
				const latest = getPrefs();
				if (ftc) latest.skipFTCCoordinateSystemWarning = true;
				else latest.skipFRCCoordinateSystemWarning = true;
				sendAllPreferences(latest);
			}
			break;
		}
		case "live-rlog-start":
			sendToHub("live-data", {
				uuid: data.uuid,
				success: false
			});
			break;
		case "live-rlog-stop": break;
		case "open-link":
			openLink(String(data));
			break;
		case "ask-open-sidebar-context-menu":
			openMenuAtPoint(data.position, sidebarContextMenu(data));
			break;
		case "ask-open-tuning-context-menu":
			openMenuAtPoint(data.position, tuningContextMenu(data));
			break;
		case "open-app-menu":
			openMenuInHub(data.rect, buildAppMenu(data.index, actions));
			break;
		case "close-app-menu":
			closeMenu();
			break;
		case "ask-playback-options":
			openMenuInHub(data.rect, playbackMenu(data, sendToHub));
			break;
		case "ask-new-tab":
			openMenuInHub(data, newTabMenu(sendToHub));
			break;
		case "source-list-type-prompt":
			openMenuInHub(data.rect, sourceListTypeMenu(data, sendToHub, openSourceListHelp));
			break;
		case "source-list-clear-prompt":
			openMenuInHub(data.rect, sourceListClearMenu(data, sendToHub));
			break;
		case "source-list-help":
			openSourceListHelp(data);
			break;
		case "ask-edit-axis":
			openMenuInHub(data.rect, editAxisMenu(data, sendToHub, openValuePopup, openSourceListHelp));
			break;
		case "ask-rename-tab":
			openMenuInHub(data.rect, renameTabMenu(data, sendToHub, openValuePopup));
			break;
		case "ask-3d-camera":
			openMenuAtPoint(data.position, camera3dMenu(data, sendToHub, openValuePopup));
			break;
		case "ask-2d-camera":
			openMenuAtPoint(data.position, camera2dMenu(data, sendToHub));
			break;
		case "open-guide":
			openGuide(typeof data === "string" ? data : void 0);
			break;
		case "open-compare-runs":
			compareRuns();
			break;
		case "export-telemetry-report":
			saveText(data.content, data.fileName, "Markdown", "text/markdown", "md");
			break;
		case "export-console":
			saveText(String(data), "Console " + formatDate() + ".txt", "Text files", "text/plain", "txt");
			break;
		case "prompt-export":
			if (data.incompleteWarning) {
				if ((await showMessageBox({
					type: "info",
					title: "Warning",
					message: "Incomplete data for export",
					detail: "Some fields will not be available in the exported data. To save all fields from the server, the \"Logging\" live mode must be selected. Check the SolversScope documentation for details.",
					buttons: ["Continue", "Cancel"],
					defaultId: 0,
					cancelId: 1
				})).response !== 0) {
					sendToHub("cancel-export");
					break;
				}
			}
			startExportWindow(data.supportsAkit, data.path ?? null);
			break;
		case "write-export": {
			const target = takeSaveTarget(data.path);
			if (target === null) {
				await showError("Cannot export data", "The export location is no longer available. Export again.");
				break;
			}
			try {
				await target.write(data.content);
				sendToHub("finish-export");
			} catch (error) {
				await showError("Cannot export data", String(error));
			}
			break;
		}
		case "set-exporting":
			isExporting = data === true;
			break;
		case "prompt-update":
			hooks.promptUpdate();
			break;
		default:
			console.warn("Unknown message from hub", message);
			break;
	}
}
async function initHub(assetsPromise, handoffState) {
	const channel = new MessageChannel();
	HUB_FRAME.contentWindow.postMessage("port", location.origin, [channel.port1]);
	setHubPort(channel.port2);
	channel.port2.addEventListener("message", (event) => handleHubMessage(event.data));
	channel.port2.start();
	const hubTitle = HUB_FRAME.contentDocument?.querySelector("title");
	if (hubTitle) {
		const syncTitle = () => {
			if (hubTitle.textContent) document.title = hubTitle.textContent;
		};
		new MutationObserver(syncTitle).observe(hubTitle, {
			childList: true,
			characterData: true,
			subtree: true
		});
		syncTitle();
	}
	await assetsPromise.catch(() => null);
	sendAssets(await latestAssets());
	sendToHub("set-fullscreen", document.fullscreenElement !== null);
	sendToHub("set-battery", await isOnBattery());
	sendToHub("set-version", {
		platform: "lite",
		platformRelease: "",
		platformArch: "",
		appVersion: APP_VERSION
	});
	sendToHub("show-update-button", isUpdateShown());
	sendToHub("show-feedback-button", false);
	sendToHub("show-when-ready");
	sendToHub("set-preferences", getPrefs());
	sendToHub("set-active-satellites", hooks.activeSatellites());
	const typeMemory = getTypeMemory();
	if (typeMemory !== null) sendToHub("restore-type-memory", typeMemory);
	let state = handoffState ?? null;
	if (state === null) try {
		const sessionState = sessionStorage.getItem(SESSION_STATE_KEY);
		if (sessionState !== null) state = JSON.parse(sessionState);
	} catch {}
	if (state === null) state = getState();
	if (state !== null) {
		lastHubState = state;
		sendToHub("restore-state", state);
	}
	flushQueuedHubMessages();
	const launchQueue = window.launchQueue;
	if (launchQueue && typeof launchQueue.setConsumer === "function") launchQueue.setConsumer(async (params) => {
		if (!params.files || params.files.length === 0) return;
		openFilesSmart(registerFiles(await Promise.all(params.files.map((handle) => handle.getFile())), "Opened files"));
	});
	const hubWindow = HUB_FRAME.contentWindow;
	hubWindow.addEventListener("contextmenu", (event) => {
		const target = event.target;
		if (target?.tagName !== "INPUT" && target?.tagName !== "TEXTAREA") event.preventDefault();
	});
	hubWindow.addEventListener("keydown", (event) => processKeydown(event, actions), { capture: true });
	hubWindow.addEventListener("mousedown", () => closeMenu());
}
async function isOnBattery() {
	try {
		const battery = await navigator.getBattery?.();
		if (!battery) return false;
		if (!batteryListening) {
			batteryListening = true;
			battery.addEventListener("chargingchange", () => sendToHub("set-battery", !battery.charging));
		}
		return !battery.charging;
	} catch {
		return false;
	}
}
let batteryListening = false;
window.addEventListener("DOMContentLoaded", async () => {
	if (window.top !== window.self) {
		document.body.textContent = "SolversScope can't run inside another page. Open it directly.";
		return;
	}
	const sidebarWidth = getSidebarWidth();
	if (sidebarWidth !== null) document.documentElement.style.setProperty("--side-bar-width", Math.max(sidebarWidth, 0) + "px");
	HUB_FRAME = document.querySelector("iframe.hub-frame");
	POPUP_FRAME = document.querySelector("iframe.popup-frame");
	TOO_SMALL_WARNING = document.querySelector("div.too-small");
	initMenus(document.querySelector("div.menu-anchor"), document.querySelector("div.pointer-block"));
	initPopups(HUB_FRAME, POPUP_FRAME, document.querySelector("div.popup-backdrop"), (event) => processKeydown(event, actions));
	const updateTooSmall = () => {
		TOO_SMALL_WARNING.hidden = window.innerWidth >= 320 && window.innerHeight >= 300;
	};
	window.addEventListener("resize", updateTooSmall);
	updateTooSmall();
	window.addEventListener("keydown", (event) => processKeydown(event, actions), { capture: true });
	const updateFocus = () => setTimeout(() => sendToHub("set-focused", document.hasFocus()), 0);
	window.addEventListener("focus", updateFocus);
	window.addEventListener("blur", updateFocus);
	document.addEventListener("fullscreenchange", () => sendToHub("set-fullscreen", document.fullscreenElement !== null));
	window.addEventListener("beforeunload", (event) => {
		if (isExporting) event.preventDefault();
	});
	const handoffId = new URLSearchParams(location.search).get("handoff");
	let handoffState = null;
	if (handoffId) {
		history.replaceState(null, "", location.pathname);
		const handoff = await takeHandoff(handoffId);
		if (handoff) {
			handoffState = handoff.state ?? null;
			if (handoff.files && handoff.files.length > 0) queueForHub("open-files", {
				files: registerFiles([...handoff.files, ...handoff.siblings ?? []]).slice(0, handoff.files.length),
				merge: false
			});
		}
	}
	const assetsPromise = startAssetLoad();
	const start = () => initHub(assetsPromise, handoffState);
	if (HUB_FRAME.contentDocument?.readyState === "complete" && HUB_FRAME.contentWindow?.location.pathname.endsWith("hub.html")) start();
	else HUB_FRAME.addEventListener("load", start, { once: true });
	HUB_FRAME.src = withBuild("www/hub.html");
	initOffline();
	applyActionExtensions(actions);
	markHostReady();
});
//#endregion
