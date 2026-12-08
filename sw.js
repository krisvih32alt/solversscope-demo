// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
(function() {
	//#region web/src/host/idb.ts
	const DB_NAME$1 = "SolversScopeWeb";
	const STORES = [
		"handoff",
		"handles",
		"assets"
	];
	let dbPromise = null;
	function openDatabase() {
		if (dbPromise) return dbPromise;
		dbPromise = new Promise((resolve, reject) => {
			const request = indexedDB.open(DB_NAME$1, 1);
			request.onupgradeneeded = () => {
				const db = request.result;
				for (const store of STORES) if (!db.objectStoreNames.contains(store)) db.createObjectStore(store);
			};
			request.onsuccess = () => {
				request.result.onversionchange = () => {
					request.result.close();
					dbPromise = null;
				};
				resolve(request.result);
			};
			request.onerror = () => {
				dbPromise = null;
				reject(request.error);
			};
		});
		return dbPromise;
	}
	//#endregion
	//#region web/src/host/assetStore.ts
	const STORE = "assets";
	const FILE = "file:";
	const WWW = "www:";
	async function transaction(mode, work) {
		const db = await openDatabase();
		return new Promise((resolve, reject) => {
			const tx = db.transaction(STORE, mode);
			const request = work(tx.objectStore(STORE));
			tx.oncomplete = () => resolve(request ? request.result : void 0);
			tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("IndexedDB error"));
			tx.onabort = () => reject(tx.error ?? /* @__PURE__ */ new Error("IndexedDB transaction aborted (is the browser's storage full?)"));
		});
	}
	async function getFile(folder, file) {
		return transaction("readonly", (store) => store.get(FILE + folder + "/" + file));
	}
	async function getWwwFile(path) {
		return transaction("readonly", (store) => store.get(WWW + path));
	}
	const WWW_OVERRIDES = ["www/textures/biobuzz-sign.webp"];
	const TYPES = {
		glb: "model/gltf-binary",
		png: "image/png",
		json: "application/json",
		webp: "image/webp",
		jpg: "image/jpeg",
		jpeg: "image/jpeg"
	};
	function contentType(file) {
		return TYPES[file.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
	}
	//#endregion
	//#region web/src/sw/sw.ts
	const BUILD = "82e605ea8069c432";
	const CACHE_PREFIX = "solversscope-build-";
	const SCOPE = new URL(self.registration.scope);
	const BASE_PATH = SCOPE.pathname.endsWith("/") ? SCOPE.pathname : SCOPE.pathname + "/";
	const MANIFEST = "build-manifest.json";
	const DOWNLOAD_CONCURRENCY = 6;
	const cacheName = (build) => CACHE_PREFIX + build;
	function encodePath(path) {
		return path.split("/").map(encodeURIComponent).join("/");
	}
	function keyFor(path) {
		return SCOPE.origin + BASE_PATH + encodePath(path);
	}
	function relativePath(url) {
		if (url.origin !== SCOPE.origin || !url.pathname.startsWith(BASE_PATH)) return null;
		try {
			return decodeURIComponent(url.pathname.slice(BASE_PATH.length));
		} catch {
			return null;
		}
	}
	function isShellFile(path) {
		return !path.startsWith("docs/build/assets/images/");
	}
	const DB_NAME = "SolversScopeWebSW";
	function openDb() {
		return new Promise((resolve, reject) => {
			const request = indexedDB.open(DB_NAME, 1);
			request.onupgradeneeded = () => {
				request.result.createObjectStore("clients");
				request.result.createObjectStore("settings");
			};
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}
	async function dbRun(store, mode, run) {
		const db = await openDb();
		try {
			return await new Promise((resolve, reject) => {
				const transaction = db.transaction(store, mode);
				const request = run(transaction.objectStore(store));
				transaction.oncomplete = () => resolve(request ? request.result : void 0);
				transaction.onerror = () => reject(transaction.error);
				transaction.onabort = () => reject(transaction.error);
			});
		} finally {
			db.close();
		}
	}
	let clientBuildsPromise = null;
	function clientBuilds() {
		if (clientBuildsPromise === null) clientBuildsPromise = (async () => {
			const map = /* @__PURE__ */ new Map();
			try {
				const db = await openDb();
				await new Promise((resolve, reject) => {
					const request = db.transaction("clients", "readonly").objectStore("clients").openCursor();
					request.onsuccess = () => {
						const cursor = request.result;
						if (cursor) {
							map.set(String(cursor.key), String(cursor.value));
							cursor.continue();
						} else resolve();
					};
					request.onerror = () => reject(request.error);
				});
				db.close();
			} catch {}
			return map;
		})();
		return clientBuildsPromise;
	}
	async function setClientBuild(id, build) {
		const map = await clientBuilds();
		if (map.get(id) === build) return;
		map.set(id, build);
		await dbRun("clients", "readwrite", (store) => store.put(build, id)).catch(() => {});
	}
	async function getSetting(key, fallback) {
		try {
			const value = await dbRun("settings", "readonly", (store) => store.get(key));
			return value === void 0 ? fallback : value;
		} catch {
			return fallback;
		}
	}
	async function setSetting(key, value) {
		await dbRun("settings", "readwrite", (store) => store.put(value, key));
	}
	async function sha256Prefix(buffer) {
		const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", buffer));
		return Array.from(digest.subarray(0, 8), (byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	const MIME = {
		html: "text/html; charset=utf-8",
		js: "text/javascript; charset=utf-8",
		mjs: "text/javascript; charset=utf-8",
		css: "text/css; charset=utf-8",
		json: "application/json",
		webmanifest: "application/manifest+json",
		svg: "image/svg+xml",
		png: "image/png",
		jpg: "image/jpeg",
		jpeg: "image/jpeg",
		webp: "image/webp",
		ico: "image/x-icon",
		wasm: "application/wasm",
		glb: "model/gltf-binary",
		woff2: "font/woff2",
		woff: "font/woff",
		ttf: "font/ttf",
		md: "text/markdown; charset=utf-8",
		txt: "text/plain; charset=utf-8"
	};
	function mimeFor(path) {
		return MIME[path.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
	}
	function storedResponse(body, path, contentType) {
		return new Response(body, { headers: {
			"Content-Type": contentType ?? mimeFor(path),
			"Content-Length": String(body.byteLength)
		} });
	}
	async function downloadVerified(file) {
		const url = BASE_PATH + encodePath(file.path);
		const attempts = [
			[
				url,
				"no-cache",
				0
			],
			[
				url + "?v=82e605ea8069c432",
				"reload",
				500
			],
			[
				url + "?v=82e605ea8069c432",
				"reload",
				2e3
			],
			[
				url + "?v=82e605ea8069c432",
				"reload",
				5e3
			]
		];
		for (const [target, cacheMode, delay] of attempts) {
			if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));
			try {
				const response = await fetch(target, {
					cache: cacheMode,
					credentials: "same-origin"
				});
				if (!response.ok) continue;
				const body = await response.arrayBuffer();
				if (body.byteLength === file.size && await sha256Prefix(body) === file.hash) return storedResponse(body, file.path, response.headers.get("Content-Type"));
			} catch {}
		}
		throw new Error("Could not download " + file.path + " for build 82e605ea8069c432");
	}
	async function fetchManifest() {
		const response = await fetch(BASE_PATH + "build-manifest.json?v=82e605ea8069c432", {
			cache: "no-store",
			credentials: "same-origin"
		});
		if (!response.ok) throw new Error("build manifest unavailable (" + response.status + ")");
		const manifest = await response.json();
		if (manifest.build !== BUILD) throw new Error("the site is in the middle of a deployment, try again later");
		return manifest;
	}
	async function readManifest(build) {
		const response = await (await caches.open(cacheName(build))).match(keyFor(MANIFEST));
		return response ? await response.json() : null;
	}
	async function findReusable() {
		const reusable = /* @__PURE__ */ new Map();
		for (const name of await caches.keys()) {
			if (!name.startsWith(CACHE_PREFIX) || name === cacheName(BUILD)) continue;
			const manifest = await readManifest(name.slice(19)).catch(() => null);
			if (manifest === null) continue;
			const cache = await caches.open(name);
			for (const file of manifest.files) reusable.set(file.path + "\n" + file.hash, {
				cache,
				hash: file.hash
			});
		}
		return reusable;
	}
	async function cacheFiles(files, progress, tolerant = false) {
		const cache = await caches.open(cacheName(BUILD));
		const reusable = await findReusable();
		const total = files.reduce((sum, file) => sum + file.size, 0);
		let done = 0;
		const skipped = [];
		const queue = [...files];
		const worker = async () => {
			while (queue.length > 0) {
				const file = queue.shift();
				const key = keyFor(file.path);
				if (!await cache.match(key)) {
					const previous = reusable.get(file.path + "\n" + file.hash);
					const copy = previous ? await previous.cache.match(key) : void 0;
					try {
						await cache.put(key, copy ?? await downloadVerified(file));
					} catch (error) {
						if (!tolerant) throw error;
						skipped.push(file);
					}
				}
				done += file.size;
				progress?.(done, total);
			}
		};
		await Promise.all(Array.from({ length: DOWNLOAD_CONCURRENCY }, worker));
		return skipped;
	}
	let filling = null;
	function fillShell() {
		filling ??= (async () => {
			const manifest = await readManifest(BUILD);
			if (manifest === null) return;
			const offline = await getSetting("offline", false);
			await cacheFiles(manifest.files.filter((file) => offline || isShellFile(file.path)), void 0, true);
		})().catch(() => {}).finally(() => {
			filling = null;
		});
		return filling;
	}
	self.addEventListener("install", (event) => {
		event.waitUntil((async () => {
			const manifest = await fetchManifest();
			const cache = await caches.open(cacheName(BUILD));
			const offline = await getSetting("offline", false);
			await cacheFiles(manifest.files.filter((file) => offline || isShellFile(file.path)), void 0, true);
			await cache.put(keyFor(MANIFEST), storedResponse(new TextEncoder().encode(JSON.stringify(manifest)).buffer, MANIFEST, "application/json"));
		})());
	});
	self.addEventListener("activate", (event) => {
		event.waitUntil((async () => {
			const builds = await clientBuilds();
			const previous = await newestOtherBuild();
			for (const client of await self.clients.matchAll({
				includeUncontrolled: true,
				type: "all"
			})) if (!builds.has(client.id)) await setClientBuild(client.id, previous ?? BUILD);
			await self.clients.claim();
			await cleanUp(true);
		})());
	});
	async function newestOtherBuild() {
		let newest = null;
		for (const name of await caches.keys()) {
			if (!name.startsWith(CACHE_PREFIX) || name === cacheName(BUILD)) continue;
			const build = name.slice(19);
			const manifest = await readManifest(build).catch(() => null);
			if (manifest && (newest === null || manifest.buildDate > newest.date)) newest = {
				build,
				date: manifest.buildDate
			};
		}
		return newest?.build ?? null;
	}
	let cleanUpTimer = null;
	async function cleanUp(activating = false) {
		const builds = await clientBuilds();
		const live = new Set((await self.clients.matchAll({
			includeUncontrolled: true,
			type: "all"
		})).map((client) => client.id));
		const inUse = new Set([BUILD]);
		for (const [id, build] of builds) if (live.has(id)) inUse.add(build);
		else {
			builds.delete(id);
			await dbRun("clients", "readwrite", (store) => store.delete(id)).catch(() => {});
		}
		const ownDate = (await readManifest(BUILD).catch(() => null))?.buildDate ?? null;
		for (const name of await caches.keys()) {
			if (!name.startsWith(CACHE_PREFIX)) continue;
			const build = name.slice(19);
			if (inUse.has(build)) continue;
			if (!activating) {
				const manifest = await readManifest(build).catch(() => null);
				if (manifest === null || ownDate === null || !(manifest.buildDate < ownDate)) continue;
			}
			await caches.delete(name);
		}
	}
	function scheduleCleanUp() {
		if (cleanUpTimer !== null) return;
		cleanUpTimer = setTimeout(() => {
			cleanUpTimer = null;
			cleanUp().catch(() => {});
		}, 1e4);
	}
	self.addEventListener("fetch", (event) => {
		const request = event.request;
		if (request.method !== "GET") return;
		const url = new URL(request.url);
		let path = relativePath(url);
		if (path === null || path === "sw.js") return;
		if (path === "") path = "index.html";
		if (path.startsWith("user-assets/")) event.respondWith(serveStoredAsset(path));
		else if (path.startsWith("user-folder/")) event.respondWith(serveFolderAsset(path));
		else if (path.startsWith("video-frames/")) event.respondWith(serveVideoFrame(url, path));
		else if (WWW_OVERRIDES.includes(path)) event.respondWith(serveWwwOverride(event, path));
		else event.respondWith(respond(event, path));
	});
	const NOT_FOUND = () => new Response("Not found", {
		status: 404,
		headers: { "Content-Type": "text/plain; charset=utf-8" }
	});
	function assetResponse(blob, file) {
		return new Response(blob, { headers: {
			"Content-Type": contentType(file),
			"Cache-Control": "no-store"
		} });
	}
	const VIDEO_FRAMES_CACHE = "solversscope-video-frames";
	async function serveVideoFrame(url, path) {
		if (!/^video-frames\/[a-z0-9]{1,40}\/\d{8}\.jpg$/.test(path)) return NOT_FOUND();
		const cached = await (await caches.open(VIDEO_FRAMES_CACHE)).match(url.origin + url.pathname);
		if (!cached) return NOT_FOUND();
		return new Response(cached.body, { headers: {
			"Content-Type": "image/jpeg",
			"Cache-Control": "no-store"
		} });
	}
	function assetParts(path) {
		const parts = path.split("/");
		if (parts.length < 4 || parts.slice(2).some((part) => part === "" || part === "." || part === "..")) return null;
		return {
			folder: parts[2],
			file: parts.slice(3).join("/")
		};
	}
	async function serveStoredAsset(path) {
		const parts = assetParts(path);
		if (parts === null) return NOT_FOUND();
		const blob = await getFile(parts.folder, parts.file).catch(() => void 0);
		return blob ? assetResponse(blob, parts.file) : NOT_FOUND();
	}
	async function serveFolderAsset(path) {
		const parts = assetParts(path);
		if (parts === null) return NOT_FOUND();
		const hosts = (await self.clients.matchAll({
			type: "window",
			includeUncontrolled: true
		})).filter((client) => {
			const url = new URL(client.url);
			return url.pathname === BASE_PATH || url.pathname === BASE_PATH + "index.html";
		});
		for (const client of hosts) {
			const blob = await new Promise((resolve) => {
				const channel = new MessageChannel();
				const timer = setTimeout(() => resolve(null), 15e3);
				channel.port1.onmessage = (event) => {
					clearTimeout(timer);
					resolve(event.data?.blob instanceof Blob ? event.data.blob : null);
				};
				client.postMessage({
					type: "read-user-folder",
					folder: parts.folder,
					file: parts.file
				}, [channel.port2]);
			});
			if (blob) return assetResponse(blob, parts.file);
		}
		return NOT_FOUND();
	}
	async function serveWwwOverride(event, path) {
		const blob = await getWwwFile(path).catch(() => void 0);
		return blob ? assetResponse(blob, path) : respond(event, path);
	}
	async function respond(event, path) {
		const request = event.request;
		const builds = await clientBuilds();
		let build = BUILD;
		if (request.mode === "navigate") {
			const tagged = new URL(request.url).searchParams.get("ssbuild");
			if (tagged && tagged !== BUILD && await caches.has(cacheName(tagged))) build = tagged;
		} else if (event.clientId) build = builds.get(event.clientId) ?? BUILD;
		if ((request.mode === "navigate" || request.destination === "worker" || request.destination === "sharedworker") && event.resultingClientId) event.waitUntil(setClientBuild(event.resultingClientId, build).then(scheduleCleanUp));
		const key = keyFor(path);
		const cache = await caches.open(cacheName(build));
		const cached = await cache.match(key);
		if (cached) return cached;
		try {
			const response = await fetch(request);
			if (response.ok && build === BUILD && request.headers.get("Range") === null) event.waitUntil(cacheOnUse(path, response.clone()));
			return response;
		} catch {
			const other = await caches.match(key);
			if (other) return other;
			if (request.mode === "navigate") {
				const app = await cache.match(keyFor("index.html"));
				if (app) return app;
			}
			return new Response("SolversScope is offline and this file was not saved for offline use.", {
				status: 503,
				headers: { "Content-Type": "text/plain; charset=utf-8" }
			});
		}
	}
	let manifestPromise = null;
	async function cacheOnUse(path, response) {
		manifestPromise ??= readManifest(BUILD).catch(() => null);
		const manifest = await manifestPromise;
		if (manifest === null) {
			manifestPromise = null;
			return;
		}
		const file = manifest.files.find((entry) => entry.path === path);
		if (!file) return;
		const body = await response.arrayBuffer();
		if (body.byteLength !== file.size || await sha256Prefix(body) !== file.hash) return;
		await (await caches.open(cacheName(BUILD))).put(keyFor(path), storedResponse(body, path, response.headers.get("Content-Type")));
	}
	self.addEventListener("message", (event) => {
		const message = event.data;
		const port = event.ports[0];
		const reply = (data) => port?.postMessage(data);
		if (message?.type === "activate-update") self.skipWaiting();
		else if (message?.type === "status") {
			event.waitUntil(status().then(reply));
			event.waitUntil(fillShell());
		} else if (message?.type === "set-offline") event.waitUntil(setOffline(message.enabled, reply));
		else if (message?.type === "claim") event.waitUntil(self.clients.claim().then(() => reply({ type: "claimed" })));
	});
	async function status() {
		const manifest = await readManifest(BUILD);
		const cache = await caches.open(cacheName(BUILD));
		const cachedKeys = new Set((await cache.keys()).map((request) => request.url));
		const files = manifest?.files ?? [];
		const cachedFiles = files.filter((file) => cachedKeys.has(keyFor(file.path)));
		return {
			build: BUILD,
			version: manifest?.version ?? null,
			buildDate: manifest?.buildDate ?? null,
			offline: await getSetting("offline", false),
			totalBytes: files.reduce((sum, file) => sum + file.size, 0),
			cachedBytes: cachedFiles.reduce((sum, file) => sum + file.size, 0),
			complete: manifest !== null && cachedFiles.length === files.length
		};
	}
	async function setOffline(enabled, reply) {
		try {
			await setSetting("offline", enabled);
			const manifest = await readManifest(BUILD) ?? await fetchManifest();
			if (enabled) {
				let last = 0;
				await cacheFiles(manifest.files, (done, total) => {
					const now = Date.now();
					if (now - last > 150 || done === total) {
						last = now;
						reply({
							type: "progress",
							done,
							total
						});
					}
				});
			} else {
				const cache = await caches.open(cacheName(BUILD));
				for (const file of manifest.files) if (!isShellFile(file.path)) await cache.delete(keyFor(file.path));
			}
			reply({
				type: "done",
				status: await status()
			});
		} catch (error) {
			if (enabled) await setSetting("offline", false).catch(() => {});
			reply({
				type: "failed",
				error: String(error?.message ?? error)
			});
		}
	}
	//#endregion
})();
