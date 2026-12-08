// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
import { t as RLOGDecoder } from "./chunk/RLOGDecoder-C2HDFwlC.js";
//#region src/hub/dataSources/rlog/rlogWorker.ts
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
	if (new RLOGDecoder(true).decode(log, request.data[0], progress)) {
		progress(1);
		sendResponse({
			type: "initial",
			log: log.toSerialized(),
			isPartial: false
		});
	} else sendResponse({ type: "failed" });
};
//#endregion
