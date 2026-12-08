// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { i as __toESM, t as __commonJSMin } from "./chunk-jud_IU-b.js";
//#endregion
//#region node_modules/tiny-popup-menu/lib/tiny-popup-menu.js
var import_tiny_emitter = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	function E() {}
	E.prototype = {
		on: function(name, callback, ctx) {
			var e = this.e || (this.e = {});
			(e[name] || (e[name] = [])).push({
				fn: callback,
				ctx
			});
			return this;
		},
		once: function(name, callback, ctx) {
			var self = this;
			function listener() {
				self.off(name, listener);
				callback.apply(ctx, arguments);
			}
			listener._ = callback;
			return this.on(name, listener, ctx);
		},
		emit: function(name) {
			var data = [].slice.call(arguments, 1);
			var evtArr = ((this.e || (this.e = {}))[name] || []).slice();
			var i = 0;
			var len = evtArr.length;
			for (; i < len; i++) evtArr[i].fn.apply(evtArr[i].ctx, data);
			return this;
		},
		off: function(name, callback) {
			var e = this.e || (this.e = {});
			var evts = e[name];
			var liveEvents = [];
			if (evts && callback) {
				for (var i = 0, len = evts.length; i < len; i++) if (evts[i].fn !== callback && evts[i].fn._ !== callback) liveEvents.push(evts[i]);
			}
			liveEvents.length ? e[name] = liveEvents : delete e[name];
			return this;
		}
	};
	module.exports = E;
	module.exports.TinyEmitter = E;
})))(), 1);
/*!
* tiny-popup-menu - v1.0.10
* https://github.com/GastonZalba/tiny-popup-menu#readme
* Built: Sat Aug 03 2024 15:18:36 GMT-0300 (Argentina Standard Time)
*/
function createElement(tagName, attrs = {}, ...children) {
	if (typeof tagName === "function") return tagName(attrs, children);
	const elem = tagName === null ? new DocumentFragment() : document.createElement(tagName);
	Object.entries(attrs || {}).forEach(([name, value]) => {
		if (value !== null && value !== void 0) if (name.startsWith("on") && name.toLowerCase() in window) elem.addEventListener(name.toLowerCase().substr(2), value);
		else if (name === "className") elem.setAttribute("class", value.toString());
		else if (name === "htmlFor") elem.setAttribute("for", value.toString());
		else elem.setAttribute(name, value.toString());
	});
	for (const child of children) {
		if (!child) continue;
		if (Array.isArray(child)) elem.append(...child);
		else if (child.nodeType === void 0) elem.innerHTML += child;
		else elem.appendChild(child);
	}
	return elem;
}
var Position;
(function(Position) {
	Position["Top"] = "top";
	Position["Bottom"] = "bottom";
})(Position || (Position = {}));
var SubmenuPosition;
(function(SubmenuPosition) {
	SubmenuPosition["Left"] = "left";
	SubmenuPosition["Right"] = "right";
})(SubmenuPosition || (SubmenuPosition = {}));
const defaultOptions = {
	position: Position.Bottom,
	className: "",
	autoClose: true,
	arrow: true,
	margin: void 0,
	offset: {
		x: 0,
		y: 0
	},
	menuItems: [],
	stopClick: true
};
function arrowLeft() {
	return new DOMParser().parseFromString("<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"768\" height=\"768\" viewBox=\"0 0 768 768\">\r\n<path d=\"M493.5 531l-45 45-192-192 192-192 45 45-147 147z\"></path>\r\n</svg>\r\n", "image/svg+xml").firstChild;
}
function arrowRight() {
	return new DOMParser().parseFromString("<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"768\" height=\"768\" viewBox=\"0 0 768 768\">\r\n<path d=\"M274.5 531l147-147-147-147 45-45 192 192-192 192z\"></path>\r\n</svg>\r\n", "image/svg+xml").firstChild;
}
const ID = "popup-menu";
const CLASS_CONTAINER = "popup-menu--container";
const CLASS_OPEN = "popup-menu--active";
const CLASS_SHOW_ARROW = "popup-menu--show-arrow";
const CLASS_SHOW_ARROW_TOP = "popup-menu--show-arrow-top";
const CLASS_SHOW_ARROW_BOTTOM = "popup-menu--show-arrow-bottom";
const CLASS_SUBMENU_ARROW = "popup-menu--submenu-arrow";
const CLASS_SUBMENU_CONTENT = "popup-menu--submenu-content";
const CLASS_ITEM_SEPARATOR = "popup-menu--item-separator";
let instances = 1;
const deepObjectAssign = (target, ...sources) => {
	sources.forEach((source) => {
		Object.keys(source).forEach((key) => {
			const s_val = source[key];
			const t_val = target[key];
			target[key] = t_val && s_val && typeof t_val === "object" && typeof s_val === "object" && !Array.isArray(t_val) ? deepObjectAssign(t_val, s_val) : s_val;
		});
	});
	return target;
};
var TinyPopupMenu = class extends import_tiny_emitter.TinyEmitter {
	constructor(options = null) {
		super();
		this._isOpen = false;
		this._containerMenu = createElement("div", { id: `${ID}-${instances}` });
		this._instanceOptions = options;
		instances++;
	}
	open(options) {
		this._options = this._parseOptions(options);
		if (this.isOpen()) {
			this.close();
			if (options.event.currentTarget === this._toggler) {
				if (this._options.stopClick) {
					options.event.preventDefault();
					options.event.stopPropagation();
				}
				return;
			}
		}
		const { event, menuItems, autoClose, stopClick } = this._options;
		this._toggler = event.currentTarget;
		let hasSubmenu = false;
		this._menuItemsList = menuItems.map((item) => {
			if (item === "-") return createElement("span", { className: CLASS_ITEM_SEPARATOR });
			else if ("items" in item) {
				hasSubmenu = true;
				return this._processSubMenu(item, autoClose);
			} else return this._processMenuItem(item, autoClose);
		});
		this._isOpen = true;
		this.updatePosition();
		if (hasSubmenu) this._updateSubmenusPosition();
		setTimeout(() => {
			this.addEventListeners();
		});
		this.emit("open");
		if (stopClick) {
			event.preventDefault();
			event.stopPropagation();
		}
	}
	close() {
		if (!this.isOpen()) return;
		this._containerMenu.innerHTML = "";
		this._containerMenu.remove();
		this._toggler.classList.remove(CLASS_OPEN);
		this.removeEventListeners();
		this._isOpen = false;
		this.emit("close");
	}
	updatePosition(silent = true) {
		const evaluatePosition = () => {
			if (position === Position.Top) {
				if (togglerPosition.top - menuHeight - offsetTop - margin <= 0) return Position.Bottom;
			} else if (position === Position.Bottom) {
				if (togglerPosition.top + menuHeight + offsetTop + togglerHeight + margin >= document.documentElement.offsetHeight) return Position.Top;
			}
			return position;
		};
		if (!this.isOpen()) return;
		const { offset, className, arrow, position, margin } = this._options;
		this._containerMenu.style.position = "fixed";
		this._containerMenu.className = className;
		this._containerMenu.classList.add(ID);
		if (arrow) this._containerMenu.classList.add(CLASS_SHOW_ARROW);
		this._containerMenu.innerHTML = "";
		this._containerMenu.append(createElement("div", { className: CLASS_CONTAINER }, ...this._menuItemsList));
		document.body.append(this._containerMenu);
		const togglerPosition = this._toggler.getBoundingClientRect();
		const togglerHeight = this._toggler.offsetHeight;
		const togglerWidth = this._toggler.offsetWidth;
		const offsetLeft = (offset === null || offset === void 0 ? void 0 : offset.x) || 0;
		const offsetTop = (offset === null || offset === void 0 ? void 0 : offset.y) || 0;
		const menuHeight = this._containerMenu.offsetHeight;
		const menuWidth = this._containerMenu.offsetWidth;
		const finalPosition = evaluatePosition();
		let compensateMenuHeight = 0;
		switch (finalPosition) {
			case Position.Bottom:
				compensateMenuHeight = offsetTop + togglerHeight + margin;
				break;
			case Position.Top:
				compensateMenuHeight = -menuHeight - margin;
				break;
		}
		const compensateMenuWidthToCenter = -menuWidth / 2 + togglerWidth / 2;
		const windowWidth = window.innerWidth;
		const calcualteLeft = togglerPosition.left + offsetLeft + compensateMenuWidthToCenter;
		let adjustX = 0;
		if (calcualteLeft < 0) adjustX = 0 - calcualteLeft + margin;
		else if (calcualteLeft + menuWidth > windowWidth) adjustX = windowWidth - (calcualteLeft + menuWidth) - margin;
		this._containerMenu.style.left = calcualteLeft + adjustX + "px";
		this._containerMenu.style.top = togglerPosition.top + compensateMenuHeight + "px";
		this._toggler.classList.add(CLASS_OPEN);
		if (arrow) {
			const arrowWidth = 8;
			const extraMargin = 3;
			if (adjustX > 0) adjustX = Math.min(menuWidth / 2 - arrowWidth - extraMargin, adjustX);
			else adjustX = Math.max(-(menuWidth / 2 - 22), adjustX);
			this._containerMenu.style.setProperty("--ofx", `${adjustX + arrowWidth}px`);
			this._evaluateArrowPosition(finalPosition);
		}
		if (!silent) this.emit("updateposition");
	}
	addToggler(el, options = {}, type = "click") {
		if (type === "contextmenu") el.addEventListener("contextmenu", (event) => this.open(Object.assign(Object.assign({}, options), { event })));
		else el.addEventListener("click", (event) => this.open(Object.assign(Object.assign({}, options), { event })));
	}
	isOpen() {
		return this._isOpen;
	}
	_parseOptions(options) {
		const mergedOptions = deepObjectAssign({}, defaultOptions, this._instanceOptions || {}, options || {});
		if (mergedOptions.margin === void 0) mergedOptions.margin = ("arrow" in mergedOptions ? mergedOptions.arrow : true) ? 10 : 2;
		return mergedOptions;
	}
	_processSubMenu(submenu, autoClose) {
		return createElement("div", {
			className: "popup-menu--submenu " + (submenu.className || ""),
			id: submenu.id,
			style: submenu.style,
			"data-position": submenu.position || SubmenuPosition.Right
		}, createElement("span", null, submenu.content), createElement("div", { className: CLASS_SUBMENU_ARROW }), createElement("div", { className: CLASS_SUBMENU_CONTENT }, submenu.items.map((item) => this._processMenuItem(item, autoClose))));
	}
	_processMenuItem(item, autoClose) {
		return createElement("div", {
			className: "popup-menu--item " + (item.className || ""),
			onClick: item.callback ? (event) => {
				item.callback(event);
				if (autoClose) this.close();
			} : null,
			id: item.id,
			style: item.style
		}, item.content);
	}
	_updateSubmenusPosition() {
		this._containerMenu.querySelectorAll(".popup-menu--submenu").forEach((submenu) => {
			const position = submenu.dataset.position;
			const submenuContent = submenu.querySelector(".popup-menu--submenu-content");
			const submenuPosition = submenuContent.getBoundingClientRect();
			const submenuWidth = submenuContent.offsetWidth;
			const evaluatePosition = () => {
				if (position === SubmenuPosition.Left) {
					if (submenuPosition.right - submenuWidth <= 0) return SubmenuPosition.Right;
				} else if (position === SubmenuPosition.Right) {
					if (submenuPosition.right + submenuWidth >= document.documentElement.offsetWidth) return SubmenuPosition.Left;
				}
				return position;
			};
			const calculatedPosition = evaluatePosition();
			submenu.classList.add("popup-menu--submenu-" + calculatedPosition);
			const submenuArrow = submenu.querySelector(".popup-menu--submenu-arrow");
			submenuArrow.innerHTML = "";
			if (calculatedPosition === SubmenuPosition.Left) submenuArrow.append(arrowLeft());
			else if (position === SubmenuPosition.Right) submenuArrow.append(arrowRight());
		});
	}
	_evaluateArrowPosition(position) {
		let arrowPositionClass = "";
		switch (position) {
			case Position.Bottom:
				arrowPositionClass = CLASS_SHOW_ARROW_TOP;
				break;
			case Position.Top:
				arrowPositionClass = CLASS_SHOW_ARROW_BOTTOM;
				break;
		}
		this._containerMenu.classList.add(arrowPositionClass);
	}
	addEventListeners() {
		this._closeListener = (evt) => {
			if (!this._containerMenu.contains(evt.target)) this.close();
		};
		this._resizeListener = () => {
			if (this.isOpen()) this.updatePosition(false);
		};
		this._scrollListener = (evt) => {
			if (this.isOpen() && evt.target.contains(this._toggler)) this.updatePosition(false);
		};
		document.addEventListener("click", this._closeListener);
		window.addEventListener("resize", this._resizeListener);
		window.addEventListener("scroll", this._scrollListener, true);
	}
	removeEventListeners() {
		document.removeEventListener("click", this._closeListener);
		window.removeEventListener("resize", this._resizeListener);
		window.removeEventListener("scroll", this._scrollListener);
	}
};
//#endregion
//#region web/src/host/menu.ts
const popupMenu = new TinyPopupMenu();
let menuAnchor;
let pointerBlock;
let onCloseListeners = [];
function initMenus(anchor, block) {
	menuAnchor = anchor;
	pointerBlock = block;
	pointerBlock.addEventListener("click", () => popupMenu.close());
	window.addEventListener("resize", () => popupMenu.close());
	popupMenu.on("open", () => {
		pointerBlock.hidden = false;
	});
	popupMenu.on("close", () => {
		pointerBlock.hidden = true;
		const listeners = onCloseListeners;
		onCloseListeners = [];
		listeners.forEach((listener) => listener());
	});
}
function openMenu(rect, items, offset = {
	x: 0,
	y: 0
}) {
	items = escapeMenu(items);
	const x = rect.x + offset.x;
	const y = rect.y + offset.y;
	menuAnchor.style.left = x + "px";
	menuAnchor.style.top = y + "px";
	menuAnchor.style.width = rect.width + "px";
	menuAnchor.style.height = rect.height + "px";
	menuAnchor.onclick = (event) => {
		popupMenu.open({
			event,
			position: y + rect.height / 2 > window.innerHeight / 2 ? "top" : "bottom",
			menuItems: items
		});
	};
	menuAnchor.click();
}
function escapeHtml(text) {
	return text.replace(/[&<>"']/g, (char) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[char]);
}
function escapeMenu(items) {
	return items.map((item) => {
		if (item === "-") return item;
		const copy = { ...item };
		if (typeof copy.content === "string") copy.content = escapeHtml(copy.content);
		if ("items" in item && Array.isArray(item.items)) copy.items = escapeMenu(item.items);
		return copy;
	});
}
function closeMenu() {
	popupMenu.close();
}
function checked(label, isChecked) {
	return (isChecked ? "✔ " : "") + label;
}
function withShortcut(label, shortcut) {
	return shortcut ? `${label} (${shortcut})` : label;
}
const MODIFIER = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
const ALT = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌥" : "Alt";
//#endregion
//#region web/src/host/build.ts
const stamped = document.querySelector("meta[name=\"solversscope-build\"]")?.content ?? new URLSearchParams(location.search).get("ssbuild") ?? "";
const WEB_BUILD = /^[0-9a-f]{16}$/.test(stamped) ? stamped : "";
function withBuild(path) {
	if (WEB_BUILD === "") return path;
	const hashIndex = path.indexOf("#");
	const base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
	const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
	return base + (base.includes("?") ? "&" : "?") + "ssbuild=" + WEB_BUILD + hash;
}
//#endregion
//#region web/src/host/popups.ts
let hubFrame;
let popupFrame;
let backdrop;
let popupRequiresForceClose = false;
let currentPort = null;
let onCloseCallback = null;
let keydownHandler = () => false;
function initPopups(hub, popup, popupBackdrop, keydown) {
	hubFrame = hub;
	popupFrame = popup;
	backdrop = popupBackdrop;
	keydownHandler = keydown;
	backdrop.addEventListener("mousedown", () => closePopupWindow());
}
function openPopupWindow(path, size, type, messageCallback, options = {}) {
	closePopupWindow(true);
	return new Promise((resolve) => {
		popupRequiresForceClose = options.requireForceClose ?? false;
		onCloseCallback = options.onClose ?? null;
		if (type === "pixels") {
			popupFrame.style.width = `min(${size[0]}px, calc(100vw - 16px))`;
			popupFrame.style.height = `min(${size[1]}px, calc(100vh - 16px))`;
		} else {
			popupFrame.style.width = `max(min(${size[0]}vw, calc(100vw - 16px)), min(320px, calc(100vw - 16px)))`;
			popupFrame.style.height = `max(min(${size[1]}vh, calc(100vh - 16px)), min(360px, calc(100vh - 16px)))`;
		}
		popupFrame.onload = () => {
			if (popupFrame.src === "about:blank" || popupFrame.contentWindow === null) return;
			popupFrame.hidden = false;
			backdrop.hidden = false;
			hubFrame.classList.add("background");
			const channel = new MessageChannel();
			popupFrame.contentWindow.postMessage("port", location.origin, [channel.port1]);
			if (messageCallback !== void 0) channel.port2.addEventListener("message", (event) => messageCallback(event.data, channel.port2));
			channel.port2.start();
			currentPort = channel.port2;
			resolve(channel.port2);
			popupFrame.contentWindow.addEventListener("keydown", (event) => {
				if (event.code === "Escape" && !popupRequiresForceClose) closePopupWindow();
				else keydownHandler(event);
			}, { capture: true });
			popupFrame.contentWindow.addEventListener("contextmenu", (event) => {
				const target = event.target;
				if (target?.tagName !== "INPUT" && target?.tagName !== "TEXTAREA") event.preventDefault();
			});
			popupFrame.contentWindow.focus();
		};
		popupFrame.src = withBuild(path);
	});
}
function closePopupWindow(forceClose = false) {
	if (!popupFrame || popupFrame.hidden) return;
	if (popupRequiresForceClose && !forceClose) return;
	popupFrame.onload = null;
	popupFrame.hidden = true;
	backdrop.hidden = true;
	popupFrame.src = "about:blank";
	hubFrame.classList.remove("background");
	currentPort?.close();
	currentPort = null;
	const callback = onCloseCallback;
	onCloseCallback = null;
	callback?.();
	window.focus();
}
//#endregion
export { ALT as a, closeMenu as c, withShortcut as d, withBuild as i, initMenus as l, initPopups as n, MODIFIER as o, openPopupWindow as r, checked as s, closePopupWindow as t, openMenu as u };
