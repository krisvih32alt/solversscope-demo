// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { d as mergeShotLabConfig, m as runShotLab, t as analyzeAutoShots } from "./chunk/AutoShotCheck-enl97iRb.js";
//#region src/hub/shotLabWorker.ts
self.onmessage = (event) => {
	self.onmessage = null;
	const { id, payload } = event.data;
	try {
		const config = mergeShotLabConfig(payload.config);
		if (payload.kind === "autoCheck") {
			self.postMessage({
				id,
				payload: analyzeAutoShots(payload.shots, config, payload.options)
			});
			return;
		}
		const stages = payload.includeBudget ? ["Monte Carlo", "error budget"] : ["Monte Carlo"];
		const run = runShotLab(config, payload.includeBudget === true, (stage) => {
			self.postMessage({
				id,
				progress: stages.indexOf(stage) / stages.length
			});
		});
		self.postMessage({
			id,
			payload: run
		});
	} catch (error) {
		console.error(error);
		self.postMessage({ id });
	}
};
//#endregion
