// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region web/src/workers/tickerWorker.ts
const timers = /* @__PURE__ */ new Map();
let frameClock = null;
function stop(id) {
	const handle = timers.get(id);
	if (handle !== void 0) {
		clearTimeout(handle);
		timers.delete(id);
	}
}
self.onmessage = (event) => {
	const data = event.data;
	if (typeof data?.frames === "boolean") {
		if (data.frames && frameClock === null) frameClock = setInterval(() => self.postMessage({ frame: true }), 1e3 / 60);
		else if (!data.frames && frameClock !== null) {
			clearInterval(frameClock);
			frameClock = null;
		}
		return;
	}
	const id = data?.id;
	if (typeof id !== "number") return;
	stop(id);
	if (data.clear) return;
	const gen = data.gen;
	const period = Math.max(0, Number(data.period) || 0);
	const handle = setTimeout(() => {
		self.postMessage({
			id,
			gen
		});
		if (period > 0) timers.set(id, setInterval(() => self.postMessage({
			id,
			gen
		}), period));
		else timers.delete(id);
	}, Math.max(0, Number(data.delay) || 0));
	timers.set(id, handle);
};
//#endregion
