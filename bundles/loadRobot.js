// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { S as Color, m as rotationSequenceToQuaternion, r as optimizeGeometries } from "./chunk/Field3dRendererImpl-GOlntsWD.js";
import { n as GLTFLoader, t as prepareTransfer } from "./chunk/prepareTransfer-DjzkKTWN.js";
//#region src/shared/renderers/field3d/workers/loadRobot.ts
self.onmessage = (event) => {
	self.onmessage = null;
	let { id, payload } = event.data;
	function resolve(result, transfer) {
		self.postMessage({
			id,
			payload: result
		}, transfer);
	}
	const robotConfig = payload.robotConfig;
	const isFTC = payload.isFTC;
	const mode = payload.mode;
	const materialSpecular = new Color().fromArray(payload.materialSpecular);
	const materialShininess = payload.materialShininess;
	let meshes = [];
	const gltfLoader = new GLTFLoader();
	Promise.all([gltfLoader.loadAsync(robotConfig.path), ...robotConfig.components.map((_, index) => gltfLoader.loadAsync(robotConfig.path.slice(0, -4) + "_" + index.toString() + ".glb"))]).then((gltfs) => {
		let gltfScenes = gltfs.map((gltf) => gltf.scene);
		for (let index = 0; index < gltfScenes.length; index++) {
			let scene = gltfScenes[index];
			if (index === 0) {
				scene.rotation.setFromQuaternion(rotationSequenceToQuaternion(robotConfig.rotations));
				scene.position.set(...robotConfig.position);
			}
			let optimized = optimizeGeometries(scene, mode, materialSpecular, materialShininess, !robotConfig.disableSimplification, isFTC);
			let sceneMeshes = [];
			if (optimized.normal.length > 0) sceneMeshes.push(optimized.normal[0]);
			if (optimized.transparent.length > 0) sceneMeshes.push(optimized.transparent[0]);
			optimized.aprilTags.forEach((mesh) => sceneMeshes.push(mesh));
			meshes.push(sceneMeshes.map((mesh) => mesh.toJSON()));
		}
		resolve(meshes, prepareTransfer(meshes));
	});
};
//#endregion
