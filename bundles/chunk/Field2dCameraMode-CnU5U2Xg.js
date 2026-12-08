// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { i as Distribution, r as DISTRIBUTION } from "./buildConstants-OOWIXh_-.js";
//#region src/shared/TabType.ts
var TabType;
(function(TabType) {
	TabType[TabType["Documentation"] = 0] = "Documentation";
	TabType[TabType["LineGraph"] = 1] = "LineGraph";
	TabType[TabType["Field2d"] = 2] = "Field2d";
	TabType[TabType["Field3d"] = 3] = "Field3d";
	TabType[TabType["Table"] = 4] = "Table";
	TabType[TabType["Console"] = 5] = "Console";
	TabType[TabType["Statistics"] = 6] = "Statistics";
	TabType[TabType["Video"] = 7] = "Video";
	TabType[TabType["Joysticks"] = 8] = "Joysticks";
	TabType[TabType["Swerve"] = 9] = "Swerve";
	TabType[TabType["Mechanism"] = 10] = "Mechanism";
	TabType[TabType["Points"] = 11] = "Points";
	TabType[TabType["Metadata"] = 12] = "Metadata";
	TabType[TabType["ShotLab"] = 13] = "ShotLab";
	TabType[TabType["DriveSim"] = 14] = "DriveSim";
	TabType[TabType["Telemetry"] = 15] = "Telemetry";
	TabType[TabType["AutoCheck"] = 16] = "AutoCheck";
	TabType[TabType["MultiField"] = 17] = "MultiField";
	TabType[TabType["CameraPov"] = 18] = "CameraPov";
	TabType[TabType["Leaderboard"] = 19] = "Leaderboard";
})(TabType || (TabType = {}));
var TabType_default = TabType;
function getAllTabTypes() {
	return Object.values(TabType).filter((tabType) => typeof tabType === "number");
}
const SOLVERS_TAB_TYPES = [
	TabType.ShotLab,
	TabType.DriveSim,
	TabType.Telemetry,
	TabType.AutoCheck,
	TabType.MultiField,
	TabType.CameraPov,
	TabType.Leaderboard
];
function getNewTabTypes(plainMode) {
	return getAllTabTypes().slice(1).filter((tabType) => !plainMode || !SOLVERS_TAB_TYPES.includes(tabType));
}
DISTRIBUTION === Distribution.Lite ? (TabType.Documentation, TabType.LineGraph, TabType.Field2d, TabType.Field3d, TabType.Table, TabType.Console, TabType.Statistics, TabType.Joysticks, TabType.Swerve, TabType.Mechanism, TabType.Points, TabType.Metadata) : (TabType.LineGraph, TabType.Table, TabType.Console, TabType.Statistics, TabType.Joysticks);
function getDefaultTabTitle(type) {
	switch (type) {
		case TabType.Documentation: return "";
		case TabType.LineGraph: return "Line Graph";
		case TabType.Field2d: return "2D Field";
		case TabType.Field3d: return "3D Field";
		case TabType.Table: return "Table";
		case TabType.Console: return "Console";
		case TabType.Statistics: return "Statistics";
		case TabType.Video: return "Video";
		case TabType.Joysticks: return "Joysticks";
		case TabType.Swerve: return "Swerve";
		case TabType.Mechanism: return "Mechanism";
		case TabType.Points: return "Points";
		case TabType.Metadata: return "Metadata";
		case TabType.ShotLab: return "Shot Lab";
		case TabType.DriveSim: return "Drive Sim";
		case TabType.Telemetry: return "Telemetry";
		case TabType.AutoCheck: return "Auto Check";
		case TabType.MultiField: return "Multisim";
		case TabType.CameraPov: return "Camera POV";
		case TabType.Leaderboard: return "Leaderboard";
		default: return "";
	}
}
function getTabIcon(type) {
	switch (type) {
		case TabType.Documentation: return "📖";
		case TabType.LineGraph: return "📉";
		case TabType.Field2d: return "🗺";
		case TabType.Field3d: return "👀";
		case TabType.Table: return "🔢";
		case TabType.Console: return "💬";
		case TabType.Statistics: return "📊";
		case TabType.Video: return "🎬";
		case TabType.Joysticks: return "🎮";
		case TabType.Swerve: return "🦀";
		case TabType.Mechanism: return "⚙️";
		case TabType.Points: return "📍";
		case TabType.Metadata: return "🔍";
		case TabType.ShotLab: return "🎯";
		case TabType.DriveSim: return "🕹️";
		case TabType.Telemetry: return "📟";
		case TabType.AutoCheck: return "✅";
		case TabType.MultiField: return "🧩";
		case TabType.CameraPov: return "🎥";
		case TabType.Leaderboard: return "🏆";
		default: return "";
	}
}
function getTabAccelerator(type) {
	if (type === TabType.Documentation) return "";
	return "Alt+" + (() => {
		switch (type) {
			case TabType.LineGraph: return "G";
			case TabType.Field2d: return "2";
			case TabType.Field3d: return "3";
			case TabType.Table: return "T";
			case TabType.Console: return "C";
			case TabType.Statistics: return "S";
			case TabType.Video: return "V";
			case TabType.Joysticks: return "J";
			case TabType.Swerve: return "D";
			case TabType.Mechanism: return "M";
			case TabType.Points: return "P";
			case TabType.Metadata: return "I";
			case TabType.ShotLab: return "L";
			case TabType.DriveSim: return "K";
			case TabType.Telemetry: return "E";
			case TabType.AutoCheck: return "U";
			case TabType.MultiField: return "N";
			case TabType.CameraPov: return "B";
			case TabType.Leaderboard: return "R";
			default: return "";
		}
	})();
}
//#endregion
//#region src/shared/Field2dCameraMode.ts
var Field2dCameraMode;
(function(Field2dCameraMode) {
	Field2dCameraMode[Field2dCameraMode["Unlocked"] = 0] = "Unlocked";
	Field2dCameraMode[Field2dCameraMode["Robot"] = 1] = "Robot";
	Field2dCameraMode[Field2dCameraMode["RobotAndRotation"] = 2] = "RobotAndRotation";
})(Field2dCameraMode || (Field2dCameraMode = {}));
//#endregion
export { getNewTabTypes as a, getDefaultTabTitle as i, SOLVERS_TAB_TYPES as n, getTabAccelerator as o, TabType_default as r, getTabIcon as s, Field2dCameraMode as t };
