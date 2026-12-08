// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { p as htmlEncode } from "./chunk/util-BgHlotQN.js";
import { _ as DriveSimRenderer, a as StatisticsRenderer, b as Field3dRenderer, c as MultiFieldRenderer, d as LineGraphRenderer, f as JoysticksRenderer, i as SwerveRenderer, l as MetadataRenderer, n as TelemetryRenderer, o as ShotLabRenderer, p as Field2dRenderer, r as TableRenderer, s as PointsRenderer, t as VideoRenderer, u as MechanismRenderer, v as DocumentationRenderer, x as AutoCheckRenderer, y as ConsoleRenderer } from "./chunk/VideoRenderer-DOdyUWm_.js";
import { r as TabType_default, s as getTabIcon } from "./chunk/Field2dCameraMode-CnU5U2Xg.js";
//#region src/satellite.ts
const MAX_ASPECT_RATIO = 5;
const SAVE_PERIOD_MS = 250;
window.isBattery = false;
let renderer = null;
let type = null;
let title = null;
let messagePort = null;
let lastAspectRatio = null;
let lastCommand = null;
function updateVisualizer() {
	if (type === null) return;
	for (let i = 0; i < document.body.childElementCount; i++) {
		let element = document.getElementById("renderer" + i.toString());
		if (element !== null) element.hidden = type !== i;
	}
	let root = document.getElementById("renderer" + type.toString());
	switch (type) {
		case TabType_default.Documentation:
			renderer = new DocumentationRenderer(root);
			break;
		case TabType_default.LineGraph:
			renderer = new LineGraphRenderer(root, false);
			break;
		case TabType_default.Field2d:
			renderer = new Field2dRenderer(root);
			break;
		case TabType_default.Field3d:
			renderer = new Field3dRenderer(root);
			break;
		case TabType_default.Table:
			renderer = new TableRenderer(root, false);
			break;
		case TabType_default.Console:
			renderer = new ConsoleRenderer(root, false);
			break;
		case TabType_default.Statistics:
			renderer = new StatisticsRenderer(root);
			break;
		case TabType_default.Video:
			renderer = new VideoRenderer(root);
			break;
		case TabType_default.Joysticks:
			renderer = new JoysticksRenderer(root);
			break;
		case TabType_default.Swerve:
			renderer = new SwerveRenderer(root);
			break;
		case TabType_default.Mechanism:
			renderer = new MechanismRenderer(root);
			break;
		case TabType_default.Points:
			renderer = new PointsRenderer(root);
			break;
		case TabType_default.Metadata:
			renderer = new MetadataRenderer(root);
			break;
		case TabType_default.ShotLab:
			renderer = new ShotLabRenderer(root);
			break;
		case TabType_default.DriveSim:
			renderer = new DriveSimRenderer(root);
			break;
		case TabType_default.Telemetry:
			renderer = new TelemetryRenderer(root);
			break;
		case TabType_default.AutoCheck:
			renderer = new AutoCheckRenderer(root);
			break;
		case TabType_default.MultiField:
			renderer = new MultiFieldRenderer(root);
			break;
	}
}
window.sendMainMessage = (name, data) => {
	if (messagePort !== null) {
		let message = {
			name,
			data
		};
		messagePort.postMessage(message);
	}
};
window.addEventListener("message", (event) => {
	if (event.data === "port") {
		messagePort = event.ports[0];
		messagePort.onmessage = (event) => {
			let message = event.data;
			switch (message.name) {
				case "set-assets":
					window.assets = message.data;
					break;
				case "set-preferences":
					window.preferences = message.data;
					break;
				case "set-battery":
					window.isBattery = message.data;
					break;
				case "set-type":
					type = message.data;
					updateVisualizer();
					break;
				case "restore-state":
					type = message.data.type;
					updateVisualizer();
					renderer?.restoreState(message.data.visualizer);
					break;
				case "render":
					let titleElement = document.getElementsByTagName("title")[0];
					let newTitle = message.data.title;
					if (newTitle !== title) {
						titleElement.innerHTML = (type !== null ? getTabIcon(type) + " " : "") + htmlEncode(newTitle) + " &mdash; SolversScope";
						title = newTitle;
					}
					lastCommand = message.data.command;
					if (renderer) {
						renderer.render(message.data.command);
						processAspectRatio(renderer.getAspectRatio());
						if (type === TabType_default.Table) {
							let tableRenderer = renderer;
							window.sendMainMessage("add-table-range", {
								uuid: tableRenderer.UUID,
								range: tableRenderer.getTimestampRange()
							});
						}
					}
					break;
				case "set-3d-camera":
					if (type === TabType_default.Field3d) renderer.set3DCamera(message.data);
					break;
				case "set-2d-camera":
					if (type === TabType_default.Field2d) renderer.set2DCamera(message.data);
					break;
				case "edit-fov":
					if (type === TabType_default.Field3d) renderer.setFov(message.data);
					break;
				default:
					console.warn("Unknown message from main process", message);
					break;
			}
		};
	}
});
window.addEventListener("resize", () => {
	if (renderer === null || lastCommand === null) return;
	renderer.render(lastCommand);
	let aspectRatio = renderer.getAspectRatio();
	if (aspectRatio) processAspectRatio(aspectRatio);
});
function processAspectRatio(aspectRatio) {
	if (aspectRatio !== lastAspectRatio) {
		lastAspectRatio = aspectRatio;
		if (aspectRatio !== null) {
			if (aspectRatio > MAX_ASPECT_RATIO) aspectRatio = MAX_ASPECT_RATIO;
			if (aspectRatio < 1 / MAX_ASPECT_RATIO) aspectRatio = 1 / MAX_ASPECT_RATIO;
		}
		window.sendMainMessage("set-aspect-ratio", {
			aspectRatio,
			lock: type !== TabType_default.Field2d
		});
	}
}
window.addEventListener("beforeunload", () => {
	if (type === TabType_default.Table) {
		let tableRenderer = renderer;
		window.sendMainMessage("add-table-range", {
			uuid: tableRenderer.UUID,
			range: null
		});
	}
});
window.addEventListener("keydown", (event) => {
	if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLElement && event.target.isContentEditable) return;
	switch (event.code) {
		case "Space":
			event.preventDefault();
			window.selection.togglePlayback();
			break;
		case "KeyL":
			event.preventDefault();
			window.selection.toggleLock();
			break;
		case "ArrowLeft":
		case "ArrowRight":
			event.preventDefault();
			window.selection.stepCycle(event.code === "ArrowRight");
			break;
	}
});
setInterval(() => {
	window.sendMainMessage("save-state", {
		type,
		visualizer: renderer?.saveState()
	});
}, SAVE_PERIOD_MS);
var MockSelection = class {
	getMode() {
		throw new Error("Method not implemented.");
	}
	getHoveredTime() {
		throw new Error("Method not implemented.");
	}
	setHoveredTime(value) {
		window.sendMainMessage("call-selection-setter", {
			name: "setHoveredTime",
			args: [value]
		});
	}
	getSelectedTime() {
		throw new Error("Method not implemented.");
	}
	setSelectedTime(time) {
		window.sendMainMessage("call-selection-setter", {
			name: "setSelectedTime",
			args: [time]
		});
	}
	goIdle() {
		window.sendMainMessage("call-selection-setter", {
			name: "goIdle",
			args: []
		});
	}
	play() {
		window.sendMainMessage("call-selection-setter", {
			name: "play",
			args: []
		});
	}
	pause() {
		window.sendMainMessage("call-selection-setter", {
			name: "pause",
			args: []
		});
	}
	togglePlayback() {
		window.sendMainMessage("call-selection-setter", {
			name: "togglePlayback",
			args: []
		});
	}
	lock() {
		window.sendMainMessage("call-selection-setter", {
			name: "lock",
			args: []
		});
	}
	unlock() {
		window.sendMainMessage("call-selection-setter", {
			name: "unlock",
			args: []
		});
	}
	toggleLock() {
		window.sendMainMessage("call-selection-setter", {
			name: "toggleLock",
			args: []
		});
	}
	stepCycle(isForward) {
		window.sendMainMessage("call-selection-setter", {
			name: "stepCycle",
			args: [isForward]
		});
	}
	setLiveConnected(timeSupplier) {
		throw new Error("Method not implemented.");
	}
	setLiveDisconnected() {
		throw new Error("Method not implemented.");
	}
	getCurrentLiveTime() {
		throw new Error("Method not implemented.");
	}
	getRenderTime() {
		throw new Error("Method not implemented.");
	}
	setPlaybackSpeed(speed) {
		throw new Error("Method not implemented.");
	}
	setPlaybackLooping(looping) {
		throw new Error("Method not implemented.");
	}
	setGrabZoomRange(range) {
		window.sendMainMessage("call-selection-setter", {
			name: "setGrabZoomRange",
			args: [range]
		});
	}
	getGrabZoomRange() {
		throw new Error("Method not implemented.");
	}
	finishGrabZoom() {
		window.sendMainMessage("call-selection-setter", { name: "finishGrabZoom" });
	}
	getTimelineRange() {
		throw new Error("Method not implemented.");
	}
	getTimelineIsMaxZoom() {
		throw new Error("Method not implemented.");
	}
	setTimelineRange(range, lockMaxZoom) {
		throw new Error("Method not implemented.");
	}
	applyTimelineScroll(dx, dy, widthPixels) {
		window.sendMainMessage("call-selection-setter", {
			name: "applyTimelineScroll",
			args: [
				dx,
				dy,
				widthPixels
			]
		});
	}
};
window.selection = new MockSelection();
//#endregion
