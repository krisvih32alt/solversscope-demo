// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { a as IS_LITE } from "./buildConstants-D3_xkFkO.js";
import { n as LineGraphFilter_default, t as Units } from "./units-BF5kJkqA.js";
import { C as wrapRadians, S as upperBound, _ as scaleValue, b as shiftColor, c as cleanFloat, d as formatTimeWithMS, g as lowerBound, l as createUUID, n as arraysEqual, r as calcAxisStepSize, s as clampValue, t as ValueScaler, x as transformPx } from "./util-BgHlotQN.js";
import { t as LoggableType_default } from "./LoggableType-BV8Cdsj1.js";
import { T as getLogValueText } from "./RobotState-C9l7ZUc7.js";
import { t as Field2dCameraMode } from "./Field2dCameraMode-alg72JTJ.js";
import { i as ensureThemeContrast, t as GraphColors } from "./Colors-B1I1agdB.js";
import { a as themeColor, n as Heatmap, t as Field3dRendererImpl } from "./Field3dRendererImpl-GOlntsWD.js";
import { n as describeMouthOffset, r as describeTune } from "./AutoShotCheck-enl97iRb.js";
//#region src/shared/Selection.ts
var SelectionMode;
(function(SelectionMode) {
	SelectionMode[SelectionMode["Idle"] = 0] = "Idle";
	SelectionMode[SelectionMode["Static"] = 1] = "Static";
	SelectionMode[SelectionMode["Playback"] = 2] = "Playback";
	SelectionMode[SelectionMode["Locked"] = 3] = "Locked";
})(SelectionMode || (SelectionMode = {}));
//#endregion
//#region src/shared/renderers/AutoCheckRenderer.ts
function pct$1(x) {
	return isFinite(x) ? Math.round(x * 100) + "%" : "—";
}
var AutoCheckRenderer = class {
	STATUS;
	CARDS;
	DIST;
	ERRORS;
	TABLE;
	EMPTY;
	lastKey = "";
	constructor(root) {
		const q = (cls) => root.getElementsByClassName(cls)[0];
		this.STATUS = q("autocheck-status");
		this.CARDS = q("autocheck-cards");
		this.DIST = q("autocheck-dist");
		this.ERRORS = q("autocheck-errors");
		this.TABLE = q("autocheck-table");
		this.EMPTY = q("autocheck-empty");
	}
	saveState() {
		return null;
	}
	restoreState() {}
	getAspectRatio() {
		return null;
	}
	render(command) {
		if (command === null || command === void 0) return;
		const key = JSON.stringify([
			command.status,
			command.result?.durationMs,
			command.result?.expectedIn,
			command.spinLabel,
			command.match
		]);
		if (key === this.lastKey) return;
		this.lastKey = key;
		this.STATUS.textContent = command.status.text;
		this.STATUS.className = "autocheck-status shotlab-status " + command.status.kind;
		const r = command.result;
		this.EMPTY.hidden = r !== null;
		this.CARDS.replaceChildren();
		this.DIST.replaceChildren();
		this.TABLE.replaceChildren();
		this.ERRORS.textContent = "";
		if (r === null) return;
		const n = r.shots.length;
		const card = (label, value, detail, kind = "") => {
			const el = document.createElement("div");
			el.className = "shotlab-card " + kind;
			const l = document.createElement("div");
			l.className = "label";
			l.textContent = label;
			const v = document.createElement("div");
			v.className = "value";
			v.textContent = value;
			const d = document.createElement("div");
			d.className = "detail";
			d.textContent = detail;
			el.append(l, v, d);
			this.CARDS.appendChild(el);
		};
		card("Robot-code sim", r.robotSimIn + " / " + n, "perfect robot, as logged");
		card("Re-flown, no spin", r.noSpinIn + " / " + n, "SolversScope physics, drag only");
		card("With Magnus", r.spinIn + " / " + n, command.spinLabel, r.spinIn < r.noSpinIn ? "bad" : r.spinIn > r.noSpinIn ? "good" : "");
		card("With match error", r.expectedIn.toFixed(1) + " / " + n, "expected · 90% range " + r.range90[0] + "–" + r.range90[1], r.expectedIn >= .85 * n ? "good" : r.expectedIn < .6 * n ? "bad" : "");
		if (command.match) {
			const m = command.match;
			card("This random match", m.inCount + " / " + m.total, m.missed.length === 0 ? "every shot went in this time · 🎲 to roll another" : "missed #" + m.missed.join(", #") + " · red trails on the 3D field", m.missed.length === 0 ? "good" : "");
		}
		if (r.tunedExpectedIn > r.expectedIn + .05) card("With tuned speeds", r.tunedExpectedIn.toFixed(1) + " / " + n, "+" + (r.tunedExpectedIn - r.expectedIn).toFixed(1) + " · each shot centered in the mouth (Tune column)", "good");
		const peak = Math.max(...r.distribution);
		const title = document.createElement("div");
		title.className = "autocheck-dist-title";
		title.textContent = "POLLEN in, with match error";
		this.DIST.appendChild(title);
		const bars = document.createElement("div");
		bars.className = "autocheck-bars";
		r.distribution.forEach((p, k) => {
			const col = document.createElement("div");
			col.className = "autocheck-bar";
			col.title = k + " in: " + (p * 100).toFixed(1) + "%";
			const fill = document.createElement("div");
			fill.className = "fill" + (k >= r.range90[0] && k <= r.range90[1] ? " in-range" : "");
			fill.style.height = (peak > 0 ? p / peak * 100 : 0).toFixed(1) + "%";
			const label = document.createElement("div");
			label.className = "k";
			label.textContent = String(k);
			col.append(fill, label);
			bars.appendChild(col);
		});
		this.DIST.appendChild(bars);
		this.ERRORS.textContent = "Error sources (from Shot Lab): " + (command.errorSources.length > 0 ? command.errorSources.join(" · ") : "none");
		const crossing = r.shots.filter((s) => isFinite(s.mouthOffset));
		const tuned = r.shots.filter((s) => isFinite(s.tunedExitSpeed));
		if (crossing.length > 0 && tuned.length > 0 && r.tunedExpectedIn > r.expectedIn + .05) {
			const avgOffset = crossing.reduce((a, s) => a + s.mouthOffset, 0) / crossing.length;
			const avgChange = tuned.reduce((a, s) => a + (s.tunedExitSpeed - s.exitSpeed) / s.exitSpeed, 0) / tuned.length;
			const low = crossing.filter((s) => s.mouthOffset < 0).length;
			const where = low === crossing.length ? "All " + low + " shots cross the mouth low" : low === 0 ? "All " + crossing.length + " shots cross the mouth high" : low + " of " + crossing.length + " shots cross the mouth low";
			const hint = document.createElement("div");
			hint.className = "autocheck-hint";
			hint.textContent = where + " (average " + (avgOffset >= 0 ? "+" : "") + (avgOffset * 100).toFixed(1) + " cm from the middle). Exit speed " + (avgChange >= 0 ? "+" : "") + (avgChange * 100).toFixed(1) + "% on average centers them: " + r.expectedIn.toFixed(1) + " → " + r.tunedExpectedIn.toFixed(1) + " expected with match error.";
			this.TABLE.appendChild(hint);
		}
		const table = document.createElement("table");
		table.className = "autocheck-shots";
		const head = table.createTHead().insertRow();
		[
			"#",
			"Time",
			"CELL",
			"Exit",
			"Angle",
			"Robot",
			"Robot sim",
			"No spin",
			"Magnus",
			"Spin moves it (up the mouth)",
			"Crosses the mouth",
			"Chance in",
			"Tune"
		].forEach((h) => {
			const th = document.createElement("th");
			th.textContent = h;
			head.appendChild(th);
		});
		const body = table.createTBody();
		r.shots.forEach((s, i) => {
			const row = body.insertRow();
			[
				String(i + 1),
				s.shot.time.toFixed(2) + " s",
				s.shot.cell === null ? "—" : s.shot.cell.alliance + " " + s.shot.cell.hiveCell,
				s.exitSpeed.toFixed(2) + " m/s",
				s.elevationDeg.toFixed(1) + "°",
				Math.hypot(...s.shot.robotVelocity).toFixed(2) + " m/s",
				s.shot.robotSimResult.toUpperCase(),
				s.noSpinHit ? "IN" : "MISS",
				s.spinHit ? "IN" : "MISS",
				isFinite(s.magnusShift) ? (s.magnusShift >= 0 ? "+" : "") + (s.magnusShift * 100).toFixed(1) + " cm" : "—",
				describeMouthOffset(s.mouthOffset, s.mouthHalfHeight)
			].forEach((c, j) => {
				const td = row.insertCell();
				td.textContent = c;
				if (j >= 6 && j <= 8) td.className = c === "IN" ? "in" : c === "MISS" ? "miss" : "";
			});
			const chance = row.insertCell();
			const bar = document.createElement("div");
			bar.className = "shotlab-bar";
			const fill = document.createElement("div");
			fill.style.width = (isFinite(s.pIn) ? s.pIn * 100 : 0).toFixed(1) + "%";
			bar.appendChild(fill);
			const text = document.createElement("span");
			text.textContent = pct$1(s.pIn);
			chance.append(bar, text);
			const tune = row.insertCell();
			tune.textContent = describeTune(s.exitSpeed, s.tunedExitSpeed, s.pIn, s.tunedPIn);
			tune.className = tune.textContent.includes("→") ? "tune" : "";
		});
		this.TABLE.appendChild(table);
	}
};
//#endregion
//#region src/shared/renderers/Field3dRenderer.ts
var Field3dRenderer = class Field3dRenderer {
	CANVAS;
	CANVAS_CONTAINER;
	ALERT;
	SPINNER;
	implementation = null;
	lastMode = null;
	lastUseAA = true;
	stateRestoreCache = null;
	scoreHud = null;
	scoreToggle = null;
	scoreClose = null;
	lastScoreHtml = "";
	static scoreOwner = null;
	static scoreCollapsed = false;
	constructor(root) {
		this.CANVAS = root.getElementsByClassName("field-3d-canvas")[0];
		this.CANVAS_CONTAINER = root.getElementsByClassName("field-3d-canvas-container")[0];
		this.ALERT = root.getElementsByClassName("field-3d-alert")[0];
		this.SPINNER = root.getElementsByClassName("spinner-cubes-container")[0];
		this.updateImplementation();
	}
	saveState() {
		return this.implementation === null ? null : this.implementation.saveState();
	}
	restoreState(state) {
		if (state !== null) if (this.implementation === null) this.stateRestoreCache = state;
		else this.implementation.restoreState(state);
	}
	set3DCamera(index) {
		this.implementation?.set3DCamera(index);
	}
	lookThroughCinematicPose(position, rotation, fov) {
		return this.implementation?.lookThroughCinematicPose(position, rotation, fov);
	}
	debugPrimaryRobot() {
		return this.implementation?.debugPrimaryRobot();
	}
	setFov(fov) {
		this.implementation?.setFov(fov);
	}
	updateImplementation() {
		let mode = null;
		if (window.preferences) if (window.isBattery && window.preferences.field3dModeBattery !== "") mode = window.preferences.field3dModeBattery;
		else mode = window.preferences.field3dModeAc;
		let useAA = true;
		if (window.preferences) useAA = window.preferences.field3dAntialiasing;
		if ((mode !== this.lastMode || useAA != this.lastUseAA) && mode !== null) {
			this.lastMode = mode;
			this.lastUseAA = useAA;
			let state = null;
			if (this.implementation !== null) {
				state = this.implementation.saveState();
				this.implementation.stop();
			}
			{
				let newCanvas = document.createElement("canvas");
				this.CANVAS.classList.forEach((className) => {
					newCanvas.classList.add(className);
				});
				newCanvas.id = this.CANVAS.id;
				this.CANVAS.replaceWith(newCanvas);
				this.CANVAS = newCanvas;
			}
			this.implementation = new Field3dRendererImpl(mode, useAA, this.CANVAS, this.CANVAS_CONTAINER, this.ALERT, this.SPINNER);
			if (this.stateRestoreCache !== null) {
				this.implementation.restoreState(this.stateRestoreCache);
				this.stateRestoreCache = null;
			} else if (state !== null) this.implementation.restoreState(state);
		}
	}
	getAspectRatio() {
		return this.implementation === null ? null : this.implementation.getAspectRatio();
	}
	render(command) {
		this.updateImplementation();
		this.implementation?.render(command);
		this.updateScoreHud(command.liveScore ?? null);
	}
	makeScoreDraggable(hud) {
		let drag = null;
		hud.addEventListener("pointerdown", (event) => {
			if (event.button !== 0) return;
			const box = hud.getBoundingClientRect();
			const parent = this.CANVAS_CONTAINER.getBoundingClientRect();
			hud.style.transform = "none";
			hud.style.left = box.left - parent.left + "px";
			hud.style.top = box.top - parent.top + "px";
			drag = {
				dx: event.clientX - box.left,
				dy: event.clientY - box.top
			};
			hud.setPointerCapture(event.pointerId);
			hud.classList.add("dragging");
			event.preventDefault();
			event.stopPropagation();
		});
		hud.addEventListener("pointermove", (event) => {
			if (drag === null) return;
			const parent = this.CANVAS_CONTAINER.getBoundingClientRect();
			const left = event.clientX - drag.dx - parent.left;
			const top = event.clientY - drag.dy - parent.top;
			hud.style.left = Math.max(0, Math.min(parent.width - hud.offsetWidth, left)) + "px";
			hud.style.top = Math.max(0, Math.min(parent.height - hud.offsetHeight, top)) + "px";
		});
		const end = () => {
			drag = null;
			hud.classList.remove("dragging");
		};
		hud.addEventListener("pointerup", end);
		hud.addEventListener("pointercancel", end);
		for (const type of [
			"mousedown",
			"wheel",
			"contextmenu"
		]) hud.addEventListener(type, (event) => event.stopPropagation());
	}
	updateScoreHud(score) {
		const owner = Field3dRenderer.scoreOwner;
		const now = performance.now();
		const otherHasIt = owner !== null && owner.renderer !== this && now - owner.lastSeen < 750;
		if (score === null || otherHasIt) {
			if (this.scoreHud !== null) this.scoreHud.hidden = true;
			if (this.scoreToggle !== null) this.scoreToggle.hidden = true;
			return;
		}
		Field3dRenderer.scoreOwner = {
			renderer: this,
			lastSeen: now
		};
		if (this.scoreHud === null || !this.CANVAS_CONTAINER.contains(this.scoreHud)) {
			this.scoreHud = document.createElement("div");
			this.scoreHud.className = "field-3d-score";
			this.CANVAS_CONTAINER.appendChild(this.scoreHud);
			this.scoreToggle = document.createElement("button");
			this.scoreToggle.className = "field-3d-score-toggle";
			this.scoreToggle.textContent = "Hide scoreboard";
			try {
				Field3dRenderer.scoreCollapsed = localStorage.getItem("solversScoreboardHidden") === "1";
			} catch {}
			this.scoreToggle.addEventListener("click", () => this.setScoreCollapsed(!Field3dRenderer.scoreCollapsed));
			this.scoreClose = document.createElement("button");
			this.scoreClose.className = "field-3d-score-close";
			this.scoreClose.textContent = "✕";
			this.scoreClose.title = "Hide scoreboard";
			this.scoreClose.addEventListener("pointerdown", (event) => event.stopPropagation());
			this.scoreClose.addEventListener("click", () => this.setScoreCollapsed(true));
			this.CANVAS_CONTAINER.appendChild(this.scoreToggle);
			this.makeScoreDraggable(this.scoreHud);
			this.lastScoreHtml = "";
			const hud = this.scoreHud;
			const art = new Image();
			art.onload = () => hud.classList.add("has-art");
			art.src = "textures/biobuzz-sign.webp";
		}
		this.scoreHud.hidden = false;
		this.scoreHud.classList.toggle("collapsed", Field3dRenderer.scoreCollapsed);
		if (this.scoreToggle !== null) {
			this.scoreToggle.hidden = false;
			this.scoreToggle.classList.toggle("needs-show", Field3dRenderer.scoreCollapsed);
			this.scoreToggle.textContent = Field3dRenderer.scoreCollapsed ? "Show scoreboard" : "Hide scoreboard";
		}
		const esc = (text) => text.replace(/[&<>"']/g, (c) => ({
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		})[c]);
		const ours = {
			leavePark: (score.leave ? 3 : 0) + (score.park ? 5 : 0),
			hive: score.tipPoints,
			flower: 0,
			garden: 0,
			foul: 0,
			total: score.total
		};
		const zero = {
			leavePark: 0,
			hive: 0,
			flower: 0,
			garden: 0,
			foul: 0,
			total: 0
		};
		const board = score.board;
		const red = board !== void 0 ? board.red : score.alliance === "red" ? ours : zero;
		const blue = board !== void 0 ? board.blue : score.alliance === "blue" ? ours : zero;
		const final = board !== void 0 ? board.final : score.final;
		const seconds = Math.ceil(Math.max(0, board !== void 0 ? board.clockSeconds : Math.min(30, 30 - score.elapsed)) - 1e-9);
		const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
		const winner = final ? red.total > blue.total ? "red" : blue.total > red.total ? "blue" : null : null;
		const row = (label, key, i) => `<div class="row r${i % 2}"><span class="b">${blue[key]}</span><span class="lbl">${label}</span><span class="r">${red[key]}</span></div>`;
		const team = (side) => {
			const total = side === "red" ? red.total : blue.total;
			const mark = winner === side ? "↑" : "-";
			if (board !== void 0) return `<div class="teams ${side}">${board.teams[side].map((name) => `<div class="team"><span class="num">${esc(name)}</span><span class="pts">${total} ${mark}</span></div>`).join("")}</div>`;
			return score.alliance === side ? `<div class="teams ${side}"><div class="team"><span class="num">23511</span><span class="pts">${ours.total} ${mark}</span></div></div>` : `<div class="teams ${side}"></div>`;
		};
		const html = `<div class="half blue"></div><div class="half red"></div><div class="top"><div class="logo l"><span class="fallback">FIRST<sup>®</sup> TECH CHALLENGE</span><span class="art ftc"></span></div><div class="title">${board !== void 0 ? esc(board.title) : score.final ? "AUTO Complete" : "AUTO"} · SolversScope Sim</div><div class="logo r"><span class="fallback"><span class="biobuzz">BIOBUZZ</span><span class="presented">PRESENTED BY <b>RTX</b></span></span><span class="art bb"></span></div></div><div class="blue big"><div class="name">Blue</div><div class="total">${blue.total}</div></div><div class="red big"><div class="name">Red</div><div class="total">${red.total}</div></div>` + (winner !== null ? `<div class="winner ${winner}${winner === "blue" ? " left" : ""}">WINNER 🏆</div>` : `<div class="winner empty"></div>`) + `<div class="table">` + row("LEAVE &amp; PARK", "leavePark", 0) + row("HIVE", "hive", 1) + row("FLOWER", "flower", 2) + row("GARDEN", "garden", 3) + row("FOUL", "foul", 4) + `</div>` + team("blue") + team("red") + `<div class="qr">Scan for detailed<br>results</div><div class="bottom"><div class="ftc"><span class="fallback">FIRST<br>TECH<br>CHALLENGE</span><span class="art ftc inv"></span></div><div class="clock">${clock}</div><div class="event">SolversScope · Seattle Solvers 23511</div></div>`;
		if (html !== this.lastScoreHtml) {
			this.scoreHud.innerHTML = html;
			this.lastScoreHtml = html;
			if (this.scoreClose !== null) this.scoreHud.appendChild(this.scoreClose);
		}
	}
	setScoreCollapsed(collapsed) {
		Field3dRenderer.scoreCollapsed = collapsed;
		this.scoreHud?.classList.toggle("collapsed", collapsed);
		this.scoreToggle?.classList.toggle("needs-show", collapsed);
		if (this.scoreToggle !== null) this.scoreToggle.textContent = collapsed ? "Show scoreboard" : "Hide scoreboard";
		try {
			localStorage.setItem("solversScoreboardHidden", collapsed ? "1" : "0");
		} catch {}
	}
};
//#endregion
//#region node_modules/ansi_up/ansi_up.js
var __makeTemplateObject = this && this.__makeTemplateObject || function(cooked, raw) {
	if (Object.defineProperty) Object.defineProperty(cooked, "raw", { value: raw });
	else cooked.raw = raw;
	return cooked;
};
var PacketKind;
(function(PacketKind) {
	PacketKind[PacketKind["EOS"] = 0] = "EOS";
	PacketKind[PacketKind["Text"] = 1] = "Text";
	PacketKind[PacketKind["Incomplete"] = 2] = "Incomplete";
	PacketKind[PacketKind["ESC"] = 3] = "ESC";
	PacketKind[PacketKind["Unknown"] = 4] = "Unknown";
	PacketKind[PacketKind["SGR"] = 5] = "SGR";
	PacketKind[PacketKind["OSCURL"] = 6] = "OSCURL";
})(PacketKind || (PacketKind = {}));
var AnsiUp = class {
	constructor() {
		this.VERSION = "6.0.6";
		this.setup_palettes();
		this._use_classes = false;
		this.bold = false;
		this.faint = false;
		this.italic = false;
		this.underline = false;
		this.fg = this.bg = null;
		this._buffer = "";
		this._url_allowlist = {
			"http": 1,
			"https": 1
		};
		this._escape_html = true;
		this.boldStyle = "font-weight:bold";
		this.faintStyle = "opacity:0.7";
		this.italicStyle = "font-style:italic";
		this.underlineStyle = "text-decoration:underline";
	}
	set use_classes(arg) {
		this._use_classes = arg;
	}
	get use_classes() {
		return this._use_classes;
	}
	set url_allowlist(arg) {
		this._url_allowlist = arg;
	}
	get url_allowlist() {
		return this._url_allowlist;
	}
	set escape_html(arg) {
		this._escape_html = arg;
	}
	get escape_html() {
		return this._escape_html;
	}
	set boldStyle(arg) {
		this._boldStyle = arg;
	}
	get boldStyle() {
		return this._boldStyle;
	}
	set faintStyle(arg) {
		this._faintStyle = arg;
	}
	get faintStyle() {
		return this._faintStyle;
	}
	set italicStyle(arg) {
		this._italicStyle = arg;
	}
	get italicStyle() {
		return this._italicStyle;
	}
	set underlineStyle(arg) {
		this._underlineStyle = arg;
	}
	get underlineStyle() {
		return this._underlineStyle;
	}
	setup_palettes() {
		this.ansi_colors = [[
			{
				rgb: [
					0,
					0,
					0
				],
				class_name: "ansi-black"
			},
			{
				rgb: [
					187,
					0,
					0
				],
				class_name: "ansi-red"
			},
			{
				rgb: [
					0,
					187,
					0
				],
				class_name: "ansi-green"
			},
			{
				rgb: [
					187,
					187,
					0
				],
				class_name: "ansi-yellow"
			},
			{
				rgb: [
					0,
					0,
					187
				],
				class_name: "ansi-blue"
			},
			{
				rgb: [
					187,
					0,
					187
				],
				class_name: "ansi-magenta"
			},
			{
				rgb: [
					0,
					187,
					187
				],
				class_name: "ansi-cyan"
			},
			{
				rgb: [
					255,
					255,
					255
				],
				class_name: "ansi-white"
			}
		], [
			{
				rgb: [
					85,
					85,
					85
				],
				class_name: "ansi-bright-black"
			},
			{
				rgb: [
					255,
					85,
					85
				],
				class_name: "ansi-bright-red"
			},
			{
				rgb: [
					0,
					255,
					0
				],
				class_name: "ansi-bright-green"
			},
			{
				rgb: [
					255,
					255,
					85
				],
				class_name: "ansi-bright-yellow"
			},
			{
				rgb: [
					85,
					85,
					255
				],
				class_name: "ansi-bright-blue"
			},
			{
				rgb: [
					255,
					85,
					255
				],
				class_name: "ansi-bright-magenta"
			},
			{
				rgb: [
					85,
					255,
					255
				],
				class_name: "ansi-bright-cyan"
			},
			{
				rgb: [
					255,
					255,
					255
				],
				class_name: "ansi-bright-white"
			}
		]];
		this.palette_256 = [];
		this.ansi_colors.forEach((palette) => {
			palette.forEach((rec) => {
				this.palette_256.push(rec);
			});
		});
		let levels = [
			0,
			95,
			135,
			175,
			215,
			255
		];
		for (let r = 0; r < 6; ++r) for (let g = 0; g < 6; ++g) for (let b = 0; b < 6; ++b) {
			let col = {
				rgb: [
					levels[r],
					levels[g],
					levels[b]
				],
				class_name: "truecolor"
			};
			this.palette_256.push(col);
		}
		let grey_level = 8;
		for (let i = 0; i < 24; ++i, grey_level += 10) {
			let gry = {
				rgb: [
					grey_level,
					grey_level,
					grey_level
				],
				class_name: "truecolor"
			};
			this.palette_256.push(gry);
		}
	}
	escape_txt_for_html(txt) {
		if (!this._escape_html) return txt;
		return txt.replace(/[&<>"']/gm, (str) => {
			if (str === "&") return "&amp;";
			if (str === "<") return "&lt;";
			if (str === ">") return "&gt;";
			if (str === "\"") return "&quot;";
			if (str === "'") return "&#x27;";
		});
	}
	append_buffer(txt) {
		var str = this._buffer + txt;
		this._buffer = str;
	}
	get_next_packet() {
		var pkt = {
			kind: PacketKind.EOS,
			text: "",
			url: ""
		};
		var len = this._buffer.length;
		if (len == 0) return pkt;
		var pos = this._buffer.indexOf("\x1B");
		if (pos == -1) {
			pkt.kind = PacketKind.Text;
			pkt.text = this._buffer;
			this._buffer = "";
			return pkt;
		}
		if (pos > 0) {
			pkt.kind = PacketKind.Text;
			pkt.text = this._buffer.slice(0, pos);
			this._buffer = this._buffer.slice(pos);
			return pkt;
		}
		if (pos == 0) {
			if (len < 3) {
				pkt.kind = PacketKind.Incomplete;
				return pkt;
			}
			var next_char = this._buffer.charAt(1);
			if (next_char != "[" && next_char != "]" && next_char != "(") {
				pkt.kind = PacketKind.ESC;
				pkt.text = this._buffer.slice(0, 1);
				this._buffer = this._buffer.slice(1);
				return pkt;
			}
			if (next_char == "[") {
				if (!this._csi_regex) this._csi_regex = rgx(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n                        ^                           # beginning of line\n                                                    #\n                                                    # First attempt\n                        (?:                         # legal sequence\n                          \x1B[                      # CSI\n                          ([<-?]?)              # private-mode char\n                          ([d;]*)                    # any digits or semicolons\n                          ([ -/]?               # an intermediate modifier\n                          [@-~])                # the command\n                        )\n                        |                           # alternate (second attempt)\n                        (?:                         # illegal sequence\n                          \x1B[                      # CSI\n                          [ -~]*                # anything legal\n                          ([\0-:])              # anything illegal\n                        )\n                    "], ["\n                        ^                           # beginning of line\n                                                    #\n                                                    # First attempt\n                        (?:                         # legal sequence\n                          \\x1b\\[                      # CSI\n                          ([\\x3c-\\x3f]?)              # private-mode char\n                          ([\\d;]*)                    # any digits or semicolons\n                          ([\\x20-\\x2f]?               # an intermediate modifier\n                          [\\x40-\\x7e])                # the command\n                        )\n                        |                           # alternate (second attempt)\n                        (?:                         # illegal sequence\n                          \\x1b\\[                      # CSI\n                          [\\x20-\\x7e]*                # anything legal\n                          ([\\x00-\\x1f:])              # anything illegal\n                        )\n                    "])));
				let match = this._buffer.match(this._csi_regex);
				if (match === null) {
					pkt.kind = PacketKind.Incomplete;
					return pkt;
				}
				if (match[4]) {
					pkt.kind = PacketKind.ESC;
					pkt.text = this._buffer.slice(0, 1);
					this._buffer = this._buffer.slice(1);
					return pkt;
				}
				if (match[1] != "" || match[3] != "m") pkt.kind = PacketKind.Unknown;
				else pkt.kind = PacketKind.SGR;
				pkt.text = match[2];
				var rpos = match[0].length;
				this._buffer = this._buffer.slice(rpos);
				return pkt;
			} else if (next_char == "]") {
				if (len < 4) {
					pkt.kind = PacketKind.Incomplete;
					return pkt;
				}
				if (this._buffer.charAt(2) != "8" || this._buffer.charAt(3) != ";") {
					pkt.kind = PacketKind.ESC;
					pkt.text = this._buffer.slice(0, 1);
					this._buffer = this._buffer.slice(1);
					return pkt;
				}
				if (!this._osc_st) this._osc_st = rgxG(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n                        (?:                         # legal sequence\n                          (\x1B\\)                    # ESC                           |                           # alternate\n                          (\x07)                      # BEL (what xterm did)\n                        )\n                        |                           # alternate (second attempt)\n                        (                           # illegal sequence\n                          [\0-]                 # anything illegal\n                          |                           # alternate\n                          [\b-]                 # anything illegal\n                          |                           # alternate\n                          [-]                 # anything illegal\n                        )\n                    "], ["\n                        (?:                         # legal sequence\n                          (\\x1b\\\\)                    # ESC \\\n                          |                           # alternate\n                          (\\x07)                      # BEL (what xterm did)\n                        )\n                        |                           # alternate (second attempt)\n                        (                           # illegal sequence\n                          [\\x00-\\x06]                 # anything illegal\n                          |                           # alternate\n                          [\\x08-\\x1a]                 # anything illegal\n                          |                           # alternate\n                          [\\x1c-\\x1f]                 # anything illegal\n                        )\n                    "])));
				this._osc_st.lastIndex = 0;
				{
					let match = this._osc_st.exec(this._buffer);
					if (match === null) {
						pkt.kind = PacketKind.Incomplete;
						return pkt;
					}
					if (match[3]) {
						pkt.kind = PacketKind.ESC;
						pkt.text = this._buffer.slice(0, 1);
						this._buffer = this._buffer.slice(1);
						return pkt;
					}
				}
				{
					let match = this._osc_st.exec(this._buffer);
					if (match === null) {
						pkt.kind = PacketKind.Incomplete;
						return pkt;
					}
					if (match[3]) {
						pkt.kind = PacketKind.ESC;
						pkt.text = this._buffer.slice(0, 1);
						this._buffer = this._buffer.slice(1);
						return pkt;
					}
				}
				if (!this._osc_regex) this._osc_regex = rgx(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n                        ^                           # beginning of line\n                                                    #\n                        \x1B]8;                    # OSC Hyperlink\n                        [ -:<-~]*       # params (excluding ;)\n                        ;                           # end of params\n                        ([!-~]{0,512})        # URL capture\n                        (?:                         # ST\n                          (?:\x1B\\)                  # ESC                           |                           # alternate\n                          (?:\x07)                    # BEL (what xterm did)\n                        )\n                        ([ -~]+)              # TEXT capture\n                        \x1B]8;;                   # OSC Hyperlink End\n                        (?:                         # ST\n                          (?:\x1B\\)                  # ESC                           |                           # alternate\n                          (?:\x07)                    # BEL (what xterm did)\n                        )\n                    "], ["\n                        ^                           # beginning of line\n                                                    #\n                        \\x1b\\]8;                    # OSC Hyperlink\n                        [\\x20-\\x3a\\x3c-\\x7e]*       # params (excluding ;)\n                        ;                           # end of params\n                        ([\\x21-\\x7e]{0,512})        # URL capture\n                        (?:                         # ST\n                          (?:\\x1b\\\\)                  # ESC \\\n                          |                           # alternate\n                          (?:\\x07)                    # BEL (what xterm did)\n                        )\n                        ([\\x20-\\x7e]+)              # TEXT capture\n                        \\x1b\\]8;;                   # OSC Hyperlink End\n                        (?:                         # ST\n                          (?:\\x1b\\\\)                  # ESC \\\n                          |                           # alternate\n                          (?:\\x07)                    # BEL (what xterm did)\n                        )\n                    "])));
				let match = this._buffer.match(this._osc_regex);
				if (match === null) {
					pkt.kind = PacketKind.ESC;
					pkt.text = this._buffer.slice(0, 1);
					this._buffer = this._buffer.slice(1);
					return pkt;
				}
				pkt.kind = PacketKind.OSCURL;
				pkt.url = match[1];
				pkt.text = match[2];
				var rpos = match[0].length;
				this._buffer = this._buffer.slice(rpos);
				return pkt;
			} else if (next_char == "(") {
				pkt.kind = PacketKind.Unknown;
				this._buffer = this._buffer.slice(3);
				return pkt;
			}
		}
	}
	ansi_to_html(txt) {
		this.append_buffer(txt);
		var blocks = [];
		while (true) {
			var packet = this.get_next_packet();
			if (packet.kind == PacketKind.EOS || packet.kind == PacketKind.Incomplete) break;
			if (packet.kind == PacketKind.ESC || packet.kind == PacketKind.Unknown) continue;
			if (packet.kind == PacketKind.Text) blocks.push(this.transform_to_html(this.with_state(packet)));
			else if (packet.kind == PacketKind.SGR) this.process_ansi(packet);
			else if (packet.kind == PacketKind.OSCURL) blocks.push(this.process_hyperlink(packet));
		}
		return blocks.join("");
	}
	with_state(pkt) {
		return {
			bold: this.bold,
			faint: this.faint,
			italic: this.italic,
			underline: this.underline,
			fg: this.fg,
			bg: this.bg,
			text: pkt.text
		};
	}
	process_ansi(pkt) {
		let sgr_cmds = pkt.text.split(";");
		while (sgr_cmds.length > 0) {
			let sgr_cmd_str = sgr_cmds.shift();
			let num = parseInt(sgr_cmd_str, 10);
			if (isNaN(num) || num === 0) {
				this.fg = null;
				this.bg = null;
				this.bold = false;
				this.faint = false;
				this.italic = false;
				this.underline = false;
			} else if (num === 1) this.bold = true;
			else if (num === 2) this.faint = true;
			else if (num === 3) this.italic = true;
			else if (num === 4) this.underline = true;
			else if (num === 21) this.bold = false;
			else if (num === 22) {
				this.faint = false;
				this.bold = false;
			} else if (num === 23) this.italic = false;
			else if (num === 24) this.underline = false;
			else if (num === 39) this.fg = null;
			else if (num === 49) this.bg = null;
			else if (num >= 30 && num < 38) this.fg = this.ansi_colors[0][num - 30];
			else if (num >= 40 && num < 48) this.bg = this.ansi_colors[0][num - 40];
			else if (num >= 90 && num < 98) this.fg = this.ansi_colors[1][num - 90];
			else if (num >= 100 && num < 108) this.bg = this.ansi_colors[1][num - 100];
			else if (num === 38 || num === 48) {
				if (sgr_cmds.length > 0) {
					let is_foreground = num === 38;
					let mode_cmd = sgr_cmds.shift();
					if (mode_cmd === "5" && sgr_cmds.length > 0) {
						let palette_index = parseInt(sgr_cmds.shift(), 10);
						if (palette_index >= 0 && palette_index <= 255) if (is_foreground) this.fg = this.palette_256[palette_index];
						else this.bg = this.palette_256[palette_index];
					}
					if (mode_cmd === "2" && sgr_cmds.length > 2) {
						let r = parseInt(sgr_cmds.shift(), 10);
						let g = parseInt(sgr_cmds.shift(), 10);
						let b = parseInt(sgr_cmds.shift(), 10);
						if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255) {
							let c = {
								rgb: [
									r,
									g,
									b
								],
								class_name: "truecolor"
							};
							if (is_foreground) this.fg = c;
							else this.bg = c;
						}
					}
				}
			}
		}
	}
	transform_to_html(fragment) {
		let txt = fragment.text;
		if (txt.length === 0) return txt;
		txt = this.escape_txt_for_html(txt);
		if (!fragment.bold && !fragment.italic && !fragment.faint && !fragment.underline && fragment.fg === null && fragment.bg === null) return txt;
		let styles = [];
		let classes = [];
		let fg = fragment.fg;
		let bg = fragment.bg;
		if (fragment.bold) styles.push(this._boldStyle);
		if (fragment.faint) styles.push(this._faintStyle);
		if (fragment.italic) styles.push(this._italicStyle);
		if (fragment.underline) styles.push(this._underlineStyle);
		if (!this._use_classes) {
			if (fg) styles.push(`color:rgb(${fg.rgb.join(",")})`);
			if (bg) styles.push(`background-color:rgb(${bg.rgb})`);
		} else {
			if (fg) if (fg.class_name !== "truecolor") classes.push(`${fg.class_name}-fg`);
			else styles.push(`color:rgb(${fg.rgb.join(",")})`);
			if (bg) if (bg.class_name !== "truecolor") classes.push(`${bg.class_name}-bg`);
			else styles.push(`background-color:rgb(${bg.rgb.join(",")})`);
		}
		let class_string = "";
		let style_string = "";
		if (classes.length) class_string = ` class="${classes.join(" ")}"`;
		if (styles.length) style_string = ` style="${styles.join(";")}"`;
		return `<span${style_string}${class_string}>${txt}</span>`;
	}
	process_hyperlink(pkt) {
		let parts = pkt.url.split(":");
		if (parts.length < 1) return "";
		if (!this._url_allowlist[parts[0]]) return "";
		return `<a href="${this.escape_txt_for_html(pkt.url)}">${this.escape_txt_for_html(pkt.text)}</a>`;
	}
};
function rgx(tmplObj, ...subst) {
	let txt2 = tmplObj.raw[0].replace(/^\s+|\s+\n|\s*#[\s\S]*?\n|\n/gm, "");
	return new RegExp(txt2);
}
function rgxG(tmplObj, ...subst) {
	let txt2 = tmplObj.raw[0].replace(/^\s+|\s+\n|\s*#[\s\S]*?\n|\n/gm, "");
	return new RegExp(txt2, "g");
}
var templateObject_1, templateObject_2, templateObject_3;
//#endregion
//#region src/shared/renderers/ConsoleRenderer.ts
var ConsoleRenderer = class {
	TABLE_CONTAINER;
	TABLE_BODY;
	JUMP_INPUT;
	JUMP_BUTTON;
	EXPORT_BUTTON;
	HIGHLIGHT_BUTTON;
	FILTER_INPUT;
	FIELD_CELL;
	FIELD_TEXT;
	FIELD_DELETE;
	HAND_ICON;
	hasController;
	key = null;
	keyAvailable = false;
	lines = [];
	renderedTimestamps = [];
	renderedValues = [];
	renderedRawValues = [];
	lastFilter = "";
	lastScrollPosition = null;
	selectionMode = SelectionMode.Idle;
	selectedTime = null;
	hoveredTime = null;
	lastDisplayOffset = null;
	lastIsStartAt0 = null;
	displayOffset = 0;
	constructor(root, hasController) {
		this.hasController = hasController;
		this.TABLE_CONTAINER = root.getElementsByClassName("console-table-container")[0];
		this.TABLE_BODY = this.TABLE_CONTAINER.firstElementChild?.firstElementChild;
		this.JUMP_INPUT = this.TABLE_BODY.firstElementChild?.firstElementChild?.firstElementChild;
		this.JUMP_BUTTON = this.TABLE_BODY.firstElementChild?.firstElementChild?.lastElementChild;
		this.EXPORT_BUTTON = hasController ? this.TABLE_BODY.firstElementChild?.lastElementChild?.children[1] : null;
		this.HIGHLIGHT_BUTTON = this.TABLE_BODY.firstElementChild?.lastElementChild?.getElementsByClassName("highlight-button")[0];
		this.FILTER_INPUT = this.TABLE_BODY.firstElementChild?.lastElementChild?.lastElementChild;
		this.FIELD_CELL = this.TABLE_BODY.firstElementChild?.lastElementChild;
		this.FIELD_TEXT = this.FIELD_CELL.firstElementChild?.firstElementChild;
		this.FIELD_DELETE = this.FIELD_CELL.firstElementChild?.lastElementChild;
		this.HAND_ICON = root.getElementsByClassName("large-table-hand-icon")[0];
		if (IS_LITE && this.EXPORT_BUTTON !== null) this.EXPORT_BUTTON.hidden = true;
		let jump = () => {
			let targetTime = Number(this.JUMP_INPUT.value);
			if (this.JUMP_INPUT.value === "") if (this.selectionMode !== SelectionMode.Idle) targetTime = this.selectedTime;
			else targetTime = 0;
			else targetTime = targetTime - this.displayOffset;
			let targetRow = this.lines.findIndex((l) => l.timestamp > targetTime);
			if (targetRow === -1) targetRow = this.lines.length;
			if (targetRow < 1) targetRow = 1;
			targetRow -= 1;
			this.TABLE_CONTAINER.scrollTop = Array.from(this.TABLE_BODY.children).reduce((totalHeight, row, rowIndex) => {
				if (rowIndex > 0 && rowIndex < targetRow + 1) return totalHeight + row.clientHeight;
				else return totalHeight;
			}, 0);
		};
		this.JUMP_INPUT.addEventListener("keydown", (event) => {
			if (event.code === "Enter") jump();
		});
		this.JUMP_BUTTON.addEventListener("click", jump);
		this.FILTER_INPUT.addEventListener("input", () => this.updateData());
		if (this.EXPORT_BUTTON !== null) this.EXPORT_BUTTON.addEventListener("click", () => {
			if (this.lines.length === 0) window.sendMainMessage("error", {
				title: "Cannot export console log",
				content: "Please add a field with console data, then try again."
			});
			else window.sendMainMessage("export-console", this.lines.map((l) => l.value).join("\n"));
		});
		this.HIGHLIGHT_BUTTON.addEventListener("click", () => {
			this.HIGHLIGHT_BUTTON.classList.toggle("active");
			this.updateData();
		});
		this.FIELD_DELETE.addEventListener("click", () => {
			root.dispatchEvent(new CustomEvent("close-field"));
		});
		window.addEventListener("keydown", (event) => {
			if (root === null || root.hidden || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLElement && event.target.isContentEditable) return;
			if ((window.platform === "darwin" ? event.metaKey : event.ctrlKey) && event.key === "f") this.FILTER_INPUT.select();
		});
		this.updateData();
	}
	saveState() {
		return { highlight: this.HIGHLIGHT_BUTTON.classList.contains("active") };
	}
	restoreState(state) {
		if (state === null || typeof state !== "object") return;
		if ("highlight" in state && typeof state.highlight === "boolean") {
			if (state.highlight) this.HIGHLIGHT_BUTTON.classList.add("active");
			else this.HIGHLIGHT_BUTTON.classList.remove("active");
			this.updateData();
		}
	}
	getAspectRatio() {
		return null;
	}
	render(command) {
		this.selectionMode = command.selectionMode;
		this.selectedTime = command.selectedTime;
		this.hoveredTime = command.hoveredTime;
		let dataChanged = command.lines.length !== this.lines.length;
		if (!dataChanged) {
			for (let i = 0; i < command.lines.length; i++) if (command.lines[i].timestamp !== this.lines[i].timestamp || command.lines[i].value !== this.lines[i].value || command.lines[i].isError !== this.lines[i].isError || command.lines[i].isWarning !== this.lines[i].isWarning) {
				dataChanged = true;
				break;
			}
		}
		let isStartAt0 = window.preferences?.timestamps !== "original";
		let formatChanged = command.displayOffset !== this.lastDisplayOffset || isStartAt0 !== this.lastIsStartAt0;
		this.lastDisplayOffset = command.displayOffset;
		this.lastIsStartAt0 = isStartAt0;
		if (command.key !== this.key || command.keyAvailable !== this.keyAvailable || dataChanged || formatChanged) {
			this.key = command.key;
			this.keyAvailable = command.keyAvailable;
			this.lines = command.lines;
			this.displayOffset = command.displayOffset;
			this.updateData();
		}
		this.updateHighlights();
		let selectedTime = this.selectedTime;
		let placeholderText = formatTimeWithMS((selectedTime === null ? 0 : selectedTime) + command.displayOffset);
		if (isStartAt0) placeholderText = "+" + placeholderText;
		this.JUMP_INPUT.placeholder = placeholderText;
		if (this.selectionMode === SelectionMode.Locked) if (this.lastScrollPosition !== null && this.TABLE_CONTAINER.scrollTop < this.lastScrollPosition) window.selection.unlock();
		else this.TABLE_CONTAINER.scrollTop = this.TABLE_CONTAINER.scrollHeight - this.TABLE_CONTAINER.clientHeight;
		this.lastScrollPosition = this.TABLE_CONTAINER.scrollTop;
	}
	updateData() {
		let isStartAt0 = window.preferences?.timestamps !== "original";
		if (this.key === null) {
			this.FIELD_TEXT.innerText = "";
			this.FIELD_TEXT.style.textDecoration = "";
			this.FIELD_DELETE.hidden = true;
		} else if (!this.keyAvailable) {
			this.FIELD_TEXT.innerText = this.key;
			this.FIELD_TEXT.style.textDecoration = "line-through";
			this.FIELD_DELETE.hidden = !this.hasController;
		} else {
			this.FIELD_TEXT.innerText = this.key;
			this.FIELD_TEXT.style.textDecoration = "";
			this.FIELD_DELETE.hidden = !this.hasController;
		}
		let showHand = this.hasController && !this.keyAvailable;
		this.HAND_ICON.style.transition = showHand ? "opacity 1s ease-in 1s" : "";
		this.HAND_ICON.style.opacity = showHand ? "0.15" : "0";
		let lines = this.lines;
		const filter = this.FILTER_INPUT.value.toLowerCase();
		if (filter.startsWith("!") ? filter.length > 1 : filter.length > 0) {
			let filteredLines = [];
			for (let i = 0; i < lines.length; i++) {
				let value = lines[i].value;
				if (filter.startsWith("!") ? !value.toLowerCase().includes(filter.slice(1).toLowerCase()) : value.toLowerCase().includes(filter.toLowerCase())) filteredLines.push(lines[i]);
			}
			lines = filteredLines;
		}
		while (this.TABLE_BODY.children.length - 1 > lines.length) this.TABLE_BODY.removeChild(this.TABLE_BODY.lastElementChild);
		while (this.TABLE_BODY.children.length - 1 < lines.length) {
			let row = document.createElement("tr");
			this.TABLE_BODY.appendChild(row);
			let timestampCell = document.createElement("td");
			row.appendChild(timestampCell);
			let valueCell = document.createElement("td");
			row.appendChild(valueCell);
			row.addEventListener("mouseenter", () => {
				let rowIndex = Array.from(this.TABLE_BODY.children).indexOf(row);
				window.selection.setHoveredTime(this.renderedTimestamps[rowIndex - 1]);
			});
			row.addEventListener("mouseleave", () => {
				window.selection.setHoveredTime(null);
			});
			row.addEventListener("click", () => {
				let rowIndex = Array.from(this.TABLE_BODY.children).indexOf(row);
				window.selection.setSelectedTime(this.renderedTimestamps[rowIndex - 1]);
			});
			row.addEventListener("contextmenu", () => {
				window.selection.goIdle();
			});
		}
		for (let i = 0; i < lines.length; i++) {
			let value = lines[i].value;
			let timestamp = lines[i].timestamp;
			let valueFormatted;
			if (this.lastFilter === filter && i < this.renderedRawValues.length && this.renderedRawValues[i] === value && this.renderedTimestamps[i] === timestamp) valueFormatted = this.renderedValues[i];
			else valueFormatted = this.formatValue(value, this.FILTER_INPUT.value);
			let row = this.TABLE_BODY.children[i + 1];
			if (this.HIGHLIGHT_BUTTON.classList.contains("active")) {
				if (lines[i].isError) row.classList.add("error");
				else row.classList.remove("error");
				if (lines[i].isWarning) row.classList.add("warning");
				else row.classList.remove("warning");
			} else {
				row.classList.remove("error");
				row.classList.remove("warning");
			}
			let hasChanged = false;
			if (i >= this.renderedTimestamps.length) {
				hasChanged = true;
				this.renderedValues.push(valueFormatted);
				this.renderedRawValues.push(value);
			} else if (this.renderedTimestamps[i] !== timestamp || this.renderedValues[i] !== valueFormatted) {
				hasChanged = true;
				this.renderedValues[i] = valueFormatted;
				this.renderedRawValues[i] = value;
			}
			let text = formatTimeWithMS(timestamp + this.displayOffset);
			if (isStartAt0) text = "+" + text;
			if (row.children[0].textContent !== text) row.children[0].textContent = text;
			if (hasChanged) row.children[1].innerHTML = valueFormatted;
		}
		this.renderedTimestamps = lines.map((l) => l.timestamp);
		this.renderedRawValues = lines.map((l) => l.value);
		this.lastFilter = filter;
	}
	updateHighlights() {
		if (this.renderedTimestamps.length === 0) return;
		let highlight = (time, className) => {
			Array.from(this.TABLE_BODY.children).forEach((row) => row.classList.remove(className));
			if (time) {
				let target = upperBound(this.renderedTimestamps, time);
				if (target < 1) target = 1;
				this.TABLE_BODY.children[target].classList.add(className);
			}
		};
		switch (this.selectionMode) {
			case SelectionMode.Idle:
				highlight(null, "selected");
				highlight(this.hoveredTime, "hovered");
				break;
			case SelectionMode.Static:
			case SelectionMode.Playback:
				highlight(this.selectedTime, "selected");
				highlight(this.hoveredTime, "hovered");
				break;
			case SelectionMode.Locked:
				Array.from(this.TABLE_BODY.children).forEach((row) => row.classList.remove("selected"));
				Array.from(this.TABLE_BODY.children).forEach((row) => row.classList.remove("hovered"));
				break;
		}
	}
	formatValue(value, filter) {
		let normalized = value.replace(/\\(?:033|x1b|x1B|e)(?=\[[0-9;:]*[a-zA-Z])/g, "\x1B");
		normalized = normalized.replace(/\\r\\n|\\n/g, "\n");
		let html = new AnsiUp().ansi_to_html(normalized);
		if (filter.length > 0 && !filter.startsWith("!")) {
			const parts = html.split(/(<[^>]*>)/g);
			const filterLower = filter.toLowerCase();
			html = parts.map((part) => {
				if (part.startsWith("<") && part.endsWith(">")) return part;
				let formatted = "";
				let lastPosition = -1;
				let position = -1;
				while (position + filter.length < part.length && (position = part.toLowerCase().indexOf(filterLower, position === -1 ? 0 : position + filter.length)) > -1) {
					if (lastPosition === -1) formatted += part.substring(0, position);
					else formatted += part.substring(lastPosition + filter.length, position);
					formatted += "<span class=\"highlight\">" + part.substring(position, position + filter.length) + "</span>";
					lastPosition = position;
				}
				if (lastPosition !== -1) formatted += part.substring(lastPosition + filter.length);
				else formatted = part;
				return formatted;
			}).join("");
		}
		return html.replaceAll("\n", "<br />");
	}
};
//#endregion
//#region src/shared/renderers/DocumentationRenderer.ts
var DocumentationRenderer = class {
	CONTAINER;
	IFRAME;
	stateQueue = null;
	loaded = false;
	scrollPosition = 0;
	shouldResetScroll = false;
	firstRender = true;
	constructor(content) {
		this.CONTAINER = content.getElementsByClassName("documentation-container")[0];
		this.IFRAME = this.CONTAINER.firstElementChild;
		let periodic = () => {
			if (this.CONTAINER.getBoundingClientRect().height === 0) this.shouldResetScroll = true;
			window.requestAnimationFrame(periodic);
		};
		window.requestAnimationFrame(periodic);
	}
	saveState() {
		return this.IFRAME.contentWindow?.location.hash;
	}
	restoreState(state) {
		if (typeof state === "string") if (this.loaded) this.IFRAME.contentWindow.location.hash = state;
		else this.stateQueue = state;
	}
	getAspectRatio() {
		return null;
	}
	render(_) {
		if (this.firstRender) {
			this.firstRender = false;
			this.IFRAME.src = "../docs/build/index.html";
			this.IFRAME.addEventListener("load", () => {
				this.loaded = true;
			});
		}
		if (this.stateQueue !== null && this.loaded) {
			this.IFRAME.contentWindow.location.hash = this.stateQueue;
			this.stateQueue = null;
		}
		if (this.loaded && this.IFRAME.contentWindow !== null) if (this.shouldResetScroll) {
			this.IFRAME.contentWindow.scrollTo(0, this.scrollPosition);
			this.shouldResetScroll = false;
		} else this.scrollPosition = this.IFRAME.contentWindow.scrollY;
	}
};
//#endregion
//#region src/shared/renderers/DriveSimRenderer.ts
const DRIVE_KEY_HINTS = {
	keyboard: [
		["W A S D", "drive"],
		["← →", "turn"],
		["Space", "shoot"],
		["Shift / X", "intake"],
		["F", "field-centric"],
		["R", "reset robot"],
		["C", "new match"]
	],
	gamepad: [
		["L stick", "drive"],
		["R stick", "turn"],
		["RB", "shoot"],
		["X / □", "intake"],
		["LB", "precise clear"],
		["Y / △", "fast clear"],
		["Back", "reset robot"],
		["Start", "new match"]
	]
};
const PAD_BODY = "M15 5h34c6 0 9.5 3 11.5 10l4.5 15c1.500 5-1 9-5.5 9-3.5 0-5.5-2.5-8-6l-3-4.5H20l-3 4.5c-2.5 3.5-4.5 6-8 6-4.5 0-7-4-5.5-9l4.5-15C5.5 8 9 5 15 5z";
const PAD_OFF = "#8a8a8a";
const PAD_READY = "#f2ce00";
const PAD_LIVE = "#4cd964";
function padMessage(g) {
	if (!g.connected) return "No controller · plug it in, then press any button on it";
	const name = g.name.replace(/\s*\(.*$/, "").slice(0, 30) || "Controller";
	if (!g.windowFocused) return name + " · click this window to give it the controller";
	if (!g.standard) return name + " · unusual button layout (some buttons may be off)";
	if (!g.active) return name + " · connected (move a stick)";
	return name + " · receiving input";
}
function padIconSvg(g) {
	const stroke = !g.connected ? PAD_OFF : g.active ? PAD_LIVE : PAD_READY;
	const fill = !g.connected ? "rgba(255,255,255,0.06)" : g.active ? "rgba(76,217,100,0.28)" : "rgba(242,206,0,0.16)";
	const b = (i) => g.buttons[i] === true;
	const dot = (cx, cy, r, lit, color = PAD_LIVE) => "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + (lit ? color : "rgba(255,255,255,0.18)") + "\"/>";
	const ring = (cx, cy, r) => "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"none\" stroke=\"" + stroke + "\" stroke-opacity=\"0.55\" stroke-width=\"1\"/>";
	const stickDot = (cx, cy, x, y) => "<circle cx=\"" + (cx + x * 3.5).toFixed(2) + "\" cy=\"" + (cy + y * 3.5).toFixed(2) + "\" r=\"2.4\" fill=\"" + (g.connected ? stroke : PAD_OFF) + "\"/>";
	const bar = (x, w, level) => "<rect x=\"" + x + "\" y=\"0\" width=\"" + w + "\" height=\"3\" rx=\"1.5\" fill=\"rgba(255,255,255,0.18)\"/><rect x=\"" + x + "\" y=\"0\" width=\"" + (w * Math.max(0, Math.min(1, level))).toFixed(2) + "\" height=\"3\" rx=\"1.5\" fill=\"#4cd964\"/>";
	const [lx, ly, rx, ry] = g.sticks;
	return "<svg class=\"pad-icon\" viewBox=\"0 -3 64 50\" width=\"64\" height=\"50\"" + (g.connected && g.active ? " style=\"filter: drop-shadow(0 0 4px #4cd964)\"" : "") + "><path d=\"M15 5h34c6 0 9.5 3 11.5 10l4.5 15c1.500 5-1 9-5.5 9-3.5 0-5.5-2.5-8-6l-3-4.5H20l-3 4.5c-2.5 3.5-4.5 6-8 6-4.5 0-7-4-5.5-9l4.5-15C5.5 8 9 5 15 5z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g transform=\"translate(8 -2)\">" + bar(0, 12, g.triggers[0]) + "</g><g transform=\"translate(44 -2)\">" + bar(0, 12, g.triggers[1]) + "</g><rect x=\"10\" y=\"3.5\" width=\"10\" height=\"2\" rx=\"1\" fill=\"" + (b(4) ? PAD_LIVE : "rgba(255,255,255,0.18)") + "\"/><rect x=\"44\" y=\"3.5\" width=\"10\" height=\"2\" rx=\"1\" fill=\"" + (b(5) ? PAD_LIVE : "rgba(255,255,255,0.18)") + "\"/>" + ring(21, 17, 5.5) + stickDot(21, 17, lx, ly) + ring(43, 27, 5.5) + stickDot(43, 27, rx, ry) + dot(31, 21, 1.7, b(12)) + dot(31, 29, 1.7, b(13)) + dot(27, 25, 1.7, b(14)) + dot(35, 25, 1.7, b(15)) + dot(43, 21, 2, b(0), "#7be07b") + dot(43, 13, 2, b(3), "#f2c94c") + dot(47, 17, 2, b(1), "#ff6b6b") + dot(39, 17, 2, b(2), "#5aa9ff") + "</svg>";
}
function palette$1(dark) {
	return dark ? {
		bg: "#14130c",
		tileA: "#3a3830",
		tileB: "#34322b",
		seam: "rgba(0,0,0,0.35)",
		wall: "#5c584a",
		wallEdge: "#8a8470",
		text: "#fcf9de",
		textDim: "rgba(252,249,222,0.62)",
		panel: "rgba(11,10,6,0.86)",
		panelBorder: "rgba(252,249,222,0.14)",
		robot: "#f2ce00",
		robotEdge: "#0b0a06",
		wheel: "#0b0a06",
		trail: "242,206,0",
		target: "#fcf9de",
		targetFill: "rgba(252,249,222,0.12)",
		hit: "#3ddc84",
		miss: "#ff5c5c",
		ball: "#ffe75c",
		shadow: "rgba(0,0,0,0.45)",
		aimGood: "rgba(61,220,132,0.75)",
		aimBad: "rgba(255,92,92,0.75)",
		keycap: "rgba(252,249,222,0.1)",
		accent: "#f2ce00",
		rec: "#ff3b30"
	} : {
		bg: "#fcf9de",
		tileA: "#cbc7b5",
		tileB: "#c3bfac",
		seam: "rgba(11,10,6,0.16)",
		wall: "#8a8470",
		wallEdge: "#625d47",
		text: "#0b0a06",
		textDim: "rgba(11,10,6,0.6)",
		panel: "rgba(252,249,222,0.92)",
		panelBorder: "rgba(11,10,6,0.16)",
		robot: "#f2ce00",
		robotEdge: "#0b0a06",
		wheel: "#1d1b10",
		trail: "185,157,0",
		target: "#3a3726",
		targetFill: "rgba(11,10,6,0.08)",
		hit: "#1a9e55",
		miss: "#d63a3a",
		ball: "#c9a800",
		shadow: "rgba(0,0,0,0.3)",
		aimGood: "rgba(26,158,85,0.8)",
		aimBad: "rgba(214,58,58,0.8)",
		keycap: "rgba(11,10,6,0.07)",
		accent: "#b99d00",
		rec: "#e0281e"
	};
}
var DriveSimRenderer = class {
	CANVAS;
	FOCUS_HINT;
	STAGE;
	view3d = null;
	field3d = null;
	hud3d = null;
	lastHud3d = "";
	stateRestoreCache = null;
	constructor(root) {
		this.CANVAS = root.getElementsByClassName("drivesim-canvas")[0];
		this.FOCUS_HINT = root.getElementsByClassName("drivesim-focus-hint")[0];
		this.STAGE = root.getElementsByClassName("drivesim-stage")[0];
	}
	saveState() {
		return this.field3d?.saveState() ?? this.stateRestoreCache;
	}
	restoreState(state) {
		if (state === null || state === void 0) return;
		if (this.field3d === null) this.stateRestoreCache = state;
		else this.field3d.restoreState(state);
	}
	ensure3d() {
		if (this.field3d !== null) return;
		const template = document.getElementById("renderer3");
		if (template === null) return;
		const view = template.cloneNode(true);
		view.removeAttribute("id");
		view.className = "drivesim-3d";
		this.STAGE.insertBefore(view, this.STAGE.firstChild);
		this.view3d = view;
		this.field3d = new Field3dRenderer(view);
		if (this.stateRestoreCache !== null) {
			this.field3d.restoreState(this.stateRestoreCache);
			this.stateRestoreCache = null;
		}
		this.hud3d = document.createElement("div");
		this.hud3d.className = "drivesim-hud3d";
		this.STAGE.appendChild(this.hud3d);
	}
	render3d(command, field3d) {
		this.ensure3d();
		if (this.field3d === null || this.view3d === null || this.hud3d === null) return;
		this.view3d.hidden = false;
		this.hud3d.hidden = false;
		this.CANVAS.hidden = true;
		this.field3d.render(field3d);
		const { hud, world } = command;
		const keys = hud.input === "gamepad" ? DRIVE_KEY_HINTS.gamepad : DRIVE_KEY_HINTS.keyboard;
		const esc = (text) => text.replace(/[&<>"]/g, (c) => ({
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;"
		})[c]);
		const chips = [
			hud.fieldCentric ? "FIELD-CENTRIC" : "ROBOT-CENTRIC",
			hud.intake ? "INTAKE" : "",
			hud.reverse ? "REVERSE" : "",
			hud.input === "gamepad" ? "GAMEPAD" : hud.input === "keyboard" ? "KEYBOARD" : "",
			hud.recording ? "● " + formatTime(hud.recordTime) : ""
		].filter((c) => c !== "");
		const pad = hud.gamepad;
		const padClass = !pad.connected ? "off" : pad.active ? "live" : "ready";
		const match = command.match;
		const html = (match === null ? "" : "<div class=\"match-banner " + match.phase + "\"><span class=\"ms blue\">" + match.board.blue.total + "</span><span class=\"mt\">" + esc(match.status) + (match.phase === "auto" ? " · your robot is driving itself" : "") + "</span><span class=\"ms red\">" + match.board.red.total + "</span><span class=\"you " + match.me + "\">You: " + match.me.toUpperCase() + "</span></div>") + "<div class=\"pad " + padClass + "\" title=\"" + esc(pad.name || "No controller") + "\">" + padIconSvg(pad) + "<span>" + esc(padMessage(pad)) + "</span></div><div class=\"row chips\">" + chips.map((c) => "<span>" + esc(c) + "</span>").join("") + "</div><div class=\"row stats\"><span>" + hud.speed.toFixed(2) + " m/s</span><span>Holding " + hud.held + " / " + hud.capacity + "</span><span>Hits " + hud.hits + " / " + hud.shots + "</span><span>Battery " + hud.battery.toFixed(1) + " V</span><span>CELL " + Math.round(world.upCellGrams) + " / " + world.tipGrams + " g</span><span>TIPS red " + world.tips.red + " · blue " + world.tips.blue + "</span></div><div class=\"row aim" + (hud.solution.valid ? "" : " bad") + "\">" + (hud.solution.valid ? "Target " + hud.solution.distance.toFixed(2) + " m · exit " + hud.solution.exitSpeed.toFixed(1) + " m/s" : "No solution from here") + "</div>" + (command.notice === null ? "" : "<div class=\"row notice\">" + esc(command.notice) + "</div>") + "<div class=\"row feed\">" + command.feed.filter((f) => f.age < 6).map((f) => "<span class=\"" + (f.hit ? "hit" : "miss") + "\">" + esc(f.text) + "</span>").join("") + "</div><div class=\"row keys\">" + keys.map(([k, label]) => "<span><b>" + esc(k) + "</b> " + esc(label) + "</span>").join("") + "</div>";
		if (html !== this.lastHud3d) {
			this.lastHud3d = html;
			this.hud3d.innerHTML = html;
		}
	}
	getAspectRatio() {
		return null;
	}
	render(command) {
		if (command === null || command === void 0) return;
		if (this.FOCUS_HINT) this.FOCUS_HINT.hidden = command.hud.focused || command.hud.input === "gamepad";
		if (command.field3d !== null) {
			this.render3d(command, command.field3d);
			return;
		}
		if (this.view3d !== null) this.view3d.hidden = true;
		if (this.hud3d !== null) this.hud3d.hidden = true;
		this.CANVAS.hidden = false;
		const canvas = this.CANVAS;
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (w <= 0 || h <= 0) return;
		const dpr = window.devicePixelRatio;
		if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
		}
		const ctx = canvas.getContext("2d");
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		const colors = palette$1(window.matchMedia("(prefers-color-scheme: dark)").matches);
		ctx.fillStyle = themeColor("--ss-bg", colors.bg);
		ctx.fillRect(0, 0, w, h);
		const { halfX, halfY } = command.field;
		const wall = .05;
		const layout = this.layoutHud(ctx, command, w);
		const top = layout.top;
		const bottom = layout.bottom;
		const xUp = command.view !== "x-right";
		const flip = command.view === "x-down" ? -1 : 1;
		const fieldW = (xUp ? halfY : halfX) * 2 + wall * 2;
		const fieldH = (xUp ? halfX : halfY) * 2 + wall * 2;
		const scale = Math.min((w - 24) / fieldW, (h - top - bottom) / fieldH);
		const cx = w / 2;
		const cy = top + (h - top - bottom) / 2;
		const S = (x, y) => xUp ? [cx - flip * y * scale, cy - flip * x * scale] : [cx + x * scale, cy - y * scale];
		const screenAngle = (heading) => command.view === "x-up" ? -heading - Math.PI / 2 : command.view === "x-down" ? Math.PI / 2 - heading : -heading;
		this.drawField(ctx, colors, command, S, scale, xUp);
		if (command.game !== null) this.drawGame(ctx, colors, command, S, scale);
		else this.drawTarget(ctx, colors, command, S, scale);
		this.drawRests(ctx, colors, command, S, scale);
		this.drawTrail(ctx, colors, command, S);
		this.drawAim(ctx, colors, command, S);
		this.drawOthers(ctx, colors, command, S, scale, screenAngle);
		this.drawRobot(ctx, colors, command, S, scale, screenAngle);
		this.drawBalls(ctx, colors, command, S, scale);
		this.drawHud(ctx, colors, command, w, h, layout);
		if (command.match !== null) {
			const [rx, ry] = S(command.robot.x, command.robot.y);
			drawAllianceTag(ctx, rx, ry - Math.max(command.robot.length, command.robot.width) * scale * .62, command.match.me, true);
		}
		this.drawMatchStrip(ctx, colors, command, w, layout);
	}
	drawOthers(ctx, colors, command, S, scale, screenAngle) {
		for (const other of command.others) {
			const L = other.length * scale;
			const W = other.width * scale;
			const [x, y] = S(other.x, other.y);
			ctx.save();
			ctx.translate(x, y);
			ctx.rotate(screenAngle(other.heading));
			ctx.translate((other.frameOffset ?? 0) * scale, 0);
			ctx.fillStyle = colors.shadow;
			roundRect(ctx, -L / 2 + 3, -W / 2 + 4, L, W, 6);
			ctx.fill();
			ctx.fillStyle = allianceColor(other.alliance, .85);
			ctx.strokeStyle = colors.robotEdge;
			ctx.lineWidth = 1.5;
			roundRect(ctx, -L / 2, -W / 2, L, W, 5);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = colors.robotEdge;
			ctx.fillRect(L / 2 - 4, -W / 2 + 2, 4, W - 4);
			ctx.fillStyle = "rgba(255,255,255,0.85)";
			ctx.beginPath();
			ctx.moveTo(L * .28, 0);
			ctx.lineTo(L * .08, -W * .14);
			ctx.lineTo(L * .08, W * .14);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			drawAllianceTag(ctx, x, y - Math.max(L, W) * .62, other.alliance, false);
		}
	}
	drawMatchStrip(ctx, colors, command, w, layout) {
		const match = command.match;
		if (match === null) return;
		const seconds = Math.ceil(Math.max(0, match.board.clockSeconds) - 1e-9);
		const clock = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
		const text = match.board.title + " " + clock;
		ctx.font = "bold 13px 'Inter Variable', sans-serif";
		const mid = Math.max(ctx.measureText(text).width, 90) + 24;
		const box = 54;
		const total = mid + box * 2;
		const x0 = w / 2 - total / 2;
		const y0 = layout.stacked ? layout.top - 34 : 10;
		ctx.fillStyle = allianceColor("blue", .92);
		roundRect(ctx, x0, y0, box, 30, 6);
		ctx.fill();
		ctx.fillStyle = allianceColor("red", .92);
		roundRect(ctx, x0 + box + mid, y0, box, 30, 6);
		ctx.fill();
		panel(ctx, colors, x0 + box, y0, mid, 30);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#fff";
		ctx.font = "bold 17px 'Inter Variable', sans-serif";
		ctx.fillText(String(match.board.blue.total), x0 + box / 2, y0 + 15);
		ctx.fillText(String(match.board.red.total), x0 + box + mid + box / 2, y0 + 15);
		ctx.fillStyle = colors.text;
		ctx.font = "bold 13px 'Inter Variable', sans-serif";
		ctx.fillText(text, x0 + box + mid / 2, y0 + 15);
		ctx.font = "11px 'Inter Variable', sans-serif";
		ctx.fillStyle = colors.textDim;
		ctx.fillText(ellipsize(ctx, match.status, total + 120), w / 2, y0 + 42);
		ctx.textBaseline = "alphabetic";
	}
	drawField(ctx, colors, command, S, scale, xUp) {
		const { halfX, halfY } = command.field;
		const wall = .05;
		const p0 = S(-halfX - wall, -halfY - wall);
		const p1 = S(halfX + wall, halfY + wall);
		const ax = Math.min(p0[0], p1[0]);
		const ay = Math.min(p0[1], p1[1]);
		const pw = Math.abs(p1[0] - p0[0]);
		const ph = Math.abs(p1[1] - p0[1]);
		ctx.fillStyle = colors.wall;
		roundRect(ctx, ax, ay, pw, ph, 6);
		ctx.fill();
		const tile = halfX * 2 / 6;
		for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
			const x0 = -halfX + i * tile;
			const y0 = -halfY + j * tile;
			const corners = [S(x0, y0), S(x0 + tile, y0 + tile)];
			const sx = Math.min(corners[0][0], corners[1][0]);
			const sy = Math.min(corners[0][1], corners[1][1]);
			ctx.fillStyle = (i + j) % 2 === 0 ? colors.tileA : colors.tileB;
			ctx.fillRect(sx, sy, tile * scale, tile * scale);
		}
		ctx.strokeStyle = colors.seam;
		ctx.lineWidth = 1;
		for (let i = 1; i < 6; i++) {
			const a = -halfX + i * tile;
			line(ctx, S(a, -halfY), S(a, halfY));
			const b = -halfY + i * tile;
			line(ctx, S(-halfX, b), S(halfX, b));
		}
		ctx.strokeStyle = colors.wallEdge;
		ctx.lineWidth = 2;
		const c0 = S(-halfX, -halfY);
		const c1 = S(halfX, halfY);
		ctx.strokeRect(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]));
		const [kx, ky] = S(-halfX + .18, -halfY + .18);
		const [kxx, kxy] = S(-halfX + .42, -halfY + .18);
		const [kyx, kyy] = S(-halfX + .18, -halfY + .42);
		ctx.lineWidth = 2;
		ctx.strokeStyle = colors.miss;
		arrow(ctx, kx, ky, kxx, kxy, 6);
		ctx.strokeStyle = colors.hit;
		arrow(ctx, kx, ky, kyx, kyy, 6);
		ctx.font = "600 10px 'Azeret Mono', monospace";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = colors.miss;
		ctx.fillText("+X", kxx + (kxx - kx) * .35, kxy + (kxy - ky) * .35);
		ctx.fillStyle = colors.hit;
		ctx.fillText("+Y", kyx + (kyx - kx) * .35, kyy + (kyy - ky) * .35);
	}
	drawTarget(ctx, colors, command, S, scale) {
		const t = command.target;
		const a = S(t.x - t.sizeX / 2, t.y - t.sizeY / 2);
		const b = S(t.x + t.sizeX / 2, t.y + t.sizeY / 2);
		const x = Math.min(a[0], b[0]);
		const y = Math.min(a[1], b[1]);
		const ww = Math.abs(b[0] - a[0]);
		const hh = Math.abs(b[1] - a[1]);
		ctx.fillStyle = colors.targetFill;
		ctx.strokeStyle = colors.target;
		ctx.lineWidth = 2;
		roundRect(ctx, x, y, ww, hh, 4);
		ctx.fill();
		ctx.stroke();
		const [tx, ty] = S(t.x, t.y);
		ctx.lineWidth = 1;
		line(ctx, [tx - 6, ty], [tx + 6, ty]);
		line(ctx, [tx, ty - 6], [tx, ty + 6]);
		ctx.fillStyle = colors.target;
		ctx.font = "600 10px 'Azeret Mono', monospace";
		ctx.textAlign = "center";
		ctx.textBaseline = "bottom";
		ctx.fillText("TARGET " + t.z.toFixed(2) + " m", tx, y - 3);
	}
	drawGame(ctx, colors, command, S, scale) {
		const game = command.game;
		const rect = (minX, minY, maxX, maxY) => {
			const a = S(minX, minY);
			const b = S(maxX, maxY);
			return [
				Math.min(a[0], b[0]),
				Math.min(a[1], b[1]),
				Math.abs(b[0] - a[0]),
				Math.abs(b[1] - a[1])
			];
		};
		const { halfX } = command.field;
		for (const zone of game.zones) {
			const color = (alpha) => allianceColor(zone.alliance, alpha);
			if (zone.kind === "alliance-area") {
				const wallX = zone.minX < 0 ? -halfX : halfX;
				const band = .05;
				const [x, y, w, h] = rect(wallX < 0 ? wallX - band : wallX, zone.minY, wallX < 0 ? wallX : wallX + band, zone.maxY);
				ctx.fillStyle = color(.95);
				ctx.fillRect(x, y, w, h);
			} else if (zone.kind === "loading") {
				const [x, y, w, h] = rect(zone.minX, zone.minY, zone.maxX, zone.maxY);
				ctx.fillStyle = color(.16);
				ctx.fillRect(x, y, w, h);
				ctx.strokeStyle = color(.9);
				ctx.lineWidth = Math.max(1.5, .025 * scale);
				ctx.strokeRect(x, y, w, h);
				ctx.fillStyle = color(1);
				ctx.font = "600 9px 'Azeret Mono', monospace";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.save();
				ctx.translate(x + w / 2, y + h / 2);
				if (h > w) ctx.rotate(-Math.PI / 2);
				ctx.fillText("LOADING", 0, 0);
				ctx.restore();
			} else {
				const [x, y, w, h] = rect(zone.minX, zone.minY, zone.maxX, zone.maxY);
				ctx.fillStyle = color(.95);
				ctx.fillRect(x, y, Math.max(w, 3), Math.max(h, 3));
			}
		}
		const [fx, fy, fw, fh] = rect(game.frame.minX, game.frame.minY, game.frame.maxX, game.frame.maxY);
		ctx.setLineDash([5, 5]);
		ctx.strokeStyle = colors.textDim;
		ctx.lineWidth = 1;
		ctx.strokeRect(fx, fy, fw, fh);
		ctx.setLineDash([]);
		ctx.fillStyle = colors.wall;
		for (const leg of game.legs) {
			const [x, y, w, h] = rect(leg.minX, leg.minY, leg.maxX, leg.maxY);
			ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
		}
		for (const hive of game.hives) {
			const cells = game.cells.filter((c) => c.alliance === hive.alliance);
			ctx.strokeStyle = allianceColor(hive.alliance, .8);
			ctx.lineWidth = Math.max(2, .03 * scale);
			ctx.beginPath();
			cells.forEach((c, i) => {
				const [px, py] = S(c.x, c.y);
				if (i === 0) ctx.moveTo(px, py);
				else ctx.lineTo(px, py);
			});
			ctx.stroke();
			const [hx, hy] = S(hive.x, hive.y);
			ctx.fillStyle = colors.wall;
			ctx.beginPath();
			ctx.arc(hx, hy, Math.max(3, .03 * scale), 0, Math.PI * 2);
			ctx.fill();
		}
		for (const cell of game.cells) {
			if (!cell.up || cell.facing === null) continue;
			const len = .32;
			const [ax, ay] = S(cell.x, cell.y);
			const [bx, by] = S(cell.x + cell.facing[0] * len, cell.y + cell.facing[1] * len);
			ctx.strokeStyle = allianceColor(cell.alliance, cell.active ? 1 : .6);
			ctx.lineWidth = cell.active ? 2.5 : 1.5;
			ctx.setLineDash([4, 3]);
			line(ctx, [ax, ay], [bx, by]);
			ctx.setLineDash([]);
			arrow(ctx, ax + (bx - ax) * .55, ay + (by - ay) * .55, bx, by, 7);
			if (cell.active) {
				ctx.fillStyle = allianceColor(cell.alliance, 1);
				ctx.font = "600 9px 'Azeret Mono', monospace";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText("MOUTH", bx + (bx - ax) * .25, by + (by - ay) * .25);
			}
		}
		for (const cell of game.cells) {
			const [x, y, w, h] = rect(cell.x - cell.sizeX / 2, cell.y - cell.sizeY / 2, cell.x + cell.sizeX / 2, cell.y + cell.sizeY / 2);
			if (cell.active) {
				ctx.save();
				ctx.shadowColor = allianceColor(cell.alliance, .9);
				ctx.shadowBlur = 16;
				ctx.fillStyle = allianceColor(cell.alliance, .55);
				roundRect(ctx, x, y, w, h, 4);
				ctx.fill();
				ctx.restore();
			} else {
				ctx.fillStyle = allianceColor(cell.alliance, cell.up ? .35 : .1);
				roundRect(ctx, x, y, w, h, 4);
				ctx.fill();
			}
			ctx.strokeStyle = allianceColor(cell.alliance, cell.up ? 1 : .45);
			ctx.lineWidth = cell.active ? 2.5 : 1.5;
			if (!cell.up) ctx.setLineDash([4, 3]);
			roundRect(ctx, x, y, w, h, 4);
			ctx.stroke();
			ctx.setLineDash([]);
			if (cell.up) {
				ctx.fillStyle = "#fff";
				ctx.font = "600 9px 'Azeret Mono', monospace";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(cell.active ? "TARGET" : "UP", x + w / 2, y + h / 2);
			}
		}
		for (const flower of game.flowers) {
			const [cx, cy] = S(flower.x, flower.y);
			const r = Math.max(4, flower.diameter / 2 * scale);
			ctx.fillStyle = "#f2a7c9";
			for (let i = 0; i < 6; i++) {
				const a = i / 6 * Math.PI * 2;
				ctx.beginPath();
				ctx.arc(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9, r * .6, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.fillStyle = "#f2c94c";
			ctx.beginPath();
			ctx.arc(cx, cy, r * .7, 0, Math.PI * 2);
			ctx.fill();
		}
		const [lx, ly] = rect(-halfX, -halfX, halfX, halfX);
		ctx.fillStyle = colors.textDim;
		ctx.font = "600 10px 'Azeret Mono', monospace";
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillText(game.name, lx + 6, ly + 6);
	}
	drawRests(ctx, colors, command, S, scale) {
		const r = Math.max(3, .03 * scale);
		for (const rest of command.rests) {
			const [x, y] = S(rest.x, rest.y);
			if (rest.hit) {
				ctx.fillStyle = colors.hit;
				ctx.globalAlpha = .8;
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
				ctx.fill();
			} else {
				ctx.strokeStyle = colors.miss;
				ctx.globalAlpha = .8;
				ctx.lineWidth = 2;
				line(ctx, [x - r, y - r], [x + r, y + r]);
				line(ctx, [x - r, y + r], [x + r, y - r]);
			}
		}
		ctx.globalAlpha = 1;
	}
	drawTrail(ctx, colors, command, S) {
		const trail = command.trail;
		ctx.lineWidth = 3;
		ctx.lineCap = "round";
		for (let i = 1; i < trail.length; i++) {
			const alpha = i / trail.length * .6;
			ctx.strokeStyle = "rgba(" + colors.trail + "," + alpha.toFixed(3) + ")";
			line(ctx, S(trail[i - 1][0], trail[i - 1][1]), S(trail[i][0], trail[i][1]));
		}
		ctx.lineCap = "butt";
	}
	drawAim(ctx, colors, command, S) {
		const r = command.robot;
		const yaw = r.heading + r.turretYaw;
		const ox = r.x + Math.cos(r.heading) * r.shooterOffset;
		const oy = r.y + Math.sin(r.heading) * r.shooterOffset;
		const len = Math.max(.6, command.hud.solution.distance);
		ctx.setLineDash([6, 6]);
		ctx.lineWidth = 1.5;
		ctx.strokeStyle = command.hud.solution.valid ? colors.aimGood : colors.aimBad;
		line(ctx, S(ox, oy), S(ox + Math.cos(yaw) * len, oy + Math.sin(yaw) * len));
		ctx.setLineDash([]);
	}
	drawRobot(ctx, colors, command, S, scale, screenAngle) {
		const r = command.robot;
		const [x, y] = S(r.x, r.y);
		const L = r.length * scale;
		const W = r.width * scale;
		const speed = Math.hypot(r.vx, r.vy);
		if (speed > .05) {
			const [vx, vy] = S(r.x + r.vx * .5, r.y + r.vy * .5);
			ctx.strokeStyle = colors.accent;
			ctx.lineWidth = 2.5;
			arrow(ctx, x, y, vx, vy, 8);
		}
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(screenAngle(r.heading));
		ctx.save();
		ctx.translate((r.frameOffset ?? 0) * scale, 0);
		ctx.fillStyle = colors.shadow;
		roundRect(ctx, -L / 2 + 3, -W / 2 + 4, L, W, 6);
		ctx.fill();
		ctx.fillStyle = colors.wheel;
		const wl = L * .24;
		const ww = W * .12;
		for (const [sx, sy] of [
			[1, 1],
			[1, -1],
			[-1, 1],
			[-1, -1]
		]) {
			const px = sx * (L / 2 - wl / 2 - L * .05);
			const py = sy * (W / 2 - ww / 2);
			ctx.save();
			ctx.translate(px, py);
			if (r.drivetrain === "swerve" && speed > .05) {
				const rel = Math.atan2(r.vy, r.vx) - r.heading;
				ctx.rotate(-rel);
			}
			ctx.fillRect(-wl / 2, -ww / 2, wl, ww);
			if (r.drivetrain === "mecanum") {
				ctx.strokeStyle = "rgba(255,255,255,0.35)";
				ctx.lineWidth = 1;
				const dir = sx * sy;
				for (let k = -2; k <= 2; k++) line(ctx, [k * (wl / 5) - ww / 2, -ww / 2 * dir], [k * (wl / 5) + ww / 2, ww / 2 * dir]);
			}
			ctx.restore();
		}
		ctx.fillStyle = colors.robot;
		ctx.strokeStyle = r.wallContact ? colors.miss : command.game !== null ? allianceColor(command.game.alliance, 1) : colors.robotEdge;
		ctx.lineWidth = r.wallContact ? 3 : 1.5;
		roundRect(ctx, -L / 2 + wl * .15, -W / 2 + ww, L - wl * .3, W - ww * 2, 5);
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = colors.robotEdge;
		ctx.fillRect(L / 2 - wl * .15 - 4, -W / 2 + ww, 4, W - ww * 2);
		ctx.fillStyle = "rgba(11,10,6,0.82)";
		ctx.beginPath();
		ctx.moveTo(L * .28, 0);
		ctx.lineTo(L * .08, -W * .14);
		ctx.lineTo(L * .08, W * .14);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
		const tx = r.shooterOffset * scale;
		ctx.save();
		ctx.translate(Math.max(-L / 2, Math.min(L / 2, tx)), 0);
		ctx.rotate(-r.turretYaw);
		ctx.fillStyle = "#2b2b2b";
		ctx.fillRect(0, -3, L * .32, 6);
		ctx.beginPath();
		ctx.arc(0, 0, Math.max(5, L * .12), 0, Math.PI * 2);
		ctx.fillStyle = "#3a3a3a";
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.4)";
		ctx.lineWidth = 1;
		ctx.stroke();
		ctx.restore();
		ctx.restore();
	}
	drawBalls(ctx, colors, command, S, scale) {
		for (const b of command.balls) {
			const [x, y] = S(b.x, b.y);
			const r = b.radius * scale;
			ctx.fillStyle = colors.shadow;
			ctx.globalAlpha = Math.max(.15, 1 - b.z / 2.5);
			ctx.beginPath();
			ctx.ellipse(x + b.z * 6, y + b.z * 10, r, r * .8, 0, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
		for (const b of command.balls) {
			const [x, y] = S(b.x, b.y);
			const r = b.radius * scale * (1 + b.z * .35);
			const grad = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
			grad.addColorStop(0, "#fff7c2");
			grad.addColorStop(1, command.game?.pieceColor ?? colors.ball);
			ctx.fillStyle = grad;
			ctx.beginPath();
			ctx.arc(x, y, r, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = "rgba(0,0,0,0.35)";
			ctx.lineWidth = 1;
			ctx.stroke();
		}
	}
	layoutHud(ctx, command, w) {
		const items = (command.hud.input === "gamepad" ? DRIVE_KEY_HINTS.gamepad : DRIVE_KEY_HINTS.keyboard).map(([k, label]) => {
			ctx.font = "bold 11px 'Inter Variable', sans-serif";
			const kw = ctx.measureText(k).width + 12;
			ctx.font = "11px 'Inter Variable', sans-serif";
			return {
				k,
				label,
				kw,
				total: kw + 5 + ctx.measureText(label).width + 14
			};
		});
		const rows = [[]];
		let rowWidth = 0;
		for (const item of items) {
			if (rowWidth + item.total > w - 20 && rows[rows.length - 1].length > 0) {
				rows.push([]);
				rowWidth = 0;
			}
			rows[rows.length - 1].push(item);
			rowWidth += item.total;
		}
		const leftWidth = 250;
		const rightWidth = 210;
		const stacked = w < 490;
		return {
			rows,
			stacked,
			top: stacked ? 150 : 94,
			bottom: 44 + rows.length * 24,
			leftWidth,
			rightWidth
		};
	}
	drawHud(ctx, colors, command, w, h, layout) {
		const hud = command.hud;
		const lw = layout.leftWidth;
		panel(ctx, colors, 10, 10, lw, 46);
		ctx.textBaseline = "alphabetic";
		ctx.textAlign = "left";
		ctx.fillStyle = colors.text;
		ctx.font = "bold 20px 'Inter Variable', sans-serif";
		const speedText = hud.speed.toFixed(2);
		ctx.fillText(speedText, 20, 40);
		const speedWidth = ctx.measureText(speedText).width;
		ctx.font = "11px 'Inter Variable', sans-serif";
		ctx.fillStyle = colors.textDim;
		ctx.fillText("m/s", 24 + speedWidth, 40);
		ctx.fillText("heading", 98, 26);
		ctx.fillStyle = colors.text;
		ctx.font = "bold 13px 'Inter Variable', sans-serif";
		ctx.fillText(((hud.headingDeg % 360 + 360) % 360).toFixed(0) + "°", 98, 43);
		ctx.fillStyle = colors.textDim;
		ctx.font = "11px 'Inter Variable', sans-serif";
		ctx.fillText("wheel load", 156, 26);
		ctx.fillStyle = colors.keycap;
		roundRect(ctx, 156, 34, lw - 166, 8, 4);
		ctx.fill();
		if (hud.wheelLoad > .01) {
			ctx.fillStyle = hud.wheelLoad > .98 ? colors.miss : colors.accent;
			roundRect(ctx, 156, 34, (lw - 166) * hud.wheelLoad, 8, 4);
			ctx.fill();
		}
		const chipY = 64;
		let chipX = 10;
		chipX += chip(ctx, colors, chipX, chipY, hud.fieldCentric ? "FIELD-CENTRIC" : "ROBOT-CENTRIC", colors.accent) + 6;
		if (hud.intake) chipX += chip(ctx, colors, chipX, chipY, "INTAKE", colors.robot) + 6;
		if (hud.reverse) chipX += chip(ctx, colors, chipX, chipY, "REVERSE", colors.robot) + 6;
		chipX += chip(ctx, colors, chipX, chipY, hud.held > 0 ? "HOLDING " + hud.held + " / " + hud.capacity : "EMPTY · drive over a missed ball", hud.held > 0 ? colors.hit : colors.miss) + 6;
		chipX += chip(ctx, colors, chipX, chipY, hud.input === "gamepad" ? "GAMEPAD DRIVING" : "KEYBOARD", colors.textDim) + 6;
		{
			const g = hud.gamepad;
			const color = !g.connected ? PAD_OFF : g.active ? PAD_LIVE : PAD_READY;
			ctx.save();
			ctx.translate(chipX, chipY - 3);
			ctx.scale(.5, .5);
			const body = new Path2D(PAD_BODY);
			ctx.fillStyle = !g.connected ? "rgba(255,255,255,0.08)" : g.active ? "rgba(76,217,100,0.3)" : "rgba(242,206,0,0.2)";
			ctx.strokeStyle = color;
			ctx.lineWidth = 3;
			ctx.lineJoin = "round";
			if (g.connected && g.active) {
				ctx.shadowColor = PAD_LIVE;
				ctx.shadowBlur = 8;
			}
			ctx.fill(body);
			ctx.stroke(body);
			ctx.shadowBlur = 0;
			ctx.fillStyle = color;
			for (const [cx, cy, sx, sy] of [[
				21,
				17,
				g.sticks[0],
				g.sticks[1]
			], [
				43,
				27,
				g.sticks[2],
				g.sticks[3]
			]]) {
				ctx.beginPath();
				ctx.arc(cx + sx * 3.5, cy + sy * 3.5, 2.6, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.restore();
			chipX += 36;
			const text = !g.connected ? "NO CONTROLLER" : !g.windowFocused ? "CLICK WINDOW FOR CONTROLLER" : g.active ? "CONTROLLER LIVE" : "CONTROLLER READY";
			chipX += chip(ctx, colors, chipX, chipY, text, color) + 6;
		}
		if (hud.recording) {
			const blink = Math.floor(Date.now() / 500) % 2 === 0;
			chip(ctx, colors, chipX, chipY, (blink ? "● " : "○ ") + "REC " + formatTime(hud.recordTime), colors.rec);
		}
		const rw = layout.stacked ? lw : layout.rightWidth;
		const px = layout.stacked ? 10 : w - rw - 10;
		const py = layout.stacked ? 90 : 10;
		panel(ctx, colors, px, py, rw, 46);
		ctx.textAlign = "left";
		ctx.textBaseline = "alphabetic";
		ctx.fillStyle = colors.text;
		ctx.font = "bold 20px 'Inter Variable', sans-serif";
		const scoreText = hud.hits + " / " + hud.shots;
		ctx.fillText(scoreText, px + 12, py + 30);
		const scoreWidth = ctx.measureText(scoreText).width;
		ctx.font = "11px 'Inter Variable', sans-serif";
		ctx.fillStyle = colors.textDim;
		ctx.fillText("hits", px + 17 + scoreWidth, py + 30);
		const rate = hud.shots > 0 ? hud.hits / hud.shots : null;
		ctx.textAlign = "right";
		ctx.font = "bold 20px 'Inter Variable', sans-serif";
		ctx.fillStyle = rate === null ? colors.textDim : rate >= .8 ? colors.hit : rate < .5 ? colors.miss : colors.text;
		ctx.fillText(rate === null ? "—" : Math.round(rate * 100) + "%", px + rw - 12, py + 30);
		const feed = command.feed.filter((item) => item.age < 6);
		if (feed.length > 0 && !layout.stacked) {
			panel(ctx, colors, px, py + 52, rw, feed.length * 18 + 10);
			feed.forEach((item, i) => {
				const y = py + 52 + 18 + i * 18;
				ctx.globalAlpha = Math.min(1, Math.max(0, (6 - item.age) / 1.5));
				ctx.fillStyle = item.hit ? colors.hit : colors.miss;
				ctx.beginPath();
				ctx.arc(px + 12, y - 4, 4, 0, Math.PI * 2);
				ctx.fill();
				ctx.fillStyle = colors.text;
				ctx.textAlign = "left";
				ctx.font = "12px 'Inter Variable', sans-serif";
				ctx.fillText(ellipsize(ctx, item.text, rw - 30), px + 22, y);
			});
			ctx.globalAlpha = 1;
		}
		const hintTop = h - layout.rows.length * 24 - 4;
		const sol = hud.solution;
		const solText = sol.valid ? (hud.aim === "turret" ? "Turret locked · " : "Fixed shooter · ") + sol.exitSpeed.toFixed(2) + " m/s · " + sol.distance.toFixed(2) + " m to target" : "Can't score from here (" + sol.distance.toFixed(2) + " m) · drive in front of the CELL's open side (MOUTH arrow)";
		ctx.font = "bold 12px 'Inter Variable', sans-serif";
		const solShown = ellipsize(ctx, solText, w - 140);
		const sw = ctx.measureText(solShown).width + 34;
		const sy = hintTop - 32;
		panel(ctx, colors, w / 2 - sw / 2, sy, sw, 24);
		ctx.fillStyle = sol.valid ? colors.hit : colors.miss;
		ctx.beginPath();
		ctx.arc(w / 2 - sw / 2 + 13, sy + 12, 4.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = colors.text;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillText(solShown, w / 2 - sw / 2 + 24, sy + 12);
		if (w / 2 + sw / 2 + 60 < w) {
			ctx.font = "11px 'Inter Variable', sans-serif";
			ctx.textAlign = "right";
			ctx.fillStyle = hud.battery < 12 ? colors.miss : colors.textDim;
			ctx.fillText(hud.battery.toFixed(1) + " V", w - 12, sy + 12);
		}
		layout.rows.forEach((row, r) => {
			const total = row.reduce((a, p) => a + p.total, 0) - 14;
			let kx = Math.max(10, w / 2 - total / 2);
			const ky = hintTop + 12 + r * 24;
			for (const p of row) {
				ctx.fillStyle = colors.keycap;
				roundRect(ctx, kx, ky - 9, p.kw, 18, 4);
				ctx.fill();
				ctx.strokeStyle = colors.panelBorder;
				ctx.lineWidth = 1;
				ctx.stroke();
				ctx.fillStyle = colors.text;
				ctx.font = "bold 11px 'Inter Variable', sans-serif";
				ctx.textAlign = "center";
				ctx.fillText(p.k, kx + p.kw / 2, ky);
				ctx.fillStyle = colors.textDim;
				ctx.font = "11px 'Inter Variable', sans-serif";
				ctx.textAlign = "left";
				ctx.fillText(p.label, kx + p.kw + 5, ky);
				kx += p.total;
			}
		});
		ctx.textBaseline = "alphabetic";
	}
};
function ellipsize(ctx, text, maxWidth) {
	if (ctx.measureText(text).width <= maxWidth) return text;
	let out = text;
	while (out.length > 1 && ctx.measureText(out + "…").width > maxWidth) out = out.slice(0, -1);
	return out + "…";
}
function drawAllianceTag(ctx, x, y, alliance, me) {
	const text = alliance === "red" ? "RED" : "BLUE";
	ctx.font = "800 10px 'Orbitron', 'Inter Variable', sans-serif";
	const w = ctx.measureText(text).width + 14;
	const h = 15;
	const top = y - h - 5;
	ctx.save();
	ctx.globalAlpha = .9;
	ctx.beginPath();
	roundRect(ctx, x - w / 2, top, w, h, h / 2);
	ctx.moveTo(x - 4, top + h - .5);
	ctx.lineTo(x, y);
	ctx.lineTo(x + 4, top + h - .5);
	ctx.closePath();
	ctx.fillStyle = allianceColor(alliance, 1);
	ctx.fill();
	ctx.lineWidth = me ? 2 : 1;
	ctx.strokeStyle = me ? "#ffffff" : "rgba(0,0,0,0.45)";
	roundRect(ctx, x - w / 2, top, w, h, h / 2);
	ctx.stroke();
	ctx.fillStyle = "#ffffff";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(text, x, top + h / 2 + .5);
	ctx.restore();
}
function allianceColor(alliance, alpha) {
	return alliance === "red" ? "rgba(229,72,77," + alpha + ")" : "rgba(59,130,246," + alpha + ")";
}
function formatTime(seconds) {
	const m = Math.floor(seconds / 60);
	const s = seconds - m * 60;
	return m.toString().padStart(2, "0") + ":" + s.toFixed(1).padStart(4, "0");
}
function roundRect(ctx, x, y, w, h, r) {
	const rr = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
	ctx.beginPath();
	ctx.moveTo(x + rr, y);
	ctx.arcTo(x + w, y, x + w, y + h, rr);
	ctx.arcTo(x + w, y + h, x, y + h, rr);
	ctx.arcTo(x, y + h, x, y, rr);
	ctx.arcTo(x, y, x + w, y, rr);
	ctx.closePath();
}
function panel(ctx, colors, x, y, w, h) {
	ctx.fillStyle = colors.panel;
	ctx.strokeStyle = colors.panelBorder;
	ctx.lineWidth = 1;
	roundRect(ctx, x, y, w, h, 8);
	ctx.fill();
	ctx.stroke();
}
function chip(ctx, colors, x, y, text, color) {
	ctx.font = "600 10px 'Azeret Mono', monospace";
	const w = ctx.measureText(text).width + 14;
	ctx.fillStyle = colors.panel;
	ctx.strokeStyle = color;
	ctx.lineWidth = 1;
	roundRect(ctx, x, y, w, 18, 9);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = color;
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillText(text, x + 7, y + 9.5);
	ctx.textBaseline = "alphabetic";
	return w;
}
function line(ctx, a, b) {
	ctx.beginPath();
	ctx.moveTo(a[0], a[1]);
	ctx.lineTo(b[0], b[1]);
	ctx.stroke();
}
function arrow(ctx, x0, y0, x1, y1, head) {
	line(ctx, [x0, y0], [x1, y1]);
	const angle = Math.atan2(y1 - y0, x1 - x0);
	ctx.beginPath();
	ctx.moveTo(x1, y1);
	ctx.lineTo(x1 - head * Math.cos(angle - .45), y1 - head * Math.sin(angle - .45));
	ctx.moveTo(x1, y1);
	ctx.lineTo(x1 - head * Math.cos(angle + .45), y1 - head * Math.sin(angle + .45));
	ctx.stroke();
}
//#endregion
//#region src/hub/ScrollSensor.ts
var ScrollSensor = class {
	SIZE_PX = 1e6;
	RESET_MS = 1e3;
	container;
	callback;
	lastScrollUpdate = 0;
	resetNext = false;
	lastScrollLeft = 0;
	lastScrollTop = 0;
	panActive = false;
	panLastCursorX = 0;
	panLastCursorY = 0;
	lastCursorX = 0;
	lastCursorY = 0;
	constructor(container, callback, mouseControl = ScrollSensorMouseControl.PanX) {
		this.container = container;
		this.callback = callback;
		this.resetNext = true;
		this.container.addEventListener("scroll", () => {
			this.update();
		});
		this.container.addEventListener("keydown", (event) => {
			if (event.code === "Space") event.preventDefault();
		});
		if (mouseControl !== ScrollSensorMouseControl.None) {
			container.addEventListener("mousedown", (event) => {
				if (event.shiftKey) return;
				this.panActive = true;
				let x = event.clientX - container.getBoundingClientRect().x;
				let y = event.clientY - container.getBoundingClientRect().y;
				this.panLastCursorX = x;
				this.panLastCursorY = y;
			});
			container.addEventListener("mouseleave", () => {
				this.panActive = false;
			});
			container.addEventListener("mouseup", () => {
				this.panActive = false;
			});
			container.addEventListener("mousemove", (event) => {
				let cursorX = event.clientX - container.getBoundingClientRect().x;
				let cursorY = event.clientY - container.getBoundingClientRect().y;
				this.lastCursorX = cursorX;
				this.lastCursorY = cursorY;
				if (this.panActive) {
					callback(this.panLastCursorX - cursorX, mouseControl === ScrollSensorMouseControl.PanXY ? this.panLastCursorY - cursorY : 0, true, cursorX, cursorY);
					this.panLastCursorX = cursorX;
					this.panLastCursorY = cursorY;
				}
			});
		}
	}
	periodic() {
		let currentTime = (/* @__PURE__ */ new Date()).getTime();
		if (this.resetNext || currentTime - this.lastScrollUpdate > this.RESET_MS) {
			this.resetNext = false;
			this.reset();
		}
	}
	update() {
		this.lastScrollUpdate = (/* @__PURE__ */ new Date()).getTime();
		if (this.resetNext) {
			this.resetNext = false;
			this.reset();
		}
		if (this.container.offsetWidth === 0 && this.container.offsetHeight === 0) {
			this.resetNext = true;
			return;
		}
		let dx = this.container.scrollLeft - this.lastScrollLeft;
		let dy = this.container.scrollTop - this.lastScrollTop;
		this.lastScrollLeft = this.container.scrollLeft;
		this.lastScrollTop = this.container.scrollTop;
		this.callback(dx, dy, false, this.lastCursorX, this.lastCursorY);
	}
	reset() {
		let middle = this.SIZE_PX / 2;
		this.container.scrollLeft = middle;
		this.container.scrollTop = middle;
		this.lastScrollLeft = middle;
		this.lastScrollTop = middle;
	}
};
var ScrollSensorMouseControl;
(function(ScrollSensorMouseControl) {
	ScrollSensorMouseControl[ScrollSensorMouseControl["None"] = 0] = "None";
	ScrollSensorMouseControl[ScrollSensorMouseControl["PanX"] = 1] = "PanX";
	ScrollSensorMouseControl[ScrollSensorMouseControl["PanXY"] = 2] = "PanXY";
})(ScrollSensorMouseControl || (ScrollSensorMouseControl = {}));
//#endregion
//#region src/shared/renderers/Field2dRenderer.ts
var Field2dRenderer = class {
	CONTAINER;
	CANVAS;
	IMAGE;
	HEATMAP_CONTAINER;
	SCROLL_CONTAINER;
	scrollSensor;
	heatmap;
	lastImageSource = "";
	aspectRatio = 1;
	lastRenderState = "";
	imageLoadCount = 0;
	zoom = 1;
	pan = [0, 0];
	trackingMode = Field2dCameraMode.Unlocked;
	jumpToRobot = false;
	lastTrackingMode = Field2dCameraMode.Unlocked;
	lastFieldCenter;
	isFTC = false;
	lastCommand = null;
	constructor(root) {
		this.CONTAINER = root.getElementsByClassName("field-2d-canvas-container")[0];
		this.CANVAS = root.getElementsByClassName("field-2d-canvas")[0];
		this.IMAGE = document.createElement("img");
		this.HEATMAP_CONTAINER = root.getElementsByClassName("field-2d-heatmap-container")[0];
		this.heatmap = new Heatmap(this.HEATMAP_CONTAINER);
		this.IMAGE.addEventListener("load", () => this.imageLoadCount++);
		this.SCROLL_CONTAINER = root.getElementsByClassName("field-2d-scroll")[0];
		this.scrollSensor = new ScrollSensor(this.SCROLL_CONTAINER, (dx, dy, isPan, cursorX, cursorY) => {
			if (!this.lastCommand) return;
			let isVertical = this.lastCommand.orientation === Orientation.DEG_90 || this.lastCommand.orientation === Orientation.DEG_270;
			let containerWidth = this.CONTAINER.clientWidth;
			let containerHeight = this.CONTAINER.clientHeight;
			let visibleYOffset = document.body.classList.contains("satellite") ? 0 : -13;
			let boundingWidth = isVertical ? containerHeight - Math.abs(visibleYOffset * 2) : containerWidth;
			let boundingHeight = isVertical ? containerWidth : containerHeight - Math.abs(visibleYOffset * 2);
			let fieldData = window.assets?.field2ds.find((field) => field.id === this.lastCommand?.field);
			if (!fieldData) return;
			let fieldWidth = fieldData.bottomRight[0] - fieldData.topLeft[0];
			let fieldHeight = fieldData.bottomRight[1] - fieldData.topLeft[1];
			let topMargin = fieldData.topLeft[1];
			let bottomMargin = this.IMAGE.height - fieldData.bottomRight[1];
			let leftMargin = fieldData.topLeft[0];
			let rightMargin = this.IMAGE.width - fieldData.bottomRight[0];
			let margin = Math.min(topMargin, bottomMargin, leftMargin, rightMargin);
			let extendedFieldWidth = fieldWidth + margin * 2;
			let extendedFieldHeight = fieldHeight + margin * 2;
			let baseImageScalar = boundingWidth / boundingHeight > extendedFieldWidth / extendedFieldHeight ? boundingHeight / extendedFieldHeight : boundingWidth / extendedFieldWidth;
			let canvasCenterX = cursorX - containerWidth / 2;
			let canvasCenterY = cursorY - containerHeight / 2;
			if (isPan) {
				this.pan[0] += dx / (baseImageScalar * this.zoom);
				this.pan[1] += dy / (baseImageScalar * this.zoom);
			} else {
				let zoomChange = dy * -.005;
				let oldZoom = this.zoom;
				this.zoom = Math.min(10, Math.max(1, this.zoom + zoomChange));
				if (this.zoom !== oldZoom) {
					this.pan[0] += canvasCenterX / baseImageScalar * (1 / oldZoom - 1 / this.zoom);
					this.pan[1] += canvasCenterY / baseImageScalar * (1 / oldZoom - 1 / this.zoom);
				}
			}
			window.requestAnimationFrame(() => {
				if (this.lastCommand) this.render(this.lastCommand);
			});
		}, ScrollSensorMouseControl.PanXY);
		let startPx = null;
		this.SCROLL_CONTAINER.addEventListener("mousedown", (event) => {
			if (event.button === 2) startPx = [event.clientX, event.clientY];
		});
		this.SCROLL_CONTAINER.addEventListener("mouseup", (event) => {
			if (startPx && event.clientX === startPx[0] && event.clientY === startPx[1]) window.sendMainMessage("ask-2d-camera", {
				position: [event.clientX, event.clientY],
				selectedIndex: this.trackingMode
			});
			startPx = null;
		});
	}
	set2DCamera(index) {
		if (index >= 0 && index <= 2) {
			this.setTrackingMode(index);
			if (this.lastCommand) this.render(this.lastCommand);
		}
	}
	saveState() {
		return {
			zoom: this.zoom,
			pan: this.pan,
			trackingMode: this.trackingMode,
			isFTC: this.isFTC
		};
	}
	restoreState(state) {
		if (typeof state !== "object" || state === null) return;
		if ("zoom" in state && typeof state.zoom === "number") this.zoom = state.zoom;
		if ("pan" in state && Array.isArray(state.pan) && state.pan.length === 2) this.pan = state.pan;
		if ("trackingMode" in state && typeof state.trackingMode === "number") this.setTrackingMode(state.trackingMode);
		if ("isFTC" in state && typeof state.isFTC === "boolean") this.isFTC = state.isFTC;
	}
	setTrackingMode(mode) {
		if (mode !== Field2dCameraMode.Unlocked) this.jumpToRobot = true;
		this.trackingMode = mode;
	}
	getAspectRatio() {
		return this.aspectRatio;
	}
	render(command) {
		this.scrollSensor.periodic();
		this.lastCommand = command;
		let fieldData = window.assets?.field2ds.find((field) => field.id === command.field);
		if (!fieldData) return;
		if (fieldData.isFTC !== this.isFTC) {
			this.isFTC = fieldData.isFTC;
			this.zoom = 1;
			this.pan = [0, 0];
			this.trackingMode = 0;
		}
		let primaryRobotPose = null;
		let primaryRobotObj = command.objects.find((obj) => obj.type === "robot");
		if (primaryRobotObj && primaryRobotObj.poses.length > 0) primaryRobotPose = primaryRobotObj.poses[0].pose;
		let context = this.CANVAS.getContext("2d");
		let isVertical = command.orientation === Orientation.DEG_90 || command.orientation === Orientation.DEG_270;
		let visibleYOffset = document.body.classList.contains("satellite") ? 0 : -13;
		let width = isVertical ? this.CONTAINER.clientHeight : this.CONTAINER.clientWidth;
		let height = isVertical ? this.CONTAINER.clientWidth : this.CONTAINER.clientHeight;
		let boundingWidth = isVertical ? this.CONTAINER.clientHeight - Math.abs(visibleYOffset * 2) : this.CONTAINER.clientWidth;
		let boundingHeight = isVertical ? this.CONTAINER.clientWidth : this.CONTAINER.clientHeight - Math.abs(visibleYOffset * 2);
		if (this.trackingMode === Field2dCameraMode.RobotAndRotation) {
			let maxDim = Math.hypot(this.CONTAINER.clientWidth, this.CONTAINER.clientHeight);
			width = maxDim;
			height = maxDim;
		}
		let renderState = [
			width,
			height,
			window.devicePixelRatio,
			command,
			this.imageLoadCount,
			this.zoom,
			this.pan[0],
			this.pan[1],
			this.trackingMode
		];
		let renderStateString = JSON.stringify(renderState);
		if (renderStateString === this.lastRenderState) return;
		this.lastRenderState = renderStateString;
		this.CANVAS.style.width = width.toString() + "px";
		this.CANVAS.style.height = height.toString() + "px";
		this.CANVAS.width = width * window.devicePixelRatio;
		this.CANVAS.height = height * window.devicePixelRatio;
		context.scale(window.devicePixelRatio, window.devicePixelRatio);
		context.clearRect(0, 0, width, height);
		context.lineCap = "round";
		context.lineJoin = "round";
		let canvasRotation = 0;
		switch (command.orientation) {
			case Orientation.DEG_0:
				canvasRotation = 0;
				break;
			case Orientation.DEG_90:
				canvasRotation = -Math.PI / 2;
				break;
			case Orientation.DEG_180:
				canvasRotation = Math.PI;
				break;
			case Orientation.DEG_270:
				canvasRotation = Math.PI / 2;
				break;
		}
		if (this.trackingMode === Field2dCameraMode.RobotAndRotation && primaryRobotPose) canvasRotation += primaryRobotPose.rotation;
		this.CANVAS.style.transform = `translate(-50%, -50%) rotate(${canvasRotation}rad)`;
		if (fieldData.path !== this.lastImageSource) {
			this.lastImageSource = fieldData.path;
			this.IMAGE.src = fieldData.path;
		}
		if (!(this.IMAGE.width > 0 && this.IMAGE.height > 0)) return;
		let fieldWidth = fieldData.bottomRight[0] - fieldData.topLeft[0];
		let fieldHeight = fieldData.bottomRight[1] - fieldData.topLeft[1];
		let fieldCenterX = fieldWidth * .5 + fieldData.topLeft[0];
		let fieldCenterY = fieldHeight * .5 + fieldData.topLeft[1];
		let targetFieldX = fieldCenterX;
		let targetFieldY = fieldCenterY;
		if (this.trackingMode > Field2dCameraMode.Unlocked && primaryRobotPose) {
			let positionInches = [Units.convert(primaryRobotPose.translation[0], "meters", "inches"), Units.convert(primaryRobotPose.translation[1], "meters", "inches")];
			targetFieldX = scaleValue(positionInches[0], [-fieldData.widthInches / 2, fieldData.widthInches / 2], [fieldData.topLeft[0], fieldData.topLeft[0] + fieldWidth]);
			targetFieldY = scaleValue(positionInches[1], [-fieldData.heightInches / 2, fieldData.heightInches / 2], [fieldData.topLeft[1] + fieldHeight, fieldData.topLeft[1]]);
		}
		if (this.jumpToRobot) {
			this.pan = [0, 0];
			this.jumpToRobot = false;
		} else if (this.lastTrackingMode !== this.trackingMode && this.trackingMode === Field2dCameraMode.Unlocked && this.lastFieldCenter) {
			let dx = this.lastFieldCenter[0] - targetFieldX;
			let dy = this.lastFieldCenter[1] - targetFieldY;
			this.pan[0] = dx * Math.cos(canvasRotation) - dy * Math.sin(canvasRotation);
			this.pan[1] = dx * Math.sin(canvasRotation) + dy * Math.cos(canvasRotation);
		}
		this.lastTrackingMode = this.trackingMode;
		let panFieldX = this.pan[0] * Math.cos(-canvasRotation) - this.pan[1] * Math.sin(-canvasRotation);
		let panFieldY = this.pan[0] * Math.sin(-canvasRotation) + this.pan[1] * Math.cos(-canvasRotation);
		fieldCenterX = targetFieldX + panFieldX;
		fieldCenterY = targetFieldY + panFieldY;
		let topMargin = fieldData.topLeft[1];
		let bottomMargin = this.IMAGE.height - fieldData.bottomRight[1];
		let leftMargin = fieldData.topLeft[0];
		let rightMargin = this.IMAGE.width - fieldData.bottomRight[0];
		let margin = Math.min(topMargin, bottomMargin, leftMargin, rightMargin);
		let extendedFieldWidth = fieldWidth + margin * 2;
		let extendedFieldHeight = fieldHeight + margin * 2;
		let imageScalar = (boundingWidth / boundingHeight > extendedFieldWidth / extendedFieldHeight ? boundingHeight / extendedFieldHeight : boundingWidth / extendedFieldWidth) * this.zoom;
		if (this.trackingMode === Field2dCameraMode.Unlocked) {
			let fieldDisplayWidth = extendedFieldWidth * imageScalar;
			let fieldDisplayHeight = extendedFieldHeight * imageScalar;
			let panOffsetX = Math.sin(canvasRotation) * visibleYOffset / imageScalar;
			let panOffsetY = Math.cos(canvasRotation) * visibleYOffset / imageScalar;
			let marginX = Math.max(0, (fieldDisplayWidth - boundingWidth) * .5) / imageScalar;
			let minPanX = -marginX + panOffsetX;
			let maxPanX = marginX + panOffsetX;
			let marginY = Math.max(0, (fieldDisplayHeight - boundingHeight) * .5) / imageScalar;
			let minPanY = -marginY + panOffsetY;
			let maxPanY = marginY + panOffsetY;
			panFieldX = Math.max(minPanX, Math.min(maxPanX, panFieldX));
			panFieldY = Math.max(minPanY, Math.min(maxPanY, panFieldY));
			fieldCenterX = targetFieldX + panFieldX;
			fieldCenterY = targetFieldY + panFieldY;
			this.pan[0] = panFieldX * Math.cos(canvasRotation) - panFieldY * Math.sin(canvasRotation);
			this.pan[1] = panFieldX * Math.sin(canvasRotation) + panFieldY * Math.cos(canvasRotation);
		}
		this.lastFieldCenter = [fieldCenterX, fieldCenterY];
		let renderValues = [
			width * .5 - fieldCenterX * imageScalar,
			height * .5 - fieldCenterY * imageScalar,
			this.IMAGE.width * imageScalar,
			this.IMAGE.height * imageScalar
		];
		{
			let imgDx = renderValues[0];
			let imgDy = renderValues[1];
			let imgDw = renderValues[2];
			let imgDh = renderValues[3];
			let drawL = Math.max(imgDx, 0);
			let drawT = Math.max(imgDy, 0);
			let drawR = Math.min(imgDx + imgDw, width);
			let drawB = Math.min(imgDy + imgDh, height);
			if (drawR > drawL && drawB > drawT) {
				let sx = (drawL - imgDx) / imgDw * this.IMAGE.width;
				let sy = (drawT - imgDy) / imgDh * this.IMAGE.height;
				let sWidth = (drawR - drawL) / imgDw * this.IMAGE.width;
				let sHeight = (drawB - drawT) / imgDh * this.IMAGE.height;
				context.imageSmoothingEnabled = false;
				context.drawImage(this.IMAGE, sx, sy, sWidth, sHeight, drawL, drawT, drawR - drawL, drawB - drawT);
			}
		}
		this.aspectRatio = isVertical ? fieldHeight / fieldWidth : fieldWidth / fieldHeight;
		let canvasFieldLeft = renderValues[0] + fieldData.topLeft[0] * imageScalar;
		let canvasFieldTop = renderValues[1] + fieldData.topLeft[1] * imageScalar;
		let canvasFieldWidth = fieldWidth * imageScalar;
		let canvasFieldHeight = fieldHeight * imageScalar;
		let pixelsPerInch = (canvasFieldHeight / fieldData.heightInches + canvasFieldWidth / fieldData.widthInches) / 2;
		let robotLengthPixels = pixelsPerInch * command.size;
		let calcCoordinates = (translation) => {
			if (!fieldData) return [0, 0];
			let positionInches = [Units.convert(translation[0], "meters", "inches"), Units.convert(translation[1], "meters", "inches")];
			return [scaleValue(positionInches[0], [-fieldData.widthInches / 2, fieldData.widthInches / 2], [canvasFieldLeft, canvasFieldLeft + canvasFieldWidth]), scaleValue(positionInches[1], [-fieldData.heightInches / 2, fieldData.heightInches / 2], [canvasFieldTop + canvasFieldHeight, canvasFieldTop])];
		};
		let drawRobot = (pose, swerveModuleVelocities, bumperColor, ghostColor) => {
			let centerPos = calcCoordinates(pose.translation);
			let rotation = pose.rotation;
			context.fillStyle = ghostColor !== void 0 ? ghostColor : "#222";
			context.strokeStyle = ghostColor !== void 0 ? ghostColor : bumperColor !== void 0 ? bumperColor : "white";
			context.lineWidth = (fieldData.isFTC ? 1 : 3) * pixelsPerInch;
			let backLeft = transformPx(centerPos, rotation, [robotLengthPixels * -.5, robotLengthPixels * .5]);
			let frontLeft = transformPx(centerPos, rotation, [robotLengthPixels * .5, robotLengthPixels * .5]);
			let frontRight = transformPx(centerPos, rotation, [robotLengthPixels * .5, robotLengthPixels * -.5]);
			let backRight = transformPx(centerPos, rotation, [robotLengthPixels * -.5, robotLengthPixels * -.5]);
			context.beginPath();
			context.moveTo(frontLeft[0], frontLeft[1]);
			context.lineTo(frontRight[0], frontRight[1]);
			context.lineTo(backRight[0], backRight[1]);
			context.lineTo(backLeft[0], backLeft[1]);
			context.closePath();
			if (ghostColor === void 0) {
				context.fill();
				context.stroke();
			} else {
				context.globalAlpha = .2;
				context.fill();
				context.globalAlpha = 1;
				context.stroke();
			}
			context.strokeStyle = "white";
			context.lineWidth = (fieldData.isFTC ? 1 : 1.5) * pixelsPerInch;
			let arrowBack = transformPx(centerPos, rotation, [robotLengthPixels * -.3, 0]);
			let arrowFront = transformPx(centerPos, rotation, [robotLengthPixels * .3, 0]);
			let arrowLeft = transformPx(centerPos, rotation, [robotLengthPixels * .15, robotLengthPixels * .15]);
			let arrowRight = transformPx(centerPos, rotation, [robotLengthPixels * .15, robotLengthPixels * -.15]);
			context.beginPath();
			context.moveTo(arrowBack[0], arrowBack[1]);
			context.lineTo(arrowFront[0], arrowFront[1]);
			context.lineTo(arrowLeft[0], arrowLeft[1]);
			context.moveTo(arrowFront[0], arrowFront[1]);
			context.lineTo(arrowRight[0], arrowRight[1]);
			context.stroke();
			[
				[1, 1],
				[1, -1],
				[-1, 1],
				[-1, -1]
			].forEach((corner, index) => {
				let moduleCenterPx = transformPx(centerPos, rotation, [robotLengthPixels / 2 * corner[0], robotLengthPixels / 2 * corner[1]]);
				let drawModuleData = (state, color) => {
					let fullRotation = rotation + state.angle;
					context.strokeStyle = color;
					if (Math.abs(state.velocity) <= .001) return;
					let vectorSpeed = state.velocity / 5;
					let vectorRotation = fullRotation;
					if (state.velocity < 0) {
						vectorSpeed *= -1;
						vectorRotation += Math.PI;
					}
					if (vectorSpeed < .05) return;
					let vectorLength = pixelsPerInch * 36 * vectorSpeed;
					let arrowBack = transformPx(moduleCenterPx, vectorRotation, [0, 0]);
					let arrowFront = transformPx(moduleCenterPx, vectorRotation, [vectorLength, 0]);
					let arrowLeft = transformPx(moduleCenterPx, vectorRotation, [vectorLength - pixelsPerInch * 4, pixelsPerInch * 4]);
					let arrowRight = transformPx(moduleCenterPx, vectorRotation, [vectorLength - pixelsPerInch * 4, pixelsPerInch * -4]);
					context.beginPath();
					context.moveTo(...arrowBack);
					context.lineTo(...arrowFront);
					context.moveTo(...arrowLeft);
					context.lineTo(...arrowFront);
					context.lineTo(...arrowRight);
					context.stroke();
				};
				swerveModuleVelocities.forEach((set) => {
					if (index < set.values.length) drawModuleData(set.values[index], set.color);
				});
			});
		};
		if (fieldData.isFTC && fieldData.useGrid) {
			context.beginPath();
			context.strokeStyle = `rgb(0 0 0 / 10%`;
			context.lineWidth = .3 * pixelsPerInch;
			for (let i = 1; i <= 5; i++) {
				const lineDistance = canvasFieldHeight / 6 * i;
				context.moveTo(canvasFieldLeft, canvasFieldTop + lineDistance);
				context.lineTo(canvasFieldLeft + canvasFieldWidth, canvasFieldTop + lineDistance);
				context.moveTo(canvasFieldLeft + lineDistance, canvasFieldTop);
				context.lineTo(canvasFieldLeft + lineDistance, canvasFieldTop + canvasFieldHeight);
			}
			context.stroke();
			context.closePath();
		}
		let heatmapTranslations = [];
		command.objects.filter((object) => object.type === "heatmap").forEach((object) => {
			heatmapTranslations = heatmapTranslations.concat(object.poses.map((pose) => pose.pose.translation));
		});
		this.heatmap.update(heatmapTranslations, [fieldWidth, fieldHeight], [Units.convert(fieldData.widthInches, "inches", "meters"), Units.convert(fieldData.heightInches, "inches", "meters")]);
		let heatmapCanvas = this.heatmap.getCanvas();
		if (heatmapCanvas !== null) context.drawImage(heatmapCanvas, canvasFieldLeft, canvasFieldTop, canvasFieldWidth, canvasFieldHeight);
		const renderingOrder = [
			"trajectory",
			"robot",
			"ghost",
			"arrow"
		];
		command.objects.toSorted((objA, objB) => renderingOrder.indexOf(objA.type) - renderingOrder.indexOf(objB.type)).forEach((object) => {
			switch (object.type) {
				case "trajectory":
					context.strokeStyle = object.color;
					context.lineWidth = 2 * pixelsPerInch * (object.size === "bold" ? 3 : 1);
					context.lineCap = "round";
					context.lineJoin = "round";
					context.beginPath();
					let firstPoint = true;
					object.poses.forEach((pose) => {
						if (firstPoint) {
							context.moveTo(...calcCoordinates(pose.pose.translation));
							firstPoint = false;
						} else context.lineTo(...calcCoordinates(pose.pose.translation));
					});
					context.stroke();
					break;
				case "robot":
					object.poses.forEach((pose, index) => {
						let trailCoordinates = [];
						object.trails[index].forEach((translation) => {
							let coordinates = calcCoordinates(translation);
							trailCoordinates.push(coordinates);
						});
						context.strokeStyle = "rgba(170, 170, 170)";
						context.lineCap = "round";
						context.lineJoin = "round";
						trailCoordinates.forEach((position, index) => {
							if (index === 0) return;
							let previous = trailCoordinates[index - 1];
							let current = position;
							let lineWidth = 1 - Math.abs(index - trailCoordinates.length / 2) / (trailCoordinates.length / 2);
							if (lineWidth > .75) lineWidth = 1;
							else lineWidth = scaleValue(lineWidth, [0, .75], [0, 1]);
							context.lineWidth = lineWidth * pixelsPerInch;
							context.beginPath();
							context.moveTo(previous[0], previous[1]);
							context.lineTo(current[0], current[1]);
							context.stroke();
						});
						let robotPos = calcCoordinates(pose.pose.translation);
						object.visionTargets.forEach((target) => {
							context.strokeStyle = target.annotation.visionColor === void 0 ? "#00ff00" : target.annotation.visionColor;
							context.lineWidth = 1 * pixelsPerInch * (target.annotation.visionSize === "bold" ? 3 : 1);
							context.beginPath();
							context.moveTo(robotPos[0], robotPos[1]);
							context.lineTo(...calcCoordinates(target.pose.translation));
							context.stroke();
						});
						drawRobot(pose.pose, object.swerveModuleVelocities, object.bumperColor);
					});
					break;
				case "ghost":
					object.poses.forEach((pose) => {
						let robotPos = calcCoordinates(pose.pose.translation);
						object.visionTargets.forEach((target) => {
							context.strokeStyle = target.annotation.visionColor === void 0 ? "#00ff00" : target.annotation.visionColor;
							context.lineWidth = 1 * pixelsPerInch;
							context.beginPath();
							context.moveTo(robotPos[0], robotPos[1]);
							context.lineTo(...calcCoordinates(target.pose.translation));
							context.stroke();
						});
						drawRobot(pose.pose, object.swerveModuleVelocities, void 0, object.color);
					});
					break;
				case "arrow":
					let offsetIndex = [
						"front",
						"center",
						"back"
					].indexOf(object.position);
					object.poses.forEach((pose) => {
						let position = calcCoordinates(pose.pose.translation);
						let rotation = pose.pose.rotation;
						context.strokeStyle = "white";
						context.lineCap = "round";
						context.lineJoin = "round";
						context.lineWidth = 1.5 * pixelsPerInch;
						let arrowBack = transformPx(position, rotation, [robotLengthPixels * (-.6 + .3 * offsetIndex), 0]);
						let arrowFront = transformPx(position, rotation, [robotLengthPixels * (.3 * offsetIndex), 0]);
						let arrowLeft = transformPx(position, rotation, [robotLengthPixels * (-.15 + .3 * offsetIndex), robotLengthPixels * .15]);
						let arrowRight = transformPx(position, rotation, [robotLengthPixels * (-.15 + .3 * offsetIndex), robotLengthPixels * -.15]);
						let crossbarLeft = transformPx(position, rotation, [0, robotLengthPixels * (offsetIndex === 0 ? .15 : .1)]);
						let crossbarRight = transformPx(position, rotation, [0, robotLengthPixels * -(offsetIndex === 0 ? .15 : .1)]);
						context.beginPath();
						context.moveTo(arrowBack[0], arrowBack[1]);
						context.lineTo(arrowFront[0], arrowFront[1]);
						context.lineTo(arrowLeft[0], arrowLeft[1]);
						context.moveTo(arrowFront[0], arrowFront[1]);
						context.lineTo(arrowRight[0], arrowRight[1]);
						context.stroke();
						context.beginPath();
						context.moveTo(crossbarLeft[0], crossbarLeft[1]);
						context.lineTo(crossbarRight[0], crossbarRight[1]);
						context.stroke();
					});
					break;
			}
		});
	}
};
var Orientation;
(function(Orientation) {
	Orientation[Orientation["DEG_0"] = 0] = "DEG_0";
	Orientation[Orientation["DEG_90"] = 1] = "DEG_90";
	Orientation[Orientation["DEG_180"] = 2] = "DEG_180";
	Orientation[Orientation["DEG_270"] = 3] = "DEG_270";
})(Orientation || (Orientation = {}));
//#endregion
//#region src/shared/renderers/JoysticksRenderer.ts
var JoysticksRenderer = class {
	CANVAS;
	IMAGES = [];
	YELLOW_COLOR = "#ffff00";
	BLACK_COLOR = "#222222";
	WHITE_COLOR = "#eeeeee";
	lastRenderState = "";
	imageLoadCount = 0;
	constructor(root) {
		this.CANVAS = root.getElementsByTagName("canvas")[0];
		for (let i = 0; i < 6; i++) {
			let image = document.createElement("img");
			this.IMAGES.push(image);
			image.addEventListener("load", () => {
				this.imageLoadCount++;
			});
		}
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	getAspectRatio() {
		return null;
	}
	render(command) {
		let context = this.CANVAS.getContext("2d");
		let canvasWidth = this.CANVAS.clientWidth;
		let canvasHeight = this.CANVAS.clientHeight;
		let isLight = !window.matchMedia("(prefers-color-scheme: dark)").matches;
		let renderState = [
			canvasWidth,
			canvasHeight,
			isLight,
			window.devicePixelRatio,
			command,
			this.imageLoadCount
		];
		let renderStateString = JSON.stringify(renderState);
		if (renderStateString === this.lastRenderState) return;
		this.lastRenderState = renderStateString;
		this.CANVAS.width = canvasWidth * window.devicePixelRatio;
		this.CANVAS.height = canvasHeight * window.devicePixelRatio;
		context.scale(window.devicePixelRatio, window.devicePixelRatio);
		context.clearRect(0, 0, canvasWidth, canvasHeight);
		command.forEach((joystick, index) => {
			let config = window.assets?.joysticks.find((joystickConfig) => joystickConfig.name === joystick.layout);
			let imageElement = this.IMAGES[index];
			if (config) {
				if (imageElement.src !== config.path) imageElement.src = config.path;
				if (!(imageElement.width > 0 && imageElement.height > 0)) return;
			}
			let joystickRegionWidth, joystickRegionHeight, joystickRegionLeft, joystickRegionTop;
			switch (command.length) {
				case 1:
					joystickRegionWidth = canvasWidth;
					joystickRegionHeight = canvasHeight;
					joystickRegionLeft = 0;
					joystickRegionTop = 0;
					break;
				case 2:
					joystickRegionWidth = canvasWidth / 2;
					joystickRegionHeight = canvasHeight;
					joystickRegionLeft = joystickRegionWidth * index;
					joystickRegionTop = 0;
					break;
				case 3:
					joystickRegionHeight = canvasHeight / 2;
					if (index < 2) {
						joystickRegionWidth = canvasWidth / 2;
						joystickRegionLeft = joystickRegionWidth * index;
						joystickRegionTop = 0;
					} else {
						joystickRegionWidth = canvasWidth;
						joystickRegionLeft = 0;
						joystickRegionTop = canvasHeight / 2;
					}
					break;
				case 4:
					joystickRegionWidth = canvasWidth / 2;
					joystickRegionHeight = canvasHeight / 2;
					if (index < 2) {
						joystickRegionLeft = joystickRegionWidth * index;
						joystickRegionTop = 0;
					} else {
						joystickRegionLeft = joystickRegionWidth * (index - 2);
						joystickRegionTop = joystickRegionHeight;
					}
					break;
				case 5:
					joystickRegionHeight = canvasHeight / 2;
					if (index < 2) {
						joystickRegionWidth = canvasWidth / 2;
						joystickRegionLeft = joystickRegionWidth * index;
						joystickRegionTop = 0;
					} else {
						joystickRegionWidth = canvasWidth / 3;
						joystickRegionLeft = joystickRegionWidth * (index - 2);
						joystickRegionTop = joystickRegionHeight;
					}
					break;
				case 6:
					joystickRegionHeight = canvasHeight / 2;
					if (index < 3) {
						joystickRegionWidth = canvasWidth / 3;
						joystickRegionLeft = joystickRegionWidth * index;
						joystickRegionTop = 0;
					} else {
						joystickRegionWidth = canvasWidth / 3;
						joystickRegionLeft = joystickRegionWidth * (index - 3);
						joystickRegionTop = joystickRegionHeight;
					}
					break;
				default: return;
			}
			let joystickLeft, joystickTop, joystickWidth, joystickHeight, backgroundWidth, backgroundHeight;
			if (config) {
				backgroundWidth = imageElement.width;
				backgroundHeight = imageElement.height;
			} else {
				let rowCount = Math.ceil(joystick.state.buttons.length / 6) + Math.ceil(joystick.state.axes.length / 6) + Math.ceil(joystick.state.povs.length / 6) + Math.ceil(joystick.state.touchpads.length / 6);
				backgroundWidth = 40 + Math.max(Math.min(joystick.state.buttons.length, 6), Math.min(joystick.state.axes.length, 6), Math.min(joystick.state.povs.length, 6), joystick.state.touchpads.length > 0 ? Math.min(joystick.state.touchpads.length * 2, 6) : 1, 1) * 100;
				backgroundHeight = 40 + rowCount * 100;
			}
			let sourceAspectRatio = backgroundWidth / backgroundHeight;
			if (sourceAspectRatio > joystickRegionWidth / joystickRegionHeight) {
				joystickLeft = joystickRegionLeft;
				joystickTop = joystickRegionTop + joystickRegionHeight / 2 - joystickRegionWidth / sourceAspectRatio / 2;
				joystickWidth = joystickRegionWidth;
				joystickHeight = joystickRegionWidth / sourceAspectRatio;
			} else {
				joystickLeft = joystickRegionLeft + joystickRegionWidth / 2 - joystickRegionHeight * sourceAspectRatio / 2;
				joystickTop = joystickRegionTop;
				joystickWidth = joystickRegionHeight * sourceAspectRatio;
				joystickHeight = joystickRegionHeight;
			}
			if (config) context.drawImage(imageElement, joystickLeft, joystickTop, joystickWidth, joystickHeight);
			let drawButton = (isYellow, isEllipse, centerPx, sizePx, active) => {
				let color = isYellow ? this.YELLOW_COLOR : isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
				context.fillStyle = color;
				context.strokeStyle = color;
				context.lineWidth = 5;
				context.beginPath();
				let scaledCenterPx = [scaleValue(centerPx[0], [0, backgroundWidth], [joystickLeft, joystickLeft + joystickWidth]), scaleValue(centerPx[1], [0, backgroundHeight], [joystickTop, joystickTop + joystickHeight])];
				let scaledSizePx = [sizePx[0] / backgroundWidth * joystickWidth, sizePx[1] / backgroundHeight * joystickHeight];
				if (isEllipse) context.ellipse(scaledCenterPx[0], scaledCenterPx[1], scaledSizePx[0] / 2, scaledSizePx[1] / 2, 0, 0, Math.PI * 2);
				else context.rect(scaledCenterPx[0] - scaledSizePx[0] / 2, scaledCenterPx[1] - scaledSizePx[1] / 2, scaledSizePx[0], scaledSizePx[1]);
				context.stroke();
				if (active) context.fill();
				return [
					scaledCenterPx[0],
					scaledCenterPx[1],
					scaledSizePx[0],
					scaledSizePx[1]
				];
			};
			let drawJoystick = (isYellow, centerPx, radiusPx, xValue, yValue, buttonActive) => {
				let color = isYellow ? this.YELLOW_COLOR : isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
				context.fillStyle = color;
				context.strokeStyle = color;
				context.lineWidth = 5;
				context.beginPath();
				context.ellipse(scaleValue(centerPx[0], [0, backgroundWidth], [joystickLeft, joystickLeft + joystickWidth]), scaleValue(centerPx[1], [0, backgroundHeight], [joystickTop, joystickTop + joystickHeight]), radiusPx / backgroundWidth * joystickWidth, radiusPx / backgroundHeight * joystickHeight, 0, 0, Math.PI * 2);
				context.stroke();
				context.beginPath();
				let stickX = scaleValue(centerPx[0] + radiusPx * xValue, [0, imageElement.width], [joystickLeft, joystickLeft + joystickWidth]);
				let stickY = scaleValue(centerPx[1] - radiusPx * yValue, [0, imageElement.height], [joystickTop, joystickTop + joystickHeight]);
				let stickRadius = radiusPx * .75 / imageElement.width * joystickWidth;
				context.ellipse(stickX, stickY, stickRadius, stickRadius, 0, 0, Math.PI * 2);
				context.fill();
				if (buttonActive) {
					context.font = (stickRadius * 1.25).toString() + "px sans-serif";
					context.textAlign = "center";
					context.textBaseline = "middle";
					context.fillStyle = "#000000";
					context.fillText("X", stickX, stickY);
				}
			};
			let drawAxis = (isYellow, centerPx, sizePx, scaledValue) => {
				let color = isYellow ? this.YELLOW_COLOR : isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
				context.fillStyle = color;
				context.strokeStyle = color;
				context.lineWidth = 5;
				let x = scaleValue(centerPx[0] - sizePx[0] / 2, [0, backgroundWidth], [joystickLeft, joystickLeft + joystickWidth]);
				let y = scaleValue(centerPx[1] - sizePx[1] / 2, [0, backgroundHeight], [joystickTop, joystickTop + joystickHeight]);
				let width = sizePx[0] / backgroundWidth * joystickWidth;
				let height = sizePx[1] / backgroundHeight * joystickHeight;
				scaledValue = Math.max(Math.min(scaledValue, 1), 0);
				context.strokeRect(x, y, width, height);
				context.fillRect(x, y + height - height * scaledValue, width, height * scaledValue);
				return [
					x,
					y,
					width,
					height
				];
			};
			if (config) {
				let isSDL = joystick.state.mapping === "sdl";
				config.components.forEach((component) => {
					switch (component.type) {
						case "button":
							let active = false;
							let sourcePov = isSDL ? component.sdlSourcePov : component.niSourcePov;
							let sourceIndex = isSDL ? component.sdlSourceIndex : component.niSourceIndex;
							if (sourcePov !== void 0 && sourceIndex !== void 0) {
								let pov = joystick.state.povs.find((p) => p.id === sourceIndex);
								if (pov) {
									let povValue = pov.angle;
									switch (sourcePov) {
										case "up":
											active = povValue === 315 || povValue === 0 || povValue === 45;
											break;
										case "right":
											active = povValue === 45 || povValue === 90 || povValue === 135;
											break;
										case "down":
											active = povValue === 135 || povValue === 180 || povValue === 225;
											break;
										case "left":
											active = povValue === 225 || povValue === 270 || povValue === 315;
											break;
									}
								}
							} else if (sourceIndex !== void 0) {
								let button = joystick.state.buttons.find((b) => b.id === sourceIndex);
								if (button) active = button.state;
							}
							drawButton(component.isYellow, component.isEllipse, component.centerPx, component.sizePx, active);
							break;
						case "joystick":
							let xValue = 0, yValue = 0, buttonActive = false;
							let xSourceIndex = isSDL ? component.sdlXSourceIndex : component.niXSourceIndex;
							let xSourceInverted = isSDL ? component.sdlXSourceInverted : component.niXSourceInverted;
							let ySourceIndex = isSDL ? component.sdlYSourceIndex : component.niYSourceIndex;
							let ySourceInverted = isSDL ? component.sdlYSourceInverted : component.niYSourceInverted;
							let buttonSourceIndex = isSDL ? component.sdlButtonSourceIndex : component.niButtonSourceIndex;
							if (xSourceIndex !== void 0) {
								let xAxis = joystick.state.axes.find((a) => a.id === xSourceIndex);
								if (xAxis) {
									xValue = xAxis.value;
									if (xSourceInverted) xValue *= -1;
								}
							}
							if (ySourceIndex !== void 0) {
								let yAxis = joystick.state.axes.find((a) => a.id === ySourceIndex);
								if (yAxis) {
									yValue = yAxis.value;
									if (ySourceInverted) yValue *= -1;
								}
							}
							if (buttonSourceIndex !== void 0) {
								let button = joystick.state.buttons.find((b) => b.id === buttonSourceIndex);
								if (button) buttonActive = button.state;
							}
							drawJoystick(component.isYellow, component.centerPx, component.radiusPx, xValue, yValue, buttonActive);
							break;
						case "axis":
							let scaledValue = 0;
							let sourceIndexAxis = isSDL ? component.sdlSourceIndex : component.niSourceIndex;
							let sourceRangeAxis = isSDL ? component.sdlSourceRange : component.niSourceRange;
							if (sourceIndexAxis !== void 0) {
								let axis = joystick.state.axes.find((a) => a.id === sourceIndexAxis);
								if (axis) {
									let range = sourceRangeAxis ?? [-1, 1];
									scaledValue = scaleValue(axis.value, range, [0, 1]);
								}
							}
							drawAxis(component.isYellow, component.centerPx, component.sizePx, scaledValue);
							break;
						case "touchpad":
							if (isSDL && component.sdlSourceIndex !== void 0) {
								let layout = drawButton(component.isYellow, false, component.centerPx, component.sizePx, false);
								let touchpadState = joystick.state.touchpads[component.sdlSourceIndex];
								if (touchpadState) touchpadState.forEach((finger) => {
									if (finger.down && finger.x >= 0 && finger.x <= 1 && finger.y >= 0 && finger.y <= 1) {
										let canvasX = layout[0] - layout[2] / 2 + finger.x * layout[2];
										let canvasY = layout[1] - layout[3] / 2 + finger.y * layout[3];
										context.fillStyle = component.isYellow ? this.YELLOW_COLOR : isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
										context.beginPath();
										context.arc(canvasX, canvasY, 8, 0, Math.PI * 2);
										context.fill();
									}
								});
							}
							break;
					}
				});
			} else {
				let buttonRows = Math.ceil(joystick.state.buttons.length / 6);
				joystick.state.buttons.forEach((button, index) => {
					let buttonLayout = drawButton(false, false, [70 + index % 6 * 100, 70 + Math.floor(index / 6) * 100], [60, 60], button.state);
					context.font = (buttonLayout[3] * .5).toString() + "px sans-serif";
					context.textAlign = "center";
					context.textBaseline = "middle";
					context.fillStyle = isLight === button.state ? this.WHITE_COLOR : this.BLACK_COLOR;
					context.fillText(button.id.toString(), buttonLayout[0], buttonLayout[1]);
				});
				let axisRows = Math.ceil(joystick.state.axes.length / 6);
				joystick.state.axes.forEach((axis, index) => {
					let axisLayout = drawAxis(false, [95 + index % 6 * 100, 70 + (Math.floor(index / 6) + buttonRows) * 100], [30, 80], scaleValue(axis.value, [-1, 1], [0, 1]));
					context.font = (axisLayout[3] * .6).toString() + "px sans-serif";
					context.textAlign = "center";
					context.textBaseline = "middle";
					context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
					context.fillText(axis.id.toString(), axisLayout[0] - axisLayout[2], axisLayout[1] + axisLayout[3] / 2);
				});
				let povRows = Math.ceil(joystick.state.povs.length / 6);
				joystick.state.povs.forEach((pov, index) => {
					let povCenter = [70 + index % 6 * 100, 70 + (Math.floor(index / 6) + buttonRows + axisRows) * 100];
					let povValue = pov.angle;
					let upActive = povValue === 315 || povValue === 0 || povValue === 45;
					let rightActive = povValue === 45 || povValue === 90 || povValue === 135;
					let downActive = povValue === 135 || povValue === 180 || povValue === 225;
					let leftActive = povValue === 225 || povValue === 270 || povValue === 315;
					drawButton(false, false, [povCenter[0], povCenter[1] - 30], [40, 20], upActive);
					drawButton(false, false, [povCenter[0] + 30, povCenter[1]], [20, 40], rightActive);
					drawButton(false, false, [povCenter[0], povCenter[1] + 30], [40, 20], downActive);
					drawButton(false, false, [povCenter[0] - 30, povCenter[1]], [20, 40], leftActive);
					let scaledPovCenter = [scaleValue(povCenter[0], [0, backgroundWidth], [joystickLeft, joystickLeft + joystickWidth]), scaleValue(povCenter[1], [0, backgroundHeight], [joystickTop, joystickTop + joystickHeight])];
					context.font = (40 / backgroundWidth * joystickWidth * .6).toString() + "px sans-serif";
					context.textAlign = "center";
					context.textBaseline = "middle";
					context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
					context.fillText(pov.id.toString(), scaledPovCenter[0], scaledPovCenter[1]);
				});
				Math.ceil(joystick.state.touchpads.length / 6);
				joystick.state.touchpads.forEach((touchpad, index) => {
					let touchpadLayout = drawButton(false, false, [95 + index * 140, 70 + (Math.floor(index / 6) + buttonRows + axisRows + povRows) * 100], [80, 80], false);
					touchpad.forEach((finger) => {
						if (finger.down && finger.x >= 0 && finger.x <= 1 && finger.y >= 0 && finger.y <= 1) {
							let canvasX = touchpadLayout[0] - touchpadLayout[2] / 2 + finger.x * touchpadLayout[2];
							let canvasY = touchpadLayout[1] - touchpadLayout[3] / 2 + finger.y * touchpadLayout[3];
							context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
							context.beginPath();
							context.arc(canvasX, canvasY, 8, 0, Math.PI * 2);
							context.fill();
						}
					});
					context.font = (touchpadLayout[3] * .4).toString() + "px sans-serif";
					context.textAlign = "right";
					context.textBaseline = "middle";
					context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
					context.fillText(index.toString(), touchpadLayout[0] - touchpadLayout[2] / 2 - touchpadLayout[2] * .2, touchpadLayout[1]);
				});
				if (joystick.state.buttons.length === 0 && joystick.state.axes.length === 0 && joystick.state.povs.length === 0 && joystick.state.touchpads.length === 0) {
					context.font = "italic 16px sans-serif";
					context.textAlign = "center";
					context.textBaseline = "middle";
					context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
					context.fillText("No data for joystick.", joystickLeft + joystickWidth / 2, joystickTop + joystickHeight / 2);
				}
			}
		});
		if (command.length === 0) {
			context.font = "italic 16px sans-serif";
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.fillStyle = isLight ? this.BLACK_COLOR : this.WHITE_COLOR;
			context.fillText("Select a joystick layout to view data.", canvasWidth / 2, canvasHeight / 2);
		}
	}
};
//#endregion
//#region src/shared/renderers/LineGraphRenderer.ts
var LineGraphRenderer = class {
	Y_STEP_TARGET_PX = 50;
	X_STEP_TARGET_PX = 100;
	MAX_DECIMAL_VALUE = 1e9;
	ROOT;
	CANVAS;
	SCROLL_OVERLAY;
	HELP_OVERLAY;
	hasController;
	isFadingOut = false;
	zoomInAccumulator = 0;
	scrollSensor;
	lastRenderState = "";
	mouseDownX = 0;
	grabZoomActive = false;
	grabZoomStartTime = 0;
	lastCursorX = null;
	lastHoveredTime = null;
	lastCursorInRect = false;
	didClearHoveredTime = false;
	constructor(root, hasController) {
		this.hasController = hasController;
		this.ROOT = root;
		this.CANVAS = root.getElementsByClassName("line-graph-canvas")[0];
		this.SCROLL_OVERLAY = root.getElementsByClassName("line-graph-scroll")[0];
		window.addEventListener("mousemove", (event) => {
			if (this.ROOT.hidden || !this.grabZoomActive) return;
			this.lastCursorX = event.clientX - this.ROOT.getBoundingClientRect().x;
		});
		this.SCROLL_OVERLAY.addEventListener("mousemove", (event) => {
			this.lastCursorX = event.clientX - this.ROOT.getBoundingClientRect().x;
			this.lastCursorInRect = true;
		});
		this.SCROLL_OVERLAY.addEventListener("mouseleave", () => {
			this.lastCursorX = null;
			this.lastCursorInRect = false;
			window.selection.setHoveredTime(null);
		});
		this.SCROLL_OVERLAY.addEventListener("mousedown", (event) => {
			this.mouseDownX = event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x;
			if (event.shiftKey && this.lastHoveredTime !== null) {
				this.grabZoomActive = true;
				this.grabZoomStartTime = this.lastHoveredTime;
			}
		});
		window.addEventListener("mousemove", () => {
			if (this.ROOT.hidden) return;
			if (this.grabZoomActive && this.lastHoveredTime !== null) window.selection.setGrabZoomRange([this.grabZoomStartTime, this.lastHoveredTime]);
		});
		window.addEventListener("mouseup", () => {
			if (this.ROOT.hidden) return;
			if (this.grabZoomActive) {
				window.selection.finishGrabZoom();
				this.grabZoomActive = false;
				if (!this.lastCursorInRect) {
					this.lastCursorX = null;
					window.selection.setHoveredTime(null);
				}
			}
		});
		this.SCROLL_OVERLAY.addEventListener("click", (event) => {
			if (Math.abs(event.clientX - this.SCROLL_OVERLAY.getBoundingClientRect().x - this.mouseDownX) <= 5) {
				let hoveredTime = this.lastHoveredTime;
				if (hoveredTime) window.selection.setSelectedTime(hoveredTime);
			}
		});
		this.SCROLL_OVERLAY.addEventListener("contextmenu", () => {
			window.selection.goIdle();
		});
		this.HELP_OVERLAY = root.getElementsByClassName("line-graph-help")[0];
		this.scrollSensor = new ScrollSensor(this.SCROLL_OVERLAY, (dx, dy, isPan, _cursorX, _cursorY) => {
			if (root.hidden) return;
			window.selection.applyTimelineScroll(dx, isPan ? 0 : dy, this.SCROLL_OVERLAY.clientWidth);
			if (window.preferences && !window.preferences.hasScrolledLineGraph && !this.isFadingOut) {
				if (dy < 0) {
					this.zoomInAccumulator += dy;
					if (this.zoomInAccumulator <= -200) {
						this.isFadingOut = true;
						this.HELP_OVERLAY.classList.add("fading-out");
						setTimeout(() => {
							window.sendMainMessage("update-preferences", { hasScrolledLineGraph: true });
						}, 1e3);
					}
				}
			}
		});
	}
	getAspectRatio() {
		return null;
	}
	getAxisValueText(value, units, filter) {
		let output = (Math.abs(value) < this.MAX_DECIMAL_VALUE ? cleanFloat(value) : Math.round(value)).toString();
		if (units !== null) {
			let suffix = Units.getSuffixForFilter(units.suffix, filter);
			output += suffix.length > 1 ? " " : "";
			output += suffix;
			if (filter === LineGraphFilter_default.None && units.pluralizeSuffix && value !== 1) output += "s";
		}
		return output;
	}
	render(command) {
		this.scrollSensor.periodic();
		if (this.HELP_OVERLAY) {
			const hasScrolled = window.preferences?.hasScrolledLineGraph ?? false;
			this.HELP_OVERLAY.style.display = hasScrolled ? "none" : "flex";
			if (hasScrolled) {
				this.isFadingOut = false;
				this.zoomInAccumulator = 0;
				this.HELP_OVERLAY.classList.remove("fading-out");
			}
		}
		const timeRange = command.timeRange;
		const devicePixelRatio = window.devicePixelRatio;
		let context = this.CANVAS.getContext("2d");
		let width = this.CANVAS.clientWidth;
		let height = this.CANVAS.clientHeight;
		let light = !window.matchMedia("(prefers-color-scheme: dark)").matches;
		let renderState = [
			width,
			height,
			light,
			devicePixelRatio,
			command.timeRange,
			command.selectionMode,
			command.selectedTime,
			command.hoveredTime,
			command.grabZoomRange,
			command.leftRange,
			command.rightRange,
			command.showLeftAxis,
			command.showRightAxis,
			command.leftUnits,
			command.rightUnits,
			command.priorityAxis,
			this.lastCursorX,
			window.preferences?.timestamps,
			command.displayOffset,
			command.leftFields.map((field) => [
				field.values.length,
				field.color,
				field.type,
				field.size
			]),
			command.discreteFields.map((field) => [
				field.values.length,
				field.color,
				field.type,
				field.toggleReference,
				field.colorMap ? field.values : null
			]),
			command.rightFields.map((field) => [
				field.values.length,
				field.color,
				field.type,
				field.size
			]),
			command.alerts.map((row) => row.map((alert) => [
				alert.type,
				alert.text,
				alert.range
			]))
		];
		let renderStateString = JSON.stringify(renderState);
		if (renderStateString === this.lastRenderState) return;
		this.lastRenderState = renderStateString;
		this.CANVAS.width = width * devicePixelRatio;
		this.CANVAS.height = height * devicePixelRatio;
		context.scale(devicePixelRatio, devicePixelRatio);
		context.clearRect(0, 0, width, height);
		context.font = "12px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont";
		let graphTop = this.hasController ? 8 : 20;
		this.SCROLL_OVERLAY.style.top = graphTop.toString() + "px";
		let graphHeight = height - graphTop - 35;
		if (graphHeight < 1) graphHeight = 1;
		let discreteRowCount = command.discreteFields.length + command.alerts.length;
		let graphHeightOpen = graphHeight - discreteRowCount * 20 - (discreteRowCount > 0 ? 5 : 0);
		if (graphHeightOpen < 1) graphHeightOpen = 1;
		let leftStepSize = calcAxisStepSize(command.leftRange, graphHeightOpen, this.Y_STEP_TARGET_PX);
		let rightStepSize = calcAxisStepSize(command.rightRange, graphHeightOpen, this.Y_STEP_TARGET_PX);
		let getTextWidth = (range, stepSize, units, filter) => {
			let length = 0;
			let value = Math.floor(range[1] / stepSize) * stepSize;
			while (value > range[0]) {
				length = Math.max(length, context.measureText(this.getAxisValueText(value, units, filter)).width);
				value -= stepSize;
			}
			return Math.ceil(length / 10) * 10;
		};
		let graphLeft = 25 + (command.showLeftAxis ? getTextWidth(command.leftRange, leftStepSize, command.leftUnits, command.leftFilter) : 0);
		let graphRight = 25 + (command.showRightAxis ? getTextWidth(command.rightRange, rightStepSize, command.rightUnits, command.rightFilter) : 0);
		let graphWidth = width - graphLeft - graphRight;
		if (graphWidth < 1) graphWidth = 1;
		let displayOffset = command.displayOffset;
		let displayTimeRange = [command.timeRange[0] + displayOffset, command.timeRange[1] + displayOffset];
		let maxTime = Math.max(Math.abs(displayTimeRange[0]), Math.abs(displayTimeRange[1]));
		let intDigits = maxTime > 0 ? Math.log10(maxTime) + 1 : 1;
		let timeSpan = displayTimeRange[1] - displayTimeRange[0];
		let decDigits = timeSpan < 1 && timeSpan > 0 ? -Math.log10(timeSpan) : 0;
		let extraDigits = Math.max(0, intDigits + decDigits - 3);
		let timeStepSize = calcAxisStepSize(displayTimeRange, graphWidth, this.X_STEP_TARGET_PX + extraDigits * 12);
		this.SCROLL_OVERLAY.style.left = graphLeft.toString() + "px";
		this.SCROLL_OVERLAY.style.right = graphRight.toString() + "px";
		let discreteBorders = [];
		context.globalAlpha = 1;
		context.textAlign = "left";
		context.textBaseline = "middle";
		context.lineWidth = 1;
		context.lineCap = "round";
		command.discreteFields.forEach((field, renderIndex) => {
			context.beginPath();
			let toggle = field.toggleReference;
			let skippedSamples = 0;
			discreteBorders = discreteBorders.concat(field.timestamps);
			for (let i = 0; i < field.timestamps.length; i++) {
				i += skippedSamples;
				if (i >= field.timestamps.length) break;
				let startX = scaleValue(field.timestamps[i], timeRange, [graphLeft, graphLeft + graphWidth]);
				let endX;
				skippedSamples = 0;
				while ((endX = scaleValue(field.timestamps[i + skippedSamples + 1], timeRange, [graphLeft, graphLeft + graphWidth])) - startX < 1 / devicePixelRatio && i + skippedSamples + 1 < field.timestamps.length) {
					skippedSamples++;
					toggle = !toggle;
				}
				if (i + skippedSamples === field.timestamps.length - 1) endX = graphLeft + graphWidth;
				if (endX > graphLeft + graphWidth) endX = graphLeft + graphWidth;
				let topY = graphTop + graphHeight - 20 - renderIndex * 20;
				toggle = !toggle;
				if (field.type === "stripes") {
					let baseColor = field.colorMap && field.colorMap[field.values[i + skippedSamples]] ? field.colorMap[field.values[i + skippedSamples]] : field.color;
					context.fillStyle = field.colorMap ? baseColor : toggle ? shiftColor(baseColor, -30) : shiftColor(baseColor, 30);
					context.fillRect(startX, topY, endX - startX, 15);
				} else {
					let startY = toggle ? topY + 15 : topY;
					let endY = toggle ? topY : topY + 15;
					context.moveTo(startX, startY);
					context.lineTo(startX, endY);
					context.lineTo(endX, endY);
				}
				let adjustedStartX = startX < graphLeft ? graphLeft : startX;
				if (endX - adjustedStartX > 10) {
					let baseColor = field.colorMap && field.colorMap[field.values[i + skippedSamples]] ? field.colorMap[field.values[i + skippedSamples]] : field.color;
					if (field.type === "stripes") context.fillStyle = field.colorMap ? shiftColor(baseColor, light ? -130 : 130) : toggle ? shiftColor(baseColor, 130) : shiftColor(baseColor, -130);
					else context.fillStyle = baseColor;
					context.fillText(field.values[i + skippedSamples], adjustedStartX + 5, topY + 15 / 2, endX - adjustedStartX - 10);
				}
			}
			if (field.type === "graph") {
				context.strokeStyle = field.color;
				context.stroke();
			}
		});
		command.alerts.forEach((alertsRow, rowIndex) => {
			let topY = graphTop + graphHeight - 20 - (command.discreteFields.length + rowIndex) * 20;
			alertsRow.forEach((alert) => {
				let startX = scaleValue(alert.range[0], timeRange, [graphLeft, graphLeft + graphWidth]);
				let endX = scaleValue(alert.range[1], timeRange, [graphLeft, graphLeft + graphWidth]);
				let baseColor = "#ffffff";
				let textColor = "#000000";
				switch (alert.type) {
					case "error":
						baseColor = ensureThemeContrast("#ff0000");
						textColor = "#ffeeee";
						break;
					case "warning":
						baseColor = ensureThemeContrast("#ffaa00");
						textColor = "#331100";
						break;
					case "info":
						baseColor = ensureThemeContrast("#0000ff");
						textColor = "#eeeeff";
						break;
				}
				context.fillStyle = baseColor;
				context.fillRect(startX, topY, endX - startX, 15);
				let adjustedStartX = startX < graphLeft ? graphLeft : startX;
				if (endX - adjustedStartX > 10) {
					context.fillStyle = textColor;
					context.fillText(alert.text, adjustedStartX + 5, topY + 15 / 2, endX - adjustedStartX - 10);
				}
			});
		});
		const xScaler = new ValueScaler(timeRange, [graphLeft, graphLeft + graphWidth]);
		let drawNumericFields = (fields, yRange) => {
			const yScaler = new ValueScaler(yRange, [graphTop + graphHeightOpen, graphTop]);
			fields.forEach((field) => {
				context.strokeStyle = field.color;
				context.fillStyle = field.color;
				context.lineCap = "round";
				switch (field.size) {
					case "normal":
						context.lineWidth = 1;
						break;
					case "bold":
						context.lineWidth = 3;
						break;
					case "verybold":
						context.lineWidth = 6;
						break;
				}
				switch (field.type) {
					case "stepped":
						context.beginPath();
						context.moveTo(graphLeft + graphWidth, yScaler.calculate(field.values[field.values.length - 1]));
						let i = field.values.length - 1;
						while (true) {
							let x = xScaler.calculate(field.timestamps[i]);
							let value = field.values[i];
							context.lineTo(x, yScaler.calculate(value));
							let currentX = Math.floor(x * devicePixelRatio);
							let newX = currentX;
							let vertRange = [value, value];
							do {
								i--;
								let value = field.values[i];
								if (value < vertRange[0]) vertRange[0] = value;
								if (value > vertRange[1]) vertRange[1] = value;
								newX = Math.floor(xScaler.calculate(field.timestamps[i]) * devicePixelRatio);
							} while (i >= 0 && newX >= currentX);
							if (i < 0) break;
							context.moveTo(x, yScaler.calculate(vertRange[0]));
							context.lineTo(x, yScaler.calculate(vertRange[1]));
							context.moveTo(x, yScaler.calculate(field.values[i]));
						}
						context.stroke();
						break;
					case "smooth":
						context.beginPath();
						for (let i = 0; i < field.timestamps.length; i++) {
							let x = xScaler.calculate(field.timestamps[i]);
							let y = yScaler.calculate(field.values[i]);
							if (i === 0) context.moveTo(x, y);
							else context.lineTo(x, y);
						}
						context.stroke();
						break;
					case "points":
						let deltaX = graphWidth / Math.max(1, field.timestamps.length - 1);
						console.log(deltaX);
						let radius = clampValue(Math.log(deltaX * 3), 1, 5);
						context.beginPath();
						for (let i = 0; i < field.timestamps.length; i++) {
							let x = xScaler.calculate(field.timestamps[i]);
							let y = yScaler.calculate(field.values[i]);
							context.moveTo(x + radius, y);
							context.arc(x, y, radius, 0, Math.PI * 2);
						}
						context.fill();
						break;
				}
			});
		};
		if (command.priorityAxis === "left") {
			drawNumericFields(command.rightFields, command.rightRange);
			drawNumericFields(command.leftFields, command.leftRange);
		} else {
			drawNumericFields(command.leftFields, command.leftRange);
			drawNumericFields(command.rightFields, command.rightRange);
		}
		if (this.lastCursorX === null || this.lastCursorX < graphLeft || this.lastCursorX > graphLeft + graphWidth) {
			if (!this.didClearHoveredTime) {
				window.selection.setHoveredTime(null);
				this.didClearHoveredTime = true;
			}
		} else {
			let hoveredTime = scaleValue(this.lastCursorX, [graphLeft, graphLeft + graphWidth], command.timeRange);
			let nearestDiscreteBorder = discreteBorders.reduce((prev, border) => {
				if (Math.abs(hoveredTime - border) < Math.abs(hoveredTime - prev)) return border;
				else return prev;
			}, Infinity);
			if (isFinite(nearestDiscreteBorder)) {
				let nearestDiscreteBorderX = scaleValue(nearestDiscreteBorder, command.timeRange, [graphLeft, graphLeft + graphWidth]);
				if (Math.abs(nearestDiscreteBorderX - this.lastCursorX) < 5) hoveredTime = nearestDiscreteBorder;
			}
			window.selection.setHoveredTime(hoveredTime);
			this.didClearHoveredTime = false;
			command.hoveredTime = hoveredTime;
		}
		if (command.grabZoomRange !== null) {
			let startX = scaleValue(command.grabZoomRange[0], command.timeRange, [graphLeft, graphLeft + graphWidth]);
			let endX = scaleValue(command.grabZoomRange[1], command.timeRange, [graphLeft, graphLeft + graphWidth]);
			context.globalAlpha = .25;
			context.fillStyle = "yellow";
			context.fillRect(startX, graphTop, endX - startX, graphHeight);
			context.globalAlpha = 1;
		}
		let isStartAt0 = window.preferences?.timestamps !== "original";
		let formatMarkedTimestampText = (time, isDelta = false) => {
			let displayTime = isDelta ? time : time + displayOffset;
			let fractionDigits = Math.max(0, -Math.floor(Math.log10(timeStepSize / 10)));
			let text = displayTime.toFixed(fractionDigits) + "s";
			if (isStartAt0 && !isDelta) text = "+" + text;
			return text;
		};
		let writeCenteredTime = (text, x, alpha, drawRect) => {
			context.globalAlpha = alpha;
			context.strokeStyle = light ? "#222" : "#eee";
			context.fillStyle = light ? "#222" : "#eee";
			let textSize = context.measureText(text);
			context.clearRect(x - textSize.actualBoundingBoxLeft - 5, graphTop, textSize.width + 10, textSize.actualBoundingBoxDescent + 10);
			if (drawRect) context.strokeRect(x - textSize.actualBoundingBoxLeft - 5, graphTop, textSize.width + 10, textSize.actualBoundingBoxDescent + 10);
			context.fillText(text, x, graphTop + 5);
			context.globalAlpha = 1;
		};
		let markTime = (time, alpha) => {
			if (time >= timeRange[0] && time <= timeRange[1]) {
				context.globalAlpha = alpha;
				context.lineWidth = 1;
				context.setLineDash([5, 5]);
				context.strokeStyle = light ? "#222" : "#eee";
				context.fillStyle = light ? "#222" : "#eee";
				let x = scaleValue(time, timeRange, [graphLeft, graphLeft + graphWidth]);
				context.beginPath();
				context.moveTo(x, graphTop);
				context.lineTo(x, graphTop + graphHeight);
				context.stroke();
				context.setLineDash([]);
				context.globalAlpha = 1;
			}
		};
		context.textBaseline = "top";
		context.textAlign = "center";
		let selectedX = command.selectedTime === null ? null : scaleValue(command.selectedTime, timeRange, [graphLeft, graphLeft + graphWidth]);
		let hoveredX = command.hoveredTime === null ? null : scaleValue(command.hoveredTime, timeRange, [graphLeft, graphLeft + graphWidth]);
		let selectedText = command.selectedTime === null ? null : formatMarkedTimestampText(command.selectedTime);
		let hoveredText = command.hoveredTime === null ? null : formatMarkedTimestampText(command.hoveredTime);
		if (command.hoveredTime !== null) markTime(command.hoveredTime, .35);
		if (command.selectionMode === SelectionMode.Static || command.selectionMode === SelectionMode.Playback) {
			command.selectedTime = command.selectedTime;
			selectedX = selectedX;
			selectedText = selectedText;
			markTime(command.selectedTime, 1);
			if (command.hoveredTime !== null && command.hoveredTime !== command.selectedTime) {
				command.hoveredTime = command.hoveredTime;
				hoveredX = hoveredX;
				hoveredText = hoveredText;
				let deltaText = "Δ" + formatMarkedTimestampText(command.hoveredTime - command.selectedTime, true);
				let xSpace = clampValue(selectedX, graphLeft, graphLeft + graphWidth) - hoveredX;
				let textHalfWidths = (context.measureText(selectedText).width + 10) / 2 + (context.measureText(hoveredText).width + 10) / 2 + 4;
				let deltaTextMetrics = context.measureText(deltaText);
				let deltaWidth = deltaTextMetrics.width + 10 + 4;
				let offsetAmount = textHalfWidths - Math.abs(xSpace);
				if (deltaWidth <= Math.abs(xSpace)) {
					offsetAmount = textHalfWidths + deltaWidth - Math.abs(xSpace);
					let centerY = (deltaTextMetrics.actualBoundingBoxDescent + 10) / 2 + graphTop;
					context.globalAlpha = .35;
					context.lineWidth = 1;
					context.setLineDash([]);
					context.strokeStyle = light ? "#222" : "#eee";
					context.beginPath();
					context.moveTo(selectedX, centerY);
					context.lineTo(hoveredX, centerY);
					context.stroke();
					context.globalAlpha = 1;
					let deltaX = (selectedX + hoveredX) / 2;
					if (command.selectedTime < timeRange[0]) deltaX = Math.max(deltaX, graphLeft + deltaWidth / 2 - 2);
					else if (command.selectedTime > timeRange[1]) deltaX = Math.min(deltaX, graphLeft + graphWidth - deltaWidth / 2 + 2);
					writeCenteredTime(deltaText, deltaX, .35, false);
				}
				if (offsetAmount > 0) {
					selectedX = selectedX + offsetAmount / 2 * (selectedX < hoveredX ? -1 : 1);
					hoveredX = hoveredX - offsetAmount / 2 * (selectedX < hoveredX ? -1 : 1);
				}
				writeCenteredTime(selectedText, selectedX, 1, true);
				writeCenteredTime(hoveredText, hoveredX, .35, true);
			} else writeCenteredTime(selectedText, selectedX, 1, true);
		} else if (command.hoveredTime !== null) writeCenteredTime(hoveredText, hoveredX, .35, true);
		this.lastHoveredTime = command.hoveredTime;
		context.lineWidth = 1;
		context.strokeStyle = light ? "#222" : "#eee";
		context.clearRect(0, 0, width, graphTop);
		context.clearRect(0, graphTop + graphHeight, width, height - graphTop - graphHeight);
		context.clearRect(0, graphTop, graphLeft, graphHeight);
		context.clearRect(graphLeft + graphWidth, graphTop, width - graphLeft - graphWidth, graphHeight);
		context.strokeRect(graphLeft, graphTop, graphWidth, graphHeight);
		context.lineWidth = 1;
		context.strokeStyle = light ? "#222" : "#eee";
		context.fillStyle = light ? "#222" : "#eee";
		context.textBaseline = "middle";
		if (command.showLeftAxis) {
			context.textAlign = "right";
			let stepPos = Math.floor(command.leftRange[1] / leftStepSize) * leftStepSize;
			let iterCount = 0;
			while (iterCount++ < 100) {
				let y = scaleValue(stepPos, command.leftRange, [graphTop + graphHeightOpen, graphTop]);
				if (y > graphTop + graphHeight) break;
				context.globalAlpha = 1;
				if (Math.abs(stepPos) < this.MAX_DECIMAL_VALUE || stepPos % 1 === 0) {
					context.fillText(this.getAxisValueText(stepPos, command.leftUnits, command.leftFilter), graphLeft - 15, y);
					context.beginPath();
					context.moveTo(graphLeft, y);
					context.lineTo(graphLeft - 5, y);
					context.stroke();
				}
				if (command.priorityAxis === "left") {
					context.globalAlpha = .1;
					context.beginPath();
					context.moveTo(graphLeft, y);
					context.lineTo(graphLeft + graphWidth, y);
					context.stroke();
				}
				stepPos -= leftStepSize;
			}
		}
		if (command.showRightAxis) {
			context.textAlign = "left";
			let stepPos = Math.floor(command.rightRange[1] / rightStepSize) * rightStepSize;
			let iterCount = 0;
			while (iterCount++ < 100) {
				let y = scaleValue(stepPos, command.rightRange, [graphTop + graphHeightOpen, graphTop]);
				if (y > graphTop + graphHeight) break;
				context.globalAlpha = 1;
				if (Math.abs(stepPos) < this.MAX_DECIMAL_VALUE || stepPos % 1 === 0) {
					context.fillText(this.getAxisValueText(stepPos, command.rightUnits, command.rightFilter), graphLeft + graphWidth + 15, y);
					context.beginPath();
					context.moveTo(graphLeft + graphWidth, y);
					context.lineTo(graphLeft + graphWidth + 5, y);
					context.stroke();
				}
				if (command.priorityAxis === "right") {
					context.globalAlpha = .1;
					context.beginPath();
					context.moveTo(graphLeft, y);
					context.lineTo(graphLeft + graphWidth, y);
					context.stroke();
				}
				stepPos -= rightStepSize;
			}
		}
		context.textAlign = "center";
		let stepPos = Math.ceil(cleanFloat(displayTimeRange[0] / timeStepSize)) * timeStepSize;
		let iterCount = 0;
		while (iterCount++ < 100) {
			let x = scaleValue(stepPos, displayTimeRange, [graphLeft, graphLeft + graphWidth]);
			if (x - graphLeft - graphWidth > 1) break;
			else if (x - graphLeft - graphWidth > 0) x = graphLeft + graphWidth;
			let text = cleanFloat(stepPos).toString() + "s";
			if (isStartAt0) text = "+" + text;
			context.globalAlpha = 1;
			context.fillText(text, x, graphTop + graphHeight + 15);
			context.beginPath();
			context.moveTo(x, graphTop + graphHeight);
			context.lineTo(x, graphTop + graphHeight + 5);
			context.stroke();
			context.globalAlpha = .1;
			context.beginPath();
			context.moveTo(x, graphTop);
			context.lineTo(x, graphTop + graphHeight);
			context.stroke();
			stepPos += timeStepSize;
		}
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
};
//#endregion
//#region src/shared/renderers/MechanismRenderer.ts
var MechanismRenderer = class {
	CONTAINER;
	SVG;
	aspectRatio = 1;
	constructor(root) {
		this.CONTAINER = root.getElementsByClassName("mechanism-svg-container")[0];
		this.SVG = root.getElementsByClassName("mechanism-svg")[0];
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	getAspectRatio() {
		return this.aspectRatio;
	}
	render(command) {
		this.SVG.style.display = command === null ? "none" : "initial";
		if (command === null) return;
		let renderWidth = 0;
		let renderHeight = 0;
		if (this.CONTAINER.clientWidth / this.CONTAINER.clientHeight > command.dimensions[0] / command.dimensions[1]) {
			renderHeight = this.CONTAINER.clientHeight;
			renderWidth = renderHeight * (command.dimensions[0] / command.dimensions[1]);
		} else {
			renderWidth = this.CONTAINER.clientWidth;
			renderHeight = renderWidth * (command.dimensions[1] / command.dimensions[0]);
		}
		this.SVG.setAttribute("width", renderWidth.toString());
		this.SVG.setAttribute("height", renderHeight.toString());
		this.SVG.style.backgroundColor = command.backgroundColor;
		this.aspectRatio = command.dimensions[0] / command.dimensions[1];
		while (this.SVG.firstChild) this.SVG.removeChild(this.SVG.firstChild);
		command.lines.forEach((lineData) => {
			let startCoordinates = [lineData.start[0] / command.dimensions[0] * renderWidth, renderHeight - lineData.start[1] / command.dimensions[1] * renderHeight];
			let endCoordinates = [lineData.end[0] / command.dimensions[0] * renderWidth, renderHeight - lineData.end[1] / command.dimensions[1] * renderHeight];
			let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
			this.SVG.appendChild(line);
			line.setAttribute("x1", startCoordinates[0].toString());
			line.setAttribute("y1", startCoordinates[1].toString());
			line.setAttribute("x2", endCoordinates[0].toString());
			line.setAttribute("y2", endCoordinates[1].toString());
			line.style.stroke = lineData.color;
			line.style.strokeWidth = lineData.weight.toString();
			[startCoordinates, endCoordinates].forEach((coordinates) => {
				let circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
				this.SVG.appendChild(circle);
				circle.setAttribute("cx", coordinates[0].toString());
				circle.setAttribute("cy", coordinates[1].toString());
				circle.setAttribute("r", (lineData.weight / 2).toString());
				circle.style.fill = lineData.color;
			});
		});
	}
};
//#endregion
//#region src/shared/renderers/MetadataRenderer.ts
var MetadataRenderer = class {
	NO_DATA_ALERT;
	TABLE_CONTAINER;
	TABLE_BODY;
	lastDataString = "";
	constructor(root) {
		this.NO_DATA_ALERT = root.getElementsByClassName("tab-centered")[0];
		this.TABLE_CONTAINER = root.getElementsByClassName("metadata-table-container")[0];
		this.TABLE_BODY = root.getElementsByClassName("metadata-table")[0].firstElementChild;
	}
	getAspectRatio() {
		return null;
	}
	render(command) {
		let dataString = JSON.stringify(command);
		if (dataString === this.lastDataString) return;
		this.lastDataString = dataString;
		while (this.TABLE_BODY.childElementCount > 1) this.TABLE_BODY.removeChild(this.TABLE_BODY.lastChild);
		while (this.TABLE_BODY.firstElementChild.childElementCount > 1) this.TABLE_BODY.firstElementChild.removeChild(this.TABLE_BODY.firstElementChild.lastChild);
		let visibleTypes = /* @__PURE__ */ new Set();
		let visibleTypesArr = [];
		Object.values(command).forEach((value) => {
			if (value.generic !== null) visibleTypes.add("generic");
			if (value.real !== null) visibleTypes.add("real");
			if (value.replay !== null) visibleTypes.add("replay");
		});
		if (visibleTypes.has("generic")) {
			this.TABLE_BODY.firstElementChild.appendChild(document.createElement("th")).innerText = "Value";
			visibleTypesArr.push("generic");
		}
		if (visibleTypes.has("real")) {
			this.TABLE_BODY.firstElementChild.appendChild(document.createElement("th")).innerText = "Real";
			visibleTypesArr.push("real");
		}
		if (visibleTypes.has("replay")) {
			this.TABLE_BODY.firstElementChild.appendChild(document.createElement("th")).innerText = "Replay";
			visibleTypesArr.push("replay");
		}
		let keys = Object.keys(command);
		keys.sort();
		keys.sort((a, b) => {
			if (a.startsWith("/Log")) a = a.slice(a.indexOf("/", 4));
			if (b.startsWith("/Log")) b = b.slice(b.indexOf("/", 4));
			return a.localeCompare(b);
		});
		keys.forEach((key) => {
			let row = document.createElement("tr");
			this.TABLE_BODY.appendChild(row);
			let cells = [];
			let visibleTypesIdx = 0;
			for (let i = 0; i < 1 + visibleTypes.size; i++) {
				let cell = document.createElement("td");
				cells.push(cell);
				row.appendChild(cell);
				if (i === 0) cell.innerText = key.substring(1);
				else {
					let value = command[key][visibleTypesArr[visibleTypesIdx]];
					if (value !== null) cell.innerText = value;
					else {
						cell.innerText = "NA";
						cell.classList.add("no-data");
					}
					visibleTypesIdx++;
				}
			}
		});
		let showTable = keys.length > 0;
		this.NO_DATA_ALERT.hidden = showTable;
		this.TABLE_CONTAINER.hidden = !showTable;
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
};
//#endregion
//#region src/shared/renderers/MultiFieldRenderer.ts
const fmt = (value, digits = 1, unit = "") => value === null || value === void 0 || !isFinite(value) ? "—" : value.toFixed(digits) + unit;
const S = (run) => run.summary;
const hitRate = (run) => {
	const s = S(run);
	return s !== null && s.shots > 0 ? 100 * s.scored / s.shots : null;
};
const GROUPS = [
	{
		title: "Scoring",
		rows: [
			{
				label: "Shots",
				value: (r) => fmt(S(r)?.shots, 0),
				diff: (r) => S(r)?.shots ?? null,
				digits: 0
			},
			{
				label: "Scored",
				value: (r) => fmt(S(r)?.scored, 0),
				diff: (r) => S(r)?.scored ?? null,
				better: "higher",
				digits: 0
			},
			{
				label: "Missed",
				value: (r) => fmt(S(r)?.missed, 0),
				diff: (r) => S(r)?.missed ?? null,
				better: "lower",
				digits: 0
			},
			{
				label: "Hit rate",
				value: (r) => fmt(hitRate(r), 0, "%"),
				diff: hitRate,
				unit: "%",
				better: "higher",
				digits: 0
			},
			{
				label: "HIVE tips",
				value: (r) => fmt(S(r)?.hiveTips, 0),
				diff: (r) => S(r)?.hiveTips ?? null,
				better: "higher",
				digits: 0
			}
		]
	},
	{
		title: "Timing (s after START)",
		rows: [
			{
				label: "First shot",
				value: (r) => fmt(S(r)?.firstShot, 1, " s"),
				diff: (r) => S(r)?.firstShot ?? null,
				unit: " s",
				better: "lower"
			},
			{
				label: "Last shot",
				value: (r) => fmt(S(r)?.lastShot, 1, " s"),
				diff: (r) => S(r)?.lastShot ?? null,
				unit: " s",
				better: "lower"
			},
			{
				label: "Last leg change",
				value: (r) => fmt(S(r)?.lastLegChange, 1, " s"),
				diff: (r) => S(r)?.lastLegChange ?? null,
				unit: " s",
				better: "lower"
			},
			{
				label: "Stopped",
				value: (r) => fmt(S(r)?.idle, 1, " s"),
				diff: (r) => S(r)?.idle ?? null,
				unit: " s",
				better: "lower"
			}
		]
	},
	{
		title: "Driving (auto period)",
		rows: [
			{
				label: "Path length",
				value: (r) => fmt(S(r)?.pathLength, 2, " m"),
				diff: (r) => S(r)?.pathLength ?? null,
				unit: " m",
				digits: 2
			},
			{
				label: "Top speed",
				value: (r) => fmt(S(r)?.topSpeed, 2, " m/s"),
				diff: (r) => S(r)?.topSpeed ?? null,
				unit: " m/s",
				digits: 2
			},
			{
				label: "Avg speed (moving)",
				value: (r) => fmt(S(r)?.avgSpeed, 2, " m/s"),
				diff: (r) => S(r)?.avgSpeed ?? null,
				unit: " m/s",
				digits: 2
			}
		]
	},
	{
		title: "Now (at the playhead)",
		rows: [
			{
				label: "Leg",
				value: (r) => r.live?.leg ?? "—"
			},
			{
				label: "Speed",
				value: (r) => fmt(r.live?.speed, 2, " m/s")
			},
			{
				label: "Scored / shots so far",
				value: (r) => r.live ? r.live.scoredSoFar + " / " + r.live.shotsSoFar : "—",
				diff: (r) => r.live?.scoredSoFar ?? null,
				better: "higher",
				digits: 0
			}
		]
	}
];
var MultiFieldRenderer = class {
	ROOT;
	GRID;
	COMPARE;
	cells = [];
	restoreCache = [];
	compareKey = "";
	valueCells = [];
	constructor(root) {
		this.ROOT = root;
		this.GRID = document.createElement("div");
		this.GRID.className = "multifield-grid";
		this.COMPARE = document.createElement("div");
		this.COMPARE.className = "multisim-compare";
		this.COMPARE.hidden = true;
		root.append(this.GRID, this.COMPARE);
	}
	saveState() {
		return { cameras: this.cells.map((cell) => cell.renderer.saveState()) };
	}
	restoreState(state) {
		const cameras = state?.cameras;
		if (!Array.isArray(cameras)) return;
		this.restoreCache = cameras;
		this.cells.forEach((cell, i) => {
			if (i < cameras.length && cameras[i] !== null) cell.renderer.restoreState(cameras[i]);
		});
	}
	getAspectRatio() {
		return null;
	}
	addCell() {
		const template = document.getElementById("renderer3");
		if (template === null) return;
		const element = document.createElement("div");
		element.className = "multifield-cell";
		const view = template.cloneNode(true);
		view.removeAttribute("id");
		view.className = "multifield-view";
		const label = document.createElement("div");
		label.className = "multifield-cell-label";
		const empty = document.createElement("div");
		empty.className = "multifield-empty";
		const emptyTitle = document.createElement("div");
		emptyTitle.className = "multifield-empty-title";
		emptyTitle.textContent = "No run here yet";
		const emptyText = document.createElement("div");
		emptyText.textContent = "Press “▶ Run autos…” to simulate up to 3 autos, or “Choose run…” to show runs you already have.";
		empty.append(emptyTitle, emptyText);
		element.append(view, label, empty);
		this.GRID.appendChild(element);
		const renderer = new Field3dRenderer(view);
		const index = this.cells.length;
		if (index < this.restoreCache.length && this.restoreCache[index] !== null) renderer.restoreState(this.restoreCache[index]);
		this.cells.push({
			element,
			label,
			empty,
			renderer
		});
	}
	removeCell() {
		const cell = this.cells.pop();
		if (cell === void 0) return;
		const canvas = cell.element.getElementsByTagName("canvas")[0];
		(canvas?.getContext("webgl2") ?? canvas?.getContext("webgl"))?.getExtension("WEBGL_lose_context")?.loseContext();
		cell.element.remove();
	}
	buildCompare(runs) {
		this.COMPARE.replaceChildren();
		this.valueCells = [];
		const table = document.createElement("table");
		table.className = "multisim-table";
		const head = table.createTHead().insertRow();
		head.appendChild(document.createElement("th"));
		runs.forEach((run, i) => {
			const th = document.createElement("th");
			th.style.borderBottomColor = run.color;
			const swatch = document.createElement("span");
			swatch.className = "multisim-swatch";
			swatch.style.background = run.color;
			th.append(swatch, String.fromCharCode(65 + i) + " · " + run.title);
			head.appendChild(th);
		});
		const body = table.createTBody();
		const addGroup = (title) => {
			const groupRow = body.insertRow();
			groupRow.className = "multisim-group";
			const cell = groupRow.insertCell();
			cell.colSpan = runs.length + 1;
			cell.textContent = title;
		};
		const addRow = (labelText) => {
			const tr = body.insertRow();
			const label = tr.insertCell();
			label.className = "multisim-label";
			label.textContent = labelText;
			runs.forEach(() => this.valueCells.push(tr.insertCell()));
		};
		for (const group of GROUPS) {
			addGroup(group.title);
			group.rows.forEach((row) => addRow(row.label));
		}
		if (runs.length > 1) {
			addGroup("Gap between robots now");
			addRow("Distance from A");
		}
		this.COMPARE.appendChild(table);
	}
	renderCompare(runs) {
		const show = Array.isArray(runs) && runs.length > 0;
		this.COMPARE.hidden = !show;
		this.ROOT.classList.toggle("multisim-with-compare", show);
		if (!show || runs === null || runs === void 0) return;
		const key = runs.map((run) => run.title + "|" + run.color).join(";");
		if (key !== this.compareKey) {
			this.compareKey = key;
			this.buildCompare(runs);
		}
		const base = runs[0];
		let index = 0;
		const set = (text, className = "") => {
			const cell = this.valueCells[index++];
			if (cell === void 0) return;
			if (cell.textContent !== text) cell.textContent = text;
			if (cell.className !== className) cell.className = className;
		};
		for (const group of GROUPS) for (const row of group.rows) runs.forEach((run, i) => {
			let text = run.summary === null ? "—" : row.value(run);
			let className = "";
			if (i > 0 && row.diff !== void 0 && run.summary !== null && base.summary !== null) {
				const a = row.diff(base);
				const b = row.diff(run);
				if (a !== null && b !== null) {
					const delta = b - a;
					const digits = row.digits ?? 1;
					if (Math.abs(delta) >= Math.pow(10, -digits) / 2) {
						text += "  (" + (delta > 0 ? "+" : "−") + Math.abs(delta).toFixed(digits) + (row.unit ?? "") + ")";
						if (row.better !== void 0) className = (row.better === "higher" ? delta > 0 : delta < 0) ? "multisim-better" : "multisim-worse";
					}
				}
			}
			set(text, className);
		});
		if (runs.length > 1) {
			const origin = base.live?.position ?? null;
			runs.forEach((run, i) => {
				const p = run.live?.position ?? null;
				if (i === 0) set("—");
				else set(origin !== null && p !== null ? fmt(Math.hypot(p[0] - origin[0], p[1] - origin[1]), 2, " m") : "—");
			});
		}
	}
	render(command) {
		if (command === null || command === void 0 || !Array.isArray(command.panes)) return;
		const count = command.panes.length;
		while (this.cells.length < count) this.addCell();
		while (this.cells.length > count) this.removeCell();
		this.GRID.style.gridTemplateColumns = "repeat(" + Math.max(1, count) + ", minmax(0, 1fr))";
		command.panes.forEach((pane, i) => {
			const cell = this.cells[i];
			if (cell === void 0) return;
			if (cell.label.textContent !== pane.title) cell.label.textContent = pane.title;
			const color = command.overlay ? "" : command.runs?.[i]?.color ?? "";
			if (cell.label.style.borderLeftColor !== color) cell.label.style.borderLeftColor = color;
			cell.empty.hidden = !pane.empty;
			cell.renderer.render(pane.command);
		});
		this.renderCompare(command.runs);
	}
};
//#endregion
//#region src/shared/renderers/PointsRenderer.ts
var PointsRenderer = class {
	CONTAINER;
	BACKGROUND;
	TEMPLATES;
	aspectRatio = 1;
	constructor(root) {
		this.CONTAINER = root.firstElementChild;
		this.BACKGROUND = this.CONTAINER.children[0];
		this.TEMPLATES = this.CONTAINER.children[1];
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	getAspectRatio() {
		return this.aspectRatio;
	}
	render(command) {
		let containerWidth = this.CONTAINER.getBoundingClientRect().width;
		let containerHeight = this.CONTAINER.getBoundingClientRect().height;
		let targetWidth = command.dimensions[0];
		let targetHeight = command.dimensions[1];
		if (targetWidth < 1) targetWidth = 1;
		if (targetHeight < 1) targetHeight = 1;
		this.aspectRatio = targetWidth / targetHeight;
		let finalWidth;
		let finalHeight;
		if (targetWidth / targetHeight < containerWidth / containerHeight) {
			finalHeight = containerHeight;
			finalWidth = containerHeight * (targetWidth / targetHeight);
		} else {
			finalWidth = containerWidth;
			finalHeight = containerWidth * (targetHeight / targetWidth);
		}
		this.BACKGROUND.style.width = Math.ceil(finalWidth + 1).toString() + "px";
		this.BACKGROUND.style.height = Math.ceil(finalHeight + 1).toString() + "px";
		while (this.BACKGROUND.firstChild) this.BACKGROUND.removeChild(this.BACKGROUND.firstChild);
		command.sets.forEach((set) => {
			set.points.forEach((positionSource, index) => {
				let position = [positionSource[0], positionSource[1]];
				if (position[0] < 0 || position[0] > command.dimensions[0] || position[1] < 0 || position[1] > command.dimensions[1]) return;
				position[0] = position[0] / command.dimensions[0] * finalWidth;
				position[1] = position[1] / command.dimensions[1] * finalHeight;
				let point = null;
				switch (set.shape) {
					case "plus":
						point = this.TEMPLATES.children[0].cloneNode(true);
						break;
					case "cross":
						point = this.TEMPLATES.children[1].cloneNode(true);
						break;
					case "circle":
						point = this.TEMPLATES.children[2].cloneNode(true);
						break;
				}
				if (!point) return;
				switch (set.size) {
					case "large":
						point.style.transform = "translate(-50%,-50%) scale(1, 1)";
						break;
					case "medium":
						point.style.transform = "translate(-50%,-50%) scale(0.5, 0.5)";
						break;
					case "small":
						point.style.transform = "translate(-50%,-50%) scale(0.25, 0.25)";
						break;
				}
				let color = "";
				if (set.groupSize < 1) color = window.matchMedia("(prefers-color-scheme: dark)").matches ? "white" : "black";
				else color = GraphColors[Math.floor(index / set.groupSize) % GraphColors.length].key;
				point.style.fill = color;
				point.style.stroke = color;
				point.style.left = position[0].toString() + "px";
				point.style.top = position[1].toString() + "px";
				this.BACKGROUND.appendChild(point);
			});
		});
	}
};
//#endregion
//#region src/shared/renderers/ShotLabRenderer.ts
var ShotLabRenderer = class {
	STATUS;
	CARDS;
	SIDE_CANVAS;
	TOP_CANVAS;
	BUDGET_CONTAINER;
	BUDGET_BODY;
	EMPTY;
	lastVersion = -1;
	lastStatus = "";
	lastSizes = "";
	lastDark = null;
	constructor(root) {
		this.STATUS = root.getElementsByClassName("shotlab-status")[0];
		this.CARDS = root.getElementsByClassName("shotlab-cards")[0];
		this.SIDE_CANVAS = root.getElementsByClassName("shotlab-side")[0];
		this.TOP_CANVAS = root.getElementsByClassName("shotlab-top")[0];
		this.BUDGET_CONTAINER = root.getElementsByClassName("shotlab-budget-container")[0];
		this.BUDGET_BODY = root.getElementsByClassName("shotlab-budget")[0].firstElementChild;
		this.EMPTY = root.getElementsByClassName("shotlab-empty")[0];
	}
	saveState() {
		return null;
	}
	restoreState() {}
	getAspectRatio() {
		return null;
	}
	render(command) {
		if (command === null || command === void 0) return;
		const statusKey = command.status.kind + command.status.text;
		if (statusKey !== this.lastStatus) {
			this.lastStatus = statusKey;
			this.STATUS.innerText = command.status.text;
			this.STATUS.className = "shotlab-status " + command.status.kind;
		}
		const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		const sizes = [this.SIDE_CANVAS, this.TOP_CANVAS].map((c) => c.clientWidth + "x" + c.clientHeight).concat([window.devicePixelRatio.toString()]).join(",");
		const resultsChanged = command.version !== this.lastVersion;
		if (!resultsChanged && sizes === this.lastSizes && dark === this.lastDark) return;
		this.lastVersion = command.version;
		this.lastSizes = sizes;
		this.lastDark = dark;
		const result = command.result;
		this.EMPTY.hidden = result !== null;
		if (resultsChanged) {
			this.renderCards(result);
			this.renderBudget(result);
		}
		this.renderSide(result, dark);
		this.renderTop(result, dark);
	}
	renderCards(result) {
		this.CARDS.replaceChildren();
		if (result === null) return;
		for (const card of result.cards) {
			const el = document.createElement("div");
			el.classList.add("shotlab-card");
			if (card.kind) el.classList.add(card.kind);
			const label = document.createElement("div");
			label.classList.add("label");
			label.innerText = card.label;
			const value = document.createElement("div");
			value.classList.add("value");
			value.innerText = card.value;
			const detail = document.createElement("div");
			detail.classList.add("detail");
			detail.innerText = card.detail;
			el.append(label, value, detail);
			this.CARDS.appendChild(el);
		}
	}
	renderBudget(result) {
		while (this.BUDGET_BODY.childElementCount > 1) this.BUDGET_BODY.removeChild(this.BUDGET_BODY.lastChild);
		const budget = result?.budget ?? null;
		this.BUDGET_CONTAINER.hidden = budget === null;
		if (budget === null) return;
		for (const row of budget) {
			const tr = document.createElement("tr");
			if (row.summary) tr.classList.add("summary");
			[
				row.label,
				pct(row.hitRate),
				row.summary ? "" : (row.cost > 0 ? "−" : "") + pct(Math.abs(row.cost)),
				"",
				cm(row.rangeStd) + " / " + cm(row.lateralStd)
			].forEach((text, i) => {
				const td = document.createElement("td");
				if (i === 3 && !row.summary) {
					const bar = document.createElement("div");
					bar.classList.add("shotlab-bar");
					const fill = document.createElement("div");
					fill.style.width = (Math.max(0, Math.min(1, row.share)) * 100).toFixed(1) + "%";
					bar.appendChild(fill);
					const label = document.createElement("span");
					label.innerText = pct(row.share);
					td.append(bar, label);
				} else td.innerText = text;
				tr.appendChild(td);
			});
			this.BUDGET_BODY.appendChild(tr);
		}
	}
	setupCanvas(canvas) {
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (w <= 0 || h <= 0) return null;
		const dpr = window.devicePixelRatio;
		canvas.width = Math.round(w * dpr);
		canvas.height = Math.round(h * dpr);
		const ctx = canvas.getContext("2d");
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);
		return {
			ctx,
			w,
			h
		};
	}
	renderSide(result, dark) {
		const setup = this.setupCanvas(this.SIDE_CANVAS);
		if (setup === null) return;
		const { ctx, w, h } = setup;
		const colors = palette(dark);
		drawTitle(ctx, "Side view (along the shot)", colors);
		if (result === null) return;
		const side = result.side;
		let maxX = side.target.far + .3;
		let maxY = side.target.top + .3;
		const all = side.nominal.concat(...side.samples.map((s) => s.points));
		for (const p of all) {
			maxX = Math.max(maxX, p[0]);
			maxY = Math.max(maxY, p[1]);
		}
		const minX = Math.min(0, side.launch[0]) - .2;
		const pad = {
			l: 44,
			r: 12,
			t: 26,
			b: 26
		};
		const sx = (w - pad.l - pad.r) / (maxX - minX);
		const sy = (h - pad.t - pad.b) / (maxY * 1.05);
		const s = Math.min(sx, sy);
		const X = (x) => pad.l + (x - minX) * s;
		const Y = (y) => h - pad.b - y * s;
		drawGrid(ctx, colors, minX, maxX, 0, maxY * 1.05, X, Y, "m");
		ctx.strokeStyle = colors.axis;
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(X(minX), Y(0));
		ctx.lineTo(X(maxX), Y(0));
		ctx.stroke();
		ctx.fillStyle = colors.targetFill;
		ctx.strokeStyle = colors.target;
		ctx.lineWidth = 1.5;
		const tx = X(side.target.near);
		const ty = Y(side.target.top);
		const tw = (side.target.far - side.target.near) * s;
		const th = (side.target.top - side.target.bottom) * s;
		ctx.fillRect(tx, ty, tw, th);
		ctx.strokeRect(tx, ty, tw, th);
		ctx.lineWidth = 1;
		for (const sample of side.samples) {
			ctx.strokeStyle = sample.hit ? colors.hitFaint : colors.missFaint;
			polyline(ctx, sample.points, X, Y);
		}
		ctx.strokeStyle = colors.nominal;
		ctx.lineWidth = 2.5;
		polyline(ctx, side.nominal, X, Y);
		ctx.fillStyle = colors.nominal;
		ctx.beginPath();
		ctx.arc(X(side.launch[0]), Y(side.launch[1]), 4, 0, Math.PI * 2);
		ctx.fill();
	}
	renderTop(result, dark) {
		const setup = this.setupCanvas(this.TOP_CANVAS);
		if (setup === null) return;
		const { ctx, w, h } = setup;
		const colors = palette(dark);
		drawTitle(ctx, "Target plane (top-down)", colors);
		if (result === null) return;
		const top = result.top;
		let extent = Math.max(top.halfX, top.halfY) * 1.6;
		const dists = top.points.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y))).sort((a, b) => a - b);
		if (dists.length > 0) extent = Math.max(extent, dists[Math.floor((dists.length - 1) * .95)] * 1.1);
		const pad = {
			l: 44,
			r: 12,
			t: 26,
			b: 26
		};
		const s = Math.min(w - pad.l - pad.r, h - pad.t - pad.b) / (2 * extent);
		const cx = pad.l + (w - pad.l - pad.r) / 2;
		const cy = pad.t + (h - pad.t - pad.b) / 2;
		const X = (x) => cx + x * s;
		const Y = (y) => cy - y * s;
		drawGrid(ctx, colors, -extent, extent, -extent, extent, X, Y, "m");
		ctx.fillStyle = colors.targetFill;
		ctx.strokeStyle = colors.target;
		ctx.lineWidth = 1.5;
		ctx.fillRect(X(-top.halfX), Y(top.halfY), top.halfX * 2 * s, top.halfY * 2 * s);
		ctx.strokeRect(X(-top.halfX), Y(top.halfY), top.halfX * 2 * s, top.halfY * 2 * s);
		for (const p of top.points) {
			if (Math.abs(p.x) > extent || Math.abs(p.y) > extent) continue;
			ctx.fillStyle = p.hit ? colors.hit : colors.miss;
			ctx.beginPath();
			ctx.arc(X(p.x), Y(p.y), 2.5, 0, Math.PI * 2);
			ctx.fill();
		}
		if (top.mean !== null) {
			ctx.strokeStyle = colors.nominal;
			ctx.lineWidth = 2;
			const mx = X(top.mean[0]);
			const my = Y(top.mean[1]);
			ctx.beginPath();
			ctx.moveTo(mx - 7, my);
			ctx.lineTo(mx + 7, my);
			ctx.moveTo(mx, my - 7);
			ctx.lineTo(mx, my + 7);
			ctx.stroke();
		}
		const ax = pad.l + 24;
		const ay = h - pad.b - 24;
		const len = 16;
		const [dx, dy] = top.direction;
		ctx.strokeStyle = colors.text;
		ctx.fillStyle = colors.text;
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(ax - dx * len, ay + dy * len);
		ctx.lineTo(ax + dx * len, ay - dy * len);
		ctx.stroke();
		const angle = Math.atan2(-dy, dx);
		ctx.beginPath();
		ctx.moveTo(ax + dx * len, ay - dy * len);
		ctx.lineTo(ax + dx * len - 6 * Math.cos(angle - .5), ay - dy * len - 6 * Math.sin(angle - .5));
		ctx.lineTo(ax + dx * len - 6 * Math.cos(angle + .5), ay - dy * len - 6 * Math.sin(angle + .5));
		ctx.closePath();
		ctx.fill();
		ctx.font = "11px 'Inter Variable', sans-serif";
		ctx.textAlign = "center";
		ctx.fillText("shot", ax, ay + 26);
	}
};
function pct(x) {
	return isFinite(x) ? (x * 100).toFixed(1) + "%" : "—";
}
function cm(x) {
	return isFinite(x) ? (x * 100).toFixed(1) + " cm" : "—";
}
function palette(dark) {
	return dark ? {
		text: "#d8d2ae",
		grid: "rgba(252,249,222,0.07)",
		axis: "rgba(252,249,222,0.4)",
		nominal: "#f2ce00",
		hit: "#3ddc84",
		miss: "#ff5c5c",
		hitFaint: "rgba(61,220,132,0.35)",
		missFaint: "rgba(255,92,92,0.35)",
		target: "#fcf9de",
		targetFill: "rgba(252,249,222,0.1)"
	} : {
		text: "#3a3726",
		grid: "rgba(11,10,6,0.07)",
		axis: "rgba(11,10,6,0.45)",
		nominal: "#b99d00",
		hit: "#1a9e55",
		miss: "#d63a3a",
		hitFaint: "rgba(26,158,85,0.35)",
		missFaint: "rgba(214,58,58,0.35)",
		target: "#3a3726",
		targetFill: "rgba(11,10,6,0.07)"
	};
}
function drawTitle(ctx, title, colors) {
	ctx.fillStyle = colors.text;
	ctx.font = "600 11px 'Azeret Mono', monospace";
	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";
	ctx.fillText(title.toUpperCase(), 10, 18);
}
function niceStep(range, targetLines) {
	const raw = range / targetLines;
	const mag = Math.pow(10, Math.floor(Math.log10(raw)));
	const norm = raw / mag;
	return (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
}
function drawGrid(ctx, colors, x0, x1, y0, y1, X, Y, unit) {
	ctx.strokeStyle = colors.grid;
	ctx.fillStyle = colors.text;
	ctx.lineWidth = 1;
	ctx.font = "10px 'Inter Variable', sans-serif";
	const stepX = niceStep(x1 - x0, 8);
	const stepY = niceStep(y1 - y0, 6);
	const decimals = (step) => Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
	const fmt = (v, step) => (Math.abs(v) < step * 1e-6 ? 0 : v).toFixed(decimals(step));
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	for (let x = Math.ceil(x0 / stepX) * stepX; x <= x1 + 1e-9; x += stepX) {
		ctx.beginPath();
		ctx.moveTo(X(x), Y(y0));
		ctx.lineTo(X(x), Y(y1));
		ctx.stroke();
		ctx.fillText(fmt(x, stepX), X(x), Y(y0) + 4);
	}
	ctx.textAlign = "right";
	ctx.textBaseline = "middle";
	for (let y = Math.ceil(y0 / stepY) * stepY; y <= y1 + 1e-9; y += stepY) {
		ctx.beginPath();
		ctx.moveTo(X(x0), Y(y));
		ctx.lineTo(X(x1), Y(y));
		ctx.stroke();
		ctx.fillText(fmt(y, stepY) + (Math.abs(y) < 1e-9 ? " " + unit : ""), X(x0) - 4, Y(y));
	}
}
function polyline(ctx, points, X, Y) {
	if (points.length < 2) return;
	ctx.beginPath();
	ctx.moveTo(X(points[0][0]), Y(points[0][1]));
	for (let i = 1; i < points.length; i++) ctx.lineTo(X(points[i][0]), Y(points[i][1]));
	ctx.stroke();
}
//#endregion
//#region node_modules/@kurkle/color/dist/color.esm.js
/*!
* @kurkle/color v0.3.2
* https://github.com/kurkle/color#readme
* (c) 2023 Jukka Kurkela
* Released under the MIT License
*/
function round(v) {
	return v + .5 | 0;
}
const lim = (v, l, h) => Math.max(Math.min(v, h), l);
function p2b(v) {
	return lim(round(v * 2.55), 0, 255);
}
function n2b(v) {
	return lim(round(v * 255), 0, 255);
}
function b2n(v) {
	return lim(round(v / 2.55) / 100, 0, 1);
}
function n2p(v) {
	return lim(round(v * 100), 0, 100);
}
const map$1 = {
	0: 0,
	1: 1,
	2: 2,
	3: 3,
	4: 4,
	5: 5,
	6: 6,
	7: 7,
	8: 8,
	9: 9,
	A: 10,
	B: 11,
	C: 12,
	D: 13,
	E: 14,
	F: 15,
	a: 10,
	b: 11,
	c: 12,
	d: 13,
	e: 14,
	f: 15
};
const hex = [..."0123456789ABCDEF"];
const h1 = (b) => hex[b & 15];
const h2 = (b) => hex[(b & 240) >> 4] + hex[b & 15];
const eq = (b) => (b & 240) >> 4 === (b & 15);
const isShort = (v) => eq(v.r) && eq(v.g) && eq(v.b) && eq(v.a);
function hexParse(str) {
	var len = str.length;
	var ret;
	if (str[0] === "#") {
		if (len === 4 || len === 5) ret = {
			r: 255 & map$1[str[1]] * 17,
			g: 255 & map$1[str[2]] * 17,
			b: 255 & map$1[str[3]] * 17,
			a: len === 5 ? map$1[str[4]] * 17 : 255
		};
		else if (len === 7 || len === 9) ret = {
			r: map$1[str[1]] << 4 | map$1[str[2]],
			g: map$1[str[3]] << 4 | map$1[str[4]],
			b: map$1[str[5]] << 4 | map$1[str[6]],
			a: len === 9 ? map$1[str[7]] << 4 | map$1[str[8]] : 255
		};
	}
	return ret;
}
const alpha = (a, f) => a < 255 ? f(a) : "";
function hexString(v) {
	var f = isShort(v) ? h1 : h2;
	return v ? "#" + f(v.r) + f(v.g) + f(v.b) + alpha(v.a, f) : void 0;
}
const HUE_RE = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function hsl2rgbn(h, s, l) {
	const a = s * Math.min(l, 1 - l);
	const f = (n, k = (n + h / 30) % 12) => l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
	return [
		f(0),
		f(8),
		f(4)
	];
}
function hsv2rgbn(h, s, v) {
	const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
	return [
		f(5),
		f(3),
		f(1)
	];
}
function hwb2rgbn(h, w, b) {
	const rgb = hsl2rgbn(h, 1, .5);
	let i;
	if (w + b > 1) {
		i = 1 / (w + b);
		w *= i;
		b *= i;
	}
	for (i = 0; i < 3; i++) {
		rgb[i] *= 1 - w - b;
		rgb[i] += w;
	}
	return rgb;
}
function hueValue(r, g, b, d, max) {
	if (r === max) return (g - b) / d + (g < b ? 6 : 0);
	if (g === max) return (b - r) / d + 2;
	return (r - g) / d + 4;
}
function rgb2hsl(v) {
	const range = 255;
	const r = v.r / range;
	const g = v.g / range;
	const b = v.b / range;
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const l = (max + min) / 2;
	let h, s, d;
	if (max !== min) {
		d = max - min;
		s = l > .5 ? d / (2 - max - min) : d / (max + min);
		h = hueValue(r, g, b, d, max);
		h = h * 60 + .5;
	}
	return [
		h | 0,
		s || 0,
		l
	];
}
function calln(f, a, b, c) {
	return (Array.isArray(a) ? f(a[0], a[1], a[2]) : f(a, b, c)).map(n2b);
}
function hsl2rgb(h, s, l) {
	return calln(hsl2rgbn, h, s, l);
}
function hwb2rgb(h, w, b) {
	return calln(hwb2rgbn, h, w, b);
}
function hsv2rgb(h, s, v) {
	return calln(hsv2rgbn, h, s, v);
}
function hue(h) {
	return (h % 360 + 360) % 360;
}
function hueParse(str) {
	const m = HUE_RE.exec(str);
	let a = 255;
	let v;
	if (!m) return;
	if (m[5] !== v) a = m[6] ? p2b(+m[5]) : n2b(+m[5]);
	const h = hue(+m[2]);
	const p1 = +m[3] / 100;
	const p2 = +m[4] / 100;
	if (m[1] === "hwb") v = hwb2rgb(h, p1, p2);
	else if (m[1] === "hsv") v = hsv2rgb(h, p1, p2);
	else v = hsl2rgb(h, p1, p2);
	return {
		r: v[0],
		g: v[1],
		b: v[2],
		a
	};
}
function rotate(v, deg) {
	var h = rgb2hsl(v);
	h[0] = hue(h[0] + deg);
	h = hsl2rgb(h);
	v.r = h[0];
	v.g = h[1];
	v.b = h[2];
}
function hslString(v) {
	if (!v) return;
	const a = rgb2hsl(v);
	const h = a[0];
	const s = n2p(a[1]);
	const l = n2p(a[2]);
	return v.a < 255 ? `hsla(${h}, ${s}%, ${l}%, ${b2n(v.a)})` : `hsl(${h}, ${s}%, ${l}%)`;
}
const map$2 = {
	x: "dark",
	Z: "light",
	Y: "re",
	X: "blu",
	W: "gr",
	V: "medium",
	U: "slate",
	A: "ee",
	T: "ol",
	S: "or",
	B: "ra",
	C: "lateg",
	D: "ights",
	R: "in",
	Q: "turquois",
	E: "hi",
	P: "ro",
	O: "al",
	N: "le",
	M: "de",
	L: "yello",
	F: "en",
	K: "ch",
	G: "arks",
	H: "ea",
	I: "ightg",
	J: "wh"
};
const names$1 = {
	OiceXe: "f0f8ff",
	antiquewEte: "faebd7",
	aqua: "ffff",
	aquamarRe: "7fffd4",
	azuY: "f0ffff",
	beige: "f5f5dc",
	bisque: "ffe4c4",
	black: "0",
	blanKedOmond: "ffebcd",
	Xe: "ff",
	XeviTet: "8a2be2",
	bPwn: "a52a2a",
	burlywood: "deb887",
	caMtXe: "5f9ea0",
	KartYuse: "7fff00",
	KocTate: "d2691e",
	cSO: "ff7f50",
	cSnflowerXe: "6495ed",
	cSnsilk: "fff8dc",
	crimson: "dc143c",
	cyan: "ffff",
	xXe: "8b",
	xcyan: "8b8b",
	xgTMnPd: "b8860b",
	xWay: "a9a9a9",
	xgYF: "6400",
	xgYy: "a9a9a9",
	xkhaki: "bdb76b",
	xmagFta: "8b008b",
	xTivegYF: "556b2f",
	xSange: "ff8c00",
	xScEd: "9932cc",
	xYd: "8b0000",
	xsOmon: "e9967a",
	xsHgYF: "8fbc8f",
	xUXe: "483d8b",
	xUWay: "2f4f4f",
	xUgYy: "2f4f4f",
	xQe: "ced1",
	xviTet: "9400d3",
	dAppRk: "ff1493",
	dApskyXe: "bfff",
	dimWay: "696969",
	dimgYy: "696969",
	dodgerXe: "1e90ff",
	fiYbrick: "b22222",
	flSOwEte: "fffaf0",
	foYstWAn: "228b22",
	fuKsia: "ff00ff",
	gaRsbSo: "dcdcdc",
	ghostwEte: "f8f8ff",
	gTd: "ffd700",
	gTMnPd: "daa520",
	Way: "808080",
	gYF: "8000",
	gYFLw: "adff2f",
	gYy: "808080",
	honeyMw: "f0fff0",
	hotpRk: "ff69b4",
	RdianYd: "cd5c5c",
	Rdigo: "4b0082",
	ivSy: "fffff0",
	khaki: "f0e68c",
	lavFMr: "e6e6fa",
	lavFMrXsh: "fff0f5",
	lawngYF: "7cfc00",
	NmoncEffon: "fffacd",
	ZXe: "add8e6",
	ZcSO: "f08080",
	Zcyan: "e0ffff",
	ZgTMnPdLw: "fafad2",
	ZWay: "d3d3d3",
	ZgYF: "90ee90",
	ZgYy: "d3d3d3",
	ZpRk: "ffb6c1",
	ZsOmon: "ffa07a",
	ZsHgYF: "20b2aa",
	ZskyXe: "87cefa",
	ZUWay: "778899",
	ZUgYy: "778899",
	ZstAlXe: "b0c4de",
	ZLw: "ffffe0",
	lime: "ff00",
	limegYF: "32cd32",
	lRF: "faf0e6",
	magFta: "ff00ff",
	maPon: "800000",
	VaquamarRe: "66cdaa",
	VXe: "cd",
	VScEd: "ba55d3",
	VpurpN: "9370db",
	VsHgYF: "3cb371",
	VUXe: "7b68ee",
	VsprRggYF: "fa9a",
	VQe: "48d1cc",
	VviTetYd: "c71585",
	midnightXe: "191970",
	mRtcYam: "f5fffa",
	mistyPse: "ffe4e1",
	moccasR: "ffe4b5",
	navajowEte: "ffdead",
	navy: "80",
	Tdlace: "fdf5e6",
	Tive: "808000",
	TivedBb: "6b8e23",
	Sange: "ffa500",
	SangeYd: "ff4500",
	ScEd: "da70d6",
	pOegTMnPd: "eee8aa",
	pOegYF: "98fb98",
	pOeQe: "afeeee",
	pOeviTetYd: "db7093",
	papayawEp: "ffefd5",
	pHKpuff: "ffdab9",
	peru: "cd853f",
	pRk: "ffc0cb",
	plum: "dda0dd",
	powMrXe: "b0e0e6",
	purpN: "800080",
	YbeccapurpN: "663399",
	Yd: "ff0000",
	Psybrown: "bc8f8f",
	PyOXe: "4169e1",
	saddNbPwn: "8b4513",
	sOmon: "fa8072",
	sandybPwn: "f4a460",
	sHgYF: "2e8b57",
	sHshell: "fff5ee",
	siFna: "a0522d",
	silver: "c0c0c0",
	skyXe: "87ceeb",
	UXe: "6a5acd",
	UWay: "708090",
	UgYy: "708090",
	snow: "fffafa",
	sprRggYF: "ff7f",
	stAlXe: "4682b4",
	tan: "d2b48c",
	teO: "8080",
	tEstN: "d8bfd8",
	tomato: "ff6347",
	Qe: "40e0d0",
	viTet: "ee82ee",
	JHt: "f5deb3",
	wEte: "ffffff",
	wEtesmoke: "f5f5f5",
	Lw: "ffff00",
	LwgYF: "9acd32"
};
function unpack() {
	const unpacked = {};
	const keys = Object.keys(names$1);
	const tkeys = Object.keys(map$2);
	let i, j, k, ok, nk;
	for (i = 0; i < keys.length; i++) {
		ok = nk = keys[i];
		for (j = 0; j < tkeys.length; j++) {
			k = tkeys[j];
			nk = nk.replace(k, map$2[k]);
		}
		k = parseInt(names$1[ok], 16);
		unpacked[nk] = [
			k >> 16 & 255,
			k >> 8 & 255,
			k & 255
		];
	}
	return unpacked;
}
let names;
function nameParse(str) {
	if (!names) {
		names = unpack();
		names.transparent = [
			0,
			0,
			0,
			0
		];
	}
	const a = names[str.toLowerCase()];
	return a && {
		r: a[0],
		g: a[1],
		b: a[2],
		a: a.length === 4 ? a[3] : 255
	};
}
const RGB_RE = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function rgbParse(str) {
	const m = RGB_RE.exec(str);
	let a = 255;
	let r, g, b;
	if (!m) return;
	if (m[7] !== r) {
		const v = +m[7];
		a = m[8] ? p2b(v) : lim(v * 255, 0, 255);
	}
	r = +m[1];
	g = +m[3];
	b = +m[5];
	r = 255 & (m[2] ? p2b(r) : lim(r, 0, 255));
	g = 255 & (m[4] ? p2b(g) : lim(g, 0, 255));
	b = 255 & (m[6] ? p2b(b) : lim(b, 0, 255));
	return {
		r,
		g,
		b,
		a
	};
}
function rgbString(v) {
	return v && (v.a < 255 ? `rgba(${v.r}, ${v.g}, ${v.b}, ${b2n(v.a)})` : `rgb(${v.r}, ${v.g}, ${v.b})`);
}
const to = (v) => v <= .0031308 ? v * 12.92 : Math.pow(v, 1 / 2.4) * 1.055 - .055;
const from = (v) => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
function interpolate$1(rgb1, rgb2, t) {
	const r = from(b2n(rgb1.r));
	const g = from(b2n(rgb1.g));
	const b = from(b2n(rgb1.b));
	return {
		r: n2b(to(r + t * (from(b2n(rgb2.r)) - r))),
		g: n2b(to(g + t * (from(b2n(rgb2.g)) - g))),
		b: n2b(to(b + t * (from(b2n(rgb2.b)) - b))),
		a: rgb1.a + t * (rgb2.a - rgb1.a)
	};
}
function modHSL(v, i, ratio) {
	if (v) {
		let tmp = rgb2hsl(v);
		tmp[i] = Math.max(0, Math.min(tmp[i] + tmp[i] * ratio, i === 0 ? 360 : 1));
		tmp = hsl2rgb(tmp);
		v.r = tmp[0];
		v.g = tmp[1];
		v.b = tmp[2];
	}
}
function clone$1(v, proto) {
	return v ? Object.assign(proto || {}, v) : v;
}
function fromObject(input) {
	var v = {
		r: 0,
		g: 0,
		b: 0,
		a: 255
	};
	if (Array.isArray(input)) {
		if (input.length >= 3) {
			v = {
				r: input[0],
				g: input[1],
				b: input[2],
				a: 255
			};
			if (input.length > 3) v.a = n2b(input[3]);
		}
	} else {
		v = clone$1(input, {
			r: 0,
			g: 0,
			b: 0,
			a: 1
		});
		v.a = n2b(v.a);
	}
	return v;
}
function functionParse(str) {
	if (str.charAt(0) === "r") return rgbParse(str);
	return hueParse(str);
}
var Color = class Color {
	constructor(input) {
		if (input instanceof Color) return input;
		const type = typeof input;
		let v;
		if (type === "object") v = fromObject(input);
		else if (type === "string") v = hexParse(input) || nameParse(input) || functionParse(input);
		this._rgb = v;
		this._valid = !!v;
	}
	get valid() {
		return this._valid;
	}
	get rgb() {
		var v = clone$1(this._rgb);
		if (v) v.a = b2n(v.a);
		return v;
	}
	set rgb(obj) {
		this._rgb = fromObject(obj);
	}
	rgbString() {
		return this._valid ? rgbString(this._rgb) : void 0;
	}
	hexString() {
		return this._valid ? hexString(this._rgb) : void 0;
	}
	hslString() {
		return this._valid ? hslString(this._rgb) : void 0;
	}
	mix(color, weight) {
		if (color) {
			const c1 = this.rgb;
			const c2 = color.rgb;
			let w2;
			const p = weight === w2 ? .5 : weight;
			const w = 2 * p - 1;
			const a = c1.a - c2.a;
			const w1 = ((w * a === -1 ? w : (w + a) / (1 + w * a)) + 1) / 2;
			w2 = 1 - w1;
			c1.r = 255 & w1 * c1.r + w2 * c2.r + .5;
			c1.g = 255 & w1 * c1.g + w2 * c2.g + .5;
			c1.b = 255 & w1 * c1.b + w2 * c2.b + .5;
			c1.a = p * c1.a + (1 - p) * c2.a;
			this.rgb = c1;
		}
		return this;
	}
	interpolate(color, t) {
		if (color) this._rgb = interpolate$1(this._rgb, color._rgb, t);
		return this;
	}
	clone() {
		return new Color(this.rgb);
	}
	alpha(a) {
		this._rgb.a = n2b(a);
		return this;
	}
	clearer(ratio) {
		const rgb = this._rgb;
		rgb.a *= 1 - ratio;
		return this;
	}
	greyscale() {
		const rgb = this._rgb;
		rgb.r = rgb.g = rgb.b = round(rgb.r * .3 + rgb.g * .59 + rgb.b * .11);
		return this;
	}
	opaquer(ratio) {
		const rgb = this._rgb;
		rgb.a *= 1 + ratio;
		return this;
	}
	negate() {
		const v = this._rgb;
		v.r = 255 - v.r;
		v.g = 255 - v.g;
		v.b = 255 - v.b;
		return this;
	}
	lighten(ratio) {
		modHSL(this._rgb, 2, ratio);
		return this;
	}
	darken(ratio) {
		modHSL(this._rgb, 2, -ratio);
		return this;
	}
	saturate(ratio) {
		modHSL(this._rgb, 1, ratio);
		return this;
	}
	desaturate(ratio) {
		modHSL(this._rgb, 1, -ratio);
		return this;
	}
	rotate(deg) {
		rotate(this._rgb, deg);
		return this;
	}
};
//#endregion
//#region node_modules/chart.js/dist/chunks/helpers.segment.js
/*!
* Chart.js v4.4.0
* https://www.chartjs.org
* (c) 2023 Chart.js Contributors
* Released under the MIT License
*/
function noop() {}
const uid = (() => {
	let id = 0;
	return () => id++;
})();
function isNullOrUndef(value) {
	return value === null || typeof value === "undefined";
}
function isArray(value) {
	if (Array.isArray && Array.isArray(value)) return true;
	const type = Object.prototype.toString.call(value);
	if (type.slice(0, 7) === "[object" && type.slice(-6) === "Array]") return true;
	return false;
}
function isObject(value) {
	return value !== null && Object.prototype.toString.call(value) === "[object Object]";
}
function isNumberFinite(value) {
	return (typeof value === "number" || value instanceof Number) && isFinite(+value);
}
function finiteOrDefault(value, defaultValue) {
	return isNumberFinite(value) ? value : defaultValue;
}
function valueOrDefault(value, defaultValue) {
	return typeof value === "undefined" ? defaultValue : value;
}
const toPercentage = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 : +value / dimension;
const toDimension = (value, dimension) => typeof value === "string" && value.endsWith("%") ? parseFloat(value) / 100 * dimension : +value;
function callback(fn, args, thisArg) {
	if (fn && typeof fn.call === "function") return fn.apply(thisArg, args);
}
function each(loopable, fn, thisArg, reverse) {
	let i, len, keys;
	if (isArray(loopable)) {
		len = loopable.length;
		if (reverse) for (i = len - 1; i >= 0; i--) fn.call(thisArg, loopable[i], i);
		else for (i = 0; i < len; i++) fn.call(thisArg, loopable[i], i);
	} else if (isObject(loopable)) {
		keys = Object.keys(loopable);
		len = keys.length;
		for (i = 0; i < len; i++) fn.call(thisArg, loopable[keys[i]], keys[i]);
	}
}
function _elementsEqual(a0, a1) {
	let i, ilen, v0, v1;
	if (!a0 || !a1 || a0.length !== a1.length) return false;
	for (i = 0, ilen = a0.length; i < ilen; ++i) {
		v0 = a0[i];
		v1 = a1[i];
		if (v0.datasetIndex !== v1.datasetIndex || v0.index !== v1.index) return false;
	}
	return true;
}
function clone(source) {
	if (isArray(source)) return source.map(clone);
	if (isObject(source)) {
		const target = Object.create(null);
		const keys = Object.keys(source);
		const klen = keys.length;
		let k = 0;
		for (; k < klen; ++k) target[keys[k]] = clone(source[keys[k]]);
		return target;
	}
	return source;
}
function isValidKey(key) {
	return [
		"__proto__",
		"prototype",
		"constructor"
	].indexOf(key) === -1;
}
function _merger(key, target, source, options) {
	if (!isValidKey(key)) return;
	const tval = target[key];
	const sval = source[key];
	if (isObject(tval) && isObject(sval)) merge(tval, sval, options);
	else target[key] = clone(sval);
}
function merge(target, source, options) {
	const sources = isArray(source) ? source : [source];
	const ilen = sources.length;
	if (!isObject(target)) return target;
	options = options || {};
	const merger = options.merger || _merger;
	let current;
	for (let i = 0; i < ilen; ++i) {
		current = sources[i];
		if (!isObject(current)) continue;
		const keys = Object.keys(current);
		for (let k = 0, klen = keys.length; k < klen; ++k) merger(keys[k], target, current, options);
	}
	return target;
}
function mergeIf(target, source) {
	return merge(target, source, { merger: _mergerIf });
}
function _mergerIf(key, target, source) {
	if (!isValidKey(key)) return;
	const tval = target[key];
	const sval = source[key];
	if (isObject(tval) && isObject(sval)) mergeIf(tval, sval);
	else if (!Object.prototype.hasOwnProperty.call(target, key)) target[key] = clone(sval);
}
const keyResolvers = {
	"": (v) => v,
	x: (o) => o.x,
	y: (o) => o.y
};
function _splitKey(key) {
	const parts = key.split(".");
	const keys = [];
	let tmp = "";
	for (const part of parts) {
		tmp += part;
		if (tmp.endsWith("\\")) tmp = tmp.slice(0, -1) + ".";
		else {
			keys.push(tmp);
			tmp = "";
		}
	}
	return keys;
}
function _getKeyResolver(key) {
	const keys = _splitKey(key);
	return (obj) => {
		for (const k of keys) {
			if (k === "") break;
			obj = obj && obj[k];
		}
		return obj;
	};
}
function resolveObjectKey(obj, key) {
	return (keyResolvers[key] || (keyResolvers[key] = _getKeyResolver(key)))(obj);
}
function _capitalize(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}
const defined = (value) => typeof value !== "undefined";
const isFunction = (value) => typeof value === "function";
const setsEqual = (a, b) => {
	if (a.size !== b.size) return false;
	for (const item of a) if (!b.has(item)) return false;
	return true;
};
function _isClickEvent(e) {
	return e.type === "mouseup" || e.type === "click" || e.type === "contextmenu";
}
const PI = Math.PI;
const TAU = 2 * PI;
const PITAU = TAU + PI;
const INFINITY = Number.POSITIVE_INFINITY;
const RAD_PER_DEG = PI / 180;
const HALF_PI = PI / 2;
const QUARTER_PI = PI / 4;
const TWO_THIRDS_PI = PI * 2 / 3;
const log10 = Math.log10;
const sign = Math.sign;
function almostEquals(x, y, epsilon) {
	return Math.abs(x - y) < epsilon;
}
function niceNum(range) {
	const roundedRange = Math.round(range);
	range = almostEquals(range, roundedRange, range / 1e3) ? roundedRange : range;
	const niceRange = Math.pow(10, Math.floor(log10(range)));
	const fraction = range / niceRange;
	return (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10) * niceRange;
}
function _factorize(value) {
	const result = [];
	const sqrt = Math.sqrt(value);
	let i;
	for (i = 1; i < sqrt; i++) if (value % i === 0) {
		result.push(i);
		result.push(value / i);
	}
	if (sqrt === (sqrt | 0)) result.push(sqrt);
	result.sort((a, b) => a - b).pop();
	return result;
}
function isNumber(n) {
	return !isNaN(parseFloat(n)) && isFinite(n);
}
function almostWhole(x, epsilon) {
	const rounded = Math.round(x);
	return rounded - epsilon <= x && rounded + epsilon >= x;
}
function _setMinAndMaxByKey(array, target, property) {
	let i, ilen, value;
	for (i = 0, ilen = array.length; i < ilen; i++) {
		value = array[i][property];
		if (!isNaN(value)) {
			target.min = Math.min(target.min, value);
			target.max = Math.max(target.max, value);
		}
	}
}
function toRadians(degrees) {
	return degrees * (PI / 180);
}
function toDegrees(radians) {
	return radians * (180 / PI);
}
function _decimalPlaces(x) {
	if (!isNumberFinite(x)) return;
	let e = 1;
	let p = 0;
	while (Math.round(x * e) / e !== x) {
		e *= 10;
		p++;
	}
	return p;
}
function getAngleFromPoint(centrePoint, anglePoint) {
	const distanceFromXCenter = anglePoint.x - centrePoint.x;
	const distanceFromYCenter = anglePoint.y - centrePoint.y;
	const radialDistanceFromCenter = Math.sqrt(distanceFromXCenter * distanceFromXCenter + distanceFromYCenter * distanceFromYCenter);
	let angle = Math.atan2(distanceFromYCenter, distanceFromXCenter);
	if (angle < -.5 * PI) angle += TAU;
	return {
		angle,
		distance: radialDistanceFromCenter
	};
}
function distanceBetweenPoints(pt1, pt2) {
	return Math.sqrt(Math.pow(pt2.x - pt1.x, 2) + Math.pow(pt2.y - pt1.y, 2));
}
function _angleDiff(a, b) {
	return (a - b + PITAU) % TAU - PI;
}
function _normalizeAngle(a) {
	return (a % TAU + TAU) % TAU;
}
function _angleBetween(angle, start, end, sameAngleIsFullCircle) {
	const a = _normalizeAngle(angle);
	const s = _normalizeAngle(start);
	const e = _normalizeAngle(end);
	const angleToStart = _normalizeAngle(s - a);
	const angleToEnd = _normalizeAngle(e - a);
	const startToAngle = _normalizeAngle(a - s);
	const endToAngle = _normalizeAngle(a - e);
	return a === s || a === e || sameAngleIsFullCircle && s === e || angleToStart > angleToEnd && startToAngle < endToAngle;
}
function _limitValue(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
function _int16Range(value) {
	return _limitValue(value, -32768, 32767);
}
function _isBetween(value, start, end, epsilon = 1e-6) {
	return value >= Math.min(start, end) - epsilon && value <= Math.max(start, end) + epsilon;
}
function _lookup(table, value, cmp) {
	cmp = cmp || ((index) => table[index] < value);
	let hi = table.length - 1;
	let lo = 0;
	let mid;
	while (hi - lo > 1) {
		mid = lo + hi >> 1;
		if (cmp(mid)) lo = mid;
		else hi = mid;
	}
	return {
		lo,
		hi
	};
}
const _lookupByKey = (table, key, value, last) => _lookup(table, value, last ? (index) => {
	const ti = table[index][key];
	return ti < value || ti === value && table[index + 1][key] === value;
} : (index) => table[index][key] < value);
const _rlookupByKey = (table, key, value) => _lookup(table, value, (index) => table[index][key] >= value);
function _filterBetween(values, min, max) {
	let start = 0;
	let end = values.length;
	while (start < end && values[start] < min) start++;
	while (end > start && values[end - 1] > max) end--;
	return start > 0 || end < values.length ? values.slice(start, end) : values;
}
const arrayEvents = [
	"push",
	"pop",
	"shift",
	"splice",
	"unshift"
];
function listenArrayEvents(array, listener) {
	if (array._chartjs) {
		array._chartjs.listeners.push(listener);
		return;
	}
	Object.defineProperty(array, "_chartjs", {
		configurable: true,
		enumerable: false,
		value: { listeners: [listener] }
	});
	arrayEvents.forEach((key) => {
		const method = "_onData" + _capitalize(key);
		const base = array[key];
		Object.defineProperty(array, key, {
			configurable: true,
			enumerable: false,
			value(...args) {
				const res = base.apply(this, args);
				array._chartjs.listeners.forEach((object) => {
					if (typeof object[method] === "function") object[method](...args);
				});
				return res;
			}
		});
	});
}
function unlistenArrayEvents(array, listener) {
	const stub = array._chartjs;
	if (!stub) return;
	const listeners = stub.listeners;
	const index = listeners.indexOf(listener);
	if (index !== -1) listeners.splice(index, 1);
	if (listeners.length > 0) return;
	arrayEvents.forEach((key) => {
		delete array[key];
	});
	delete array._chartjs;
}
function _arrayUnique(items) {
	const set = new Set(items);
	if (set.size === items.length) return items;
	return Array.from(set);
}
const requestAnimFrame = function() {
	if (typeof window === "undefined") return function(callback) {
		return callback();
	};
	return window.requestAnimationFrame;
}();
function throttled(fn, thisArg) {
	let argsToUse = [];
	let ticking = false;
	return function(...args) {
		argsToUse = args;
		if (!ticking) {
			ticking = true;
			requestAnimFrame.call(window, () => {
				ticking = false;
				fn.apply(thisArg, argsToUse);
			});
		}
	};
}
function debounce(fn, delay) {
	let timeout;
	return function(...args) {
		if (delay) {
			clearTimeout(timeout);
			timeout = setTimeout(fn, delay, args);
		} else fn.apply(this, args);
		return delay;
	};
}
const _toLeftRightCenter = (align) => align === "start" ? "left" : align === "end" ? "right" : "center";
const _alignStartEnd = (align, start, end) => align === "start" ? start : align === "end" ? end : (start + end) / 2;
const _textX = (align, left, right, rtl) => {
	return align === (rtl ? "left" : "right") ? right : align === "center" ? (left + right) / 2 : left;
};
function _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled) {
	const pointCount = points.length;
	let start = 0;
	let count = pointCount;
	if (meta._sorted) {
		const { iScale, _parsed } = meta;
		const axis = iScale.axis;
		const { min, max, minDefined, maxDefined } = iScale.getUserBounds();
		if (minDefined) start = _limitValue(Math.min(_lookupByKey(_parsed, axis, min).lo, animationsDisabled ? pointCount : _lookupByKey(points, axis, iScale.getPixelForValue(min)).lo), 0, pointCount - 1);
		if (maxDefined) count = _limitValue(Math.max(_lookupByKey(_parsed, iScale.axis, max, true).hi + 1, animationsDisabled ? 0 : _lookupByKey(points, axis, iScale.getPixelForValue(max), true).hi + 1), start, pointCount) - start;
		else count = pointCount - start;
	}
	return {
		start,
		count
	};
}
function _scaleRangesChanged(meta) {
	const { xScale, yScale, _scaleRanges } = meta;
	const newRanges = {
		xmin: xScale.min,
		xmax: xScale.max,
		ymin: yScale.min,
		ymax: yScale.max
	};
	if (!_scaleRanges) {
		meta._scaleRanges = newRanges;
		return true;
	}
	const changed = _scaleRanges.xmin !== xScale.min || _scaleRanges.xmax !== xScale.max || _scaleRanges.ymin !== yScale.min || _scaleRanges.ymax !== yScale.max;
	Object.assign(_scaleRanges, newRanges);
	return changed;
}
const atEdge = (t) => t === 0 || t === 1;
const elasticIn = (t, s, p) => -(Math.pow(2, 10 * (t -= 1)) * Math.sin((t - s) * TAU / p));
const elasticOut = (t, s, p) => Math.pow(2, -10 * t) * Math.sin((t - s) * TAU / p) + 1;
const effects = {
	linear: (t) => t,
	easeInQuad: (t) => t * t,
	easeOutQuad: (t) => -t * (t - 2),
	easeInOutQuad: (t) => (t /= .5) < 1 ? .5 * t * t : -.5 * (--t * (t - 2) - 1),
	easeInCubic: (t) => t * t * t,
	easeOutCubic: (t) => (t -= 1) * t * t + 1,
	easeInOutCubic: (t) => (t /= .5) < 1 ? .5 * t * t * t : .5 * ((t -= 2) * t * t + 2),
	easeInQuart: (t) => t * t * t * t,
	easeOutQuart: (t) => -((t -= 1) * t * t * t - 1),
	easeInOutQuart: (t) => (t /= .5) < 1 ? .5 * t * t * t * t : -.5 * ((t -= 2) * t * t * t - 2),
	easeInQuint: (t) => t * t * t * t * t,
	easeOutQuint: (t) => (t -= 1) * t * t * t * t + 1,
	easeInOutQuint: (t) => (t /= .5) < 1 ? .5 * t * t * t * t * t : .5 * ((t -= 2) * t * t * t * t + 2),
	easeInSine: (t) => -Math.cos(t * HALF_PI) + 1,
	easeOutSine: (t) => Math.sin(t * HALF_PI),
	easeInOutSine: (t) => -.5 * (Math.cos(PI * t) - 1),
	easeInExpo: (t) => t === 0 ? 0 : Math.pow(2, 10 * (t - 1)),
	easeOutExpo: (t) => t === 1 ? 1 : -Math.pow(2, -10 * t) + 1,
	easeInOutExpo: (t) => atEdge(t) ? t : t < .5 ? .5 * Math.pow(2, 10 * (t * 2 - 1)) : .5 * (-Math.pow(2, -10 * (t * 2 - 1)) + 2),
	easeInCirc: (t) => t >= 1 ? t : -(Math.sqrt(1 - t * t) - 1),
	easeOutCirc: (t) => Math.sqrt(1 - (t -= 1) * t),
	easeInOutCirc: (t) => (t /= .5) < 1 ? -.5 * (Math.sqrt(1 - t * t) - 1) : .5 * (Math.sqrt(1 - (t -= 2) * t) + 1),
	easeInElastic: (t) => atEdge(t) ? t : elasticIn(t, .075, .3),
	easeOutElastic: (t) => atEdge(t) ? t : elasticOut(t, .075, .3),
	easeInOutElastic(t) {
		const s = .1125;
		const p = .45;
		return atEdge(t) ? t : t < .5 ? .5 * elasticIn(t * 2, s, p) : .5 + .5 * elasticOut(t * 2 - 1, s, p);
	},
	easeInBack(t) {
		return t * t * (2.70158 * t - 1.70158);
	},
	easeOutBack(t) {
		return (t -= 1) * t * (2.70158 * t + 1.70158) + 1;
	},
	easeInOutBack(t) {
		let s = 1.70158;
		if ((t /= .5) < 1) return .5 * (t * t * (((s *= 1.525) + 1) * t - s));
		return .5 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2);
	},
	easeInBounce: (t) => 1 - effects.easeOutBounce(1 - t),
	easeOutBounce(t) {
		const m = 7.5625;
		const d = 2.75;
		if (t < 1 / d) return m * t * t;
		if (t < 2 / d) return m * (t -= 1.5 / d) * t + .75;
		if (t < 2.5 / d) return m * (t -= 2.25 / d) * t + .9375;
		return m * (t -= 2.625 / d) * t + .984375;
	},
	easeInOutBounce: (t) => t < .5 ? effects.easeInBounce(t * 2) * .5 : effects.easeOutBounce(t * 2 - 1) * .5 + .5
};
function isPatternOrGradient(value) {
	if (value && typeof value === "object") {
		const type = value.toString();
		return type === "[object CanvasPattern]" || type === "[object CanvasGradient]";
	}
	return false;
}
function color(value) {
	return isPatternOrGradient(value) ? value : new Color(value);
}
function getHoverColor(value) {
	return isPatternOrGradient(value) ? value : new Color(value).saturate(.5).darken(.1).hexString();
}
const numbers = [
	"x",
	"y",
	"borderWidth",
	"radius",
	"tension"
];
const colors = [
	"color",
	"borderColor",
	"backgroundColor"
];
function applyAnimationsDefaults(defaults) {
	defaults.set("animation", {
		delay: void 0,
		duration: 1e3,
		easing: "easeOutQuart",
		fn: void 0,
		from: void 0,
		loop: void 0,
		to: void 0,
		type: void 0
	});
	defaults.describe("animation", {
		_fallback: false,
		_indexable: false,
		_scriptable: (name) => name !== "onProgress" && name !== "onComplete" && name !== "fn"
	});
	defaults.set("animations", {
		colors: {
			type: "color",
			properties: colors
		},
		numbers: {
			type: "number",
			properties: numbers
		}
	});
	defaults.describe("animations", { _fallback: "animation" });
	defaults.set("transitions", {
		active: { animation: { duration: 400 } },
		resize: { animation: { duration: 0 } },
		show: { animations: {
			colors: { from: "transparent" },
			visible: {
				type: "boolean",
				duration: 0
			}
		} },
		hide: { animations: {
			colors: { to: "transparent" },
			visible: {
				type: "boolean",
				easing: "linear",
				fn: (v) => v | 0
			}
		} }
	});
}
function applyLayoutsDefaults(defaults) {
	defaults.set("layout", {
		autoPadding: true,
		padding: {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0
		}
	});
}
const intlCache = /* @__PURE__ */ new Map();
function getNumberFormat(locale, options) {
	options = options || {};
	const cacheKey = locale + JSON.stringify(options);
	let formatter = intlCache.get(cacheKey);
	if (!formatter) {
		formatter = new Intl.NumberFormat(locale, options);
		intlCache.set(cacheKey, formatter);
	}
	return formatter;
}
function formatNumber$1(num, locale, options) {
	return getNumberFormat(locale, options).format(num);
}
const formatters = {
	values(value) {
		return isArray(value) ? value : "" + value;
	},
	numeric(tickValue, index, ticks) {
		if (tickValue === 0) return "0";
		const locale = this.chart.options.locale;
		let notation;
		let delta = tickValue;
		if (ticks.length > 1) {
			const maxTick = Math.max(Math.abs(ticks[0].value), Math.abs(ticks[ticks.length - 1].value));
			if (maxTick < 1e-4 || maxTick > 0x38d7ea4c68000) notation = "scientific";
			delta = calculateDelta(tickValue, ticks);
		}
		const logDelta = log10(Math.abs(delta));
		const numDecimal = isNaN(logDelta) ? 1 : Math.max(Math.min(-1 * Math.floor(logDelta), 20), 0);
		const options = {
			notation,
			minimumFractionDigits: numDecimal,
			maximumFractionDigits: numDecimal
		};
		Object.assign(options, this.options.ticks.format);
		return formatNumber$1(tickValue, locale, options);
	},
	logarithmic(tickValue, index, ticks) {
		if (tickValue === 0) return "0";
		const remain = ticks[index].significand || tickValue / Math.pow(10, Math.floor(log10(tickValue)));
		if ([
			1,
			2,
			3,
			5,
			10,
			15
		].includes(remain) || index > .8 * ticks.length) return formatters.numeric.call(this, tickValue, index, ticks);
		return "";
	}
};
function calculateDelta(tickValue, ticks) {
	let delta = ticks.length > 3 ? ticks[2].value - ticks[1].value : ticks[1].value - ticks[0].value;
	if (Math.abs(delta) >= 1 && tickValue !== Math.floor(tickValue)) delta = tickValue - Math.floor(tickValue);
	return delta;
}
var Ticks = { formatters };
function applyScaleDefaults(defaults) {
	defaults.set("scale", {
		display: true,
		offset: false,
		reverse: false,
		beginAtZero: false,
		bounds: "ticks",
		clip: true,
		grace: 0,
		grid: {
			display: true,
			lineWidth: 1,
			drawOnChartArea: true,
			drawTicks: true,
			tickLength: 8,
			tickWidth: (_ctx, options) => options.lineWidth,
			tickColor: (_ctx, options) => options.color,
			offset: false
		},
		border: {
			display: true,
			dash: [],
			dashOffset: 0,
			width: 1
		},
		title: {
			display: false,
			text: "",
			padding: {
				top: 4,
				bottom: 4
			}
		},
		ticks: {
			minRotation: 0,
			maxRotation: 50,
			mirror: false,
			textStrokeWidth: 0,
			textStrokeColor: "",
			padding: 3,
			display: true,
			autoSkip: true,
			autoSkipPadding: 3,
			labelOffset: 0,
			callback: Ticks.formatters.values,
			minor: {},
			major: {},
			align: "center",
			crossAlign: "near",
			showLabelBackdrop: false,
			backdropColor: "rgba(255, 255, 255, 0.75)",
			backdropPadding: 2
		}
	});
	defaults.route("scale.ticks", "color", "", "color");
	defaults.route("scale.grid", "color", "", "borderColor");
	defaults.route("scale.border", "color", "", "borderColor");
	defaults.route("scale.title", "color", "", "color");
	defaults.describe("scale", {
		_fallback: false,
		_scriptable: (name) => !name.startsWith("before") && !name.startsWith("after") && name !== "callback" && name !== "parser",
		_indexable: (name) => name !== "borderDash" && name !== "tickBorderDash" && name !== "dash"
	});
	defaults.describe("scales", { _fallback: "scale" });
	defaults.describe("scale.ticks", {
		_scriptable: (name) => name !== "backdropPadding" && name !== "callback",
		_indexable: (name) => name !== "backdropPadding"
	});
}
const overrides = Object.create(null);
const descriptors = Object.create(null);
function getScope$1(node, key) {
	if (!key) return node;
	const keys = key.split(".");
	for (let i = 0, n = keys.length; i < n; ++i) {
		const k = keys[i];
		node = node[k] || (node[k] = Object.create(null));
	}
	return node;
}
function set(root, scope, values) {
	if (typeof scope === "string") return merge(getScope$1(root, scope), values);
	return merge(getScope$1(root, ""), scope);
}
var Defaults = class {
	constructor(_descriptors, _appliers) {
		this.animation = void 0;
		this.backgroundColor = "rgba(0,0,0,0.1)";
		this.borderColor = "rgba(0,0,0,0.1)";
		this.color = "#666";
		this.datasets = {};
		this.devicePixelRatio = (context) => context.chart.platform.getDevicePixelRatio();
		this.elements = {};
		this.events = [
			"mousemove",
			"mouseout",
			"click",
			"touchstart",
			"touchmove"
		];
		this.font = {
			family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
			size: 12,
			style: "normal",
			lineHeight: 1.2,
			weight: null
		};
		this.hover = {};
		this.hoverBackgroundColor = (ctx, options) => getHoverColor(options.backgroundColor);
		this.hoverBorderColor = (ctx, options) => getHoverColor(options.borderColor);
		this.hoverColor = (ctx, options) => getHoverColor(options.color);
		this.indexAxis = "x";
		this.interaction = {
			mode: "nearest",
			intersect: true,
			includeInvisible: false
		};
		this.maintainAspectRatio = true;
		this.onHover = null;
		this.onClick = null;
		this.parsing = true;
		this.plugins = {};
		this.responsive = true;
		this.scale = void 0;
		this.scales = {};
		this.showLine = true;
		this.drawActiveElementsOnTop = true;
		this.describe(_descriptors);
		this.apply(_appliers);
	}
	set(scope, values) {
		return set(this, scope, values);
	}
	get(scope) {
		return getScope$1(this, scope);
	}
	describe(scope, values) {
		return set(descriptors, scope, values);
	}
	override(scope, values) {
		return set(overrides, scope, values);
	}
	route(scope, name, targetScope, targetName) {
		const scopeObject = getScope$1(this, scope);
		const targetScopeObject = getScope$1(this, targetScope);
		const privateName = "_" + name;
		Object.defineProperties(scopeObject, {
			[privateName]: {
				value: scopeObject[name],
				writable: true
			},
			[name]: {
				enumerable: true,
				get() {
					const local = this[privateName];
					const target = targetScopeObject[targetName];
					if (isObject(local)) return Object.assign({}, target, local);
					return valueOrDefault(local, target);
				},
				set(value) {
					this[privateName] = value;
				}
			}
		});
	}
	apply(appliers) {
		appliers.forEach((apply) => apply(this));
	}
};
var defaults = new Defaults({
	_scriptable: (name) => !name.startsWith("on"),
	_indexable: (name) => name !== "events",
	hover: { _fallback: "interaction" },
	interaction: {
		_scriptable: false,
		_indexable: false
	}
}, [
	applyAnimationsDefaults,
	applyLayoutsDefaults,
	applyScaleDefaults
]);
function toFontString(font) {
	if (!font || isNullOrUndef(font.size) || isNullOrUndef(font.family)) return null;
	return (font.style ? font.style + " " : "") + (font.weight ? font.weight + " " : "") + font.size + "px " + font.family;
}
function _measureText(ctx, data, gc, longest, string) {
	let textWidth = data[string];
	if (!textWidth) {
		textWidth = data[string] = ctx.measureText(string).width;
		gc.push(string);
	}
	if (textWidth > longest) longest = textWidth;
	return longest;
}
function _longestText(ctx, font, arrayOfThings, cache) {
	cache = cache || {};
	let data = cache.data = cache.data || {};
	let gc = cache.garbageCollect = cache.garbageCollect || [];
	if (cache.font !== font) {
		data = cache.data = {};
		gc = cache.garbageCollect = [];
		cache.font = font;
	}
	ctx.save();
	ctx.font = font;
	let longest = 0;
	const ilen = arrayOfThings.length;
	let i, j, jlen, thing, nestedThing;
	for (i = 0; i < ilen; i++) {
		thing = arrayOfThings[i];
		if (thing !== void 0 && thing !== null && !isArray(thing)) longest = _measureText(ctx, data, gc, longest, thing);
		else if (isArray(thing)) for (j = 0, jlen = thing.length; j < jlen; j++) {
			nestedThing = thing[j];
			if (nestedThing !== void 0 && nestedThing !== null && !isArray(nestedThing)) longest = _measureText(ctx, data, gc, longest, nestedThing);
		}
	}
	ctx.restore();
	const gcLen = gc.length / 2;
	if (gcLen > arrayOfThings.length) {
		for (i = 0; i < gcLen; i++) delete data[gc[i]];
		gc.splice(0, gcLen);
	}
	return longest;
}
function _alignPixel(chart, pixel, width) {
	const devicePixelRatio = chart.currentDevicePixelRatio;
	const halfWidth = width !== 0 ? Math.max(width / 2, .5) : 0;
	return Math.round((pixel - halfWidth) * devicePixelRatio) / devicePixelRatio + halfWidth;
}
function clearCanvas(canvas, ctx) {
	ctx = ctx || canvas.getContext("2d");
	ctx.save();
	ctx.resetTransform();
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	ctx.restore();
}
function drawPoint(ctx, options, x, y) {
	drawPointLegend(ctx, options, x, y, null);
}
function drawPointLegend(ctx, options, x, y, w) {
	let type, xOffset, yOffset, size, cornerRadius, width, xOffsetW, yOffsetW;
	const style = options.pointStyle;
	const rotation = options.rotation;
	const radius = options.radius;
	let rad = (rotation || 0) * RAD_PER_DEG;
	if (style && typeof style === "object") {
		type = style.toString();
		if (type === "[object HTMLImageElement]" || type === "[object HTMLCanvasElement]") {
			ctx.save();
			ctx.translate(x, y);
			ctx.rotate(rad);
			ctx.drawImage(style, -style.width / 2, -style.height / 2, style.width, style.height);
			ctx.restore();
			return;
		}
	}
	if (isNaN(radius) || radius <= 0) return;
	ctx.beginPath();
	switch (style) {
		default:
			if (w) ctx.ellipse(x, y, w / 2, radius, 0, 0, TAU);
			else ctx.arc(x, y, radius, 0, TAU);
			ctx.closePath();
			break;
		case "triangle":
			width = w ? w / 2 : radius;
			ctx.moveTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
			rad += TWO_THIRDS_PI;
			ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
			rad += TWO_THIRDS_PI;
			ctx.lineTo(x + Math.sin(rad) * width, y - Math.cos(rad) * radius);
			ctx.closePath();
			break;
		case "rectRounded":
			cornerRadius = radius * .516;
			size = radius - cornerRadius;
			xOffset = Math.cos(rad + QUARTER_PI) * size;
			xOffsetW = Math.cos(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
			yOffset = Math.sin(rad + QUARTER_PI) * size;
			yOffsetW = Math.sin(rad + QUARTER_PI) * (w ? w / 2 - cornerRadius : size);
			ctx.arc(x - xOffsetW, y - yOffset, cornerRadius, rad - PI, rad - HALF_PI);
			ctx.arc(x + yOffsetW, y - xOffset, cornerRadius, rad - HALF_PI, rad);
			ctx.arc(x + xOffsetW, y + yOffset, cornerRadius, rad, rad + HALF_PI);
			ctx.arc(x - yOffsetW, y + xOffset, cornerRadius, rad + HALF_PI, rad + PI);
			ctx.closePath();
			break;
		case "rect":
			if (!rotation) {
				size = Math.SQRT1_2 * radius;
				width = w ? w / 2 : size;
				ctx.rect(x - width, y - size, 2 * width, 2 * size);
				break;
			}
			rad += QUARTER_PI;
		case "rectRot":
			xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
			xOffset = Math.cos(rad) * radius;
			yOffset = Math.sin(rad) * radius;
			yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
			ctx.moveTo(x - xOffsetW, y - yOffset);
			ctx.lineTo(x + yOffsetW, y - xOffset);
			ctx.lineTo(x + xOffsetW, y + yOffset);
			ctx.lineTo(x - yOffsetW, y + xOffset);
			ctx.closePath();
			break;
		case "crossRot": rad += QUARTER_PI;
		case "cross":
			xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
			xOffset = Math.cos(rad) * radius;
			yOffset = Math.sin(rad) * radius;
			yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
			ctx.moveTo(x - xOffsetW, y - yOffset);
			ctx.lineTo(x + xOffsetW, y + yOffset);
			ctx.moveTo(x + yOffsetW, y - xOffset);
			ctx.lineTo(x - yOffsetW, y + xOffset);
			break;
		case "star":
			xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
			xOffset = Math.cos(rad) * radius;
			yOffset = Math.sin(rad) * radius;
			yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
			ctx.moveTo(x - xOffsetW, y - yOffset);
			ctx.lineTo(x + xOffsetW, y + yOffset);
			ctx.moveTo(x + yOffsetW, y - xOffset);
			ctx.lineTo(x - yOffsetW, y + xOffset);
			rad += QUARTER_PI;
			xOffsetW = Math.cos(rad) * (w ? w / 2 : radius);
			xOffset = Math.cos(rad) * radius;
			yOffset = Math.sin(rad) * radius;
			yOffsetW = Math.sin(rad) * (w ? w / 2 : radius);
			ctx.moveTo(x - xOffsetW, y - yOffset);
			ctx.lineTo(x + xOffsetW, y + yOffset);
			ctx.moveTo(x + yOffsetW, y - xOffset);
			ctx.lineTo(x - yOffsetW, y + xOffset);
			break;
		case "line":
			xOffset = w ? w / 2 : Math.cos(rad) * radius;
			yOffset = Math.sin(rad) * radius;
			ctx.moveTo(x - xOffset, y - yOffset);
			ctx.lineTo(x + xOffset, y + yOffset);
			break;
		case "dash":
			ctx.moveTo(x, y);
			ctx.lineTo(x + Math.cos(rad) * (w ? w / 2 : radius), y + Math.sin(rad) * radius);
			break;
		case false:
			ctx.closePath();
			break;
	}
	ctx.fill();
	if (options.borderWidth > 0) ctx.stroke();
}
function _isPointInArea(point, area, margin) {
	margin = margin || .5;
	return !area || point && point.x > area.left - margin && point.x < area.right + margin && point.y > area.top - margin && point.y < area.bottom + margin;
}
function clipArea(ctx, area) {
	ctx.save();
	ctx.beginPath();
	ctx.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
	ctx.clip();
}
function unclipArea(ctx) {
	ctx.restore();
}
function _steppedLineTo(ctx, previous, target, flip, mode) {
	if (!previous) return ctx.lineTo(target.x, target.y);
	if (mode === "middle") {
		const midpoint = (previous.x + target.x) / 2;
		ctx.lineTo(midpoint, previous.y);
		ctx.lineTo(midpoint, target.y);
	} else if (mode === "after" !== !!flip) ctx.lineTo(previous.x, target.y);
	else ctx.lineTo(target.x, previous.y);
	ctx.lineTo(target.x, target.y);
}
function _bezierCurveTo(ctx, previous, target, flip) {
	if (!previous) return ctx.lineTo(target.x, target.y);
	ctx.bezierCurveTo(flip ? previous.cp1x : previous.cp2x, flip ? previous.cp1y : previous.cp2y, flip ? target.cp2x : target.cp1x, flip ? target.cp2y : target.cp1y, target.x, target.y);
}
function setRenderOpts(ctx, opts) {
	if (opts.translation) ctx.translate(opts.translation[0], opts.translation[1]);
	if (!isNullOrUndef(opts.rotation)) ctx.rotate(opts.rotation);
	if (opts.color) ctx.fillStyle = opts.color;
	if (opts.textAlign) ctx.textAlign = opts.textAlign;
	if (opts.textBaseline) ctx.textBaseline = opts.textBaseline;
}
function decorateText(ctx, x, y, line, opts) {
	if (opts.strikethrough || opts.underline) {
		const metrics = ctx.measureText(line);
		const left = x - metrics.actualBoundingBoxLeft;
		const right = x + metrics.actualBoundingBoxRight;
		const top = y - metrics.actualBoundingBoxAscent;
		const bottom = y + metrics.actualBoundingBoxDescent;
		const yDecoration = opts.strikethrough ? (top + bottom) / 2 : bottom;
		ctx.strokeStyle = ctx.fillStyle;
		ctx.beginPath();
		ctx.lineWidth = opts.decorationWidth || 2;
		ctx.moveTo(left, yDecoration);
		ctx.lineTo(right, yDecoration);
		ctx.stroke();
	}
}
function drawBackdrop(ctx, opts) {
	const oldColor = ctx.fillStyle;
	ctx.fillStyle = opts.color;
	ctx.fillRect(opts.left, opts.top, opts.width, opts.height);
	ctx.fillStyle = oldColor;
}
function renderText(ctx, text, x, y, font, opts = {}) {
	const lines = isArray(text) ? text : [text];
	const stroke = opts.strokeWidth > 0 && opts.strokeColor !== "";
	let i, line;
	ctx.save();
	ctx.font = font.string;
	setRenderOpts(ctx, opts);
	for (i = 0; i < lines.length; ++i) {
		line = lines[i];
		if (opts.backdrop) drawBackdrop(ctx, opts.backdrop);
		if (stroke) {
			if (opts.strokeColor) ctx.strokeStyle = opts.strokeColor;
			if (!isNullOrUndef(opts.strokeWidth)) ctx.lineWidth = opts.strokeWidth;
			ctx.strokeText(line, x, y, opts.maxWidth);
		}
		ctx.fillText(line, x, y, opts.maxWidth);
		decorateText(ctx, x, y, line, opts);
		y += Number(font.lineHeight);
	}
	ctx.restore();
}
function addRoundedRectPath(ctx, rect) {
	const { x, y, w, h, radius } = rect;
	ctx.arc(x + radius.topLeft, y + radius.topLeft, radius.topLeft, 1.5 * PI, PI, true);
	ctx.lineTo(x, y + h - radius.bottomLeft);
	ctx.arc(x + radius.bottomLeft, y + h - radius.bottomLeft, radius.bottomLeft, PI, HALF_PI, true);
	ctx.lineTo(x + w - radius.bottomRight, y + h);
	ctx.arc(x + w - radius.bottomRight, y + h - radius.bottomRight, radius.bottomRight, HALF_PI, 0, true);
	ctx.lineTo(x + w, y + radius.topRight);
	ctx.arc(x + w - radius.topRight, y + radius.topRight, radius.topRight, 0, -HALF_PI, true);
	ctx.lineTo(x + radius.topLeft, y);
}
const LINE_HEIGHT = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/;
const FONT_STYLE = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function toLineHeight(value, size) {
	const matches = ("" + value).match(LINE_HEIGHT);
	if (!matches || matches[1] === "normal") return size * 1.2;
	value = +matches[2];
	switch (matches[3]) {
		case "px": return value;
		case "%":
			value /= 100;
			break;
	}
	return size * value;
}
const numberOrZero = (v) => +v || 0;
function _readValueToProps(value, props) {
	const ret = {};
	const objProps = isObject(props);
	const keys = objProps ? Object.keys(props) : props;
	const read = isObject(value) ? objProps ? (prop) => valueOrDefault(value[prop], value[props[prop]]) : (prop) => value[prop] : () => value;
	for (const prop of keys) ret[prop] = numberOrZero(read(prop));
	return ret;
}
function toTRBL(value) {
	return _readValueToProps(value, {
		top: "y",
		right: "x",
		bottom: "y",
		left: "x"
	});
}
function toTRBLCorners(value) {
	return _readValueToProps(value, [
		"topLeft",
		"topRight",
		"bottomLeft",
		"bottomRight"
	]);
}
function toPadding(value) {
	const obj = toTRBL(value);
	obj.width = obj.left + obj.right;
	obj.height = obj.top + obj.bottom;
	return obj;
}
function toFont(options, fallback) {
	options = options || {};
	fallback = fallback || defaults.font;
	let size = valueOrDefault(options.size, fallback.size);
	if (typeof size === "string") size = parseInt(size, 10);
	let style = valueOrDefault(options.style, fallback.style);
	if (style && !("" + style).match(FONT_STYLE)) {
		console.warn("Invalid font style specified: \"" + style + "\"");
		style = void 0;
	}
	const font = {
		family: valueOrDefault(options.family, fallback.family),
		lineHeight: toLineHeight(valueOrDefault(options.lineHeight, fallback.lineHeight), size),
		size,
		style,
		weight: valueOrDefault(options.weight, fallback.weight),
		string: ""
	};
	font.string = toFontString(font);
	return font;
}
function resolve(inputs, context, index, info) {
	let cacheable = true;
	let i, ilen, value;
	for (i = 0, ilen = inputs.length; i < ilen; ++i) {
		value = inputs[i];
		if (value === void 0) continue;
		if (context !== void 0 && typeof value === "function") {
			value = value(context);
			cacheable = false;
		}
		if (index !== void 0 && isArray(value)) {
			value = value[index % value.length];
			cacheable = false;
		}
		if (value !== void 0) {
			if (info && !cacheable) info.cacheable = false;
			return value;
		}
	}
}
function _addGrace(minmax, grace, beginAtZero) {
	const { min, max } = minmax;
	const change = toDimension(grace, (max - min) / 2);
	const keepZero = (value, add) => beginAtZero && value === 0 ? 0 : value + add;
	return {
		min: keepZero(min, -Math.abs(change)),
		max: keepZero(max, change)
	};
}
function createContext(parentContext, context) {
	return Object.assign(Object.create(parentContext), context);
}
function _createResolver(scopes, prefixes = [""], rootScopes, fallback, getTarget = () => scopes[0]) {
	const finalRootScopes = rootScopes || scopes;
	if (typeof fallback === "undefined") fallback = _resolve("_fallback", scopes);
	return new Proxy({
		[Symbol.toStringTag]: "Object",
		_cacheable: true,
		_scopes: scopes,
		_rootScopes: finalRootScopes,
		_fallback: fallback,
		_getTarget: getTarget,
		override: (scope) => _createResolver([scope, ...scopes], prefixes, finalRootScopes, fallback)
	}, {
		deleteProperty(target, prop) {
			delete target[prop];
			delete target._keys;
			delete scopes[0][prop];
			return true;
		},
		get(target, prop) {
			return _cached(target, prop, () => _resolveWithPrefixes(prop, prefixes, scopes, target));
		},
		getOwnPropertyDescriptor(target, prop) {
			return Reflect.getOwnPropertyDescriptor(target._scopes[0], prop);
		},
		getPrototypeOf() {
			return Reflect.getPrototypeOf(scopes[0]);
		},
		has(target, prop) {
			return getKeysFromAllScopes(target).includes(prop);
		},
		ownKeys(target) {
			return getKeysFromAllScopes(target);
		},
		set(target, prop, value) {
			const storage = target._storage || (target._storage = getTarget());
			target[prop] = storage[prop] = value;
			delete target._keys;
			return true;
		}
	});
}
function _attachContext(proxy, context, subProxy, descriptorDefaults) {
	const cache = {
		_cacheable: false,
		_proxy: proxy,
		_context: context,
		_subProxy: subProxy,
		_stack: /* @__PURE__ */ new Set(),
		_descriptors: _descriptors(proxy, descriptorDefaults),
		setContext: (ctx) => _attachContext(proxy, ctx, subProxy, descriptorDefaults),
		override: (scope) => _attachContext(proxy.override(scope), context, subProxy, descriptorDefaults)
	};
	return new Proxy(cache, {
		deleteProperty(target, prop) {
			delete target[prop];
			delete proxy[prop];
			return true;
		},
		get(target, prop, receiver) {
			return _cached(target, prop, () => _resolveWithContext(target, prop, receiver));
		},
		getOwnPropertyDescriptor(target, prop) {
			return target._descriptors.allKeys ? Reflect.has(proxy, prop) ? {
				enumerable: true,
				configurable: true
			} : void 0 : Reflect.getOwnPropertyDescriptor(proxy, prop);
		},
		getPrototypeOf() {
			return Reflect.getPrototypeOf(proxy);
		},
		has(target, prop) {
			return Reflect.has(proxy, prop);
		},
		ownKeys() {
			return Reflect.ownKeys(proxy);
		},
		set(target, prop, value) {
			proxy[prop] = value;
			delete target[prop];
			return true;
		}
	});
}
function _descriptors(proxy, defaults = {
	scriptable: true,
	indexable: true
}) {
	const { _scriptable = defaults.scriptable, _indexable = defaults.indexable, _allKeys = defaults.allKeys } = proxy;
	return {
		allKeys: _allKeys,
		scriptable: _scriptable,
		indexable: _indexable,
		isScriptable: isFunction(_scriptable) ? _scriptable : () => _scriptable,
		isIndexable: isFunction(_indexable) ? _indexable : () => _indexable
	};
}
const readKey = (prefix, name) => prefix ? prefix + _capitalize(name) : name;
const needsSubResolver = (prop, value) => isObject(value) && prop !== "adapters" && (Object.getPrototypeOf(value) === null || value.constructor === Object);
function _cached(target, prop, resolve) {
	if (Object.prototype.hasOwnProperty.call(target, prop)) return target[prop];
	const value = resolve();
	target[prop] = value;
	return value;
}
function _resolveWithContext(target, prop, receiver) {
	const { _proxy, _context, _subProxy, _descriptors: descriptors } = target;
	let value = _proxy[prop];
	if (isFunction(value) && descriptors.isScriptable(prop)) value = _resolveScriptable(prop, value, target, receiver);
	if (isArray(value) && value.length) value = _resolveArray(prop, value, target, descriptors.isIndexable);
	if (needsSubResolver(prop, value)) value = _attachContext(value, _context, _subProxy && _subProxy[prop], descriptors);
	return value;
}
function _resolveScriptable(prop, getValue, target, receiver) {
	const { _proxy, _context, _subProxy, _stack } = target;
	if (_stack.has(prop)) throw new Error("Recursion detected: " + Array.from(_stack).join("->") + "->" + prop);
	_stack.add(prop);
	let value = getValue(_context, _subProxy || receiver);
	_stack.delete(prop);
	if (needsSubResolver(prop, value)) value = createSubResolver(_proxy._scopes, _proxy, prop, value);
	return value;
}
function _resolveArray(prop, value, target, isIndexable) {
	const { _proxy, _context, _subProxy, _descriptors: descriptors } = target;
	if (typeof _context.index !== "undefined" && isIndexable(prop)) return value[_context.index % value.length];
	else if (isObject(value[0])) {
		const arr = value;
		const scopes = _proxy._scopes.filter((s) => s !== arr);
		value = [];
		for (const item of arr) {
			const resolver = createSubResolver(scopes, _proxy, prop, item);
			value.push(_attachContext(resolver, _context, _subProxy && _subProxy[prop], descriptors));
		}
	}
	return value;
}
function resolveFallback(fallback, prop, value) {
	return isFunction(fallback) ? fallback(prop, value) : fallback;
}
const getScope = (key, parent) => key === true ? parent : typeof key === "string" ? resolveObjectKey(parent, key) : void 0;
function addScopes(set, parentScopes, key, parentFallback, value) {
	for (const parent of parentScopes) {
		const scope = getScope(key, parent);
		if (scope) {
			set.add(scope);
			const fallback = resolveFallback(scope._fallback, key, value);
			if (typeof fallback !== "undefined" && fallback !== key && fallback !== parentFallback) return fallback;
		} else if (scope === false && typeof parentFallback !== "undefined" && key !== parentFallback) return null;
	}
	return false;
}
function createSubResolver(parentScopes, resolver, prop, value) {
	const rootScopes = resolver._rootScopes;
	const fallback = resolveFallback(resolver._fallback, prop, value);
	const allScopes = [...parentScopes, ...rootScopes];
	const set = /* @__PURE__ */ new Set();
	set.add(value);
	let key = addScopesFromKey(set, allScopes, prop, fallback || prop, value);
	if (key === null) return false;
	if (typeof fallback !== "undefined" && fallback !== prop) {
		key = addScopesFromKey(set, allScopes, fallback, key, value);
		if (key === null) return false;
	}
	return _createResolver(Array.from(set), [""], rootScopes, fallback, () => subGetTarget(resolver, prop, value));
}
function addScopesFromKey(set, allScopes, key, fallback, item) {
	while (key) key = addScopes(set, allScopes, key, fallback, item);
	return key;
}
function subGetTarget(resolver, prop, value) {
	const parent = resolver._getTarget();
	if (!(prop in parent)) parent[prop] = {};
	const target = parent[prop];
	if (isArray(target) && isObject(value)) return value;
	return target || {};
}
function _resolveWithPrefixes(prop, prefixes, scopes, proxy) {
	let value;
	for (const prefix of prefixes) {
		value = _resolve(readKey(prefix, prop), scopes);
		if (typeof value !== "undefined") return needsSubResolver(prop, value) ? createSubResolver(scopes, proxy, prop, value) : value;
	}
}
function _resolve(key, scopes) {
	for (const scope of scopes) {
		if (!scope) continue;
		const value = scope[key];
		if (typeof value !== "undefined") return value;
	}
}
function getKeysFromAllScopes(target) {
	let keys = target._keys;
	if (!keys) keys = target._keys = resolveKeysFromAllScopes(target._scopes);
	return keys;
}
function resolveKeysFromAllScopes(scopes) {
	const set = /* @__PURE__ */ new Set();
	for (const scope of scopes) for (const key of Object.keys(scope).filter((k) => !k.startsWith("_"))) set.add(key);
	return Array.from(set);
}
function _parseObjectDataRadialScale(meta, data, start, count) {
	const { iScale } = meta;
	const { key = "r" } = this._parsing;
	const parsed = new Array(count);
	let i, ilen, index, item;
	for (i = 0, ilen = count; i < ilen; ++i) {
		index = i + start;
		item = data[index];
		parsed[i] = { r: iScale.parse(resolveObjectKey(item, key), index) };
	}
	return parsed;
}
const EPSILON = Number.EPSILON || 1e-14;
const getPoint = (points, i) => i < points.length && !points[i].skip && points[i];
const getValueAxis = (indexAxis) => indexAxis === "x" ? "y" : "x";
function splineCurve(firstPoint, middlePoint, afterPoint, t) {
	const previous = firstPoint.skip ? middlePoint : firstPoint;
	const current = middlePoint;
	const next = afterPoint.skip ? middlePoint : afterPoint;
	const d01 = distanceBetweenPoints(current, previous);
	const d12 = distanceBetweenPoints(next, current);
	let s01 = d01 / (d01 + d12);
	let s12 = d12 / (d01 + d12);
	s01 = isNaN(s01) ? 0 : s01;
	s12 = isNaN(s12) ? 0 : s12;
	const fa = t * s01;
	const fb = t * s12;
	return {
		previous: {
			x: current.x - fa * (next.x - previous.x),
			y: current.y - fa * (next.y - previous.y)
		},
		next: {
			x: current.x + fb * (next.x - previous.x),
			y: current.y + fb * (next.y - previous.y)
		}
	};
}
function monotoneAdjust(points, deltaK, mK) {
	const pointsLen = points.length;
	let alphaK, betaK, tauK, squaredMagnitude, pointCurrent;
	let pointAfter = getPoint(points, 0);
	for (let i = 0; i < pointsLen - 1; ++i) {
		pointCurrent = pointAfter;
		pointAfter = getPoint(points, i + 1);
		if (!pointCurrent || !pointAfter) continue;
		if (almostEquals(deltaK[i], 0, EPSILON)) {
			mK[i] = mK[i + 1] = 0;
			continue;
		}
		alphaK = mK[i] / deltaK[i];
		betaK = mK[i + 1] / deltaK[i];
		squaredMagnitude = Math.pow(alphaK, 2) + Math.pow(betaK, 2);
		if (squaredMagnitude <= 9) continue;
		tauK = 3 / Math.sqrt(squaredMagnitude);
		mK[i] = alphaK * tauK * deltaK[i];
		mK[i + 1] = betaK * tauK * deltaK[i];
	}
}
function monotoneCompute(points, mK, indexAxis = "x") {
	const valueAxis = getValueAxis(indexAxis);
	const pointsLen = points.length;
	let delta, pointBefore, pointCurrent;
	let pointAfter = getPoint(points, 0);
	for (let i = 0; i < pointsLen; ++i) {
		pointBefore = pointCurrent;
		pointCurrent = pointAfter;
		pointAfter = getPoint(points, i + 1);
		if (!pointCurrent) continue;
		const iPixel = pointCurrent[indexAxis];
		const vPixel = pointCurrent[valueAxis];
		if (pointBefore) {
			delta = (iPixel - pointBefore[indexAxis]) / 3;
			pointCurrent[`cp1${indexAxis}`] = iPixel - delta;
			pointCurrent[`cp1${valueAxis}`] = vPixel - delta * mK[i];
		}
		if (pointAfter) {
			delta = (pointAfter[indexAxis] - iPixel) / 3;
			pointCurrent[`cp2${indexAxis}`] = iPixel + delta;
			pointCurrent[`cp2${valueAxis}`] = vPixel + delta * mK[i];
		}
	}
}
function splineCurveMonotone(points, indexAxis = "x") {
	const valueAxis = getValueAxis(indexAxis);
	const pointsLen = points.length;
	const deltaK = Array(pointsLen).fill(0);
	const mK = Array(pointsLen);
	let i, pointBefore, pointCurrent;
	let pointAfter = getPoint(points, 0);
	for (i = 0; i < pointsLen; ++i) {
		pointBefore = pointCurrent;
		pointCurrent = pointAfter;
		pointAfter = getPoint(points, i + 1);
		if (!pointCurrent) continue;
		if (pointAfter) {
			const slopeDelta = pointAfter[indexAxis] - pointCurrent[indexAxis];
			deltaK[i] = slopeDelta !== 0 ? (pointAfter[valueAxis] - pointCurrent[valueAxis]) / slopeDelta : 0;
		}
		mK[i] = !pointBefore ? deltaK[i] : !pointAfter ? deltaK[i - 1] : sign(deltaK[i - 1]) !== sign(deltaK[i]) ? 0 : (deltaK[i - 1] + deltaK[i]) / 2;
	}
	monotoneAdjust(points, deltaK, mK);
	monotoneCompute(points, mK, indexAxis);
}
function capControlPoint(pt, min, max) {
	return Math.max(Math.min(pt, max), min);
}
function capBezierPoints(points, area) {
	let i, ilen, point, inArea, inAreaPrev;
	let inAreaNext = _isPointInArea(points[0], area);
	for (i = 0, ilen = points.length; i < ilen; ++i) {
		inAreaPrev = inArea;
		inArea = inAreaNext;
		inAreaNext = i < ilen - 1 && _isPointInArea(points[i + 1], area);
		if (!inArea) continue;
		point = points[i];
		if (inAreaPrev) {
			point.cp1x = capControlPoint(point.cp1x, area.left, area.right);
			point.cp1y = capControlPoint(point.cp1y, area.top, area.bottom);
		}
		if (inAreaNext) {
			point.cp2x = capControlPoint(point.cp2x, area.left, area.right);
			point.cp2y = capControlPoint(point.cp2y, area.top, area.bottom);
		}
	}
}
function _updateBezierControlPoints(points, options, area, loop, indexAxis) {
	let i, ilen, point, controlPoints;
	if (options.spanGaps) points = points.filter((pt) => !pt.skip);
	if (options.cubicInterpolationMode === "monotone") splineCurveMonotone(points, indexAxis);
	else {
		let prev = loop ? points[points.length - 1] : points[0];
		for (i = 0, ilen = points.length; i < ilen; ++i) {
			point = points[i];
			controlPoints = splineCurve(prev, point, points[Math.min(i + 1, ilen - (loop ? 0 : 1)) % ilen], options.tension);
			point.cp1x = controlPoints.previous.x;
			point.cp1y = controlPoints.previous.y;
			point.cp2x = controlPoints.next.x;
			point.cp2y = controlPoints.next.y;
			prev = point;
		}
	}
	if (options.capBezierPoints) capBezierPoints(points, area);
}
function _isDomSupported() {
	return typeof window !== "undefined" && typeof document !== "undefined";
}
function _getParentNode(domNode) {
	let parent = domNode.parentNode;
	if (parent && parent.toString() === "[object ShadowRoot]") parent = parent.host;
	return parent;
}
function parseMaxStyle(styleValue, node, parentProperty) {
	let valueInPixels;
	if (typeof styleValue === "string") {
		valueInPixels = parseInt(styleValue, 10);
		if (styleValue.indexOf("%") !== -1) valueInPixels = valueInPixels / 100 * node.parentNode[parentProperty];
	} else valueInPixels = styleValue;
	return valueInPixels;
}
const getComputedStyle = (element) => element.ownerDocument.defaultView.getComputedStyle(element, null);
function getStyle(el, property) {
	return getComputedStyle(el).getPropertyValue(property);
}
const positions = [
	"top",
	"right",
	"bottom",
	"left"
];
function getPositionedStyle(styles, style, suffix) {
	const result = {};
	suffix = suffix ? "-" + suffix : "";
	for (let i = 0; i < 4; i++) {
		const pos = positions[i];
		result[pos] = parseFloat(styles[style + "-" + pos + suffix]) || 0;
	}
	result.width = result.left + result.right;
	result.height = result.top + result.bottom;
	return result;
}
const useOffsetPos = (x, y, target) => (x > 0 || y > 0) && (!target || !target.shadowRoot);
function getCanvasPosition(e, canvas) {
	const touches = e.touches;
	const source = touches && touches.length ? touches[0] : e;
	const { offsetX, offsetY } = source;
	let box = false;
	let x, y;
	if (useOffsetPos(offsetX, offsetY, e.target)) {
		x = offsetX;
		y = offsetY;
	} else {
		const rect = canvas.getBoundingClientRect();
		x = source.clientX - rect.left;
		y = source.clientY - rect.top;
		box = true;
	}
	return {
		x,
		y,
		box
	};
}
function getRelativePosition(event, chart) {
	if ("native" in event) return event;
	const { canvas, currentDevicePixelRatio } = chart;
	const style = getComputedStyle(canvas);
	const borderBox = style.boxSizing === "border-box";
	const paddings = getPositionedStyle(style, "padding");
	const borders = getPositionedStyle(style, "border", "width");
	const { x, y, box } = getCanvasPosition(event, canvas);
	const xOffset = paddings.left + (box && borders.left);
	const yOffset = paddings.top + (box && borders.top);
	let { width, height } = chart;
	if (borderBox) {
		width -= paddings.width + borders.width;
		height -= paddings.height + borders.height;
	}
	return {
		x: Math.round((x - xOffset) / width * canvas.width / currentDevicePixelRatio),
		y: Math.round((y - yOffset) / height * canvas.height / currentDevicePixelRatio)
	};
}
function getContainerSize(canvas, width, height) {
	let maxWidth, maxHeight;
	if (width === void 0 || height === void 0) {
		const container = _getParentNode(canvas);
		if (!container) {
			width = canvas.clientWidth;
			height = canvas.clientHeight;
		} else {
			const rect = container.getBoundingClientRect();
			const containerStyle = getComputedStyle(container);
			const containerBorder = getPositionedStyle(containerStyle, "border", "width");
			const containerPadding = getPositionedStyle(containerStyle, "padding");
			width = rect.width - containerPadding.width - containerBorder.width;
			height = rect.height - containerPadding.height - containerBorder.height;
			maxWidth = parseMaxStyle(containerStyle.maxWidth, container, "clientWidth");
			maxHeight = parseMaxStyle(containerStyle.maxHeight, container, "clientHeight");
		}
	}
	return {
		width,
		height,
		maxWidth: maxWidth || INFINITY,
		maxHeight: maxHeight || INFINITY
	};
}
const round1 = (v) => Math.round(v * 10) / 10;
function getMaximumSize(canvas, bbWidth, bbHeight, aspectRatio) {
	const style = getComputedStyle(canvas);
	const margins = getPositionedStyle(style, "margin");
	const maxWidth = parseMaxStyle(style.maxWidth, canvas, "clientWidth") || INFINITY;
	const maxHeight = parseMaxStyle(style.maxHeight, canvas, "clientHeight") || INFINITY;
	const containerSize = getContainerSize(canvas, bbWidth, bbHeight);
	let { width, height } = containerSize;
	if (style.boxSizing === "content-box") {
		const borders = getPositionedStyle(style, "border", "width");
		const paddings = getPositionedStyle(style, "padding");
		width -= paddings.width + borders.width;
		height -= paddings.height + borders.height;
	}
	width = Math.max(0, width - margins.width);
	height = Math.max(0, aspectRatio ? width / aspectRatio : height - margins.height);
	width = round1(Math.min(width, maxWidth, containerSize.maxWidth));
	height = round1(Math.min(height, maxHeight, containerSize.maxHeight));
	if (width && !height) height = round1(width / 2);
	if ((bbWidth !== void 0 || bbHeight !== void 0) && aspectRatio && containerSize.height && height > containerSize.height) {
		height = containerSize.height;
		width = round1(Math.floor(height * aspectRatio));
	}
	return {
		width,
		height
	};
}
function retinaScale(chart, forceRatio, forceStyle) {
	const pixelRatio = forceRatio || 1;
	const deviceHeight = Math.floor(chart.height * pixelRatio);
	const deviceWidth = Math.floor(chart.width * pixelRatio);
	chart.height = Math.floor(chart.height);
	chart.width = Math.floor(chart.width);
	const canvas = chart.canvas;
	if (canvas.style && (forceStyle || !canvas.style.height && !canvas.style.width)) {
		canvas.style.height = `${chart.height}px`;
		canvas.style.width = `${chart.width}px`;
	}
	if (chart.currentDevicePixelRatio !== pixelRatio || canvas.height !== deviceHeight || canvas.width !== deviceWidth) {
		chart.currentDevicePixelRatio = pixelRatio;
		canvas.height = deviceHeight;
		canvas.width = deviceWidth;
		chart.ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
		return true;
	}
	return false;
}
const supportsEventListenerOptions = function() {
	let passiveSupported = false;
	try {
		const options = { get passive() {
			passiveSupported = true;
			return false;
		} };
		window.addEventListener("test", null, options);
		window.removeEventListener("test", null, options);
	} catch (e) {}
	return passiveSupported;
}();
function readUsedSize(element, property) {
	const value = getStyle(element, property);
	const matches = value && value.match(/^(\d+)(\.\d+)?px$/);
	return matches ? +matches[1] : void 0;
}
function _pointInLine(p1, p2, t, mode) {
	return {
		x: p1.x + t * (p2.x - p1.x),
		y: p1.y + t * (p2.y - p1.y)
	};
}
function _steppedInterpolation(p1, p2, t, mode) {
	return {
		x: p1.x + t * (p2.x - p1.x),
		y: mode === "middle" ? t < .5 ? p1.y : p2.y : mode === "after" ? t < 1 ? p1.y : p2.y : t > 0 ? p2.y : p1.y
	};
}
function _bezierInterpolation(p1, p2, t, mode) {
	const cp1 = {
		x: p1.cp2x,
		y: p1.cp2y
	};
	const cp2 = {
		x: p2.cp1x,
		y: p2.cp1y
	};
	const a = _pointInLine(p1, cp1, t);
	const b = _pointInLine(cp1, cp2, t);
	const c = _pointInLine(cp2, p2, t);
	return _pointInLine(_pointInLine(a, b, t), _pointInLine(b, c, t), t);
}
const getRightToLeftAdapter = function(rectX, width) {
	return {
		x(x) {
			return rectX + rectX + width - x;
		},
		setWidth(w) {
			width = w;
		},
		textAlign(align) {
			if (align === "center") return align;
			return align === "right" ? "left" : "right";
		},
		xPlus(x, value) {
			return x - value;
		},
		leftForLtr(x, itemWidth) {
			return x - itemWidth;
		}
	};
};
const getLeftToRightAdapter = function() {
	return {
		x(x) {
			return x;
		},
		setWidth(w) {},
		textAlign(align) {
			return align;
		},
		xPlus(x, value) {
			return x + value;
		},
		leftForLtr(x, _itemWidth) {
			return x;
		}
	};
};
function getRtlAdapter(rtl, rectX, width) {
	return rtl ? getRightToLeftAdapter(rectX, width) : getLeftToRightAdapter();
}
function overrideTextDirection(ctx, direction) {
	let style, original;
	if (direction === "ltr" || direction === "rtl") {
		style = ctx.canvas.style;
		original = [style.getPropertyValue("direction"), style.getPropertyPriority("direction")];
		style.setProperty("direction", direction, "important");
		ctx.prevTextDirection = original;
	}
}
function restoreTextDirection(ctx, original) {
	if (original !== void 0) {
		delete ctx.prevTextDirection;
		ctx.canvas.style.setProperty("direction", original[0], original[1]);
	}
}
function propertyFn(property) {
	if (property === "angle") return {
		between: _angleBetween,
		compare: _angleDiff,
		normalize: _normalizeAngle
	};
	return {
		between: _isBetween,
		compare: (a, b) => a - b,
		normalize: (x) => x
	};
}
function normalizeSegment({ start, end, count, loop, style }) {
	return {
		start: start % count,
		end: end % count,
		loop: loop && (end - start + 1) % count === 0,
		style
	};
}
function getSegment(segment, points, bounds) {
	const { property, start: startBound, end: endBound } = bounds;
	const { between, normalize } = propertyFn(property);
	const count = points.length;
	let { start, end, loop } = segment;
	let i, ilen;
	if (loop) {
		start += count;
		end += count;
		for (i = 0, ilen = count; i < ilen; ++i) {
			if (!between(normalize(points[start % count][property]), startBound, endBound)) break;
			start--;
			end--;
		}
		start %= count;
		end %= count;
	}
	if (end < start) end += count;
	return {
		start,
		end,
		loop,
		style: segment.style
	};
}
function _boundSegment(segment, points, bounds) {
	if (!bounds) return [segment];
	const { property, start: startBound, end: endBound } = bounds;
	const count = points.length;
	const { compare, between, normalize } = propertyFn(property);
	const { start, end, loop, style } = getSegment(segment, points, bounds);
	const result = [];
	let inside = false;
	let subStart = null;
	let value, point, prevValue;
	const startIsBefore = () => between(startBound, prevValue, value) && compare(startBound, prevValue) !== 0;
	const endIsBefore = () => compare(endBound, value) === 0 || between(endBound, prevValue, value);
	const shouldStart = () => inside || startIsBefore();
	const shouldStop = () => !inside || endIsBefore();
	for (let i = start, prev = start; i <= end; ++i) {
		point = points[i % count];
		if (point.skip) continue;
		value = normalize(point[property]);
		if (value === prevValue) continue;
		inside = between(value, startBound, endBound);
		if (subStart === null && shouldStart()) subStart = compare(value, startBound) === 0 ? i : prev;
		if (subStart !== null && shouldStop()) {
			result.push(normalizeSegment({
				start: subStart,
				end: i,
				loop,
				count,
				style
			}));
			subStart = null;
		}
		prev = i;
		prevValue = value;
	}
	if (subStart !== null) result.push(normalizeSegment({
		start: subStart,
		end,
		loop,
		count,
		style
	}));
	return result;
}
function _boundSegments(line, bounds) {
	const result = [];
	const segments = line.segments;
	for (let i = 0; i < segments.length; i++) {
		const sub = _boundSegment(segments[i], line.points, bounds);
		if (sub.length) result.push(...sub);
	}
	return result;
}
function findStartAndEnd(points, count, loop, spanGaps) {
	let start = 0;
	let end = count - 1;
	if (loop && !spanGaps) while (start < count && !points[start].skip) start++;
	while (start < count && points[start].skip) start++;
	start %= count;
	if (loop) end += start;
	while (end > start && points[end % count].skip) end--;
	end %= count;
	return {
		start,
		end
	};
}
function solidSegments(points, start, max, loop) {
	const count = points.length;
	const result = [];
	let last = start;
	let prev = points[start];
	let end;
	for (end = start + 1; end <= max; ++end) {
		const cur = points[end % count];
		if (cur.skip || cur.stop) {
			if (!prev.skip) {
				loop = false;
				result.push({
					start: start % count,
					end: (end - 1) % count,
					loop
				});
				start = last = cur.stop ? end : null;
			}
		} else {
			last = end;
			if (prev.skip) start = end;
		}
		prev = cur;
	}
	if (last !== null) result.push({
		start: start % count,
		end: last % count,
		loop
	});
	return result;
}
function _computeSegments(line, segmentOptions) {
	const points = line.points;
	const spanGaps = line.options.spanGaps;
	const count = points.length;
	if (!count) return [];
	const loop = !!line._loop;
	const { start, end } = findStartAndEnd(points, count, loop, spanGaps);
	if (spanGaps === true) return splitByStyles(line, [{
		start,
		end,
		loop
	}], points, segmentOptions);
	return splitByStyles(line, solidSegments(points, start, end < start ? end + count : end, !!line._fullLoop && start === 0 && end === count - 1), points, segmentOptions);
}
function splitByStyles(line, segments, points, segmentOptions) {
	if (!segmentOptions || !segmentOptions.setContext || !points) return segments;
	return doSplitByStyles(line, segments, points, segmentOptions);
}
function doSplitByStyles(line, segments, points, segmentOptions) {
	const chartContext = line._chart.getContext();
	const baseStyle = readStyle(line.options);
	const { _datasetIndex: datasetIndex, options: { spanGaps } } = line;
	const count = points.length;
	const result = [];
	let prevStyle = baseStyle;
	let start = segments[0].start;
	let i = start;
	function addStyle(s, e, l, st) {
		const dir = spanGaps ? -1 : 1;
		if (s === e) return;
		s += count;
		while (points[s % count].skip) s -= dir;
		while (points[e % count].skip) e += dir;
		if (s % count !== e % count) {
			result.push({
				start: s % count,
				end: e % count,
				loop: l,
				style: st
			});
			prevStyle = st;
			start = e % count;
		}
	}
	for (const segment of segments) {
		start = spanGaps ? start : segment.start;
		let prev = points[start % count];
		let style;
		for (i = start + 1; i <= segment.end; i++) {
			const pt = points[i % count];
			style = readStyle(segmentOptions.setContext(createContext(chartContext, {
				type: "segment",
				p0: prev,
				p1: pt,
				p0DataIndex: (i - 1) % count,
				p1DataIndex: i % count,
				datasetIndex
			})));
			if (styleChanged(style, prevStyle)) addStyle(start, i - 1, segment.loop, prevStyle);
			prev = pt;
			prevStyle = style;
		}
		if (start < i - 1) addStyle(start, i - 1, segment.loop, prevStyle);
	}
	return result;
}
function readStyle(options) {
	return {
		backgroundColor: options.backgroundColor,
		borderCapStyle: options.borderCapStyle,
		borderDash: options.borderDash,
		borderDashOffset: options.borderDashOffset,
		borderJoinStyle: options.borderJoinStyle,
		borderWidth: options.borderWidth,
		borderColor: options.borderColor
	};
}
function styleChanged(style, prevStyle) {
	if (!prevStyle) return false;
	const cache = [];
	const replacer = function(key, value) {
		if (!isPatternOrGradient(value)) return value;
		if (!cache.includes(value)) cache.push(value);
		return cache.indexOf(value);
	};
	return JSON.stringify(style, replacer) !== JSON.stringify(prevStyle, replacer);
}
//#endregion
//#region node_modules/chart.js/dist/chart.js
/*!
* Chart.js v4.4.0
* https://www.chartjs.org
* (c) 2023 Chart.js Contributors
* Released under the MIT License
*/
var Animator = class {
	constructor() {
		this._request = null;
		this._charts = /* @__PURE__ */ new Map();
		this._running = false;
		this._lastDate = void 0;
	}
	_notify(chart, anims, date, type) {
		const callbacks = anims.listeners[type];
		const numSteps = anims.duration;
		callbacks.forEach((fn) => fn({
			chart,
			initial: anims.initial,
			numSteps,
			currentStep: Math.min(date - anims.start, numSteps)
		}));
	}
	_refresh() {
		if (this._request) return;
		this._running = true;
		this._request = requestAnimFrame.call(window, () => {
			this._update();
			this._request = null;
			if (this._running) this._refresh();
		});
	}
	_update(date = Date.now()) {
		let remaining = 0;
		this._charts.forEach((anims, chart) => {
			if (!anims.running || !anims.items.length) return;
			const items = anims.items;
			let i = items.length - 1;
			let draw = false;
			let item;
			for (; i >= 0; --i) {
				item = items[i];
				if (item._active) {
					if (item._total > anims.duration) anims.duration = item._total;
					item.tick(date);
					draw = true;
				} else {
					items[i] = items[items.length - 1];
					items.pop();
				}
			}
			if (draw) {
				chart.draw();
				this._notify(chart, anims, date, "progress");
			}
			if (!items.length) {
				anims.running = false;
				this._notify(chart, anims, date, "complete");
				anims.initial = false;
			}
			remaining += items.length;
		});
		this._lastDate = date;
		if (remaining === 0) this._running = false;
	}
	_getAnims(chart) {
		const charts = this._charts;
		let anims = charts.get(chart);
		if (!anims) {
			anims = {
				running: false,
				initial: true,
				items: [],
				listeners: {
					complete: [],
					progress: []
				}
			};
			charts.set(chart, anims);
		}
		return anims;
	}
	listen(chart, event, cb) {
		this._getAnims(chart).listeners[event].push(cb);
	}
	add(chart, items) {
		if (!items || !items.length) return;
		this._getAnims(chart).items.push(...items);
	}
	has(chart) {
		return this._getAnims(chart).items.length > 0;
	}
	start(chart) {
		const anims = this._charts.get(chart);
		if (!anims) return;
		anims.running = true;
		anims.start = Date.now();
		anims.duration = anims.items.reduce((acc, cur) => Math.max(acc, cur._duration), 0);
		this._refresh();
	}
	running(chart) {
		if (!this._running) return false;
		const anims = this._charts.get(chart);
		if (!anims || !anims.running || !anims.items.length) return false;
		return true;
	}
	stop(chart) {
		const anims = this._charts.get(chart);
		if (!anims || !anims.items.length) return;
		const items = anims.items;
		let i = items.length - 1;
		for (; i >= 0; --i) items[i].cancel();
		anims.items = [];
		this._notify(chart, anims, Date.now(), "complete");
	}
	remove(chart) {
		return this._charts.delete(chart);
	}
};
var animator = new Animator();
const transparent = "transparent";
const interpolators = {
	boolean(from, to, factor) {
		return factor > .5 ? to : from;
	},
	color(from, to, factor) {
		const c0 = color(from || transparent);
		const c1 = c0.valid && color(to || transparent);
		return c1 && c1.valid ? c1.mix(c0, factor).hexString() : to;
	},
	number(from, to, factor) {
		return from + (to - from) * factor;
	}
};
var Animation = class {
	constructor(cfg, target, prop, to) {
		const currentValue = target[prop];
		to = resolve([
			cfg.to,
			to,
			currentValue,
			cfg.from
		]);
		const from = resolve([
			cfg.from,
			currentValue,
			to
		]);
		this._active = true;
		this._fn = cfg.fn || interpolators[cfg.type || typeof from];
		this._easing = effects[cfg.easing] || effects.linear;
		this._start = Math.floor(Date.now() + (cfg.delay || 0));
		this._duration = this._total = Math.floor(cfg.duration);
		this._loop = !!cfg.loop;
		this._target = target;
		this._prop = prop;
		this._from = from;
		this._to = to;
		this._promises = void 0;
	}
	active() {
		return this._active;
	}
	update(cfg, to, date) {
		if (this._active) {
			this._notify(false);
			const currentValue = this._target[this._prop];
			const elapsed = date - this._start;
			const remain = this._duration - elapsed;
			this._start = date;
			this._duration = Math.floor(Math.max(remain, cfg.duration));
			this._total += elapsed;
			this._loop = !!cfg.loop;
			this._to = resolve([
				cfg.to,
				to,
				currentValue,
				cfg.from
			]);
			this._from = resolve([
				cfg.from,
				currentValue,
				to
			]);
		}
	}
	cancel() {
		if (this._active) {
			this.tick(Date.now());
			this._active = false;
			this._notify(false);
		}
	}
	tick(date) {
		const elapsed = date - this._start;
		const duration = this._duration;
		const prop = this._prop;
		const from = this._from;
		const loop = this._loop;
		const to = this._to;
		let factor;
		this._active = from !== to && (loop || elapsed < duration);
		if (!this._active) {
			this._target[prop] = to;
			this._notify(true);
			return;
		}
		if (elapsed < 0) {
			this._target[prop] = from;
			return;
		}
		factor = elapsed / duration % 2;
		factor = loop && factor > 1 ? 2 - factor : factor;
		factor = this._easing(Math.min(1, Math.max(0, factor)));
		this._target[prop] = this._fn(from, to, factor);
	}
	wait() {
		const promises = this._promises || (this._promises = []);
		return new Promise((res, rej) => {
			promises.push({
				res,
				rej
			});
		});
	}
	_notify(resolved) {
		const method = resolved ? "res" : "rej";
		const promises = this._promises || [];
		for (let i = 0; i < promises.length; i++) promises[i][method]();
	}
};
var Animations = class {
	constructor(chart, config) {
		this._chart = chart;
		this._properties = /* @__PURE__ */ new Map();
		this.configure(config);
	}
	configure(config) {
		if (!isObject(config)) return;
		const animationOptions = Object.keys(defaults.animation);
		const animatedProps = this._properties;
		Object.getOwnPropertyNames(config).forEach((key) => {
			const cfg = config[key];
			if (!isObject(cfg)) return;
			const resolved = {};
			for (const option of animationOptions) resolved[option] = cfg[option];
			(isArray(cfg.properties) && cfg.properties || [key]).forEach((prop) => {
				if (prop === key || !animatedProps.has(prop)) animatedProps.set(prop, resolved);
			});
		});
	}
	_animateOptions(target, values) {
		const newOptions = values.options;
		const options = resolveTargetOptions(target, newOptions);
		if (!options) return [];
		const animations = this._createAnimations(options, newOptions);
		if (newOptions.$shared) awaitAll(target.options.$animations, newOptions).then(() => {
			target.options = newOptions;
		}, () => {});
		return animations;
	}
	_createAnimations(target, values) {
		const animatedProps = this._properties;
		const animations = [];
		const running = target.$animations || (target.$animations = {});
		const props = Object.keys(values);
		const date = Date.now();
		let i;
		for (i = props.length - 1; i >= 0; --i) {
			const prop = props[i];
			if (prop.charAt(0) === "$") continue;
			if (prop === "options") {
				animations.push(...this._animateOptions(target, values));
				continue;
			}
			const value = values[prop];
			let animation = running[prop];
			const cfg = animatedProps.get(prop);
			if (animation) if (cfg && animation.active()) {
				animation.update(cfg, value, date);
				continue;
			} else animation.cancel();
			if (!cfg || !cfg.duration) {
				target[prop] = value;
				continue;
			}
			running[prop] = animation = new Animation(cfg, target, prop, value);
			animations.push(animation);
		}
		return animations;
	}
	update(target, values) {
		if (this._properties.size === 0) {
			Object.assign(target, values);
			return;
		}
		const animations = this._createAnimations(target, values);
		if (animations.length) {
			animator.add(this._chart, animations);
			return true;
		}
	}
};
function awaitAll(animations, properties) {
	const running = [];
	const keys = Object.keys(properties);
	for (let i = 0; i < keys.length; i++) {
		const anim = animations[keys[i]];
		if (anim && anim.active()) running.push(anim.wait());
	}
	return Promise.all(running);
}
function resolveTargetOptions(target, newOptions) {
	if (!newOptions) return;
	let options = target.options;
	if (!options) {
		target.options = newOptions;
		return;
	}
	if (options.$shared) target.options = options = Object.assign({}, options, {
		$shared: false,
		$animations: {}
	});
	return options;
}
function scaleClip(scale, allowedOverflow) {
	const opts = scale && scale.options || {};
	const reverse = opts.reverse;
	const min = opts.min === void 0 ? allowedOverflow : 0;
	const max = opts.max === void 0 ? allowedOverflow : 0;
	return {
		start: reverse ? max : min,
		end: reverse ? min : max
	};
}
function defaultClip(xScale, yScale, allowedOverflow) {
	if (allowedOverflow === false) return false;
	const x = scaleClip(xScale, allowedOverflow);
	const y = scaleClip(yScale, allowedOverflow);
	return {
		top: y.end,
		right: x.end,
		bottom: y.start,
		left: x.start
	};
}
function toClip(value) {
	let t, r, b, l;
	if (isObject(value)) {
		t = value.top;
		r = value.right;
		b = value.bottom;
		l = value.left;
	} else t = r = b = l = value;
	return {
		top: t,
		right: r,
		bottom: b,
		left: l,
		disabled: value === false
	};
}
function getSortedDatasetIndices(chart, filterVisible) {
	const keys = [];
	const metasets = chart._getSortedDatasetMetas(filterVisible);
	let i, ilen;
	for (i = 0, ilen = metasets.length; i < ilen; ++i) keys.push(metasets[i].index);
	return keys;
}
function applyStack(stack, value, dsIndex, options = {}) {
	const keys = stack.keys;
	const singleMode = options.mode === "single";
	let i, ilen, datasetIndex, otherValue;
	if (value === null) return;
	for (i = 0, ilen = keys.length; i < ilen; ++i) {
		datasetIndex = +keys[i];
		if (datasetIndex === dsIndex) {
			if (options.all) continue;
			break;
		}
		otherValue = stack.values[datasetIndex];
		if (isNumberFinite(otherValue) && (singleMode || value === 0 || sign(value) === sign(otherValue))) value += otherValue;
	}
	return value;
}
function convertObjectDataToArray(data) {
	const keys = Object.keys(data);
	const adata = new Array(keys.length);
	let i, ilen, key;
	for (i = 0, ilen = keys.length; i < ilen; ++i) {
		key = keys[i];
		adata[i] = {
			x: key,
			y: data[key]
		};
	}
	return adata;
}
function isStacked(scale, meta) {
	const stacked = scale && scale.options.stacked;
	return stacked || stacked === void 0 && meta.stack !== void 0;
}
function getStackKey(indexScale, valueScale, meta) {
	return `${indexScale.id}.${valueScale.id}.${meta.stack || meta.type}`;
}
function getUserBounds(scale) {
	const { min, max, minDefined, maxDefined } = scale.getUserBounds();
	return {
		min: minDefined ? min : Number.NEGATIVE_INFINITY,
		max: maxDefined ? max : Number.POSITIVE_INFINITY
	};
}
function getOrCreateStack(stacks, stackKey, indexValue) {
	const subStack = stacks[stackKey] || (stacks[stackKey] = {});
	return subStack[indexValue] || (subStack[indexValue] = {});
}
function getLastIndexInStack(stack, vScale, positive, type) {
	for (const meta of vScale.getMatchingVisibleMetas(type).reverse()) {
		const value = stack[meta.index];
		if (positive && value > 0 || !positive && value < 0) return meta.index;
	}
	return null;
}
function updateStacks(controller, parsed) {
	const { chart, _cachedMeta: meta } = controller;
	const stacks = chart._stacks || (chart._stacks = {});
	const { iScale, vScale, index: datasetIndex } = meta;
	const iAxis = iScale.axis;
	const vAxis = vScale.axis;
	const key = getStackKey(iScale, vScale, meta);
	const ilen = parsed.length;
	let stack;
	for (let i = 0; i < ilen; ++i) {
		const item = parsed[i];
		const { [iAxis]: index, [vAxis]: value } = item;
		const itemStacks = item._stacks || (item._stacks = {});
		stack = itemStacks[vAxis] = getOrCreateStack(stacks, key, index);
		stack[datasetIndex] = value;
		stack._top = getLastIndexInStack(stack, vScale, true, meta.type);
		stack._bottom = getLastIndexInStack(stack, vScale, false, meta.type);
		const visualValues = stack._visualValues || (stack._visualValues = {});
		visualValues[datasetIndex] = value;
	}
}
function getFirstScaleId(chart, axis) {
	const scales = chart.scales;
	return Object.keys(scales).filter((key) => scales[key].axis === axis).shift();
}
function createDatasetContext(parent, index) {
	return createContext(parent, {
		active: false,
		dataset: void 0,
		datasetIndex: index,
		index,
		mode: "default",
		type: "dataset"
	});
}
function createDataContext(parent, index, element) {
	return createContext(parent, {
		active: false,
		dataIndex: index,
		parsed: void 0,
		raw: void 0,
		element,
		index,
		mode: "default",
		type: "data"
	});
}
function clearStacks(meta, items) {
	const datasetIndex = meta.controller.index;
	const axis = meta.vScale && meta.vScale.axis;
	if (!axis) return;
	items = items || meta._parsed;
	for (const parsed of items) {
		const stacks = parsed._stacks;
		if (!stacks || stacks[axis] === void 0 || stacks[axis][datasetIndex] === void 0) return;
		delete stacks[axis][datasetIndex];
		if (stacks[axis]._visualValues !== void 0 && stacks[axis]._visualValues[datasetIndex] !== void 0) delete stacks[axis]._visualValues[datasetIndex];
	}
}
const isDirectUpdateMode = (mode) => mode === "reset" || mode === "none";
const cloneIfNotShared = (cached, shared) => shared ? cached : Object.assign({}, cached);
const createStack = (canStack, meta, chart) => canStack && !meta.hidden && meta._stacked && {
	keys: getSortedDatasetIndices(chart, true),
	values: null
};
var DatasetController = class {
	static defaults = {};
	static datasetElementType = null;
	static dataElementType = null;
	constructor(chart, datasetIndex) {
		this.chart = chart;
		this._ctx = chart.ctx;
		this.index = datasetIndex;
		this._cachedDataOpts = {};
		this._cachedMeta = this.getMeta();
		this._type = this._cachedMeta.type;
		this.options = void 0;
		this._parsing = false;
		this._data = void 0;
		this._objectData = void 0;
		this._sharedOptions = void 0;
		this._drawStart = void 0;
		this._drawCount = void 0;
		this.enableOptionSharing = false;
		this.supportsDecimation = false;
		this.$context = void 0;
		this._syncList = [];
		this.datasetElementType = new.target.datasetElementType;
		this.dataElementType = new.target.dataElementType;
		this.initialize();
	}
	initialize() {
		const meta = this._cachedMeta;
		this.configure();
		this.linkScales();
		meta._stacked = isStacked(meta.vScale, meta);
		this.addElements();
		if (this.options.fill && !this.chart.isPluginEnabled("filler")) console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
	}
	updateIndex(datasetIndex) {
		if (this.index !== datasetIndex) clearStacks(this._cachedMeta);
		this.index = datasetIndex;
	}
	linkScales() {
		const chart = this.chart;
		const meta = this._cachedMeta;
		const dataset = this.getDataset();
		const chooseId = (axis, x, y, r) => axis === "x" ? x : axis === "r" ? r : y;
		const xid = meta.xAxisID = valueOrDefault(dataset.xAxisID, getFirstScaleId(chart, "x"));
		const yid = meta.yAxisID = valueOrDefault(dataset.yAxisID, getFirstScaleId(chart, "y"));
		const rid = meta.rAxisID = valueOrDefault(dataset.rAxisID, getFirstScaleId(chart, "r"));
		const indexAxis = meta.indexAxis;
		const iid = meta.iAxisID = chooseId(indexAxis, xid, yid, rid);
		const vid = meta.vAxisID = chooseId(indexAxis, yid, xid, rid);
		meta.xScale = this.getScaleForId(xid);
		meta.yScale = this.getScaleForId(yid);
		meta.rScale = this.getScaleForId(rid);
		meta.iScale = this.getScaleForId(iid);
		meta.vScale = this.getScaleForId(vid);
	}
	getDataset() {
		return this.chart.data.datasets[this.index];
	}
	getMeta() {
		return this.chart.getDatasetMeta(this.index);
	}
	getScaleForId(scaleID) {
		return this.chart.scales[scaleID];
	}
	_getOtherScale(scale) {
		const meta = this._cachedMeta;
		return scale === meta.iScale ? meta.vScale : meta.iScale;
	}
	reset() {
		this._update("reset");
	}
	_destroy() {
		const meta = this._cachedMeta;
		if (this._data) unlistenArrayEvents(this._data, this);
		if (meta._stacked) clearStacks(meta);
	}
	_dataCheck() {
		const dataset = this.getDataset();
		const data = dataset.data || (dataset.data = []);
		const _data = this._data;
		if (isObject(data)) this._data = convertObjectDataToArray(data);
		else if (_data !== data) {
			if (_data) {
				unlistenArrayEvents(_data, this);
				const meta = this._cachedMeta;
				clearStacks(meta);
				meta._parsed = [];
			}
			if (data && Object.isExtensible(data)) listenArrayEvents(data, this);
			this._syncList = [];
			this._data = data;
		}
	}
	addElements() {
		const meta = this._cachedMeta;
		this._dataCheck();
		if (this.datasetElementType) meta.dataset = new this.datasetElementType();
	}
	buildOrUpdateElements(resetNewElements) {
		const meta = this._cachedMeta;
		const dataset = this.getDataset();
		let stackChanged = false;
		this._dataCheck();
		const oldStacked = meta._stacked;
		meta._stacked = isStacked(meta.vScale, meta);
		if (meta.stack !== dataset.stack) {
			stackChanged = true;
			clearStacks(meta);
			meta.stack = dataset.stack;
		}
		this._resyncElements(resetNewElements);
		if (stackChanged || oldStacked !== meta._stacked) updateStacks(this, meta._parsed);
	}
	configure() {
		const config = this.chart.config;
		const scopeKeys = config.datasetScopeKeys(this._type);
		const scopes = config.getOptionScopes(this.getDataset(), scopeKeys, true);
		this.options = config.createResolver(scopes, this.getContext());
		this._parsing = this.options.parsing;
		this._cachedDataOpts = {};
	}
	parse(start, count) {
		const { _cachedMeta: meta, _data: data } = this;
		const { iScale, _stacked } = meta;
		const iAxis = iScale.axis;
		let sorted = start === 0 && count === data.length ? true : meta._sorted;
		let prev = start > 0 && meta._parsed[start - 1];
		let i, cur, parsed;
		if (this._parsing === false) {
			meta._parsed = data;
			meta._sorted = true;
			parsed = data;
		} else {
			if (isArray(data[start])) parsed = this.parseArrayData(meta, data, start, count);
			else if (isObject(data[start])) parsed = this.parseObjectData(meta, data, start, count);
			else parsed = this.parsePrimitiveData(meta, data, start, count);
			const isNotInOrderComparedToPrev = () => cur[iAxis] === null || prev && cur[iAxis] < prev[iAxis];
			for (i = 0; i < count; ++i) {
				meta._parsed[i + start] = cur = parsed[i];
				if (sorted) {
					if (isNotInOrderComparedToPrev()) sorted = false;
					prev = cur;
				}
			}
			meta._sorted = sorted;
		}
		if (_stacked) updateStacks(this, parsed);
	}
	parsePrimitiveData(meta, data, start, count) {
		const { iScale, vScale } = meta;
		const iAxis = iScale.axis;
		const vAxis = vScale.axis;
		const labels = iScale.getLabels();
		const singleScale = iScale === vScale;
		const parsed = new Array(count);
		let i, ilen, index;
		for (i = 0, ilen = count; i < ilen; ++i) {
			index = i + start;
			parsed[i] = {
				[iAxis]: singleScale || iScale.parse(labels[index], index),
				[vAxis]: vScale.parse(data[index], index)
			};
		}
		return parsed;
	}
	parseArrayData(meta, data, start, count) {
		const { xScale, yScale } = meta;
		const parsed = new Array(count);
		let i, ilen, index, item;
		for (i = 0, ilen = count; i < ilen; ++i) {
			index = i + start;
			item = data[index];
			parsed[i] = {
				x: xScale.parse(item[0], index),
				y: yScale.parse(item[1], index)
			};
		}
		return parsed;
	}
	parseObjectData(meta, data, start, count) {
		const { xScale, yScale } = meta;
		const { xAxisKey = "x", yAxisKey = "y" } = this._parsing;
		const parsed = new Array(count);
		let i, ilen, index, item;
		for (i = 0, ilen = count; i < ilen; ++i) {
			index = i + start;
			item = data[index];
			parsed[i] = {
				x: xScale.parse(resolveObjectKey(item, xAxisKey), index),
				y: yScale.parse(resolveObjectKey(item, yAxisKey), index)
			};
		}
		return parsed;
	}
	getParsed(index) {
		return this._cachedMeta._parsed[index];
	}
	getDataElement(index) {
		return this._cachedMeta.data[index];
	}
	applyStack(scale, parsed, mode) {
		const chart = this.chart;
		const meta = this._cachedMeta;
		const value = parsed[scale.axis];
		return applyStack({
			keys: getSortedDatasetIndices(chart, true),
			values: parsed._stacks[scale.axis]._visualValues
		}, value, meta.index, { mode });
	}
	updateRangeFromParsed(range, scale, parsed, stack) {
		const parsedValue = parsed[scale.axis];
		let value = parsedValue === null ? NaN : parsedValue;
		const values = stack && parsed._stacks[scale.axis];
		if (stack && values) {
			stack.values = values;
			value = applyStack(stack, parsedValue, this._cachedMeta.index);
		}
		range.min = Math.min(range.min, value);
		range.max = Math.max(range.max, value);
	}
	getMinMax(scale, canStack) {
		const meta = this._cachedMeta;
		const _parsed = meta._parsed;
		const sorted = meta._sorted && scale === meta.iScale;
		const ilen = _parsed.length;
		const otherScale = this._getOtherScale(scale);
		const stack = createStack(canStack, meta, this.chart);
		const range = {
			min: Number.POSITIVE_INFINITY,
			max: Number.NEGATIVE_INFINITY
		};
		const { min: otherMin, max: otherMax } = getUserBounds(otherScale);
		let i, parsed;
		function _skip() {
			parsed = _parsed[i];
			const otherValue = parsed[otherScale.axis];
			return !isNumberFinite(parsed[scale.axis]) || otherMin > otherValue || otherMax < otherValue;
		}
		for (i = 0; i < ilen; ++i) {
			if (_skip()) continue;
			this.updateRangeFromParsed(range, scale, parsed, stack);
			if (sorted) break;
		}
		if (sorted) for (i = ilen - 1; i >= 0; --i) {
			if (_skip()) continue;
			this.updateRangeFromParsed(range, scale, parsed, stack);
			break;
		}
		return range;
	}
	getAllParsedValues(scale) {
		const parsed = this._cachedMeta._parsed;
		const values = [];
		let i, ilen, value;
		for (i = 0, ilen = parsed.length; i < ilen; ++i) {
			value = parsed[i][scale.axis];
			if (isNumberFinite(value)) values.push(value);
		}
		return values;
	}
	getMaxOverflow() {
		return false;
	}
	getLabelAndValue(index) {
		const meta = this._cachedMeta;
		const iScale = meta.iScale;
		const vScale = meta.vScale;
		const parsed = this.getParsed(index);
		return {
			label: iScale ? "" + iScale.getLabelForValue(parsed[iScale.axis]) : "",
			value: vScale ? "" + vScale.getLabelForValue(parsed[vScale.axis]) : ""
		};
	}
	_update(mode) {
		const meta = this._cachedMeta;
		this.update(mode || "default");
		meta._clip = toClip(valueOrDefault(this.options.clip, defaultClip(meta.xScale, meta.yScale, this.getMaxOverflow())));
	}
	update(mode) {}
	draw() {
		const ctx = this._ctx;
		const chart = this.chart;
		const meta = this._cachedMeta;
		const elements = meta.data || [];
		const area = chart.chartArea;
		const active = [];
		const start = this._drawStart || 0;
		const count = this._drawCount || elements.length - start;
		const drawActiveElementsOnTop = this.options.drawActiveElementsOnTop;
		let i;
		if (meta.dataset) meta.dataset.draw(ctx, area, start, count);
		for (i = start; i < start + count; ++i) {
			const element = elements[i];
			if (element.hidden) continue;
			if (element.active && drawActiveElementsOnTop) active.push(element);
			else element.draw(ctx, area);
		}
		for (i = 0; i < active.length; ++i) active[i].draw(ctx, area);
	}
	getStyle(index, active) {
		const mode = active ? "active" : "default";
		return index === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(mode) : this.resolveDataElementOptions(index || 0, mode);
	}
	getContext(index, active, mode) {
		const dataset = this.getDataset();
		let context;
		if (index >= 0 && index < this._cachedMeta.data.length) {
			const element = this._cachedMeta.data[index];
			context = element.$context || (element.$context = createDataContext(this.getContext(), index, element));
			context.parsed = this.getParsed(index);
			context.raw = dataset.data[index];
			context.index = context.dataIndex = index;
		} else {
			context = this.$context || (this.$context = createDatasetContext(this.chart.getContext(), this.index));
			context.dataset = dataset;
			context.index = context.datasetIndex = this.index;
		}
		context.active = !!active;
		context.mode = mode;
		return context;
	}
	resolveDatasetElementOptions(mode) {
		return this._resolveElementOptions(this.datasetElementType.id, mode);
	}
	resolveDataElementOptions(index, mode) {
		return this._resolveElementOptions(this.dataElementType.id, mode, index);
	}
	_resolveElementOptions(elementType, mode = "default", index) {
		const active = mode === "active";
		const cache = this._cachedDataOpts;
		const cacheKey = elementType + "-" + mode;
		const cached = cache[cacheKey];
		const sharing = this.enableOptionSharing && defined(index);
		if (cached) return cloneIfNotShared(cached, sharing);
		const config = this.chart.config;
		const scopeKeys = config.datasetElementScopeKeys(this._type, elementType);
		const prefixes = active ? [
			`${elementType}Hover`,
			"hover",
			elementType,
			""
		] : [elementType, ""];
		const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
		const names = Object.keys(defaults.elements[elementType]);
		const context = () => this.getContext(index, active, mode);
		const values = config.resolveNamedOptions(scopes, names, context, prefixes);
		if (values.$shared) {
			values.$shared = sharing;
			cache[cacheKey] = Object.freeze(cloneIfNotShared(values, sharing));
		}
		return values;
	}
	_resolveAnimations(index, transition, active) {
		const chart = this.chart;
		const cache = this._cachedDataOpts;
		const cacheKey = `animation-${transition}`;
		const cached = cache[cacheKey];
		if (cached) return cached;
		let options;
		if (chart.options.animation !== false) {
			const config = this.chart.config;
			const scopeKeys = config.datasetAnimationScopeKeys(this._type, transition);
			const scopes = config.getOptionScopes(this.getDataset(), scopeKeys);
			options = config.createResolver(scopes, this.getContext(index, active, transition));
		}
		const animations = new Animations(chart, options && options.animations);
		if (options && options._cacheable) cache[cacheKey] = Object.freeze(animations);
		return animations;
	}
	getSharedOptions(options) {
		if (!options.$shared) return;
		return this._sharedOptions || (this._sharedOptions = Object.assign({}, options));
	}
	includeOptions(mode, sharedOptions) {
		return !sharedOptions || isDirectUpdateMode(mode) || this.chart._animationsDisabled;
	}
	_getSharedOptions(start, mode) {
		const firstOpts = this.resolveDataElementOptions(start, mode);
		const previouslySharedOptions = this._sharedOptions;
		const sharedOptions = this.getSharedOptions(firstOpts);
		const includeOptions = this.includeOptions(mode, sharedOptions) || sharedOptions !== previouslySharedOptions;
		this.updateSharedOptions(sharedOptions, mode, firstOpts);
		return {
			sharedOptions,
			includeOptions
		};
	}
	updateElement(element, index, properties, mode) {
		if (isDirectUpdateMode(mode)) Object.assign(element, properties);
		else this._resolveAnimations(index, mode).update(element, properties);
	}
	updateSharedOptions(sharedOptions, mode, newOptions) {
		if (sharedOptions && !isDirectUpdateMode(mode)) this._resolveAnimations(void 0, mode).update(sharedOptions, newOptions);
	}
	_setStyle(element, index, mode, active) {
		element.active = active;
		const options = this.getStyle(index, active);
		this._resolveAnimations(index, mode, active).update(element, { options: !active && this.getSharedOptions(options) || options });
	}
	removeHoverStyle(element, datasetIndex, index) {
		this._setStyle(element, index, "active", false);
	}
	setHoverStyle(element, datasetIndex, index) {
		this._setStyle(element, index, "active", true);
	}
	_removeDatasetHoverStyle() {
		const element = this._cachedMeta.dataset;
		if (element) this._setStyle(element, void 0, "active", false);
	}
	_setDatasetHoverStyle() {
		const element = this._cachedMeta.dataset;
		if (element) this._setStyle(element, void 0, "active", true);
	}
	_resyncElements(resetNewElements) {
		const data = this._data;
		const elements = this._cachedMeta.data;
		for (const [method, arg1, arg2] of this._syncList) this[method](arg1, arg2);
		this._syncList = [];
		const numMeta = elements.length;
		const numData = data.length;
		const count = Math.min(numData, numMeta);
		if (count) this.parse(0, count);
		if (numData > numMeta) this._insertElements(numMeta, numData - numMeta, resetNewElements);
		else if (numData < numMeta) this._removeElements(numData, numMeta - numData);
	}
	_insertElements(start, count, resetNewElements = true) {
		const meta = this._cachedMeta;
		const data = meta.data;
		const end = start + count;
		let i;
		const move = (arr) => {
			arr.length += count;
			for (i = arr.length - 1; i >= end; i--) arr[i] = arr[i - count];
		};
		move(data);
		for (i = start; i < end; ++i) data[i] = new this.dataElementType();
		if (this._parsing) move(meta._parsed);
		this.parse(start, count);
		if (resetNewElements) this.updateElements(data, start, count, "reset");
	}
	updateElements(element, start, count, mode) {}
	_removeElements(start, count) {
		const meta = this._cachedMeta;
		if (this._parsing) {
			const removed = meta._parsed.splice(start, count);
			if (meta._stacked) clearStacks(meta, removed);
		}
		meta.data.splice(start, count);
	}
	_sync(args) {
		if (this._parsing) this._syncList.push(args);
		else {
			const [method, arg1, arg2] = args;
			this[method](arg1, arg2);
		}
		this.chart._dataChanges.push([this.index, ...args]);
	}
	_onDataPush() {
		const count = arguments.length;
		this._sync([
			"_insertElements",
			this.getDataset().data.length - count,
			count
		]);
	}
	_onDataPop() {
		this._sync([
			"_removeElements",
			this._cachedMeta.data.length - 1,
			1
		]);
	}
	_onDataShift() {
		this._sync([
			"_removeElements",
			0,
			1
		]);
	}
	_onDataSplice(start, count) {
		if (count) this._sync([
			"_removeElements",
			start,
			count
		]);
		const newCount = arguments.length - 2;
		if (newCount) this._sync([
			"_insertElements",
			start,
			newCount
		]);
	}
	_onDataUnshift() {
		this._sync([
			"_insertElements",
			0,
			arguments.length
		]);
	}
};
function getAllScaleValues(scale, type) {
	if (!scale._cache.$bar) {
		const visibleMetas = scale.getMatchingVisibleMetas(type);
		let values = [];
		for (let i = 0, ilen = visibleMetas.length; i < ilen; i++) values = values.concat(visibleMetas[i].controller.getAllParsedValues(scale));
		scale._cache.$bar = _arrayUnique(values.sort((a, b) => a - b));
	}
	return scale._cache.$bar;
}
function computeMinSampleSize(meta) {
	const scale = meta.iScale;
	const values = getAllScaleValues(scale, meta.type);
	let min = scale._length;
	let i, ilen, curr, prev;
	const updateMinAndPrev = () => {
		if (curr === 32767 || curr === -32768) return;
		if (defined(prev)) min = Math.min(min, Math.abs(curr - prev) || min);
		prev = curr;
	};
	for (i = 0, ilen = values.length; i < ilen; ++i) {
		curr = scale.getPixelForValue(values[i]);
		updateMinAndPrev();
	}
	prev = void 0;
	for (i = 0, ilen = scale.ticks.length; i < ilen; ++i) {
		curr = scale.getPixelForTick(i);
		updateMinAndPrev();
	}
	return min;
}
function computeFitCategoryTraits(index, ruler, options, stackCount) {
	const thickness = options.barThickness;
	let size, ratio;
	if (isNullOrUndef(thickness)) {
		size = ruler.min * options.categoryPercentage;
		ratio = options.barPercentage;
	} else {
		size = thickness * stackCount;
		ratio = 1;
	}
	return {
		chunk: size / stackCount,
		ratio,
		start: ruler.pixels[index] - size / 2
	};
}
function computeFlexCategoryTraits(index, ruler, options, stackCount) {
	const pixels = ruler.pixels;
	const curr = pixels[index];
	let prev = index > 0 ? pixels[index - 1] : null;
	let next = index < pixels.length - 1 ? pixels[index + 1] : null;
	const percent = options.categoryPercentage;
	if (prev === null) prev = curr - (next === null ? ruler.end - ruler.start : next - curr);
	if (next === null) next = curr + curr - prev;
	const start = curr - (curr - Math.min(prev, next)) / 2 * percent;
	return {
		chunk: Math.abs(next - prev) / 2 * percent / stackCount,
		ratio: options.barPercentage,
		start
	};
}
function parseFloatBar(entry, item, vScale, i) {
	const startValue = vScale.parse(entry[0], i);
	const endValue = vScale.parse(entry[1], i);
	const min = Math.min(startValue, endValue);
	const max = Math.max(startValue, endValue);
	let barStart = min;
	let barEnd = max;
	if (Math.abs(min) > Math.abs(max)) {
		barStart = max;
		barEnd = min;
	}
	item[vScale.axis] = barEnd;
	item._custom = {
		barStart,
		barEnd,
		start: startValue,
		end: endValue,
		min,
		max
	};
}
function parseValue(entry, item, vScale, i) {
	if (isArray(entry)) parseFloatBar(entry, item, vScale, i);
	else item[vScale.axis] = vScale.parse(entry, i);
	return item;
}
function parseArrayOrPrimitive(meta, data, start, count) {
	const iScale = meta.iScale;
	const vScale = meta.vScale;
	const labels = iScale.getLabels();
	const singleScale = iScale === vScale;
	const parsed = [];
	let i, ilen, item, entry;
	for (i = start, ilen = start + count; i < ilen; ++i) {
		entry = data[i];
		item = {};
		item[iScale.axis] = singleScale || iScale.parse(labels[i], i);
		parsed.push(parseValue(entry, item, vScale, i));
	}
	return parsed;
}
function isFloatBar(custom) {
	return custom && custom.barStart !== void 0 && custom.barEnd !== void 0;
}
function barSign(size, vScale, actualBase) {
	if (size !== 0) return sign(size);
	return (vScale.isHorizontal() ? 1 : -1) * (vScale.min >= actualBase ? 1 : -1);
}
function borderProps(properties) {
	let reverse, start, end, top, bottom;
	if (properties.horizontal) {
		reverse = properties.base > properties.x;
		start = "left";
		end = "right";
	} else {
		reverse = properties.base < properties.y;
		start = "bottom";
		end = "top";
	}
	if (reverse) {
		top = "end";
		bottom = "start";
	} else {
		top = "start";
		bottom = "end";
	}
	return {
		start,
		end,
		reverse,
		top,
		bottom
	};
}
function setBorderSkipped(properties, options, stack, index) {
	let edge = options.borderSkipped;
	const res = {};
	if (!edge) {
		properties.borderSkipped = res;
		return;
	}
	if (edge === true) {
		properties.borderSkipped = {
			top: true,
			right: true,
			bottom: true,
			left: true
		};
		return;
	}
	const { start, end, reverse, top, bottom } = borderProps(properties);
	if (edge === "middle" && stack) {
		properties.enableBorderRadius = true;
		if ((stack._top || 0) === index) edge = top;
		else if ((stack._bottom || 0) === index) edge = bottom;
		else {
			res[parseEdge(bottom, start, end, reverse)] = true;
			edge = top;
		}
	}
	res[parseEdge(edge, start, end, reverse)] = true;
	properties.borderSkipped = res;
}
function parseEdge(edge, a, b, reverse) {
	if (reverse) {
		edge = swap(edge, a, b);
		edge = startEnd(edge, b, a);
	} else edge = startEnd(edge, a, b);
	return edge;
}
function swap(orig, v1, v2) {
	return orig === v1 ? v2 : orig === v2 ? v1 : orig;
}
function startEnd(v, start, end) {
	return v === "start" ? start : v === "end" ? end : v;
}
function setInflateAmount(properties, { inflateAmount }, ratio) {
	properties.inflateAmount = inflateAmount === "auto" ? ratio === 1 ? .33 : 0 : inflateAmount;
}
var BarController = class extends DatasetController {
	static id = "bar";
	static defaults = {
		datasetElementType: false,
		dataElementType: "bar",
		categoryPercentage: .8,
		barPercentage: .9,
		grouped: true,
		animations: { numbers: {
			type: "number",
			properties: [
				"x",
				"y",
				"base",
				"width",
				"height"
			]
		} }
	};
	static overrides = { scales: {
		_index_: {
			type: "category",
			offset: true,
			grid: { offset: true }
		},
		_value_: {
			type: "linear",
			beginAtZero: true
		}
	} };
	parsePrimitiveData(meta, data, start, count) {
		return parseArrayOrPrimitive(meta, data, start, count);
	}
	parseArrayData(meta, data, start, count) {
		return parseArrayOrPrimitive(meta, data, start, count);
	}
	parseObjectData(meta, data, start, count) {
		const { iScale, vScale } = meta;
		const { xAxisKey = "x", yAxisKey = "y" } = this._parsing;
		const iAxisKey = iScale.axis === "x" ? xAxisKey : yAxisKey;
		const vAxisKey = vScale.axis === "x" ? xAxisKey : yAxisKey;
		const parsed = [];
		let i, ilen, item, obj;
		for (i = start, ilen = start + count; i < ilen; ++i) {
			obj = data[i];
			item = {};
			item[iScale.axis] = iScale.parse(resolveObjectKey(obj, iAxisKey), i);
			parsed.push(parseValue(resolveObjectKey(obj, vAxisKey), item, vScale, i));
		}
		return parsed;
	}
	updateRangeFromParsed(range, scale, parsed, stack) {
		super.updateRangeFromParsed(range, scale, parsed, stack);
		const custom = parsed._custom;
		if (custom && scale === this._cachedMeta.vScale) {
			range.min = Math.min(range.min, custom.min);
			range.max = Math.max(range.max, custom.max);
		}
	}
	getMaxOverflow() {
		return 0;
	}
	getLabelAndValue(index) {
		const { iScale, vScale } = this._cachedMeta;
		const parsed = this.getParsed(index);
		const custom = parsed._custom;
		const value = isFloatBar(custom) ? "[" + custom.start + ", " + custom.end + "]" : "" + vScale.getLabelForValue(parsed[vScale.axis]);
		return {
			label: "" + iScale.getLabelForValue(parsed[iScale.axis]),
			value
		};
	}
	initialize() {
		this.enableOptionSharing = true;
		super.initialize();
		const meta = this._cachedMeta;
		meta.stack = this.getDataset().stack;
	}
	update(mode) {
		const meta = this._cachedMeta;
		this.updateElements(meta.data, 0, meta.data.length, mode);
	}
	updateElements(bars, start, count, mode) {
		const reset = mode === "reset";
		const { index, _cachedMeta: { vScale } } = this;
		const base = vScale.getBasePixel();
		const horizontal = vScale.isHorizontal();
		const ruler = this._getRuler();
		const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
		for (let i = start; i < start + count; i++) {
			const parsed = this.getParsed(i);
			const vpixels = reset || isNullOrUndef(parsed[vScale.axis]) ? {
				base,
				head: base
			} : this._calculateBarValuePixels(i);
			const ipixels = this._calculateBarIndexPixels(i, ruler);
			const stack = (parsed._stacks || {})[vScale.axis];
			const properties = {
				horizontal,
				base: vpixels.base,
				enableBorderRadius: !stack || isFloatBar(parsed._custom) || index === stack._top || index === stack._bottom,
				x: horizontal ? vpixels.head : ipixels.center,
				y: horizontal ? ipixels.center : vpixels.head,
				height: horizontal ? ipixels.size : Math.abs(vpixels.size),
				width: horizontal ? Math.abs(vpixels.size) : ipixels.size
			};
			if (includeOptions) properties.options = sharedOptions || this.resolveDataElementOptions(i, bars[i].active ? "active" : mode);
			const options = properties.options || bars[i].options;
			setBorderSkipped(properties, options, stack, index);
			setInflateAmount(properties, options, ruler.ratio);
			this.updateElement(bars[i], i, properties, mode);
		}
	}
	_getStacks(last, dataIndex) {
		const { iScale } = this._cachedMeta;
		const metasets = iScale.getMatchingVisibleMetas(this._type).filter((meta) => meta.controller.options.grouped);
		const stacked = iScale.options.stacked;
		const stacks = [];
		const skipNull = (meta) => {
			const parsed = meta.controller.getParsed(dataIndex);
			const val = parsed && parsed[meta.vScale.axis];
			if (isNullOrUndef(val) || isNaN(val)) return true;
		};
		for (const meta of metasets) {
			if (dataIndex !== void 0 && skipNull(meta)) continue;
			if (stacked === false || stacks.indexOf(meta.stack) === -1 || stacked === void 0 && meta.stack === void 0) stacks.push(meta.stack);
			if (meta.index === last) break;
		}
		if (!stacks.length) stacks.push(void 0);
		return stacks;
	}
	_getStackCount(index) {
		return this._getStacks(void 0, index).length;
	}
	_getStackIndex(datasetIndex, name, dataIndex) {
		const stacks = this._getStacks(datasetIndex, dataIndex);
		const index = name !== void 0 ? stacks.indexOf(name) : -1;
		return index === -1 ? stacks.length - 1 : index;
	}
	_getRuler() {
		const opts = this.options;
		const meta = this._cachedMeta;
		const iScale = meta.iScale;
		const pixels = [];
		let i, ilen;
		for (i = 0, ilen = meta.data.length; i < ilen; ++i) pixels.push(iScale.getPixelForValue(this.getParsed(i)[iScale.axis], i));
		const barThickness = opts.barThickness;
		return {
			min: barThickness || computeMinSampleSize(meta),
			pixels,
			start: iScale._startPixel,
			end: iScale._endPixel,
			stackCount: this._getStackCount(),
			scale: iScale,
			grouped: opts.grouped,
			ratio: barThickness ? 1 : opts.categoryPercentage * opts.barPercentage
		};
	}
	_calculateBarValuePixels(index) {
		const { _cachedMeta: { vScale, _stacked, index: datasetIndex }, options: { base: baseValue, minBarLength } } = this;
		const actualBase = baseValue || 0;
		const parsed = this.getParsed(index);
		const custom = parsed._custom;
		const floating = isFloatBar(custom);
		let value = parsed[vScale.axis];
		let start = 0;
		let length = _stacked ? this.applyStack(vScale, parsed, _stacked) : value;
		let head, size;
		if (length !== value) {
			start = length - value;
			length = value;
		}
		if (floating) {
			value = custom.barStart;
			length = custom.barEnd - custom.barStart;
			if (value !== 0 && sign(value) !== sign(custom.barEnd)) start = 0;
			start += value;
		}
		const startValue = !isNullOrUndef(baseValue) && !floating ? baseValue : start;
		let base = vScale.getPixelForValue(startValue);
		if (this.chart.getDataVisibility(index)) head = vScale.getPixelForValue(start + length);
		else head = base;
		size = head - base;
		if (Math.abs(size) < minBarLength) {
			size = barSign(size, vScale, actualBase) * minBarLength;
			if (value === actualBase) base -= size / 2;
			const startPixel = vScale.getPixelForDecimal(0);
			const endPixel = vScale.getPixelForDecimal(1);
			base = Math.max(Math.min(base, Math.max(startPixel, endPixel)), Math.min(startPixel, endPixel));
			head = base + size;
			if (_stacked && !floating) parsed._stacks[vScale.axis]._visualValues[datasetIndex] = vScale.getValueForPixel(head) - vScale.getValueForPixel(base);
		}
		if (base === vScale.getPixelForValue(actualBase)) {
			const halfGrid = sign(size) * vScale.getLineWidthForValue(actualBase) / 2;
			base += halfGrid;
			size -= halfGrid;
		}
		return {
			size,
			base,
			head,
			center: head + size / 2
		};
	}
	_calculateBarIndexPixels(index, ruler) {
		const scale = ruler.scale;
		const options = this.options;
		const skipNull = options.skipNull;
		const maxBarThickness = valueOrDefault(options.maxBarThickness, Infinity);
		let center, size;
		if (ruler.grouped) {
			const stackCount = skipNull ? this._getStackCount(index) : ruler.stackCount;
			const range = options.barThickness === "flex" ? computeFlexCategoryTraits(index, ruler, options, stackCount) : computeFitCategoryTraits(index, ruler, options, stackCount);
			const stackIndex = this._getStackIndex(this.index, this._cachedMeta.stack, skipNull ? index : void 0);
			center = range.start + range.chunk * stackIndex + range.chunk / 2;
			size = Math.min(maxBarThickness, range.chunk * range.ratio);
		} else {
			center = scale.getPixelForValue(this.getParsed(index)[scale.axis], index);
			size = Math.min(maxBarThickness, ruler.min * ruler.ratio);
		}
		return {
			base: center - size / 2,
			head: center + size / 2,
			center,
			size
		};
	}
	draw() {
		const meta = this._cachedMeta;
		const vScale = meta.vScale;
		const rects = meta.data;
		const ilen = rects.length;
		let i = 0;
		for (; i < ilen; ++i) if (this.getParsed(i)[vScale.axis] !== null) rects[i].draw(this._ctx);
	}
};
var BubbleController = class extends DatasetController {
	static id = "bubble";
	static defaults = {
		datasetElementType: false,
		dataElementType: "point",
		animations: { numbers: {
			type: "number",
			properties: [
				"x",
				"y",
				"borderWidth",
				"radius"
			]
		} }
	};
	static overrides = { scales: {
		x: { type: "linear" },
		y: { type: "linear" }
	} };
	initialize() {
		this.enableOptionSharing = true;
		super.initialize();
	}
	parsePrimitiveData(meta, data, start, count) {
		const parsed = super.parsePrimitiveData(meta, data, start, count);
		for (let i = 0; i < parsed.length; i++) parsed[i]._custom = this.resolveDataElementOptions(i + start).radius;
		return parsed;
	}
	parseArrayData(meta, data, start, count) {
		const parsed = super.parseArrayData(meta, data, start, count);
		for (let i = 0; i < parsed.length; i++) {
			const item = data[start + i];
			parsed[i]._custom = valueOrDefault(item[2], this.resolveDataElementOptions(i + start).radius);
		}
		return parsed;
	}
	parseObjectData(meta, data, start, count) {
		const parsed = super.parseObjectData(meta, data, start, count);
		for (let i = 0; i < parsed.length; i++) {
			const item = data[start + i];
			parsed[i]._custom = valueOrDefault(item && item.r && +item.r, this.resolveDataElementOptions(i + start).radius);
		}
		return parsed;
	}
	getMaxOverflow() {
		const data = this._cachedMeta.data;
		let max = 0;
		for (let i = data.length - 1; i >= 0; --i) max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
		return max > 0 && max;
	}
	getLabelAndValue(index) {
		const meta = this._cachedMeta;
		const labels = this.chart.data.labels || [];
		const { xScale, yScale } = meta;
		const parsed = this.getParsed(index);
		const x = xScale.getLabelForValue(parsed.x);
		const y = yScale.getLabelForValue(parsed.y);
		const r = parsed._custom;
		return {
			label: labels[index] || "",
			value: "(" + x + ", " + y + (r ? ", " + r : "") + ")"
		};
	}
	update(mode) {
		const points = this._cachedMeta.data;
		this.updateElements(points, 0, points.length, mode);
	}
	updateElements(points, start, count, mode) {
		const reset = mode === "reset";
		const { iScale, vScale } = this._cachedMeta;
		const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
		const iAxis = iScale.axis;
		const vAxis = vScale.axis;
		for (let i = start; i < start + count; i++) {
			const point = points[i];
			const parsed = !reset && this.getParsed(i);
			const properties = {};
			const iPixel = properties[iAxis] = reset ? iScale.getPixelForDecimal(.5) : iScale.getPixelForValue(parsed[iAxis]);
			const vPixel = properties[vAxis] = reset ? vScale.getBasePixel() : vScale.getPixelForValue(parsed[vAxis]);
			properties.skip = isNaN(iPixel) || isNaN(vPixel);
			if (includeOptions) {
				properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
				if (reset) properties.options.radius = 0;
			}
			this.updateElement(point, i, properties, mode);
		}
	}
	resolveDataElementOptions(index, mode) {
		const parsed = this.getParsed(index);
		let values = super.resolveDataElementOptions(index, mode);
		if (values.$shared) values = Object.assign({}, values, { $shared: false });
		const radius = values.radius;
		if (mode !== "active") values.radius = 0;
		values.radius += valueOrDefault(parsed && parsed._custom, radius);
		return values;
	}
};
function getRatioAndOffset(rotation, circumference, cutout) {
	let ratioX = 1;
	let ratioY = 1;
	let offsetX = 0;
	let offsetY = 0;
	if (circumference < TAU) {
		const startAngle = rotation;
		const endAngle = startAngle + circumference;
		const startX = Math.cos(startAngle);
		const startY = Math.sin(startAngle);
		const endX = Math.cos(endAngle);
		const endY = Math.sin(endAngle);
		const calcMax = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? 1 : Math.max(a, a * cutout, b, b * cutout);
		const calcMin = (angle, a, b) => _angleBetween(angle, startAngle, endAngle, true) ? -1 : Math.min(a, a * cutout, b, b * cutout);
		const maxX = calcMax(0, startX, endX);
		const maxY = calcMax(HALF_PI, startY, endY);
		const minX = calcMin(PI, startX, endX);
		const minY = calcMin(PI + HALF_PI, startY, endY);
		ratioX = (maxX - minX) / 2;
		ratioY = (maxY - minY) / 2;
		offsetX = -(maxX + minX) / 2;
		offsetY = -(maxY + minY) / 2;
	}
	return {
		ratioX,
		ratioY,
		offsetX,
		offsetY
	};
}
var DoughnutController = class extends DatasetController {
	static id = "doughnut";
	static defaults = {
		datasetElementType: false,
		dataElementType: "arc",
		animation: {
			animateRotate: true,
			animateScale: false
		},
		animations: { numbers: {
			type: "number",
			properties: [
				"circumference",
				"endAngle",
				"innerRadius",
				"outerRadius",
				"startAngle",
				"x",
				"y",
				"offset",
				"borderWidth",
				"spacing"
			]
		} },
		cutout: "50%",
		rotation: 0,
		circumference: 360,
		radius: "100%",
		spacing: 0,
		indexAxis: "r"
	};
	static descriptors = {
		_scriptable: (name) => name !== "spacing",
		_indexable: (name) => name !== "spacing" && !name.startsWith("borderDash") && !name.startsWith("hoverBorderDash")
	};
	static overrides = {
		aspectRatio: 1,
		plugins: { legend: {
			labels: { generateLabels(chart) {
				const data = chart.data;
				if (data.labels.length && data.datasets.length) {
					const { labels: { pointStyle, color } } = chart.legend.options;
					return data.labels.map((label, i) => {
						const style = chart.getDatasetMeta(0).controller.getStyle(i);
						return {
							text: label,
							fillStyle: style.backgroundColor,
							strokeStyle: style.borderColor,
							fontColor: color,
							lineWidth: style.borderWidth,
							pointStyle,
							hidden: !chart.getDataVisibility(i),
							index: i
						};
					});
				}
				return [];
			} },
			onClick(e, legendItem, legend) {
				legend.chart.toggleDataVisibility(legendItem.index);
				legend.chart.update();
			}
		} }
	};
	constructor(chart, datasetIndex) {
		super(chart, datasetIndex);
		this.enableOptionSharing = true;
		this.innerRadius = void 0;
		this.outerRadius = void 0;
		this.offsetX = void 0;
		this.offsetY = void 0;
	}
	linkScales() {}
	parse(start, count) {
		const data = this.getDataset().data;
		const meta = this._cachedMeta;
		if (this._parsing === false) meta._parsed = data;
		else {
			let getter = (i) => +data[i];
			if (isObject(data[start])) {
				const { key = "value" } = this._parsing;
				getter = (i) => +resolveObjectKey(data[i], key);
			}
			let i, ilen;
			for (i = start, ilen = start + count; i < ilen; ++i) meta._parsed[i] = getter(i);
		}
	}
	_getRotation() {
		return toRadians(this.options.rotation - 90);
	}
	_getCircumference() {
		return toRadians(this.options.circumference);
	}
	_getRotationExtents() {
		let min = TAU;
		let max = -TAU;
		for (let i = 0; i < this.chart.data.datasets.length; ++i) if (this.chart.isDatasetVisible(i) && this.chart.getDatasetMeta(i).type === this._type) {
			const controller = this.chart.getDatasetMeta(i).controller;
			const rotation = controller._getRotation();
			const circumference = controller._getCircumference();
			min = Math.min(min, rotation);
			max = Math.max(max, rotation + circumference);
		}
		return {
			rotation: min,
			circumference: max - min
		};
	}
	update(mode) {
		const { chartArea } = this.chart;
		const meta = this._cachedMeta;
		const arcs = meta.data;
		const spacing = this.getMaxBorderWidth() + this.getMaxOffset(arcs) + this.options.spacing;
		const maxSize = Math.max((Math.min(chartArea.width, chartArea.height) - spacing) / 2, 0);
		const cutout = Math.min(toPercentage(this.options.cutout, maxSize), 1);
		const chartWeight = this._getRingWeight(this.index);
		const { circumference, rotation } = this._getRotationExtents();
		const { ratioX, ratioY, offsetX, offsetY } = getRatioAndOffset(rotation, circumference, cutout);
		const maxWidth = (chartArea.width - spacing) / ratioX;
		const maxHeight = (chartArea.height - spacing) / ratioY;
		const maxRadius = Math.max(Math.min(maxWidth, maxHeight) / 2, 0);
		const outerRadius = toDimension(this.options.radius, maxRadius);
		const radiusLength = (outerRadius - Math.max(outerRadius * cutout, 0)) / this._getVisibleDatasetWeightTotal();
		this.offsetX = offsetX * outerRadius;
		this.offsetY = offsetY * outerRadius;
		meta.total = this.calculateTotal();
		this.outerRadius = outerRadius - radiusLength * this._getRingWeightOffset(this.index);
		this.innerRadius = Math.max(this.outerRadius - radiusLength * chartWeight, 0);
		this.updateElements(arcs, 0, arcs.length, mode);
	}
	_circumference(i, reset) {
		const opts = this.options;
		const meta = this._cachedMeta;
		const circumference = this._getCircumference();
		if (reset && opts.animation.animateRotate || !this.chart.getDataVisibility(i) || meta._parsed[i] === null || meta.data[i].hidden) return 0;
		return this.calculateCircumference(meta._parsed[i] * circumference / TAU);
	}
	updateElements(arcs, start, count, mode) {
		const reset = mode === "reset";
		const chart = this.chart;
		const chartArea = chart.chartArea;
		const animationOpts = chart.options.animation;
		const centerX = (chartArea.left + chartArea.right) / 2;
		const centerY = (chartArea.top + chartArea.bottom) / 2;
		const animateScale = reset && animationOpts.animateScale;
		const innerRadius = animateScale ? 0 : this.innerRadius;
		const outerRadius = animateScale ? 0 : this.outerRadius;
		const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
		let startAngle = this._getRotation();
		let i;
		for (i = 0; i < start; ++i) startAngle += this._circumference(i, reset);
		for (i = start; i < start + count; ++i) {
			const circumference = this._circumference(i, reset);
			const arc = arcs[i];
			const properties = {
				x: centerX + this.offsetX,
				y: centerY + this.offsetY,
				startAngle,
				endAngle: startAngle + circumference,
				circumference,
				outerRadius,
				innerRadius
			};
			if (includeOptions) properties.options = sharedOptions || this.resolveDataElementOptions(i, arc.active ? "active" : mode);
			startAngle += circumference;
			this.updateElement(arc, i, properties, mode);
		}
	}
	calculateTotal() {
		const meta = this._cachedMeta;
		const metaData = meta.data;
		let total = 0;
		let i;
		for (i = 0; i < metaData.length; i++) {
			const value = meta._parsed[i];
			if (value !== null && !isNaN(value) && this.chart.getDataVisibility(i) && !metaData[i].hidden) total += Math.abs(value);
		}
		return total;
	}
	calculateCircumference(value) {
		const total = this._cachedMeta.total;
		if (total > 0 && !isNaN(value)) return TAU * (Math.abs(value) / total);
		return 0;
	}
	getLabelAndValue(index) {
		const meta = this._cachedMeta;
		const chart = this.chart;
		const labels = chart.data.labels || [];
		const value = formatNumber$1(meta._parsed[index], chart.options.locale);
		return {
			label: labels[index] || "",
			value
		};
	}
	getMaxBorderWidth(arcs) {
		let max = 0;
		const chart = this.chart;
		let i, ilen, meta, controller, options;
		if (!arcs) {
			for (i = 0, ilen = chart.data.datasets.length; i < ilen; ++i) if (chart.isDatasetVisible(i)) {
				meta = chart.getDatasetMeta(i);
				arcs = meta.data;
				controller = meta.controller;
				break;
			}
		}
		if (!arcs) return 0;
		for (i = 0, ilen = arcs.length; i < ilen; ++i) {
			options = controller.resolveDataElementOptions(i);
			if (options.borderAlign !== "inner") max = Math.max(max, options.borderWidth || 0, options.hoverBorderWidth || 0);
		}
		return max;
	}
	getMaxOffset(arcs) {
		let max = 0;
		for (let i = 0, ilen = arcs.length; i < ilen; ++i) {
			const options = this.resolveDataElementOptions(i);
			max = Math.max(max, options.offset || 0, options.hoverOffset || 0);
		}
		return max;
	}
	_getRingWeightOffset(datasetIndex) {
		let ringWeightOffset = 0;
		for (let i = 0; i < datasetIndex; ++i) if (this.chart.isDatasetVisible(i)) ringWeightOffset += this._getRingWeight(i);
		return ringWeightOffset;
	}
	_getRingWeight(datasetIndex) {
		return Math.max(valueOrDefault(this.chart.data.datasets[datasetIndex].weight, 1), 0);
	}
	_getVisibleDatasetWeightTotal() {
		return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
	}
};
var LineController = class extends DatasetController {
	static id = "line";
	static defaults = {
		datasetElementType: "line",
		dataElementType: "point",
		showLine: true,
		spanGaps: false
	};
	static overrides = { scales: {
		_index_: { type: "category" },
		_value_: { type: "linear" }
	} };
	initialize() {
		this.enableOptionSharing = true;
		this.supportsDecimation = true;
		super.initialize();
	}
	update(mode) {
		const meta = this._cachedMeta;
		const { dataset: line, data: points = [], _dataset } = meta;
		const animationsDisabled = this.chart._animationsDisabled;
		let { start, count } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
		this._drawStart = start;
		this._drawCount = count;
		if (_scaleRangesChanged(meta)) {
			start = 0;
			count = points.length;
		}
		line._chart = this.chart;
		line._datasetIndex = this.index;
		line._decimated = !!_dataset._decimated;
		line.points = points;
		const options = this.resolveDatasetElementOptions(mode);
		if (!this.options.showLine) options.borderWidth = 0;
		options.segment = this.options.segment;
		this.updateElement(line, void 0, {
			animated: !animationsDisabled,
			options
		}, mode);
		this.updateElements(points, start, count, mode);
	}
	updateElements(points, start, count, mode) {
		const reset = mode === "reset";
		const { iScale, vScale, _stacked, _dataset } = this._cachedMeta;
		const { sharedOptions, includeOptions } = this._getSharedOptions(start, mode);
		const iAxis = iScale.axis;
		const vAxis = vScale.axis;
		const { spanGaps, segment } = this.options;
		const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
		const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
		const end = start + count;
		const pointsCount = points.length;
		let prevParsed = start > 0 && this.getParsed(start - 1);
		for (let i = 0; i < pointsCount; ++i) {
			const point = points[i];
			const properties = directUpdate ? point : {};
			if (i < start || i >= end) {
				properties.skip = true;
				continue;
			}
			const parsed = this.getParsed(i);
			const nullData = isNullOrUndef(parsed[vAxis]);
			const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
			const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
			properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
			properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
			if (segment) {
				properties.parsed = parsed;
				properties.raw = _dataset.data[i];
			}
			if (includeOptions) properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
			if (!directUpdate) this.updateElement(point, i, properties, mode);
			prevParsed = parsed;
		}
	}
	getMaxOverflow() {
		const meta = this._cachedMeta;
		const dataset = meta.dataset;
		const border = dataset.options && dataset.options.borderWidth || 0;
		const data = meta.data || [];
		if (!data.length) return border;
		const firstPoint = data[0].size(this.resolveDataElementOptions(0));
		const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
		return Math.max(border, firstPoint, lastPoint) / 2;
	}
	draw() {
		const meta = this._cachedMeta;
		meta.dataset.updateControlPoints(this.chart.chartArea, meta.iScale.axis);
		super.draw();
	}
};
var PolarAreaController = class extends DatasetController {
	static id = "polarArea";
	static defaults = {
		dataElementType: "arc",
		animation: {
			animateRotate: true,
			animateScale: true
		},
		animations: { numbers: {
			type: "number",
			properties: [
				"x",
				"y",
				"startAngle",
				"endAngle",
				"innerRadius",
				"outerRadius"
			]
		} },
		indexAxis: "r",
		startAngle: 0
	};
	static overrides = {
		aspectRatio: 1,
		plugins: { legend: {
			labels: { generateLabels(chart) {
				const data = chart.data;
				if (data.labels.length && data.datasets.length) {
					const { labels: { pointStyle, color } } = chart.legend.options;
					return data.labels.map((label, i) => {
						const style = chart.getDatasetMeta(0).controller.getStyle(i);
						return {
							text: label,
							fillStyle: style.backgroundColor,
							strokeStyle: style.borderColor,
							fontColor: color,
							lineWidth: style.borderWidth,
							pointStyle,
							hidden: !chart.getDataVisibility(i),
							index: i
						};
					});
				}
				return [];
			} },
			onClick(e, legendItem, legend) {
				legend.chart.toggleDataVisibility(legendItem.index);
				legend.chart.update();
			}
		} },
		scales: { r: {
			type: "radialLinear",
			angleLines: { display: false },
			beginAtZero: true,
			grid: { circular: true },
			pointLabels: { display: false },
			startAngle: 0
		} }
	};
	constructor(chart, datasetIndex) {
		super(chart, datasetIndex);
		this.innerRadius = void 0;
		this.outerRadius = void 0;
	}
	getLabelAndValue(index) {
		const meta = this._cachedMeta;
		const chart = this.chart;
		const labels = chart.data.labels || [];
		const value = formatNumber$1(meta._parsed[index].r, chart.options.locale);
		return {
			label: labels[index] || "",
			value
		};
	}
	parseObjectData(meta, data, start, count) {
		return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
	}
	update(mode) {
		const arcs = this._cachedMeta.data;
		this._updateRadius();
		this.updateElements(arcs, 0, arcs.length, mode);
	}
	getMinMax() {
		const meta = this._cachedMeta;
		const range = {
			min: Number.POSITIVE_INFINITY,
			max: Number.NEGATIVE_INFINITY
		};
		meta.data.forEach((element, index) => {
			const parsed = this.getParsed(index).r;
			if (!isNaN(parsed) && this.chart.getDataVisibility(index)) {
				if (parsed < range.min) range.min = parsed;
				if (parsed > range.max) range.max = parsed;
			}
		});
		return range;
	}
	_updateRadius() {
		const chart = this.chart;
		const chartArea = chart.chartArea;
		const opts = chart.options;
		const minSize = Math.min(chartArea.right - chartArea.left, chartArea.bottom - chartArea.top);
		const outerRadius = Math.max(minSize / 2, 0);
		const radiusLength = (outerRadius - Math.max(opts.cutoutPercentage ? outerRadius / 100 * opts.cutoutPercentage : 1, 0)) / chart.getVisibleDatasetCount();
		this.outerRadius = outerRadius - radiusLength * this.index;
		this.innerRadius = this.outerRadius - radiusLength;
	}
	updateElements(arcs, start, count, mode) {
		const reset = mode === "reset";
		const chart = this.chart;
		const animationOpts = chart.options.animation;
		const scale = this._cachedMeta.rScale;
		const centerX = scale.xCenter;
		const centerY = scale.yCenter;
		const datasetStartAngle = scale.getIndexAngle(0) - .5 * PI;
		let angle = datasetStartAngle;
		let i;
		const defaultAngle = 360 / this.countVisibleElements();
		for (i = 0; i < start; ++i) angle += this._computeAngle(i, mode, defaultAngle);
		for (i = start; i < start + count; i++) {
			const arc = arcs[i];
			let startAngle = angle;
			let endAngle = angle + this._computeAngle(i, mode, defaultAngle);
			let outerRadius = chart.getDataVisibility(i) ? scale.getDistanceFromCenterForValue(this.getParsed(i).r) : 0;
			angle = endAngle;
			if (reset) {
				if (animationOpts.animateScale) outerRadius = 0;
				if (animationOpts.animateRotate) startAngle = endAngle = datasetStartAngle;
			}
			const properties = {
				x: centerX,
				y: centerY,
				innerRadius: 0,
				outerRadius,
				startAngle,
				endAngle,
				options: this.resolveDataElementOptions(i, arc.active ? "active" : mode)
			};
			this.updateElement(arc, i, properties, mode);
		}
	}
	countVisibleElements() {
		const meta = this._cachedMeta;
		let count = 0;
		meta.data.forEach((element, index) => {
			if (!isNaN(this.getParsed(index).r) && this.chart.getDataVisibility(index)) count++;
		});
		return count;
	}
	_computeAngle(index, mode, defaultAngle) {
		return this.chart.getDataVisibility(index) ? toRadians(this.resolveDataElementOptions(index, mode).angle || defaultAngle) : 0;
	}
};
var PieController = class extends DoughnutController {
	static id = "pie";
	static defaults = {
		cutout: 0,
		rotation: 0,
		circumference: 360,
		radius: "100%"
	};
};
var RadarController = class extends DatasetController {
	static id = "radar";
	static defaults = {
		datasetElementType: "line",
		dataElementType: "point",
		indexAxis: "r",
		showLine: true,
		elements: { line: { fill: "start" } }
	};
	static overrides = {
		aspectRatio: 1,
		scales: { r: { type: "radialLinear" } }
	};
	getLabelAndValue(index) {
		const vScale = this._cachedMeta.vScale;
		const parsed = this.getParsed(index);
		return {
			label: vScale.getLabels()[index],
			value: "" + vScale.getLabelForValue(parsed[vScale.axis])
		};
	}
	parseObjectData(meta, data, start, count) {
		return _parseObjectDataRadialScale.bind(this)(meta, data, start, count);
	}
	update(mode) {
		const meta = this._cachedMeta;
		const line = meta.dataset;
		const points = meta.data || [];
		const labels = meta.iScale.getLabels();
		line.points = points;
		if (mode !== "resize") {
			const options = this.resolveDatasetElementOptions(mode);
			if (!this.options.showLine) options.borderWidth = 0;
			const properties = {
				_loop: true,
				_fullLoop: labels.length === points.length,
				options
			};
			this.updateElement(line, void 0, properties, mode);
		}
		this.updateElements(points, 0, points.length, mode);
	}
	updateElements(points, start, count, mode) {
		const scale = this._cachedMeta.rScale;
		const reset = mode === "reset";
		for (let i = start; i < start + count; i++) {
			const point = points[i];
			const options = this.resolveDataElementOptions(i, point.active ? "active" : mode);
			const pointPosition = scale.getPointPositionForValue(i, this.getParsed(i).r);
			const x = reset ? scale.xCenter : pointPosition.x;
			const y = reset ? scale.yCenter : pointPosition.y;
			const properties = {
				x,
				y,
				angle: pointPosition.angle,
				skip: isNaN(x) || isNaN(y),
				options
			};
			this.updateElement(point, i, properties, mode);
		}
	}
};
var ScatterController = class extends DatasetController {
	static id = "scatter";
	static defaults = {
		datasetElementType: false,
		dataElementType: "point",
		showLine: false,
		fill: false
	};
	static overrides = {
		interaction: { mode: "point" },
		scales: {
			x: { type: "linear" },
			y: { type: "linear" }
		}
	};
	getLabelAndValue(index) {
		const meta = this._cachedMeta;
		const labels = this.chart.data.labels || [];
		const { xScale, yScale } = meta;
		const parsed = this.getParsed(index);
		const x = xScale.getLabelForValue(parsed.x);
		const y = yScale.getLabelForValue(parsed.y);
		return {
			label: labels[index] || "",
			value: "(" + x + ", " + y + ")"
		};
	}
	update(mode) {
		const meta = this._cachedMeta;
		const { data: points = [] } = meta;
		const animationsDisabled = this.chart._animationsDisabled;
		let { start, count } = _getStartAndCountOfVisiblePoints(meta, points, animationsDisabled);
		this._drawStart = start;
		this._drawCount = count;
		if (_scaleRangesChanged(meta)) {
			start = 0;
			count = points.length;
		}
		if (this.options.showLine) {
			if (!this.datasetElementType) this.addElements();
			const { dataset: line, _dataset } = meta;
			line._chart = this.chart;
			line._datasetIndex = this.index;
			line._decimated = !!_dataset._decimated;
			line.points = points;
			const options = this.resolveDatasetElementOptions(mode);
			options.segment = this.options.segment;
			this.updateElement(line, void 0, {
				animated: !animationsDisabled,
				options
			}, mode);
		} else if (this.datasetElementType) {
			delete meta.dataset;
			this.datasetElementType = false;
		}
		this.updateElements(points, start, count, mode);
	}
	addElements() {
		const { showLine } = this.options;
		if (!this.datasetElementType && showLine) this.datasetElementType = this.chart.registry.getElement("line");
		super.addElements();
	}
	updateElements(points, start, count, mode) {
		const reset = mode === "reset";
		const { iScale, vScale, _stacked, _dataset } = this._cachedMeta;
		const firstOpts = this.resolveDataElementOptions(start, mode);
		const sharedOptions = this.getSharedOptions(firstOpts);
		const includeOptions = this.includeOptions(mode, sharedOptions);
		const iAxis = iScale.axis;
		const vAxis = vScale.axis;
		const { spanGaps, segment } = this.options;
		const maxGapLength = isNumber(spanGaps) ? spanGaps : Number.POSITIVE_INFINITY;
		const directUpdate = this.chart._animationsDisabled || reset || mode === "none";
		let prevParsed = start > 0 && this.getParsed(start - 1);
		for (let i = start; i < start + count; ++i) {
			const point = points[i];
			const parsed = this.getParsed(i);
			const properties = directUpdate ? point : {};
			const nullData = isNullOrUndef(parsed[vAxis]);
			const iPixel = properties[iAxis] = iScale.getPixelForValue(parsed[iAxis], i);
			const vPixel = properties[vAxis] = reset || nullData ? vScale.getBasePixel() : vScale.getPixelForValue(_stacked ? this.applyStack(vScale, parsed, _stacked) : parsed[vAxis], i);
			properties.skip = isNaN(iPixel) || isNaN(vPixel) || nullData;
			properties.stop = i > 0 && Math.abs(parsed[iAxis] - prevParsed[iAxis]) > maxGapLength;
			if (segment) {
				properties.parsed = parsed;
				properties.raw = _dataset.data[i];
			}
			if (includeOptions) properties.options = sharedOptions || this.resolveDataElementOptions(i, point.active ? "active" : mode);
			if (!directUpdate) this.updateElement(point, i, properties, mode);
			prevParsed = parsed;
		}
		this.updateSharedOptions(sharedOptions, mode, firstOpts);
	}
	getMaxOverflow() {
		const meta = this._cachedMeta;
		const data = meta.data || [];
		if (!this.options.showLine) {
			let max = 0;
			for (let i = data.length - 1; i >= 0; --i) max = Math.max(max, data[i].size(this.resolveDataElementOptions(i)) / 2);
			return max > 0 && max;
		}
		const dataset = meta.dataset;
		const border = dataset.options && dataset.options.borderWidth || 0;
		if (!data.length) return border;
		const firstPoint = data[0].size(this.resolveDataElementOptions(0));
		const lastPoint = data[data.length - 1].size(this.resolveDataElementOptions(data.length - 1));
		return Math.max(border, firstPoint, lastPoint) / 2;
	}
};
var controllers = Object.freeze({
	__proto__: null,
	BarController,
	BubbleController,
	DoughnutController,
	LineController,
	PieController,
	PolarAreaController,
	RadarController,
	ScatterController
});
function abstract() {
	throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
}
var adapters = { _date: class DateAdapterBase {
	static override(members) {
		Object.assign(DateAdapterBase.prototype, members);
	}
	options;
	constructor(options) {
		this.options = options || {};
	}
	init() {}
	formats() {
		return abstract();
	}
	parse() {
		return abstract();
	}
	format() {
		return abstract();
	}
	add() {
		return abstract();
	}
	diff() {
		return abstract();
	}
	startOf() {
		return abstract();
	}
	endOf() {
		return abstract();
	}
} };
function binarySearch(metaset, axis, value, intersect) {
	const { controller, data, _sorted } = metaset;
	const iScale = controller._cachedMeta.iScale;
	if (iScale && axis === iScale.axis && axis !== "r" && _sorted && data.length) {
		const lookupMethod = iScale._reversePixels ? _rlookupByKey : _lookupByKey;
		if (!intersect) return lookupMethod(data, axis, value);
		else if (controller._sharedOptions) {
			const el = data[0];
			const range = typeof el.getRange === "function" && el.getRange(axis);
			if (range) {
				const start = lookupMethod(data, axis, value - range);
				const end = lookupMethod(data, axis, value + range);
				return {
					lo: start.lo,
					hi: end.hi
				};
			}
		}
	}
	return {
		lo: 0,
		hi: data.length - 1
	};
}
function evaluateInteractionItems(chart, axis, position, handler, intersect) {
	const metasets = chart.getSortedVisibleDatasetMetas();
	const value = position[axis];
	for (let i = 0, ilen = metasets.length; i < ilen; ++i) {
		const { index, data } = metasets[i];
		const { lo, hi } = binarySearch(metasets[i], axis, value, intersect);
		for (let j = lo; j <= hi; ++j) {
			const element = data[j];
			if (!element.skip) handler(element, index, j);
		}
	}
}
function getDistanceMetricForAxis(axis) {
	const useX = axis.indexOf("x") !== -1;
	const useY = axis.indexOf("y") !== -1;
	return function(pt1, pt2) {
		const deltaX = useX ? Math.abs(pt1.x - pt2.x) : 0;
		const deltaY = useY ? Math.abs(pt1.y - pt2.y) : 0;
		return Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
	};
}
function getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) {
	const items = [];
	if (!includeInvisible && !chart.isPointInArea(position)) return items;
	const evaluationFunc = function(element, datasetIndex, index) {
		if (!includeInvisible && !_isPointInArea(element, chart.chartArea, 0)) return;
		if (element.inRange(position.x, position.y, useFinalPosition)) items.push({
			element,
			datasetIndex,
			index
		});
	};
	evaluateInteractionItems(chart, axis, position, evaluationFunc, true);
	return items;
}
function getNearestRadialItems(chart, position, axis, useFinalPosition) {
	let items = [];
	function evaluationFunc(element, datasetIndex, index) {
		const { startAngle, endAngle } = element.getProps(["startAngle", "endAngle"], useFinalPosition);
		const { angle } = getAngleFromPoint(element, {
			x: position.x,
			y: position.y
		});
		if (_angleBetween(angle, startAngle, endAngle)) items.push({
			element,
			datasetIndex,
			index
		});
	}
	evaluateInteractionItems(chart, axis, position, evaluationFunc);
	return items;
}
function getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
	let items = [];
	const distanceMetric = getDistanceMetricForAxis(axis);
	let minDistance = Number.POSITIVE_INFINITY;
	function evaluationFunc(element, datasetIndex, index) {
		const inRange = element.inRange(position.x, position.y, useFinalPosition);
		if (intersect && !inRange) return;
		const center = element.getCenterPoint(useFinalPosition);
		if (!(!!includeInvisible || chart.isPointInArea(center)) && !inRange) return;
		const distance = distanceMetric(position, center);
		if (distance < minDistance) {
			items = [{
				element,
				datasetIndex,
				index
			}];
			minDistance = distance;
		} else if (distance === minDistance) items.push({
			element,
			datasetIndex,
			index
		});
	}
	evaluateInteractionItems(chart, axis, position, evaluationFunc);
	return items;
}
function getNearestItems(chart, position, axis, intersect, useFinalPosition, includeInvisible) {
	if (!includeInvisible && !chart.isPointInArea(position)) return [];
	return axis === "r" && !intersect ? getNearestRadialItems(chart, position, axis, useFinalPosition) : getNearestCartesianItems(chart, position, axis, intersect, useFinalPosition, includeInvisible);
}
function getAxisItems(chart, position, axis, intersect, useFinalPosition) {
	const items = [];
	const rangeMethod = axis === "x" ? "inXRange" : "inYRange";
	let intersectsItem = false;
	evaluateInteractionItems(chart, axis, position, (element, datasetIndex, index) => {
		if (element[rangeMethod](position[axis], useFinalPosition)) {
			items.push({
				element,
				datasetIndex,
				index
			});
			intersectsItem = intersectsItem || element.inRange(position.x, position.y, useFinalPosition);
		}
	});
	if (intersect && !intersectsItem) return [];
	return items;
}
var Interaction = {
	evaluateInteractionItems,
	modes: {
		index(chart, e, options, useFinalPosition) {
			const position = getRelativePosition(e, chart);
			const axis = options.axis || "x";
			const includeInvisible = options.includeInvisible || false;
			const items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
			const elements = [];
			if (!items.length) return [];
			chart.getSortedVisibleDatasetMetas().forEach((meta) => {
				const index = items[0].index;
				const element = meta.data[index];
				if (element && !element.skip) elements.push({
					element,
					datasetIndex: meta.index,
					index
				});
			});
			return elements;
		},
		dataset(chart, e, options, useFinalPosition) {
			const position = getRelativePosition(e, chart);
			const axis = options.axis || "xy";
			const includeInvisible = options.includeInvisible || false;
			let items = options.intersect ? getIntersectItems(chart, position, axis, useFinalPosition, includeInvisible) : getNearestItems(chart, position, axis, false, useFinalPosition, includeInvisible);
			if (items.length > 0) {
				const datasetIndex = items[0].datasetIndex;
				const data = chart.getDatasetMeta(datasetIndex).data;
				items = [];
				for (let i = 0; i < data.length; ++i) items.push({
					element: data[i],
					datasetIndex,
					index: i
				});
			}
			return items;
		},
		point(chart, e, options, useFinalPosition) {
			return getIntersectItems(chart, getRelativePosition(e, chart), options.axis || "xy", useFinalPosition, options.includeInvisible || false);
		},
		nearest(chart, e, options, useFinalPosition) {
			const position = getRelativePosition(e, chart);
			const axis = options.axis || "xy";
			const includeInvisible = options.includeInvisible || false;
			return getNearestItems(chart, position, axis, options.intersect, useFinalPosition, includeInvisible);
		},
		x(chart, e, options, useFinalPosition) {
			return getAxisItems(chart, getRelativePosition(e, chart), "x", options.intersect, useFinalPosition);
		},
		y(chart, e, options, useFinalPosition) {
			return getAxisItems(chart, getRelativePosition(e, chart), "y", options.intersect, useFinalPosition);
		}
	}
};
const STATIC_POSITIONS = [
	"left",
	"top",
	"right",
	"bottom"
];
function filterByPosition(array, position) {
	return array.filter((v) => v.pos === position);
}
function filterDynamicPositionByAxis(array, axis) {
	return array.filter((v) => STATIC_POSITIONS.indexOf(v.pos) === -1 && v.box.axis === axis);
}
function sortByWeight(array, reverse) {
	return array.sort((a, b) => {
		const v0 = reverse ? b : a;
		const v1 = reverse ? a : b;
		return v0.weight === v1.weight ? v0.index - v1.index : v0.weight - v1.weight;
	});
}
function wrapBoxes(boxes) {
	const layoutBoxes = [];
	let i, ilen, box, pos, stack, stackWeight;
	for (i = 0, ilen = (boxes || []).length; i < ilen; ++i) {
		box = boxes[i];
		({position: pos, options: {stack, stackWeight = 1}} = box);
		layoutBoxes.push({
			index: i,
			box,
			pos,
			horizontal: box.isHorizontal(),
			weight: box.weight,
			stack: stack && pos + stack,
			stackWeight
		});
	}
	return layoutBoxes;
}
function buildStacks(layouts) {
	const stacks = {};
	for (const wrap of layouts) {
		const { stack, pos, stackWeight } = wrap;
		if (!stack || !STATIC_POSITIONS.includes(pos)) continue;
		const _stack = stacks[stack] || (stacks[stack] = {
			count: 0,
			placed: 0,
			weight: 0,
			size: 0
		});
		_stack.count++;
		_stack.weight += stackWeight;
	}
	return stacks;
}
function setLayoutDims(layouts, params) {
	const stacks = buildStacks(layouts);
	const { vBoxMaxWidth, hBoxMaxHeight } = params;
	let i, ilen, layout;
	for (i = 0, ilen = layouts.length; i < ilen; ++i) {
		layout = layouts[i];
		const { fullSize } = layout.box;
		const stack = stacks[layout.stack];
		const factor = stack && layout.stackWeight / stack.weight;
		if (layout.horizontal) {
			layout.width = factor ? factor * vBoxMaxWidth : fullSize && params.availableWidth;
			layout.height = hBoxMaxHeight;
		} else {
			layout.width = vBoxMaxWidth;
			layout.height = factor ? factor * hBoxMaxHeight : fullSize && params.availableHeight;
		}
	}
	return stacks;
}
function buildLayoutBoxes(boxes) {
	const layoutBoxes = wrapBoxes(boxes);
	const fullSize = sortByWeight(layoutBoxes.filter((wrap) => wrap.box.fullSize), true);
	const left = sortByWeight(filterByPosition(layoutBoxes, "left"), true);
	const right = sortByWeight(filterByPosition(layoutBoxes, "right"));
	const top = sortByWeight(filterByPosition(layoutBoxes, "top"), true);
	const bottom = sortByWeight(filterByPosition(layoutBoxes, "bottom"));
	const centerHorizontal = filterDynamicPositionByAxis(layoutBoxes, "x");
	const centerVertical = filterDynamicPositionByAxis(layoutBoxes, "y");
	return {
		fullSize,
		leftAndTop: left.concat(top),
		rightAndBottom: right.concat(centerVertical).concat(bottom).concat(centerHorizontal),
		chartArea: filterByPosition(layoutBoxes, "chartArea"),
		vertical: left.concat(right).concat(centerVertical),
		horizontal: top.concat(bottom).concat(centerHorizontal)
	};
}
function getCombinedMax(maxPadding, chartArea, a, b) {
	return Math.max(maxPadding[a], chartArea[a]) + Math.max(maxPadding[b], chartArea[b]);
}
function updateMaxPadding(maxPadding, boxPadding) {
	maxPadding.top = Math.max(maxPadding.top, boxPadding.top);
	maxPadding.left = Math.max(maxPadding.left, boxPadding.left);
	maxPadding.bottom = Math.max(maxPadding.bottom, boxPadding.bottom);
	maxPadding.right = Math.max(maxPadding.right, boxPadding.right);
}
function updateDims(chartArea, params, layout, stacks) {
	const { pos, box } = layout;
	const maxPadding = chartArea.maxPadding;
	if (!isObject(pos)) {
		if (layout.size) chartArea[pos] -= layout.size;
		const stack = stacks[layout.stack] || {
			size: 0,
			count: 1
		};
		stack.size = Math.max(stack.size, layout.horizontal ? box.height : box.width);
		layout.size = stack.size / stack.count;
		chartArea[pos] += layout.size;
	}
	if (box.getPadding) updateMaxPadding(maxPadding, box.getPadding());
	const newWidth = Math.max(0, params.outerWidth - getCombinedMax(maxPadding, chartArea, "left", "right"));
	const newHeight = Math.max(0, params.outerHeight - getCombinedMax(maxPadding, chartArea, "top", "bottom"));
	const widthChanged = newWidth !== chartArea.w;
	const heightChanged = newHeight !== chartArea.h;
	chartArea.w = newWidth;
	chartArea.h = newHeight;
	return layout.horizontal ? {
		same: widthChanged,
		other: heightChanged
	} : {
		same: heightChanged,
		other: widthChanged
	};
}
function handleMaxPadding(chartArea) {
	const maxPadding = chartArea.maxPadding;
	function updatePos(pos) {
		const change = Math.max(maxPadding[pos] - chartArea[pos], 0);
		chartArea[pos] += change;
		return change;
	}
	chartArea.y += updatePos("top");
	chartArea.x += updatePos("left");
	updatePos("right");
	updatePos("bottom");
}
function getMargins(horizontal, chartArea) {
	const maxPadding = chartArea.maxPadding;
	function marginForPositions(positions) {
		const margin = {
			left: 0,
			top: 0,
			right: 0,
			bottom: 0
		};
		positions.forEach((pos) => {
			margin[pos] = Math.max(chartArea[pos], maxPadding[pos]);
		});
		return margin;
	}
	return horizontal ? marginForPositions(["left", "right"]) : marginForPositions(["top", "bottom"]);
}
function fitBoxes(boxes, chartArea, params, stacks) {
	const refitBoxes = [];
	let i, ilen, layout, box, refit, changed;
	for (i = 0, ilen = boxes.length, refit = 0; i < ilen; ++i) {
		layout = boxes[i];
		box = layout.box;
		box.update(layout.width || chartArea.w, layout.height || chartArea.h, getMargins(layout.horizontal, chartArea));
		const { same, other } = updateDims(chartArea, params, layout, stacks);
		refit |= same && refitBoxes.length;
		changed = changed || other;
		if (!box.fullSize) refitBoxes.push(layout);
	}
	return refit && fitBoxes(refitBoxes, chartArea, params, stacks) || changed;
}
function setBoxDims(box, left, top, width, height) {
	box.top = top;
	box.left = left;
	box.right = left + width;
	box.bottom = top + height;
	box.width = width;
	box.height = height;
}
function placeBoxes(boxes, chartArea, params, stacks) {
	const userPadding = params.padding;
	let { x, y } = chartArea;
	for (const layout of boxes) {
		const box = layout.box;
		const stack = stacks[layout.stack] || {
			count: 1,
			placed: 0,
			weight: 1
		};
		const weight = layout.stackWeight / stack.weight || 1;
		if (layout.horizontal) {
			const width = chartArea.w * weight;
			const height = stack.size || box.height;
			if (defined(stack.start)) y = stack.start;
			if (box.fullSize) setBoxDims(box, userPadding.left, y, params.outerWidth - userPadding.right - userPadding.left, height);
			else setBoxDims(box, chartArea.left + stack.placed, y, width, height);
			stack.start = y;
			stack.placed += width;
			y = box.bottom;
		} else {
			const height = chartArea.h * weight;
			const width = stack.size || box.width;
			if (defined(stack.start)) x = stack.start;
			if (box.fullSize) setBoxDims(box, x, userPadding.top, width, params.outerHeight - userPadding.bottom - userPadding.top);
			else setBoxDims(box, x, chartArea.top + stack.placed, width, height);
			stack.start = x;
			stack.placed += height;
			x = box.right;
		}
	}
	chartArea.x = x;
	chartArea.y = y;
}
var layouts = {
	addBox(chart, item) {
		if (!chart.boxes) chart.boxes = [];
		item.fullSize = item.fullSize || false;
		item.position = item.position || "top";
		item.weight = item.weight || 0;
		item._layers = item._layers || function() {
			return [{
				z: 0,
				draw(chartArea) {
					item.draw(chartArea);
				}
			}];
		};
		chart.boxes.push(item);
	},
	removeBox(chart, layoutItem) {
		const index = chart.boxes ? chart.boxes.indexOf(layoutItem) : -1;
		if (index !== -1) chart.boxes.splice(index, 1);
	},
	configure(chart, item, options) {
		item.fullSize = options.fullSize;
		item.position = options.position;
		item.weight = options.weight;
	},
	update(chart, width, height, minPadding) {
		if (!chart) return;
		const padding = toPadding(chart.options.layout.padding);
		const availableWidth = Math.max(width - padding.width, 0);
		const availableHeight = Math.max(height - padding.height, 0);
		const boxes = buildLayoutBoxes(chart.boxes);
		const verticalBoxes = boxes.vertical;
		const horizontalBoxes = boxes.horizontal;
		each(chart.boxes, (box) => {
			if (typeof box.beforeLayout === "function") box.beforeLayout();
		});
		const visibleVerticalBoxCount = verticalBoxes.reduce((total, wrap) => wrap.box.options && wrap.box.options.display === false ? total : total + 1, 0) || 1;
		const params = Object.freeze({
			outerWidth: width,
			outerHeight: height,
			padding,
			availableWidth,
			availableHeight,
			vBoxMaxWidth: availableWidth / 2 / visibleVerticalBoxCount,
			hBoxMaxHeight: availableHeight / 2
		});
		const maxPadding = Object.assign({}, padding);
		updateMaxPadding(maxPadding, toPadding(minPadding));
		const chartArea = Object.assign({
			maxPadding,
			w: availableWidth,
			h: availableHeight,
			x: padding.left,
			y: padding.top
		}, padding);
		const stacks = setLayoutDims(verticalBoxes.concat(horizontalBoxes), params);
		fitBoxes(boxes.fullSize, chartArea, params, stacks);
		fitBoxes(verticalBoxes, chartArea, params, stacks);
		if (fitBoxes(horizontalBoxes, chartArea, params, stacks)) fitBoxes(verticalBoxes, chartArea, params, stacks);
		handleMaxPadding(chartArea);
		placeBoxes(boxes.leftAndTop, chartArea, params, stacks);
		chartArea.x += chartArea.w;
		chartArea.y += chartArea.h;
		placeBoxes(boxes.rightAndBottom, chartArea, params, stacks);
		chart.chartArea = {
			left: chartArea.left,
			top: chartArea.top,
			right: chartArea.left + chartArea.w,
			bottom: chartArea.top + chartArea.h,
			height: chartArea.h,
			width: chartArea.w
		};
		each(boxes.chartArea, (layout) => {
			const box = layout.box;
			Object.assign(box, chart.chartArea);
			box.update(chartArea.w, chartArea.h, {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			});
		});
	}
};
var BasePlatform = class {
	acquireContext(canvas, aspectRatio) {}
	releaseContext(context) {
		return false;
	}
	addEventListener(chart, type, listener) {}
	removeEventListener(chart, type, listener) {}
	getDevicePixelRatio() {
		return 1;
	}
	getMaximumSize(element, width, height, aspectRatio) {
		width = Math.max(0, width || element.width);
		height = height || element.height;
		return {
			width,
			height: Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height)
		};
	}
	isAttached(canvas) {
		return true;
	}
	updateConfig(config) {}
};
var BasicPlatform = class extends BasePlatform {
	acquireContext(item) {
		return item && item.getContext && item.getContext("2d") || null;
	}
	updateConfig(config) {
		config.options.animation = false;
	}
};
const EXPANDO_KEY = "$chartjs";
const EVENT_TYPES = {
	touchstart: "mousedown",
	touchmove: "mousemove",
	touchend: "mouseup",
	pointerenter: "mouseenter",
	pointerdown: "mousedown",
	pointermove: "mousemove",
	pointerup: "mouseup",
	pointerleave: "mouseout",
	pointerout: "mouseout"
};
const isNullOrEmpty = (value) => value === null || value === "";
function initCanvas(canvas, aspectRatio) {
	const style = canvas.style;
	const renderHeight = canvas.getAttribute("height");
	const renderWidth = canvas.getAttribute("width");
	canvas[EXPANDO_KEY] = { initial: {
		height: renderHeight,
		width: renderWidth,
		style: {
			display: style.display,
			height: style.height,
			width: style.width
		}
	} };
	style.display = style.display || "block";
	style.boxSizing = style.boxSizing || "border-box";
	if (isNullOrEmpty(renderWidth)) {
		const displayWidth = readUsedSize(canvas, "width");
		if (displayWidth !== void 0) canvas.width = displayWidth;
	}
	if (isNullOrEmpty(renderHeight)) if (canvas.style.height === "") canvas.height = canvas.width / (aspectRatio || 2);
	else {
		const displayHeight = readUsedSize(canvas, "height");
		if (displayHeight !== void 0) canvas.height = displayHeight;
	}
	return canvas;
}
const eventListenerOptions = supportsEventListenerOptions ? { passive: true } : false;
function addListener(node, type, listener) {
	node.addEventListener(type, listener, eventListenerOptions);
}
function removeListener(chart, type, listener) {
	chart.canvas.removeEventListener(type, listener, eventListenerOptions);
}
function fromNativeEvent(event, chart) {
	const type = EVENT_TYPES[event.type] || event.type;
	const { x, y } = getRelativePosition(event, chart);
	return {
		type,
		chart,
		native: event,
		x: x !== void 0 ? x : null,
		y: y !== void 0 ? y : null
	};
}
function nodeListContains(nodeList, canvas) {
	for (const node of nodeList) if (node === canvas || node.contains(canvas)) return true;
}
function createAttachObserver(chart, type, listener) {
	const canvas = chart.canvas;
	const observer = new MutationObserver((entries) => {
		let trigger = false;
		for (const entry of entries) {
			trigger = trigger || nodeListContains(entry.addedNodes, canvas);
			trigger = trigger && !nodeListContains(entry.removedNodes, canvas);
		}
		if (trigger) listener();
	});
	observer.observe(document, {
		childList: true,
		subtree: true
	});
	return observer;
}
function createDetachObserver(chart, type, listener) {
	const canvas = chart.canvas;
	const observer = new MutationObserver((entries) => {
		let trigger = false;
		for (const entry of entries) {
			trigger = trigger || nodeListContains(entry.removedNodes, canvas);
			trigger = trigger && !nodeListContains(entry.addedNodes, canvas);
		}
		if (trigger) listener();
	});
	observer.observe(document, {
		childList: true,
		subtree: true
	});
	return observer;
}
const drpListeningCharts = /* @__PURE__ */ new Map();
let oldDevicePixelRatio = 0;
function onWindowResize() {
	const dpr = window.devicePixelRatio;
	if (dpr === oldDevicePixelRatio) return;
	oldDevicePixelRatio = dpr;
	drpListeningCharts.forEach((resize, chart) => {
		if (chart.currentDevicePixelRatio !== dpr) resize();
	});
}
function listenDevicePixelRatioChanges(chart, resize) {
	if (!drpListeningCharts.size) window.addEventListener("resize", onWindowResize);
	drpListeningCharts.set(chart, resize);
}
function unlistenDevicePixelRatioChanges(chart) {
	drpListeningCharts.delete(chart);
	if (!drpListeningCharts.size) window.removeEventListener("resize", onWindowResize);
}
function createResizeObserver(chart, type, listener) {
	const canvas = chart.canvas;
	const container = canvas && _getParentNode(canvas);
	if (!container) return;
	const resize = throttled((width, height) => {
		const w = container.clientWidth;
		listener(width, height);
		if (w < container.clientWidth) listener();
	}, window);
	const observer = new ResizeObserver((entries) => {
		const entry = entries[0];
		const width = entry.contentRect.width;
		const height = entry.contentRect.height;
		if (width === 0 && height === 0) return;
		resize(width, height);
	});
	observer.observe(container);
	listenDevicePixelRatioChanges(chart, resize);
	return observer;
}
function releaseObserver(chart, type, observer) {
	if (observer) observer.disconnect();
	if (type === "resize") unlistenDevicePixelRatioChanges(chart);
}
function createProxyAndListen(chart, type, listener) {
	const canvas = chart.canvas;
	const proxy = throttled((event) => {
		if (chart.ctx !== null) listener(fromNativeEvent(event, chart));
	}, chart);
	addListener(canvas, type, proxy);
	return proxy;
}
var DomPlatform = class extends BasePlatform {
	acquireContext(canvas, aspectRatio) {
		const context = canvas && canvas.getContext && canvas.getContext("2d");
		if (context && context.canvas === canvas) {
			initCanvas(canvas, aspectRatio);
			return context;
		}
		return null;
	}
	releaseContext(context) {
		const canvas = context.canvas;
		if (!canvas[EXPANDO_KEY]) return false;
		const initial = canvas[EXPANDO_KEY].initial;
		["height", "width"].forEach((prop) => {
			const value = initial[prop];
			if (isNullOrUndef(value)) canvas.removeAttribute(prop);
			else canvas.setAttribute(prop, value);
		});
		const style = initial.style || {};
		Object.keys(style).forEach((key) => {
			canvas.style[key] = style[key];
		});
		canvas.width = canvas.width;
		delete canvas[EXPANDO_KEY];
		return true;
	}
	addEventListener(chart, type, listener) {
		this.removeEventListener(chart, type);
		const proxies = chart.$proxies || (chart.$proxies = {});
		proxies[type] = ({
			attach: createAttachObserver,
			detach: createDetachObserver,
			resize: createResizeObserver
		}[type] || createProxyAndListen)(chart, type, listener);
	}
	removeEventListener(chart, type) {
		const proxies = chart.$proxies || (chart.$proxies = {});
		const proxy = proxies[type];
		if (!proxy) return;
		({
			attach: releaseObserver,
			detach: releaseObserver,
			resize: releaseObserver
		}[type] || removeListener)(chart, type, proxy);
		proxies[type] = void 0;
	}
	getDevicePixelRatio() {
		return window.devicePixelRatio;
	}
	getMaximumSize(canvas, width, height, aspectRatio) {
		return getMaximumSize(canvas, width, height, aspectRatio);
	}
	isAttached(canvas) {
		const container = _getParentNode(canvas);
		return !!(container && container.isConnected);
	}
};
function _detectPlatform(canvas) {
	if (!_isDomSupported() || typeof OffscreenCanvas !== "undefined" && canvas instanceof OffscreenCanvas) return BasicPlatform;
	return DomPlatform;
}
var Element = class {
	static defaults = {};
	static defaultRoutes = void 0;
	x;
	y;
	active = false;
	options;
	$animations;
	tooltipPosition(useFinalPosition) {
		const { x, y } = this.getProps(["x", "y"], useFinalPosition);
		return {
			x,
			y
		};
	}
	hasValue() {
		return isNumber(this.x) && isNumber(this.y);
	}
	getProps(props, final) {
		const anims = this.$animations;
		if (!final || !anims) return this;
		const ret = {};
		props.forEach((prop) => {
			ret[prop] = anims[prop] && anims[prop].active() ? anims[prop]._to : this[prop];
		});
		return ret;
	}
};
function autoSkip(scale, ticks) {
	const tickOpts = scale.options.ticks;
	const determinedMaxTicks = determineMaxTicks(scale);
	const ticksLimit = Math.min(tickOpts.maxTicksLimit || determinedMaxTicks, determinedMaxTicks);
	const majorIndices = tickOpts.major.enabled ? getMajorIndices(ticks) : [];
	const numMajorIndices = majorIndices.length;
	const first = majorIndices[0];
	const last = majorIndices[numMajorIndices - 1];
	const newTicks = [];
	if (numMajorIndices > ticksLimit) {
		skipMajors(ticks, newTicks, majorIndices, numMajorIndices / ticksLimit);
		return newTicks;
	}
	const spacing = calculateSpacing(majorIndices, ticks, ticksLimit);
	if (numMajorIndices > 0) {
		let i, ilen;
		const avgMajorSpacing = numMajorIndices > 1 ? Math.round((last - first) / (numMajorIndices - 1)) : null;
		skip(ticks, newTicks, spacing, isNullOrUndef(avgMajorSpacing) ? 0 : first - avgMajorSpacing, first);
		for (i = 0, ilen = numMajorIndices - 1; i < ilen; i++) skip(ticks, newTicks, spacing, majorIndices[i], majorIndices[i + 1]);
		skip(ticks, newTicks, spacing, last, isNullOrUndef(avgMajorSpacing) ? ticks.length : last + avgMajorSpacing);
		return newTicks;
	}
	skip(ticks, newTicks, spacing);
	return newTicks;
}
function determineMaxTicks(scale) {
	const offset = scale.options.offset;
	const tickLength = scale._tickSize();
	const maxScale = scale._length / tickLength + (offset ? 0 : 1);
	const maxChart = scale._maxLength / tickLength;
	return Math.floor(Math.min(maxScale, maxChart));
}
function calculateSpacing(majorIndices, ticks, ticksLimit) {
	const evenMajorSpacing = getEvenSpacing(majorIndices);
	const spacing = ticks.length / ticksLimit;
	if (!evenMajorSpacing) return Math.max(spacing, 1);
	const factors = _factorize(evenMajorSpacing);
	for (let i = 0, ilen = factors.length - 1; i < ilen; i++) {
		const factor = factors[i];
		if (factor > spacing) return factor;
	}
	return Math.max(spacing, 1);
}
function getMajorIndices(ticks) {
	const result = [];
	let i, ilen;
	for (i = 0, ilen = ticks.length; i < ilen; i++) if (ticks[i].major) result.push(i);
	return result;
}
function skipMajors(ticks, newTicks, majorIndices, spacing) {
	let count = 0;
	let next = majorIndices[0];
	let i;
	spacing = Math.ceil(spacing);
	for (i = 0; i < ticks.length; i++) if (i === next) {
		newTicks.push(ticks[i]);
		count++;
		next = majorIndices[count * spacing];
	}
}
function skip(ticks, newTicks, spacing, majorStart, majorEnd) {
	const start = valueOrDefault(majorStart, 0);
	const end = Math.min(valueOrDefault(majorEnd, ticks.length), ticks.length);
	let count = 0;
	let length, i, next;
	spacing = Math.ceil(spacing);
	if (majorEnd) {
		length = majorEnd - majorStart;
		spacing = length / Math.floor(length / spacing);
	}
	next = start;
	while (next < 0) {
		count++;
		next = Math.round(start + count * spacing);
	}
	for (i = Math.max(start, 0); i < end; i++) if (i === next) {
		newTicks.push(ticks[i]);
		count++;
		next = Math.round(start + count * spacing);
	}
}
function getEvenSpacing(arr) {
	const len = arr.length;
	let i, diff;
	if (len < 2) return false;
	for (diff = arr[0], i = 1; i < len; ++i) if (arr[i] - arr[i - 1] !== diff) return false;
	return diff;
}
const reverseAlign = (align) => align === "left" ? "right" : align === "right" ? "left" : align;
const offsetFromEdge = (scale, edge, offset) => edge === "top" || edge === "left" ? scale[edge] + offset : scale[edge] - offset;
const getTicksLimit = (ticksLength, maxTicksLimit) => Math.min(maxTicksLimit || ticksLength, ticksLength);
function sample(arr, numItems) {
	const result = [];
	const increment = arr.length / numItems;
	const len = arr.length;
	let i = 0;
	for (; i < len; i += increment) result.push(arr[Math.floor(i)]);
	return result;
}
function getPixelForGridLine(scale, index, offsetGridLines) {
	const length = scale.ticks.length;
	const validIndex = Math.min(index, length - 1);
	const start = scale._startPixel;
	const end = scale._endPixel;
	const epsilon = 1e-6;
	let lineValue = scale.getPixelForTick(validIndex);
	let offset;
	if (offsetGridLines) {
		if (length === 1) offset = Math.max(lineValue - start, end - lineValue);
		else if (index === 0) offset = (scale.getPixelForTick(1) - lineValue) / 2;
		else offset = (lineValue - scale.getPixelForTick(validIndex - 1)) / 2;
		lineValue += validIndex < index ? offset : -offset;
		if (lineValue < start - epsilon || lineValue > end + epsilon) return;
	}
	return lineValue;
}
function garbageCollect(caches, length) {
	each(caches, (cache) => {
		const gc = cache.gc;
		const gcLen = gc.length / 2;
		let i;
		if (gcLen > length) {
			for (i = 0; i < gcLen; ++i) delete cache.data[gc[i]];
			gc.splice(0, gcLen);
		}
	});
}
function getTickMarkLength(options) {
	return options.drawTicks ? options.tickLength : 0;
}
function getTitleHeight(options, fallback) {
	if (!options.display) return 0;
	const font = toFont(options.font, fallback);
	const padding = toPadding(options.padding);
	return (isArray(options.text) ? options.text.length : 1) * font.lineHeight + padding.height;
}
function createScaleContext(parent, scale) {
	return createContext(parent, {
		scale,
		type: "scale"
	});
}
function createTickContext(parent, index, tick) {
	return createContext(parent, {
		tick,
		index,
		type: "tick"
	});
}
function titleAlign(align, position, reverse) {
	let ret = _toLeftRightCenter(align);
	if (reverse && position !== "right" || !reverse && position === "right") ret = reverseAlign(ret);
	return ret;
}
function titleArgs(scale, offset, position, align) {
	const { top, left, bottom, right, chart } = scale;
	const { chartArea, scales } = chart;
	let rotation = 0;
	let maxWidth, titleX, titleY;
	const height = bottom - top;
	const width = right - left;
	if (scale.isHorizontal()) {
		titleX = _alignStartEnd(align, left, right);
		if (isObject(position)) {
			const positionAxisID = Object.keys(position)[0];
			const value = position[positionAxisID];
			titleY = scales[positionAxisID].getPixelForValue(value) + height - offset;
		} else if (position === "center") titleY = (chartArea.bottom + chartArea.top) / 2 + height - offset;
		else titleY = offsetFromEdge(scale, position, offset);
		maxWidth = right - left;
	} else {
		if (isObject(position)) {
			const positionAxisID = Object.keys(position)[0];
			const value = position[positionAxisID];
			titleX = scales[positionAxisID].getPixelForValue(value) - width + offset;
		} else if (position === "center") titleX = (chartArea.left + chartArea.right) / 2 - width + offset;
		else titleX = offsetFromEdge(scale, position, offset);
		titleY = _alignStartEnd(align, bottom, top);
		rotation = position === "left" ? -HALF_PI : HALF_PI;
	}
	return {
		titleX,
		titleY,
		maxWidth,
		rotation
	};
}
var Scale = class Scale extends Element {
	constructor(cfg) {
		super();
		this.id = cfg.id;
		this.type = cfg.type;
		this.options = void 0;
		this.ctx = cfg.ctx;
		this.chart = cfg.chart;
		this.top = void 0;
		this.bottom = void 0;
		this.left = void 0;
		this.right = void 0;
		this.width = void 0;
		this.height = void 0;
		this._margins = {
			left: 0,
			right: 0,
			top: 0,
			bottom: 0
		};
		this.maxWidth = void 0;
		this.maxHeight = void 0;
		this.paddingTop = void 0;
		this.paddingBottom = void 0;
		this.paddingLeft = void 0;
		this.paddingRight = void 0;
		this.axis = void 0;
		this.labelRotation = void 0;
		this.min = void 0;
		this.max = void 0;
		this._range = void 0;
		this.ticks = [];
		this._gridLineItems = null;
		this._labelItems = null;
		this._labelSizes = null;
		this._length = 0;
		this._maxLength = 0;
		this._longestTextCache = {};
		this._startPixel = void 0;
		this._endPixel = void 0;
		this._reversePixels = false;
		this._userMax = void 0;
		this._userMin = void 0;
		this._suggestedMax = void 0;
		this._suggestedMin = void 0;
		this._ticksLength = 0;
		this._borderValue = 0;
		this._cache = {};
		this._dataLimitsCached = false;
		this.$context = void 0;
	}
	init(options) {
		this.options = options.setContext(this.getContext());
		this.axis = options.axis;
		this._userMin = this.parse(options.min);
		this._userMax = this.parse(options.max);
		this._suggestedMin = this.parse(options.suggestedMin);
		this._suggestedMax = this.parse(options.suggestedMax);
	}
	parse(raw, index) {
		return raw;
	}
	getUserBounds() {
		let { _userMin, _userMax, _suggestedMin, _suggestedMax } = this;
		_userMin = finiteOrDefault(_userMin, Number.POSITIVE_INFINITY);
		_userMax = finiteOrDefault(_userMax, Number.NEGATIVE_INFINITY);
		_suggestedMin = finiteOrDefault(_suggestedMin, Number.POSITIVE_INFINITY);
		_suggestedMax = finiteOrDefault(_suggestedMax, Number.NEGATIVE_INFINITY);
		return {
			min: finiteOrDefault(_userMin, _suggestedMin),
			max: finiteOrDefault(_userMax, _suggestedMax),
			minDefined: isNumberFinite(_userMin),
			maxDefined: isNumberFinite(_userMax)
		};
	}
	getMinMax(canStack) {
		let { min, max, minDefined, maxDefined } = this.getUserBounds();
		let range;
		if (minDefined && maxDefined) return {
			min,
			max
		};
		const metas = this.getMatchingVisibleMetas();
		for (let i = 0, ilen = metas.length; i < ilen; ++i) {
			range = metas[i].controller.getMinMax(this, canStack);
			if (!minDefined) min = Math.min(min, range.min);
			if (!maxDefined) max = Math.max(max, range.max);
		}
		min = maxDefined && min > max ? max : min;
		max = minDefined && min > max ? min : max;
		return {
			min: finiteOrDefault(min, finiteOrDefault(max, min)),
			max: finiteOrDefault(max, finiteOrDefault(min, max))
		};
	}
	getPadding() {
		return {
			left: this.paddingLeft || 0,
			top: this.paddingTop || 0,
			right: this.paddingRight || 0,
			bottom: this.paddingBottom || 0
		};
	}
	getTicks() {
		return this.ticks;
	}
	getLabels() {
		const data = this.chart.data;
		return this.options.labels || (this.isHorizontal() ? data.xLabels : data.yLabels) || data.labels || [];
	}
	getLabelItems(chartArea = this.chart.chartArea) {
		return this._labelItems || (this._labelItems = this._computeLabelItems(chartArea));
	}
	beforeLayout() {
		this._cache = {};
		this._dataLimitsCached = false;
	}
	beforeUpdate() {
		callback(this.options.beforeUpdate, [this]);
	}
	update(maxWidth, maxHeight, margins) {
		const { beginAtZero, grace, ticks: tickOpts } = this.options;
		const sampleSize = tickOpts.sampleSize;
		this.beforeUpdate();
		this.maxWidth = maxWidth;
		this.maxHeight = maxHeight;
		this._margins = margins = Object.assign({
			left: 0,
			right: 0,
			top: 0,
			bottom: 0
		}, margins);
		this.ticks = null;
		this._labelSizes = null;
		this._gridLineItems = null;
		this._labelItems = null;
		this.beforeSetDimensions();
		this.setDimensions();
		this.afterSetDimensions();
		this._maxLength = this.isHorizontal() ? this.width + margins.left + margins.right : this.height + margins.top + margins.bottom;
		if (!this._dataLimitsCached) {
			this.beforeDataLimits();
			this.determineDataLimits();
			this.afterDataLimits();
			this._range = _addGrace(this, grace, beginAtZero);
			this._dataLimitsCached = true;
		}
		this.beforeBuildTicks();
		this.ticks = this.buildTicks() || [];
		this.afterBuildTicks();
		const samplingEnabled = sampleSize < this.ticks.length;
		this._convertTicksToLabels(samplingEnabled ? sample(this.ticks, sampleSize) : this.ticks);
		this.configure();
		this.beforeCalculateLabelRotation();
		this.calculateLabelRotation();
		this.afterCalculateLabelRotation();
		if (tickOpts.display && (tickOpts.autoSkip || tickOpts.source === "auto")) {
			this.ticks = autoSkip(this, this.ticks);
			this._labelSizes = null;
			this.afterAutoSkip();
		}
		if (samplingEnabled) this._convertTicksToLabels(this.ticks);
		this.beforeFit();
		this.fit();
		this.afterFit();
		this.afterUpdate();
	}
	configure() {
		let reversePixels = this.options.reverse;
		let startPixel, endPixel;
		if (this.isHorizontal()) {
			startPixel = this.left;
			endPixel = this.right;
		} else {
			startPixel = this.top;
			endPixel = this.bottom;
			reversePixels = !reversePixels;
		}
		this._startPixel = startPixel;
		this._endPixel = endPixel;
		this._reversePixels = reversePixels;
		this._length = endPixel - startPixel;
		this._alignToPixels = this.options.alignToPixels;
	}
	afterUpdate() {
		callback(this.options.afterUpdate, [this]);
	}
	beforeSetDimensions() {
		callback(this.options.beforeSetDimensions, [this]);
	}
	setDimensions() {
		if (this.isHorizontal()) {
			this.width = this.maxWidth;
			this.left = 0;
			this.right = this.width;
		} else {
			this.height = this.maxHeight;
			this.top = 0;
			this.bottom = this.height;
		}
		this.paddingLeft = 0;
		this.paddingTop = 0;
		this.paddingRight = 0;
		this.paddingBottom = 0;
	}
	afterSetDimensions() {
		callback(this.options.afterSetDimensions, [this]);
	}
	_callHooks(name) {
		this.chart.notifyPlugins(name, this.getContext());
		callback(this.options[name], [this]);
	}
	beforeDataLimits() {
		this._callHooks("beforeDataLimits");
	}
	determineDataLimits() {}
	afterDataLimits() {
		this._callHooks("afterDataLimits");
	}
	beforeBuildTicks() {
		this._callHooks("beforeBuildTicks");
	}
	buildTicks() {
		return [];
	}
	afterBuildTicks() {
		this._callHooks("afterBuildTicks");
	}
	beforeTickToLabelConversion() {
		callback(this.options.beforeTickToLabelConversion, [this]);
	}
	generateTickLabels(ticks) {
		const tickOpts = this.options.ticks;
		let i, ilen, tick;
		for (i = 0, ilen = ticks.length; i < ilen; i++) {
			tick = ticks[i];
			tick.label = callback(tickOpts.callback, [
				tick.value,
				i,
				ticks
			], this);
		}
	}
	afterTickToLabelConversion() {
		callback(this.options.afterTickToLabelConversion, [this]);
	}
	beforeCalculateLabelRotation() {
		callback(this.options.beforeCalculateLabelRotation, [this]);
	}
	calculateLabelRotation() {
		const options = this.options;
		const tickOpts = options.ticks;
		const numTicks = getTicksLimit(this.ticks.length, options.ticks.maxTicksLimit);
		const minRotation = tickOpts.minRotation || 0;
		const maxRotation = tickOpts.maxRotation;
		let labelRotation = minRotation;
		let tickWidth, maxHeight, maxLabelDiagonal;
		if (!this._isVisible() || !tickOpts.display || minRotation >= maxRotation || numTicks <= 1 || !this.isHorizontal()) {
			this.labelRotation = minRotation;
			return;
		}
		const labelSizes = this._getLabelSizes();
		const maxLabelWidth = labelSizes.widest.width;
		const maxLabelHeight = labelSizes.highest.height;
		const maxWidth = _limitValue(this.chart.width - maxLabelWidth, 0, this.maxWidth);
		tickWidth = options.offset ? this.maxWidth / numTicks : maxWidth / (numTicks - 1);
		if (maxLabelWidth + 6 > tickWidth) {
			tickWidth = maxWidth / (numTicks - (options.offset ? .5 : 1));
			maxHeight = this.maxHeight - getTickMarkLength(options.grid) - tickOpts.padding - getTitleHeight(options.title, this.chart.options.font);
			maxLabelDiagonal = Math.sqrt(maxLabelWidth * maxLabelWidth + maxLabelHeight * maxLabelHeight);
			labelRotation = toDegrees(Math.min(Math.asin(_limitValue((labelSizes.highest.height + 6) / tickWidth, -1, 1)), Math.asin(_limitValue(maxHeight / maxLabelDiagonal, -1, 1)) - Math.asin(_limitValue(maxLabelHeight / maxLabelDiagonal, -1, 1))));
			labelRotation = Math.max(minRotation, Math.min(maxRotation, labelRotation));
		}
		this.labelRotation = labelRotation;
	}
	afterCalculateLabelRotation() {
		callback(this.options.afterCalculateLabelRotation, [this]);
	}
	afterAutoSkip() {}
	beforeFit() {
		callback(this.options.beforeFit, [this]);
	}
	fit() {
		const minSize = {
			width: 0,
			height: 0
		};
		const { chart, options: { ticks: tickOpts, title: titleOpts, grid: gridOpts } } = this;
		const display = this._isVisible();
		const isHorizontal = this.isHorizontal();
		if (display) {
			const titleHeight = getTitleHeight(titleOpts, chart.options.font);
			if (isHorizontal) {
				minSize.width = this.maxWidth;
				minSize.height = getTickMarkLength(gridOpts) + titleHeight;
			} else {
				minSize.height = this.maxHeight;
				minSize.width = getTickMarkLength(gridOpts) + titleHeight;
			}
			if (tickOpts.display && this.ticks.length) {
				const { first, last, widest, highest } = this._getLabelSizes();
				const tickPadding = tickOpts.padding * 2;
				const angleRadians = toRadians(this.labelRotation);
				const cos = Math.cos(angleRadians);
				const sin = Math.sin(angleRadians);
				if (isHorizontal) {
					const labelHeight = tickOpts.mirror ? 0 : sin * widest.width + cos * highest.height;
					minSize.height = Math.min(this.maxHeight, minSize.height + labelHeight + tickPadding);
				} else {
					const labelWidth = tickOpts.mirror ? 0 : cos * widest.width + sin * highest.height;
					minSize.width = Math.min(this.maxWidth, minSize.width + labelWidth + tickPadding);
				}
				this._calculatePadding(first, last, sin, cos);
			}
		}
		this._handleMargins();
		if (isHorizontal) {
			this.width = this._length = chart.width - this._margins.left - this._margins.right;
			this.height = minSize.height;
		} else {
			this.width = minSize.width;
			this.height = this._length = chart.height - this._margins.top - this._margins.bottom;
		}
	}
	_calculatePadding(first, last, sin, cos) {
		const { ticks: { align, padding }, position } = this.options;
		const isRotated = this.labelRotation !== 0;
		const labelsBelowTicks = position !== "top" && this.axis === "x";
		if (this.isHorizontal()) {
			const offsetLeft = this.getPixelForTick(0) - this.left;
			const offsetRight = this.right - this.getPixelForTick(this.ticks.length - 1);
			let paddingLeft = 0;
			let paddingRight = 0;
			if (isRotated) if (labelsBelowTicks) {
				paddingLeft = cos * first.width;
				paddingRight = sin * last.height;
			} else {
				paddingLeft = sin * first.height;
				paddingRight = cos * last.width;
			}
			else if (align === "start") paddingRight = last.width;
			else if (align === "end") paddingLeft = first.width;
			else if (align !== "inner") {
				paddingLeft = first.width / 2;
				paddingRight = last.width / 2;
			}
			this.paddingLeft = Math.max((paddingLeft - offsetLeft + padding) * this.width / (this.width - offsetLeft), 0);
			this.paddingRight = Math.max((paddingRight - offsetRight + padding) * this.width / (this.width - offsetRight), 0);
		} else {
			let paddingTop = last.height / 2;
			let paddingBottom = first.height / 2;
			if (align === "start") {
				paddingTop = 0;
				paddingBottom = first.height;
			} else if (align === "end") {
				paddingTop = last.height;
				paddingBottom = 0;
			}
			this.paddingTop = paddingTop + padding;
			this.paddingBottom = paddingBottom + padding;
		}
	}
	_handleMargins() {
		if (this._margins) {
			this._margins.left = Math.max(this.paddingLeft, this._margins.left);
			this._margins.top = Math.max(this.paddingTop, this._margins.top);
			this._margins.right = Math.max(this.paddingRight, this._margins.right);
			this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom);
		}
	}
	afterFit() {
		callback(this.options.afterFit, [this]);
	}
	isHorizontal() {
		const { axis, position } = this.options;
		return position === "top" || position === "bottom" || axis === "x";
	}
	isFullSize() {
		return this.options.fullSize;
	}
	_convertTicksToLabels(ticks) {
		this.beforeTickToLabelConversion();
		this.generateTickLabels(ticks);
		let i, ilen;
		for (i = 0, ilen = ticks.length; i < ilen; i++) if (isNullOrUndef(ticks[i].label)) {
			ticks.splice(i, 1);
			ilen--;
			i--;
		}
		this.afterTickToLabelConversion();
	}
	_getLabelSizes() {
		let labelSizes = this._labelSizes;
		if (!labelSizes) {
			const sampleSize = this.options.ticks.sampleSize;
			let ticks = this.ticks;
			if (sampleSize < ticks.length) ticks = sample(ticks, sampleSize);
			this._labelSizes = labelSizes = this._computeLabelSizes(ticks, ticks.length, this.options.ticks.maxTicksLimit);
		}
		return labelSizes;
	}
	_computeLabelSizes(ticks, length, maxTicksLimit) {
		const { ctx, _longestTextCache: caches } = this;
		const widths = [];
		const heights = [];
		const increment = Math.floor(length / getTicksLimit(length, maxTicksLimit));
		let widestLabelSize = 0;
		let highestLabelSize = 0;
		let i, j, jlen, label, tickFont, fontString, cache, lineHeight, width, height, nestedLabel;
		for (i = 0; i < length; i += increment) {
			label = ticks[i].label;
			tickFont = this._resolveTickFontOptions(i);
			ctx.font = fontString = tickFont.string;
			cache = caches[fontString] = caches[fontString] || {
				data: {},
				gc: []
			};
			lineHeight = tickFont.lineHeight;
			width = height = 0;
			if (!isNullOrUndef(label) && !isArray(label)) {
				width = _measureText(ctx, cache.data, cache.gc, width, label);
				height = lineHeight;
			} else if (isArray(label)) for (j = 0, jlen = label.length; j < jlen; ++j) {
				nestedLabel = label[j];
				if (!isNullOrUndef(nestedLabel) && !isArray(nestedLabel)) {
					width = _measureText(ctx, cache.data, cache.gc, width, nestedLabel);
					height += lineHeight;
				}
			}
			widths.push(width);
			heights.push(height);
			widestLabelSize = Math.max(width, widestLabelSize);
			highestLabelSize = Math.max(height, highestLabelSize);
		}
		garbageCollect(caches, length);
		const widest = widths.indexOf(widestLabelSize);
		const highest = heights.indexOf(highestLabelSize);
		const valueAt = (idx) => ({
			width: widths[idx] || 0,
			height: heights[idx] || 0
		});
		return {
			first: valueAt(0),
			last: valueAt(length - 1),
			widest: valueAt(widest),
			highest: valueAt(highest),
			widths,
			heights
		};
	}
	getLabelForValue(value) {
		return value;
	}
	getPixelForValue(value, index) {
		return NaN;
	}
	getValueForPixel(pixel) {}
	getPixelForTick(index) {
		const ticks = this.ticks;
		if (index < 0 || index > ticks.length - 1) return null;
		return this.getPixelForValue(ticks[index].value);
	}
	getPixelForDecimal(decimal) {
		if (this._reversePixels) decimal = 1 - decimal;
		const pixel = this._startPixel + decimal * this._length;
		return _int16Range(this._alignToPixels ? _alignPixel(this.chart, pixel, 0) : pixel);
	}
	getDecimalForPixel(pixel) {
		const decimal = (pixel - this._startPixel) / this._length;
		return this._reversePixels ? 1 - decimal : decimal;
	}
	getBasePixel() {
		return this.getPixelForValue(this.getBaseValue());
	}
	getBaseValue() {
		const { min, max } = this;
		return min < 0 && max < 0 ? max : min > 0 && max > 0 ? min : 0;
	}
	getContext(index) {
		const ticks = this.ticks || [];
		if (index >= 0 && index < ticks.length) {
			const tick = ticks[index];
			return tick.$context || (tick.$context = createTickContext(this.getContext(), index, tick));
		}
		return this.$context || (this.$context = createScaleContext(this.chart.getContext(), this));
	}
	_tickSize() {
		const optionTicks = this.options.ticks;
		const rot = toRadians(this.labelRotation);
		const cos = Math.abs(Math.cos(rot));
		const sin = Math.abs(Math.sin(rot));
		const labelSizes = this._getLabelSizes();
		const padding = optionTicks.autoSkipPadding || 0;
		const w = labelSizes ? labelSizes.widest.width + padding : 0;
		const h = labelSizes ? labelSizes.highest.height + padding : 0;
		return this.isHorizontal() ? h * cos > w * sin ? w / cos : h / sin : h * sin < w * cos ? h / cos : w / sin;
	}
	_isVisible() {
		const display = this.options.display;
		if (display !== "auto") return !!display;
		return this.getMatchingVisibleMetas().length > 0;
	}
	_computeGridLineItems(chartArea) {
		const axis = this.axis;
		const chart = this.chart;
		const options = this.options;
		const { grid, position, border } = options;
		const offset = grid.offset;
		const isHorizontal = this.isHorizontal();
		const ticksLength = this.ticks.length + (offset ? 1 : 0);
		const tl = getTickMarkLength(grid);
		const items = [];
		const borderOpts = border.setContext(this.getContext());
		const axisWidth = borderOpts.display ? borderOpts.width : 0;
		const axisHalfWidth = axisWidth / 2;
		const alignBorderValue = function(pixel) {
			return _alignPixel(chart, pixel, axisWidth);
		};
		let borderValue, i, lineValue, alignedLineValue;
		let tx1, ty1, tx2, ty2, x1, y1, x2, y2;
		if (position === "top") {
			borderValue = alignBorderValue(this.bottom);
			ty1 = this.bottom - tl;
			ty2 = borderValue - axisHalfWidth;
			y1 = alignBorderValue(chartArea.top) + axisHalfWidth;
			y2 = chartArea.bottom;
		} else if (position === "bottom") {
			borderValue = alignBorderValue(this.top);
			y1 = chartArea.top;
			y2 = alignBorderValue(chartArea.bottom) - axisHalfWidth;
			ty1 = borderValue + axisHalfWidth;
			ty2 = this.top + tl;
		} else if (position === "left") {
			borderValue = alignBorderValue(this.right);
			tx1 = this.right - tl;
			tx2 = borderValue - axisHalfWidth;
			x1 = alignBorderValue(chartArea.left) + axisHalfWidth;
			x2 = chartArea.right;
		} else if (position === "right") {
			borderValue = alignBorderValue(this.left);
			x1 = chartArea.left;
			x2 = alignBorderValue(chartArea.right) - axisHalfWidth;
			tx1 = borderValue + axisHalfWidth;
			tx2 = this.left + tl;
		} else if (axis === "x") {
			if (position === "center") borderValue = alignBorderValue((chartArea.top + chartArea.bottom) / 2 + .5);
			else if (isObject(position)) {
				const positionAxisID = Object.keys(position)[0];
				const value = position[positionAxisID];
				borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
			}
			y1 = chartArea.top;
			y2 = chartArea.bottom;
			ty1 = borderValue + axisHalfWidth;
			ty2 = ty1 + tl;
		} else if (axis === "y") {
			if (position === "center") borderValue = alignBorderValue((chartArea.left + chartArea.right) / 2);
			else if (isObject(position)) {
				const positionAxisID = Object.keys(position)[0];
				const value = position[positionAxisID];
				borderValue = alignBorderValue(this.chart.scales[positionAxisID].getPixelForValue(value));
			}
			tx1 = borderValue - axisHalfWidth;
			tx2 = tx1 - tl;
			x1 = chartArea.left;
			x2 = chartArea.right;
		}
		const limit = valueOrDefault(options.ticks.maxTicksLimit, ticksLength);
		const step = Math.max(1, Math.ceil(ticksLength / limit));
		for (i = 0; i < ticksLength; i += step) {
			const context = this.getContext(i);
			const optsAtIndex = grid.setContext(context);
			const optsAtIndexBorder = border.setContext(context);
			const lineWidth = optsAtIndex.lineWidth;
			const lineColor = optsAtIndex.color;
			const borderDash = optsAtIndexBorder.dash || [];
			const borderDashOffset = optsAtIndexBorder.dashOffset;
			const tickWidth = optsAtIndex.tickWidth;
			const tickColor = optsAtIndex.tickColor;
			const tickBorderDash = optsAtIndex.tickBorderDash || [];
			const tickBorderDashOffset = optsAtIndex.tickBorderDashOffset;
			lineValue = getPixelForGridLine(this, i, offset);
			if (lineValue === void 0) continue;
			alignedLineValue = _alignPixel(chart, lineValue, lineWidth);
			if (isHorizontal) tx1 = tx2 = x1 = x2 = alignedLineValue;
			else ty1 = ty2 = y1 = y2 = alignedLineValue;
			items.push({
				tx1,
				ty1,
				tx2,
				ty2,
				x1,
				y1,
				x2,
				y2,
				width: lineWidth,
				color: lineColor,
				borderDash,
				borderDashOffset,
				tickWidth,
				tickColor,
				tickBorderDash,
				tickBorderDashOffset
			});
		}
		this._ticksLength = ticksLength;
		this._borderValue = borderValue;
		return items;
	}
	_computeLabelItems(chartArea) {
		const axis = this.axis;
		const options = this.options;
		const { position, ticks: optionTicks } = options;
		const isHorizontal = this.isHorizontal();
		const ticks = this.ticks;
		const { align, crossAlign, padding, mirror } = optionTicks;
		const tl = getTickMarkLength(options.grid);
		const tickAndPadding = tl + padding;
		const hTickAndPadding = mirror ? -padding : tickAndPadding;
		const rotation = -toRadians(this.labelRotation);
		const items = [];
		let i, ilen, tick, label, x, y, textAlign, pixel, font, lineHeight, lineCount, textOffset;
		let textBaseline = "middle";
		if (position === "top") {
			y = this.bottom - hTickAndPadding;
			textAlign = this._getXAxisLabelAlignment();
		} else if (position === "bottom") {
			y = this.top + hTickAndPadding;
			textAlign = this._getXAxisLabelAlignment();
		} else if (position === "left") {
			const ret = this._getYAxisLabelAlignment(tl);
			textAlign = ret.textAlign;
			x = ret.x;
		} else if (position === "right") {
			const ret = this._getYAxisLabelAlignment(tl);
			textAlign = ret.textAlign;
			x = ret.x;
		} else if (axis === "x") {
			if (position === "center") y = (chartArea.top + chartArea.bottom) / 2 + tickAndPadding;
			else if (isObject(position)) {
				const positionAxisID = Object.keys(position)[0];
				const value = position[positionAxisID];
				y = this.chart.scales[positionAxisID].getPixelForValue(value) + tickAndPadding;
			}
			textAlign = this._getXAxisLabelAlignment();
		} else if (axis === "y") {
			if (position === "center") x = (chartArea.left + chartArea.right) / 2 - tickAndPadding;
			else if (isObject(position)) {
				const positionAxisID = Object.keys(position)[0];
				const value = position[positionAxisID];
				x = this.chart.scales[positionAxisID].getPixelForValue(value);
			}
			textAlign = this._getYAxisLabelAlignment(tl).textAlign;
		}
		if (axis === "y") {
			if (align === "start") textBaseline = "top";
			else if (align === "end") textBaseline = "bottom";
		}
		const labelSizes = this._getLabelSizes();
		for (i = 0, ilen = ticks.length; i < ilen; ++i) {
			tick = ticks[i];
			label = tick.label;
			const optsAtIndex = optionTicks.setContext(this.getContext(i));
			pixel = this.getPixelForTick(i) + optionTicks.labelOffset;
			font = this._resolveTickFontOptions(i);
			lineHeight = font.lineHeight;
			lineCount = isArray(label) ? label.length : 1;
			const halfCount = lineCount / 2;
			const color = optsAtIndex.color;
			const strokeColor = optsAtIndex.textStrokeColor;
			const strokeWidth = optsAtIndex.textStrokeWidth;
			let tickTextAlign = textAlign;
			if (isHorizontal) {
				x = pixel;
				if (textAlign === "inner") if (i === ilen - 1) tickTextAlign = !this.options.reverse ? "right" : "left";
				else if (i === 0) tickTextAlign = !this.options.reverse ? "left" : "right";
				else tickTextAlign = "center";
				if (position === "top") if (crossAlign === "near" || rotation !== 0) textOffset = -lineCount * lineHeight + lineHeight / 2;
				else if (crossAlign === "center") textOffset = -labelSizes.highest.height / 2 - halfCount * lineHeight + lineHeight;
				else textOffset = -labelSizes.highest.height + lineHeight / 2;
				else if (crossAlign === "near" || rotation !== 0) textOffset = lineHeight / 2;
				else if (crossAlign === "center") textOffset = labelSizes.highest.height / 2 - halfCount * lineHeight;
				else textOffset = labelSizes.highest.height - lineCount * lineHeight;
				if (mirror) textOffset *= -1;
				if (rotation !== 0 && !optsAtIndex.showLabelBackdrop) x += lineHeight / 2 * Math.sin(rotation);
			} else {
				y = pixel;
				textOffset = (1 - lineCount) * lineHeight / 2;
			}
			let backdrop;
			if (optsAtIndex.showLabelBackdrop) {
				const labelPadding = toPadding(optsAtIndex.backdropPadding);
				const height = labelSizes.heights[i];
				const width = labelSizes.widths[i];
				let top = textOffset - labelPadding.top;
				let left = 0 - labelPadding.left;
				switch (textBaseline) {
					case "middle":
						top -= height / 2;
						break;
					case "bottom":
						top -= height;
						break;
				}
				switch (textAlign) {
					case "center":
						left -= width / 2;
						break;
					case "right":
						left -= width;
						break;
				}
				backdrop = {
					left,
					top,
					width: width + labelPadding.width,
					height: height + labelPadding.height,
					color: optsAtIndex.backdropColor
				};
			}
			items.push({
				label,
				font,
				textOffset,
				options: {
					rotation,
					color,
					strokeColor,
					strokeWidth,
					textAlign: tickTextAlign,
					textBaseline,
					translation: [x, y],
					backdrop
				}
			});
		}
		return items;
	}
	_getXAxisLabelAlignment() {
		const { position, ticks } = this.options;
		if (-toRadians(this.labelRotation)) return position === "top" ? "left" : "right";
		let align = "center";
		if (ticks.align === "start") align = "left";
		else if (ticks.align === "end") align = "right";
		else if (ticks.align === "inner") align = "inner";
		return align;
	}
	_getYAxisLabelAlignment(tl) {
		const { position, ticks: { crossAlign, mirror, padding } } = this.options;
		const labelSizes = this._getLabelSizes();
		const tickAndPadding = tl + padding;
		const widest = labelSizes.widest.width;
		let textAlign;
		let x;
		if (position === "left") if (mirror) {
			x = this.right + padding;
			if (crossAlign === "near") textAlign = "left";
			else if (crossAlign === "center") {
				textAlign = "center";
				x += widest / 2;
			} else {
				textAlign = "right";
				x += widest;
			}
		} else {
			x = this.right - tickAndPadding;
			if (crossAlign === "near") textAlign = "right";
			else if (crossAlign === "center") {
				textAlign = "center";
				x -= widest / 2;
			} else {
				textAlign = "left";
				x = this.left;
			}
		}
		else if (position === "right") if (mirror) {
			x = this.left + padding;
			if (crossAlign === "near") textAlign = "right";
			else if (crossAlign === "center") {
				textAlign = "center";
				x -= widest / 2;
			} else {
				textAlign = "left";
				x -= widest;
			}
		} else {
			x = this.left + tickAndPadding;
			if (crossAlign === "near") textAlign = "left";
			else if (crossAlign === "center") {
				textAlign = "center";
				x += widest / 2;
			} else {
				textAlign = "right";
				x = this.right;
			}
		}
		else textAlign = "right";
		return {
			textAlign,
			x
		};
	}
	_computeLabelArea() {
		if (this.options.ticks.mirror) return;
		const chart = this.chart;
		const position = this.options.position;
		if (position === "left" || position === "right") return {
			top: 0,
			left: this.left,
			bottom: chart.height,
			right: this.right
		};
		if (position === "top" || position === "bottom") return {
			top: this.top,
			left: 0,
			bottom: this.bottom,
			right: chart.width
		};
	}
	drawBackground() {
		const { ctx, options: { backgroundColor }, left, top, width, height } = this;
		if (backgroundColor) {
			ctx.save();
			ctx.fillStyle = backgroundColor;
			ctx.fillRect(left, top, width, height);
			ctx.restore();
		}
	}
	getLineWidthForValue(value) {
		const grid = this.options.grid;
		if (!this._isVisible() || !grid.display) return 0;
		const index = this.ticks.findIndex((t) => t.value === value);
		if (index >= 0) return grid.setContext(this.getContext(index)).lineWidth;
		return 0;
	}
	drawGrid(chartArea) {
		const grid = this.options.grid;
		const ctx = this.ctx;
		const items = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(chartArea));
		let i, ilen;
		const drawLine = (p1, p2, style) => {
			if (!style.width || !style.color) return;
			ctx.save();
			ctx.lineWidth = style.width;
			ctx.strokeStyle = style.color;
			ctx.setLineDash(style.borderDash || []);
			ctx.lineDashOffset = style.borderDashOffset;
			ctx.beginPath();
			ctx.moveTo(p1.x, p1.y);
			ctx.lineTo(p2.x, p2.y);
			ctx.stroke();
			ctx.restore();
		};
		if (grid.display) for (i = 0, ilen = items.length; i < ilen; ++i) {
			const item = items[i];
			if (grid.drawOnChartArea) drawLine({
				x: item.x1,
				y: item.y1
			}, {
				x: item.x2,
				y: item.y2
			}, item);
			if (grid.drawTicks) drawLine({
				x: item.tx1,
				y: item.ty1
			}, {
				x: item.tx2,
				y: item.ty2
			}, {
				color: item.tickColor,
				width: item.tickWidth,
				borderDash: item.tickBorderDash,
				borderDashOffset: item.tickBorderDashOffset
			});
		}
	}
	drawBorder() {
		const { chart, ctx, options: { border, grid } } = this;
		const borderOpts = border.setContext(this.getContext());
		const axisWidth = border.display ? borderOpts.width : 0;
		if (!axisWidth) return;
		const lastLineWidth = grid.setContext(this.getContext(0)).lineWidth;
		const borderValue = this._borderValue;
		let x1, x2, y1, y2;
		if (this.isHorizontal()) {
			x1 = _alignPixel(chart, this.left, axisWidth) - axisWidth / 2;
			x2 = _alignPixel(chart, this.right, lastLineWidth) + lastLineWidth / 2;
			y1 = y2 = borderValue;
		} else {
			y1 = _alignPixel(chart, this.top, axisWidth) - axisWidth / 2;
			y2 = _alignPixel(chart, this.bottom, lastLineWidth) + lastLineWidth / 2;
			x1 = x2 = borderValue;
		}
		ctx.save();
		ctx.lineWidth = borderOpts.width;
		ctx.strokeStyle = borderOpts.color;
		ctx.beginPath();
		ctx.moveTo(x1, y1);
		ctx.lineTo(x2, y2);
		ctx.stroke();
		ctx.restore();
	}
	drawLabels(chartArea) {
		if (!this.options.ticks.display) return;
		const ctx = this.ctx;
		const area = this._computeLabelArea();
		if (area) clipArea(ctx, area);
		const items = this.getLabelItems(chartArea);
		for (const item of items) {
			const renderTextOptions = item.options;
			const tickFont = item.font;
			const label = item.label;
			const y = item.textOffset;
			renderText(ctx, label, 0, y, tickFont, renderTextOptions);
		}
		if (area) unclipArea(ctx);
	}
	drawTitle() {
		const { ctx, options: { position, title, reverse } } = this;
		if (!title.display) return;
		const font = toFont(title.font);
		const padding = toPadding(title.padding);
		const align = title.align;
		let offset = font.lineHeight / 2;
		if (position === "bottom" || position === "center" || isObject(position)) {
			offset += padding.bottom;
			if (isArray(title.text)) offset += font.lineHeight * (title.text.length - 1);
		} else offset += padding.top;
		const { titleX, titleY, maxWidth, rotation } = titleArgs(this, offset, position, align);
		renderText(ctx, title.text, 0, 0, font, {
			color: title.color,
			maxWidth,
			rotation,
			textAlign: titleAlign(align, position, reverse),
			textBaseline: "middle",
			translation: [titleX, titleY]
		});
	}
	draw(chartArea) {
		if (!this._isVisible()) return;
		this.drawBackground();
		this.drawGrid(chartArea);
		this.drawBorder();
		this.drawTitle();
		this.drawLabels(chartArea);
	}
	_layers() {
		const opts = this.options;
		const tz = opts.ticks && opts.ticks.z || 0;
		const gz = valueOrDefault(opts.grid && opts.grid.z, -1);
		const bz = valueOrDefault(opts.border && opts.border.z, 0);
		if (!this._isVisible() || this.draw !== Scale.prototype.draw) return [{
			z: tz,
			draw: (chartArea) => {
				this.draw(chartArea);
			}
		}];
		return [
			{
				z: gz,
				draw: (chartArea) => {
					this.drawBackground();
					this.drawGrid(chartArea);
					this.drawTitle();
				}
			},
			{
				z: bz,
				draw: () => {
					this.drawBorder();
				}
			},
			{
				z: tz,
				draw: (chartArea) => {
					this.drawLabels(chartArea);
				}
			}
		];
	}
	getMatchingVisibleMetas(type) {
		const metas = this.chart.getSortedVisibleDatasetMetas();
		const axisID = this.axis + "AxisID";
		const result = [];
		let i, ilen;
		for (i = 0, ilen = metas.length; i < ilen; ++i) {
			const meta = metas[i];
			if (meta[axisID] === this.id && (!type || meta.type === type)) result.push(meta);
		}
		return result;
	}
	_resolveTickFontOptions(index) {
		return toFont(this.options.ticks.setContext(this.getContext(index)).font);
	}
	_maxDigits() {
		const fontSize = this._resolveTickFontOptions(0).lineHeight;
		return (this.isHorizontal() ? this.width : this.height) / fontSize;
	}
};
var TypedRegistry = class {
	constructor(type, scope, override) {
		this.type = type;
		this.scope = scope;
		this.override = override;
		this.items = Object.create(null);
	}
	isForType(type) {
		return Object.prototype.isPrototypeOf.call(this.type.prototype, type.prototype);
	}
	register(item) {
		const proto = Object.getPrototypeOf(item);
		let parentScope;
		if (isIChartComponent(proto)) parentScope = this.register(proto);
		const items = this.items;
		const id = item.id;
		const scope = this.scope + "." + id;
		if (!id) throw new Error("class does not have id: " + item);
		if (id in items) return scope;
		items[id] = item;
		registerDefaults(item, scope, parentScope);
		if (this.override) defaults.override(item.id, item.overrides);
		return scope;
	}
	get(id) {
		return this.items[id];
	}
	unregister(item) {
		const items = this.items;
		const id = item.id;
		const scope = this.scope;
		if (id in items) delete items[id];
		if (scope && id in defaults[scope]) {
			delete defaults[scope][id];
			if (this.override) delete overrides[id];
		}
	}
};
function registerDefaults(item, scope, parentScope) {
	const itemDefaults = merge(Object.create(null), [
		parentScope ? defaults.get(parentScope) : {},
		defaults.get(scope),
		item.defaults
	]);
	defaults.set(scope, itemDefaults);
	if (item.defaultRoutes) routeDefaults(scope, item.defaultRoutes);
	if (item.descriptors) defaults.describe(scope, item.descriptors);
}
function routeDefaults(scope, routes) {
	Object.keys(routes).forEach((property) => {
		const propertyParts = property.split(".");
		const sourceName = propertyParts.pop();
		const sourceScope = [scope].concat(propertyParts).join(".");
		const parts = routes[property].split(".");
		const targetName = parts.pop();
		const targetScope = parts.join(".");
		defaults.route(sourceScope, sourceName, targetScope, targetName);
	});
}
function isIChartComponent(proto) {
	return "id" in proto && "defaults" in proto;
}
var Registry = class {
	constructor() {
		this.controllers = new TypedRegistry(DatasetController, "datasets", true);
		this.elements = new TypedRegistry(Element, "elements");
		this.plugins = new TypedRegistry(Object, "plugins");
		this.scales = new TypedRegistry(Scale, "scales");
		this._typedRegistries = [
			this.controllers,
			this.scales,
			this.elements
		];
	}
	add(...args) {
		this._each("register", args);
	}
	remove(...args) {
		this._each("unregister", args);
	}
	addControllers(...args) {
		this._each("register", args, this.controllers);
	}
	addElements(...args) {
		this._each("register", args, this.elements);
	}
	addPlugins(...args) {
		this._each("register", args, this.plugins);
	}
	addScales(...args) {
		this._each("register", args, this.scales);
	}
	getController(id) {
		return this._get(id, this.controllers, "controller");
	}
	getElement(id) {
		return this._get(id, this.elements, "element");
	}
	getPlugin(id) {
		return this._get(id, this.plugins, "plugin");
	}
	getScale(id) {
		return this._get(id, this.scales, "scale");
	}
	removeControllers(...args) {
		this._each("unregister", args, this.controllers);
	}
	removeElements(...args) {
		this._each("unregister", args, this.elements);
	}
	removePlugins(...args) {
		this._each("unregister", args, this.plugins);
	}
	removeScales(...args) {
		this._each("unregister", args, this.scales);
	}
	_each(method, args, typedRegistry) {
		[...args].forEach((arg) => {
			const reg = typedRegistry || this._getRegistryForType(arg);
			if (typedRegistry || reg.isForType(arg) || reg === this.plugins && arg.id) this._exec(method, reg, arg);
			else each(arg, (item) => {
				const itemReg = typedRegistry || this._getRegistryForType(item);
				this._exec(method, itemReg, item);
			});
		});
	}
	_exec(method, registry, component) {
		const camelMethod = _capitalize(method);
		callback(component["before" + camelMethod], [], component);
		registry[method](component);
		callback(component["after" + camelMethod], [], component);
	}
	_getRegistryForType(type) {
		for (let i = 0; i < this._typedRegistries.length; i++) {
			const reg = this._typedRegistries[i];
			if (reg.isForType(type)) return reg;
		}
		return this.plugins;
	}
	_get(id, typedRegistry, type) {
		const item = typedRegistry.get(id);
		if (item === void 0) throw new Error("\"" + id + "\" is not a registered " + type + ".");
		return item;
	}
};
var registry = new Registry();
var PluginService = class {
	constructor() {
		this._init = [];
	}
	notify(chart, hook, args, filter) {
		if (hook === "beforeInit") {
			this._init = this._createDescriptors(chart, true);
			this._notify(this._init, chart, "install");
		}
		const descriptors = filter ? this._descriptors(chart).filter(filter) : this._descriptors(chart);
		const result = this._notify(descriptors, chart, hook, args);
		if (hook === "afterDestroy") {
			this._notify(descriptors, chart, "stop");
			this._notify(this._init, chart, "uninstall");
		}
		return result;
	}
	_notify(descriptors, chart, hook, args) {
		args = args || {};
		for (const descriptor of descriptors) {
			const plugin = descriptor.plugin;
			const method = plugin[hook];
			if (callback(method, [
				chart,
				args,
				descriptor.options
			], plugin) === false && args.cancelable) return false;
		}
		return true;
	}
	invalidate() {
		if (!isNullOrUndef(this._cache)) {
			this._oldCache = this._cache;
			this._cache = void 0;
		}
	}
	_descriptors(chart) {
		if (this._cache) return this._cache;
		const descriptors = this._cache = this._createDescriptors(chart);
		this._notifyStateChanges(chart);
		return descriptors;
	}
	_createDescriptors(chart, all) {
		const config = chart && chart.config;
		const options = valueOrDefault(config.options && config.options.plugins, {});
		const plugins = allPlugins(config);
		return options === false && !all ? [] : createDescriptors(chart, plugins, options, all);
	}
	_notifyStateChanges(chart) {
		const previousDescriptors = this._oldCache || [];
		const descriptors = this._cache;
		const diff = (a, b) => a.filter((x) => !b.some((y) => x.plugin.id === y.plugin.id));
		this._notify(diff(previousDescriptors, descriptors), chart, "stop");
		this._notify(diff(descriptors, previousDescriptors), chart, "start");
	}
};
function allPlugins(config) {
	const localIds = {};
	const plugins = [];
	const keys = Object.keys(registry.plugins.items);
	for (let i = 0; i < keys.length; i++) plugins.push(registry.getPlugin(keys[i]));
	const local = config.plugins || [];
	for (let i = 0; i < local.length; i++) {
		const plugin = local[i];
		if (plugins.indexOf(plugin) === -1) {
			plugins.push(plugin);
			localIds[plugin.id] = true;
		}
	}
	return {
		plugins,
		localIds
	};
}
function getOpts(options, all) {
	if (!all && options === false) return null;
	if (options === true) return {};
	return options;
}
function createDescriptors(chart, { plugins, localIds }, options, all) {
	const result = [];
	const context = chart.getContext();
	for (const plugin of plugins) {
		const id = plugin.id;
		const opts = getOpts(options[id], all);
		if (opts === null) continue;
		result.push({
			plugin,
			options: pluginOpts(chart.config, {
				plugin,
				local: localIds[id]
			}, opts, context)
		});
	}
	return result;
}
function pluginOpts(config, { plugin, local }, opts, context) {
	const keys = config.pluginScopeKeys(plugin);
	const scopes = config.getOptionScopes(opts, keys);
	if (local && plugin.defaults) scopes.push(plugin.defaults);
	return config.createResolver(scopes, context, [""], {
		scriptable: false,
		indexable: false,
		allKeys: true
	});
}
function getIndexAxis(type, options) {
	const datasetDefaults = defaults.datasets[type] || {};
	return ((options.datasets || {})[type] || {}).indexAxis || options.indexAxis || datasetDefaults.indexAxis || "x";
}
function getAxisFromDefaultScaleID(id, indexAxis) {
	let axis = id;
	if (id === "_index_") axis = indexAxis;
	else if (id === "_value_") axis = indexAxis === "x" ? "y" : "x";
	return axis;
}
function getDefaultScaleIDFromAxis(axis, indexAxis) {
	return axis === indexAxis ? "_index_" : "_value_";
}
function idMatchesAxis(id) {
	if (id === "x" || id === "y" || id === "r") return id;
}
function axisFromPosition(position) {
	if (position === "top" || position === "bottom") return "x";
	if (position === "left" || position === "right") return "y";
}
function determineAxis(id, ...scaleOptions) {
	if (idMatchesAxis(id)) return id;
	for (const opts of scaleOptions) {
		const axis = opts.axis || axisFromPosition(opts.position) || id.length > 1 && idMatchesAxis(id[0].toLowerCase());
		if (axis) return axis;
	}
	throw new Error(`Cannot determine type of '${id}' axis. Please provide 'axis' or 'position' option.`);
}
function getAxisFromDataset(id, axis, dataset) {
	if (dataset[axis + "AxisID"] === id) return { axis };
}
function retrieveAxisFromDatasets(id, config) {
	if (config.data && config.data.datasets) {
		const boundDs = config.data.datasets.filter((d) => d.xAxisID === id || d.yAxisID === id);
		if (boundDs.length) return getAxisFromDataset(id, "x", boundDs[0]) || getAxisFromDataset(id, "y", boundDs[0]);
	}
	return {};
}
function mergeScaleConfig(config, options) {
	const chartDefaults = overrides[config.type] || { scales: {} };
	const configScales = options.scales || {};
	const chartIndexAxis = getIndexAxis(config.type, options);
	const scales = Object.create(null);
	Object.keys(configScales).forEach((id) => {
		const scaleConf = configScales[id];
		if (!isObject(scaleConf)) return console.error(`Invalid scale configuration for scale: ${id}`);
		if (scaleConf._proxy) return console.warn(`Ignoring resolver passed as options for scale: ${id}`);
		const axis = determineAxis(id, scaleConf, retrieveAxisFromDatasets(id, config), defaults.scales[scaleConf.type]);
		const defaultId = getDefaultScaleIDFromAxis(axis, chartIndexAxis);
		const defaultScaleOptions = chartDefaults.scales || {};
		scales[id] = mergeIf(Object.create(null), [
			{ axis },
			scaleConf,
			defaultScaleOptions[axis],
			defaultScaleOptions[defaultId]
		]);
	});
	config.data.datasets.forEach((dataset) => {
		const type = dataset.type || config.type;
		const indexAxis = dataset.indexAxis || getIndexAxis(type, options);
		const defaultScaleOptions = (overrides[type] || {}).scales || {};
		Object.keys(defaultScaleOptions).forEach((defaultID) => {
			const axis = getAxisFromDefaultScaleID(defaultID, indexAxis);
			const id = dataset[axis + "AxisID"] || axis;
			scales[id] = scales[id] || Object.create(null);
			mergeIf(scales[id], [
				{ axis },
				configScales[id],
				defaultScaleOptions[defaultID]
			]);
		});
	});
	Object.keys(scales).forEach((key) => {
		const scale = scales[key];
		mergeIf(scale, [defaults.scales[scale.type], defaults.scale]);
	});
	return scales;
}
function initOptions(config) {
	const options = config.options || (config.options = {});
	options.plugins = valueOrDefault(options.plugins, {});
	options.scales = mergeScaleConfig(config, options);
}
function initData(data) {
	data = data || {};
	data.datasets = data.datasets || [];
	data.labels = data.labels || [];
	return data;
}
function initConfig(config) {
	config = config || {};
	config.data = initData(config.data);
	initOptions(config);
	return config;
}
const keyCache = /* @__PURE__ */ new Map();
const keysCached = /* @__PURE__ */ new Set();
function cachedKeys(cacheKey, generate) {
	let keys = keyCache.get(cacheKey);
	if (!keys) {
		keys = generate();
		keyCache.set(cacheKey, keys);
		keysCached.add(keys);
	}
	return keys;
}
const addIfFound = (set, obj, key) => {
	const opts = resolveObjectKey(obj, key);
	if (opts !== void 0) set.add(opts);
};
var Config = class {
	constructor(config) {
		this._config = initConfig(config);
		this._scopeCache = /* @__PURE__ */ new Map();
		this._resolverCache = /* @__PURE__ */ new Map();
	}
	get platform() {
		return this._config.platform;
	}
	get type() {
		return this._config.type;
	}
	set type(type) {
		this._config.type = type;
	}
	get data() {
		return this._config.data;
	}
	set data(data) {
		this._config.data = initData(data);
	}
	get options() {
		return this._config.options;
	}
	set options(options) {
		this._config.options = options;
	}
	get plugins() {
		return this._config.plugins;
	}
	update() {
		const config = this._config;
		this.clearCache();
		initOptions(config);
	}
	clearCache() {
		this._scopeCache.clear();
		this._resolverCache.clear();
	}
	datasetScopeKeys(datasetType) {
		return cachedKeys(datasetType, () => [[`datasets.${datasetType}`, ""]]);
	}
	datasetAnimationScopeKeys(datasetType, transition) {
		return cachedKeys(`${datasetType}.transition.${transition}`, () => [[`datasets.${datasetType}.transitions.${transition}`, `transitions.${transition}`], [`datasets.${datasetType}`, ""]]);
	}
	datasetElementScopeKeys(datasetType, elementType) {
		return cachedKeys(`${datasetType}-${elementType}`, () => [[
			`datasets.${datasetType}.elements.${elementType}`,
			`datasets.${datasetType}`,
			`elements.${elementType}`,
			""
		]]);
	}
	pluginScopeKeys(plugin) {
		const id = plugin.id;
		const type = this.type;
		return cachedKeys(`${type}-plugin-${id}`, () => [[`plugins.${id}`, ...plugin.additionalOptionScopes || []]]);
	}
	_cachedScopes(mainScope, resetCache) {
		const _scopeCache = this._scopeCache;
		let cache = _scopeCache.get(mainScope);
		if (!cache || resetCache) {
			cache = /* @__PURE__ */ new Map();
			_scopeCache.set(mainScope, cache);
		}
		return cache;
	}
	getOptionScopes(mainScope, keyLists, resetCache) {
		const { options, type } = this;
		const cache = this._cachedScopes(mainScope, resetCache);
		const cached = cache.get(keyLists);
		if (cached) return cached;
		const scopes = /* @__PURE__ */ new Set();
		keyLists.forEach((keys) => {
			if (mainScope) {
				scopes.add(mainScope);
				keys.forEach((key) => addIfFound(scopes, mainScope, key));
			}
			keys.forEach((key) => addIfFound(scopes, options, key));
			keys.forEach((key) => addIfFound(scopes, overrides[type] || {}, key));
			keys.forEach((key) => addIfFound(scopes, defaults, key));
			keys.forEach((key) => addIfFound(scopes, descriptors, key));
		});
		const array = Array.from(scopes);
		if (array.length === 0) array.push(Object.create(null));
		if (keysCached.has(keyLists)) cache.set(keyLists, array);
		return array;
	}
	chartOptionScopes() {
		const { options, type } = this;
		return [
			options,
			overrides[type] || {},
			defaults.datasets[type] || {},
			{ type },
			defaults,
			descriptors
		];
	}
	resolveNamedOptions(scopes, names, context, prefixes = [""]) {
		const result = { $shared: true };
		const { resolver, subPrefixes } = getResolver(this._resolverCache, scopes, prefixes);
		let options = resolver;
		if (needContext(resolver, names)) {
			result.$shared = false;
			context = isFunction(context) ? context() : context;
			const subResolver = this.createResolver(scopes, context, subPrefixes);
			options = _attachContext(resolver, context, subResolver);
		}
		for (const prop of names) result[prop] = options[prop];
		return result;
	}
	createResolver(scopes, context, prefixes = [""], descriptorDefaults) {
		const { resolver } = getResolver(this._resolverCache, scopes, prefixes);
		return isObject(context) ? _attachContext(resolver, context, void 0, descriptorDefaults) : resolver;
	}
};
function getResolver(resolverCache, scopes, prefixes) {
	let cache = resolverCache.get(scopes);
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		resolverCache.set(scopes, cache);
	}
	const cacheKey = prefixes.join();
	let cached = cache.get(cacheKey);
	if (!cached) {
		cached = {
			resolver: _createResolver(scopes, prefixes),
			subPrefixes: prefixes.filter((p) => !p.toLowerCase().includes("hover"))
		};
		cache.set(cacheKey, cached);
	}
	return cached;
}
const hasFunction = (value) => isObject(value) && Object.getOwnPropertyNames(value).reduce((acc, key) => acc || isFunction(value[key]), false);
function needContext(proxy, names) {
	const { isScriptable, isIndexable } = _descriptors(proxy);
	for (const prop of names) {
		const scriptable = isScriptable(prop);
		const indexable = isIndexable(prop);
		const value = (indexable || scriptable) && proxy[prop];
		if (scriptable && (isFunction(value) || hasFunction(value)) || indexable && isArray(value)) return true;
	}
	return false;
}
var version = "4.4.0";
const KNOWN_POSITIONS = [
	"top",
	"bottom",
	"left",
	"right",
	"chartArea"
];
function positionIsHorizontal(position, axis) {
	return position === "top" || position === "bottom" || KNOWN_POSITIONS.indexOf(position) === -1 && axis === "x";
}
function compare2Level(l1, l2) {
	return function(a, b) {
		return a[l1] === b[l1] ? a[l2] - b[l2] : a[l1] - b[l1];
	};
}
function onAnimationsComplete(context) {
	const chart = context.chart;
	const animationOptions = chart.options.animation;
	chart.notifyPlugins("afterRender");
	callback(animationOptions && animationOptions.onComplete, [context], chart);
}
function onAnimationProgress(context) {
	const chart = context.chart;
	const animationOptions = chart.options.animation;
	callback(animationOptions && animationOptions.onProgress, [context], chart);
}
function getCanvas(item) {
	if (_isDomSupported() && typeof item === "string") item = document.getElementById(item);
	else if (item && item.length) item = item[0];
	if (item && item.canvas) item = item.canvas;
	return item;
}
const instances = {};
const getChart = (key) => {
	const canvas = getCanvas(key);
	return Object.values(instances).filter((c) => c.canvas === canvas).pop();
};
function moveNumericKeys(obj, start, move) {
	const keys = Object.keys(obj);
	for (const key of keys) {
		const intKey = +key;
		if (intKey >= start) {
			const value = obj[key];
			delete obj[key];
			if (move > 0 || intKey > start) obj[intKey + move] = value;
		}
	}
}
function determineLastEvent(e, lastEvent, inChartArea, isClick) {
	if (!inChartArea || e.type === "mouseout") return null;
	if (isClick) return lastEvent;
	return e;
}
function getSizeForArea(scale, chartArea, field) {
	return scale.options.clip ? scale[field] : chartArea[field];
}
function getDatasetArea(meta, chartArea) {
	const { xScale, yScale } = meta;
	if (xScale && yScale) return {
		left: getSizeForArea(xScale, chartArea, "left"),
		right: getSizeForArea(xScale, chartArea, "right"),
		top: getSizeForArea(yScale, chartArea, "top"),
		bottom: getSizeForArea(yScale, chartArea, "bottom")
	};
	return chartArea;
}
var Chart = class {
	static defaults = defaults;
	static instances = instances;
	static overrides = overrides;
	static registry = registry;
	static version = version;
	static getChart = getChart;
	static register(...items) {
		registry.add(...items);
		invalidatePlugins();
	}
	static unregister(...items) {
		registry.remove(...items);
		invalidatePlugins();
	}
	constructor(item, userConfig) {
		const config = this.config = new Config(userConfig);
		const initialCanvas = getCanvas(item);
		const existingChart = getChart(initialCanvas);
		if (existingChart) throw new Error("Canvas is already in use. Chart with ID '" + existingChart.id + "' must be destroyed before the canvas with ID '" + existingChart.canvas.id + "' can be reused.");
		const options = config.createResolver(config.chartOptionScopes(), this.getContext());
		this.platform = new (config.platform || (_detectPlatform(initialCanvas)))();
		this.platform.updateConfig(config);
		const context = this.platform.acquireContext(initialCanvas, options.aspectRatio);
		const canvas = context && context.canvas;
		const height = canvas && canvas.height;
		const width = canvas && canvas.width;
		this.id = uid();
		this.ctx = context;
		this.canvas = canvas;
		this.width = width;
		this.height = height;
		this._options = options;
		this._aspectRatio = this.aspectRatio;
		this._layers = [];
		this._metasets = [];
		this._stacks = void 0;
		this.boxes = [];
		this.currentDevicePixelRatio = void 0;
		this.chartArea = void 0;
		this._active = [];
		this._lastEvent = void 0;
		this._listeners = {};
		this._responsiveListeners = void 0;
		this._sortedMetasets = [];
		this.scales = {};
		this._plugins = new PluginService();
		this.$proxies = {};
		this._hiddenIndices = {};
		this.attached = false;
		this._animationsDisabled = void 0;
		this.$context = void 0;
		this._doResize = debounce((mode) => this.update(mode), options.resizeDelay || 0);
		this._dataChanges = [];
		instances[this.id] = this;
		if (!context || !canvas) {
			console.error("Failed to create chart: can't acquire context from the given item");
			return;
		}
		animator.listen(this, "complete", onAnimationsComplete);
		animator.listen(this, "progress", onAnimationProgress);
		this._initialize();
		if (this.attached) this.update();
	}
	get aspectRatio() {
		const { options: { aspectRatio, maintainAspectRatio }, width, height, _aspectRatio } = this;
		if (!isNullOrUndef(aspectRatio)) return aspectRatio;
		if (maintainAspectRatio && _aspectRatio) return _aspectRatio;
		return height ? width / height : null;
	}
	get data() {
		return this.config.data;
	}
	set data(data) {
		this.config.data = data;
	}
	get options() {
		return this._options;
	}
	set options(options) {
		this.config.options = options;
	}
	get registry() {
		return registry;
	}
	_initialize() {
		this.notifyPlugins("beforeInit");
		if (this.options.responsive) this.resize();
		else retinaScale(this, this.options.devicePixelRatio);
		this.bindEvents();
		this.notifyPlugins("afterInit");
		return this;
	}
	clear() {
		clearCanvas(this.canvas, this.ctx);
		return this;
	}
	stop() {
		animator.stop(this);
		return this;
	}
	resize(width, height) {
		if (!animator.running(this)) this._resize(width, height);
		else this._resizeBeforeDraw = {
			width,
			height
		};
	}
	_resize(width, height) {
		const options = this.options;
		const canvas = this.canvas;
		const aspectRatio = options.maintainAspectRatio && this.aspectRatio;
		const newSize = this.platform.getMaximumSize(canvas, width, height, aspectRatio);
		const newRatio = options.devicePixelRatio || this.platform.getDevicePixelRatio();
		const mode = this.width ? "resize" : "attach";
		this.width = newSize.width;
		this.height = newSize.height;
		this._aspectRatio = this.aspectRatio;
		if (!retinaScale(this, newRatio, true)) return;
		this.notifyPlugins("resize", { size: newSize });
		callback(options.onResize, [this, newSize], this);
		if (this.attached) {
			if (this._doResize(mode)) this.render();
		}
	}
	ensureScalesHaveIDs() {
		each(this.options.scales || {}, (axisOptions, axisID) => {
			axisOptions.id = axisID;
		});
	}
	buildOrUpdateScales() {
		const options = this.options;
		const scaleOpts = options.scales;
		const scales = this.scales;
		const updated = Object.keys(scales).reduce((obj, id) => {
			obj[id] = false;
			return obj;
		}, {});
		let items = [];
		if (scaleOpts) items = items.concat(Object.keys(scaleOpts).map((id) => {
			const scaleOptions = scaleOpts[id];
			const axis = determineAxis(id, scaleOptions);
			const isRadial = axis === "r";
			const isHorizontal = axis === "x";
			return {
				options: scaleOptions,
				dposition: isRadial ? "chartArea" : isHorizontal ? "bottom" : "left",
				dtype: isRadial ? "radialLinear" : isHorizontal ? "category" : "linear"
			};
		}));
		each(items, (item) => {
			const scaleOptions = item.options;
			const id = scaleOptions.id;
			const axis = determineAxis(id, scaleOptions);
			const scaleType = valueOrDefault(scaleOptions.type, item.dtype);
			if (scaleOptions.position === void 0 || positionIsHorizontal(scaleOptions.position, axis) !== positionIsHorizontal(item.dposition)) scaleOptions.position = item.dposition;
			updated[id] = true;
			let scale = null;
			if (id in scales && scales[id].type === scaleType) scale = scales[id];
			else {
				scale = new (registry.getScale(scaleType))({
					id,
					type: scaleType,
					ctx: this.ctx,
					chart: this
				});
				scales[scale.id] = scale;
			}
			scale.init(scaleOptions, options);
		});
		each(updated, (hasUpdated, id) => {
			if (!hasUpdated) delete scales[id];
		});
		each(scales, (scale) => {
			layouts.configure(this, scale, scale.options);
			layouts.addBox(this, scale);
		});
	}
	_updateMetasets() {
		const metasets = this._metasets;
		const numData = this.data.datasets.length;
		const numMeta = metasets.length;
		metasets.sort((a, b) => a.index - b.index);
		if (numMeta > numData) {
			for (let i = numData; i < numMeta; ++i) this._destroyDatasetMeta(i);
			metasets.splice(numData, numMeta - numData);
		}
		this._sortedMetasets = metasets.slice(0).sort(compare2Level("order", "index"));
	}
	_removeUnreferencedMetasets() {
		const { _metasets: metasets, data: { datasets } } = this;
		if (metasets.length > datasets.length) delete this._stacks;
		metasets.forEach((meta, index) => {
			if (datasets.filter((x) => x === meta._dataset).length === 0) this._destroyDatasetMeta(index);
		});
	}
	buildOrUpdateControllers() {
		const newControllers = [];
		const datasets = this.data.datasets;
		let i, ilen;
		this._removeUnreferencedMetasets();
		for (i = 0, ilen = datasets.length; i < ilen; i++) {
			const dataset = datasets[i];
			let meta = this.getDatasetMeta(i);
			const type = dataset.type || this.config.type;
			if (meta.type && meta.type !== type) {
				this._destroyDatasetMeta(i);
				meta = this.getDatasetMeta(i);
			}
			meta.type = type;
			meta.indexAxis = dataset.indexAxis || getIndexAxis(type, this.options);
			meta.order = dataset.order || 0;
			meta.index = i;
			meta.label = "" + dataset.label;
			meta.visible = this.isDatasetVisible(i);
			if (meta.controller) {
				meta.controller.updateIndex(i);
				meta.controller.linkScales();
			} else {
				const ControllerClass = registry.getController(type);
				const { datasetElementType, dataElementType } = defaults.datasets[type];
				Object.assign(ControllerClass, {
					dataElementType: registry.getElement(dataElementType),
					datasetElementType: datasetElementType && registry.getElement(datasetElementType)
				});
				meta.controller = new ControllerClass(this, i);
				newControllers.push(meta.controller);
			}
		}
		this._updateMetasets();
		return newControllers;
	}
	_resetElements() {
		each(this.data.datasets, (dataset, datasetIndex) => {
			this.getDatasetMeta(datasetIndex).controller.reset();
		}, this);
	}
	reset() {
		this._resetElements();
		this.notifyPlugins("reset");
	}
	update(mode) {
		const config = this.config;
		config.update();
		const options = this._options = config.createResolver(config.chartOptionScopes(), this.getContext());
		const animsDisabled = this._animationsDisabled = !options.animation;
		this._updateScales();
		this._checkEventBindings();
		this._updateHiddenIndices();
		this._plugins.invalidate();
		if (this.notifyPlugins("beforeUpdate", {
			mode,
			cancelable: true
		}) === false) return;
		const newControllers = this.buildOrUpdateControllers();
		this.notifyPlugins("beforeElementsUpdate");
		let minPadding = 0;
		for (let i = 0, ilen = this.data.datasets.length; i < ilen; i++) {
			const { controller } = this.getDatasetMeta(i);
			const reset = !animsDisabled && newControllers.indexOf(controller) === -1;
			controller.buildOrUpdateElements(reset);
			minPadding = Math.max(+controller.getMaxOverflow(), minPadding);
		}
		minPadding = this._minPadding = options.layout.autoPadding ? minPadding : 0;
		this._updateLayout(minPadding);
		if (!animsDisabled) each(newControllers, (controller) => {
			controller.reset();
		});
		this._updateDatasets(mode);
		this.notifyPlugins("afterUpdate", { mode });
		this._layers.sort(compare2Level("z", "_idx"));
		const { _active, _lastEvent } = this;
		if (_lastEvent) this._eventHandler(_lastEvent, true);
		else if (_active.length) this._updateHoverStyles(_active, _active, true);
		this.render();
	}
	_updateScales() {
		each(this.scales, (scale) => {
			layouts.removeBox(this, scale);
		});
		this.ensureScalesHaveIDs();
		this.buildOrUpdateScales();
	}
	_checkEventBindings() {
		const options = this.options;
		if (!setsEqual(new Set(Object.keys(this._listeners)), new Set(options.events)) || !!this._responsiveListeners !== options.responsive) {
			this.unbindEvents();
			this.bindEvents();
		}
	}
	_updateHiddenIndices() {
		const { _hiddenIndices } = this;
		const changes = this._getUniformDataChanges() || [];
		for (const { method, start, count } of changes) moveNumericKeys(_hiddenIndices, start, method === "_removeElements" ? -count : count);
	}
	_getUniformDataChanges() {
		const _dataChanges = this._dataChanges;
		if (!_dataChanges || !_dataChanges.length) return;
		this._dataChanges = [];
		const datasetCount = this.data.datasets.length;
		const makeSet = (idx) => new Set(_dataChanges.filter((c) => c[0] === idx).map((c, i) => i + "," + c.splice(1).join(",")));
		const changeSet = makeSet(0);
		for (let i = 1; i < datasetCount; i++) if (!setsEqual(changeSet, makeSet(i))) return;
		return Array.from(changeSet).map((c) => c.split(",")).map((a) => ({
			method: a[1],
			start: +a[2],
			count: +a[3]
		}));
	}
	_updateLayout(minPadding) {
		if (this.notifyPlugins("beforeLayout", { cancelable: true }) === false) return;
		layouts.update(this, this.width, this.height, minPadding);
		const area = this.chartArea;
		const noArea = area.width <= 0 || area.height <= 0;
		this._layers = [];
		each(this.boxes, (box) => {
			if (noArea && box.position === "chartArea") return;
			if (box.configure) box.configure();
			this._layers.push(...box._layers());
		}, this);
		this._layers.forEach((item, index) => {
			item._idx = index;
		});
		this.notifyPlugins("afterLayout");
	}
	_updateDatasets(mode) {
		if (this.notifyPlugins("beforeDatasetsUpdate", {
			mode,
			cancelable: true
		}) === false) return;
		for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) this.getDatasetMeta(i).controller.configure();
		for (let i = 0, ilen = this.data.datasets.length; i < ilen; ++i) this._updateDataset(i, isFunction(mode) ? mode({ datasetIndex: i }) : mode);
		this.notifyPlugins("afterDatasetsUpdate", { mode });
	}
	_updateDataset(index, mode) {
		const meta = this.getDatasetMeta(index);
		const args = {
			meta,
			index,
			mode,
			cancelable: true
		};
		if (this.notifyPlugins("beforeDatasetUpdate", args) === false) return;
		meta.controller._update(mode);
		args.cancelable = false;
		this.notifyPlugins("afterDatasetUpdate", args);
	}
	render() {
		if (this.notifyPlugins("beforeRender", { cancelable: true }) === false) return;
		if (animator.has(this)) {
			if (this.attached && !animator.running(this)) animator.start(this);
		} else {
			this.draw();
			onAnimationsComplete({ chart: this });
		}
	}
	draw() {
		let i;
		if (this._resizeBeforeDraw) {
			const { width, height } = this._resizeBeforeDraw;
			this._resize(width, height);
			this._resizeBeforeDraw = null;
		}
		this.clear();
		if (this.width <= 0 || this.height <= 0) return;
		if (this.notifyPlugins("beforeDraw", { cancelable: true }) === false) return;
		const layers = this._layers;
		for (i = 0; i < layers.length && layers[i].z <= 0; ++i) layers[i].draw(this.chartArea);
		this._drawDatasets();
		for (; i < layers.length; ++i) layers[i].draw(this.chartArea);
		this.notifyPlugins("afterDraw");
	}
	_getSortedDatasetMetas(filterVisible) {
		const metasets = this._sortedMetasets;
		const result = [];
		let i, ilen;
		for (i = 0, ilen = metasets.length; i < ilen; ++i) {
			const meta = metasets[i];
			if (!filterVisible || meta.visible) result.push(meta);
		}
		return result;
	}
	getSortedVisibleDatasetMetas() {
		return this._getSortedDatasetMetas(true);
	}
	_drawDatasets() {
		if (this.notifyPlugins("beforeDatasetsDraw", { cancelable: true }) === false) return;
		const metasets = this.getSortedVisibleDatasetMetas();
		for (let i = metasets.length - 1; i >= 0; --i) this._drawDataset(metasets[i]);
		this.notifyPlugins("afterDatasetsDraw");
	}
	_drawDataset(meta) {
		const ctx = this.ctx;
		const clip = meta._clip;
		const useClip = !clip.disabled;
		const area = getDatasetArea(meta, this.chartArea);
		const args = {
			meta,
			index: meta.index,
			cancelable: true
		};
		if (this.notifyPlugins("beforeDatasetDraw", args) === false) return;
		if (useClip) clipArea(ctx, {
			left: clip.left === false ? 0 : area.left - clip.left,
			right: clip.right === false ? this.width : area.right + clip.right,
			top: clip.top === false ? 0 : area.top - clip.top,
			bottom: clip.bottom === false ? this.height : area.bottom + clip.bottom
		});
		meta.controller.draw();
		if (useClip) unclipArea(ctx);
		args.cancelable = false;
		this.notifyPlugins("afterDatasetDraw", args);
	}
	isPointInArea(point) {
		return _isPointInArea(point, this.chartArea, this._minPadding);
	}
	getElementsAtEventForMode(e, mode, options, useFinalPosition) {
		const method = Interaction.modes[mode];
		if (typeof method === "function") return method(this, e, options, useFinalPosition);
		return [];
	}
	getDatasetMeta(datasetIndex) {
		const dataset = this.data.datasets[datasetIndex];
		const metasets = this._metasets;
		let meta = metasets.filter((x) => x && x._dataset === dataset).pop();
		if (!meta) {
			meta = {
				type: null,
				data: [],
				dataset: null,
				controller: null,
				hidden: null,
				xAxisID: null,
				yAxisID: null,
				order: dataset && dataset.order || 0,
				index: datasetIndex,
				_dataset: dataset,
				_parsed: [],
				_sorted: false
			};
			metasets.push(meta);
		}
		return meta;
	}
	getContext() {
		return this.$context || (this.$context = createContext(null, {
			chart: this,
			type: "chart"
		}));
	}
	getVisibleDatasetCount() {
		return this.getSortedVisibleDatasetMetas().length;
	}
	isDatasetVisible(datasetIndex) {
		const dataset = this.data.datasets[datasetIndex];
		if (!dataset) return false;
		const meta = this.getDatasetMeta(datasetIndex);
		return typeof meta.hidden === "boolean" ? !meta.hidden : !dataset.hidden;
	}
	setDatasetVisibility(datasetIndex, visible) {
		const meta = this.getDatasetMeta(datasetIndex);
		meta.hidden = !visible;
	}
	toggleDataVisibility(index) {
		this._hiddenIndices[index] = !this._hiddenIndices[index];
	}
	getDataVisibility(index) {
		return !this._hiddenIndices[index];
	}
	_updateVisibility(datasetIndex, dataIndex, visible) {
		const mode = visible ? "show" : "hide";
		const meta = this.getDatasetMeta(datasetIndex);
		const anims = meta.controller._resolveAnimations(void 0, mode);
		if (defined(dataIndex)) {
			meta.data[dataIndex].hidden = !visible;
			this.update();
		} else {
			this.setDatasetVisibility(datasetIndex, visible);
			anims.update(meta, { visible });
			this.update((ctx) => ctx.datasetIndex === datasetIndex ? mode : void 0);
		}
	}
	hide(datasetIndex, dataIndex) {
		this._updateVisibility(datasetIndex, dataIndex, false);
	}
	show(datasetIndex, dataIndex) {
		this._updateVisibility(datasetIndex, dataIndex, true);
	}
	_destroyDatasetMeta(datasetIndex) {
		const meta = this._metasets[datasetIndex];
		if (meta && meta.controller) meta.controller._destroy();
		delete this._metasets[datasetIndex];
	}
	_stop() {
		let i, ilen;
		this.stop();
		animator.remove(this);
		for (i = 0, ilen = this.data.datasets.length; i < ilen; ++i) this._destroyDatasetMeta(i);
	}
	destroy() {
		this.notifyPlugins("beforeDestroy");
		const { canvas, ctx } = this;
		this._stop();
		this.config.clearCache();
		if (canvas) {
			this.unbindEvents();
			clearCanvas(canvas, ctx);
			this.platform.releaseContext(ctx);
			this.canvas = null;
			this.ctx = null;
		}
		delete instances[this.id];
		this.notifyPlugins("afterDestroy");
	}
	toBase64Image(...args) {
		return this.canvas.toDataURL(...args);
	}
	bindEvents() {
		this.bindUserEvents();
		if (this.options.responsive) this.bindResponsiveEvents();
		else this.attached = true;
	}
	bindUserEvents() {
		const listeners = this._listeners;
		const platform = this.platform;
		const _add = (type, listener) => {
			platform.addEventListener(this, type, listener);
			listeners[type] = listener;
		};
		const listener = (e, x, y) => {
			e.offsetX = x;
			e.offsetY = y;
			this._eventHandler(e);
		};
		each(this.options.events, (type) => _add(type, listener));
	}
	bindResponsiveEvents() {
		if (!this._responsiveListeners) this._responsiveListeners = {};
		const listeners = this._responsiveListeners;
		const platform = this.platform;
		const _add = (type, listener) => {
			platform.addEventListener(this, type, listener);
			listeners[type] = listener;
		};
		const _remove = (type, listener) => {
			if (listeners[type]) {
				platform.removeEventListener(this, type, listener);
				delete listeners[type];
			}
		};
		const listener = (width, height) => {
			if (this.canvas) this.resize(width, height);
		};
		let detached;
		const attached = () => {
			_remove("attach", attached);
			this.attached = true;
			this.resize();
			_add("resize", listener);
			_add("detach", detached);
		};
		detached = () => {
			this.attached = false;
			_remove("resize", listener);
			this._stop();
			this._resize(0, 0);
			_add("attach", attached);
		};
		if (platform.isAttached(this.canvas)) attached();
		else detached();
	}
	unbindEvents() {
		each(this._listeners, (listener, type) => {
			this.platform.removeEventListener(this, type, listener);
		});
		this._listeners = {};
		each(this._responsiveListeners, (listener, type) => {
			this.platform.removeEventListener(this, type, listener);
		});
		this._responsiveListeners = void 0;
	}
	updateHoverStyle(items, mode, enabled) {
		const prefix = enabled ? "set" : "remove";
		let meta, item, i, ilen;
		if (mode === "dataset") {
			meta = this.getDatasetMeta(items[0].datasetIndex);
			meta.controller["_" + prefix + "DatasetHoverStyle"]();
		}
		for (i = 0, ilen = items.length; i < ilen; ++i) {
			item = items[i];
			const controller = item && this.getDatasetMeta(item.datasetIndex).controller;
			if (controller) controller[prefix + "HoverStyle"](item.element, item.datasetIndex, item.index);
		}
	}
	getActiveElements() {
		return this._active || [];
	}
	setActiveElements(activeElements) {
		const lastActive = this._active || [];
		const active = activeElements.map(({ datasetIndex, index }) => {
			const meta = this.getDatasetMeta(datasetIndex);
			if (!meta) throw new Error("No dataset found at index " + datasetIndex);
			return {
				datasetIndex,
				element: meta.data[index],
				index
			};
		});
		if (!_elementsEqual(active, lastActive)) {
			this._active = active;
			this._lastEvent = null;
			this._updateHoverStyles(active, lastActive);
		}
	}
	notifyPlugins(hook, args, filter) {
		return this._plugins.notify(this, hook, args, filter);
	}
	isPluginEnabled(pluginId) {
		return this._plugins._cache.filter((p) => p.plugin.id === pluginId).length === 1;
	}
	_updateHoverStyles(active, lastActive, replay) {
		const hoverOptions = this.options.hover;
		const diff = (a, b) => a.filter((x) => !b.some((y) => x.datasetIndex === y.datasetIndex && x.index === y.index));
		const deactivated = diff(lastActive, active);
		const activated = replay ? active : diff(active, lastActive);
		if (deactivated.length) this.updateHoverStyle(deactivated, hoverOptions.mode, false);
		if (activated.length && hoverOptions.mode) this.updateHoverStyle(activated, hoverOptions.mode, true);
	}
	_eventHandler(e, replay) {
		const args = {
			event: e,
			replay,
			cancelable: true,
			inChartArea: this.isPointInArea(e)
		};
		const eventFilter = (plugin) => (plugin.options.events || this.options.events).includes(e.native.type);
		if (this.notifyPlugins("beforeEvent", args, eventFilter) === false) return;
		const changed = this._handleEvent(e, replay, args.inChartArea);
		args.cancelable = false;
		this.notifyPlugins("afterEvent", args, eventFilter);
		if (changed || args.changed) this.render();
		return this;
	}
	_handleEvent(e, replay, inChartArea) {
		const { _active: lastActive = [], options } = this;
		const useFinalPosition = replay;
		const active = this._getActiveElements(e, lastActive, inChartArea, useFinalPosition);
		const isClick = _isClickEvent(e);
		const lastEvent = determineLastEvent(e, this._lastEvent, inChartArea, isClick);
		if (inChartArea) {
			this._lastEvent = null;
			callback(options.onHover, [
				e,
				active,
				this
			], this);
			if (isClick) callback(options.onClick, [
				e,
				active,
				this
			], this);
		}
		const changed = !_elementsEqual(active, lastActive);
		if (changed || replay) {
			this._active = active;
			this._updateHoverStyles(active, lastActive, replay);
		}
		this._lastEvent = lastEvent;
		return changed;
	}
	_getActiveElements(e, lastActive, inChartArea, useFinalPosition) {
		if (e.type === "mouseout") return [];
		if (!inChartArea) return lastActive;
		const hoverOptions = this.options.hover;
		return this.getElementsAtEventForMode(e, hoverOptions.mode, hoverOptions, useFinalPosition);
	}
};
function invalidatePlugins() {
	return each(Chart.instances, (chart) => chart._plugins.invalidate());
}
function clipArc(ctx, element, endAngle) {
	const { startAngle, pixelMargin, x, y, outerRadius, innerRadius } = element;
	let angleMargin = pixelMargin / outerRadius;
	ctx.beginPath();
	ctx.arc(x, y, outerRadius, startAngle - angleMargin, endAngle + angleMargin);
	if (innerRadius > pixelMargin) {
		angleMargin = pixelMargin / innerRadius;
		ctx.arc(x, y, innerRadius, endAngle + angleMargin, startAngle - angleMargin, true);
	} else ctx.arc(x, y, pixelMargin, endAngle + HALF_PI, startAngle - HALF_PI);
	ctx.closePath();
	ctx.clip();
}
function toRadiusCorners(value) {
	return _readValueToProps(value, [
		"outerStart",
		"outerEnd",
		"innerStart",
		"innerEnd"
	]);
}
function parseBorderRadius$1(arc, innerRadius, outerRadius, angleDelta) {
	const o = toRadiusCorners(arc.options.borderRadius);
	const halfThickness = (outerRadius - innerRadius) / 2;
	const innerLimit = Math.min(halfThickness, angleDelta * innerRadius / 2);
	const computeOuterLimit = (val) => {
		const outerArcLimit = (outerRadius - Math.min(halfThickness, val)) * angleDelta / 2;
		return _limitValue(val, 0, Math.min(halfThickness, outerArcLimit));
	};
	return {
		outerStart: computeOuterLimit(o.outerStart),
		outerEnd: computeOuterLimit(o.outerEnd),
		innerStart: _limitValue(o.innerStart, 0, innerLimit),
		innerEnd: _limitValue(o.innerEnd, 0, innerLimit)
	};
}
function rThetaToXY(r, theta, x, y) {
	return {
		x: x + r * Math.cos(theta),
		y: y + r * Math.sin(theta)
	};
}
function pathArc(ctx, element, offset, spacing, end, circular) {
	const { x, y, startAngle: start, pixelMargin, innerRadius: innerR } = element;
	const outerRadius = Math.max(element.outerRadius + spacing + offset - pixelMargin, 0);
	const innerRadius = innerR > 0 ? innerR + spacing + offset + pixelMargin : 0;
	let spacingOffset = 0;
	const alpha = end - start;
	if (spacing) {
		const avNogSpacingRadius = ((innerR > 0 ? innerR - spacing : 0) + (outerRadius > 0 ? outerRadius - spacing : 0)) / 2;
		spacingOffset = (alpha - (avNogSpacingRadius !== 0 ? alpha * avNogSpacingRadius / (avNogSpacingRadius + spacing) : alpha)) / 2;
	}
	const angleOffset = (alpha - Math.max(.001, alpha * outerRadius - offset / PI) / outerRadius) / 2;
	const startAngle = start + angleOffset + spacingOffset;
	const endAngle = end - angleOffset - spacingOffset;
	const { outerStart, outerEnd, innerStart, innerEnd } = parseBorderRadius$1(element, innerRadius, outerRadius, endAngle - startAngle);
	const outerStartAdjustedRadius = outerRadius - outerStart;
	const outerEndAdjustedRadius = outerRadius - outerEnd;
	const outerStartAdjustedAngle = startAngle + outerStart / outerStartAdjustedRadius;
	const outerEndAdjustedAngle = endAngle - outerEnd / outerEndAdjustedRadius;
	const innerStartAdjustedRadius = innerRadius + innerStart;
	const innerEndAdjustedRadius = innerRadius + innerEnd;
	const innerStartAdjustedAngle = startAngle + innerStart / innerStartAdjustedRadius;
	const innerEndAdjustedAngle = endAngle - innerEnd / innerEndAdjustedRadius;
	ctx.beginPath();
	if (circular) {
		const outerMidAdjustedAngle = (outerStartAdjustedAngle + outerEndAdjustedAngle) / 2;
		ctx.arc(x, y, outerRadius, outerStartAdjustedAngle, outerMidAdjustedAngle);
		ctx.arc(x, y, outerRadius, outerMidAdjustedAngle, outerEndAdjustedAngle);
		if (outerEnd > 0) {
			const pCenter = rThetaToXY(outerEndAdjustedRadius, outerEndAdjustedAngle, x, y);
			ctx.arc(pCenter.x, pCenter.y, outerEnd, outerEndAdjustedAngle, endAngle + HALF_PI);
		}
		const p4 = rThetaToXY(innerEndAdjustedRadius, endAngle, x, y);
		ctx.lineTo(p4.x, p4.y);
		if (innerEnd > 0) {
			const pCenter = rThetaToXY(innerEndAdjustedRadius, innerEndAdjustedAngle, x, y);
			ctx.arc(pCenter.x, pCenter.y, innerEnd, endAngle + HALF_PI, innerEndAdjustedAngle + Math.PI);
		}
		const innerMidAdjustedAngle = (endAngle - innerEnd / innerRadius + (startAngle + innerStart / innerRadius)) / 2;
		ctx.arc(x, y, innerRadius, endAngle - innerEnd / innerRadius, innerMidAdjustedAngle, true);
		ctx.arc(x, y, innerRadius, innerMidAdjustedAngle, startAngle + innerStart / innerRadius, true);
		if (innerStart > 0) {
			const pCenter = rThetaToXY(innerStartAdjustedRadius, innerStartAdjustedAngle, x, y);
			ctx.arc(pCenter.x, pCenter.y, innerStart, innerStartAdjustedAngle + Math.PI, startAngle - HALF_PI);
		}
		const p8 = rThetaToXY(outerStartAdjustedRadius, startAngle, x, y);
		ctx.lineTo(p8.x, p8.y);
		if (outerStart > 0) {
			const pCenter = rThetaToXY(outerStartAdjustedRadius, outerStartAdjustedAngle, x, y);
			ctx.arc(pCenter.x, pCenter.y, outerStart, startAngle - HALF_PI, outerStartAdjustedAngle);
		}
	} else {
		ctx.moveTo(x, y);
		const outerStartX = Math.cos(outerStartAdjustedAngle) * outerRadius + x;
		const outerStartY = Math.sin(outerStartAdjustedAngle) * outerRadius + y;
		ctx.lineTo(outerStartX, outerStartY);
		const outerEndX = Math.cos(outerEndAdjustedAngle) * outerRadius + x;
		const outerEndY = Math.sin(outerEndAdjustedAngle) * outerRadius + y;
		ctx.lineTo(outerEndX, outerEndY);
	}
	ctx.closePath();
}
function drawArc(ctx, element, offset, spacing, circular) {
	const { fullCircles, startAngle, circumference } = element;
	let endAngle = element.endAngle;
	if (fullCircles) {
		pathArc(ctx, element, offset, spacing, endAngle, circular);
		for (let i = 0; i < fullCircles; ++i) ctx.fill();
		if (!isNaN(circumference)) endAngle = startAngle + (circumference % TAU || TAU);
	}
	pathArc(ctx, element, offset, spacing, endAngle, circular);
	ctx.fill();
	return endAngle;
}
function drawBorder(ctx, element, offset, spacing, circular) {
	const { fullCircles, startAngle, circumference, options } = element;
	const { borderWidth, borderJoinStyle, borderDash, borderDashOffset } = options;
	const inner = options.borderAlign === "inner";
	if (!borderWidth) return;
	ctx.setLineDash(borderDash || []);
	ctx.lineDashOffset = borderDashOffset;
	if (inner) {
		ctx.lineWidth = borderWidth * 2;
		ctx.lineJoin = borderJoinStyle || "round";
	} else {
		ctx.lineWidth = borderWidth;
		ctx.lineJoin = borderJoinStyle || "bevel";
	}
	let endAngle = element.endAngle;
	if (fullCircles) {
		pathArc(ctx, element, offset, spacing, endAngle, circular);
		for (let i = 0; i < fullCircles; ++i) ctx.stroke();
		if (!isNaN(circumference)) endAngle = startAngle + (circumference % TAU || TAU);
	}
	if (inner) clipArc(ctx, element, endAngle);
	if (!fullCircles) {
		pathArc(ctx, element, offset, spacing, endAngle, circular);
		ctx.stroke();
	}
}
var ArcElement = class extends Element {
	static id = "arc";
	static defaults = {
		borderAlign: "center",
		borderColor: "#fff",
		borderDash: [],
		borderDashOffset: 0,
		borderJoinStyle: void 0,
		borderRadius: 0,
		borderWidth: 2,
		offset: 0,
		spacing: 0,
		angle: void 0,
		circular: true
	};
	static defaultRoutes = { backgroundColor: "backgroundColor" };
	static descriptors = {
		_scriptable: true,
		_indexable: (name) => name !== "borderDash"
	};
	circumference;
	endAngle;
	fullCircles;
	innerRadius;
	outerRadius;
	pixelMargin;
	startAngle;
	constructor(cfg) {
		super();
		this.options = void 0;
		this.circumference = void 0;
		this.startAngle = void 0;
		this.endAngle = void 0;
		this.innerRadius = void 0;
		this.outerRadius = void 0;
		this.pixelMargin = 0;
		this.fullCircles = 0;
		if (cfg) Object.assign(this, cfg);
	}
	inRange(chartX, chartY, useFinalPosition) {
		const { angle, distance } = getAngleFromPoint(this.getProps(["x", "y"], useFinalPosition), {
			x: chartX,
			y: chartY
		});
		const { startAngle, endAngle, innerRadius, outerRadius, circumference } = this.getProps([
			"startAngle",
			"endAngle",
			"innerRadius",
			"outerRadius",
			"circumference"
		], useFinalPosition);
		const rAdjust = (this.options.spacing + this.options.borderWidth) / 2;
		const betweenAngles = valueOrDefault(circumference, endAngle - startAngle) >= TAU || _angleBetween(angle, startAngle, endAngle);
		const withinRadius = _isBetween(distance, innerRadius + rAdjust, outerRadius + rAdjust);
		return betweenAngles && withinRadius;
	}
	getCenterPoint(useFinalPosition) {
		const { x, y, startAngle, endAngle, innerRadius, outerRadius } = this.getProps([
			"x",
			"y",
			"startAngle",
			"endAngle",
			"innerRadius",
			"outerRadius"
		], useFinalPosition);
		const { offset, spacing } = this.options;
		const halfAngle = (startAngle + endAngle) / 2;
		const halfRadius = (innerRadius + outerRadius + spacing + offset) / 2;
		return {
			x: x + Math.cos(halfAngle) * halfRadius,
			y: y + Math.sin(halfAngle) * halfRadius
		};
	}
	tooltipPosition(useFinalPosition) {
		return this.getCenterPoint(useFinalPosition);
	}
	draw(ctx) {
		const { options, circumference } = this;
		const offset = (options.offset || 0) / 4;
		const spacing = (options.spacing || 0) / 2;
		const circular = options.circular;
		this.pixelMargin = options.borderAlign === "inner" ? .33 : 0;
		this.fullCircles = circumference > TAU ? Math.floor(circumference / TAU) : 0;
		if (circumference === 0 || this.innerRadius < 0 || this.outerRadius < 0) return;
		ctx.save();
		const halfAngle = (this.startAngle + this.endAngle) / 2;
		ctx.translate(Math.cos(halfAngle) * offset, Math.sin(halfAngle) * offset);
		const radiusOffset = offset * (1 - Math.sin(Math.min(PI, circumference || 0)));
		ctx.fillStyle = options.backgroundColor;
		ctx.strokeStyle = options.borderColor;
		drawArc(ctx, this, radiusOffset, spacing, circular);
		drawBorder(ctx, this, radiusOffset, spacing, circular);
		ctx.restore();
	}
};
function setStyle(ctx, options, style = options) {
	ctx.lineCap = valueOrDefault(style.borderCapStyle, options.borderCapStyle);
	ctx.setLineDash(valueOrDefault(style.borderDash, options.borderDash));
	ctx.lineDashOffset = valueOrDefault(style.borderDashOffset, options.borderDashOffset);
	ctx.lineJoin = valueOrDefault(style.borderJoinStyle, options.borderJoinStyle);
	ctx.lineWidth = valueOrDefault(style.borderWidth, options.borderWidth);
	ctx.strokeStyle = valueOrDefault(style.borderColor, options.borderColor);
}
function lineTo(ctx, previous, target) {
	ctx.lineTo(target.x, target.y);
}
function getLineMethod(options) {
	if (options.stepped) return _steppedLineTo;
	if (options.tension || options.cubicInterpolationMode === "monotone") return _bezierCurveTo;
	return lineTo;
}
function pathVars(points, segment, params = {}) {
	const count = points.length;
	const { start: paramsStart = 0, end: paramsEnd = count - 1 } = params;
	const { start: segmentStart, end: segmentEnd } = segment;
	const start = Math.max(paramsStart, segmentStart);
	const end = Math.min(paramsEnd, segmentEnd);
	const outside = paramsStart < segmentStart && paramsEnd < segmentStart || paramsStart > segmentEnd && paramsEnd > segmentEnd;
	return {
		count,
		start,
		loop: segment.loop,
		ilen: end < start && !outside ? count + end - start : end - start
	};
}
function pathSegment(ctx, line, segment, params) {
	const { points, options } = line;
	const { count, start, loop, ilen } = pathVars(points, segment, params);
	const lineMethod = getLineMethod(options);
	let { move = true, reverse } = params || {};
	let i, point, prev;
	for (i = 0; i <= ilen; ++i) {
		point = points[(start + (reverse ? ilen - i : i)) % count];
		if (point.skip) continue;
		else if (move) {
			ctx.moveTo(point.x, point.y);
			move = false;
		} else lineMethod(ctx, prev, point, reverse, options.stepped);
		prev = point;
	}
	if (loop) {
		point = points[(start + (reverse ? ilen : 0)) % count];
		lineMethod(ctx, prev, point, reverse, options.stepped);
	}
	return !!loop;
}
function fastPathSegment(ctx, line, segment, params) {
	const points = line.points;
	const { count, start, ilen } = pathVars(points, segment, params);
	const { move = true, reverse } = params || {};
	let avgX = 0;
	let countX = 0;
	let i, point, prevX, minY, maxY, lastY;
	const pointIndex = (index) => (start + (reverse ? ilen - index : index)) % count;
	const drawX = () => {
		if (minY !== maxY) {
			ctx.lineTo(avgX, maxY);
			ctx.lineTo(avgX, minY);
			ctx.lineTo(avgX, lastY);
		}
	};
	if (move) {
		point = points[pointIndex(0)];
		ctx.moveTo(point.x, point.y);
	}
	for (i = 0; i <= ilen; ++i) {
		point = points[pointIndex(i)];
		if (point.skip) continue;
		const x = point.x;
		const y = point.y;
		const truncX = x | 0;
		if (truncX === prevX) {
			if (y < minY) minY = y;
			else if (y > maxY) maxY = y;
			avgX = (countX * avgX + x) / ++countX;
		} else {
			drawX();
			ctx.lineTo(x, y);
			prevX = truncX;
			countX = 0;
			minY = maxY = y;
		}
		lastY = y;
	}
	drawX();
}
function _getSegmentMethod(line) {
	const opts = line.options;
	const borderDash = opts.borderDash && opts.borderDash.length;
	return !line._decimated && !line._loop && !opts.tension && opts.cubicInterpolationMode !== "monotone" && !opts.stepped && !borderDash ? fastPathSegment : pathSegment;
}
function _getInterpolationMethod(options) {
	if (options.stepped) return _steppedInterpolation;
	if (options.tension || options.cubicInterpolationMode === "monotone") return _bezierInterpolation;
	return _pointInLine;
}
function strokePathWithCache(ctx, line, start, count) {
	let path = line._path;
	if (!path) {
		path = line._path = new Path2D();
		if (line.path(path, start, count)) path.closePath();
	}
	setStyle(ctx, line.options);
	ctx.stroke(path);
}
function strokePathDirect(ctx, line, start, count) {
	const { segments, options } = line;
	const segmentMethod = _getSegmentMethod(line);
	for (const segment of segments) {
		setStyle(ctx, options, segment.style);
		ctx.beginPath();
		if (segmentMethod(ctx, line, segment, {
			start,
			end: start + count - 1
		})) ctx.closePath();
		ctx.stroke();
	}
}
const usePath2D = typeof Path2D === "function";
function draw(ctx, line, start, count) {
	if (usePath2D && !line.options.segment) strokePathWithCache(ctx, line, start, count);
	else strokePathDirect(ctx, line, start, count);
}
var LineElement = class extends Element {
	static id = "line";
	static defaults = {
		borderCapStyle: "butt",
		borderDash: [],
		borderDashOffset: 0,
		borderJoinStyle: "miter",
		borderWidth: 3,
		capBezierPoints: true,
		cubicInterpolationMode: "default",
		fill: false,
		spanGaps: false,
		stepped: false,
		tension: 0
	};
	static defaultRoutes = {
		backgroundColor: "backgroundColor",
		borderColor: "borderColor"
	};
	static descriptors = {
		_scriptable: true,
		_indexable: (name) => name !== "borderDash" && name !== "fill"
	};
	constructor(cfg) {
		super();
		this.animated = true;
		this.options = void 0;
		this._chart = void 0;
		this._loop = void 0;
		this._fullLoop = void 0;
		this._path = void 0;
		this._points = void 0;
		this._segments = void 0;
		this._decimated = false;
		this._pointsUpdated = false;
		this._datasetIndex = void 0;
		if (cfg) Object.assign(this, cfg);
	}
	updateControlPoints(chartArea, indexAxis) {
		const options = this.options;
		if ((options.tension || options.cubicInterpolationMode === "monotone") && !options.stepped && !this._pointsUpdated) {
			const loop = options.spanGaps ? this._loop : this._fullLoop;
			_updateBezierControlPoints(this._points, options, chartArea, loop, indexAxis);
			this._pointsUpdated = true;
		}
	}
	set points(points) {
		this._points = points;
		delete this._segments;
		delete this._path;
		this._pointsUpdated = false;
	}
	get points() {
		return this._points;
	}
	get segments() {
		return this._segments || (this._segments = _computeSegments(this, this.options.segment));
	}
	first() {
		const segments = this.segments;
		const points = this.points;
		return segments.length && points[segments[0].start];
	}
	last() {
		const segments = this.segments;
		const points = this.points;
		const count = segments.length;
		return count && points[segments[count - 1].end];
	}
	interpolate(point, property) {
		const options = this.options;
		const value = point[property];
		const points = this.points;
		const segments = _boundSegments(this, {
			property,
			start: value,
			end: value
		});
		if (!segments.length) return;
		const result = [];
		const _interpolate = _getInterpolationMethod(options);
		let i, ilen;
		for (i = 0, ilen = segments.length; i < ilen; ++i) {
			const { start, end } = segments[i];
			const p1 = points[start];
			const p2 = points[end];
			if (p1 === p2) {
				result.push(p1);
				continue;
			}
			const interpolated = _interpolate(p1, p2, Math.abs((value - p1[property]) / (p2[property] - p1[property])), options.stepped);
			interpolated[property] = point[property];
			result.push(interpolated);
		}
		return result.length === 1 ? result[0] : result;
	}
	pathSegment(ctx, segment, params) {
		return _getSegmentMethod(this)(ctx, this, segment, params);
	}
	path(ctx, start, count) {
		const segments = this.segments;
		const segmentMethod = _getSegmentMethod(this);
		let loop = this._loop;
		start = start || 0;
		count = count || this.points.length - start;
		for (const segment of segments) loop &= segmentMethod(ctx, this, segment, {
			start,
			end: start + count - 1
		});
		return !!loop;
	}
	draw(ctx, chartArea, start, count) {
		const options = this.options || {};
		if ((this.points || []).length && options.borderWidth) {
			ctx.save();
			draw(ctx, this, start, count);
			ctx.restore();
		}
		if (this.animated) {
			this._pointsUpdated = false;
			this._path = void 0;
		}
	}
};
function inRange$1(el, pos, axis, useFinalPosition) {
	const options = el.options;
	const { [axis]: value } = el.getProps([axis], useFinalPosition);
	return Math.abs(pos - value) < options.radius + options.hitRadius;
}
var PointElement = class extends Element {
	static id = "point";
	parsed;
	skip;
	stop;
	static defaults = {
		borderWidth: 1,
		hitRadius: 1,
		hoverBorderWidth: 1,
		hoverRadius: 4,
		pointStyle: "circle",
		radius: 3,
		rotation: 0
	};
	static defaultRoutes = {
		backgroundColor: "backgroundColor",
		borderColor: "borderColor"
	};
	constructor(cfg) {
		super();
		this.options = void 0;
		this.parsed = void 0;
		this.skip = void 0;
		this.stop = void 0;
		if (cfg) Object.assign(this, cfg);
	}
	inRange(mouseX, mouseY, useFinalPosition) {
		const options = this.options;
		const { x, y } = this.getProps(["x", "y"], useFinalPosition);
		return Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2) < Math.pow(options.hitRadius + options.radius, 2);
	}
	inXRange(mouseX, useFinalPosition) {
		return inRange$1(this, mouseX, "x", useFinalPosition);
	}
	inYRange(mouseY, useFinalPosition) {
		return inRange$1(this, mouseY, "y", useFinalPosition);
	}
	getCenterPoint(useFinalPosition) {
		const { x, y } = this.getProps(["x", "y"], useFinalPosition);
		return {
			x,
			y
		};
	}
	size(options) {
		options = options || this.options || {};
		let radius = options.radius || 0;
		radius = Math.max(radius, radius && options.hoverRadius || 0);
		const borderWidth = radius && options.borderWidth || 0;
		return (radius + borderWidth) * 2;
	}
	draw(ctx, area) {
		const options = this.options;
		if (this.skip || options.radius < .1 || !_isPointInArea(this, area, this.size(options) / 2)) return;
		ctx.strokeStyle = options.borderColor;
		ctx.lineWidth = options.borderWidth;
		ctx.fillStyle = options.backgroundColor;
		drawPoint(ctx, options, this.x, this.y);
	}
	getRange() {
		const options = this.options || {};
		return options.radius + options.hitRadius;
	}
};
function getBarBounds(bar, useFinalPosition) {
	const { x, y, base, width, height } = bar.getProps([
		"x",
		"y",
		"base",
		"width",
		"height"
	], useFinalPosition);
	let left, right, top, bottom, half;
	if (bar.horizontal) {
		half = height / 2;
		left = Math.min(x, base);
		right = Math.max(x, base);
		top = y - half;
		bottom = y + half;
	} else {
		half = width / 2;
		left = x - half;
		right = x + half;
		top = Math.min(y, base);
		bottom = Math.max(y, base);
	}
	return {
		left,
		top,
		right,
		bottom
	};
}
function skipOrLimit(skip, value, min, max) {
	return skip ? 0 : _limitValue(value, min, max);
}
function parseBorderWidth(bar, maxW, maxH) {
	const value = bar.options.borderWidth;
	const skip = bar.borderSkipped;
	const o = toTRBL(value);
	return {
		t: skipOrLimit(skip.top, o.top, 0, maxH),
		r: skipOrLimit(skip.right, o.right, 0, maxW),
		b: skipOrLimit(skip.bottom, o.bottom, 0, maxH),
		l: skipOrLimit(skip.left, o.left, 0, maxW)
	};
}
function parseBorderRadius(bar, maxW, maxH) {
	const { enableBorderRadius } = bar.getProps(["enableBorderRadius"]);
	const value = bar.options.borderRadius;
	const o = toTRBLCorners(value);
	const maxR = Math.min(maxW, maxH);
	const skip = bar.borderSkipped;
	const enableBorder = enableBorderRadius || isObject(value);
	return {
		topLeft: skipOrLimit(!enableBorder || skip.top || skip.left, o.topLeft, 0, maxR),
		topRight: skipOrLimit(!enableBorder || skip.top || skip.right, o.topRight, 0, maxR),
		bottomLeft: skipOrLimit(!enableBorder || skip.bottom || skip.left, o.bottomLeft, 0, maxR),
		bottomRight: skipOrLimit(!enableBorder || skip.bottom || skip.right, o.bottomRight, 0, maxR)
	};
}
function boundingRects(bar) {
	const bounds = getBarBounds(bar);
	const width = bounds.right - bounds.left;
	const height = bounds.bottom - bounds.top;
	const border = parseBorderWidth(bar, width / 2, height / 2);
	const radius = parseBorderRadius(bar, width / 2, height / 2);
	return {
		outer: {
			x: bounds.left,
			y: bounds.top,
			w: width,
			h: height,
			radius
		},
		inner: {
			x: bounds.left + border.l,
			y: bounds.top + border.t,
			w: width - border.l - border.r,
			h: height - border.t - border.b,
			radius: {
				topLeft: Math.max(0, radius.topLeft - Math.max(border.t, border.l)),
				topRight: Math.max(0, radius.topRight - Math.max(border.t, border.r)),
				bottomLeft: Math.max(0, radius.bottomLeft - Math.max(border.b, border.l)),
				bottomRight: Math.max(0, radius.bottomRight - Math.max(border.b, border.r))
			}
		}
	};
}
function inRange(bar, x, y, useFinalPosition) {
	const skipX = x === null;
	const skipY = y === null;
	const bounds = bar && !(skipX && skipY) && getBarBounds(bar, useFinalPosition);
	return bounds && (skipX || _isBetween(x, bounds.left, bounds.right)) && (skipY || _isBetween(y, bounds.top, bounds.bottom));
}
function hasRadius(radius) {
	return radius.topLeft || radius.topRight || radius.bottomLeft || radius.bottomRight;
}
function addNormalRectPath(ctx, rect) {
	ctx.rect(rect.x, rect.y, rect.w, rect.h);
}
function inflateRect(rect, amount, refRect = {}) {
	const x = rect.x !== refRect.x ? -amount : 0;
	const y = rect.y !== refRect.y ? -amount : 0;
	const w = (rect.x + rect.w !== refRect.x + refRect.w ? amount : 0) - x;
	const h = (rect.y + rect.h !== refRect.y + refRect.h ? amount : 0) - y;
	return {
		x: rect.x + x,
		y: rect.y + y,
		w: rect.w + w,
		h: rect.h + h,
		radius: rect.radius
	};
}
var BarElement = class extends Element {
	static id = "bar";
	static defaults = {
		borderSkipped: "start",
		borderWidth: 0,
		borderRadius: 0,
		inflateAmount: "auto",
		pointStyle: void 0
	};
	static defaultRoutes = {
		backgroundColor: "backgroundColor",
		borderColor: "borderColor"
	};
	constructor(cfg) {
		super();
		this.options = void 0;
		this.horizontal = void 0;
		this.base = void 0;
		this.width = void 0;
		this.height = void 0;
		this.inflateAmount = void 0;
		if (cfg) Object.assign(this, cfg);
	}
	draw(ctx) {
		const { inflateAmount, options: { borderColor, backgroundColor } } = this;
		const { inner, outer } = boundingRects(this);
		const addRectPath = hasRadius(outer.radius) ? addRoundedRectPath : addNormalRectPath;
		ctx.save();
		if (outer.w !== inner.w || outer.h !== inner.h) {
			ctx.beginPath();
			addRectPath(ctx, inflateRect(outer, inflateAmount, inner));
			ctx.clip();
			addRectPath(ctx, inflateRect(inner, -inflateAmount, outer));
			ctx.fillStyle = borderColor;
			ctx.fill("evenodd");
		}
		ctx.beginPath();
		addRectPath(ctx, inflateRect(inner, inflateAmount));
		ctx.fillStyle = backgroundColor;
		ctx.fill();
		ctx.restore();
	}
	inRange(mouseX, mouseY, useFinalPosition) {
		return inRange(this, mouseX, mouseY, useFinalPosition);
	}
	inXRange(mouseX, useFinalPosition) {
		return inRange(this, mouseX, null, useFinalPosition);
	}
	inYRange(mouseY, useFinalPosition) {
		return inRange(this, null, mouseY, useFinalPosition);
	}
	getCenterPoint(useFinalPosition) {
		const { x, y, base, horizontal } = this.getProps([
			"x",
			"y",
			"base",
			"horizontal"
		], useFinalPosition);
		return {
			x: horizontal ? (x + base) / 2 : x,
			y: horizontal ? y : (y + base) / 2
		};
	}
	getRange(axis) {
		return axis === "x" ? this.width / 2 : this.height / 2;
	}
};
var elements = Object.freeze({
	__proto__: null,
	ArcElement,
	BarElement,
	LineElement,
	PointElement
});
const BORDER_COLORS = [
	"rgb(54, 162, 235)",
	"rgb(255, 99, 132)",
	"rgb(255, 159, 64)",
	"rgb(255, 205, 86)",
	"rgb(75, 192, 192)",
	"rgb(153, 102, 255)",
	"rgb(201, 203, 207)"
];
const BACKGROUND_COLORS = BORDER_COLORS.map((color) => color.replace("rgb(", "rgba(").replace(")", ", 0.5)"));
function getBorderColor(i) {
	return BORDER_COLORS[i % BORDER_COLORS.length];
}
function getBackgroundColor(i) {
	return BACKGROUND_COLORS[i % BACKGROUND_COLORS.length];
}
function colorizeDefaultDataset(dataset, i) {
	dataset.borderColor = getBorderColor(i);
	dataset.backgroundColor = getBackgroundColor(i);
	return ++i;
}
function colorizeDoughnutDataset(dataset, i) {
	dataset.backgroundColor = dataset.data.map(() => getBorderColor(i++));
	return i;
}
function colorizePolarAreaDataset(dataset, i) {
	dataset.backgroundColor = dataset.data.map(() => getBackgroundColor(i++));
	return i;
}
function getColorizer(chart) {
	let i = 0;
	return (dataset, datasetIndex) => {
		const controller = chart.getDatasetMeta(datasetIndex).controller;
		if (controller instanceof DoughnutController) i = colorizeDoughnutDataset(dataset, i);
		else if (controller instanceof PolarAreaController) i = colorizePolarAreaDataset(dataset, i);
		else if (controller) i = colorizeDefaultDataset(dataset, i);
	};
}
function containsColorsDefinitions(descriptors) {
	let k;
	for (k in descriptors) if (descriptors[k].borderColor || descriptors[k].backgroundColor) return true;
	return false;
}
function containsColorsDefinition(descriptor) {
	return descriptor && (descriptor.borderColor || descriptor.backgroundColor);
}
var plugin_colors = {
	id: "colors",
	defaults: {
		enabled: true,
		forceOverride: false
	},
	beforeLayout(chart, _args, options) {
		if (!options.enabled) return;
		const { data: { datasets }, options: chartOptions } = chart.config;
		const { elements } = chartOptions;
		if (!options.forceOverride && (containsColorsDefinitions(datasets) || containsColorsDefinition(chartOptions) || elements && containsColorsDefinitions(elements))) return;
		const colorizer = getColorizer(chart);
		datasets.forEach(colorizer);
	}
};
function lttbDecimation(data, start, count, availableWidth, options) {
	const samples = options.samples || availableWidth;
	if (samples >= count) return data.slice(start, start + count);
	const decimated = [];
	const bucketWidth = (count - 2) / (samples - 2);
	let sampledIndex = 0;
	const endIndex = start + count - 1;
	let a = start;
	let i, maxAreaPoint, maxArea, area, nextA;
	decimated[sampledIndex++] = data[a];
	for (i = 0; i < samples - 2; i++) {
		let avgX = 0;
		let avgY = 0;
		let j;
		const avgRangeStart = Math.floor((i + 1) * bucketWidth) + 1 + start;
		const avgRangeEnd = Math.min(Math.floor((i + 2) * bucketWidth) + 1, count) + start;
		const avgRangeLength = avgRangeEnd - avgRangeStart;
		for (j = avgRangeStart; j < avgRangeEnd; j++) {
			avgX += data[j].x;
			avgY += data[j].y;
		}
		avgX /= avgRangeLength;
		avgY /= avgRangeLength;
		const rangeOffs = Math.floor(i * bucketWidth) + 1 + start;
		const rangeTo = Math.min(Math.floor((i + 1) * bucketWidth) + 1, count) + start;
		const { x: pointAx, y: pointAy } = data[a];
		maxArea = area = -1;
		for (j = rangeOffs; j < rangeTo; j++) {
			area = .5 * Math.abs((pointAx - avgX) * (data[j].y - pointAy) - (pointAx - data[j].x) * (avgY - pointAy));
			if (area > maxArea) {
				maxArea = area;
				maxAreaPoint = data[j];
				nextA = j;
			}
		}
		decimated[sampledIndex++] = maxAreaPoint;
		a = nextA;
	}
	decimated[sampledIndex++] = data[endIndex];
	return decimated;
}
function minMaxDecimation(data, start, count, availableWidth) {
	let avgX = 0;
	let countX = 0;
	let i, point, x, y, prevX, minIndex, maxIndex, startIndex, minY, maxY;
	const decimated = [];
	const endIndex = start + count - 1;
	const xMin = data[start].x;
	const dx = data[endIndex].x - xMin;
	for (i = start; i < start + count; ++i) {
		point = data[i];
		x = (point.x - xMin) / dx * availableWidth;
		y = point.y;
		const truncX = x | 0;
		if (truncX === prevX) {
			if (y < minY) {
				minY = y;
				minIndex = i;
			} else if (y > maxY) {
				maxY = y;
				maxIndex = i;
			}
			avgX = (countX * avgX + point.x) / ++countX;
		} else {
			const lastIndex = i - 1;
			if (!isNullOrUndef(minIndex) && !isNullOrUndef(maxIndex)) {
				const intermediateIndex1 = Math.min(minIndex, maxIndex);
				const intermediateIndex2 = Math.max(minIndex, maxIndex);
				if (intermediateIndex1 !== startIndex && intermediateIndex1 !== lastIndex) decimated.push({
					...data[intermediateIndex1],
					x: avgX
				});
				if (intermediateIndex2 !== startIndex && intermediateIndex2 !== lastIndex) decimated.push({
					...data[intermediateIndex2],
					x: avgX
				});
			}
			if (i > 0 && lastIndex !== startIndex) decimated.push(data[lastIndex]);
			decimated.push(point);
			prevX = truncX;
			countX = 0;
			minY = maxY = y;
			minIndex = maxIndex = startIndex = i;
		}
	}
	return decimated;
}
function cleanDecimatedDataset(dataset) {
	if (dataset._decimated) {
		const data = dataset._data;
		delete dataset._decimated;
		delete dataset._data;
		Object.defineProperty(dataset, "data", {
			configurable: true,
			enumerable: true,
			writable: true,
			value: data
		});
	}
}
function cleanDecimatedData(chart) {
	chart.data.datasets.forEach((dataset) => {
		cleanDecimatedDataset(dataset);
	});
}
function getStartAndCountOfVisiblePointsSimplified(meta, points) {
	const pointCount = points.length;
	let start = 0;
	let count;
	const { iScale } = meta;
	const { min, max, minDefined, maxDefined } = iScale.getUserBounds();
	if (minDefined) start = _limitValue(_lookupByKey(points, iScale.axis, min).lo, 0, pointCount - 1);
	if (maxDefined) count = _limitValue(_lookupByKey(points, iScale.axis, max).hi + 1, start, pointCount) - start;
	else count = pointCount - start;
	return {
		start,
		count
	};
}
var plugin_decimation = {
	id: "decimation",
	defaults: {
		algorithm: "min-max",
		enabled: false
	},
	beforeElementsUpdate: (chart, args, options) => {
		if (!options.enabled) {
			cleanDecimatedData(chart);
			return;
		}
		const availableWidth = chart.width;
		chart.data.datasets.forEach((dataset, datasetIndex) => {
			const { _data, indexAxis } = dataset;
			const meta = chart.getDatasetMeta(datasetIndex);
			const data = _data || dataset.data;
			if (resolve([indexAxis, chart.options.indexAxis]) === "y") return;
			if (!meta.controller.supportsDecimation) return;
			const xAxis = chart.scales[meta.xAxisID];
			if (xAxis.type !== "linear" && xAxis.type !== "time") return;
			if (chart.options.parsing) return;
			let { start, count } = getStartAndCountOfVisiblePointsSimplified(meta, data);
			if (count <= (options.threshold || 4 * availableWidth)) {
				cleanDecimatedDataset(dataset);
				return;
			}
			if (isNullOrUndef(_data)) {
				dataset._data = data;
				delete dataset.data;
				Object.defineProperty(dataset, "data", {
					configurable: true,
					enumerable: true,
					get: function() {
						return this._decimated;
					},
					set: function(d) {
						this._data = d;
					}
				});
			}
			let decimated;
			switch (options.algorithm) {
				case "lttb":
					decimated = lttbDecimation(data, start, count, availableWidth, options);
					break;
				case "min-max":
					decimated = minMaxDecimation(data, start, count, availableWidth);
					break;
				default: throw new Error(`Unsupported decimation algorithm '${options.algorithm}'`);
			}
			dataset._decimated = decimated;
		});
	},
	destroy(chart) {
		cleanDecimatedData(chart);
	}
};
function _segments(line, target, property) {
	const segments = line.segments;
	const points = line.points;
	const tpoints = target.points;
	const parts = [];
	for (const segment of segments) {
		let { start, end } = segment;
		end = _findSegmentEnd(start, end, points);
		const bounds = _getBounds(property, points[start], points[end], segment.loop);
		if (!target.segments) {
			parts.push({
				source: segment,
				target: bounds,
				start: points[start],
				end: points[end]
			});
			continue;
		}
		const targetSegments = _boundSegments(target, bounds);
		for (const tgt of targetSegments) {
			const subBounds = _getBounds(property, tpoints[tgt.start], tpoints[tgt.end], tgt.loop);
			const fillSources = _boundSegment(segment, points, subBounds);
			for (const fillSource of fillSources) parts.push({
				source: fillSource,
				target: tgt,
				start: { [property]: _getEdge(bounds, subBounds, "start", Math.max) },
				end: { [property]: _getEdge(bounds, subBounds, "end", Math.min) }
			});
		}
	}
	return parts;
}
function _getBounds(property, first, last, loop) {
	if (loop) return;
	let start = first[property];
	let end = last[property];
	if (property === "angle") {
		start = _normalizeAngle(start);
		end = _normalizeAngle(end);
	}
	return {
		property,
		start,
		end
	};
}
function _pointsFromSegments(boundary, line) {
	const { x = null, y = null } = boundary || {};
	const linePoints = line.points;
	const points = [];
	line.segments.forEach(({ start, end }) => {
		end = _findSegmentEnd(start, end, linePoints);
		const first = linePoints[start];
		const last = linePoints[end];
		if (y !== null) {
			points.push({
				x: first.x,
				y
			});
			points.push({
				x: last.x,
				y
			});
		} else if (x !== null) {
			points.push({
				x,
				y: first.y
			});
			points.push({
				x,
				y: last.y
			});
		}
	});
	return points;
}
function _findSegmentEnd(start, end, points) {
	for (; end > start; end--) {
		const point = points[end];
		if (!isNaN(point.x) && !isNaN(point.y)) break;
	}
	return end;
}
function _getEdge(a, b, prop, fn) {
	if (a && b) return fn(a[prop], b[prop]);
	return a ? a[prop] : b ? b[prop] : 0;
}
function _createBoundaryLine(boundary, line) {
	let points = [];
	let _loop = false;
	if (isArray(boundary)) {
		_loop = true;
		points = boundary;
	} else points = _pointsFromSegments(boundary, line);
	return points.length ? new LineElement({
		points,
		options: { tension: 0 },
		_loop,
		_fullLoop: _loop
	}) : null;
}
function _shouldApplyFill(source) {
	return source && source.fill !== false;
}
function _resolveTarget(sources, index, propagate) {
	let fill = sources[index].fill;
	const visited = [index];
	let target;
	if (!propagate) return fill;
	while (fill !== false && visited.indexOf(fill) === -1) {
		if (!isNumberFinite(fill)) return fill;
		target = sources[fill];
		if (!target) return false;
		if (target.visible) return fill;
		visited.push(fill);
		fill = target.fill;
	}
	return false;
}
function _decodeFill(line, index, count) {
	const fill = parseFillOption(line);
	if (isObject(fill)) return isNaN(fill.value) ? false : fill;
	let target = parseFloat(fill);
	if (isNumberFinite(target) && Math.floor(target) === target) return decodeTargetIndex(fill[0], index, target, count);
	return [
		"origin",
		"start",
		"end",
		"stack",
		"shape"
	].indexOf(fill) >= 0 && fill;
}
function decodeTargetIndex(firstCh, index, target, count) {
	if (firstCh === "-" || firstCh === "+") target = index + target;
	if (target === index || target < 0 || target >= count) return false;
	return target;
}
function _getTargetPixel(fill, scale) {
	let pixel = null;
	if (fill === "start") pixel = scale.bottom;
	else if (fill === "end") pixel = scale.top;
	else if (isObject(fill)) pixel = scale.getPixelForValue(fill.value);
	else if (scale.getBasePixel) pixel = scale.getBasePixel();
	return pixel;
}
function _getTargetValue(fill, scale, startValue) {
	let value;
	if (fill === "start") value = startValue;
	else if (fill === "end") value = scale.options.reverse ? scale.min : scale.max;
	else if (isObject(fill)) value = fill.value;
	else value = scale.getBaseValue();
	return value;
}
function parseFillOption(line) {
	const options = line.options;
	const fillOption = options.fill;
	let fill = valueOrDefault(fillOption && fillOption.target, fillOption);
	if (fill === void 0) fill = !!options.backgroundColor;
	if (fill === false || fill === null) return false;
	if (fill === true) return "origin";
	return fill;
}
function _buildStackLine(source) {
	const { scale, index, line } = source;
	const points = [];
	const segments = line.segments;
	const sourcePoints = line.points;
	const linesBelow = getLinesBelow(scale, index);
	linesBelow.push(_createBoundaryLine({
		x: null,
		y: scale.bottom
	}, line));
	for (let i = 0; i < segments.length; i++) {
		const segment = segments[i];
		for (let j = segment.start; j <= segment.end; j++) addPointsBelow(points, sourcePoints[j], linesBelow);
	}
	return new LineElement({
		points,
		options: {}
	});
}
function getLinesBelow(scale, index) {
	const below = [];
	const metas = scale.getMatchingVisibleMetas("line");
	for (let i = 0; i < metas.length; i++) {
		const meta = metas[i];
		if (meta.index === index) break;
		if (!meta.hidden) below.unshift(meta.dataset);
	}
	return below;
}
function addPointsBelow(points, sourcePoint, linesBelow) {
	const postponed = [];
	for (let j = 0; j < linesBelow.length; j++) {
		const line = linesBelow[j];
		const { first, last, point } = findPoint(line, sourcePoint, "x");
		if (!point || first && last) continue;
		if (first) postponed.unshift(point);
		else {
			points.push(point);
			if (!last) break;
		}
	}
	points.push(...postponed);
}
function findPoint(line, sourcePoint, property) {
	const point = line.interpolate(sourcePoint, property);
	if (!point) return {};
	const pointValue = point[property];
	const segments = line.segments;
	const linePoints = line.points;
	let first = false;
	let last = false;
	for (let i = 0; i < segments.length; i++) {
		const segment = segments[i];
		const firstValue = linePoints[segment.start][property];
		const lastValue = linePoints[segment.end][property];
		if (_isBetween(pointValue, firstValue, lastValue)) {
			first = pointValue === firstValue;
			last = pointValue === lastValue;
			break;
		}
	}
	return {
		first,
		last,
		point
	};
}
var simpleArc = class {
	constructor(opts) {
		this.x = opts.x;
		this.y = opts.y;
		this.radius = opts.radius;
	}
	pathSegment(ctx, bounds, opts) {
		const { x, y, radius } = this;
		bounds = bounds || {
			start: 0,
			end: TAU
		};
		ctx.arc(x, y, radius, bounds.end, bounds.start, true);
		return !opts.bounds;
	}
	interpolate(point) {
		const { x, y, radius } = this;
		const angle = point.angle;
		return {
			x: x + Math.cos(angle) * radius,
			y: y + Math.sin(angle) * radius,
			angle
		};
	}
};
function _getTarget(source) {
	const { chart, fill, line } = source;
	if (isNumberFinite(fill)) return getLineByIndex(chart, fill);
	if (fill === "stack") return _buildStackLine(source);
	if (fill === "shape") return true;
	const boundary = computeBoundary(source);
	if (boundary instanceof simpleArc) return boundary;
	return _createBoundaryLine(boundary, line);
}
function getLineByIndex(chart, index) {
	const meta = chart.getDatasetMeta(index);
	return meta && chart.isDatasetVisible(index) ? meta.dataset : null;
}
function computeBoundary(source) {
	if ((source.scale || {}).getPointPositionForValue) return computeCircularBoundary(source);
	return computeLinearBoundary(source);
}
function computeLinearBoundary(source) {
	const { scale = {}, fill } = source;
	const pixel = _getTargetPixel(fill, scale);
	if (isNumberFinite(pixel)) {
		const horizontal = scale.isHorizontal();
		return {
			x: horizontal ? pixel : null,
			y: horizontal ? null : pixel
		};
	}
	return null;
}
function computeCircularBoundary(source) {
	const { scale, fill } = source;
	const options = scale.options;
	const length = scale.getLabels().length;
	const start = options.reverse ? scale.max : scale.min;
	const value = _getTargetValue(fill, scale, start);
	const target = [];
	if (options.grid.circular) {
		const center = scale.getPointPositionForValue(0, start);
		return new simpleArc({
			x: center.x,
			y: center.y,
			radius: scale.getDistanceFromCenterForValue(value)
		});
	}
	for (let i = 0; i < length; ++i) target.push(scale.getPointPositionForValue(i, value));
	return target;
}
function _drawfill(ctx, source, area) {
	const target = _getTarget(source);
	const { line, scale, axis } = source;
	const lineOpts = line.options;
	const fillOption = lineOpts.fill;
	const color = lineOpts.backgroundColor;
	const { above = color, below = color } = fillOption || {};
	if (target && line.points.length) {
		clipArea(ctx, area);
		doFill(ctx, {
			line,
			target,
			above,
			below,
			area,
			scale,
			axis
		});
		unclipArea(ctx);
	}
}
function doFill(ctx, cfg) {
	const { line, target, above, below, area, scale } = cfg;
	const property = line._loop ? "angle" : cfg.axis;
	ctx.save();
	if (property === "x" && below !== above) {
		clipVertical(ctx, target, area.top);
		fill(ctx, {
			line,
			target,
			color: above,
			scale,
			property
		});
		ctx.restore();
		ctx.save();
		clipVertical(ctx, target, area.bottom);
	}
	fill(ctx, {
		line,
		target,
		color: below,
		scale,
		property
	});
	ctx.restore();
}
function clipVertical(ctx, target, clipY) {
	const { segments, points } = target;
	let first = true;
	let lineLoop = false;
	ctx.beginPath();
	for (const segment of segments) {
		const { start, end } = segment;
		const firstPoint = points[start];
		const lastPoint = points[_findSegmentEnd(start, end, points)];
		if (first) {
			ctx.moveTo(firstPoint.x, firstPoint.y);
			first = false;
		} else {
			ctx.lineTo(firstPoint.x, clipY);
			ctx.lineTo(firstPoint.x, firstPoint.y);
		}
		lineLoop = !!target.pathSegment(ctx, segment, { move: lineLoop });
		if (lineLoop) ctx.closePath();
		else ctx.lineTo(lastPoint.x, clipY);
	}
	ctx.lineTo(target.first().x, clipY);
	ctx.closePath();
	ctx.clip();
}
function fill(ctx, cfg) {
	const { line, target, property, color, scale } = cfg;
	const segments = _segments(line, target, property);
	for (const { source: src, target: tgt, start, end } of segments) {
		const { style: { backgroundColor = color } = {} } = src;
		const notShape = target !== true;
		ctx.save();
		ctx.fillStyle = backgroundColor;
		clipBounds(ctx, scale, notShape && _getBounds(property, start, end));
		ctx.beginPath();
		const lineLoop = !!line.pathSegment(ctx, src);
		let loop;
		if (notShape) {
			if (lineLoop) ctx.closePath();
			else interpolatedLineTo(ctx, target, end, property);
			const targetLoop = !!target.pathSegment(ctx, tgt, {
				move: lineLoop,
				reverse: true
			});
			loop = lineLoop && targetLoop;
			if (!loop) interpolatedLineTo(ctx, target, start, property);
		}
		ctx.closePath();
		ctx.fill(loop ? "evenodd" : "nonzero");
		ctx.restore();
	}
}
function clipBounds(ctx, scale, bounds) {
	const { top, bottom } = scale.chart.chartArea;
	const { property, start, end } = bounds || {};
	if (property === "x") {
		ctx.beginPath();
		ctx.rect(start, top, end - start, bottom - top);
		ctx.clip();
	}
}
function interpolatedLineTo(ctx, target, point, property) {
	const interpolatedPoint = target.interpolate(point, property);
	if (interpolatedPoint) ctx.lineTo(interpolatedPoint.x, interpolatedPoint.y);
}
var index = {
	id: "filler",
	afterDatasetsUpdate(chart, _args, options) {
		const count = (chart.data.datasets || []).length;
		const sources = [];
		let meta, i, line, source;
		for (i = 0; i < count; ++i) {
			meta = chart.getDatasetMeta(i);
			line = meta.dataset;
			source = null;
			if (line && line.options && line instanceof LineElement) source = {
				visible: chart.isDatasetVisible(i),
				index: i,
				fill: _decodeFill(line, i, count),
				chart,
				axis: meta.controller.options.indexAxis,
				scale: meta.vScale,
				line
			};
			meta.$filler = source;
			sources.push(source);
		}
		for (i = 0; i < count; ++i) {
			source = sources[i];
			if (!source || source.fill === false) continue;
			source.fill = _resolveTarget(sources, i, options.propagate);
		}
	},
	beforeDraw(chart, _args, options) {
		const draw = options.drawTime === "beforeDraw";
		const metasets = chart.getSortedVisibleDatasetMetas();
		const area = chart.chartArea;
		for (let i = metasets.length - 1; i >= 0; --i) {
			const source = metasets[i].$filler;
			if (!source) continue;
			source.line.updateControlPoints(area, source.axis);
			if (draw && source.fill) _drawfill(chart.ctx, source, area);
		}
	},
	beforeDatasetsDraw(chart, _args, options) {
		if (options.drawTime !== "beforeDatasetsDraw") return;
		const metasets = chart.getSortedVisibleDatasetMetas();
		for (let i = metasets.length - 1; i >= 0; --i) {
			const source = metasets[i].$filler;
			if (_shouldApplyFill(source)) _drawfill(chart.ctx, source, chart.chartArea);
		}
	},
	beforeDatasetDraw(chart, args, options) {
		const source = args.meta.$filler;
		if (!_shouldApplyFill(source) || options.drawTime !== "beforeDatasetDraw") return;
		_drawfill(chart.ctx, source, chart.chartArea);
	},
	defaults: {
		propagate: true,
		drawTime: "beforeDatasetDraw"
	}
};
const getBoxSize = (labelOpts, fontSize) => {
	let { boxHeight = fontSize, boxWidth = fontSize } = labelOpts;
	if (labelOpts.usePointStyle) {
		boxHeight = Math.min(boxHeight, fontSize);
		boxWidth = labelOpts.pointStyleWidth || Math.min(boxWidth, fontSize);
	}
	return {
		boxWidth,
		boxHeight,
		itemHeight: Math.max(fontSize, boxHeight)
	};
};
const itemsEqual = (a, b) => a !== null && b !== null && a.datasetIndex === b.datasetIndex && a.index === b.index;
var Legend = class extends Element {
	constructor(config) {
		super();
		this._added = false;
		this.legendHitBoxes = [];
		this._hoveredItem = null;
		this.doughnutMode = false;
		this.chart = config.chart;
		this.options = config.options;
		this.ctx = config.ctx;
		this.legendItems = void 0;
		this.columnSizes = void 0;
		this.lineWidths = void 0;
		this.maxHeight = void 0;
		this.maxWidth = void 0;
		this.top = void 0;
		this.bottom = void 0;
		this.left = void 0;
		this.right = void 0;
		this.height = void 0;
		this.width = void 0;
		this._margins = void 0;
		this.position = void 0;
		this.weight = void 0;
		this.fullSize = void 0;
	}
	update(maxWidth, maxHeight, margins) {
		this.maxWidth = maxWidth;
		this.maxHeight = maxHeight;
		this._margins = margins;
		this.setDimensions();
		this.buildLabels();
		this.fit();
	}
	setDimensions() {
		if (this.isHorizontal()) {
			this.width = this.maxWidth;
			this.left = this._margins.left;
			this.right = this.width;
		} else {
			this.height = this.maxHeight;
			this.top = this._margins.top;
			this.bottom = this.height;
		}
	}
	buildLabels() {
		const labelOpts = this.options.labels || {};
		let legendItems = callback(labelOpts.generateLabels, [this.chart], this) || [];
		if (labelOpts.filter) legendItems = legendItems.filter((item) => labelOpts.filter(item, this.chart.data));
		if (labelOpts.sort) legendItems = legendItems.sort((a, b) => labelOpts.sort(a, b, this.chart.data));
		if (this.options.reverse) legendItems.reverse();
		this.legendItems = legendItems;
	}
	fit() {
		const { options, ctx } = this;
		if (!options.display) {
			this.width = this.height = 0;
			return;
		}
		const labelOpts = options.labels;
		const labelFont = toFont(labelOpts.font);
		const fontSize = labelFont.size;
		const titleHeight = this._computeTitleHeight();
		const { boxWidth, itemHeight } = getBoxSize(labelOpts, fontSize);
		let width, height;
		ctx.font = labelFont.string;
		if (this.isHorizontal()) {
			width = this.maxWidth;
			height = this._fitRows(titleHeight, fontSize, boxWidth, itemHeight) + 10;
		} else {
			height = this.maxHeight;
			width = this._fitCols(titleHeight, labelFont, boxWidth, itemHeight) + 10;
		}
		this.width = Math.min(width, options.maxWidth || this.maxWidth);
		this.height = Math.min(height, options.maxHeight || this.maxHeight);
	}
	_fitRows(titleHeight, fontSize, boxWidth, itemHeight) {
		const { ctx, maxWidth, options: { labels: { padding } } } = this;
		const hitboxes = this.legendHitBoxes = [];
		const lineWidths = this.lineWidths = [0];
		const lineHeight = itemHeight + padding;
		let totalHeight = titleHeight;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		let row = -1;
		let top = -lineHeight;
		this.legendItems.forEach((legendItem, i) => {
			const itemWidth = boxWidth + fontSize / 2 + ctx.measureText(legendItem.text).width;
			if (i === 0 || lineWidths[lineWidths.length - 1] + itemWidth + 2 * padding > maxWidth) {
				totalHeight += lineHeight;
				lineWidths[lineWidths.length - (i > 0 ? 0 : 1)] = 0;
				top += lineHeight;
				row++;
			}
			hitboxes[i] = {
				left: 0,
				top,
				row,
				width: itemWidth,
				height: itemHeight
			};
			lineWidths[lineWidths.length - 1] += itemWidth + padding;
		});
		return totalHeight;
	}
	_fitCols(titleHeight, labelFont, boxWidth, _itemHeight) {
		const { ctx, maxHeight, options: { labels: { padding } } } = this;
		const hitboxes = this.legendHitBoxes = [];
		const columnSizes = this.columnSizes = [];
		const heightLimit = maxHeight - titleHeight;
		let totalWidth = padding;
		let currentColWidth = 0;
		let currentColHeight = 0;
		let left = 0;
		let col = 0;
		this.legendItems.forEach((legendItem, i) => {
			const { itemWidth, itemHeight } = calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight);
			if (i > 0 && currentColHeight + itemHeight + 2 * padding > heightLimit) {
				totalWidth += currentColWidth + padding;
				columnSizes.push({
					width: currentColWidth,
					height: currentColHeight
				});
				left += currentColWidth + padding;
				col++;
				currentColWidth = currentColHeight = 0;
			}
			hitboxes[i] = {
				left,
				top: currentColHeight,
				col,
				width: itemWidth,
				height: itemHeight
			};
			currentColWidth = Math.max(currentColWidth, itemWidth);
			currentColHeight += itemHeight + padding;
		});
		totalWidth += currentColWidth;
		columnSizes.push({
			width: currentColWidth,
			height: currentColHeight
		});
		return totalWidth;
	}
	adjustHitBoxes() {
		if (!this.options.display) return;
		const titleHeight = this._computeTitleHeight();
		const { legendHitBoxes: hitboxes, options: { align, labels: { padding }, rtl } } = this;
		const rtlHelper = getRtlAdapter(rtl, this.left, this.width);
		if (this.isHorizontal()) {
			let row = 0;
			let left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
			for (const hitbox of hitboxes) {
				if (row !== hitbox.row) {
					row = hitbox.row;
					left = _alignStartEnd(align, this.left + padding, this.right - this.lineWidths[row]);
				}
				hitbox.top += this.top + titleHeight + padding;
				hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(left), hitbox.width);
				left += hitbox.width + padding;
			}
		} else {
			let col = 0;
			let top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
			for (const hitbox of hitboxes) {
				if (hitbox.col !== col) {
					col = hitbox.col;
					top = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - this.columnSizes[col].height);
				}
				hitbox.top = top;
				hitbox.left += this.left + padding;
				hitbox.left = rtlHelper.leftForLtr(rtlHelper.x(hitbox.left), hitbox.width);
				top += hitbox.height + padding;
			}
		}
	}
	isHorizontal() {
		return this.options.position === "top" || this.options.position === "bottom";
	}
	draw() {
		if (this.options.display) {
			const ctx = this.ctx;
			clipArea(ctx, this);
			this._draw();
			unclipArea(ctx);
		}
	}
	_draw() {
		const { options: opts, columnSizes, lineWidths, ctx } = this;
		const { align, labels: labelOpts } = opts;
		const defaultColor = defaults.color;
		const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
		const labelFont = toFont(labelOpts.font);
		const { padding } = labelOpts;
		const fontSize = labelFont.size;
		const halfFontSize = fontSize / 2;
		let cursor;
		this.drawTitle();
		ctx.textAlign = rtlHelper.textAlign("left");
		ctx.textBaseline = "middle";
		ctx.lineWidth = .5;
		ctx.font = labelFont.string;
		const { boxWidth, boxHeight, itemHeight } = getBoxSize(labelOpts, fontSize);
		const drawLegendBox = function(x, y, legendItem) {
			if (isNaN(boxWidth) || boxWidth <= 0 || isNaN(boxHeight) || boxHeight < 0) return;
			ctx.save();
			const lineWidth = valueOrDefault(legendItem.lineWidth, 1);
			ctx.fillStyle = valueOrDefault(legendItem.fillStyle, defaultColor);
			ctx.lineCap = valueOrDefault(legendItem.lineCap, "butt");
			ctx.lineDashOffset = valueOrDefault(legendItem.lineDashOffset, 0);
			ctx.lineJoin = valueOrDefault(legendItem.lineJoin, "miter");
			ctx.lineWidth = lineWidth;
			ctx.strokeStyle = valueOrDefault(legendItem.strokeStyle, defaultColor);
			ctx.setLineDash(valueOrDefault(legendItem.lineDash, []));
			if (labelOpts.usePointStyle) drawPointLegend(ctx, {
				radius: boxHeight * Math.SQRT2 / 2,
				pointStyle: legendItem.pointStyle,
				rotation: legendItem.rotation,
				borderWidth: lineWidth
			}, rtlHelper.xPlus(x, boxWidth / 2), y + halfFontSize, labelOpts.pointStyleWidth && boxWidth);
			else {
				const yBoxTop = y + Math.max((fontSize - boxHeight) / 2, 0);
				const xBoxLeft = rtlHelper.leftForLtr(x, boxWidth);
				const borderRadius = toTRBLCorners(legendItem.borderRadius);
				ctx.beginPath();
				if (Object.values(borderRadius).some((v) => v !== 0)) addRoundedRectPath(ctx, {
					x: xBoxLeft,
					y: yBoxTop,
					w: boxWidth,
					h: boxHeight,
					radius: borderRadius
				});
				else ctx.rect(xBoxLeft, yBoxTop, boxWidth, boxHeight);
				ctx.fill();
				if (lineWidth !== 0) ctx.stroke();
			}
			ctx.restore();
		};
		const fillText = function(x, y, legendItem) {
			renderText(ctx, legendItem.text, x, y + itemHeight / 2, labelFont, {
				strikethrough: legendItem.hidden,
				textAlign: rtlHelper.textAlign(legendItem.textAlign)
			});
		};
		const isHorizontal = this.isHorizontal();
		const titleHeight = this._computeTitleHeight();
		if (isHorizontal) cursor = {
			x: _alignStartEnd(align, this.left + padding, this.right - lineWidths[0]),
			y: this.top + padding + titleHeight,
			line: 0
		};
		else cursor = {
			x: this.left + padding,
			y: _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[0].height),
			line: 0
		};
		overrideTextDirection(this.ctx, opts.textDirection);
		const lineHeight = itemHeight + padding;
		this.legendItems.forEach((legendItem, i) => {
			ctx.strokeStyle = legendItem.fontColor;
			ctx.fillStyle = legendItem.fontColor;
			const textWidth = ctx.measureText(legendItem.text).width;
			const textAlign = rtlHelper.textAlign(legendItem.textAlign || (legendItem.textAlign = labelOpts.textAlign));
			const width = boxWidth + halfFontSize + textWidth;
			let x = cursor.x;
			let y = cursor.y;
			rtlHelper.setWidth(this.width);
			if (isHorizontal) {
				if (i > 0 && x + width + padding > this.right) {
					y = cursor.y += lineHeight;
					cursor.line++;
					x = cursor.x = _alignStartEnd(align, this.left + padding, this.right - lineWidths[cursor.line]);
				}
			} else if (i > 0 && y + lineHeight > this.bottom) {
				x = cursor.x = x + columnSizes[cursor.line].width + padding;
				cursor.line++;
				y = cursor.y = _alignStartEnd(align, this.top + titleHeight + padding, this.bottom - columnSizes[cursor.line].height);
			}
			drawLegendBox(rtlHelper.x(x), y, legendItem);
			x = _textX(textAlign, x + boxWidth + halfFontSize, isHorizontal ? x + width : this.right, opts.rtl);
			fillText(rtlHelper.x(x), y, legendItem);
			if (isHorizontal) cursor.x += width + padding;
			else if (typeof legendItem.text !== "string") {
				const fontLineHeight = labelFont.lineHeight;
				cursor.y += calculateLegendItemHeight(legendItem, fontLineHeight) + padding;
			} else cursor.y += lineHeight;
		});
		restoreTextDirection(this.ctx, opts.textDirection);
	}
	drawTitle() {
		const opts = this.options;
		const titleOpts = opts.title;
		const titleFont = toFont(titleOpts.font);
		const titlePadding = toPadding(titleOpts.padding);
		if (!titleOpts.display) return;
		const rtlHelper = getRtlAdapter(opts.rtl, this.left, this.width);
		const ctx = this.ctx;
		const position = titleOpts.position;
		const halfFontSize = titleFont.size / 2;
		const topPaddingPlusHalfFontSize = titlePadding.top + halfFontSize;
		let y;
		let left = this.left;
		let maxWidth = this.width;
		if (this.isHorizontal()) {
			maxWidth = Math.max(...this.lineWidths);
			y = this.top + topPaddingPlusHalfFontSize;
			left = _alignStartEnd(opts.align, left, this.right - maxWidth);
		} else {
			const maxHeight = this.columnSizes.reduce((acc, size) => Math.max(acc, size.height), 0);
			y = topPaddingPlusHalfFontSize + _alignStartEnd(opts.align, this.top, this.bottom - maxHeight - opts.labels.padding - this._computeTitleHeight());
		}
		const x = _alignStartEnd(position, left, left + maxWidth);
		ctx.textAlign = rtlHelper.textAlign(_toLeftRightCenter(position));
		ctx.textBaseline = "middle";
		ctx.strokeStyle = titleOpts.color;
		ctx.fillStyle = titleOpts.color;
		ctx.font = titleFont.string;
		renderText(ctx, titleOpts.text, x, y, titleFont);
	}
	_computeTitleHeight() {
		const titleOpts = this.options.title;
		const titleFont = toFont(titleOpts.font);
		const titlePadding = toPadding(titleOpts.padding);
		return titleOpts.display ? titleFont.lineHeight + titlePadding.height : 0;
	}
	_getLegendItemAt(x, y) {
		let i, hitBox, lh;
		if (_isBetween(x, this.left, this.right) && _isBetween(y, this.top, this.bottom)) {
			lh = this.legendHitBoxes;
			for (i = 0; i < lh.length; ++i) {
				hitBox = lh[i];
				if (_isBetween(x, hitBox.left, hitBox.left + hitBox.width) && _isBetween(y, hitBox.top, hitBox.top + hitBox.height)) return this.legendItems[i];
			}
		}
		return null;
	}
	handleEvent(e) {
		const opts = this.options;
		if (!isListened(e.type, opts)) return;
		const hoveredItem = this._getLegendItemAt(e.x, e.y);
		if (e.type === "mousemove" || e.type === "mouseout") {
			const previous = this._hoveredItem;
			const sameItem = itemsEqual(previous, hoveredItem);
			if (previous && !sameItem) callback(opts.onLeave, [
				e,
				previous,
				this
			], this);
			this._hoveredItem = hoveredItem;
			if (hoveredItem && !sameItem) callback(opts.onHover, [
				e,
				hoveredItem,
				this
			], this);
		} else if (hoveredItem) callback(opts.onClick, [
			e,
			hoveredItem,
			this
		], this);
	}
};
function calculateItemSize(boxWidth, labelFont, ctx, legendItem, _itemHeight) {
	return {
		itemWidth: calculateItemWidth(legendItem, boxWidth, labelFont, ctx),
		itemHeight: calculateItemHeight(_itemHeight, legendItem, labelFont.lineHeight)
	};
}
function calculateItemWidth(legendItem, boxWidth, labelFont, ctx) {
	let legendItemText = legendItem.text;
	if (legendItemText && typeof legendItemText !== "string") legendItemText = legendItemText.reduce((a, b) => a.length > b.length ? a : b);
	return boxWidth + labelFont.size / 2 + ctx.measureText(legendItemText).width;
}
function calculateItemHeight(_itemHeight, legendItem, fontLineHeight) {
	let itemHeight = _itemHeight;
	if (typeof legendItem.text !== "string") itemHeight = calculateLegendItemHeight(legendItem, fontLineHeight);
	return itemHeight;
}
function calculateLegendItemHeight(legendItem, fontLineHeight) {
	return fontLineHeight * (legendItem.text ? legendItem.text.length : 0);
}
function isListened(type, opts) {
	if ((type === "mousemove" || type === "mouseout") && (opts.onHover || opts.onLeave)) return true;
	if (opts.onClick && (type === "click" || type === "mouseup")) return true;
	return false;
}
var plugin_legend = {
	id: "legend",
	_element: Legend,
	start(chart, _args, options) {
		const legend = chart.legend = new Legend({
			ctx: chart.ctx,
			options,
			chart
		});
		layouts.configure(chart, legend, options);
		layouts.addBox(chart, legend);
	},
	stop(chart) {
		layouts.removeBox(chart, chart.legend);
		delete chart.legend;
	},
	beforeUpdate(chart, _args, options) {
		const legend = chart.legend;
		layouts.configure(chart, legend, options);
		legend.options = options;
	},
	afterUpdate(chart) {
		const legend = chart.legend;
		legend.buildLabels();
		legend.adjustHitBoxes();
	},
	afterEvent(chart, args) {
		if (!args.replay) chart.legend.handleEvent(args.event);
	},
	defaults: {
		display: true,
		position: "top",
		align: "center",
		fullSize: true,
		reverse: false,
		weight: 1e3,
		onClick(e, legendItem, legend) {
			const index = legendItem.datasetIndex;
			const ci = legend.chart;
			if (ci.isDatasetVisible(index)) {
				ci.hide(index);
				legendItem.hidden = true;
			} else {
				ci.show(index);
				legendItem.hidden = false;
			}
		},
		onHover: null,
		onLeave: null,
		labels: {
			color: (ctx) => ctx.chart.options.color,
			boxWidth: 40,
			padding: 10,
			generateLabels(chart) {
				const datasets = chart.data.datasets;
				const { labels: { usePointStyle, pointStyle, textAlign, color, useBorderRadius, borderRadius } } = chart.legend.options;
				return chart._getSortedDatasetMetas().map((meta) => {
					const style = meta.controller.getStyle(usePointStyle ? 0 : void 0);
					const borderWidth = toPadding(style.borderWidth);
					return {
						text: datasets[meta.index].label,
						fillStyle: style.backgroundColor,
						fontColor: color,
						hidden: !meta.visible,
						lineCap: style.borderCapStyle,
						lineDash: style.borderDash,
						lineDashOffset: style.borderDashOffset,
						lineJoin: style.borderJoinStyle,
						lineWidth: (borderWidth.width + borderWidth.height) / 4,
						strokeStyle: style.borderColor,
						pointStyle: pointStyle || style.pointStyle,
						rotation: style.rotation,
						textAlign: textAlign || style.textAlign,
						borderRadius: useBorderRadius && (borderRadius || style.borderRadius),
						datasetIndex: meta.index
					};
				}, this);
			}
		},
		title: {
			color: (ctx) => ctx.chart.options.color,
			display: false,
			position: "center",
			text: ""
		}
	},
	descriptors: {
		_scriptable: (name) => !name.startsWith("on"),
		labels: { _scriptable: (name) => ![
			"generateLabels",
			"filter",
			"sort"
		].includes(name) }
	}
};
var Title = class extends Element {
	constructor(config) {
		super();
		this.chart = config.chart;
		this.options = config.options;
		this.ctx = config.ctx;
		this._padding = void 0;
		this.top = void 0;
		this.bottom = void 0;
		this.left = void 0;
		this.right = void 0;
		this.width = void 0;
		this.height = void 0;
		this.position = void 0;
		this.weight = void 0;
		this.fullSize = void 0;
	}
	update(maxWidth, maxHeight) {
		const opts = this.options;
		this.left = 0;
		this.top = 0;
		if (!opts.display) {
			this.width = this.height = this.right = this.bottom = 0;
			return;
		}
		this.width = this.right = maxWidth;
		this.height = this.bottom = maxHeight;
		const lineCount = isArray(opts.text) ? opts.text.length : 1;
		this._padding = toPadding(opts.padding);
		const textSize = lineCount * toFont(opts.font).lineHeight + this._padding.height;
		if (this.isHorizontal()) this.height = textSize;
		else this.width = textSize;
	}
	isHorizontal() {
		const pos = this.options.position;
		return pos === "top" || pos === "bottom";
	}
	_drawArgs(offset) {
		const { top, left, bottom, right, options } = this;
		const align = options.align;
		let rotation = 0;
		let maxWidth, titleX, titleY;
		if (this.isHorizontal()) {
			titleX = _alignStartEnd(align, left, right);
			titleY = top + offset;
			maxWidth = right - left;
		} else {
			if (options.position === "left") {
				titleX = left + offset;
				titleY = _alignStartEnd(align, bottom, top);
				rotation = PI * -.5;
			} else {
				titleX = right - offset;
				titleY = _alignStartEnd(align, top, bottom);
				rotation = PI * .5;
			}
			maxWidth = bottom - top;
		}
		return {
			titleX,
			titleY,
			maxWidth,
			rotation
		};
	}
	draw() {
		const ctx = this.ctx;
		const opts = this.options;
		if (!opts.display) return;
		const fontOpts = toFont(opts.font);
		const offset = fontOpts.lineHeight / 2 + this._padding.top;
		const { titleX, titleY, maxWidth, rotation } = this._drawArgs(offset);
		renderText(ctx, opts.text, 0, 0, fontOpts, {
			color: opts.color,
			maxWidth,
			rotation,
			textAlign: _toLeftRightCenter(opts.align),
			textBaseline: "middle",
			translation: [titleX, titleY]
		});
	}
};
function createTitle(chart, titleOpts) {
	const title = new Title({
		ctx: chart.ctx,
		options: titleOpts,
		chart
	});
	layouts.configure(chart, title, titleOpts);
	layouts.addBox(chart, title);
	chart.titleBlock = title;
}
var plugin_title = {
	id: "title",
	_element: Title,
	start(chart, _args, options) {
		createTitle(chart, options);
	},
	stop(chart) {
		const titleBlock = chart.titleBlock;
		layouts.removeBox(chart, titleBlock);
		delete chart.titleBlock;
	},
	beforeUpdate(chart, _args, options) {
		const title = chart.titleBlock;
		layouts.configure(chart, title, options);
		title.options = options;
	},
	defaults: {
		align: "center",
		display: false,
		font: { weight: "bold" },
		fullSize: true,
		padding: 10,
		position: "top",
		text: "",
		weight: 2e3
	},
	defaultRoutes: { color: "color" },
	descriptors: {
		_scriptable: true,
		_indexable: false
	}
};
const map = /* @__PURE__ */ new WeakMap();
var plugin_subtitle = {
	id: "subtitle",
	start(chart, _args, options) {
		const title = new Title({
			ctx: chart.ctx,
			options,
			chart
		});
		layouts.configure(chart, title, options);
		layouts.addBox(chart, title);
		map.set(chart, title);
	},
	stop(chart) {
		layouts.removeBox(chart, map.get(chart));
		map.delete(chart);
	},
	beforeUpdate(chart, _args, options) {
		const title = map.get(chart);
		layouts.configure(chart, title, options);
		title.options = options;
	},
	defaults: {
		align: "center",
		display: false,
		font: { weight: "normal" },
		fullSize: true,
		padding: 0,
		position: "top",
		text: "",
		weight: 1500
	},
	defaultRoutes: { color: "color" },
	descriptors: {
		_scriptable: true,
		_indexable: false
	}
};
const positioners = {
	average(items) {
		if (!items.length) return false;
		let i, len;
		let x = 0;
		let y = 0;
		let count = 0;
		for (i = 0, len = items.length; i < len; ++i) {
			const el = items[i].element;
			if (el && el.hasValue()) {
				const pos = el.tooltipPosition();
				x += pos.x;
				y += pos.y;
				++count;
			}
		}
		return {
			x: x / count,
			y: y / count
		};
	},
	nearest(items, eventPosition) {
		if (!items.length) return false;
		let x = eventPosition.x;
		let y = eventPosition.y;
		let minDistance = Number.POSITIVE_INFINITY;
		let i, len, nearestElement;
		for (i = 0, len = items.length; i < len; ++i) {
			const el = items[i].element;
			if (el && el.hasValue()) {
				const d = distanceBetweenPoints(eventPosition, el.getCenterPoint());
				if (d < minDistance) {
					minDistance = d;
					nearestElement = el;
				}
			}
		}
		if (nearestElement) {
			const tp = nearestElement.tooltipPosition();
			x = tp.x;
			y = tp.y;
		}
		return {
			x,
			y
		};
	}
};
function pushOrConcat(base, toPush) {
	if (toPush) if (isArray(toPush)) Array.prototype.push.apply(base, toPush);
	else base.push(toPush);
	return base;
}
function splitNewlines(str) {
	if ((typeof str === "string" || str instanceof String) && str.indexOf("\n") > -1) return str.split("\n");
	return str;
}
function createTooltipItem(chart, item) {
	const { element, datasetIndex, index } = item;
	const controller = chart.getDatasetMeta(datasetIndex).controller;
	const { label, value } = controller.getLabelAndValue(index);
	return {
		chart,
		label,
		parsed: controller.getParsed(index),
		raw: chart.data.datasets[datasetIndex].data[index],
		formattedValue: value,
		dataset: controller.getDataset(),
		dataIndex: index,
		datasetIndex,
		element
	};
}
function getTooltipSize(tooltip, options) {
	const ctx = tooltip.chart.ctx;
	const { body, footer, title } = tooltip;
	const { boxWidth, boxHeight } = options;
	const bodyFont = toFont(options.bodyFont);
	const titleFont = toFont(options.titleFont);
	const footerFont = toFont(options.footerFont);
	const titleLineCount = title.length;
	const footerLineCount = footer.length;
	const bodyLineItemCount = body.length;
	const padding = toPadding(options.padding);
	let height = padding.height;
	let width = 0;
	let combinedBodyLength = body.reduce((count, bodyItem) => count + bodyItem.before.length + bodyItem.lines.length + bodyItem.after.length, 0);
	combinedBodyLength += tooltip.beforeBody.length + tooltip.afterBody.length;
	if (titleLineCount) height += titleLineCount * titleFont.lineHeight + (titleLineCount - 1) * options.titleSpacing + options.titleMarginBottom;
	if (combinedBodyLength) {
		const bodyLineHeight = options.displayColors ? Math.max(boxHeight, bodyFont.lineHeight) : bodyFont.lineHeight;
		height += bodyLineItemCount * bodyLineHeight + (combinedBodyLength - bodyLineItemCount) * bodyFont.lineHeight + (combinedBodyLength - 1) * options.bodySpacing;
	}
	if (footerLineCount) height += options.footerMarginTop + footerLineCount * footerFont.lineHeight + (footerLineCount - 1) * options.footerSpacing;
	let widthPadding = 0;
	const maxLineWidth = function(line) {
		width = Math.max(width, ctx.measureText(line).width + widthPadding);
	};
	ctx.save();
	ctx.font = titleFont.string;
	each(tooltip.title, maxLineWidth);
	ctx.font = bodyFont.string;
	each(tooltip.beforeBody.concat(tooltip.afterBody), maxLineWidth);
	widthPadding = options.displayColors ? boxWidth + 2 + options.boxPadding : 0;
	each(body, (bodyItem) => {
		each(bodyItem.before, maxLineWidth);
		each(bodyItem.lines, maxLineWidth);
		each(bodyItem.after, maxLineWidth);
	});
	widthPadding = 0;
	ctx.font = footerFont.string;
	each(tooltip.footer, maxLineWidth);
	ctx.restore();
	width += padding.width;
	return {
		width,
		height
	};
}
function determineYAlign(chart, size) {
	const { y, height } = size;
	if (y < height / 2) return "top";
	else if (y > chart.height - height / 2) return "bottom";
	return "center";
}
function doesNotFitWithAlign(xAlign, chart, options, size) {
	const { x, width } = size;
	const caret = options.caretSize + options.caretPadding;
	if (xAlign === "left" && x + width + caret > chart.width) return true;
	if (xAlign === "right" && x - width - caret < 0) return true;
}
function determineXAlign(chart, options, size, yAlign) {
	const { x, width } = size;
	const { width: chartWidth, chartArea: { left, right } } = chart;
	let xAlign = "center";
	if (yAlign === "center") xAlign = x <= (left + right) / 2 ? "left" : "right";
	else if (x <= width / 2) xAlign = "left";
	else if (x >= chartWidth - width / 2) xAlign = "right";
	if (doesNotFitWithAlign(xAlign, chart, options, size)) xAlign = "center";
	return xAlign;
}
function determineAlignment(chart, options, size) {
	const yAlign = size.yAlign || options.yAlign || determineYAlign(chart, size);
	return {
		xAlign: size.xAlign || options.xAlign || determineXAlign(chart, options, size, yAlign),
		yAlign
	};
}
function alignX(size, xAlign) {
	let { x, width } = size;
	if (xAlign === "right") x -= width;
	else if (xAlign === "center") x -= width / 2;
	return x;
}
function alignY(size, yAlign, paddingAndSize) {
	let { y, height } = size;
	if (yAlign === "top") y += paddingAndSize;
	else if (yAlign === "bottom") y -= height + paddingAndSize;
	else y -= height / 2;
	return y;
}
function getBackgroundPoint(options, size, alignment, chart) {
	const { caretSize, caretPadding, cornerRadius } = options;
	const { xAlign, yAlign } = alignment;
	const paddingAndSize = caretSize + caretPadding;
	const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(cornerRadius);
	let x = alignX(size, xAlign);
	const y = alignY(size, yAlign, paddingAndSize);
	if (yAlign === "center") {
		if (xAlign === "left") x += paddingAndSize;
		else if (xAlign === "right") x -= paddingAndSize;
	} else if (xAlign === "left") x -= Math.max(topLeft, bottomLeft) + caretSize;
	else if (xAlign === "right") x += Math.max(topRight, bottomRight) + caretSize;
	return {
		x: _limitValue(x, 0, chart.width - size.width),
		y: _limitValue(y, 0, chart.height - size.height)
	};
}
function getAlignedX(tooltip, align, options) {
	const padding = toPadding(options.padding);
	return align === "center" ? tooltip.x + tooltip.width / 2 : align === "right" ? tooltip.x + tooltip.width - padding.right : tooltip.x + padding.left;
}
function getBeforeAfterBodyLines(callback) {
	return pushOrConcat([], splitNewlines(callback));
}
function createTooltipContext(parent, tooltip, tooltipItems) {
	return createContext(parent, {
		tooltip,
		tooltipItems,
		type: "tooltip"
	});
}
function overrideCallbacks(callbacks, context) {
	const override = context && context.dataset && context.dataset.tooltip && context.dataset.tooltip.callbacks;
	return override ? callbacks.override(override) : callbacks;
}
const defaultCallbacks = {
	beforeTitle: noop,
	title(tooltipItems) {
		if (tooltipItems.length > 0) {
			const item = tooltipItems[0];
			const labels = item.chart.data.labels;
			const labelCount = labels ? labels.length : 0;
			if (this && this.options && this.options.mode === "dataset") return item.dataset.label || "";
			else if (item.label) return item.label;
			else if (labelCount > 0 && item.dataIndex < labelCount) return labels[item.dataIndex];
		}
		return "";
	},
	afterTitle: noop,
	beforeBody: noop,
	beforeLabel: noop,
	label(tooltipItem) {
		if (this && this.options && this.options.mode === "dataset") return tooltipItem.label + ": " + tooltipItem.formattedValue || tooltipItem.formattedValue;
		let label = tooltipItem.dataset.label || "";
		if (label) label += ": ";
		const value = tooltipItem.formattedValue;
		if (!isNullOrUndef(value)) label += value;
		return label;
	},
	labelColor(tooltipItem) {
		const options = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex).controller.getStyle(tooltipItem.dataIndex);
		return {
			borderColor: options.borderColor,
			backgroundColor: options.backgroundColor,
			borderWidth: options.borderWidth,
			borderDash: options.borderDash,
			borderDashOffset: options.borderDashOffset,
			borderRadius: 0
		};
	},
	labelTextColor() {
		return this.options.bodyColor;
	},
	labelPointStyle(tooltipItem) {
		const options = tooltipItem.chart.getDatasetMeta(tooltipItem.datasetIndex).controller.getStyle(tooltipItem.dataIndex);
		return {
			pointStyle: options.pointStyle,
			rotation: options.rotation
		};
	},
	afterLabel: noop,
	afterBody: noop,
	beforeFooter: noop,
	footer: noop,
	afterFooter: noop
};
function invokeCallbackWithFallback(callbacks, name, ctx, arg) {
	const result = callbacks[name].call(ctx, arg);
	if (typeof result === "undefined") return defaultCallbacks[name].call(ctx, arg);
	return result;
}
var Tooltip = class extends Element {
	static positioners = positioners;
	constructor(config) {
		super();
		this.opacity = 0;
		this._active = [];
		this._eventPosition = void 0;
		this._size = void 0;
		this._cachedAnimations = void 0;
		this._tooltipItems = [];
		this.$animations = void 0;
		this.$context = void 0;
		this.chart = config.chart;
		this.options = config.options;
		this.dataPoints = void 0;
		this.title = void 0;
		this.beforeBody = void 0;
		this.body = void 0;
		this.afterBody = void 0;
		this.footer = void 0;
		this.xAlign = void 0;
		this.yAlign = void 0;
		this.x = void 0;
		this.y = void 0;
		this.height = void 0;
		this.width = void 0;
		this.caretX = void 0;
		this.caretY = void 0;
		this.labelColors = void 0;
		this.labelPointStyles = void 0;
		this.labelTextColors = void 0;
	}
	initialize(options) {
		this.options = options;
		this._cachedAnimations = void 0;
		this.$context = void 0;
	}
	_resolveAnimations() {
		const cached = this._cachedAnimations;
		if (cached) return cached;
		const chart = this.chart;
		const options = this.options.setContext(this.getContext());
		const opts = options.enabled && chart.options.animation && options.animations;
		const animations = new Animations(this.chart, opts);
		if (opts._cacheable) this._cachedAnimations = Object.freeze(animations);
		return animations;
	}
	getContext() {
		return this.$context || (this.$context = createTooltipContext(this.chart.getContext(), this, this._tooltipItems));
	}
	getTitle(context, options) {
		const { callbacks } = options;
		const beforeTitle = invokeCallbackWithFallback(callbacks, "beforeTitle", this, context);
		const title = invokeCallbackWithFallback(callbacks, "title", this, context);
		const afterTitle = invokeCallbackWithFallback(callbacks, "afterTitle", this, context);
		let lines = [];
		lines = pushOrConcat(lines, splitNewlines(beforeTitle));
		lines = pushOrConcat(lines, splitNewlines(title));
		lines = pushOrConcat(lines, splitNewlines(afterTitle));
		return lines;
	}
	getBeforeBody(tooltipItems, options) {
		return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "beforeBody", this, tooltipItems));
	}
	getBody(tooltipItems, options) {
		const { callbacks } = options;
		const bodyItems = [];
		each(tooltipItems, (context) => {
			const bodyItem = {
				before: [],
				lines: [],
				after: []
			};
			const scoped = overrideCallbacks(callbacks, context);
			pushOrConcat(bodyItem.before, splitNewlines(invokeCallbackWithFallback(scoped, "beforeLabel", this, context)));
			pushOrConcat(bodyItem.lines, invokeCallbackWithFallback(scoped, "label", this, context));
			pushOrConcat(bodyItem.after, splitNewlines(invokeCallbackWithFallback(scoped, "afterLabel", this, context)));
			bodyItems.push(bodyItem);
		});
		return bodyItems;
	}
	getAfterBody(tooltipItems, options) {
		return getBeforeAfterBodyLines(invokeCallbackWithFallback(options.callbacks, "afterBody", this, tooltipItems));
	}
	getFooter(tooltipItems, options) {
		const { callbacks } = options;
		const beforeFooter = invokeCallbackWithFallback(callbacks, "beforeFooter", this, tooltipItems);
		const footer = invokeCallbackWithFallback(callbacks, "footer", this, tooltipItems);
		const afterFooter = invokeCallbackWithFallback(callbacks, "afterFooter", this, tooltipItems);
		let lines = [];
		lines = pushOrConcat(lines, splitNewlines(beforeFooter));
		lines = pushOrConcat(lines, splitNewlines(footer));
		lines = pushOrConcat(lines, splitNewlines(afterFooter));
		return lines;
	}
	_createItems(options) {
		const active = this._active;
		const data = this.chart.data;
		const labelColors = [];
		const labelPointStyles = [];
		const labelTextColors = [];
		let tooltipItems = [];
		let i, len;
		for (i = 0, len = active.length; i < len; ++i) tooltipItems.push(createTooltipItem(this.chart, active[i]));
		if (options.filter) tooltipItems = tooltipItems.filter((element, index, array) => options.filter(element, index, array, data));
		if (options.itemSort) tooltipItems = tooltipItems.sort((a, b) => options.itemSort(a, b, data));
		each(tooltipItems, (context) => {
			const scoped = overrideCallbacks(options.callbacks, context);
			labelColors.push(invokeCallbackWithFallback(scoped, "labelColor", this, context));
			labelPointStyles.push(invokeCallbackWithFallback(scoped, "labelPointStyle", this, context));
			labelTextColors.push(invokeCallbackWithFallback(scoped, "labelTextColor", this, context));
		});
		this.labelColors = labelColors;
		this.labelPointStyles = labelPointStyles;
		this.labelTextColors = labelTextColors;
		this.dataPoints = tooltipItems;
		return tooltipItems;
	}
	update(changed, replay) {
		const options = this.options.setContext(this.getContext());
		const active = this._active;
		let properties;
		let tooltipItems = [];
		if (!active.length) {
			if (this.opacity !== 0) properties = { opacity: 0 };
		} else {
			const position = positioners[options.position].call(this, active, this._eventPosition);
			tooltipItems = this._createItems(options);
			this.title = this.getTitle(tooltipItems, options);
			this.beforeBody = this.getBeforeBody(tooltipItems, options);
			this.body = this.getBody(tooltipItems, options);
			this.afterBody = this.getAfterBody(tooltipItems, options);
			this.footer = this.getFooter(tooltipItems, options);
			const size = this._size = getTooltipSize(this, options);
			const positionAndSize = Object.assign({}, position, size);
			const alignment = determineAlignment(this.chart, options, positionAndSize);
			const backgroundPoint = getBackgroundPoint(options, positionAndSize, alignment, this.chart);
			this.xAlign = alignment.xAlign;
			this.yAlign = alignment.yAlign;
			properties = {
				opacity: 1,
				x: backgroundPoint.x,
				y: backgroundPoint.y,
				width: size.width,
				height: size.height,
				caretX: position.x,
				caretY: position.y
			};
		}
		this._tooltipItems = tooltipItems;
		this.$context = void 0;
		if (properties) this._resolveAnimations().update(this, properties);
		if (changed && options.external) options.external.call(this, {
			chart: this.chart,
			tooltip: this,
			replay
		});
	}
	drawCaret(tooltipPoint, ctx, size, options) {
		const caretPosition = this.getCaretPosition(tooltipPoint, size, options);
		ctx.lineTo(caretPosition.x1, caretPosition.y1);
		ctx.lineTo(caretPosition.x2, caretPosition.y2);
		ctx.lineTo(caretPosition.x3, caretPosition.y3);
	}
	getCaretPosition(tooltipPoint, size, options) {
		const { xAlign, yAlign } = this;
		const { caretSize, cornerRadius } = options;
		const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(cornerRadius);
		const { x: ptX, y: ptY } = tooltipPoint;
		const { width, height } = size;
		let x1, x2, x3, y1, y2, y3;
		if (yAlign === "center") {
			y2 = ptY + height / 2;
			if (xAlign === "left") {
				x1 = ptX;
				x2 = x1 - caretSize;
				y1 = y2 + caretSize;
				y3 = y2 - caretSize;
			} else {
				x1 = ptX + width;
				x2 = x1 + caretSize;
				y1 = y2 - caretSize;
				y3 = y2 + caretSize;
			}
			x3 = x1;
		} else {
			if (xAlign === "left") x2 = ptX + Math.max(topLeft, bottomLeft) + caretSize;
			else if (xAlign === "right") x2 = ptX + width - Math.max(topRight, bottomRight) - caretSize;
			else x2 = this.caretX;
			if (yAlign === "top") {
				y1 = ptY;
				y2 = y1 - caretSize;
				x1 = x2 - caretSize;
				x3 = x2 + caretSize;
			} else {
				y1 = ptY + height;
				y2 = y1 + caretSize;
				x1 = x2 + caretSize;
				x3 = x2 - caretSize;
			}
			y3 = y1;
		}
		return {
			x1,
			x2,
			x3,
			y1,
			y2,
			y3
		};
	}
	drawTitle(pt, ctx, options) {
		const title = this.title;
		const length = title.length;
		let titleFont, titleSpacing, i;
		if (length) {
			const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
			pt.x = getAlignedX(this, options.titleAlign, options);
			ctx.textAlign = rtlHelper.textAlign(options.titleAlign);
			ctx.textBaseline = "middle";
			titleFont = toFont(options.titleFont);
			titleSpacing = options.titleSpacing;
			ctx.fillStyle = options.titleColor;
			ctx.font = titleFont.string;
			for (i = 0; i < length; ++i) {
				ctx.fillText(title[i], rtlHelper.x(pt.x), pt.y + titleFont.lineHeight / 2);
				pt.y += titleFont.lineHeight + titleSpacing;
				if (i + 1 === length) pt.y += options.titleMarginBottom - titleSpacing;
			}
		}
	}
	_drawColorBox(ctx, pt, i, rtlHelper, options) {
		const labelColor = this.labelColors[i];
		const labelPointStyle = this.labelPointStyles[i];
		const { boxHeight, boxWidth } = options;
		const bodyFont = toFont(options.bodyFont);
		const colorX = getAlignedX(this, "left", options);
		const rtlColorX = rtlHelper.x(colorX);
		const yOffSet = boxHeight < bodyFont.lineHeight ? (bodyFont.lineHeight - boxHeight) / 2 : 0;
		const colorY = pt.y + yOffSet;
		if (options.usePointStyle) {
			const drawOptions = {
				radius: Math.min(boxWidth, boxHeight) / 2,
				pointStyle: labelPointStyle.pointStyle,
				rotation: labelPointStyle.rotation,
				borderWidth: 1
			};
			const centerX = rtlHelper.leftForLtr(rtlColorX, boxWidth) + boxWidth / 2;
			const centerY = colorY + boxHeight / 2;
			ctx.strokeStyle = options.multiKeyBackground;
			ctx.fillStyle = options.multiKeyBackground;
			drawPoint(ctx, drawOptions, centerX, centerY);
			ctx.strokeStyle = labelColor.borderColor;
			ctx.fillStyle = labelColor.backgroundColor;
			drawPoint(ctx, drawOptions, centerX, centerY);
		} else {
			ctx.lineWidth = isObject(labelColor.borderWidth) ? Math.max(...Object.values(labelColor.borderWidth)) : labelColor.borderWidth || 1;
			ctx.strokeStyle = labelColor.borderColor;
			ctx.setLineDash(labelColor.borderDash || []);
			ctx.lineDashOffset = labelColor.borderDashOffset || 0;
			const outerX = rtlHelper.leftForLtr(rtlColorX, boxWidth);
			const innerX = rtlHelper.leftForLtr(rtlHelper.xPlus(rtlColorX, 1), boxWidth - 2);
			const borderRadius = toTRBLCorners(labelColor.borderRadius);
			if (Object.values(borderRadius).some((v) => v !== 0)) {
				ctx.beginPath();
				ctx.fillStyle = options.multiKeyBackground;
				addRoundedRectPath(ctx, {
					x: outerX,
					y: colorY,
					w: boxWidth,
					h: boxHeight,
					radius: borderRadius
				});
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = labelColor.backgroundColor;
				ctx.beginPath();
				addRoundedRectPath(ctx, {
					x: innerX,
					y: colorY + 1,
					w: boxWidth - 2,
					h: boxHeight - 2,
					radius: borderRadius
				});
				ctx.fill();
			} else {
				ctx.fillStyle = options.multiKeyBackground;
				ctx.fillRect(outerX, colorY, boxWidth, boxHeight);
				ctx.strokeRect(outerX, colorY, boxWidth, boxHeight);
				ctx.fillStyle = labelColor.backgroundColor;
				ctx.fillRect(innerX, colorY + 1, boxWidth - 2, boxHeight - 2);
			}
		}
		ctx.fillStyle = this.labelTextColors[i];
	}
	drawBody(pt, ctx, options) {
		const { body } = this;
		const { bodySpacing, bodyAlign, displayColors, boxHeight, boxWidth, boxPadding } = options;
		const bodyFont = toFont(options.bodyFont);
		let bodyLineHeight = bodyFont.lineHeight;
		let xLinePadding = 0;
		const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
		const fillLineOfText = function(line) {
			ctx.fillText(line, rtlHelper.x(pt.x + xLinePadding), pt.y + bodyLineHeight / 2);
			pt.y += bodyLineHeight + bodySpacing;
		};
		const bodyAlignForCalculation = rtlHelper.textAlign(bodyAlign);
		let bodyItem, textColor, lines, i, j, ilen, jlen;
		ctx.textAlign = bodyAlign;
		ctx.textBaseline = "middle";
		ctx.font = bodyFont.string;
		pt.x = getAlignedX(this, bodyAlignForCalculation, options);
		ctx.fillStyle = options.bodyColor;
		each(this.beforeBody, fillLineOfText);
		xLinePadding = displayColors && bodyAlignForCalculation !== "right" ? bodyAlign === "center" ? boxWidth / 2 + boxPadding : boxWidth + 2 + boxPadding : 0;
		for (i = 0, ilen = body.length; i < ilen; ++i) {
			bodyItem = body[i];
			textColor = this.labelTextColors[i];
			ctx.fillStyle = textColor;
			each(bodyItem.before, fillLineOfText);
			lines = bodyItem.lines;
			if (displayColors && lines.length) {
				this._drawColorBox(ctx, pt, i, rtlHelper, options);
				bodyLineHeight = Math.max(bodyFont.lineHeight, boxHeight);
			}
			for (j = 0, jlen = lines.length; j < jlen; ++j) {
				fillLineOfText(lines[j]);
				bodyLineHeight = bodyFont.lineHeight;
			}
			each(bodyItem.after, fillLineOfText);
		}
		xLinePadding = 0;
		bodyLineHeight = bodyFont.lineHeight;
		each(this.afterBody, fillLineOfText);
		pt.y -= bodySpacing;
	}
	drawFooter(pt, ctx, options) {
		const footer = this.footer;
		const length = footer.length;
		let footerFont, i;
		if (length) {
			const rtlHelper = getRtlAdapter(options.rtl, this.x, this.width);
			pt.x = getAlignedX(this, options.footerAlign, options);
			pt.y += options.footerMarginTop;
			ctx.textAlign = rtlHelper.textAlign(options.footerAlign);
			ctx.textBaseline = "middle";
			footerFont = toFont(options.footerFont);
			ctx.fillStyle = options.footerColor;
			ctx.font = footerFont.string;
			for (i = 0; i < length; ++i) {
				ctx.fillText(footer[i], rtlHelper.x(pt.x), pt.y + footerFont.lineHeight / 2);
				pt.y += footerFont.lineHeight + options.footerSpacing;
			}
		}
	}
	drawBackground(pt, ctx, tooltipSize, options) {
		const { xAlign, yAlign } = this;
		const { x, y } = pt;
		const { width, height } = tooltipSize;
		const { topLeft, topRight, bottomLeft, bottomRight } = toTRBLCorners(options.cornerRadius);
		ctx.fillStyle = options.backgroundColor;
		ctx.strokeStyle = options.borderColor;
		ctx.lineWidth = options.borderWidth;
		ctx.beginPath();
		ctx.moveTo(x + topLeft, y);
		if (yAlign === "top") this.drawCaret(pt, ctx, tooltipSize, options);
		ctx.lineTo(x + width - topRight, y);
		ctx.quadraticCurveTo(x + width, y, x + width, y + topRight);
		if (yAlign === "center" && xAlign === "right") this.drawCaret(pt, ctx, tooltipSize, options);
		ctx.lineTo(x + width, y + height - bottomRight);
		ctx.quadraticCurveTo(x + width, y + height, x + width - bottomRight, y + height);
		if (yAlign === "bottom") this.drawCaret(pt, ctx, tooltipSize, options);
		ctx.lineTo(x + bottomLeft, y + height);
		ctx.quadraticCurveTo(x, y + height, x, y + height - bottomLeft);
		if (yAlign === "center" && xAlign === "left") this.drawCaret(pt, ctx, tooltipSize, options);
		ctx.lineTo(x, y + topLeft);
		ctx.quadraticCurveTo(x, y, x + topLeft, y);
		ctx.closePath();
		ctx.fill();
		if (options.borderWidth > 0) ctx.stroke();
	}
	_updateAnimationTarget(options) {
		const chart = this.chart;
		const anims = this.$animations;
		const animX = anims && anims.x;
		const animY = anims && anims.y;
		if (animX || animY) {
			const position = positioners[options.position].call(this, this._active, this._eventPosition);
			if (!position) return;
			const size = this._size = getTooltipSize(this, options);
			const positionAndSize = Object.assign({}, position, this._size);
			const alignment = determineAlignment(chart, options, positionAndSize);
			const point = getBackgroundPoint(options, positionAndSize, alignment, chart);
			if (animX._to !== point.x || animY._to !== point.y) {
				this.xAlign = alignment.xAlign;
				this.yAlign = alignment.yAlign;
				this.width = size.width;
				this.height = size.height;
				this.caretX = position.x;
				this.caretY = position.y;
				this._resolveAnimations().update(this, point);
			}
		}
	}
	_willRender() {
		return !!this.opacity;
	}
	draw(ctx) {
		const options = this.options.setContext(this.getContext());
		let opacity = this.opacity;
		if (!opacity) return;
		this._updateAnimationTarget(options);
		const tooltipSize = {
			width: this.width,
			height: this.height
		};
		const pt = {
			x: this.x,
			y: this.y
		};
		opacity = Math.abs(opacity) < .001 ? 0 : opacity;
		const padding = toPadding(options.padding);
		const hasTooltipContent = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
		if (options.enabled && hasTooltipContent) {
			ctx.save();
			ctx.globalAlpha = opacity;
			this.drawBackground(pt, ctx, tooltipSize, options);
			overrideTextDirection(ctx, options.textDirection);
			pt.y += padding.top;
			this.drawTitle(pt, ctx, options);
			this.drawBody(pt, ctx, options);
			this.drawFooter(pt, ctx, options);
			restoreTextDirection(ctx, options.textDirection);
			ctx.restore();
		}
	}
	getActiveElements() {
		return this._active || [];
	}
	setActiveElements(activeElements, eventPosition) {
		const lastActive = this._active;
		const active = activeElements.map(({ datasetIndex, index }) => {
			const meta = this.chart.getDatasetMeta(datasetIndex);
			if (!meta) throw new Error("Cannot find a dataset at index " + datasetIndex);
			return {
				datasetIndex,
				element: meta.data[index],
				index
			};
		});
		const changed = !_elementsEqual(lastActive, active);
		const positionChanged = this._positionChanged(active, eventPosition);
		if (changed || positionChanged) {
			this._active = active;
			this._eventPosition = eventPosition;
			this._ignoreReplayEvents = true;
			this.update(true);
		}
	}
	handleEvent(e, replay, inChartArea = true) {
		if (replay && this._ignoreReplayEvents) return false;
		this._ignoreReplayEvents = false;
		const options = this.options;
		const lastActive = this._active || [];
		const active = this._getActiveElements(e, lastActive, replay, inChartArea);
		const positionChanged = this._positionChanged(active, e);
		const changed = replay || !_elementsEqual(active, lastActive) || positionChanged;
		if (changed) {
			this._active = active;
			if (options.enabled || options.external) {
				this._eventPosition = {
					x: e.x,
					y: e.y
				};
				this.update(true, replay);
			}
		}
		return changed;
	}
	_getActiveElements(e, lastActive, replay, inChartArea) {
		const options = this.options;
		if (e.type === "mouseout") return [];
		if (!inChartArea) return lastActive;
		const active = this.chart.getElementsAtEventForMode(e, options.mode, options, replay);
		if (options.reverse) active.reverse();
		return active;
	}
	_positionChanged(active, e) {
		const { caretX, caretY, options } = this;
		const position = positioners[options.position].call(this, active, e);
		return position !== false && (caretX !== position.x || caretY !== position.y);
	}
};
var plugins = Object.freeze({
	__proto__: null,
	Colors: plugin_colors,
	Decimation: plugin_decimation,
	Filler: index,
	Legend: plugin_legend,
	SubTitle: plugin_subtitle,
	Title: plugin_title,
	Tooltip: {
		id: "tooltip",
		_element: Tooltip,
		positioners,
		afterInit(chart, _args, options) {
			if (options) chart.tooltip = new Tooltip({
				chart,
				options
			});
		},
		beforeUpdate(chart, _args, options) {
			if (chart.tooltip) chart.tooltip.initialize(options);
		},
		reset(chart, _args, options) {
			if (chart.tooltip) chart.tooltip.initialize(options);
		},
		afterDraw(chart) {
			const tooltip = chart.tooltip;
			if (tooltip && tooltip._willRender()) {
				const args = { tooltip };
				if (chart.notifyPlugins("beforeTooltipDraw", {
					...args,
					cancelable: true
				}) === false) return;
				tooltip.draw(chart.ctx);
				chart.notifyPlugins("afterTooltipDraw", args);
			}
		},
		afterEvent(chart, args) {
			if (chart.tooltip) {
				const useFinalPosition = args.replay;
				if (chart.tooltip.handleEvent(args.event, useFinalPosition, args.inChartArea)) args.changed = true;
			}
		},
		defaults: {
			enabled: true,
			external: null,
			position: "average",
			backgroundColor: "rgba(0,0,0,0.8)",
			titleColor: "#fff",
			titleFont: { weight: "bold" },
			titleSpacing: 2,
			titleMarginBottom: 6,
			titleAlign: "left",
			bodyColor: "#fff",
			bodySpacing: 2,
			bodyFont: {},
			bodyAlign: "left",
			footerColor: "#fff",
			footerSpacing: 2,
			footerMarginTop: 6,
			footerFont: { weight: "bold" },
			footerAlign: "left",
			padding: 6,
			caretPadding: 2,
			caretSize: 5,
			cornerRadius: 6,
			boxHeight: (ctx, opts) => opts.bodyFont.size,
			boxWidth: (ctx, opts) => opts.bodyFont.size,
			multiKeyBackground: "#fff",
			displayColors: true,
			boxPadding: 0,
			borderColor: "rgba(0,0,0,0)",
			borderWidth: 0,
			animation: {
				duration: 400,
				easing: "easeOutQuart"
			},
			animations: {
				numbers: {
					type: "number",
					properties: [
						"x",
						"y",
						"width",
						"height",
						"caretX",
						"caretY"
					]
				},
				opacity: {
					easing: "linear",
					duration: 200
				}
			},
			callbacks: defaultCallbacks
		},
		defaultRoutes: {
			bodyFont: "font",
			footerFont: "font",
			titleFont: "font"
		},
		descriptors: {
			_scriptable: (name) => name !== "filter" && name !== "itemSort" && name !== "external",
			_indexable: false,
			callbacks: {
				_scriptable: false,
				_indexable: false
			},
			animation: { _fallback: false },
			animations: { _fallback: "animation" }
		},
		additionalOptionScopes: ["interaction"]
	}
});
const addIfString = (labels, raw, index, addedLabels) => {
	if (typeof raw === "string") {
		index = labels.push(raw) - 1;
		addedLabels.unshift({
			index,
			label: raw
		});
	} else if (isNaN(raw)) index = null;
	return index;
};
function findOrAddLabel(labels, raw, index, addedLabels) {
	const first = labels.indexOf(raw);
	if (first === -1) return addIfString(labels, raw, index, addedLabels);
	return first !== labels.lastIndexOf(raw) ? index : first;
}
const validIndex = (index, max) => index === null ? null : _limitValue(Math.round(index), 0, max);
function _getLabelForValue(value) {
	const labels = this.getLabels();
	if (value >= 0 && value < labels.length) return labels[value];
	return value;
}
var CategoryScale = class extends Scale {
	static id = "category";
	static defaults = { ticks: { callback: _getLabelForValue } };
	constructor(cfg) {
		super(cfg);
		this._startValue = void 0;
		this._valueRange = 0;
		this._addedLabels = [];
	}
	init(scaleOptions) {
		const added = this._addedLabels;
		if (added.length) {
			const labels = this.getLabels();
			for (const { index, label } of added) if (labels[index] === label) labels.splice(index, 1);
			this._addedLabels = [];
		}
		super.init(scaleOptions);
	}
	parse(raw, index) {
		if (isNullOrUndef(raw)) return null;
		const labels = this.getLabels();
		index = isFinite(index) && labels[index] === raw ? index : findOrAddLabel(labels, raw, valueOrDefault(index, raw), this._addedLabels);
		return validIndex(index, labels.length - 1);
	}
	determineDataLimits() {
		const { minDefined, maxDefined } = this.getUserBounds();
		let { min, max } = this.getMinMax(true);
		if (this.options.bounds === "ticks") {
			if (!minDefined) min = 0;
			if (!maxDefined) max = this.getLabels().length - 1;
		}
		this.min = min;
		this.max = max;
	}
	buildTicks() {
		const min = this.min;
		const max = this.max;
		const offset = this.options.offset;
		const ticks = [];
		let labels = this.getLabels();
		labels = min === 0 && max === labels.length - 1 ? labels : labels.slice(min, max + 1);
		this._valueRange = Math.max(labels.length - (offset ? 0 : 1), 1);
		this._startValue = this.min - (offset ? .5 : 0);
		for (let value = min; value <= max; value++) ticks.push({ value });
		return ticks;
	}
	getLabelForValue(value) {
		return _getLabelForValue.call(this, value);
	}
	configure() {
		super.configure();
		if (!this.isHorizontal()) this._reversePixels = !this._reversePixels;
	}
	getPixelForValue(value) {
		if (typeof value !== "number") value = this.parse(value);
		return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
	}
	getPixelForTick(index) {
		const ticks = this.ticks;
		if (index < 0 || index > ticks.length - 1) return null;
		return this.getPixelForValue(ticks[index].value);
	}
	getValueForPixel(pixel) {
		return Math.round(this._startValue + this.getDecimalForPixel(pixel) * this._valueRange);
	}
	getBasePixel() {
		return this.bottom;
	}
};
function generateTicks$1(generationOptions, dataRange) {
	const ticks = [];
	const MIN_SPACING = 1e-14;
	const { bounds, step, min, max, precision, count, maxTicks, maxDigits, includeBounds } = generationOptions;
	const unit = step || 1;
	const maxSpaces = maxTicks - 1;
	const { min: rmin, max: rmax } = dataRange;
	const minDefined = !isNullOrUndef(min);
	const maxDefined = !isNullOrUndef(max);
	const countDefined = !isNullOrUndef(count);
	const minSpacing = (rmax - rmin) / (maxDigits + 1);
	let spacing = niceNum((rmax - rmin) / maxSpaces / unit) * unit;
	let factor, niceMin, niceMax, numSpaces;
	if (spacing < MIN_SPACING && !minDefined && !maxDefined) return [{ value: rmin }, { value: rmax }];
	numSpaces = Math.ceil(rmax / spacing) - Math.floor(rmin / spacing);
	if (numSpaces > maxSpaces) spacing = niceNum(numSpaces * spacing / maxSpaces / unit) * unit;
	if (!isNullOrUndef(precision)) {
		factor = Math.pow(10, precision);
		spacing = Math.ceil(spacing * factor) / factor;
	}
	if (bounds === "ticks") {
		niceMin = Math.floor(rmin / spacing) * spacing;
		niceMax = Math.ceil(rmax / spacing) * spacing;
	} else {
		niceMin = rmin;
		niceMax = rmax;
	}
	if (minDefined && maxDefined && step && almostWhole((max - min) / step, spacing / 1e3)) {
		numSpaces = Math.round(Math.min((max - min) / spacing, maxTicks));
		spacing = (max - min) / numSpaces;
		niceMin = min;
		niceMax = max;
	} else if (countDefined) {
		niceMin = minDefined ? min : niceMin;
		niceMax = maxDefined ? max : niceMax;
		numSpaces = count - 1;
		spacing = (niceMax - niceMin) / numSpaces;
	} else {
		numSpaces = (niceMax - niceMin) / spacing;
		if (almostEquals(numSpaces, Math.round(numSpaces), spacing / 1e3)) numSpaces = Math.round(numSpaces);
		else numSpaces = Math.ceil(numSpaces);
	}
	const decimalPlaces = Math.max(_decimalPlaces(spacing), _decimalPlaces(niceMin));
	factor = Math.pow(10, isNullOrUndef(precision) ? decimalPlaces : precision);
	niceMin = Math.round(niceMin * factor) / factor;
	niceMax = Math.round(niceMax * factor) / factor;
	let j = 0;
	if (minDefined) {
		if (includeBounds && niceMin !== min) {
			ticks.push({ value: min });
			if (niceMin < min) j++;
			if (almostEquals(Math.round((niceMin + j * spacing) * factor) / factor, min, relativeLabelSize(min, minSpacing, generationOptions))) j++;
		} else if (niceMin < min) j++;
	}
	for (; j < numSpaces; ++j) {
		const tickValue = Math.round((niceMin + j * spacing) * factor) / factor;
		if (maxDefined && tickValue > max) break;
		ticks.push({ value: tickValue });
	}
	if (maxDefined && includeBounds && niceMax !== max) if (ticks.length && almostEquals(ticks[ticks.length - 1].value, max, relativeLabelSize(max, minSpacing, generationOptions))) ticks[ticks.length - 1].value = max;
	else ticks.push({ value: max });
	else if (!maxDefined || niceMax === max) ticks.push({ value: niceMax });
	return ticks;
}
function relativeLabelSize(value, minSpacing, { horizontal, minRotation }) {
	const rad = toRadians(minRotation);
	const ratio = (horizontal ? Math.sin(rad) : Math.cos(rad)) || .001;
	const length = .75 * minSpacing * ("" + value).length;
	return Math.min(minSpacing / ratio, length);
}
var LinearScaleBase = class extends Scale {
	constructor(cfg) {
		super(cfg);
		this.start = void 0;
		this.end = void 0;
		this._startValue = void 0;
		this._endValue = void 0;
		this._valueRange = 0;
	}
	parse(raw, index) {
		if (isNullOrUndef(raw)) return null;
		if ((typeof raw === "number" || raw instanceof Number) && !isFinite(+raw)) return null;
		return +raw;
	}
	handleTickRangeOptions() {
		const { beginAtZero } = this.options;
		const { minDefined, maxDefined } = this.getUserBounds();
		let { min, max } = this;
		const setMin = (v) => min = minDefined ? min : v;
		const setMax = (v) => max = maxDefined ? max : v;
		if (beginAtZero) {
			const minSign = sign(min);
			const maxSign = sign(max);
			if (minSign < 0 && maxSign < 0) setMax(0);
			else if (minSign > 0 && maxSign > 0) setMin(0);
		}
		if (min === max) {
			let offset = max === 0 ? 1 : Math.abs(max * .05);
			setMax(max + offset);
			if (!beginAtZero) setMin(min - offset);
		}
		this.min = min;
		this.max = max;
	}
	getTickLimit() {
		let { maxTicksLimit, stepSize } = this.options.ticks;
		let maxTicks;
		if (stepSize) {
			maxTicks = Math.ceil(this.max / stepSize) - Math.floor(this.min / stepSize) + 1;
			if (maxTicks > 1e3) {
				console.warn(`scales.${this.id}.ticks.stepSize: ${stepSize} would result generating up to ${maxTicks} ticks. Limiting to 1000.`);
				maxTicks = 1e3;
			}
		} else {
			maxTicks = this.computeTickLimit();
			maxTicksLimit = maxTicksLimit || 11;
		}
		if (maxTicksLimit) maxTicks = Math.min(maxTicksLimit, maxTicks);
		return maxTicks;
	}
	computeTickLimit() {
		return Number.POSITIVE_INFINITY;
	}
	buildTicks() {
		const opts = this.options;
		const tickOpts = opts.ticks;
		let maxTicks = this.getTickLimit();
		maxTicks = Math.max(2, maxTicks);
		const ticks = generateTicks$1({
			maxTicks,
			bounds: opts.bounds,
			min: opts.min,
			max: opts.max,
			precision: tickOpts.precision,
			step: tickOpts.stepSize,
			count: tickOpts.count,
			maxDigits: this._maxDigits(),
			horizontal: this.isHorizontal(),
			minRotation: tickOpts.minRotation || 0,
			includeBounds: tickOpts.includeBounds !== false
		}, this._range || this);
		if (opts.bounds === "ticks") _setMinAndMaxByKey(ticks, this, "value");
		if (opts.reverse) {
			ticks.reverse();
			this.start = this.max;
			this.end = this.min;
		} else {
			this.start = this.min;
			this.end = this.max;
		}
		return ticks;
	}
	configure() {
		const ticks = this.ticks;
		let start = this.min;
		let end = this.max;
		super.configure();
		if (this.options.offset && ticks.length) {
			const offset = (end - start) / Math.max(ticks.length - 1, 1) / 2;
			start -= offset;
			end += offset;
		}
		this._startValue = start;
		this._endValue = end;
		this._valueRange = end - start;
	}
	getLabelForValue(value) {
		return formatNumber$1(value, this.chart.options.locale, this.options.ticks.format);
	}
};
var LinearScale = class extends LinearScaleBase {
	static id = "linear";
	static defaults = { ticks: { callback: Ticks.formatters.numeric } };
	determineDataLimits() {
		const { min, max } = this.getMinMax(true);
		this.min = isNumberFinite(min) ? min : 0;
		this.max = isNumberFinite(max) ? max : 1;
		this.handleTickRangeOptions();
	}
	computeTickLimit() {
		const horizontal = this.isHorizontal();
		const length = horizontal ? this.width : this.height;
		const minRotation = toRadians(this.options.ticks.minRotation);
		const ratio = (horizontal ? Math.sin(minRotation) : Math.cos(minRotation)) || .001;
		const tickFont = this._resolveTickFontOptions(0);
		return Math.ceil(length / Math.min(40, tickFont.lineHeight / ratio));
	}
	getPixelForValue(value) {
		return value === null ? NaN : this.getPixelForDecimal((value - this._startValue) / this._valueRange);
	}
	getValueForPixel(pixel) {
		return this._startValue + this.getDecimalForPixel(pixel) * this._valueRange;
	}
};
const log10Floor = (v) => Math.floor(log10(v));
const changeExponent = (v, m) => Math.pow(10, log10Floor(v) + m);
function isMajor(tickVal) {
	return tickVal / Math.pow(10, log10Floor(tickVal)) === 1;
}
function steps(min, max, rangeExp) {
	const rangeStep = Math.pow(10, rangeExp);
	const start = Math.floor(min / rangeStep);
	return Math.ceil(max / rangeStep) - start;
}
function startExp(min, max) {
	let rangeExp = log10Floor(max - min);
	while (steps(min, max, rangeExp) > 10) rangeExp++;
	while (steps(min, max, rangeExp) < 10) rangeExp--;
	return Math.min(rangeExp, log10Floor(min));
}
function generateTicks(generationOptions, { min, max }) {
	min = finiteOrDefault(generationOptions.min, min);
	const ticks = [];
	const minExp = log10Floor(min);
	let exp = startExp(min, max);
	let precision = exp < 0 ? Math.pow(10, Math.abs(exp)) : 1;
	const stepSize = Math.pow(10, exp);
	const base = minExp > exp ? Math.pow(10, minExp) : 0;
	const start = Math.round((min - base) * precision) / precision;
	const offset = Math.floor((min - base) / stepSize / 10) * stepSize * 10;
	let significand = Math.floor((start - offset) / Math.pow(10, exp));
	let value = finiteOrDefault(generationOptions.min, Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision);
	while (value < max) {
		ticks.push({
			value,
			major: isMajor(value),
			significand
		});
		if (significand >= 10) significand = significand < 15 ? 15 : 20;
		else significand++;
		if (significand >= 20) {
			exp++;
			significand = 2;
			precision = exp >= 0 ? 1 : precision;
		}
		value = Math.round((base + offset + significand * Math.pow(10, exp)) * precision) / precision;
	}
	const lastTick = finiteOrDefault(generationOptions.max, value);
	ticks.push({
		value: lastTick,
		major: isMajor(lastTick),
		significand
	});
	return ticks;
}
var LogarithmicScale = class extends Scale {
	static id = "logarithmic";
	static defaults = { ticks: {
		callback: Ticks.formatters.logarithmic,
		major: { enabled: true }
	} };
	constructor(cfg) {
		super(cfg);
		this.start = void 0;
		this.end = void 0;
		this._startValue = void 0;
		this._valueRange = 0;
	}
	parse(raw, index) {
		const value = LinearScaleBase.prototype.parse.apply(this, [raw, index]);
		if (value === 0) {
			this._zero = true;
			return;
		}
		return isNumberFinite(value) && value > 0 ? value : null;
	}
	determineDataLimits() {
		const { min, max } = this.getMinMax(true);
		this.min = isNumberFinite(min) ? Math.max(0, min) : null;
		this.max = isNumberFinite(max) ? Math.max(0, max) : null;
		if (this.options.beginAtZero) this._zero = true;
		if (this._zero && this.min !== this._suggestedMin && !isNumberFinite(this._userMin)) this.min = min === changeExponent(this.min, 0) ? changeExponent(this.min, -1) : changeExponent(this.min, 0);
		this.handleTickRangeOptions();
	}
	handleTickRangeOptions() {
		const { minDefined, maxDefined } = this.getUserBounds();
		let min = this.min;
		let max = this.max;
		const setMin = (v) => min = minDefined ? min : v;
		const setMax = (v) => max = maxDefined ? max : v;
		if (min === max) if (min <= 0) {
			setMin(1);
			setMax(10);
		} else {
			setMin(changeExponent(min, -1));
			setMax(changeExponent(max, 1));
		}
		if (min <= 0) setMin(changeExponent(max, -1));
		if (max <= 0) setMax(changeExponent(min, 1));
		this.min = min;
		this.max = max;
	}
	buildTicks() {
		const opts = this.options;
		const ticks = generateTicks({
			min: this._userMin,
			max: this._userMax
		}, this);
		if (opts.bounds === "ticks") _setMinAndMaxByKey(ticks, this, "value");
		if (opts.reverse) {
			ticks.reverse();
			this.start = this.max;
			this.end = this.min;
		} else {
			this.start = this.min;
			this.end = this.max;
		}
		return ticks;
	}
	getLabelForValue(value) {
		return value === void 0 ? "0" : formatNumber$1(value, this.chart.options.locale, this.options.ticks.format);
	}
	configure() {
		const start = this.min;
		super.configure();
		this._startValue = log10(start);
		this._valueRange = log10(this.max) - log10(start);
	}
	getPixelForValue(value) {
		if (value === void 0 || value === 0) value = this.min;
		if (value === null || isNaN(value)) return NaN;
		return this.getPixelForDecimal(value === this.min ? 0 : (log10(value) - this._startValue) / this._valueRange);
	}
	getValueForPixel(pixel) {
		const decimal = this.getDecimalForPixel(pixel);
		return Math.pow(10, this._startValue + decimal * this._valueRange);
	}
};
function getTickBackdropHeight(opts) {
	const tickOpts = opts.ticks;
	if (tickOpts.display && opts.display) {
		const padding = toPadding(tickOpts.backdropPadding);
		return valueOrDefault(tickOpts.font && tickOpts.font.size, defaults.font.size) + padding.height;
	}
	return 0;
}
function measureLabelSize(ctx, font, label) {
	label = isArray(label) ? label : [label];
	return {
		w: _longestText(ctx, font.string, label),
		h: label.length * font.lineHeight
	};
}
function determineLimits(angle, pos, size, min, max) {
	if (angle === min || angle === max) return {
		start: pos - size / 2,
		end: pos + size / 2
	};
	else if (angle < min || angle > max) return {
		start: pos - size,
		end: pos
	};
	return {
		start: pos,
		end: pos + size
	};
}
function fitWithPointLabels(scale) {
	const orig = {
		l: scale.left + scale._padding.left,
		r: scale.right - scale._padding.right,
		t: scale.top + scale._padding.top,
		b: scale.bottom - scale._padding.bottom
	};
	const limits = Object.assign({}, orig);
	const labelSizes = [];
	const padding = [];
	const valueCount = scale._pointLabels.length;
	const pointLabelOpts = scale.options.pointLabels;
	const additionalAngle = pointLabelOpts.centerPointLabels ? PI / valueCount : 0;
	for (let i = 0; i < valueCount; i++) {
		const opts = pointLabelOpts.setContext(scale.getPointLabelContext(i));
		padding[i] = opts.padding;
		const pointPosition = scale.getPointPosition(i, scale.drawingArea + padding[i], additionalAngle);
		const plFont = toFont(opts.font);
		const textSize = measureLabelSize(scale.ctx, plFont, scale._pointLabels[i]);
		labelSizes[i] = textSize;
		const angleRadians = _normalizeAngle(scale.getIndexAngle(i) + additionalAngle);
		const angle = Math.round(toDegrees(angleRadians));
		updateLimits(limits, orig, angleRadians, determineLimits(angle, pointPosition.x, textSize.w, 0, 180), determineLimits(angle, pointPosition.y, textSize.h, 90, 270));
	}
	scale.setCenterPoint(orig.l - limits.l, limits.r - orig.r, orig.t - limits.t, limits.b - orig.b);
	scale._pointLabelItems = buildPointLabelItems(scale, labelSizes, padding);
}
function updateLimits(limits, orig, angle, hLimits, vLimits) {
	const sin = Math.abs(Math.sin(angle));
	const cos = Math.abs(Math.cos(angle));
	let x = 0;
	let y = 0;
	if (hLimits.start < orig.l) {
		x = (orig.l - hLimits.start) / sin;
		limits.l = Math.min(limits.l, orig.l - x);
	} else if (hLimits.end > orig.r) {
		x = (hLimits.end - orig.r) / sin;
		limits.r = Math.max(limits.r, orig.r + x);
	}
	if (vLimits.start < orig.t) {
		y = (orig.t - vLimits.start) / cos;
		limits.t = Math.min(limits.t, orig.t - y);
	} else if (vLimits.end > orig.b) {
		y = (vLimits.end - orig.b) / cos;
		limits.b = Math.max(limits.b, orig.b + y);
	}
}
function createPointLabelItem(scale, index, itemOpts) {
	const outerDistance = scale.drawingArea;
	const { extra, additionalAngle, padding, size } = itemOpts;
	const pointLabelPosition = scale.getPointPosition(index, outerDistance + extra + padding, additionalAngle);
	const angle = Math.round(toDegrees(_normalizeAngle(pointLabelPosition.angle + HALF_PI)));
	const y = yForAngle(pointLabelPosition.y, size.h, angle);
	const textAlign = getTextAlignForAngle(angle);
	const left = leftForTextAlign(pointLabelPosition.x, size.w, textAlign);
	return {
		visible: true,
		x: pointLabelPosition.x,
		y,
		textAlign,
		left,
		top: y,
		right: left + size.w,
		bottom: y + size.h
	};
}
function isNotOverlapped(item, area) {
	if (!area) return true;
	const { left, top, right, bottom } = item;
	return !(_isPointInArea({
		x: left,
		y: top
	}, area) || _isPointInArea({
		x: left,
		y: bottom
	}, area) || _isPointInArea({
		x: right,
		y: top
	}, area) || _isPointInArea({
		x: right,
		y: bottom
	}, area));
}
function buildPointLabelItems(scale, labelSizes, padding) {
	const items = [];
	const valueCount = scale._pointLabels.length;
	const opts = scale.options;
	const { centerPointLabels, display } = opts.pointLabels;
	const itemOpts = {
		extra: getTickBackdropHeight(opts) / 2,
		additionalAngle: centerPointLabels ? PI / valueCount : 0
	};
	let area;
	for (let i = 0; i < valueCount; i++) {
		itemOpts.padding = padding[i];
		itemOpts.size = labelSizes[i];
		const item = createPointLabelItem(scale, i, itemOpts);
		items.push(item);
		if (display === "auto") {
			item.visible = isNotOverlapped(item, area);
			if (item.visible) area = item;
		}
	}
	return items;
}
function getTextAlignForAngle(angle) {
	if (angle === 0 || angle === 180) return "center";
	else if (angle < 180) return "left";
	return "right";
}
function leftForTextAlign(x, w, align) {
	if (align === "right") x -= w;
	else if (align === "center") x -= w / 2;
	return x;
}
function yForAngle(y, h, angle) {
	if (angle === 90 || angle === 270) y -= h / 2;
	else if (angle > 270 || angle < 90) y -= h;
	return y;
}
function drawPointLabelBox(ctx, opts, item) {
	const { left, top, right, bottom } = item;
	const { backdropColor } = opts;
	if (!isNullOrUndef(backdropColor)) {
		const borderRadius = toTRBLCorners(opts.borderRadius);
		const padding = toPadding(opts.backdropPadding);
		ctx.fillStyle = backdropColor;
		const backdropLeft = left - padding.left;
		const backdropTop = top - padding.top;
		const backdropWidth = right - left + padding.width;
		const backdropHeight = bottom - top + padding.height;
		if (Object.values(borderRadius).some((v) => v !== 0)) {
			ctx.beginPath();
			addRoundedRectPath(ctx, {
				x: backdropLeft,
				y: backdropTop,
				w: backdropWidth,
				h: backdropHeight,
				radius: borderRadius
			});
			ctx.fill();
		} else ctx.fillRect(backdropLeft, backdropTop, backdropWidth, backdropHeight);
	}
}
function drawPointLabels(scale, labelCount) {
	const { ctx, options: { pointLabels } } = scale;
	for (let i = labelCount - 1; i >= 0; i--) {
		const item = scale._pointLabelItems[i];
		if (!item.visible) continue;
		const optsAtIndex = pointLabels.setContext(scale.getPointLabelContext(i));
		drawPointLabelBox(ctx, optsAtIndex, item);
		const plFont = toFont(optsAtIndex.font);
		const { x, y, textAlign } = item;
		renderText(ctx, scale._pointLabels[i], x, y + plFont.lineHeight / 2, plFont, {
			color: optsAtIndex.color,
			textAlign,
			textBaseline: "middle"
		});
	}
}
function pathRadiusLine(scale, radius, circular, labelCount) {
	const { ctx } = scale;
	if (circular) ctx.arc(scale.xCenter, scale.yCenter, radius, 0, TAU);
	else {
		let pointPosition = scale.getPointPosition(0, radius);
		ctx.moveTo(pointPosition.x, pointPosition.y);
		for (let i = 1; i < labelCount; i++) {
			pointPosition = scale.getPointPosition(i, radius);
			ctx.lineTo(pointPosition.x, pointPosition.y);
		}
	}
}
function drawRadiusLine(scale, gridLineOpts, radius, labelCount, borderOpts) {
	const ctx = scale.ctx;
	const circular = gridLineOpts.circular;
	const { color, lineWidth } = gridLineOpts;
	if (!circular && !labelCount || !color || !lineWidth || radius < 0) return;
	ctx.save();
	ctx.strokeStyle = color;
	ctx.lineWidth = lineWidth;
	ctx.setLineDash(borderOpts.dash);
	ctx.lineDashOffset = borderOpts.dashOffset;
	ctx.beginPath();
	pathRadiusLine(scale, radius, circular, labelCount);
	ctx.closePath();
	ctx.stroke();
	ctx.restore();
}
function createPointLabelContext(parent, index, label) {
	return createContext(parent, {
		label,
		index,
		type: "pointLabel"
	});
}
var RadialLinearScale = class extends LinearScaleBase {
	static id = "radialLinear";
	static defaults = {
		display: true,
		animate: true,
		position: "chartArea",
		angleLines: {
			display: true,
			lineWidth: 1,
			borderDash: [],
			borderDashOffset: 0
		},
		grid: { circular: false },
		startAngle: 0,
		ticks: {
			showLabelBackdrop: true,
			callback: Ticks.formatters.numeric
		},
		pointLabels: {
			backdropColor: void 0,
			backdropPadding: 2,
			display: true,
			font: { size: 10 },
			callback(label) {
				return label;
			},
			padding: 5,
			centerPointLabels: false
		}
	};
	static defaultRoutes = {
		"angleLines.color": "borderColor",
		"pointLabels.color": "color",
		"ticks.color": "color"
	};
	static descriptors = { angleLines: { _fallback: "grid" } };
	constructor(cfg) {
		super(cfg);
		this.xCenter = void 0;
		this.yCenter = void 0;
		this.drawingArea = void 0;
		this._pointLabels = [];
		this._pointLabelItems = [];
	}
	setDimensions() {
		const padding = this._padding = toPadding(getTickBackdropHeight(this.options) / 2);
		const w = this.width = this.maxWidth - padding.width;
		const h = this.height = this.maxHeight - padding.height;
		this.xCenter = Math.floor(this.left + w / 2 + padding.left);
		this.yCenter = Math.floor(this.top + h / 2 + padding.top);
		this.drawingArea = Math.floor(Math.min(w, h) / 2);
	}
	determineDataLimits() {
		const { min, max } = this.getMinMax(false);
		this.min = isNumberFinite(min) && !isNaN(min) ? min : 0;
		this.max = isNumberFinite(max) && !isNaN(max) ? max : 0;
		this.handleTickRangeOptions();
	}
	computeTickLimit() {
		return Math.ceil(this.drawingArea / getTickBackdropHeight(this.options));
	}
	generateTickLabels(ticks) {
		LinearScaleBase.prototype.generateTickLabels.call(this, ticks);
		this._pointLabels = this.getLabels().map((value, index) => {
			const label = callback(this.options.pointLabels.callback, [value, index], this);
			return label || label === 0 ? label : "";
		}).filter((v, i) => this.chart.getDataVisibility(i));
	}
	fit() {
		const opts = this.options;
		if (opts.display && opts.pointLabels.display) fitWithPointLabels(this);
		else this.setCenterPoint(0, 0, 0, 0);
	}
	setCenterPoint(leftMovement, rightMovement, topMovement, bottomMovement) {
		this.xCenter += Math.floor((leftMovement - rightMovement) / 2);
		this.yCenter += Math.floor((topMovement - bottomMovement) / 2);
		this.drawingArea -= Math.min(this.drawingArea / 2, Math.max(leftMovement, rightMovement, topMovement, bottomMovement));
	}
	getIndexAngle(index) {
		const angleMultiplier = TAU / (this._pointLabels.length || 1);
		const startAngle = this.options.startAngle || 0;
		return _normalizeAngle(index * angleMultiplier + toRadians(startAngle));
	}
	getDistanceFromCenterForValue(value) {
		if (isNullOrUndef(value)) return NaN;
		const scalingFactor = this.drawingArea / (this.max - this.min);
		if (this.options.reverse) return (this.max - value) * scalingFactor;
		return (value - this.min) * scalingFactor;
	}
	getValueForDistanceFromCenter(distance) {
		if (isNullOrUndef(distance)) return NaN;
		const scaledDistance = distance / (this.drawingArea / (this.max - this.min));
		return this.options.reverse ? this.max - scaledDistance : this.min + scaledDistance;
	}
	getPointLabelContext(index) {
		const pointLabels = this._pointLabels || [];
		if (index >= 0 && index < pointLabels.length) {
			const pointLabel = pointLabels[index];
			return createPointLabelContext(this.getContext(), index, pointLabel);
		}
	}
	getPointPosition(index, distanceFromCenter, additionalAngle = 0) {
		const angle = this.getIndexAngle(index) - HALF_PI + additionalAngle;
		return {
			x: Math.cos(angle) * distanceFromCenter + this.xCenter,
			y: Math.sin(angle) * distanceFromCenter + this.yCenter,
			angle
		};
	}
	getPointPositionForValue(index, value) {
		return this.getPointPosition(index, this.getDistanceFromCenterForValue(value));
	}
	getBasePosition(index) {
		return this.getPointPositionForValue(index || 0, this.getBaseValue());
	}
	getPointLabelPosition(index) {
		const { left, top, right, bottom } = this._pointLabelItems[index];
		return {
			left,
			top,
			right,
			bottom
		};
	}
	drawBackground() {
		const { backgroundColor, grid: { circular } } = this.options;
		if (backgroundColor) {
			const ctx = this.ctx;
			ctx.save();
			ctx.beginPath();
			pathRadiusLine(this, this.getDistanceFromCenterForValue(this._endValue), circular, this._pointLabels.length);
			ctx.closePath();
			ctx.fillStyle = backgroundColor;
			ctx.fill();
			ctx.restore();
		}
	}
	drawGrid() {
		const ctx = this.ctx;
		const opts = this.options;
		const { angleLines, grid, border } = opts;
		const labelCount = this._pointLabels.length;
		let i, offset, position;
		if (opts.pointLabels.display) drawPointLabels(this, labelCount);
		if (grid.display) this.ticks.forEach((tick, index) => {
			if (index !== 0) {
				offset = this.getDistanceFromCenterForValue(tick.value);
				const context = this.getContext(index);
				const optsAtIndex = grid.setContext(context);
				const optsAtIndexBorder = border.setContext(context);
				drawRadiusLine(this, optsAtIndex, offset, labelCount, optsAtIndexBorder);
			}
		});
		if (angleLines.display) {
			ctx.save();
			for (i = labelCount - 1; i >= 0; i--) {
				const optsAtIndex = angleLines.setContext(this.getPointLabelContext(i));
				const { color, lineWidth } = optsAtIndex;
				if (!lineWidth || !color) continue;
				ctx.lineWidth = lineWidth;
				ctx.strokeStyle = color;
				ctx.setLineDash(optsAtIndex.borderDash);
				ctx.lineDashOffset = optsAtIndex.borderDashOffset;
				offset = this.getDistanceFromCenterForValue(opts.ticks.reverse ? this.min : this.max);
				position = this.getPointPosition(i, offset);
				ctx.beginPath();
				ctx.moveTo(this.xCenter, this.yCenter);
				ctx.lineTo(position.x, position.y);
				ctx.stroke();
			}
			ctx.restore();
		}
	}
	drawBorder() {}
	drawLabels() {
		const ctx = this.ctx;
		const opts = this.options;
		const tickOpts = opts.ticks;
		if (!tickOpts.display) return;
		const startAngle = this.getIndexAngle(0);
		let offset, width;
		ctx.save();
		ctx.translate(this.xCenter, this.yCenter);
		ctx.rotate(startAngle);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		this.ticks.forEach((tick, index) => {
			if (index === 0 && !opts.reverse) return;
			const optsAtIndex = tickOpts.setContext(this.getContext(index));
			const tickFont = toFont(optsAtIndex.font);
			offset = this.getDistanceFromCenterForValue(this.ticks[index].value);
			if (optsAtIndex.showLabelBackdrop) {
				ctx.font = tickFont.string;
				width = ctx.measureText(tick.label).width;
				ctx.fillStyle = optsAtIndex.backdropColor;
				const padding = toPadding(optsAtIndex.backdropPadding);
				ctx.fillRect(-width / 2 - padding.left, -offset - tickFont.size / 2 - padding.top, width + padding.width, tickFont.size + padding.height);
			}
			renderText(ctx, tick.label, 0, -offset, tickFont, {
				color: optsAtIndex.color,
				strokeColor: optsAtIndex.textStrokeColor,
				strokeWidth: optsAtIndex.textStrokeWidth
			});
		});
		ctx.restore();
	}
	drawTitle() {}
};
const INTERVALS = {
	millisecond: {
		common: true,
		size: 1,
		steps: 1e3
	},
	second: {
		common: true,
		size: 1e3,
		steps: 60
	},
	minute: {
		common: true,
		size: 6e4,
		steps: 60
	},
	hour: {
		common: true,
		size: 36e5,
		steps: 24
	},
	day: {
		common: true,
		size: 864e5,
		steps: 30
	},
	week: {
		common: false,
		size: 6048e5,
		steps: 4
	},
	month: {
		common: true,
		size: 2628e6,
		steps: 12
	},
	quarter: {
		common: false,
		size: 7884e6,
		steps: 4
	},
	year: {
		common: true,
		size: 3154e7
	}
};
const UNITS = Object.keys(INTERVALS);
function sorter(a, b) {
	return a - b;
}
function parse(scale, input) {
	if (isNullOrUndef(input)) return null;
	const adapter = scale._adapter;
	const { parser, round, isoWeekday } = scale._parseOpts;
	let value = input;
	if (typeof parser === "function") value = parser(value);
	if (!isNumberFinite(value)) value = typeof parser === "string" ? adapter.parse(value, parser) : adapter.parse(value);
	if (value === null) return null;
	if (round) value = round === "week" && (isNumber(isoWeekday) || isoWeekday === true) ? adapter.startOf(value, "isoWeek", isoWeekday) : adapter.startOf(value, round);
	return +value;
}
function determineUnitForAutoTicks(minUnit, min, max, capacity) {
	const ilen = UNITS.length;
	for (let i = UNITS.indexOf(minUnit); i < ilen - 1; ++i) {
		const interval = INTERVALS[UNITS[i]];
		const factor = interval.steps ? interval.steps : Number.MAX_SAFE_INTEGER;
		if (interval.common && Math.ceil((max - min) / (factor * interval.size)) <= capacity) return UNITS[i];
	}
	return UNITS[ilen - 1];
}
function determineUnitForFormatting(scale, numTicks, minUnit, min, max) {
	for (let i = UNITS.length - 1; i >= UNITS.indexOf(minUnit); i--) {
		const unit = UNITS[i];
		if (INTERVALS[unit].common && scale._adapter.diff(max, min, unit) >= numTicks - 1) return unit;
	}
	return UNITS[minUnit ? UNITS.indexOf(minUnit) : 0];
}
function determineMajorUnit(unit) {
	for (let i = UNITS.indexOf(unit) + 1, ilen = UNITS.length; i < ilen; ++i) if (INTERVALS[UNITS[i]].common) return UNITS[i];
}
function addTick(ticks, time, timestamps) {
	if (!timestamps) ticks[time] = true;
	else if (timestamps.length) {
		const { lo, hi } = _lookup(timestamps, time);
		const timestamp = timestamps[lo] >= time ? timestamps[lo] : timestamps[hi];
		ticks[timestamp] = true;
	}
}
function setMajorTicks(scale, ticks, map, majorUnit) {
	const adapter = scale._adapter;
	const first = +adapter.startOf(ticks[0].value, majorUnit);
	const last = ticks[ticks.length - 1].value;
	let major, index;
	for (major = first; major <= last; major = +adapter.add(major, 1, majorUnit)) {
		index = map[major];
		if (index >= 0) ticks[index].major = true;
	}
	return ticks;
}
function ticksFromTimestamps(scale, values, majorUnit) {
	const ticks = [];
	const map = {};
	const ilen = values.length;
	let i, value;
	for (i = 0; i < ilen; ++i) {
		value = values[i];
		map[value] = i;
		ticks.push({
			value,
			major: false
		});
	}
	return ilen === 0 || !majorUnit ? ticks : setMajorTicks(scale, ticks, map, majorUnit);
}
var TimeScale = class extends Scale {
	static id = "time";
	static defaults = {
		bounds: "data",
		adapters: {},
		time: {
			parser: false,
			unit: false,
			round: false,
			isoWeekday: false,
			minUnit: "millisecond",
			displayFormats: {}
		},
		ticks: {
			source: "auto",
			callback: false,
			major: { enabled: false }
		}
	};
	constructor(props) {
		super(props);
		this._cache = {
			data: [],
			labels: [],
			all: []
		};
		this._unit = "day";
		this._majorUnit = void 0;
		this._offsets = {};
		this._normalized = false;
		this._parseOpts = void 0;
	}
	init(scaleOpts, opts = {}) {
		const time = scaleOpts.time || (scaleOpts.time = {});
		const adapter = this._adapter = new adapters._date(scaleOpts.adapters.date);
		adapter.init(opts);
		mergeIf(time.displayFormats, adapter.formats());
		this._parseOpts = {
			parser: time.parser,
			round: time.round,
			isoWeekday: time.isoWeekday
		};
		super.init(scaleOpts);
		this._normalized = opts.normalized;
	}
	parse(raw, index) {
		if (raw === void 0) return null;
		return parse(this, raw);
	}
	beforeLayout() {
		super.beforeLayout();
		this._cache = {
			data: [],
			labels: [],
			all: []
		};
	}
	determineDataLimits() {
		const options = this.options;
		const adapter = this._adapter;
		const unit = options.time.unit || "day";
		let { min, max, minDefined, maxDefined } = this.getUserBounds();
		function _applyBounds(bounds) {
			if (!minDefined && !isNaN(bounds.min)) min = Math.min(min, bounds.min);
			if (!maxDefined && !isNaN(bounds.max)) max = Math.max(max, bounds.max);
		}
		if (!minDefined || !maxDefined) {
			_applyBounds(this._getLabelBounds());
			if (options.bounds !== "ticks" || options.ticks.source !== "labels") _applyBounds(this.getMinMax(false));
		}
		min = isNumberFinite(min) && !isNaN(min) ? min : +adapter.startOf(Date.now(), unit);
		max = isNumberFinite(max) && !isNaN(max) ? max : +adapter.endOf(Date.now(), unit) + 1;
		this.min = Math.min(min, max - 1);
		this.max = Math.max(min + 1, max);
	}
	_getLabelBounds() {
		const arr = this.getLabelTimestamps();
		let min = Number.POSITIVE_INFINITY;
		let max = Number.NEGATIVE_INFINITY;
		if (arr.length) {
			min = arr[0];
			max = arr[arr.length - 1];
		}
		return {
			min,
			max
		};
	}
	buildTicks() {
		const options = this.options;
		const timeOpts = options.time;
		const tickOpts = options.ticks;
		const timestamps = tickOpts.source === "labels" ? this.getLabelTimestamps() : this._generate();
		if (options.bounds === "ticks" && timestamps.length) {
			this.min = this._userMin || timestamps[0];
			this.max = this._userMax || timestamps[timestamps.length - 1];
		}
		const min = this.min;
		const max = this.max;
		const ticks = _filterBetween(timestamps, min, max);
		this._unit = timeOpts.unit || (tickOpts.autoSkip ? determineUnitForAutoTicks(timeOpts.minUnit, this.min, this.max, this._getLabelCapacity(min)) : determineUnitForFormatting(this, ticks.length, timeOpts.minUnit, this.min, this.max));
		this._majorUnit = !tickOpts.major.enabled || this._unit === "year" ? void 0 : determineMajorUnit(this._unit);
		this.initOffsets(timestamps);
		if (options.reverse) ticks.reverse();
		return ticksFromTimestamps(this, ticks, this._majorUnit);
	}
	afterAutoSkip() {
		if (this.options.offsetAfterAutoskip) this.initOffsets(this.ticks.map((tick) => +tick.value));
	}
	initOffsets(timestamps = []) {
		let start = 0;
		let end = 0;
		let first, last;
		if (this.options.offset && timestamps.length) {
			first = this.getDecimalForValue(timestamps[0]);
			if (timestamps.length === 1) start = 1 - first;
			else start = (this.getDecimalForValue(timestamps[1]) - first) / 2;
			last = this.getDecimalForValue(timestamps[timestamps.length - 1]);
			if (timestamps.length === 1) end = last;
			else end = (last - this.getDecimalForValue(timestamps[timestamps.length - 2])) / 2;
		}
		const limit = timestamps.length < 3 ? .5 : .25;
		start = _limitValue(start, 0, limit);
		end = _limitValue(end, 0, limit);
		this._offsets = {
			start,
			end,
			factor: 1 / (start + 1 + end)
		};
	}
	_generate() {
		const adapter = this._adapter;
		const min = this.min;
		const max = this.max;
		const options = this.options;
		const timeOpts = options.time;
		const minor = timeOpts.unit || determineUnitForAutoTicks(timeOpts.minUnit, min, max, this._getLabelCapacity(min));
		const stepSize = valueOrDefault(options.ticks.stepSize, 1);
		const weekday = minor === "week" ? timeOpts.isoWeekday : false;
		const hasWeekday = isNumber(weekday) || weekday === true;
		const ticks = {};
		let first = min;
		let time, count;
		if (hasWeekday) first = +adapter.startOf(first, "isoWeek", weekday);
		first = +adapter.startOf(first, hasWeekday ? "day" : minor);
		if (adapter.diff(max, min, minor) > 1e5 * stepSize) throw new Error(min + " and " + max + " are too far apart with stepSize of " + stepSize + " " + minor);
		const timestamps = options.ticks.source === "data" && this.getDataTimestamps();
		for (time = first, count = 0; time < max; time = +adapter.add(time, stepSize, minor), count++) addTick(ticks, time, timestamps);
		if (time === max || options.bounds === "ticks" || count === 1) addTick(ticks, time, timestamps);
		return Object.keys(ticks).sort(sorter).map((x) => +x);
	}
	getLabelForValue(value) {
		const adapter = this._adapter;
		const timeOpts = this.options.time;
		if (timeOpts.tooltipFormat) return adapter.format(value, timeOpts.tooltipFormat);
		return adapter.format(value, timeOpts.displayFormats.datetime);
	}
	format(value, format) {
		const formats = this.options.time.displayFormats;
		const unit = this._unit;
		const fmt = format || formats[unit];
		return this._adapter.format(value, fmt);
	}
	_tickFormatFunction(time, index, ticks, format) {
		const options = this.options;
		const formatter = options.ticks.callback;
		if (formatter) return callback(formatter, [
			time,
			index,
			ticks
		], this);
		const formats = options.time.displayFormats;
		const unit = this._unit;
		const majorUnit = this._majorUnit;
		const minorFormat = unit && formats[unit];
		const majorFormat = majorUnit && formats[majorUnit];
		const tick = ticks[index];
		const major = majorUnit && majorFormat && tick && tick.major;
		return this._adapter.format(time, format || (major ? majorFormat : minorFormat));
	}
	generateTickLabels(ticks) {
		let i, ilen, tick;
		for (i = 0, ilen = ticks.length; i < ilen; ++i) {
			tick = ticks[i];
			tick.label = this._tickFormatFunction(tick.value, i, ticks);
		}
	}
	getDecimalForValue(value) {
		return value === null ? NaN : (value - this.min) / (this.max - this.min);
	}
	getPixelForValue(value) {
		const offsets = this._offsets;
		const pos = this.getDecimalForValue(value);
		return this.getPixelForDecimal((offsets.start + pos) * offsets.factor);
	}
	getValueForPixel(pixel) {
		const offsets = this._offsets;
		const pos = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
		return this.min + pos * (this.max - this.min);
	}
	_getLabelSize(label) {
		const ticksOpts = this.options.ticks;
		const tickLabelWidth = this.ctx.measureText(label).width;
		const angle = toRadians(this.isHorizontal() ? ticksOpts.maxRotation : ticksOpts.minRotation);
		const cosRotation = Math.cos(angle);
		const sinRotation = Math.sin(angle);
		const tickFontSize = this._resolveTickFontOptions(0).size;
		return {
			w: tickLabelWidth * cosRotation + tickFontSize * sinRotation,
			h: tickLabelWidth * sinRotation + tickFontSize * cosRotation
		};
	}
	_getLabelCapacity(exampleTime) {
		const timeOpts = this.options.time;
		const displayFormats = timeOpts.displayFormats;
		const format = displayFormats[timeOpts.unit] || displayFormats.millisecond;
		const exampleLabel = this._tickFormatFunction(exampleTime, 0, ticksFromTimestamps(this, [exampleTime], this._majorUnit), format);
		const size = this._getLabelSize(exampleLabel);
		const capacity = Math.floor(this.isHorizontal() ? this.width / size.w : this.height / size.h) - 1;
		return capacity > 0 ? capacity : 1;
	}
	getDataTimestamps() {
		let timestamps = this._cache.data || [];
		let i, ilen;
		if (timestamps.length) return timestamps;
		const metas = this.getMatchingVisibleMetas();
		if (this._normalized && metas.length) return this._cache.data = metas[0].controller.getAllParsedValues(this);
		for (i = 0, ilen = metas.length; i < ilen; ++i) timestamps = timestamps.concat(metas[i].controller.getAllParsedValues(this));
		return this._cache.data = this.normalize(timestamps);
	}
	getLabelTimestamps() {
		const timestamps = this._cache.labels || [];
		let i, ilen;
		if (timestamps.length) return timestamps;
		const labels = this.getLabels();
		for (i = 0, ilen = labels.length; i < ilen; ++i) timestamps.push(parse(this, labels[i]));
		return this._cache.labels = this._normalized ? timestamps : this.normalize(timestamps);
	}
	normalize(values) {
		return _arrayUnique(values.sort(sorter));
	}
};
function interpolate(table, val, reverse) {
	let lo = 0;
	let hi = table.length - 1;
	let prevSource, nextSource, prevTarget, nextTarget;
	if (reverse) {
		if (val >= table[lo].pos && val <= table[hi].pos) ({lo, hi} = _lookupByKey(table, "pos", val));
		({pos: prevSource, time: prevTarget} = table[lo]);
		({pos: nextSource, time: nextTarget} = table[hi]);
	} else {
		if (val >= table[lo].time && val <= table[hi].time) ({lo, hi} = _lookupByKey(table, "time", val));
		({time: prevSource, pos: prevTarget} = table[lo]);
		({time: nextSource, pos: nextTarget} = table[hi]);
	}
	const span = nextSource - prevSource;
	return span ? prevTarget + (nextTarget - prevTarget) * (val - prevSource) / span : prevTarget;
}
var TimeSeriesScale = class extends TimeScale {
	static id = "timeseries";
	static defaults = TimeScale.defaults;
	constructor(props) {
		super(props);
		this._table = [];
		this._minPos = void 0;
		this._tableRange = void 0;
	}
	initOffsets() {
		const timestamps = this._getTimestampsForTable();
		const table = this._table = this.buildLookupTable(timestamps);
		this._minPos = interpolate(table, this.min);
		this._tableRange = interpolate(table, this.max) - this._minPos;
		super.initOffsets(timestamps);
	}
	buildLookupTable(timestamps) {
		const { min, max } = this;
		const items = [];
		const table = [];
		let i, ilen, prev, curr, next;
		for (i = 0, ilen = timestamps.length; i < ilen; ++i) {
			curr = timestamps[i];
			if (curr >= min && curr <= max) items.push(curr);
		}
		if (items.length < 2) return [{
			time: min,
			pos: 0
		}, {
			time: max,
			pos: 1
		}];
		for (i = 0, ilen = items.length; i < ilen; ++i) {
			next = items[i + 1];
			prev = items[i - 1];
			curr = items[i];
			if (Math.round((next + prev) / 2) !== curr) table.push({
				time: curr,
				pos: i / (ilen - 1)
			});
		}
		return table;
	}
	_generate() {
		const min = this.min;
		const max = this.max;
		let timestamps = super.getDataTimestamps();
		if (!timestamps.includes(min) || !timestamps.length) timestamps.splice(0, 0, min);
		if (!timestamps.includes(max) || timestamps.length === 1) timestamps.push(max);
		return timestamps.sort((a, b) => a - b);
	}
	_getTimestampsForTable() {
		let timestamps = this._cache.all || [];
		if (timestamps.length) return timestamps;
		const data = this.getDataTimestamps();
		const label = this.getLabelTimestamps();
		if (data.length && label.length) timestamps = this.normalize(data.concat(label));
		else timestamps = data.length ? data : label;
		timestamps = this._cache.all = timestamps;
		return timestamps;
	}
	getDecimalForValue(value) {
		return (interpolate(this._table, value) - this._minPos) / this._tableRange;
	}
	getValueForPixel(pixel) {
		const offsets = this._offsets;
		const decimal = this.getDecimalForPixel(pixel) / offsets.factor - offsets.end;
		return interpolate(this._table, decimal * this._tableRange + this._minPos, true);
	}
};
const registerables = [
	controllers,
	elements,
	plugins,
	Object.freeze({
		__proto__: null,
		CategoryScale,
		LinearScale,
		LogarithmicScale,
		RadialLinearScale,
		TimeScale,
		TimeSeriesScale
	})
];
//#endregion
//#region src/shared/renderers/StatisticsRenderer.ts
var StatisticsRenderer = class StatisticsRenderer {
	static registeredChart = false;
	VALUES_TABLE_CONTAINER;
	VALUES_TABLE_BODY;
	HISTOGRAM_CONTAINER;
	changeCounter = -1;
	firstRender = true;
	lastIsLight = null;
	histogram;
	static registerChart() {
		if (!this.registeredChart) {
			this.registeredChart = true;
			Chart.register(...registerables);
		}
	}
	constructor(root) {
		this.VALUES_TABLE_CONTAINER = root.getElementsByClassName("stats-values-container")[0];
		this.VALUES_TABLE_BODY = this.VALUES_TABLE_CONTAINER.firstElementChild?.firstElementChild;
		this.HISTOGRAM_CONTAINER = root.getElementsByClassName("stats-histogram-container")[0];
		StatisticsRenderer.registerChart();
		this.histogram = new Chart(this.HISTOGRAM_CONTAINER.firstElementChild, {
			type: "bar",
			data: {
				labels: [],
				datasets: []
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				animation: { duration: 0 },
				plugins: { legend: { onClick: () => {} } },
				scales: {
					x: {
						type: "linear",
						stacked: true,
						offset: false,
						grid: { offset: false },
						ticks: { stepSize: 1 }
					},
					y: {
						stacked: true,
						grace: .1
					}
				}
			}
		});
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	getAspectRatio() {
		return null;
	}
	render(command) {
		this.HISTOGRAM_CONTAINER.style.left = (this.VALUES_TABLE_CONTAINER.offsetWidth + 10).toString() + "px";
		const isLight = !window.matchMedia("(prefers-color-scheme: dark)").matches;
		if (isLight !== this.lastIsLight) {
			this.lastIsLight = isLight;
			this.histogram.options.plugins.legend.labels.color = isLight ? "#222" : "#eee";
			let xAxisOptions = this.histogram.options.scales.x;
			let yAxisOptions = this.histogram.options.scales.y;
			xAxisOptions.ticks.color = isLight ? "#222" : "#eee";
			yAxisOptions.ticks.color = isLight ? "#222" : "#eee";
			xAxisOptions.border.color = isLight ? "#222" : "#eee";
			yAxisOptions.border.color = isLight ? "#222" : "#eee";
			xAxisOptions.grid.color = isLight ? "#eee" : "#333";
			yAxisOptions.grid.color = isLight ? "#eee" : "#333";
			this.histogram.update();
		}
		if (command.changeCounter !== this.changeCounter || this.firstRender) {
			this.firstRender = false;
			this.changeCounter = command.changeCounter;
			while (this.VALUES_TABLE_BODY.firstChild) this.VALUES_TABLE_BODY.removeChild(this.VALUES_TABLE_BODY.firstChild);
			let addSection = (title) => {
				let row = document.createElement("tr");
				this.VALUES_TABLE_BODY.appendChild(row);
				row.classList.add("section");
				let cell = document.createElement("td");
				row.appendChild(cell);
				cell.colSpan = Math.max(1 + command.fields.length, 2);
				cell.innerText = title;
			};
			let addValues = (title, digits, getValue) => {
				let row = document.createElement("tr");
				this.VALUES_TABLE_BODY.appendChild(row);
				row.classList.add("values");
				let titleCell = document.createElement("td");
				row.appendChild(titleCell);
				titleCell.innerText = title;
				command.fields.forEach((field) => {
					let color = ensureThemeContrast(field.color);
					let valueCell = document.createElement("td");
					row.appendChild(valueCell);
					let value = getValue(field.stats);
					if (isNaN(value)) valueCell.innerText = "-";
					else valueCell.innerText = value.toFixed(digits);
					valueCell.style.color = color;
				});
				if (command.fields.length === 0) {
					let valueCell = document.createElement("td");
					row.appendChild(valueCell);
					valueCell.innerText = "-";
				}
			};
			addSection("Summary");
			addValues("Count", 0, (x) => x.count);
			addValues("Min", 3, (x) => x.min);
			addValues("Max", 3, (x) => x.max);
			addSection("Center");
			addValues("Mean", 3, (x) => x.mean);
			addValues("Median", 3, (x) => x.median);
			addValues("Mode", 3, (x) => x.mode);
			addValues("Geometric Mean", 3, (x) => x.geometricMean);
			addValues("Harmonic Mean", 3, (x) => x.harmonicMean);
			addValues("Quadratic Mean", 3, (x) => x.quadraticMean);
			addSection("Spread");
			addValues("Standard Deviation", 3, (x) => x.standardDeviation);
			addValues("Median Absolute Deviation", 3, (x) => x.medianAbsoluteDeviation);
			addValues("Interquartile Range", 3, (x) => x.interquartileRange);
			addValues("Skewness", 3, (x) => x.skewness);
			addSection("Percentiles");
			addValues("1st Percentile", 3, (x) => x.percentile01);
			addValues("5th Percentile", 3, (x) => x.percentile05);
			addValues("10th Percentile", 3, (x) => x.percentile10);
			addValues("25th Percentile", 3, (x) => x.percentile25);
			addValues("50th Percentile", 3, (x) => x.percentile50);
			addValues("75th Percentile", 3, (x) => x.percentile75);
			addValues("90th Percentile", 3, (x) => x.percentile90);
			addValues("95th Percentile", 3, (x) => x.percentile95);
			addValues("99th Percentile", 3, (x) => x.percentile99);
			this.histogram.data.labels = command.bins.map((value) => value + command.stepSize / 2);
			this.histogram.data.datasets = command.fields.map((field) => {
				return {
					label: field.title.length > 20 ? "..." + field.title.slice(-20) : field.title,
					data: field.histogramCounts,
					backgroundColor: ensureThemeContrast(field.color),
					barPercentage: 1,
					categoryPercentage: 1
				};
			});
			this.histogram.options.scales.x.ticks.stepSize = command.stepSize;
			this.histogram.options.plugins.tooltip.callbacks.title = (items) => {
				if (items.length < 1) return "";
				const x = items[0].parsed.x;
				const min = x - command.stepSize / 2;
				const max = x + command.stepSize / 2;
				return cleanFloat(min).toString() + " to " + cleanFloat(max).toString();
			};
			this.histogram.update();
		}
	}
};
//#endregion
//#region src/shared/renderers/SwerveRenderer.ts
var SwerveRenderer = class {
	CONTAINER;
	CANVAS;
	BLACK_COLOR = "#222222";
	WHITE_COLOR = "#eeeeee";
	lastRenderState = "";
	constructor(root) {
		this.CONTAINER = root.firstElementChild;
		this.CANVAS = this.CONTAINER.firstElementChild;
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
	getAspectRatio() {
		return 1;
	}
	render(command) {
		let renderState = [
			this.CONTAINER.clientWidth,
			this.CONTAINER.clientHeight,
			window.matchMedia("(prefers-color-scheme: dark)").matches,
			window.devicePixelRatio,
			command
		];
		let renderStateString = JSON.stringify(renderState);
		if (renderStateString === this.lastRenderState) return;
		this.lastRenderState = renderStateString;
		let context = this.CANVAS.getContext("2d");
		let size = Math.min(this.CONTAINER.clientWidth, this.CONTAINER.clientHeight);
		this.CANVAS.style.width = size.toString() + "px";
		this.CANVAS.style.height = size.toString() + "px";
		this.CANVAS.width = size * window.devicePixelRatio;
		this.CANVAS.height = size * window.devicePixelRatio;
		context.scale(window.devicePixelRatio, window.devicePixelRatio);
		context.clearRect(0, 0, size, size);
		context.lineCap = "round";
		context.lineJoin = "round";
		let centerPx = [size / 2, size / 2];
		let strokeColor = !window.matchMedia("(prefers-color-scheme: dark)").matches ? this.BLACK_COLOR : this.WHITE_COLOR;
		let frameWidthPx = size * .3 * Math.min(command.frameAspectRatio, 1);
		let frameHeightPx = size * .3 / Math.max(command.frameAspectRatio, 1);
		let moduleRadiusPx = size * .05;
		let fullVectorPx = size * .25;
		context.strokeStyle = strokeColor;
		context.lineWidth = 4;
		context.beginPath();
		context.moveTo(...transformPx(centerPx, command.rotation, [frameHeightPx / 2, frameWidthPx / 2 - moduleRadiusPx]));
		context.lineTo(...transformPx(centerPx, command.rotation, [frameHeightPx / 2, -frameWidthPx / 2 + moduleRadiusPx]));
		context.stroke();
		context.beginPath();
		context.moveTo(...transformPx(centerPx, command.rotation, [frameHeightPx / 2 - moduleRadiusPx, -frameWidthPx / 2]));
		context.lineTo(...transformPx(centerPx, command.rotation, [-frameHeightPx / 2 + moduleRadiusPx, -frameWidthPx / 2]));
		context.stroke();
		context.beginPath();
		context.moveTo(...transformPx(centerPx, command.rotation, [frameHeightPx / 2 - moduleRadiusPx, frameWidthPx / 2]));
		context.lineTo(...transformPx(centerPx, command.rotation, [-frameHeightPx / 2 + moduleRadiusPx, frameWidthPx / 2]));
		context.stroke();
		context.beginPath();
		context.moveTo(...transformPx(centerPx, command.rotation, [-frameHeightPx / 2, frameWidthPx / 2 - moduleRadiusPx]));
		context.lineTo(...transformPx(centerPx, command.rotation, [-frameHeightPx / 2, -frameWidthPx / 2 + moduleRadiusPx]));
		context.stroke();
		context.strokeStyle = strokeColor;
		context.lineWidth = 4;
		const hasSpeeds = command.robotVelocities.length > 0;
		let arrowBack = transformPx(centerPx, command.rotation, hasSpeeds ? [frameHeightPx * .5, 0] : [frameHeightPx * -.3, 0]);
		let arrowFront = transformPx(centerPx, command.rotation, hasSpeeds ? [frameHeightPx * .8, 0] : [frameHeightPx * .3, 0]);
		let arrowLeft = transformPx(centerPx, command.rotation, hasSpeeds ? [frameHeightPx * .65, frameWidthPx * .15] : [frameHeightPx * .15, frameWidthPx * .15]);
		let arrowRight = transformPx(centerPx, command.rotation, hasSpeeds ? [frameHeightPx * .65, frameWidthPx * -.15] : [frameHeightPx * .15, frameWidthPx * -.15]);
		context.beginPath();
		context.moveTo(...arrowBack);
		context.lineTo(...arrowFront);
		context.moveTo(...arrowLeft);
		context.lineTo(...arrowFront);
		context.lineTo(...arrowRight);
		context.stroke();
		[
			[1, 1],
			[1, -1],
			[-1, 1],
			[-1, -1]
		].forEach((corner, index) => {
			let moduleCenterPx = transformPx(centerPx, command.rotation, [frameHeightPx / 2 * corner[0], frameWidthPx / 2 * corner[1]]);
			let drawModuleData = (state, color) => {
				let fullRotation = command.rotation + state.angle;
				context.fillStyle = color;
				context.strokeStyle = color;
				context.lineWidth = 4;
				context.beginPath();
				if (command.moduleVelocities.length >= 2) context.moveTo(...moduleCenterPx);
				else context.moveTo(...transformPx(moduleCenterPx, fullRotation, [moduleRadiusPx, 0]));
				context.arc(...moduleCenterPx, moduleRadiusPx, -wrapRadians(fullRotation - 5 * Math.PI / 6), -wrapRadians(fullRotation + 5 * Math.PI / 6));
				context.closePath();
				context.fill();
				if (Math.abs(state.velocity) <= .001) return;
				let vectorSpeed = state.velocity;
				let vectorRotation = fullRotation;
				if (state.velocity < 0) {
					vectorSpeed *= -1;
					vectorRotation += Math.PI;
				}
				if (vectorSpeed < .05) return;
				let vectorLength = fullVectorPx * vectorSpeed;
				let arrowBack = transformPx(moduleCenterPx, vectorRotation, [moduleRadiusPx, 0]);
				let arrowFront = transformPx(moduleCenterPx, vectorRotation, [moduleRadiusPx + vectorLength, 0]);
				let arrowLeft = transformPx(moduleCenterPx, vectorRotation, [moduleRadiusPx + vectorLength - moduleRadiusPx * .4, moduleRadiusPx * .4]);
				let arrowRight = transformPx(moduleCenterPx, vectorRotation, [moduleRadiusPx + vectorLength - moduleRadiusPx * .4, moduleRadiusPx * -.4]);
				context.beginPath();
				context.moveTo(...arrowBack);
				context.lineTo(...arrowFront);
				context.moveTo(...arrowLeft);
				context.lineTo(...arrowFront);
				context.lineTo(...arrowRight);
				context.stroke();
			};
			command.moduleVelocities.forEach((set) => {
				if (index < set.values.length) drawModuleData(set.values[index], set.color);
			});
			context.strokeStyle = strokeColor;
			context.lineWidth = 4;
			context.beginPath();
			context.arc(...moduleCenterPx, moduleRadiusPx, 0, Math.PI * 2);
			context.stroke();
		});
		command.robotVelocities.forEach((speed) => {
			context.strokeStyle = speed.color;
			context.lineWidth = 4;
			let angle = Math.atan2(speed.value.vy, speed.value.vx);
			let length = Math.hypot(speed.value.vx, speed.value.vy);
			if (length >= .05) {
				length *= fullVectorPx;
				let arrowBack = transformPx(centerPx, command.rotation + angle, [0, 0]);
				let arrowFront = transformPx(centerPx, command.rotation + angle, [length, 0]);
				let arrowLeft = transformPx(centerPx, command.rotation + angle, [length - moduleRadiusPx * .4, moduleRadiusPx * .4]);
				let arrowRight = transformPx(centerPx, command.rotation + angle, [length - moduleRadiusPx * .4, moduleRadiusPx * -.4]);
				context.beginPath();
				context.moveTo(...arrowBack);
				context.lineTo(...arrowFront);
				context.moveTo(...arrowLeft);
				context.lineTo(...arrowFront);
				context.lineTo(...arrowRight);
				context.stroke();
			}
			if (Math.abs(speed.value.omega) > .1) {
				context.beginPath();
				context.arc(centerPx[0], centerPx[1], frameWidthPx * .25, -command.rotation, -(command.rotation + speed.value.omega), speed.value.omega > 0);
				let arrowFront = transformPx(centerPx, command.rotation + speed.value.omega, [frameWidthPx * .25, 0]);
				let arrowLeft = transformPx(centerPx, command.rotation + speed.value.omega - .3 * Math.sign(speed.value.omega), [frameWidthPx * .25 - moduleRadiusPx * .4, 0]);
				let arrowRight = transformPx(centerPx, command.rotation + speed.value.omega - .3 * Math.sign(speed.value.omega), [frameWidthPx * .25 + moduleRadiusPx * .4, 0]);
				context.lineTo(...arrowFront);
				context.moveTo(...arrowLeft);
				context.lineTo(...arrowFront);
				context.lineTo(...arrowRight);
				context.stroke();
			}
		});
	}
};
//#endregion
//#region src/shared/renderers/TableRenderer.ts
var TableRenderer = class {
	UUID = createUUID();
	ROOT;
	HEADER_TEMPLATE;
	TABLE_CONTAINER;
	TABLE_BODY;
	INPUT_FIELD;
	HAND_ICON;
	ROW_HEIGHT_PX = 25;
	DATA_ROW_BUFFER = 15;
	hasController;
	fillerUpper;
	dataRows = [];
	dataRowTimestamps = [];
	fillerLower;
	timestamps = [];
	lastFields = [];
	lastFieldsAvailable = [];
	lastScrollPosition = null;
	hoverCursorY = null;
	didClearHoveredTime = false;
	timestampRange = null;
	selectionMode = SelectionMode.Idle;
	selectedTime = null;
	hoveredTime = null;
	displayOffset = 0;
	constructor(root, hasController) {
		this.ROOT = root;
		this.hasController = hasController;
		this.HEADER_TEMPLATE = root.getElementsByClassName("data-table-header-template")[0];
		this.TABLE_CONTAINER = root.getElementsByClassName("data-table-container")[0];
		this.TABLE_BODY = root.getElementsByClassName("data-table")[0].firstElementChild;
		this.INPUT_FIELD = root.getElementsByClassName("data-table-jump-input")[0];
		this.HAND_ICON = root.getElementsByClassName("large-table-hand-icon")[0];
		this.fillerUpper = document.createElement("div");
		this.TABLE_BODY.appendChild(this.fillerUpper);
		this.fillerUpper.style.height = "500px";
		this.fillerUpper.style.width = "0px";
		this.fillerLower = document.createElement("div");
		this.TABLE_BODY.appendChild(this.fillerLower);
		this.fillerLower.style.height = "1000px";
		this.fillerLower.style.width = "0px";
		let jump = () => {
			let targetTime = Number(this.INPUT_FIELD.value);
			if (this.INPUT_FIELD.value === "") if (this.selectionMode !== SelectionMode.Idle) targetTime = this.selectedTime;
			else {
				targetTime = 0;
				window.selection.setSelectedTime(0);
			}
			else {
				targetTime = targetTime - this.displayOffset;
				window.selection.setSelectedTime(targetTime);
			}
			this.selectedTime = targetTime;
			this.scrollToSelected();
		};
		this.INPUT_FIELD.addEventListener("keydown", (event) => {
			if (event.code === "Enter") jump();
		});
		root.getElementsByClassName("data-table-jump-button")[0].addEventListener("click", jump);
		this.TABLE_BODY.addEventListener("mousemove", (event) => {
			this.hoverCursorY = event.clientY;
		});
		this.TABLE_BODY.addEventListener("mouseleave", () => {
			this.hoverCursorY = null;
		});
		this.updateFields([]);
	}
	scrollToSelected() {
		if (this.selectedTime !== null) {
			let targetRow = upperBound(this.timestamps, this.selectedTime) - 1;
			if (targetRow === -1) targetRow = 0;
			const visibleHeight = this.TABLE_CONTAINER.clientHeight - this.TABLE_BODY.firstElementChild.clientHeight;
			let firstVisibleRow = Math.ceil(this.TABLE_CONTAINER.scrollTop / this.ROW_HEIGHT_PX);
			let lastVisibleRow = Math.ceil((this.TABLE_CONTAINER.scrollTop + visibleHeight - this.ROW_HEIGHT_PX) / this.ROW_HEIGHT_PX);
			if (targetRow < firstVisibleRow) this.TABLE_CONTAINER.scrollTop = targetRow * this.ROW_HEIGHT_PX;
			else if (targetRow > lastVisibleRow) this.TABLE_CONTAINER.scrollTop = targetRow * this.ROW_HEIGHT_PX - visibleHeight + this.ROW_HEIGHT_PX;
		}
	}
	updateFields(fields) {
		let showHand = this.hasController && (fields.length === 0 || fields.every((field) => !field.isAvailable));
		this.HAND_ICON.style.transition = showHand ? "opacity 1s ease-in 1s" : "";
		this.HAND_ICON.style.opacity = showHand ? "0.15" : "0";
		let header = this.TABLE_BODY.firstElementChild;
		while (header.childElementCount > 1) header.removeChild(header.lastChild);
		fields.forEach((field, index) => {
			let cell = document.createElement("th");
			Array.from(this.HEADER_TEMPLATE.children).forEach((element) => {
				cell.appendChild(element.cloneNode(true));
			});
			header.appendChild(cell);
			let keyContainer = cell.firstElementChild;
			let textElement = keyContainer.firstElementChild;
			if (!field.isAvailable) textElement.style.textDecoration = "line-through";
			cell.title = field.key;
			textElement.innerText = field.key;
			let closeButton = cell.lastElementChild;
			closeButton.title = "";
			closeButton.hidden = !this.hasController;
			if (this.hasController) {
				keyContainer.classList.add("has-close-button");
				closeButton.addEventListener("click", () => {
					this.ROOT.dispatchEvent(new CustomEvent("close-field", { detail: index }));
				});
			}
		});
	}
	updateHighlights() {
		if (this.timestamps.length === 0) return;
		let highlight = (time, className) => {
			this.dataRows.forEach((row) => row.classList.remove(className));
			if (time) {
				let dataRowIndex = upperBound(this.dataRowTimestamps, time) - 1;
				if (dataRowIndex !== -1 && dataRowIndex < this.dataRows.length) this.dataRows[dataRowIndex].classList.add(className);
			}
		};
		switch (this.selectionMode) {
			case SelectionMode.Idle:
				highlight(null, "selected");
				highlight(this.hoveredTime, "hovered");
				break;
			case SelectionMode.Static:
			case SelectionMode.Playback:
				highlight(this.selectedTime, "selected");
				highlight(this.hoveredTime, "hovered");
				break;
			case SelectionMode.Locked:
				Array.from(this.TABLE_BODY.children).forEach((row) => row.classList.remove("selected"));
				for (let i = this.dataRows.length - 1; i >= 0; i--) if (!this.dataRows[i].hidden) {
					this.dataRows[i].classList.add("selected");
					break;
				}
				highlight(this.hoveredTime, "hovered");
				break;
		}
	}
	getAspectRatio() {
		return null;
	}
	getTimestampRange() {
		return this.timestampRange;
	}
	render(command) {
		let initialScrollPosition = this.TABLE_CONTAINER.scrollTop;
		this.displayOffset = command.displayOffset;
		this.selectionMode = command.selectionMode;
		this.selectedTime = command.selectedTime;
		this.hoveredTime = command.hoveredTime;
		{
			let fields = command.fields.map((field) => field.key);
			let fieldsAvailable = command.fields.map((field) => field.isAvailable);
			if (!arraysEqual(fields, this.lastFields) || !arraysEqual(fieldsAvailable, this.lastFieldsAvailable)) {
				this.updateFields(command.fields);
				this.lastFields = fields;
				this.lastFieldsAvailable = fieldsAvailable;
			}
		}
		const dataRowCount = Math.ceil(this.TABLE_CONTAINER.clientHeight / this.ROW_HEIGHT_PX) + this.DATA_ROW_BUFFER * 2;
		while (this.dataRows.length > dataRowCount) this.TABLE_BODY.removeChild(this.dataRows.pop());
		while (this.dataRows.length < dataRowCount) {
			let row = document.createElement("tr");
			this.TABLE_BODY.insertBefore(row, this.fillerLower);
			let timestampCell = document.createElement("td");
			row.appendChild(timestampCell);
			this.dataRows.push(row);
			row.addEventListener("click", () => {
				let rowIndex = this.dataRows.indexOf(row);
				if (rowIndex < this.dataRowTimestamps.length) window.selection.setSelectedTime(this.dataRowTimestamps[rowIndex]);
			});
			row.addEventListener("contextmenu", () => {
				window.selection.goIdle();
			});
		}
		if (this.dataRows.length > 0) {
			let rowHeight = this.dataRows[0].getBoundingClientRect().height;
			if (rowHeight > 0 && rowHeight !== this.ROW_HEIGHT_PX) this.ROW_HEIGHT_PX = rowHeight;
		}
		let matchIndex = command.timestamps.length > 1 ? lowerBound(this.timestamps, command.timestamps[1]) : -1;
		let removedRows = matchIndex !== -1 && this.timestamps[matchIndex] === command.timestamps[1] ? matchIndex - 1 : -2;
		if (removedRows > 0) this.TABLE_CONTAINER.scrollTop = initialScrollPosition - removedRows * this.ROW_HEIGHT_PX;
		this.timestamps = command.timestamps;
		let dataRowStart;
		let dataRowEnd;
		if (this.timestamps.length < dataRowCount) {
			this.dataRows.forEach((row, index) => {
				row.hidden = index >= this.timestamps.length;
			});
			this.fillerUpper.style.height = "0px";
			this.fillerLower.style.height = "0px";
			dataRowStart = 0;
			dataRowEnd = this.timestamps.length;
		} else {
			let scrollRow = Math.floor(this.TABLE_CONTAINER.scrollTop / this.ROW_HEIGHT_PX);
			let fillerRowsUpper = 0;
			if (scrollRow > this.DATA_ROW_BUFFER) fillerRowsUpper = scrollRow - this.DATA_ROW_BUFFER;
			if (fillerRowsUpper + dataRowCount > this.timestamps.length) fillerRowsUpper = this.timestamps.length - dataRowCount;
			let fillerRowsLower = this.timestamps.length - dataRowCount - fillerRowsUpper;
			let scrollTop = this.TABLE_CONTAINER.scrollTop;
			this.fillerUpper.style.height = (fillerRowsUpper * this.ROW_HEIGHT_PX).toString() + "px";
			this.fillerLower.style.height = (fillerRowsLower * this.ROW_HEIGHT_PX).toString() + "px";
			this.dataRows.forEach((row) => {
				row.hidden = false;
			});
			this.TABLE_CONTAINER.scrollTop = scrollTop;
			dataRowStart = fillerRowsUpper;
			dataRowEnd = fillerRowsUpper + dataRowCount;
		}
		let cellText = [];
		this.dataRowTimestamps = [];
		let displayOffset = command.displayOffset;
		let isStartAt0 = window.preferences?.timestamps !== "original";
		for (let i = dataRowStart; i < dataRowEnd; i++) {
			this.dataRowTimestamps.push(this.timestamps[i]);
			let text = formatTimeWithMS(this.timestamps[i] + displayOffset);
			if (isStartAt0) text = "+" + text;
			cellText.push([text]);
		}
		this.timestampRange = this.dataRowTimestamps.length > 0 ? [this.dataRowTimestamps[0], this.dataRowTimestamps[this.dataRowTimestamps.length - 1]] : null;
		command.fields.forEach((field) => {
			if (!field.isAvailable) for (let i = dataRowStart; i < dataRowEnd; i++) cellText[i - dataRowStart].push("null");
			else {
				let nextIndex = 0;
				for (let i = dataRowStart; i < dataRowEnd; i++) {
					nextIndex = upperBound(field.data.timestamps, this.timestamps[i], nextIndex);
					if (nextIndex === 0 || field.type === null) cellText[i - dataRowStart].push("null");
					else {
						let value = field.data.values[nextIndex - 1];
						let text = getLogValueText(value, field.type);
						if (field.type === LoggableType_default.Boolean) text = (value ? "🟩" : "🟥") + " " + text;
						cellText[i - dataRowStart].push(text);
					}
				}
			}
		});
		this.dataRows.forEach((row, rowIndex) => {
			if (rowIndex >= cellText.length) return;
			let cellCount = cellText[rowIndex].length;
			while (row.children.length > cellCount) row.removeChild(row.lastChild);
			while (row.children.length < cellCount) row.appendChild(document.createElement("td"));
			cellText[rowIndex].forEach((text, cellIndex) => {
				let cell = row.children[cellIndex];
				if (cell.textContent !== text) cell.textContent = text;
			});
		});
		switch (this.selectionMode) {
			case SelectionMode.Playback:
				this.scrollToSelected();
				break;
			case SelectionMode.Locked:
				if (this.lastScrollPosition !== null && initialScrollPosition < this.lastScrollPosition) window.selection.unlock();
				else this.scrollToSelected();
				break;
		}
		this.lastScrollPosition = this.TABLE_CONTAINER.scrollTop;
		let header = this.TABLE_BODY.firstElementChild;
		if (this.hoverCursorY !== null && this.hoverCursorY > header.getBoundingClientRect().bottom) this.dataRows.forEach((row, index) => {
			let rect = row.getBoundingClientRect();
			if (this.hoverCursorY >= rect.top && this.hoverCursorY < rect.bottom) {
				window.selection.setHoveredTime(this.dataRowTimestamps[index]);
				this.didClearHoveredTime = false;
			}
		});
		else if (!this.didClearHoveredTime) {
			window.selection.setHoveredTime(null);
			this.didClearHoveredTime = true;
		}
		this.updateHighlights();
		let placeholderText = formatTimeWithMS((this.selectedTime === null ? 0 : this.selectedTime) + displayOffset);
		if (isStartAt0) placeholderText = "+" + placeholderText;
		this.INPUT_FIELD.placeholder = placeholderText;
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
};
//#endregion
//#region src/shared/renderers/TelemetryRenderer.ts
function formatNumber(value) {
	if (!isFinite(value)) return String(value);
	const abs = Math.abs(value);
	if (abs >= 1e4) return value.toFixed(0);
	if (abs >= 100) return value.toFixed(1);
	if (abs >= 1) return value.toFixed(2);
	if (abs === 0) return "0";
	return value.toFixed(3);
}
var TelemetryRenderer = class {
	ROOT;
	EMPTY;
	BODY;
	DS_TITLE;
	DS_OPMODE;
	DS_STATE;
	DS_BATTERY;
	DS_TIME;
	DS_ALERTS;
	DS_LINES;
	GRID;
	cards = /* @__PURE__ */ new Map();
	lastLines = "";
	constructor(root) {
		this.ROOT = root;
		const q = (cls) => root.getElementsByClassName(cls)[0];
		this.EMPTY = q("telemetry-empty");
		this.BODY = q("telemetry-body");
		this.DS_TITLE = q("ds-title");
		this.DS_OPMODE = q("ds-opmode");
		this.DS_STATE = q("ds-state");
		this.DS_BATTERY = q("ds-battery");
		this.DS_TIME = q("ds-time");
		this.DS_ALERTS = q("ds-alerts");
		this.DS_LINES = q("ds-lines");
		this.GRID = q("telemetry-grid");
	}
	saveState() {
		return null;
	}
	restoreState() {}
	getAspectRatio() {
		return null;
	}
	render(command) {
		if (command === null || command === void 0) return;
		this.EMPTY.hidden = command.empty === null;
		this.BODY.hidden = command.empty !== null;
		if (command.empty !== null) {
			this.EMPTY.innerText = command.empty;
			return;
		}
		this.renderHeader(command);
		this.renderLines(command);
		this.renderMetrics(command);
	}
	renderHeader(command) {
		const h = command.header;
		setText(this.DS_TITLE, h.title);
		setText(this.DS_OPMODE, h.opMode ?? "No OpMode");
		const state = h.state ?? "—";
		setText(this.DS_STATE, state);
		this.DS_STATE.className = "ds-state " + state.toLowerCase();
		setText(this.DS_BATTERY, h.battery === null ? "— V" : h.battery.toFixed(2) + " V");
		this.DS_BATTERY.classList.toggle("low", h.battery !== null && h.battery < 12);
		setText(this.DS_TIME, h.time === null ? "" : "t = " + h.time.toFixed(2) + " s");
		const alerts = JSON.stringify([h.warning, h.error]);
		if (this.DS_ALERTS.dataset.last !== alerts) {
			this.DS_ALERTS.dataset.last = alerts;
			this.DS_ALERTS.replaceChildren();
			for (const [text, kind] of [[h.error, "error"], [h.warning, "warning"]]) {
				if (!text) continue;
				const el = document.createElement("div");
				el.classList.add("ds-alert", kind);
				el.innerText = text;
				this.DS_ALERTS.appendChild(el);
			}
		}
	}
	renderLines(command) {
		const key = JSON.stringify([command.lines, command.freeLines]);
		if (key === this.lastLines) return;
		this.lastLines = key;
		this.DS_LINES.replaceChildren();
		for (const line of command.lines) {
			const row = document.createElement("div");
			row.classList.add("ds-line", line.kind);
			const label = document.createElement("span");
			label.classList.add("ds-key");
			label.innerText = line.label;
			const value = document.createElement("span");
			value.classList.add("ds-value");
			value.innerText = line.value;
			row.append(label, value);
			this.DS_LINES.appendChild(row);
		}
		for (const text of command.freeLines) {
			const row = document.createElement("div");
			row.classList.add("ds-line", "free");
			row.innerText = text;
			this.DS_LINES.appendChild(row);
		}
		if (command.lines.length === 0 && command.freeLines.length === 0) {
			const row = document.createElement("div");
			row.classList.add("ds-line", "free", "dim");
			row.innerText = "No telemetry at this time.";
			this.DS_LINES.appendChild(row);
		}
	}
	renderMetrics(command) {
		const seen = /* @__PURE__ */ new Set();
		command.metrics.forEach((metric, index) => {
			seen.add(metric.key);
			let card = this.cards.get(metric.key);
			if (card === void 0 || card.canvas === null !== (metric.kind === "boolean")) {
				card?.root.remove();
				card = this.makeCard(metric.kind);
				this.cards.set(metric.key, card);
			}
			if (this.GRID.children[index] !== card.root) this.GRID.insertBefore(card.root, this.GRID.children[index] ?? null);
			card.root.title = metric.key;
			setText(card.label, metric.label);
			if (metric.kind === "number") {
				setText(card.value, formatNumber(metric.value));
				setText(card.stats, "min " + formatNumber(metric.min) + " · avg " + formatNumber(metric.mean) + " · max " + formatNumber(metric.max));
				this.drawSparkline(card, metric.history);
			} else {
				setText(card.value, metric.value ? "TRUE" : "FALSE");
				card.value.classList.toggle("true", metric.value);
				card.value.classList.toggle("false", !metric.value);
				setText(card.stats, "true " + Math.round(metric.trueFraction * 100) + "% of the window");
			}
		});
		for (const [key, card] of this.cards) if (!seen.has(key)) {
			card.root.remove();
			this.cards.delete(key);
		}
	}
	makeCard(kind) {
		const root = document.createElement("div");
		root.classList.add("telemetry-card", kind);
		const label = document.createElement("div");
		label.classList.add("label");
		const value = document.createElement("div");
		value.classList.add("value");
		let canvas = null;
		root.append(label, value);
		if (kind === "number") {
			canvas = document.createElement("canvas");
			canvas.classList.add("spark");
			root.appendChild(canvas);
		}
		const stats = document.createElement("div");
		stats.classList.add("stats");
		root.appendChild(stats);
		return {
			root,
			label,
			value,
			canvas,
			stats,
			lastDraw: ""
		};
	}
	drawSparkline(card, history) {
		const canvas = card.canvas;
		if (canvas === null) return;
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (w <= 0 || h <= 0) return;
		const accent = themeColor("--ss-accent-line", "#f2ce00");
		const drawKey = w + "x" + h + accent + history.join(",");
		if (drawKey === card.lastDraw) return;
		card.lastDraw = drawKey;
		const dpr = window.devicePixelRatio;
		canvas.width = Math.round(w * dpr);
		canvas.height = Math.round(h * dpr);
		const ctx = canvas.getContext("2d");
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);
		if (history.length < 2) return;
		let min = Math.min(...history);
		let max = Math.max(...history);
		if (max - min < 1e-9) {
			min -= 1;
			max += 1;
		}
		const X = (i) => i / (history.length - 1) * (w - 2) + 1;
		const Y = (v) => h - 3 - (v - min) / (max - min) * (h - 6);
		const grad = ctx.createLinearGradient(0, 0, 0, h);
		grad.addColorStop(0, hexToRgba(accent, .28));
		grad.addColorStop(1, hexToRgba(accent, 0));
		ctx.beginPath();
		ctx.moveTo(X(0), h);
		history.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
		ctx.lineTo(X(history.length - 1), h);
		ctx.closePath();
		ctx.fillStyle = grad;
		ctx.fill();
		ctx.beginPath();
		history.forEach((v, i) => i === 0 ? ctx.moveTo(X(i), Y(v)) : ctx.lineTo(X(i), Y(v)));
		ctx.strokeStyle = accent;
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(X(history.length - 1), Y(history[history.length - 1]), 2.5, 0, Math.PI * 2);
		ctx.fillStyle = accent;
		ctx.fill();
	}
};
function setText(el, text) {
	if (el.textContent !== text) el.textContent = text;
}
function hexToRgba(color, alpha) {
	const m = /^#([0-9a-f]{6})$/i.exec(color.trim());
	if (!m) return color;
	const n = parseInt(m[1], 16);
	return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + alpha + ")";
}
//#endregion
//#region src/shared/renderers/VideoRenderer.ts
var VideoRenderer = class {
	IMAGE;
	aspectRatio = null;
	constructor(root) {
		this.IMAGE = root.getElementsByTagName("img")[0];
	}
	getAspectRatio() {
		return this.aspectRatio;
	}
	render(command) {
		if (typeof command !== "string") return;
		this.IMAGE.hidden = command === "";
		this.IMAGE.src = command;
		let width = this.IMAGE.naturalWidth;
		let height = this.IMAGE.naturalHeight;
		if (width > 0 && height > 0) this.aspectRatio = width / height;
		else this.aspectRatio = null;
	}
	saveState() {
		return null;
	}
	restoreState(state) {}
};
//#endregion
export { SelectionMode as S, DriveSimRenderer as _, StatisticsRenderer as a, Field3dRenderer as b, MultiFieldRenderer as c, LineGraphRenderer as d, JoysticksRenderer as f, ScrollSensorMouseControl as g, ScrollSensor as h, SwerveRenderer as i, MetadataRenderer as l, Orientation as m, TelemetryRenderer as n, ShotLabRenderer as o, Field2dRenderer as p, TableRenderer as r, PointsRenderer as s, VideoRenderer as t, MechanismRenderer as u, DocumentationRenderer as v, AutoCheckRenderer as x, ConsoleRenderer as y };
