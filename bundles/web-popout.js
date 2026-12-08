// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { c as closeMenu, l as initMenus, n as initPopups, r as openPopupWindow, t as closePopupWindow, u as openMenu } from "./chunk/popups-33dvtVr0.js";
//#region web/src/popout/popout.ts
const APP_ROOT = location.pathname.replace(/www\/[^/]*$/, "");
const HOST_POLL_MS = 1e3;
const HOST_WAIT_MS = 2e4;
window.__solversScopePopOut = {
	uuid: null,
	started: false,
	openMenu(rect, items) {
		openMenu(rect, items);
	},
	closeMenu() {
		closeMenu();
	},
	openValuePopup: ((path, size, initial, onResult) => {
		openPopupWindow(APP_ROOT + path, size, "pixels", (message) => {
			closePopupWindow();
			onResult(message);
		}).then((port) => port.postMessage(initial));
	})
};
let host = null;
let hostMissingSince = null;
function watchHost() {
	const opener = window.opener;
	if (opener === null || opener.closed) {
		window.close();
		return;
	}
	let current;
	try {
		current = opener.__solversScopeHost ?? null;
	} catch {
		window.close();
		return;
	}
	if (current === null) {
		hostMissingSince ??= Date.now();
		if (Date.now() - hostMissingSince > HOST_WAIT_MS) window.close();
		return;
	}
	hostMissingSince = null;
	if (current !== host) {
		host = current;
		try {
			current.popOutReady?.(window);
		} catch (error) {
			console.error("Could not connect the pop-out", error);
		}
	}
}
function element(tag, className, hidden = false) {
	const result = document.createElement(tag);
	result.className = className;
	result.hidden = hidden;
	return result;
}
document.addEventListener("DOMContentLoaded", () => {
	for (const sheet of [
		"popups.css",
		"menus.css",
		"popout.css"
	]) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = APP_ROOT + "web/" + sheet;
		document.head.appendChild(link);
	}
	const anchor = element("div", "menu-anchor");
	const block = element("div", "pointer-block", true);
	const backdrop = element("div", "popup-backdrop", true);
	const frame = element("iframe", "popup-frame", true);
	document.body.append(anchor, block, backdrop, frame);
	initMenus(anchor, block);
	initPopups(document.body, frame, backdrop, () => false);
	window.addEventListener("contextmenu", (event) => {
		const target = event.target;
		if (target?.tagName !== "INPUT" && target?.tagName !== "TEXTAREA") event.preventDefault();
	});
	watchHost();
	window.setInterval(watchHost, HOST_POLL_MS);
});
//#endregion
