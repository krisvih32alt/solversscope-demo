// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as Log } from "./chunk/Log-DfQCUt5K.js";
import { S as upperBound, c as cleanFloat } from "./chunk/util-BgHlotQN.js";
import { t as LoggableType_default } from "./chunk/LoggableType-BV8Cdsj1.js";
import { I as filterFieldByPrefixes, T as getLogValueText, t as AKIT_TIMESTAMP_KEYS } from "./chunk/RobotState-C9l7ZUc7.js";
import { r as TEXT_ENCODER, t as HEADER_STRING } from "./chunk/WPILOGShared-Ci9OHzgW.js";
//#region node_modules/@foxglove/crc/dist/esm/src/index.js
function crc32GenerateTables({ polynomial, numTables }) {
	const table = new Uint32Array(256 * numTables);
	for (let i = 0; i < 256; i++) {
		let r = i;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		r = (r & 1) * polynomial ^ r >>> 1;
		table[i] = r;
	}
	for (let i = 256; i < table.length; i++) {
		const value = table[i - 256];
		table[i] = table[value & 255] ^ value >>> 8;
	}
	return table;
}
const CRC32_TABLE = crc32GenerateTables({
	polynomial: 3988292384,
	numTables: 8
});
function crc32Init() {
	return -1;
}
function crc32Update(prev, data) {
	const byteLength = data.byteLength;
	const view = new DataView(data.buffer, data.byteOffset, byteLength);
	let r = prev;
	let offset = 0;
	const toAlign = -view.byteOffset & 3;
	for (; offset < toAlign && offset < byteLength; offset++) r = CRC32_TABLE[(r ^ view.getUint8(offset)) & 255] ^ r >>> 8;
	if (offset === byteLength) return r;
	offset = toAlign;
	let remainingBytes = byteLength - offset;
	for (; remainingBytes >= 8; offset += 8, remainingBytes -= 8) {
		r ^= view.getUint32(offset, true);
		const r2 = view.getUint32(offset + 4, true);
		r = CRC32_TABLE[0 + (r2 >>> 24 & 255)] ^ CRC32_TABLE[1 * 256 + (r2 >>> 16 & 255)] ^ CRC32_TABLE[2 * 256 + (r2 >>> 8 & 255)] ^ CRC32_TABLE[3 * 256 + (r2 >>> 0 & 255)] ^ CRC32_TABLE[4 * 256 + (r >>> 24 & 255)] ^ CRC32_TABLE[5 * 256 + (r >>> 16 & 255)] ^ CRC32_TABLE[6 * 256 + (r >>> 8 & 255)] ^ CRC32_TABLE[7 * 256 + (r >>> 0 & 255)];
	}
	for (let i = offset; i < byteLength; i++) r = CRC32_TABLE[(r ^ view.getUint8(i)) & 255] ^ r >>> 8;
	return r;
}
function crc32Final(prev) {
	return (prev ^ -1) >>> 0;
}
function crc32(data) {
	return crc32Final(crc32Update(crc32Init(), data));
}
//#endregion
//#region node_modules/heap-js/dist/heap-js.es5.js
var __awaiter = function(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
};
var __generator$1 = function(thisArg, body) {
	var _ = {
		label: 0,
		sent: function() {
			if (t[0] & 1) throw t[1];
			return t[1];
		},
		trys: [],
		ops: []
	}, f, y, t, g;
	return g = {
		next: verb(0),
		"throw": verb(1),
		"return": verb(2)
	}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
		return this;
	}), g;
	function verb(n) {
		return function(v) {
			return step([n, v]);
		};
	}
	function step(op) {
		if (f) throw new TypeError("Generator is already executing.");
		while (g && (g = 0, op[0] && (_ = 0)), _) try {
			if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
			if (y = 0, t) op = [op[0] & 2, t.value];
			switch (op[0]) {
				case 0:
				case 1:
					t = op;
					break;
				case 4:
					_.label++;
					return {
						value: op[1],
						done: false
					};
				case 5:
					_.label++;
					y = op[1];
					op = [0];
					continue;
				case 7:
					op = _.ops.pop();
					_.trys.pop();
					continue;
				default:
					if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
						_ = 0;
						continue;
					}
					if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
						_.label = op[1];
						break;
					}
					if (op[0] === 6 && _.label < t[1]) {
						_.label = t[1];
						t = op;
						break;
					}
					if (t && _.label < t[2]) {
						_.label = t[2];
						_.ops.push(op);
						break;
					}
					if (t[2]) _.ops.pop();
					_.trys.pop();
					continue;
			}
			op = body.call(thisArg, _);
		} catch (e) {
			op = [6, e];
			y = 0;
		} finally {
			f = t = 0;
		}
		if (op[0] & 5) throw op[1];
		return {
			value: op[0] ? op[1] : void 0,
			done: true
		};
	}
};
var __read$1 = function(o, n) {
	var m = typeof Symbol === "function" && o[Symbol.iterator];
	if (!m) return o;
	var i = m.call(o), r, ar = [], e;
	try {
		while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
	} catch (error) {
		e = { error };
	} finally {
		try {
			if (r && !r.done && (m = i["return"])) m.call(i);
		} finally {
			if (e) throw e.error;
		}
	}
	return ar;
};
var __spreadArray$1 = function(to, from, pack) {
	if (pack || arguments.length === 2) {
		for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
			if (!ar) ar = Array.prototype.slice.call(from, 0, i);
			ar[i] = from[i];
		}
	}
	return to.concat(ar || Array.prototype.slice.call(from));
};
var __values = function(o) {
	var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
	if (m) return m.call(o);
	if (o && typeof o.length === "number") return { next: function() {
		if (o && i >= o.length) o = void 0;
		return {
			value: o && o[i++],
			done: !o
		};
	} };
	throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function() {
	function HeapAsync(compare) {
		if (compare === void 0) compare = HeapAsync.minComparator;
		var _this = this;
		this.compare = compare;
		this.heapArray = [];
		this._limit = 0;
		this.offer = this.add;
		this.element = this.peek;
		this.poll = this.pop;
		this._invertedCompare = function(a, b) {
			return _this.compare(a, b).then(function(res) {
				return -1 * res;
			});
		};
	}
	HeapAsync.getChildrenIndexOf = function(idx) {
		return [idx * 2 + 1, idx * 2 + 2];
	};
	HeapAsync.getParentIndexOf = function(idx) {
		if (idx <= 0) return -1;
		var whichChildren = idx % 2 ? 1 : 2;
		return Math.floor((idx - whichChildren) / 2);
	};
	HeapAsync.getSiblingIndexOf = function(idx) {
		if (idx <= 0) return -1;
		return idx + (idx % 2 ? 1 : -1);
	};
	HeapAsync.minComparator = function(a, b) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				if (a > b) return [2, 1];
				else if (a < b) return [2, -1];
				else return [2, 0];
			});
		});
	};
	HeapAsync.maxComparator = function(a, b) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				if (b > a) return [2, 1];
				else if (b < a) return [2, -1];
				else return [2, 0];
			});
		});
	};
	HeapAsync.minComparatorNumber = function(a, b) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				return [2, a - b];
			});
		});
	};
	HeapAsync.maxComparatorNumber = function(a, b) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				return [2, b - a];
			});
		});
	};
	HeapAsync.defaultIsEqual = function(a, b) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				return [2, a === b];
			});
		});
	};
	HeapAsync.print = function(heap) {
		function deep(i) {
			var pi = HeapAsync.getParentIndexOf(i);
			return Math.floor(Math.log2(pi + 1));
		}
		function repeat(str, times) {
			var out = "";
			for (; times > 0; --times) out += str;
			return out;
		}
		var node = 0;
		var lines = [];
		var maxLines = deep(heap.length - 1) + 2;
		var maxLength = 0;
		while (node < heap.length) {
			var i = deep(node) + 1;
			if (node === 0) i = 0;
			var nodeText = String(heap.get(node));
			if (nodeText.length > maxLength) maxLength = nodeText.length;
			lines[i] = lines[i] || [];
			lines[i].push(nodeText);
			node += 1;
		}
		return lines.map(function(line, i) {
			var times = Math.pow(2, maxLines - i) - 1;
			return repeat(" ", Math.floor(times / 2) * maxLength) + line.map(function(el) {
				var half = (maxLength - el.length) / 2;
				return repeat(" ", Math.ceil(half)) + el + repeat(" ", Math.floor(half));
			}).join(repeat(" ", times * maxLength));
		}).join("\n");
	};
	HeapAsync.heapify = function(arr, compare) {
		return __awaiter(this, void 0, void 0, function() {
			var heap;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heap = new HeapAsync(compare);
						heap.heapArray = arr;
						return [4, heap.init()];
					case 1:
						_a.sent();
						return [2, heap];
				}
			});
		});
	};
	HeapAsync.heappop = function(heapArr, compare) {
		var heap = new HeapAsync(compare);
		heap.heapArray = heapArr;
		return heap.pop();
	};
	HeapAsync.heappush = function(heapArr, item, compare) {
		return __awaiter(this, void 0, void 0, function() {
			var heap;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heap = new HeapAsync(compare);
						heap.heapArray = heapArr;
						return [4, heap.push(item)];
					case 1:
						_a.sent();
						return [2];
				}
			});
		});
	};
	HeapAsync.heappushpop = function(heapArr, item, compare) {
		var heap = new HeapAsync(compare);
		heap.heapArray = heapArr;
		return heap.pushpop(item);
	};
	HeapAsync.heapreplace = function(heapArr, item, compare) {
		var heap = new HeapAsync(compare);
		heap.heapArray = heapArr;
		return heap.replace(item);
	};
	HeapAsync.heaptop = function(heapArr, n, compare) {
		if (n === void 0) n = 1;
		var heap = new HeapAsync(compare);
		heap.heapArray = heapArr;
		return heap.top(n);
	};
	HeapAsync.heapbottom = function(heapArr, n, compare) {
		if (n === void 0) n = 1;
		var heap = new HeapAsync(compare);
		heap.heapArray = heapArr;
		return heap.bottom(n);
	};
	HeapAsync.nlargest = function(n, iterable, compare) {
		return __awaiter(this, void 0, void 0, function() {
			var heap;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heap = new HeapAsync(compare);
						heap.heapArray = __spreadArray$1([], __read$1(iterable), false);
						return [4, heap.init()];
					case 1:
						_a.sent();
						return [2, heap.top(n)];
				}
			});
		});
	};
	HeapAsync.nsmallest = function(n, iterable, compare) {
		return __awaiter(this, void 0, void 0, function() {
			var heap;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heap = new HeapAsync(compare);
						heap.heapArray = __spreadArray$1([], __read$1(iterable), false);
						return [4, heap.init()];
					case 1:
						_a.sent();
						return [2, heap.bottom(n)];
				}
			});
		});
	};
	HeapAsync.prototype.add = function(element) {
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0: return [4, this._sortNodeUp(this.heapArray.push(element) - 1)];
					case 1:
						_a.sent();
						this._applyLimit();
						return [2, true];
				}
			});
		});
	};
	HeapAsync.prototype.addAll = function(elements) {
		return __awaiter(this, void 0, void 0, function() {
			var i, l;
			var _a;
			return __generator$1(this, function(_b) {
				switch (_b.label) {
					case 0:
						i = this.length;
						(_a = this.heapArray).push.apply(_a, __spreadArray$1([], __read$1(elements), false));
						l = this.length;
						_b.label = 1;
					case 1:
						if (!(i < l)) return [3, 4];
						return [4, this._sortNodeUp(i)];
					case 2:
						_b.sent();
						_b.label = 3;
					case 3:
						++i;
						return [3, 1];
					case 4:
						this._applyLimit();
						return [2, true];
				}
			});
		});
	};
	HeapAsync.prototype.bottom = function(n) {
		if (n === void 0) n = 1;
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				if (this.heapArray.length === 0 || n <= 0) return [2, []];
				else if (this.heapArray.length === 1) return [2, [this.heapArray[0]]];
				else if (n >= this.heapArray.length) return [2, __spreadArray$1([], __read$1(this.heapArray), false)];
				else return [2, this._bottomN_push(~~n)];
			});
		});
	};
	HeapAsync.prototype.check = function() {
		return __awaiter(this, void 0, void 0, function() {
			var j, el, children, children_1, children_1_1, ch, e_1_1;
			var e_1, _a;
			return __generator$1(this, function(_b) {
				switch (_b.label) {
					case 0:
						j = 0;
						_b.label = 1;
					case 1:
						if (!(j < this.heapArray.length)) return [3, 10];
						el = this.heapArray[j];
						children = this.getChildrenOf(j);
						_b.label = 2;
					case 2:
						_b.trys.push([
							2,
							7,
							8,
							9
						]);
						children_1 = (e_1 = void 0, __values(children)), children_1_1 = children_1.next();
						_b.label = 3;
					case 3:
						if (!!children_1_1.done) return [3, 6];
						ch = children_1_1.value;
						return [4, this.compare(el, ch)];
					case 4:
						if (_b.sent() > 0) return [2, el];
						_b.label = 5;
					case 5:
						children_1_1 = children_1.next();
						return [3, 3];
					case 6: return [3, 9];
					case 7:
						e_1_1 = _b.sent();
						e_1 = { error: e_1_1 };
						return [3, 9];
					case 8:
						try {
							if (children_1_1 && !children_1_1.done && (_a = children_1.return)) _a.call(children_1);
						} finally {
							if (e_1) throw e_1.error;
						}
						return [7];
					case 9:
						++j;
						return [3, 1];
					case 10: return [2];
				}
			});
		});
	};
	HeapAsync.prototype.clear = function() {
		this.heapArray = [];
	};
	HeapAsync.prototype.clone = function() {
		var cloned = new HeapAsync(this.comparator());
		cloned.heapArray = this.toArray();
		cloned._limit = this._limit;
		return cloned;
	};
	HeapAsync.prototype.comparator = function() {
		return this.compare;
	};
	HeapAsync.prototype.contains = function(o, fn) {
		if (fn === void 0) fn = HeapAsync.defaultIsEqual;
		return __awaiter(this, void 0, void 0, function() {
			var _a, _b, el, e_2_1;
			var e_2, _c;
			return __generator$1(this, function(_d) {
				switch (_d.label) {
					case 0:
						_d.trys.push([
							0,
							5,
							6,
							7
						]);
						_a = __values(this.heapArray), _b = _a.next();
						_d.label = 1;
					case 1:
						if (!!_b.done) return [3, 4];
						el = _b.value;
						return [4, fn(el, o)];
					case 2:
						if (_d.sent()) return [2, true];
						_d.label = 3;
					case 3:
						_b = _a.next();
						return [3, 1];
					case 4: return [3, 7];
					case 5:
						e_2_1 = _d.sent();
						e_2 = { error: e_2_1 };
						return [3, 7];
					case 6:
						try {
							if (_b && !_b.done && (_c = _a.return)) _c.call(_a);
						} finally {
							if (e_2) throw e_2.error;
						}
						return [7];
					case 7: return [2, false];
				}
			});
		});
	};
	HeapAsync.prototype.init = function(array) {
		return __awaiter(this, void 0, void 0, function() {
			var i;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						if (array) this.heapArray = __spreadArray$1([], __read$1(array), false);
						i = Math.floor(this.heapArray.length);
						_a.label = 1;
					case 1:
						if (!(i >= 0)) return [3, 4];
						return [4, this._sortNodeDown(i)];
					case 2:
						_a.sent();
						_a.label = 3;
					case 3:
						--i;
						return [3, 1];
					case 4:
						this._applyLimit();
						return [2];
				}
			});
		});
	};
	HeapAsync.prototype.isEmpty = function() {
		return this.length === 0;
	};
	HeapAsync.prototype.leafs = function() {
		if (this.heapArray.length === 0) return [];
		var pi = HeapAsync.getParentIndexOf(this.heapArray.length - 1);
		return this.heapArray.slice(pi + 1);
	};
	Object.defineProperty(HeapAsync.prototype, "length", {
		get: function() {
			return this.heapArray.length;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(HeapAsync.prototype, "limit", {
		get: function() {
			return this._limit;
		},
		set: function(_l) {
			this._limit = ~~_l;
			this._applyLimit();
		},
		enumerable: false,
		configurable: true
	});
	HeapAsync.prototype.peek = function() {
		return this.heapArray[0];
	};
	HeapAsync.prototype.pop = function() {
		return __awaiter(this, void 0, void 0, function() {
			var last;
			return __generator$1(this, function(_a) {
				last = this.heapArray.pop();
				if (this.length > 0 && last !== void 0) return [2, this.replace(last)];
				return [2, last];
			});
		});
	};
	HeapAsync.prototype.push = function() {
		var elements = [];
		for (var _i = 0; _i < arguments.length; _i++) elements[_i] = arguments[_i];
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				if (elements.length < 1) return [2, false];
				else if (elements.length === 1) return [2, this.add(elements[0])];
				else return [2, this.addAll(elements)];
			});
		});
	};
	HeapAsync.prototype.pushpop = function(element) {
		return __awaiter(this, void 0, void 0, function() {
			var _a;
			return __generator$1(this, function(_b) {
				switch (_b.label) {
					case 0: return [4, this.compare(this.heapArray[0], element)];
					case 1:
						if (!(_b.sent() < 0)) return [3, 3];
						_a = __read$1([this.heapArray[0], element], 2), element = _a[0], this.heapArray[0] = _a[1];
						return [4, this._sortNodeDown(0)];
					case 2:
						_b.sent();
						_b.label = 3;
					case 3: return [2, element];
				}
			});
		});
	};
	HeapAsync.prototype.remove = function(o, fn) {
		if (fn === void 0) fn = HeapAsync.defaultIsEqual;
		return __awaiter(this, void 0, void 0, function() {
			var idx, i;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						if (!(this.length > 0)) return [3, 13];
						if (!(o === void 0)) return [3, 2];
						return [4, this.pop()];
					case 1:
						_a.sent();
						return [2, true];
					case 2:
						idx = -1;
						i = 0;
						_a.label = 3;
					case 3:
						if (!(i < this.heapArray.length)) return [3, 6];
						return [4, fn(this.heapArray[i], o)];
					case 4:
						if (_a.sent()) {
							idx = i;
							return [3, 6];
						}
						_a.label = 5;
					case 5:
						++i;
						return [3, 3];
					case 6:
						if (!(idx >= 0)) return [3, 13];
						if (!(idx === 0)) return [3, 8];
						return [4, this.pop()];
					case 7:
						_a.sent();
						return [3, 12];
					case 8:
						if (!(idx === this.length - 1)) return [3, 9];
						this.heapArray.pop();
						return [3, 12];
					case 9:
						this.heapArray.splice(idx, 1, this.heapArray.pop());
						return [4, this._sortNodeUp(idx)];
					case 10:
						_a.sent();
						return [4, this._sortNodeDown(idx)];
					case 11:
						_a.sent();
						_a.label = 12;
					case 12: return [2, true];
					case 13: return [2, false];
				}
			});
		});
	};
	HeapAsync.prototype.replace = function(element) {
		return __awaiter(this, void 0, void 0, function() {
			var peek;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						peek = this.heapArray[0];
						this.heapArray[0] = element;
						return [4, this._sortNodeDown(0)];
					case 1:
						_a.sent();
						return [2, peek];
				}
			});
		});
	};
	HeapAsync.prototype.size = function() {
		return this.length;
	};
	HeapAsync.prototype.top = function(n) {
		if (n === void 0) n = 1;
		return __awaiter(this, void 0, void 0, function() {
			return __generator$1(this, function(_a) {
				if (this.heapArray.length === 0 || n <= 0) return [2, []];
				else if (this.heapArray.length === 1 || n === 1) return [2, [this.heapArray[0]]];
				else if (n >= this.heapArray.length) return [2, __spreadArray$1([], __read$1(this.heapArray), false)];
				else return [2, this._topN_push(~~n)];
			});
		});
	};
	HeapAsync.prototype.toArray = function() {
		return __spreadArray$1([], __read$1(this.heapArray), false);
	};
	HeapAsync.prototype.toString = function() {
		return this.heapArray.toString();
	};
	HeapAsync.prototype.get = function(i) {
		return this.heapArray[i];
	};
	HeapAsync.prototype.getChildrenOf = function(idx) {
		var _this = this;
		return HeapAsync.getChildrenIndexOf(idx).map(function(i) {
			return _this.heapArray[i];
		}).filter(function(e) {
			return e !== void 0;
		});
	};
	HeapAsync.prototype.getParentOf = function(idx) {
		var pi = HeapAsync.getParentIndexOf(idx);
		return this.heapArray[pi];
	};
	HeapAsync.prototype[Symbol.iterator] = function() {
		return __generator$1(this, function(_a) {
			switch (_a.label) {
				case 0:
					if (!this.length) return [3, 2];
					return [4, this.pop()];
				case 1:
					_a.sent();
					return [3, 0];
				case 2: return [2];
			}
		});
	};
	HeapAsync.prototype.iterator = function() {
		return this;
	};
	HeapAsync.prototype._applyLimit = function() {
		if (this._limit && this._limit < this.heapArray.length) {
			var rm = this.heapArray.length - this._limit;
			while (rm) {
				this.heapArray.pop();
				--rm;
			}
		}
	};
	HeapAsync.prototype._bottomN_push = function(n) {
		return __awaiter(this, void 0, void 0, function() {
			var bottomHeap, startAt, parentStartAt, indices, i, arr, i;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						bottomHeap = new HeapAsync(this.compare);
						bottomHeap.limit = n;
						bottomHeap.heapArray = this.heapArray.slice(-n);
						return [4, bottomHeap.init()];
					case 1:
						_a.sent();
						startAt = this.heapArray.length - 1 - n;
						parentStartAt = HeapAsync.getParentIndexOf(startAt);
						indices = [];
						for (i = startAt; i > parentStartAt; --i) indices.push(i);
						arr = this.heapArray;
						_a.label = 2;
					case 2:
						if (!indices.length) return [3, 6];
						i = indices.shift();
						return [4, this.compare(arr[i], bottomHeap.peek())];
					case 3:
						if (!(_a.sent() > 0)) return [3, 5];
						return [4, bottomHeap.replace(arr[i])];
					case 4:
						_a.sent();
						if (i % 2) indices.push(HeapAsync.getParentIndexOf(i));
						_a.label = 5;
					case 5: return [3, 2];
					case 6: return [2, bottomHeap.toArray()];
				}
			});
		});
	};
	HeapAsync.prototype._moveNode = function(j, k) {
		var _a = __read$1([this.heapArray[k], this.heapArray[j]], 2);
		this.heapArray[j] = _a[0], this.heapArray[k] = _a[1];
	};
	HeapAsync.prototype._sortNodeDown = function(i) {
		return __awaiter(this, void 0, void 0, function() {
			var moveIt, self, getPotentialParent, childrenIdx, bestChildIndex, j, bestChild, _a;
			var _this = this;
			return __generator$1(this, function(_b) {
				switch (_b.label) {
					case 0:
						moveIt = i < this.heapArray.length - 1;
						self = this.heapArray[i];
						getPotentialParent = function(best, j) {
							return __awaiter(_this, void 0, void 0, function() {
								var _a;
								return __generator$1(this, function(_b) {
									switch (_b.label) {
										case 0:
											_a = this.heapArray.length > j;
											if (!_a) return [3, 2];
											return [4, this.compare(this.heapArray[j], this.heapArray[best])];
										case 1:
											_a = _b.sent() < 0;
											_b.label = 2;
										case 2:
											if (_a) best = j;
											return [2, best];
									}
								});
							});
						};
						_b.label = 1;
					case 1:
						if (!moveIt) return [3, 8];
						childrenIdx = HeapAsync.getChildrenIndexOf(i);
						bestChildIndex = childrenIdx[0];
						j = 1;
						_b.label = 2;
					case 2:
						if (!(j < childrenIdx.length)) return [3, 5];
						return [4, getPotentialParent(bestChildIndex, childrenIdx[j])];
					case 3:
						bestChildIndex = _b.sent();
						_b.label = 4;
					case 4:
						++j;
						return [3, 2];
					case 5:
						bestChild = this.heapArray[bestChildIndex];
						_a = typeof bestChild !== "undefined";
						if (!_a) return [3, 7];
						return [4, this.compare(self, bestChild)];
					case 6:
						_a = _b.sent() > 0;
						_b.label = 7;
					case 7:
						if (_a) {
							this._moveNode(i, bestChildIndex);
							i = bestChildIndex;
						} else moveIt = false;
						return [3, 1];
					case 8: return [2];
				}
			});
		});
	};
	HeapAsync.prototype._sortNodeUp = function(i) {
		return __awaiter(this, void 0, void 0, function() {
			var moveIt, pi, _a;
			return __generator$1(this, function(_b) {
				switch (_b.label) {
					case 0:
						moveIt = i > 0;
						_b.label = 1;
					case 1:
						if (!moveIt) return [3, 4];
						pi = HeapAsync.getParentIndexOf(i);
						_a = pi >= 0;
						if (!_a) return [3, 3];
						return [4, this.compare(this.heapArray[pi], this.heapArray[i])];
					case 2:
						_a = _b.sent() > 0;
						_b.label = 3;
					case 3:
						if (_a) {
							this._moveNode(i, pi);
							i = pi;
						} else moveIt = false;
						return [3, 1];
					case 4: return [2];
				}
			});
		});
	};
	HeapAsync.prototype._topN_push = function(n) {
		return __awaiter(this, void 0, void 0, function() {
			var topHeap, indices, arr, i;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						topHeap = new HeapAsync(this._invertedCompare);
						topHeap.limit = n;
						indices = [0];
						arr = this.heapArray;
						_a.label = 1;
					case 1:
						if (!indices.length) return [3, 7];
						i = indices.shift();
						if (!(i < arr.length)) return [3, 6];
						if (!(topHeap.length < n)) return [3, 3];
						return [4, topHeap.push(arr[i])];
					case 2:
						_a.sent();
						indices.push.apply(indices, __spreadArray$1([], __read$1(HeapAsync.getChildrenIndexOf(i)), false));
						return [3, 6];
					case 3: return [4, this.compare(arr[i], topHeap.peek())];
					case 4:
						if (!(_a.sent() < 0)) return [3, 6];
						return [4, topHeap.replace(arr[i])];
					case 5:
						_a.sent();
						indices.push.apply(indices, __spreadArray$1([], __read$1(HeapAsync.getChildrenIndexOf(i)), false));
						_a.label = 6;
					case 6: return [3, 1];
					case 7: return [2, topHeap.toArray()];
				}
			});
		});
	};
	HeapAsync.prototype._topN_fill = function(n) {
		return __awaiter(this, void 0, void 0, function() {
			var heapArray, topHeap, branch, indices, i, i;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heapArray = this.heapArray;
						topHeap = new HeapAsync(this._invertedCompare);
						topHeap.limit = n;
						topHeap.heapArray = heapArray.slice(0, n);
						return [4, topHeap.init()];
					case 1:
						_a.sent();
						branch = HeapAsync.getParentIndexOf(n - 1) + 1;
						indices = [];
						for (i = branch; i < n; ++i) indices.push.apply(indices, __spreadArray$1([], __read$1(HeapAsync.getChildrenIndexOf(i).filter(function(l) {
							return l < heapArray.length;
						})), false));
						if ((n - 1) % 2) indices.push(n);
						_a.label = 2;
					case 2:
						if (!indices.length) return [3, 6];
						i = indices.shift();
						if (!(i < heapArray.length)) return [3, 5];
						return [4, this.compare(heapArray[i], topHeap.peek())];
					case 3:
						if (!(_a.sent() < 0)) return [3, 5];
						return [4, topHeap.replace(heapArray[i])];
					case 4:
						_a.sent();
						indices.push.apply(indices, __spreadArray$1([], __read$1(HeapAsync.getChildrenIndexOf(i)), false));
						_a.label = 5;
					case 5: return [3, 2];
					case 6: return [2, topHeap.toArray()];
				}
			});
		});
	};
	HeapAsync.prototype._topN_heap = function(n) {
		return __awaiter(this, void 0, void 0, function() {
			var topHeap, result, i, _a, _b;
			return __generator$1(this, function(_c) {
				switch (_c.label) {
					case 0:
						topHeap = this.clone();
						result = [];
						i = 0;
						_c.label = 1;
					case 1:
						if (!(i < n)) return [3, 4];
						_b = (_a = result).push;
						return [4, topHeap.pop()];
					case 2:
						_b.apply(_a, [_c.sent()]);
						_c.label = 3;
					case 3:
						++i;
						return [3, 1];
					case 4: return [2, result];
				}
			});
		});
	};
	HeapAsync.prototype._topIdxOf = function(list) {
		return __awaiter(this, void 0, void 0, function() {
			var idx, top, i, comp;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						if (!list.length) return [2, -1];
						idx = 0;
						top = list[idx];
						i = 1;
						_a.label = 1;
					case 1:
						if (!(i < list.length)) return [3, 4];
						return [4, this.compare(list[i], top)];
					case 2:
						comp = _a.sent();
						if (comp < 0) {
							idx = i;
							top = list[i];
						}
						_a.label = 3;
					case 3:
						++i;
						return [3, 1];
					case 4: return [2, idx];
				}
			});
		});
	};
	HeapAsync.prototype._topOf = function() {
		var list = [];
		for (var _i = 0; _i < arguments.length; _i++) list[_i] = arguments[_i];
		return __awaiter(this, void 0, void 0, function() {
			var heap;
			return __generator$1(this, function(_a) {
				switch (_a.label) {
					case 0:
						heap = new HeapAsync(this.compare);
						return [4, heap.init(list)];
					case 1:
						_a.sent();
						return [2, heap.peek()];
				}
			});
		});
	};
	return HeapAsync;
})();
var __generator = function(thisArg, body) {
	var _ = {
		label: 0,
		sent: function() {
			if (t[0] & 1) throw t[1];
			return t[1];
		},
		trys: [],
		ops: []
	}, f, y, t, g;
	return g = {
		next: verb(0),
		"throw": verb(1),
		"return": verb(2)
	}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
		return this;
	}), g;
	function verb(n) {
		return function(v) {
			return step([n, v]);
		};
	}
	function step(op) {
		if (f) throw new TypeError("Generator is already executing.");
		while (g && (g = 0, op[0] && (_ = 0)), _) try {
			if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
			if (y = 0, t) op = [op[0] & 2, t.value];
			switch (op[0]) {
				case 0:
				case 1:
					t = op;
					break;
				case 4:
					_.label++;
					return {
						value: op[1],
						done: false
					};
				case 5:
					_.label++;
					y = op[1];
					op = [0];
					continue;
				case 7:
					op = _.ops.pop();
					_.trys.pop();
					continue;
				default:
					if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
						_ = 0;
						continue;
					}
					if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
						_.label = op[1];
						break;
					}
					if (op[0] === 6 && _.label < t[1]) {
						_.label = t[1];
						t = op;
						break;
					}
					if (t && _.label < t[2]) {
						_.label = t[2];
						_.ops.push(op);
						break;
					}
					if (t[2]) _.ops.pop();
					_.trys.pop();
					continue;
			}
			op = body.call(thisArg, _);
		} catch (e) {
			op = [6, e];
			y = 0;
		} finally {
			f = t = 0;
		}
		if (op[0] & 5) throw op[1];
		return {
			value: op[0] ? op[1] : void 0,
			done: true
		};
	}
};
var __read = function(o, n) {
	var m = typeof Symbol === "function" && o[Symbol.iterator];
	if (!m) return o;
	var i = m.call(o), r, ar = [], e;
	try {
		while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
	} catch (error) {
		e = { error };
	} finally {
		try {
			if (r && !r.done && (m = i["return"])) m.call(i);
		} finally {
			if (e) throw e.error;
		}
	}
	return ar;
};
var __spreadArray = function(to, from, pack) {
	if (pack || arguments.length === 2) {
		for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
			if (!ar) ar = Array.prototype.slice.call(from, 0, i);
			ar[i] = from[i];
		}
	}
	return to.concat(ar || Array.prototype.slice.call(from));
};
(function() {
	function Heap(compare) {
		if (compare === void 0) compare = Heap.minComparator;
		var _this = this;
		this.compare = compare;
		this.heapArray = [];
		this._limit = 0;
		this.offer = this.add;
		this.element = this.peek;
		this.poll = this.pop;
		this._invertedCompare = function(a, b) {
			return -1 * _this.compare(a, b);
		};
	}
	Heap.getChildrenIndexOf = function(idx) {
		return [idx * 2 + 1, idx * 2 + 2];
	};
	Heap.getParentIndexOf = function(idx) {
		if (idx <= 0) return -1;
		var whichChildren = idx % 2 ? 1 : 2;
		return Math.floor((idx - whichChildren) / 2);
	};
	Heap.getSiblingIndexOf = function(idx) {
		if (idx <= 0) return -1;
		return idx + (idx % 2 ? 1 : -1);
	};
	Heap.minComparator = function(a, b) {
		if (a > b) return 1;
		else if (a < b) return -1;
		else return 0;
	};
	Heap.maxComparator = function(a, b) {
		if (b > a) return 1;
		else if (b < a) return -1;
		else return 0;
	};
	Heap.minComparatorNumber = function(a, b) {
		return a - b;
	};
	Heap.maxComparatorNumber = function(a, b) {
		return b - a;
	};
	Heap.defaultIsEqual = function(a, b) {
		return a === b;
	};
	Heap.print = function(heap) {
		function deep(i) {
			var pi = Heap.getParentIndexOf(i);
			return Math.floor(Math.log2(pi + 1));
		}
		function repeat(str, times) {
			var out = "";
			for (; times > 0; --times) out += str;
			return out;
		}
		var node = 0;
		var lines = [];
		var maxLines = deep(heap.length - 1) + 2;
		var maxLength = 0;
		while (node < heap.length) {
			var i = deep(node) + 1;
			if (node === 0) i = 0;
			var nodeText = String(heap.get(node));
			if (nodeText.length > maxLength) maxLength = nodeText.length;
			lines[i] = lines[i] || [];
			lines[i].push(nodeText);
			node += 1;
		}
		return lines.map(function(line, i) {
			var times = Math.pow(2, maxLines - i) - 1;
			return repeat(" ", Math.floor(times / 2) * maxLength) + line.map(function(el) {
				var half = (maxLength - el.length) / 2;
				return repeat(" ", Math.ceil(half)) + el + repeat(" ", Math.floor(half));
			}).join(repeat(" ", times * maxLength));
		}).join("\n");
	};
	Heap.heapify = function(arr, compare) {
		var heap = new Heap(compare);
		heap.heapArray = arr;
		heap.init();
		return heap;
	};
	Heap.heappop = function(heapArr, compare) {
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		return heap.pop();
	};
	Heap.heappush = function(heapArr, item, compare) {
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		heap.push(item);
	};
	Heap.heappushpop = function(heapArr, item, compare) {
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		return heap.pushpop(item);
	};
	Heap.heapreplace = function(heapArr, item, compare) {
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		return heap.replace(item);
	};
	Heap.heaptop = function(heapArr, n, compare) {
		if (n === void 0) n = 1;
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		return heap.top(n);
	};
	Heap.heapbottom = function(heapArr, n, compare) {
		if (n === void 0) n = 1;
		var heap = new Heap(compare);
		heap.heapArray = heapArr;
		return heap.bottom(n);
	};
	Heap.nlargest = function(n, iterable, compare) {
		var heap = new Heap(compare);
		heap.heapArray = __spreadArray([], __read(iterable), false);
		heap.init();
		return heap.top(n);
	};
	Heap.nsmallest = function(n, iterable, compare) {
		var heap = new Heap(compare);
		heap.heapArray = __spreadArray([], __read(iterable), false);
		heap.init();
		return heap.bottom(n);
	};
	Heap.prototype.add = function(element) {
		this._sortNodeUp(this.heapArray.push(element) - 1);
		this._applyLimit();
		return true;
	};
	Heap.prototype.addAll = function(elements) {
		var _a;
		var i = this.length;
		(_a = this.heapArray).push.apply(_a, __spreadArray([], __read(elements), false));
		for (var l = this.length; i < l; ++i) this._sortNodeUp(i);
		this._applyLimit();
		return true;
	};
	Heap.prototype.bottom = function(n) {
		if (n === void 0) n = 1;
		if (this.heapArray.length === 0 || n <= 0) return [];
		else if (this.heapArray.length === 1) return [this.heapArray[0]];
		else if (n >= this.heapArray.length) return __spreadArray([], __read(this.heapArray), false);
		else return this._bottomN_push(~~n);
	};
	Heap.prototype.check = function() {
		var _this = this;
		return this.heapArray.find(function(el, j) {
			return !!_this.getChildrenOf(j).find(function(ch) {
				return _this.compare(el, ch) > 0;
			});
		});
	};
	Heap.prototype.clear = function() {
		this.heapArray = [];
	};
	Heap.prototype.clone = function() {
		var cloned = new Heap(this.comparator());
		cloned.heapArray = this.toArray();
		cloned._limit = this._limit;
		return cloned;
	};
	Heap.prototype.comparator = function() {
		return this.compare;
	};
	Heap.prototype.contains = function(o, fn) {
		if (fn === void 0) fn = Heap.defaultIsEqual;
		return this.heapArray.findIndex(function(el) {
			return fn(el, o);
		}) >= 0;
	};
	Heap.prototype.init = function(array) {
		if (array) this.heapArray = __spreadArray([], __read(array), false);
		for (var i = Math.floor(this.heapArray.length); i >= 0; --i) this._sortNodeDown(i);
		this._applyLimit();
	};
	Heap.prototype.isEmpty = function() {
		return this.length === 0;
	};
	Heap.prototype.leafs = function() {
		if (this.heapArray.length === 0) return [];
		var pi = Heap.getParentIndexOf(this.heapArray.length - 1);
		return this.heapArray.slice(pi + 1);
	};
	Object.defineProperty(Heap.prototype, "length", {
		get: function() {
			return this.heapArray.length;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(Heap.prototype, "limit", {
		get: function() {
			return this._limit;
		},
		set: function(_l) {
			this._limit = ~~_l;
			this._applyLimit();
		},
		enumerable: false,
		configurable: true
	});
	Heap.prototype.peek = function() {
		return this.heapArray[0];
	};
	Heap.prototype.pop = function() {
		var last = this.heapArray.pop();
		if (this.length > 0 && last !== void 0) return this.replace(last);
		return last;
	};
	Heap.prototype.push = function() {
		var elements = [];
		for (var _i = 0; _i < arguments.length; _i++) elements[_i] = arguments[_i];
		if (elements.length < 1) return false;
		else if (elements.length === 1) return this.add(elements[0]);
		else return this.addAll(elements);
	};
	Heap.prototype.pushpop = function(element) {
		var _a;
		if (this.compare(this.heapArray[0], element) < 0) {
			_a = __read([this.heapArray[0], element], 2), element = _a[0], this.heapArray[0] = _a[1];
			this._sortNodeDown(0);
		}
		return element;
	};
	Heap.prototype.remove = function(o, fn) {
		if (fn === void 0) fn = Heap.defaultIsEqual;
		if (this.length > 0) if (o === void 0) {
			this.pop();
			return true;
		} else {
			var idx = this.heapArray.findIndex(function(el) {
				return fn(el, o);
			});
			if (idx >= 0) {
				if (idx === 0) this.pop();
				else if (idx === this.length - 1) this.heapArray.pop();
				else {
					this.heapArray.splice(idx, 1, this.heapArray.pop());
					this._sortNodeUp(idx);
					this._sortNodeDown(idx);
				}
				return true;
			}
		}
		return false;
	};
	Heap.prototype.replace = function(element) {
		var peek = this.heapArray[0];
		this.heapArray[0] = element;
		this._sortNodeDown(0);
		return peek;
	};
	Heap.prototype.size = function() {
		return this.length;
	};
	Heap.prototype.top = function(n) {
		if (n === void 0) n = 1;
		if (this.heapArray.length === 0 || n <= 0) return [];
		else if (this.heapArray.length === 1 || n === 1) return [this.heapArray[0]];
		else if (n >= this.heapArray.length) return __spreadArray([], __read(this.heapArray), false);
		else return this._topN_push(~~n);
	};
	Heap.prototype.toArray = function() {
		return __spreadArray([], __read(this.heapArray), false);
	};
	Heap.prototype.toString = function() {
		return this.heapArray.toString();
	};
	Heap.prototype.get = function(i) {
		return this.heapArray[i];
	};
	Heap.prototype.getChildrenOf = function(idx) {
		var _this = this;
		return Heap.getChildrenIndexOf(idx).map(function(i) {
			return _this.heapArray[i];
		}).filter(function(e) {
			return e !== void 0;
		});
	};
	Heap.prototype.getParentOf = function(idx) {
		var pi = Heap.getParentIndexOf(idx);
		return this.heapArray[pi];
	};
	Heap.prototype[Symbol.iterator] = function() {
		return __generator(this, function(_a) {
			switch (_a.label) {
				case 0:
					if (!this.length) return [3, 2];
					return [4, this.pop()];
				case 1:
					_a.sent();
					return [3, 0];
				case 2: return [2];
			}
		});
	};
	Heap.prototype.iterator = function() {
		return this.toArray();
	};
	Heap.prototype._applyLimit = function() {
		if (this._limit && this._limit < this.heapArray.length) {
			var rm = this.heapArray.length - this._limit;
			while (rm) {
				this.heapArray.pop();
				--rm;
			}
		}
	};
	Heap.prototype._bottomN_push = function(n) {
		var bottomHeap = new Heap(this.compare);
		bottomHeap.limit = n;
		bottomHeap.heapArray = this.heapArray.slice(-n);
		bottomHeap.init();
		var startAt = this.heapArray.length - 1 - n;
		var parentStartAt = Heap.getParentIndexOf(startAt);
		var indices = [];
		for (var i = startAt; i > parentStartAt; --i) indices.push(i);
		var arr = this.heapArray;
		while (indices.length) {
			var i = indices.shift();
			if (this.compare(arr[i], bottomHeap.peek()) > 0) {
				bottomHeap.replace(arr[i]);
				if (i % 2) indices.push(Heap.getParentIndexOf(i));
			}
		}
		return bottomHeap.toArray();
	};
	Heap.prototype._moveNode = function(j, k) {
		var _a = __read([this.heapArray[k], this.heapArray[j]], 2);
		this.heapArray[j] = _a[0], this.heapArray[k] = _a[1];
	};
	Heap.prototype._sortNodeDown = function(i) {
		var _this = this;
		var moveIt = i < this.heapArray.length - 1;
		var self = this.heapArray[i];
		var getPotentialParent = function(best, j) {
			if (_this.heapArray.length > j && _this.compare(_this.heapArray[j], _this.heapArray[best]) < 0) best = j;
			return best;
		};
		while (moveIt) {
			var childrenIdx = Heap.getChildrenIndexOf(i);
			var bestChildIndex = childrenIdx.reduce(getPotentialParent, childrenIdx[0]);
			var bestChild = this.heapArray[bestChildIndex];
			if (typeof bestChild !== "undefined" && this.compare(self, bestChild) > 0) {
				this._moveNode(i, bestChildIndex);
				i = bestChildIndex;
			} else moveIt = false;
		}
	};
	Heap.prototype._sortNodeUp = function(i) {
		var moveIt = i > 0;
		while (moveIt) {
			var pi = Heap.getParentIndexOf(i);
			if (pi >= 0 && this.compare(this.heapArray[pi], this.heapArray[i]) > 0) {
				this._moveNode(i, pi);
				i = pi;
			} else moveIt = false;
		}
	};
	Heap.prototype._topN_push = function(n) {
		var topHeap = new Heap(this._invertedCompare);
		topHeap.limit = n;
		var indices = [0];
		var arr = this.heapArray;
		while (indices.length) {
			var i = indices.shift();
			if (i < arr.length) {
				if (topHeap.length < n) {
					topHeap.push(arr[i]);
					indices.push.apply(indices, __spreadArray([], __read(Heap.getChildrenIndexOf(i)), false));
				} else if (this.compare(arr[i], topHeap.peek()) < 0) {
					topHeap.replace(arr[i]);
					indices.push.apply(indices, __spreadArray([], __read(Heap.getChildrenIndexOf(i)), false));
				}
			}
		}
		return topHeap.toArray();
	};
	Heap.prototype._topN_fill = function(n) {
		var heapArray = this.heapArray;
		var topHeap = new Heap(this._invertedCompare);
		topHeap.limit = n;
		topHeap.heapArray = heapArray.slice(0, n);
		topHeap.init();
		var branch = Heap.getParentIndexOf(n - 1) + 1;
		var indices = [];
		for (var i = branch; i < n; ++i) indices.push.apply(indices, __spreadArray([], __read(Heap.getChildrenIndexOf(i).filter(function(l) {
			return l < heapArray.length;
		})), false));
		if ((n - 1) % 2) indices.push(n);
		while (indices.length) {
			var i = indices.shift();
			if (i < heapArray.length) {
				if (this.compare(heapArray[i], topHeap.peek()) < 0) {
					topHeap.replace(heapArray[i]);
					indices.push.apply(indices, __spreadArray([], __read(Heap.getChildrenIndexOf(i)), false));
				}
			}
		}
		return topHeap.toArray();
	};
	Heap.prototype._topN_heap = function(n) {
		var topHeap = this.clone();
		var result = [];
		for (var i = 0; i < n; ++i) result.push(topHeap.pop());
		return result;
	};
	Heap.prototype._topIdxOf = function(list) {
		if (!list.length) return -1;
		var idx = 0;
		var top = list[idx];
		for (var i = 1; i < list.length; ++i) if (this.compare(list[i], top) < 0) {
			idx = i;
			top = list[i];
		}
		return idx;
	};
	Heap.prototype._topOf = function() {
		var list = [];
		for (var _i = 0; _i < arguments.length; _i++) list[_i] = arguments[_i];
		var heap = new Heap(this.compare);
		heap.init(list);
		return heap.peek();
	};
	return Heap;
})();
typeof DataView.prototype.getBigUint64 === "function" && DataView.prototype.getBigUint64;
//#endregion
//#region node_modules/@mcap/core/dist/esm/src/constants.js
const MCAP_MAGIC = Object.freeze([
	137,
	77,
	67,
	65,
	80,
	48,
	13,
	10
]);
var Opcode;
(function(Opcode) {
	Opcode[Opcode["MIN"] = 1] = "MIN";
	Opcode[Opcode["HEADER"] = 1] = "HEADER";
	Opcode[Opcode["FOOTER"] = 2] = "FOOTER";
	Opcode[Opcode["SCHEMA"] = 3] = "SCHEMA";
	Opcode[Opcode["CHANNEL"] = 4] = "CHANNEL";
	Opcode[Opcode["MESSAGE"] = 5] = "MESSAGE";
	Opcode[Opcode["CHUNK"] = 6] = "CHUNK";
	Opcode[Opcode["MESSAGE_INDEX"] = 7] = "MESSAGE_INDEX";
	Opcode[Opcode["CHUNK_INDEX"] = 8] = "CHUNK_INDEX";
	Opcode[Opcode["ATTACHMENT"] = 9] = "ATTACHMENT";
	Opcode[Opcode["ATTACHMENT_INDEX"] = 10] = "ATTACHMENT_INDEX";
	Opcode[Opcode["STATISTICS"] = 11] = "STATISTICS";
	Opcode[Opcode["METADATA"] = 12] = "METADATA";
	Opcode[Opcode["METADATA_INDEX"] = 13] = "METADATA_INDEX";
	Opcode[Opcode["SUMMARY_OFFSET"] = 14] = "SUMMARY_OFFSET";
	Opcode[Opcode["DATA_END"] = 15] = "DATA_END";
	Opcode[Opcode["MAX"] = 15] = "MAX";
})(Opcode || (Opcode = {}));
//#endregion
//#region node_modules/@mcap/core/dist/esm/src/BufferBuilder.js
const LITTLE_ENDIAN = true;
var BufferBuilder = class {
	constructor() {
		this.fullBuffer = new Uint8Array(4096);
		this.textEncoder = new TextEncoder();
		this.offset = 0;
		this.view = new DataView(this.fullBuffer.buffer);
	}
	get length() {
		return this.offset;
	}
	get buffer() {
		return this.fullBuffer.slice(0, this.offset);
	}
	bufferView(byteOffset, byteLength) {
		return new Uint8Array(this.fullBuffer.buffer, byteOffset, byteLength);
	}
	int8(value) {
		this.ensureAdditionalCapacity(1);
		this.view.setInt8(this.offset, value);
		this.offset += 1;
		return this;
	}
	uint8(value) {
		this.ensureAdditionalCapacity(1);
		this.view.setUint8(this.offset, value);
		this.offset += 1;
		return this;
	}
	int16(value) {
		this.ensureAdditionalCapacity(2);
		this.view.setInt16(this.offset, value, LITTLE_ENDIAN);
		this.offset += 2;
		return this;
	}
	uint16(value) {
		this.ensureAdditionalCapacity(2);
		this.view.setUint16(this.offset, value, LITTLE_ENDIAN);
		this.offset += 2;
		return this;
	}
	int32(value) {
		this.ensureAdditionalCapacity(4);
		this.view.setInt32(this.offset, value, LITTLE_ENDIAN);
		this.offset += 4;
		return this;
	}
	uint32(value) {
		this.ensureAdditionalCapacity(4);
		this.view.setUint32(this.offset, value, LITTLE_ENDIAN);
		this.offset += 4;
		return this;
	}
	int64(value) {
		this.ensureAdditionalCapacity(8);
		this.view.setBigInt64(this.offset, value, LITTLE_ENDIAN);
		this.offset += 8;
		return this;
	}
	uint64(value) {
		this.ensureAdditionalCapacity(8);
		this.view.setBigUint64(this.offset, value, LITTLE_ENDIAN);
		this.offset += 8;
		return this;
	}
	string(value) {
		const stringBytes = this.textEncoder.encode(value);
		this.ensureAdditionalCapacity(stringBytes.byteLength + 4);
		this.uint32(stringBytes.length);
		this.fullBuffer.set(stringBytes, this.offset);
		this.offset += stringBytes.length;
		return this;
	}
	bytes(buffer) {
		this.ensureAdditionalCapacity(buffer.byteLength);
		this.fullBuffer.set(buffer, this.offset);
		this.offset += buffer.length;
		return this;
	}
	tupleArray(write1, write2, array) {
		const sizeOffset = this.offset;
		this.uint32(0);
		for (const [key, value] of array) {
			write1.call(this, key);
			write2.call(this, value);
		}
		const currentOffset = this.offset;
		this.offset = sizeOffset;
		const byteLength = currentOffset - sizeOffset - 4;
		this.uint32(byteLength);
		this.offset = currentOffset;
		return this;
	}
	seek(offset) {
		this.ensureCapacity(offset);
		this.offset = offset;
		return this;
	}
	reset() {
		this.offset = 0;
		return this;
	}
	ensureAdditionalCapacity(capacity) {
		this.ensureCapacity(this.offset + capacity);
	}
	ensureCapacity(capacity) {
		if (capacity > this.fullBuffer.byteLength) {
			const newSize = Math.max(this.fullBuffer.byteLength * 1.5, capacity);
			const newBuffer = new Uint8Array(newSize);
			newBuffer.set(this.fullBuffer);
			this.fullBuffer = newBuffer;
			this.view = new DataView(this.fullBuffer.buffer);
		}
	}
};
//#endregion
//#region node_modules/@mcap/core/dist/esm/src/McapRecordBuilder.js
var McapRecordBuilder = class {
	constructor(options) {
		this.options = options;
		this.bufferBuilder = new BufferBuilder();
	}
	get length() {
		return this.bufferBuilder.length;
	}
	get buffer() {
		return this.bufferBuilder.buffer;
	}
	reset() {
		this.bufferBuilder.reset();
	}
	writeMagic() {
		this.bufferBuilder.bytes(new Uint8Array(MCAP_MAGIC));
	}
	writeHeader(header) {
		this.bufferBuilder.uint8(Opcode.HEADER);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).string(header.profile).string(header.library);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeFooter(footer) {
		this.bufferBuilder.uint8(Opcode.FOOTER).uint64(20n).uint64(footer.summaryStart).uint64(footer.summaryOffsetStart).uint32(footer.summaryCrc);
		return 20n;
	}
	writeSchema(schema) {
		this.bufferBuilder.uint8(Opcode.SCHEMA);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint16(schema.id).string(schema.name).string(schema.encoding).uint32(schema.data.byteLength).bytes(schema.data);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeChannel(info) {
		this.bufferBuilder.uint8(Opcode.CHANNEL);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint16(info.id).uint16(info.schemaId).string(info.topic).string(info.messageEncoding).tupleArray((key) => this.bufferBuilder.string(key), (value) => this.bufferBuilder.string(value), info.metadata);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeMessage(message) {
		this.bufferBuilder.uint8(Opcode.MESSAGE);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint16(message.channelId).uint32(message.sequence).uint64(message.logTime).uint64(message.publishTime).bytes(message.data);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
	}
	writeAttachment(attachment) {
		this.bufferBuilder.uint8(Opcode.ATTACHMENT);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n);
		const crcStartPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(attachment.logTime).uint64(attachment.createTime).string(attachment.name).string(attachment.mediaType).uint64(BigInt(attachment.data.byteLength)).bytes(attachment.data);
		this.bufferBuilder.uint32(crc32(this.bufferBuilder.bufferView(crcStartPosition, this.bufferBuilder.length - crcStartPosition)));
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeAttachmentIndex(attachmentIndex) {
		this.bufferBuilder.uint8(Opcode.ATTACHMENT_INDEX);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint64(attachmentIndex.offset).uint64(attachmentIndex.length).uint64(attachmentIndex.logTime).uint64(attachmentIndex.createTime).uint64(attachmentIndex.dataSize).string(attachmentIndex.name).string(attachmentIndex.mediaType);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeChunk(chunk) {
		this.bufferBuilder.uint8(Opcode.CHUNK);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint64(chunk.messageStartTime).uint64(chunk.messageEndTime).uint64(chunk.uncompressedSize).uint32(chunk.uncompressedCrc).string(chunk.compression).uint64(BigInt(chunk.records.byteLength)).bytes(chunk.records);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeChunkIndex(chunkIndex) {
		this.bufferBuilder.uint8(Opcode.CHUNK_INDEX);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint64(chunkIndex.messageStartTime).uint64(chunkIndex.messageEndTime).uint64(chunkIndex.chunkStartOffset).uint64(chunkIndex.chunkLength).uint32(chunkIndex.messageIndexOffsets.size * 10);
		for (const [channelId, offset] of chunkIndex.messageIndexOffsets) this.bufferBuilder.uint16(channelId).uint64(offset);
		this.bufferBuilder.uint64(chunkIndex.messageIndexLength).string(chunkIndex.compression).uint64(chunkIndex.compressedSize).uint64(chunkIndex.uncompressedSize);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeMessageIndex(messageIndex) {
		this.bufferBuilder.uint8(Opcode.MESSAGE_INDEX);
		const startPosition = this.bufferBuilder.length;
		const messageIndexRecordsByteLength = messageIndex.records.length * 16;
		this.bufferBuilder.uint64(0n).uint16(messageIndex.channelId).uint32(messageIndexRecordsByteLength);
		for (const record of messageIndex.records) this.bufferBuilder.uint64(record[0]).uint64(record[1]);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeMetadata(metadata) {
		this.bufferBuilder.uint8(Opcode.METADATA);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).string(metadata.name).tupleArray((key) => this.bufferBuilder.string(key), (value) => this.bufferBuilder.string(value), metadata.metadata);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeMetadataIndex(metadataIndex) {
		this.bufferBuilder.uint8(Opcode.METADATA_INDEX);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint64(metadataIndex.offset).uint64(metadataIndex.length).string(metadataIndex.name);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeSummaryOffset(summaryOffset) {
		this.bufferBuilder.uint8(Opcode.SUMMARY_OFFSET);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint8(summaryOffset.groupOpcode).uint64(summaryOffset.groupStart).uint64(summaryOffset.groupLength);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeStatistics(statistics) {
		this.bufferBuilder.uint8(Opcode.STATISTICS);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint64(statistics.messageCount).uint16(statistics.schemaCount).uint32(statistics.channelCount).uint32(statistics.attachmentCount).uint32(statistics.metadataCount).uint32(statistics.chunkCount).uint64(statistics.messageStartTime).uint64(statistics.messageEndTime).tupleArray((key) => this.bufferBuilder.uint16(key), (value) => this.bufferBuilder.uint64(value), statistics.channelMessageCounts);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
	writeDataEnd(dataEnd) {
		this.bufferBuilder.uint8(Opcode.DATA_END);
		const startPosition = this.bufferBuilder.length;
		this.bufferBuilder.uint64(0n).uint32(dataEnd.dataSectionCrc);
		if (this.options?.padRecords === true) this.bufferBuilder.uint8(1).uint8(255).uint8(255);
		const endPosition = this.bufferBuilder.length;
		this.bufferBuilder.seek(startPosition).uint64(BigInt(endPosition - startPosition - 8)).seek(endPosition);
		return BigInt(endPosition - startPosition + 1);
	}
};
//#endregion
//#region node_modules/@mcap/core/dist/esm/src/ChunkBuilder.js
var ChunkBuilder = class {
	constructor({ useMessageIndex = true }) {
		this.recordWriter = new McapRecordBuilder();
		this.totalMessageCount = 0;
		this.messageStartTime = 0n;
		this.messageEndTime = 0n;
		if (useMessageIndex) this.messageIndices = /* @__PURE__ */ new Map();
	}
	get numMessages() {
		return this.totalMessageCount;
	}
	get buffer() {
		return this.recordWriter.buffer;
	}
	get byteLength() {
		return this.recordWriter.length;
	}
	get indices() {
		if (this.messageIndices) return this.messageIndices.values();
		return [];
	}
	addSchema(schema) {
		this.recordWriter.writeSchema(schema);
	}
	addChannel(info) {
		if (this.messageIndices && !this.messageIndices.has(info.id)) this.messageIndices.set(info.id, {
			channelId: info.id,
			records: []
		});
		this.recordWriter.writeChannel(info);
	}
	addMessage(message) {
		if (this.totalMessageCount === 0 || message.logTime < this.messageStartTime) this.messageStartTime = message.logTime;
		if (this.totalMessageCount === 0 || message.logTime > this.messageEndTime) this.messageEndTime = message.logTime;
		if (this.messageIndices) {
			let messageIndex = this.messageIndices.get(message.channelId);
			if (!messageIndex) {
				messageIndex = {
					channelId: message.channelId,
					records: []
				};
				this.messageIndices.set(message.channelId, messageIndex);
			}
			messageIndex.records.push([message.logTime, BigInt(this.recordWriter.length)]);
		}
		this.totalMessageCount += 1;
		this.recordWriter.writeMessage(message);
	}
	reset() {
		this.messageStartTime = 0n;
		this.messageEndTime = 0n;
		this.totalMessageCount = 0;
		this.messageIndices?.clear();
		this.recordWriter.reset();
	}
};
//#endregion
//#region node_modules/@mcap/core/dist/esm/src/McapWriter.js
var McapWriter = class {
	constructor(options) {
		this.nextChannelId = 0;
		this.nextSchemaId = 1;
		this.recordWriter = new McapRecordBuilder();
		this.schemas = /* @__PURE__ */ new Map();
		this.channels = /* @__PURE__ */ new Map();
		this.writtenSchemaIds = /* @__PURE__ */ new Set();
		this.writtenChannelIds = /* @__PURE__ */ new Set();
		this.dataSectionCrc = crc32Init();
		const { writable, useStatistics = true, useSummaryOffsets = true, useChunks = true, repeatSchemas = true, repeatChannels = true, useAttachmentIndex = true, useMetadataIndex = true, useMessageIndex = true, useChunkIndex = true, startChannelId = 0, chunkSize = 1024 * 1024, compressChunk } = options;
		this.writable = writable;
		this.useSummaryOffsets = useSummaryOffsets;
		if (useStatistics) this.statistics = {
			messageCount: 0n,
			schemaCount: 0,
			channelCount: 0,
			attachmentCount: 0,
			metadataCount: 0,
			chunkCount: 0,
			messageStartTime: 0n,
			messageEndTime: 0n,
			channelMessageCounts: /* @__PURE__ */ new Map()
		};
		if (useChunks) this.chunkBuilder = new ChunkBuilder({ useMessageIndex });
		this.repeatSchemas = repeatSchemas;
		this.repeatChannels = repeatChannels;
		if (useAttachmentIndex) this.attachmentIndices = [];
		if (useMetadataIndex) this.metadataIndices = [];
		if (useChunkIndex) this.chunkIndices = [];
		this.nextChannelId = startChannelId;
		this.chunkSize = chunkSize;
		this.compressChunk = compressChunk;
	}
	async start(header) {
		this.recordWriter.writeMagic();
		this.recordWriter.writeHeader(header);
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
	}
	async end() {
		await this.finalizeChunk();
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
		this.recordWriter.writeDataEnd({ dataSectionCrc: crc32Final(this.dataSectionCrc) });
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
		const summaryOffsets = [];
		const summaryStart = this.writable.position();
		let summaryCrc = crc32Init();
		if (this.repeatSchemas) {
			const schemaStart = this.writable.position();
			let schemaLength = 0n;
			for (const schema of this.schemas.values()) schemaLength += this.recordWriter.writeSchema(schema);
			summaryOffsets.push({
				groupOpcode: Opcode.SCHEMA,
				groupStart: schemaStart,
				groupLength: schemaLength
			});
		}
		if (this.repeatChannels) {
			summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
			await this.writable.write(this.recordWriter.buffer);
			this.recordWriter.reset();
			const channelStart = this.writable.position();
			let channelLength = 0n;
			for (const channel of this.channels.values()) channelLength += this.recordWriter.writeChannel(channel);
			summaryOffsets.push({
				groupOpcode: Opcode.CHANNEL,
				groupStart: channelStart,
				groupLength: channelLength
			});
		}
		if (this.statistics) {
			summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
			await this.writable.write(this.recordWriter.buffer);
			this.recordWriter.reset();
			const statisticsStart = this.writable.position();
			const statisticsLength = this.recordWriter.writeStatistics(this.statistics);
			summaryOffsets.push({
				groupOpcode: Opcode.STATISTICS,
				groupStart: statisticsStart,
				groupLength: statisticsLength
			});
		}
		summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
		if (this.metadataIndices) {
			summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
			await this.writable.write(this.recordWriter.buffer);
			this.recordWriter.reset();
			const metadataIndexStart = this.writable.position();
			let metadataIndexLength = 0n;
			for (const metadataIndex of this.metadataIndices) metadataIndexLength += this.recordWriter.writeMetadataIndex(metadataIndex);
			summaryOffsets.push({
				groupOpcode: Opcode.METADATA_INDEX,
				groupStart: metadataIndexStart,
				groupLength: metadataIndexLength
			});
		}
		if (this.attachmentIndices) {
			summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
			await this.writable.write(this.recordWriter.buffer);
			this.recordWriter.reset();
			const attachmentIndexStart = this.writable.position();
			let attachmentIndexLength = 0n;
			for (const attachmentIndex of this.attachmentIndices) attachmentIndexLength += this.recordWriter.writeAttachmentIndex(attachmentIndex);
			summaryOffsets.push({
				groupOpcode: Opcode.ATTACHMENT_INDEX,
				groupStart: attachmentIndexStart,
				groupLength: attachmentIndexLength
			});
		}
		if (this.chunkIndices) {
			summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
			await this.writable.write(this.recordWriter.buffer);
			this.recordWriter.reset();
			const chunkIndexStart = this.writable.position();
			let chunkIndexLength = 0n;
			for (const chunkIndex of this.chunkIndices) chunkIndexLength += this.recordWriter.writeChunkIndex(chunkIndex);
			summaryOffsets.push({
				groupOpcode: Opcode.CHUNK_INDEX,
				groupStart: chunkIndexStart,
				groupLength: chunkIndexLength
			});
		}
		summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
		const summaryOffsetStart = this.writable.position();
		const summaryLength = summaryOffsetStart - summaryStart;
		if (this.useSummaryOffsets) {
			for (const summaryOffset of summaryOffsets) if (summaryOffset.groupLength !== 0n) this.recordWriter.writeSummaryOffset(summaryOffset);
		}
		summaryCrc = crc32Update(summaryCrc, this.recordWriter.buffer);
		const footer = {
			summaryStart: summaryLength === 0n ? 0n : summaryStart,
			summaryOffsetStart: this.useSummaryOffsets ? summaryOffsetStart : 0n,
			summaryCrc: 0
		};
		const tempBuffer = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(25));
		tempBuffer.setUint8(0, Opcode.FOOTER);
		tempBuffer.setBigUint64(1, 20n, true);
		tempBuffer.setBigUint64(9, footer.summaryStart, true);
		tempBuffer.setBigUint64(17, footer.summaryOffsetStart, true);
		summaryCrc = crc32Update(summaryCrc, tempBuffer);
		footer.summaryCrc = crc32Final(summaryCrc);
		this.recordWriter.writeFooter(footer);
		this.recordWriter.writeMagic();
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
	}
	async registerSchema(info) {
		const id = this.nextSchemaId++;
		this.schemas.set(id, {
			...info,
			id
		});
		if (this.statistics) ++this.statistics.schemaCount;
		return id;
	}
	async registerChannel(info) {
		const id = this.nextChannelId++;
		this.channels.set(id, {
			...info,
			id
		});
		if (this.statistics) ++this.statistics.channelCount;
		return id;
	}
	async addMessage(message) {
		if (this.statistics) {
			if (this.statistics.messageCount === 0n) {
				this.statistics.messageStartTime = message.logTime;
				this.statistics.messageEndTime = message.logTime;
			} else {
				if (message.logTime < this.statistics.messageStartTime) this.statistics.messageStartTime = message.logTime;
				if (message.logTime > this.statistics.messageEndTime) this.statistics.messageEndTime = message.logTime;
			}
			this.statistics.channelMessageCounts.set(message.channelId, (this.statistics.channelMessageCounts.get(message.channelId) ?? 0n) + 1n);
			++this.statistics.messageCount;
		}
		if (!this.writtenChannelIds.has(message.channelId)) {
			const channel = this.channels.get(message.channelId);
			if (!channel) throw new Error(`McapWriter#addMessage failed: missing channel for id ${message.channelId}`);
			if (channel.schemaId !== 0 && !this.writtenSchemaIds.has(channel.schemaId)) {
				const schema = this.schemas.get(channel.schemaId);
				if (!schema) throw new Error(`McapWriter#addMessage failed: missing schema for id ${channel.schemaId}`);
				if (this.chunkBuilder) this.chunkBuilder.addSchema(schema);
				else this.recordWriter.writeSchema(schema);
				this.writtenSchemaIds.add(channel.schemaId);
			}
			if (this.chunkBuilder) this.chunkBuilder.addChannel(channel);
			else this.recordWriter.writeChannel(channel);
			this.writtenChannelIds.add(message.channelId);
		}
		if (this.chunkBuilder) this.chunkBuilder.addMessage(message);
		else this.recordWriter.writeMessage(message);
		if (this.chunkBuilder && this.chunkBuilder.byteLength > this.chunkSize) await this.finalizeChunk();
	}
	async addAttachment(attachment) {
		const length = this.recordWriter.writeAttachment(attachment);
		if (this.statistics) ++this.statistics.attachmentCount;
		if (this.attachmentIndices) {
			const offset = this.writable.position();
			this.attachmentIndices.push({
				logTime: attachment.logTime,
				createTime: attachment.createTime,
				name: attachment.name,
				mediaType: attachment.mediaType,
				offset,
				dataSize: BigInt(attachment.data.byteLength),
				length
			});
		}
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
	}
	async addMetadata(metadata) {
		const recordSize = this.recordWriter.writeMetadata(metadata);
		if (this.statistics) ++this.statistics.metadataCount;
		if (this.metadataIndices) {
			const offset = this.writable.position();
			this.metadataIndices.push({
				name: metadata.name,
				offset,
				length: recordSize
			});
		}
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
	}
	async finalizeChunk() {
		if (!this.chunkBuilder || this.chunkBuilder.numMessages === 0) return;
		if (this.statistics) ++this.statistics.chunkCount;
		const chunkData = this.chunkBuilder.buffer;
		const uncompressedSize = BigInt(chunkData.length);
		const uncompressedCrc = crc32(chunkData);
		let compression = "";
		let compressedData = chunkData;
		if (this.compressChunk) ({compression, compressedData} = this.compressChunk(chunkData));
		const chunkRecord = {
			messageStartTime: this.chunkBuilder.messageStartTime,
			messageEndTime: this.chunkBuilder.messageEndTime,
			uncompressedSize,
			uncompressedCrc,
			compression,
			records: compressedData
		};
		const chunkStartOffset = this.writable.position();
		const chunkLength = this.recordWriter.writeChunk(chunkRecord);
		const messageIndexOffsets = this.chunkIndices ? /* @__PURE__ */ new Map() : void 0;
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
		const messageIndexStart = this.writable.position();
		let messageIndexLength = 0n;
		for (const messageIndex of this.chunkBuilder.indices) {
			messageIndexOffsets?.set(messageIndex.channelId, messageIndexStart + messageIndexLength);
			messageIndexLength += this.recordWriter.writeMessageIndex(messageIndex);
		}
		if (this.chunkIndices) this.chunkIndices.push({
			messageStartTime: chunkRecord.messageStartTime,
			messageEndTime: chunkRecord.messageEndTime,
			chunkStartOffset,
			chunkLength,
			messageIndexOffsets,
			messageIndexLength,
			compression: chunkRecord.compression,
			compressedSize: BigInt(chunkRecord.records.byteLength),
			uncompressedSize: chunkRecord.uncompressedSize
		});
		this.chunkBuilder.reset();
		this.dataSectionCrc = crc32Update(this.dataSectionCrc, this.recordWriter.buffer);
		await this.writable.write(this.recordWriter.buffer);
		this.recordWriter.reset();
	}
};
//#endregion
//#region src/hub/dataSources/wpilog/WPILOGEncoder.ts
var WPILOGEncoderRecord = class WPILOGEncoderRecord {
	entry;
	timestamp;
	data;
	constructor(entry, timestamp, data) {
		this.entry = entry;
		this.timestamp = timestamp;
		this.data = data;
	}
	static makeControlStart(timestamp, startRecordData) {
		let encodedName = TEXT_ENCODER.encode(startRecordData.name);
		let encodedType = TEXT_ENCODER.encode(startRecordData.type);
		let encodedMetadata = TEXT_ENCODER.encode(startRecordData.metadata);
		let data = new Uint8Array(9 + encodedName.length + 4 + encodedType.length + 4 + encodedMetadata.length);
		let dataView = new DataView(data.buffer);
		data[0] = 0;
		dataView.setUint32(1, startRecordData.entry, true);
		dataView.setUint32(5, encodedName.length, true);
		data.set(encodedName, 9);
		dataView.setUint32(9 + encodedName.length, encodedType.length, true);
		data.set(encodedType, 9 + encodedName.length + 4);
		dataView.setUint32(9 + encodedName.length + 4 + encodedType.length, encodedMetadata.length, true);
		data.set(encodedMetadata, 9 + encodedName.length + 4 + encodedType.length + 4);
		return new WPILOGEncoderRecord(0, timestamp, data);
	}
	static makeControlFinish(timestamp, entry) {
		let data = new Uint8Array(5);
		data[0] = 1;
		new DataView(data.buffer).setUint32(1, entry, true);
		return new WPILOGEncoderRecord(0, timestamp, data);
	}
	static makeControlSetMetadata(timestamp, metadataRecordData) {
		let encodedMetadata = TEXT_ENCODER.encode(metadataRecordData.metadata);
		let data = new Uint8Array(9 + encodedMetadata.length);
		let dataView = new DataView(data.buffer);
		data[0] = 2;
		dataView.setUint32(1, metadataRecordData.entry, true);
		data.set(encodedMetadata, 5);
		return new WPILOGEncoderRecord(0, timestamp, data);
	}
	static makeRaw(entry, timestamp, value) {
		return new WPILOGEncoderRecord(entry, timestamp, value);
	}
	static makeBoolean(entry, timestamp, value) {
		let data = new Uint8Array(1);
		data[0] = value ? 1 : 0;
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeInteger(entry, timestamp, value) {
		let data = new Uint8Array(8);
		new DataView(data.buffer).setBigInt64(0, BigInt(value), true);
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeFloat(entry, timestamp, value) {
		let data = new Uint8Array(4);
		new DataView(data.buffer).setFloat32(0, value, true);
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeDouble(entry, timestamp, value) {
		let data = new Uint8Array(8);
		new DataView(data.buffer).setFloat64(0, value, true);
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeString(entry, timestamp, value) {
		return new WPILOGEncoderRecord(entry, timestamp, TEXT_ENCODER.encode(value));
	}
	static makeBooleanArray(entry, timestamp, value) {
		let data = new Uint8Array(value.length);
		value.forEach((item, index) => {
			data[index] = item ? 1 : 0;
		});
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeIntegerArray(entry, timestamp, value) {
		let data = new Uint8Array(value.length * 8);
		value.forEach((item, index) => {
			new DataView(data.buffer, index * 8).setBigInt64(0, BigInt(item), true);
		});
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeFloatArray(entry, timestamp, value) {
		let data = new Uint8Array(value.length * 4);
		value.forEach((item, index) => {
			new DataView(data.buffer, index * 4).setFloat32(0, item, true);
		});
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeDoubleArray(entry, timestamp, value) {
		let data = new Uint8Array(value.length * 8);
		value.forEach((item, index) => {
			new DataView(data.buffer, index * 8).setFloat64(0, item, true);
		});
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	static makeStringArray(entry, timestamp, value) {
		let encodedStrings = value.map((item) => TEXT_ENCODER.encode(item));
		let data = new Uint8Array(4 + value.length * 4 + encodedStrings.reduce((previous, current) => previous + current.length, 0));
		new DataView(data.buffer).setUint32(0, encodedStrings.length, true);
		let position = 4;
		encodedStrings.forEach((item) => {
			new DataView(data.buffer, position).setUint32(0, item.length, true);
			data.set(item, position + 4);
			position += 4 + item.length;
		});
		return new WPILOGEncoderRecord(entry, timestamp, data);
	}
	encodeInteger(int) {
		let array = new Uint8Array(8);
		new DataView(array.buffer).setBigInt64(0, BigInt(Math.floor(int)), true);
		for (let i = 7; i > 0; i--) if (array[i] !== 0) return array.slice(0, i + 1);
		return array.slice(0, 1);
	}
	getTimestamp() {
		return this.timestamp;
	}
	getEncoded() {
		let entryData = this.encodeInteger(this.entry);
		let payloadSizeData = this.encodeInteger(this.data.length);
		let timestampData = this.encodeInteger(this.timestamp);
		let lengthBitfield = 0;
		lengthBitfield |= entryData.length - 1 & 3;
		lengthBitfield |= (payloadSizeData.length - 1 & 3) << 2;
		lengthBitfield |= (timestampData.length - 1 & 7) << 4;
		let array = new Uint8Array(1 + entryData.length + payloadSizeData.length + timestampData.length + this.data.length);
		array[0] = lengthBitfield;
		array.set(entryData, 1);
		array.set(payloadSizeData, 1 + entryData.length);
		array.set(timestampData, 1 + entryData.length + payloadSizeData.length);
		array.set(this.data, 1 + entryData.length + payloadSizeData.length + timestampData.length);
		return array;
	}
};
var WPILOGEncoder = class {
	extraHeader;
	records = [];
	constructor(extraHeader) {
		this.extraHeader = extraHeader;
	}
	add(record) {
		this.records.push(record);
	}
	getEncoded(sortByTimestamp = false) {
		let encodedRecords = (sortByTimestamp ? this.records.sort((a, b) => a.getTimestamp() - b.getTimestamp()) : this.records).map((record) => record.getEncoded());
		let totalRecordLength = encodedRecords.reduce((previous, current) => previous + current.length, 0);
		let encodedHeader = TEXT_ENCODER.encode(HEADER_STRING);
		let encodedExtraHeader = TEXT_ENCODER.encode(this.extraHeader);
		let data = new Uint8Array(encodedHeader.length + 2 + 4 + encodedExtraHeader.length + totalRecordLength);
		let dataView = new DataView(data.buffer, 0);
		data.set(encodedHeader, 0);
		dataView.setUint16(encodedHeader.length, 256, true);
		dataView.setUint32(encodedHeader.length + 2, encodedExtraHeader.length, true);
		data.set(encodedExtraHeader, encodedHeader.length + 2 + 4);
		let position = encodedHeader.length + 2 + 4 + encodedExtraHeader.length;
		encodedRecords.forEach((encodedRecord) => {
			data.set(encodedRecord, position);
			position += encodedRecord.length;
		});
		return data;
	}
};
//#endregion
//#region src/hub/exportWorker.ts
self.onmessage = async (event) => {
	self.onmessage = null;
	let { id, payload } = event.data;
	function resolve(result) {
		self.postMessage({
			id,
			payload: result
		});
	}
	function progress(percent) {
		self.postMessage({
			id,
			progress: percent
		});
	}
	function reject() {
		self.postMessage({ id });
	}
	try {
		let options = payload.options;
		let log = Log.fromSerialized(payload.log);
		let fields = [];
		let processTree = (data) => {
			Object.keys(data).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })).forEach((key) => {
				if (data[key].fullKey !== null) fields.push(data[key].fullKey);
				if (Object.keys(data[key].children).length > 0) processTree(data[key].children);
			});
		};
		processTree(log.getFieldTree(options.includeGenerated));
		fields = fields.filter((field) => log.getType(field) !== LoggableType_default.Empty);
		fields = filterFieldByPrefixes(fields, options.prefixes, options.format === "wpilog");
		let timestamps = void 0;
		switch (options.samplingMode) {
			case "fixed":
				let samplingPeriodSecs = options.samplingPeriod / 1e3;
				let range = log.getTimestampRange();
				timestamps = [];
				for (let timestamp = range[0]; timestamp <= range[1]; timestamp += samplingPeriodSecs) timestamps.push(cleanFloat(timestamp));
				break;
			case "akit":
				let timestampField = log.getFieldKeys().find((key) => AKIT_TIMESTAMP_KEYS.includes(key));
				if (timestampField === void 0) {
					reject();
					return;
				}
				let timestampData = log.getNumber(timestampField, -Infinity, Infinity);
				if (timestampData === void 0) {
					reject();
					return;
				}
				timestamps = timestampData.timestamps;
				break;
		}
		switch (options.format) {
			case "csv-table":
				resolve(generateCsvTable(log, fields, progress, timestamps));
				break;
			case "csv-list":
				resolve(generateCsvList(log, fields, progress, timestamps));
				break;
			case "wpilog":
				resolve(generateWPILOG(log, fields, progress, timestamps));
				break;
			case "mcap":
				resolve(await generateMCAP(log, fields, progress, timestamps));
				break;
		}
	} catch {
		reject();
	}
};
function generateCsvTable(log, fields, progress, timestamps) {
	if (timestamps === void 0) timestamps = log.getTimestamps(fields);
	let data = [["Timestamp"]];
	timestamps.forEach((timestamp) => {
		data.push([timestamp.toString()]);
	});
	fields.forEach((field, fieldIndex) => {
		data[0].push(field);
		let fieldData = log.getRange(field, -Infinity, Infinity);
		let fieldType = log.getType(field);
		let nextIndex = 0;
		timestamps.forEach((timestamp, timestampIndex) => {
			if (fieldData === void 0 || fieldType === null) return;
			nextIndex = upperBound(fieldData.timestamps, timestamp, nextIndex);
			let value = null;
			if (nextIndex !== 0) value = fieldData.values[nextIndex - 1];
			data[timestampIndex + 1].push(getLogValueText(value, fieldType).replaceAll(",", ";"));
			progress((fieldIndex + timestampIndex / timestamps.length) / fields.length);
		});
	});
	let text = data.map((x) => x.join(",")).join("\n");
	progress(1);
	return text;
}
function generateCsvList(log, fields, progress, timestamps) {
	let rows = [];
	fields.forEach((field, fieldIndex) => {
		let fieldData = log.getRange(field, -Infinity, Infinity);
		let fieldType = log.getType(field);
		if (fieldData === void 0) return;
		let addValue = (timestamp, value) => {
			if (fieldType === null) return;
			rows.push([
				timestamp,
				field,
				getLogValueText(value, fieldType).replaceAll(",", ";")
			]);
		};
		if (timestamps === void 0) fieldData.values.forEach((value, valueIndex) => {
			if (fieldData === void 0) return;
			addValue(fieldData.timestamps[valueIndex], value);
			progress((fieldIndex + valueIndex / fieldData.values.length) / fields.length);
		});
		else {
			let nextIndex = 0;
			timestamps.forEach((timestamp, timestampIndex) => {
				if (fieldData === void 0) return;
				nextIndex = upperBound(fieldData.timestamps, timestamp, nextIndex);
				let value = null;
				if (nextIndex !== 0) value = fieldData.values[nextIndex - 1];
				addValue(timestamp, value);
				progress((fieldIndex + timestampIndex / timestamps.length) / fields.length);
			});
		}
	});
	rows.sort((a, b) => a[0] - b[0]);
	rows.splice(0, 0, [
		"Timestamp",
		"Key",
		"Value"
	]);
	let text = rows.map((x) => x.join(",")).join("\n");
	progress(1);
	return text;
}
function generateWPILOG(log, fields, progress, timestamps) {
	let encoder = new WPILOGEncoder("SolversScope");
	fields.forEach((field, fieldIndex) => {
		let fieldData = log.getRange(field, -Infinity, Infinity);
		let fieldType = log.getType(field);
		let wpilibType = log.getWpilibType(field);
		let metadata = log.getMetadataString(field);
		if (fieldData === void 0 || fieldType === void 0) return;
		let entryId = fieldIndex + 1;
		let typeStr = "";
		switch (fieldType) {
			case LoggableType_default.Raw:
				typeStr = "raw";
				break;
			case LoggableType_default.Boolean:
				typeStr = "boolean";
				break;
			case LoggableType_default.Number:
				typeStr = "double";
				break;
			case LoggableType_default.String:
				typeStr = "string";
				break;
			case LoggableType_default.BooleanArray:
				typeStr = "boolean[]";
				break;
			case LoggableType_default.NumberArray:
				typeStr = "double[]";
				break;
			case LoggableType_default.StringArray:
				typeStr = "string[]";
				break;
		}
		if (wpilibType !== null) {
			typeStr = wpilibType;
			if (typeStr === "int") typeStr = "int64";
			if (typeStr === "int[]") typeStr = "int64[]";
		}
		if (metadata === "") metadata = JSON.stringify({ exporter: "SolversScope" });
		else try {
			let metadataParsed = JSON.parse(metadata);
			metadataParsed.exporter = "SolversScope";
			metadata = JSON.stringify(metadataParsed);
		} catch {}
		let startTimestamp = fieldData.timestamps.length > 0 ? fieldData.timestamps[0] : 0;
		encoder.add(WPILOGEncoderRecord.makeControlStart(startTimestamp * 1e6, {
			entry: entryId,
			name: field,
			type: typeStr,
			metadata
		}));
		let addValue = (timestamp, value) => {
			let timestampMicros = timestamp * 1e6;
			switch (typeStr) {
				case "boolean":
					encoder.add(WPILOGEncoderRecord.makeBoolean(entryId, timestampMicros, value));
					break;
				case "int64":
					encoder.add(WPILOGEncoderRecord.makeInteger(entryId, timestampMicros, value));
					break;
				case "float":
					encoder.add(WPILOGEncoderRecord.makeFloat(entryId, timestampMicros, value));
					break;
				case "double":
					encoder.add(WPILOGEncoderRecord.makeDouble(entryId, timestampMicros, value));
					break;
				case "string":
				case "json":
					encoder.add(WPILOGEncoderRecord.makeString(entryId, timestampMicros, value));
					break;
				case "boolean[]":
					encoder.add(WPILOGEncoderRecord.makeBooleanArray(entryId, timestampMicros, value));
					break;
				case "int64[]":
					encoder.add(WPILOGEncoderRecord.makeIntegerArray(entryId, timestampMicros, value));
					break;
				case "float[]":
					encoder.add(WPILOGEncoderRecord.makeFloatArray(entryId, timestampMicros, value));
					break;
				case "double[]":
					encoder.add(WPILOGEncoderRecord.makeDoubleArray(entryId, timestampMicros, value));
					break;
				case "string[]":
					encoder.add(WPILOGEncoderRecord.makeStringArray(entryId, timestampMicros, value));
					break;
				default:
					encoder.add(WPILOGEncoderRecord.makeRaw(entryId, timestampMicros, value));
					break;
			}
		};
		if (timestamps === void 0) fieldData.values.forEach((value, valueIndex) => {
			if (fieldData === void 0 || typeStr === "") return;
			addValue(fieldData.timestamps[valueIndex], value);
			progress((fieldIndex + valueIndex / fieldData.values.length) / fields.length);
		});
		else {
			let nextIndex = 0;
			timestamps.forEach((timestamp, timestampIndex) => {
				if (fieldData === void 0) return;
				nextIndex = upperBound(fieldData.timestamps, timestamp, nextIndex);
				if (nextIndex !== 0) addValue(timestamp, fieldData.values[nextIndex - 1]);
				progress((fieldIndex + timestampIndex / timestamps.length) / fields.length);
			});
		}
	});
	progress(1);
	return encoder.getEncoded(true);
}
async function generateMCAP(log, fields, progress, timestamps) {
	const textEncoder = new TextEncoder();
	let logBuffer = new TempBuffer();
	const writer = new McapWriter({ writable: logBuffer });
	await writer.start({
		library: "SolversScope",
		profile: ""
	});
	let getSingleSchema = async (type) => {
		return await writer.registerSchema({
			name: type,
			encoding: "jsonschema",
			data: textEncoder.encode(JSON.stringify({
				type: "object",
				properties: { value: { type } }
			}))
		});
	};
	let getArraySchema = async (type) => {
		return await writer.registerSchema({
			name: type + "[]",
			encoding: "jsonschema",
			data: textEncoder.encode(JSON.stringify({
				type: "object",
				properties: { value: {
					type: "array",
					items: { type }
				} }
			}))
		});
	};
	let schemaIds = /* @__PURE__ */ new Map();
	schemaIds.set(LoggableType_default.Boolean, await getSingleSchema("boolean"));
	schemaIds.set(LoggableType_default.Number, await getSingleSchema("number"));
	schemaIds.set(LoggableType_default.String, await getSingleSchema("string"));
	schemaIds.set(LoggableType_default.BooleanArray, await getArraySchema("boolean"));
	schemaIds.set(LoggableType_default.NumberArray, await getArraySchema("number"));
	schemaIds.set(LoggableType_default.BooleanArray, await getArraySchema("string"));
	let filteredFields = fields.filter((field) => {
		let type = log.getType(field);
		return type !== null && schemaIds.has(type);
	});
	for (let fieldIndex = 0; fieldIndex < fields.length; fieldIndex++) {
		let field = filteredFields[fieldIndex];
		let fieldData = log.getRange(field, -Infinity, Infinity);
		let fieldType = log.getType(field);
		if (fieldData === void 0 || fieldType === null) continue;
		let channelId = await writer.registerChannel({
			messageEncoding: "json",
			metadata: /* @__PURE__ */ new Map(),
			schemaId: schemaIds.get(fieldType),
			topic: field
		});
		let addValue = async (timestamp, value, sequence) => {
			let timestampNanos = BigInt(Math.round(timestamp * 1e9));
			let valueStr = textEncoder.encode(JSON.stringify({ value }));
			await writer.addMessage({
				channelId,
				data: valueStr,
				logTime: timestampNanos,
				publishTime: timestampNanos,
				sequence
			});
		};
		if (timestamps === void 0) for (let i = 0; i < fieldData.timestamps.length; i++) {
			await addValue(fieldData.timestamps[i], fieldData.values[i], i);
			progress((fieldIndex + i / fieldData.values.length) / filteredFields.length);
		}
		else {
			let nextIndex = 0;
			for (let i = 0; i < timestamps.length; i++) {
				let timestamp = timestamps[i];
				nextIndex = upperBound(fieldData.timestamps, timestamp, nextIndex);
				if (nextIndex !== 0) addValue(timestamp, fieldData.values[nextIndex - 1], i);
				progress((fieldIndex + i / timestamps.length) / fields.length);
			}
		}
	}
	await writer.end();
	return logBuffer.get();
}
var TempBuffer = class {
	#buffer = /* @__PURE__ */ new ArrayBuffer(1024);
	#size = 0;
	position() {
		return BigInt(this.#size);
	}
	async write(data) {
		if (this.#size + data.byteLength > this.#buffer.byteLength) {
			const newBuffer = new ArrayBuffer(this.#size + data.byteLength);
			new Uint8Array(newBuffer).set(new Uint8Array(this.#buffer));
			this.#buffer = newBuffer;
		}
		new Uint8Array(this.#buffer, this.#size).set(data);
		this.#size += data.byteLength;
	}
	async size() {
		return BigInt(this.#size);
	}
	async read(offset, size) {
		if (offset < 0n || offset + size > BigInt(this.#buffer.byteLength)) throw new Error("read out of range");
		return new Uint8Array(this.#buffer, Number(offset), Number(size));
	}
	get() {
		return new Uint8Array(this.#buffer, 0, this.#size);
	}
};
//#endregion
