// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/shared/log/LoggableType.ts
var LoggableType;
(function(LoggableType) {
	LoggableType[LoggableType["Raw"] = 0] = "Raw";
	LoggableType[LoggableType["Boolean"] = 1] = "Boolean";
	LoggableType[LoggableType["Number"] = 2] = "Number";
	LoggableType[LoggableType["String"] = 3] = "String";
	LoggableType[LoggableType["BooleanArray"] = 4] = "BooleanArray";
	LoggableType[LoggableType["NumberArray"] = 5] = "NumberArray";
	LoggableType[LoggableType["StringArray"] = 6] = "StringArray";
	LoggableType[LoggableType["Empty"] = 7] = "Empty";
})(LoggableType || (LoggableType = {}));
var LoggableType_default = LoggableType;
//#endregion
export { LoggableType_default as t };
