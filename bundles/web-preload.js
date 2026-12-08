// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
(function() {
	//#region web/src/host/localNetwork.ts
	const RANK = {
		public: 0,
		local: 1,
		loopback: 2
	};
	const LOCAL_SUFFIXES = [
		".local",
		".lan",
		".home",
		".home.arpa",
		".internal",
		".localdomain"
	];
	function addressSpace(host) {
		let name = host.trim().toLowerCase();
		if (name.startsWith("[") && name.endsWith("]")) name = name.slice(1, -1);
		if (name.endsWith(".")) name = name.slice(0, -1);
		if (name === "localhost" || name.endsWith(".localhost")) return "loopback";
		const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(name);
		if (v4 !== null) {
			const a = Number(v4[1]);
			const b = Number(v4[2]);
			if (a === 127) return "loopback";
			if (a === 10 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 169 && b === 254) return "local";
			return "public";
		}
		if (name.includes(":")) {
			if (name === "::1") return "loopback";
			const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(name);
			if (mapped !== null) return addressSpace(mapped[1]);
			if (/^f[cd]/.test(name) || /^fe[89ab]/.test(name)) return "local";
			return "public";
		}
		if (!name.includes(".") || LOCAL_SUFFIXES.some((suffix) => name.endsWith(suffix))) return "local";
		return "public";
	}
	function needsPermission(host) {
		if (location.protocol !== "https:") return false;
		return RANK[addressSpace(host)] > RANK[addressSpace(location.hostname)];
	}
	const PERMISSION_NAMES = {
		local: ["local-network", "local-network-access"],
		loopback: ["loopback-network", "local-network-access"]
	};
	async function queryPermission(host) {
		const space = addressSpace(host);
		if (space === "public" || !navigator.permissions?.query) return null;
		for (const name of PERMISSION_NAMES[space]) try {
			return await navigator.permissions.query({ name });
		} catch {}
		return null;
	}
	//#endregion
	//#region web/src/host/storageKeys.ts
	const PREFS_STORAGE_KEY = "SolversScopeWeb/prefs";
	const THEME_STORAGE_KEY = "SolversScopeWeb/theme";
	//#endregion
	//#region web/src/preload.ts
	const IS_WINDOWS = /Windows/i.test(navigator.userAgent);
	function findHost() {
		let current = window;
		for (let depth = 0; depth < 8 && current !== null; depth++) {
			try {
				if (current.__solversScopeHost) return current.__solversScopeHost;
			} catch {
				return null;
			}
			let next = null;
			try {
				next = current.parent !== current ? current.parent : current.opener;
			} catch {
				next = null;
			}
			current = next;
		}
		return null;
	}
	window.electron = { getFilePath(file) {
		const host = findHost();
		if (host === null) return file.name;
		return host.registerFile(file);
	} };
	window.addEventListener("message", (event) => {
		if (event.data !== "port") return;
		const fromParent = window.parent !== window && event.source === window.parent;
		const fromOpener = window.opener !== null && event.source === window.opener;
		if (event.origin !== location.origin || !(fromParent || fromOpener)) {
			event.stopImmediatePropagation();
			console.warn("[SolversScope] Ignored a connection request from " + (event.origin || "an unknown page"));
		}
	}, true);
	const TRUE_QUERY = "(min-width: 0px)";
	const FALSE_QUERY = "(min-width: 100000px) and (max-width: 1px)";
	const COLOR_SCHEME_PATTERN = /\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/gi;
	function readThemePreference() {
		try {
			const direct = localStorage.getItem(THEME_STORAGE_KEY);
			if (direct !== null) return direct;
			const prefs = localStorage.getItem(PREFS_STORAGE_KEY);
			if (prefs !== null) return JSON.parse(prefs).theme ?? "system";
		} catch {}
		return "system";
	}
	let forcedScheme = readThemePreference() === "light" ? "light" : "dark";
	function substituteQuery(query) {
		return query.replace(COLOR_SCHEME_PATTERN, (_all, scheme) => scheme.toLowerCase() === forcedScheme ? TRUE_QUERY : FALSE_QUERY);
	}
	const originalMediaText = /* @__PURE__ */ new WeakMap();
	function rewriteRules(rules) {
		for (const rule of Array.from(rules)) {
			if (rule instanceof CSSMediaRule) {
				let original = originalMediaText.get(rule);
				if (original === void 0 && /prefers-color-scheme/i.test(rule.media.mediaText)) {
					original = rule.media.mediaText;
					originalMediaText.set(rule, original);
				}
				if (original !== void 0) {
					const replaced = substituteQuery(original);
					if (rule.media.mediaText !== replaced) rule.media.mediaText = replaced;
				}
			}
			if (rule instanceof CSSImportRule && rule.styleSheet) rewriteSheet(rule.styleSheet);
			else if ("cssRules" in rule) rewriteRules(rule.cssRules);
		}
	}
	function rewriteSheet(sheet) {
		try {
			rewriteRules(sheet.cssRules);
		} catch {}
	}
	function applyTheme() {
		for (const sheet of Array.from(document.styleSheets)) rewriteSheet(sheet);
		for (const sheet of document.adoptedStyleSheets ?? []) rewriteSheet(sheet);
		if (document.documentElement) document.documentElement.style.colorScheme = forcedScheme;
	}
	new MutationObserver((records) => {
		for (const record of records) record.addedNodes.forEach((node) => {
			if (node instanceof HTMLStyleElement && node.sheet) rewriteSheet(node.sheet);
			else if (node instanceof HTMLLinkElement && /stylesheet/i.test(node.rel)) {
				if (node.sheet) rewriteSheet(node.sheet);
				node.addEventListener("load", () => node.sheet && rewriteSheet(node.sheet));
			}
		});
	}).observe(document, {
		childList: true,
		subtree: true
	});
	document.addEventListener("DOMContentLoaded", applyTheme);
	window.addEventListener("load", applyTheme);
	applyTheme();
	const realMatchMedia = window.matchMedia.bind(window);
	const watchedQueries = /* @__PURE__ */ new Set();
	var ForcedMediaQueryList = class extends EventTarget {
		media;
		lastMatches;
		changeHandler = null;
		constructor(media) {
			super();
			this.media = media;
			this.lastMatches = this.matches;
		}
		get matches() {
			return realMatchMedia(substituteQuery(this.media)).matches;
		}
		get onchange() {
			return this.changeHandler;
		}
		set onchange(handler) {
			this.changeHandler = handler;
			if (handler) watchedQueries.add(this);
		}
		addEventListener(type, listener, options) {
			watchedQueries.add(this);
			super.addEventListener(type, listener, options);
		}
		addListener(listener) {
			this.addEventListener("change", listener);
		}
		removeListener(listener) {
			this.removeEventListener("change", listener);
		}
		notify() {
			const matches = this.matches;
			if (matches === this.lastMatches) return;
			this.lastMatches = matches;
			const event = new Event("change");
			Object.defineProperty(event, "matches", { value: matches });
			Object.defineProperty(event, "media", { value: this.media });
			this.dispatchEvent(event);
			this.changeHandler?.call(this, event);
		}
	};
	window.matchMedia = function(query) {
		if (/prefers-color-scheme/i.test(query)) return new ForcedMediaQueryList(query);
		return realMatchMedia(query);
	};
	function setTheme(theme) {
		const scheme = theme === "light" ? "light" : "dark";
		if (scheme === forcedScheme) return;
		forcedScheme = scheme;
		applyTheme();
		watchedQueries.forEach((query) => query.notify());
	}
	window.__solversScopeTheme = {
		set: setTheme,
		isDark: () => forcedScheme === "dark"
	};
	window.addEventListener("storage", (event) => {
		if (event.key === "SolversScopeWeb/theme" || event.key === "SolversScopeWeb/prefs") setTheme(readThemePreference());
	});
	function translateRobotUrl(url) {
		if (!IS_WINDOWS) return url;
		return url.replace(/^(wss?|https?):\/\/172\.27\.0\.1([:/]|$)/i, "$1://172.26.0.1$2");
	}
	function failedSocket(url) {
		const socket = new EventTarget();
		Object.assign(socket, {
			url,
			protocol: "",
			extensions: "",
			bufferedAmount: 0,
			binaryType: "blob",
			readyState: 3,
			CONNECTING: 0,
			OPEN: 1,
			CLOSING: 2,
			CLOSED: 3,
			onopen: null,
			onmessage: null,
			onerror: null,
			onclose: null,
			send() {
				throw new DOMException("WebSocket is already in CLOSING or CLOSED state.", "InvalidStateError");
			},
			close() {}
		});
		setTimeout(() => {
			const error = new Event("error");
			socket.onerror?.call(socket, error);
			socket.dispatchEvent(error);
			const close = new CloseEvent("close", {
				code: 1006,
				reason: "",
				wasClean: false
			});
			socket.onclose?.call(socket, close);
			socket.dispatchEvent(close);
		}, 0);
		return socket;
	}
	{
		const RealWebSocket = window.WebSocket;
		window.WebSocket = new Proxy(RealWebSocket, { construct(target, args, newTarget) {
			const url = translateRobotUrl(String(args[0]));
			if (/^ws:/i.test(url)) findHost()?.connectingTo?.(url);
			try {
				return Reflect.construct(target, [url, ...args.slice(1)], newTarget);
			} catch (error) {
				if (error instanceof DOMException && error.name === "SecurityError" && /^ws:/i.test(url)) {
					findHost()?.reportBlockedSocket?.(url);
					return failedSocket(url);
				}
				throw error;
			}
		} });
	}
	const NT4_PROBE = /^http:\/\/(\[[^\]]+\]|[^/:]+):(5810|6767|6810)\/?$/i;
	const NT4_SUBPROTOCOLS = ["v4.1.networktables.first.wpi.edu", "networktables.first.wpi.edu"];
	const PROBE_TIMEOUT_MS = 2e3;
	const PROMPT_TIMEOUT_MS = 15e3;
	async function permissionPending(host) {
		if (!needsPermission(host)) return false;
		return (await queryPermission(host))?.state === "prompt";
	}
	const probes = /* @__PURE__ */ new Map();
	function probeNT4(host, port) {
		const key = host + ":" + port;
		const existing = probes.get(key);
		if (existing) return existing;
		const probe = permissionPending(host).catch(() => false).then((pending) => new Promise((resolve) => {
			let socket;
			try {
				socket = new WebSocket("ws://" + host + ":" + port + "/nt/SolversScopeWeb-probe", NT4_SUBPROTOCOLS);
			} catch {
				resolve(false);
				return;
			}
			const finish = (alive) => {
				clearTimeout(timer);
				socket.onopen = socket.onerror = socket.onclose = null;
				try {
					socket.close();
				} catch {}
				resolve(alive);
			};
			const timer = setTimeout(() => finish(false), pending ? PROMPT_TIMEOUT_MS : PROBE_TIMEOUT_MS);
			socket.onopen = () => finish(true);
			socket.onerror = () => finish(false);
			socket.onclose = () => finish(false);
		})).finally(() => probes.delete(key));
		probes.set(key, probe);
		return probe;
	}
	const realFetch = window.fetch.bind(window);
	window.fetch = function(input, init) {
		const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
		const probe = NT4_PROBE.exec(translateRobotUrl(url));
		if (probe === null) return realFetch(typeof input === "string" ? translateRobotUrl(input) : input, init);
		const [, host, port] = probe;
		return new Promise((resolve, reject) => {
			const signal = init?.signal;
			const abort = () => reject(new DOMException("The operation was aborted.", "AbortError"));
			if (signal?.aborted) {
				abort();
				return;
			}
			signal?.addEventListener("abort", abort, { once: true });
			probeNT4(host, port).then((alive) => {
				signal?.removeEventListener("abort", abort);
				if (!alive) {
					reject(/* @__PURE__ */ new TypeError("Failed to fetch"));
					return;
				}
				const response = new Response("", { status: 200 });
				Object.defineProperty(response, "url", { value: "http://" + host + ":" + port + "/" });
				resolve(response);
			});
		});
	};
	function keepRunningInBackground() {
		let worker;
		try {
			worker = new Worker(new URL("../bundles/web-ticker-worker.js", location.href), { type: "module" });
		} catch {
			return;
		}
		const nativeSetTimeout = window.setTimeout.bind(window);
		const nativeSetInterval = window.setInterval.bind(window);
		const nativeClearTimeout = window.clearTimeout.bind(window);
		const nativeRequestFrame = window.requestAnimationFrame.bind(window);
		const timers = /* @__PURE__ */ new Map();
		let nextId = 1e9;
		let hidden = document.visibilityState === "hidden";
		function fire(id, gen) {
			const timer = timers.get(id);
			if (timer === void 0 || timer.gen !== gen) return;
			if (timer.repeat) timer.due = performance.now() + timer.delay;
			else timers.delete(id);
			timer.handler.apply(window, timer.args);
		}
		function unschedule(id, timer) {
			timer.gen++;
			if (timer.native !== null) nativeClearTimeout(timer.native);
			if (timer.inWorker) worker.postMessage({
				id,
				clear: true
			});
			timer.native = null;
			timer.inWorker = false;
		}
		function schedule(id, timer, delay) {
			const gen = timer.gen;
			if (hidden) {
				timer.inWorker = true;
				worker.postMessage({
					id,
					gen,
					delay,
					period: timer.repeat ? timer.delay : 0
				});
			} else if (!timer.repeat) timer.native = nativeSetTimeout(() => fire(id, gen), delay);
			else if (delay === timer.delay) timer.native = nativeSetInterval(() => fire(id, gen), timer.delay);
			else timer.native = nativeSetTimeout(() => {
				if (timers.get(id) !== timer || timer.gen !== gen) return;
				timer.native = nativeSetInterval(() => fire(id, gen), timer.delay);
				fire(id, gen);
			}, delay);
		}
		function add(handler, delay, args, repeat) {
			const id = nextId++;
			const time = Math.max(0, Number(delay) || 0);
			const timer = {
				handler,
				args,
				delay: time,
				repeat,
				due: performance.now() + time,
				native: null,
				inWorker: false,
				gen: 0
			};
			timers.set(id, timer);
			schedule(id, timer, time);
			return id;
		}
		function remove(id) {
			if (id === void 0) return;
			const timer = timers.get(id);
			if (timer === void 0) {
				nativeClearTimeout(id);
				return;
			}
			unschedule(id, timer);
			timers.delete(id);
		}
		window.setTimeout = function(handler, delay, ...args) {
			if (typeof handler !== "function") return nativeSetTimeout(handler, delay, ...args);
			return add(handler, delay, args, false);
		};
		window.setInterval = function(handler, delay, ...args) {
			if (typeof handler !== "function") return nativeSetInterval(handler, delay, ...args);
			return add(handler, delay, args, true);
		};
		window.clearTimeout = ((id) => remove(id));
		window.clearInterval = ((id) => remove(id));
		const frameCallbacks = /* @__PURE__ */ new Map();
		let nextFrameId = 1;
		let nativeFramePending = false;
		let keepRendering = false;
		let workerFrames = false;
		function runFrame(time) {
			const callbacks = [...frameCallbacks.values()];
			frameCallbacks.clear();
			for (const callback of callbacks) try {
				callback(time);
			} catch (error) {
				nativeSetTimeout(() => {
					throw error;
				}, 0);
			}
		}
		function updateWorkerFrames() {
			const wanted = hidden && keepRendering;
			if (wanted === workerFrames) return;
			workerFrames = wanted;
			worker.postMessage({ frames: wanted });
		}
		window.requestAnimationFrame = (callback) => {
			const id = nextFrameId++;
			frameCallbacks.set(id, callback);
			if (!nativeFramePending) {
				nativeFramePending = true;
				nativeRequestFrame((time) => {
					nativeFramePending = false;
					runFrame(time);
				});
			}
			return id;
		};
		window.cancelAnimationFrame = (id) => {
			frameCallbacks.delete(id);
		};
		worker.onmessage = (event) => {
			const data = event.data;
			if (data?.frame) {
				if (hidden && keepRendering) runFrame(performance.now());
			} else if (typeof data?.id === "number") fire(data.id, data.gen);
		};
		document.addEventListener("visibilitychange", () => {
			const nowHidden = document.visibilityState === "hidden";
			if (nowHidden === hidden) return;
			const now = performance.now();
			const moving = [...timers.entries()];
			moving.forEach(([id, timer]) => unschedule(id, timer));
			hidden = nowHidden;
			moving.forEach(([id, timer]) => schedule(id, timer, Math.max(0, timer.due - now)));
			updateWorkerFrames();
		});
		window.__solversScopeTicker = { setKeepRendering(on) {
			keepRendering = on;
			updateWorkerFrames();
		} };
	}
	if (/\/www\/hub\.html$/.test(location.pathname)) keepRunningInBackground();
	if (window.top === window) document.addEventListener("DOMContentLoaded", () => {
		if (document.querySelector("link[rel~=\"icon\"]") !== null) return;
		const appRoot = location.pathname.replace(/(www|docs)\/.*$/, "");
		const link = document.createElement("link");
		link.rel = "icon";
		link.href = appRoot + "icons/favicon.ico";
		document.head.appendChild(link);
	});
	if (/\/www\/hub\.html$/.test(location.pathname)) document.addEventListener("DOMContentLoaded", () => {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "../web/hub-web.css";
		document.head.appendChild(link);
	});
	//#endregion
})();
