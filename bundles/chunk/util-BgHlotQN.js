// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/shared/util.ts
function arraysEqual(a, b) {
	return a.length === b.length && a.every((value, index) => {
		return value === b[index];
	});
}
function lowerBound(array, target, startIndex = 0) {
	let length = array.length;
	if (length === 0 || startIndex >= length || !(array[length - 1] >= target)) return length;
	if (startIndex > 0) {
		if (array[startIndex] >= target) return startIndex;
		if (startIndex + 1 < length && array[startIndex + 1] >= target) return startIndex + 1;
	}
	let low = startIndex;
	let high = length - 1;
	while (low < high) {
		let mid = low + high >>> 1;
		if (array[mid] >= target) high = mid;
		else low = mid + 1;
	}
	return low;
}
function upperBound(array, target, startIndex = 0) {
	let length = array.length;
	if (length === 0 || startIndex >= length || !(array[length - 1] > target)) return length;
	if (startIndex > 0) {
		if (array[startIndex] > target) return startIndex;
		if (startIndex + 1 < length && array[startIndex + 1] > target) return startIndex + 1;
	}
	let low = startIndex;
	let high = length - 1;
	while (low < high) {
		let mid = low + high >>> 1;
		if (array[mid] > target) high = mid;
		else low = mid + 1;
	}
	return low;
}
function setsEqual(a, b) {
	return a.size === b.size && Array.from(a).every((value) => {
		return b.has(value);
	});
}
function checkArrayType(value, type) {
	if (!Array.isArray(value)) return false;
	return value.every((item) => typeof item === type);
}
function jsonCopy(value) {
	return JSON.parse(JSON.stringify(value));
}
function htmlEncode(text) {
	return text.replace(/[\u00A0-\u9999<>\&]/g, (i) => {
		return "&#" + i.charCodeAt(0) + ";";
	});
}
function indexArray(length) {
	return Array.from({ length }, (_, i) => i);
}
function charIsCapital(input, index) {
	let char = input.charAt(index);
	return char === char.toUpperCase();
}
function calcMockProgress(time, maxPercent = .6) {
	return maxPercent - maxPercent / (.1 * time + 1);
}
function shiftColor(color, shift) {
	let colorHexArray = color.slice(1).match(/.{1,2}/g);
	let colorArray = [
		0,
		0,
		0
	];
	if (colorHexArray !== null) colorArray = [
		parseInt(colorHexArray[0], 16),
		parseInt(colorHexArray[1], 16),
		parseInt(colorHexArray[2], 16)
	];
	return "rgb(" + colorArray.map((x) => {
		x += shift;
		if (x < 0) x = 0;
		if (x > 255) x = 255;
		return x;
	}).toString() + ")";
}
function zfill(number, length) {
	while (number.length < length) number = "0" + number;
	return number;
}
function cleanFloat(float) {
	let output = Math.round(float * 1e6) / 1e6;
	if (output === -0) output = 0;
	return output;
}
function formatTimeWithMS(time) {
	let seconds = Math.floor(time);
	let milliseconds = Math.floor((time - seconds) * 1e3);
	return seconds.toString() + "." + milliseconds.toString().padStart(3, "0");
}
function formatDate(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear().toString()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
}
function scaleValue(value, oldRange, newRange) {
	return (value - oldRange[0]) / (oldRange[1] - oldRange[0]) * (newRange[1] - newRange[0]) + newRange[0];
}
function scaleValueClamped(value, oldRange, newRange) {
	return clampValue((value - oldRange[0]) / (oldRange[1] - oldRange[0]), 0, 1) * (newRange[1] - newRange[0]) + newRange[0];
}
var ValueScaler = class {
	a;
	b;
	constructor(oldRange, newRange) {
		this.a = (newRange[1] - newRange[0]) / (oldRange[1] - oldRange[0]);
		this.b = newRange[0] - this.a * oldRange[0];
	}
	calculate(value) {
		return value * this.a + this.b;
	}
};
function clampValue(value, min, max) {
	return Math.min(Math.max(value, min), max);
}
function transformPx(originPx, rotationRadians, relativePx) {
	let hypot = Math.hypot(relativePx[0], relativePx[1]);
	let newAngle = Math.atan2(relativePx[1], relativePx[0]) + rotationRadians;
	return [originPx[0] + Math.cos(newAngle) * hypot, originPx[1] - Math.sin(newAngle) * hypot];
}
function wrapRadians(radians) {
	let wrapped = (radians + Math.PI) % (2 * Math.PI);
	if (wrapped > 0) return wrapped - Math.PI;
	else return wrapped + Math.PI;
}
function createUUID() {
	let outString = "";
	let inOptions = "abcdefghijklmnopqrstuvwxyz0123456789";
	for (let i = 0; i < 32; i++) outString += inOptions.charAt(Math.floor(Math.random() * 36));
	return outString;
}
function calcAxisStepSize(dataRange, pixelRange, stepSizeTarget) {
	let stepCount = pixelRange / stepSizeTarget;
	let stepValueApprox = (dataRange[1] - dataRange[0]) / stepCount;
	let roundBase = 10 ** Math.floor(Math.log10(stepValueApprox));
	return roundBase * [
		0,
		1,
		2,
		2,
		5,
		5,
		5,
		5,
		5,
		10,
		10
	][Math.round(stepValueApprox / roundBase)];
}
function getSpiralIndex(x, y) {
	const interior = (p) => {
		let a = Math.max(Math.abs(p.x), Math.abs(p.y));
		return (2 * a - 1) * (2 * a - 1);
	};
	const startPoint = (p) => {
		let a = Math.max(Math.abs(p.x), Math.abs(p.y));
		return {
			x: a,
			y: -(a - 1)
		};
	};
	const offsetFirstRow = (pStart, p) => {
		return p.y - pStart.y + 1;
	};
	let current = {
		x,
		y
	};
	let a = Math.max(Math.abs(current.x), Math.abs(current.y));
	let offset = 0;
	let interiorCount = interior(current);
	let start = startPoint(current);
	if (current.x === a && current.y >= start.y) {
		offset = offsetFirstRow(start, current);
		return offset + interiorCount;
	} else if (current.y === a) {
		let start2 = {
			x: a,
			y: a
		};
		offset = offsetFirstRow(start, start2) + (start2.x - current.x);
		return offset + interiorCount;
	} else if (current.x === -a) {
		let start2 = {
			x: a,
			y: a
		};
		let off1 = offsetFirstRow(start, start2);
		let start3 = {
			x: -a,
			y: a
		};
		let off2 = start2.x - start3.x;
		let off3 = start3.y - current.y;
		offset = off1 + off2 + off3;
		return offset + interiorCount;
	} else {
		let start2 = {
			x: a,
			y: a
		};
		let off1 = offsetFirstRow(start, start2);
		let start3 = {
			x: -a,
			y: a
		};
		let off2 = start2.x - start3.x;
		let off3 = start3.y - current.y;
		let start4 = {
			x: -a,
			y: -a
		};
		let off4 = current.x - start4.x;
		offset = off1 + off2 + off3 + off4;
		return interiorCount + offset;
	}
}
//#endregion
export { wrapRadians as C, upperBound as S, scaleValue as _, charIsCapital as a, shiftColor as b, cleanFloat as c, formatTimeWithMS as d, getSpiralIndex as f, lowerBound as g, jsonCopy as h, calcMockProgress as i, createUUID as l, indexArray as m, arraysEqual as n, checkArrayType as o, htmlEncode as p, calcAxisStepSize as r, clampValue as s, ValueScaler as t, formatDate as u, scaleValueClamped as v, zfill as w, transformPx as x, setsEqual as y };
