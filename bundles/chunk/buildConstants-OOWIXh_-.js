// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/shared/buildConstants.ts
var Distribution;
(function(Distribution) {
	Distribution[Distribution["Solvers"] = 0] = "Solvers";
	Distribution[Distribution["WPILib"] = 1] = "WPILib";
	Distribution[Distribution["Lite"] = 2] = "Lite";
	Distribution[Distribution["LiteDS"] = 3] = "LiteDS";
})(Distribution || (Distribution = {}));
const DISTRIBUTION = Distribution.Solvers;
const IS_LITE = DISTRIBUTION === Distribution.Lite || DISTRIBUTION === Distribution.LiteDS;
const BUILD_DATE = "2026-12-08T04:02:33.879Z";
const COPYRIGHT = "Copyright © 2021-2026 FTC Team 23511 Seattle Solvers";
//#endregion
export { IS_LITE as a, Distribution as i, COPYRIGHT as n, DISTRIBUTION as r, BUILD_DATE as t };
