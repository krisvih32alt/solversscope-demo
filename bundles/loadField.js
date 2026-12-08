// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { E as Group, S as Color, m as rotationSequenceToQuaternion, r as optimizeGeometries, rt as Object3D, ut as Quaternion, xt as Vector3 } from "./chunk/Field3dRendererImpl-BG38EVHt.js";
import { n as GLTFLoader, t as prepareTransfer } from "./chunk/prepareTransfer-DPyGQNdp.js";
//#region src/shared/renderers/field3d/workers/loadField.ts
self.onmessage = (event) => {
	self.onmessage = null;
	let { id, payload } = event.data;
	function resolve(result, transfer) {
		self.postMessage({
			id,
			payload: result
		}, transfer);
	}
	const fieldConfig = payload.fieldConfig;
	const mode = payload.mode;
	const materialSpecular = new Color().fromArray(payload.materialSpecular);
	const materialShininess = payload.materialShininess;
	let field = new Object3D();
	let fieldStagedPieces = new Object3D();
	let fieldPieces = {};
	const gltfLoader = new GLTFLoader();
	Promise.all([gltfLoader.loadAsync(fieldConfig.path), ...fieldConfig.gamePieces.map((_, index) => gltfLoader.loadAsync(fieldConfig.path.slice(0, -4) + "_" + index.toString() + ".glb"))]).then((gltfs) => {
		let gltfScenes = gltfs.map((gltf) => gltf.scene);
		if (fieldConfig === void 0) return;
		let loadCount = 0;
		gltfScenes.forEach(async (scene, index) => {
			if (index === 0) {
				let stagedPieces = new Group();
				fieldConfig.gamePieces.forEach((gamePieceConfig) => {
					gamePieceConfig.stagedObjects.forEach((stagedName) => {
						let stagedObject = scene.getObjectByName(stagedName);
						if (stagedObject !== void 0) {
							let rotation = stagedObject.getWorldQuaternion(new Quaternion());
							let position = stagedObject.getWorldPosition(new Vector3());
							stagedObject.removeFromParent();
							stagedObject.rotation.setFromQuaternion(rotation);
							stagedObject.position.copy(position);
							stagedPieces.add(stagedObject);
						}
					});
				});
				stagedPieces.rotation.setFromQuaternion(rotationSequenceToQuaternion(fieldConfig.rotations));
				stagedPieces.position.set(...fieldConfig.position);
				let fieldStagedPiecesMeshes = optimizeGeometries(stagedPieces, mode, materialSpecular, materialShininess, false, fieldConfig.isFTC);
				fieldStagedPieces = new Group();
				if (fieldStagedPiecesMeshes.normal.length > 0) fieldStagedPieces.add(fieldStagedPiecesMeshes.normal[0]);
				if (fieldStagedPiecesMeshes.transparent.length > 0) fieldStagedPieces.add(fieldStagedPiecesMeshes.transparent[0]);
				if (fieldStagedPiecesMeshes.carpet.length > 0) fieldStagedPieces.add(fieldStagedPiecesMeshes.carpet[0]);
				scene.rotation.setFromQuaternion(rotationSequenceToQuaternion(fieldConfig.rotations));
				scene.position.set(...fieldConfig.position);
				let fieldMeshes = optimizeGeometries(scene, mode, materialSpecular, materialShininess, true, fieldConfig.isFTC, 1);
				field = new Group();
				fieldMeshes.carpet.forEach((mesh) => {
					mesh.name = "carpet";
				});
				[
					...fieldMeshes.normal,
					...fieldMeshes.transparent,
					...fieldMeshes.carpet,
					...fieldMeshes.sign,
					...fieldMeshes.aprilTags
				].forEach((mesh) => field.add(mesh));
			} else {
				let gamePieceConfig = fieldConfig.gamePieces[index - 1];
				scene.rotation.setFromQuaternion(rotationSequenceToQuaternion(gamePieceConfig.rotations));
				scene.position.set(...gamePieceConfig.position);
				let meshes = optimizeGeometries(scene, mode, materialSpecular, materialShininess, false, fieldConfig.isFTC).normal;
				if (meshes.length > 0) fieldPieces[gamePieceConfig.name] = meshes[0];
			}
			if (++loadCount === gltfScenes.length) {
				let fieldSerialized = field.toJSON();
				let fieldStagedPiecesSerialized = fieldStagedPieces.toJSON();
				let fieldPiecesSerialized = {};
				Object.entries(fieldPieces).forEach(([name, mesh]) => {
					fieldPiecesSerialized[name] = mesh.toJSON();
				});
				let result = {
					field: fieldSerialized,
					fieldStagedPieces: fieldStagedPiecesSerialized,
					fieldPieces: fieldPiecesSerialized
				};
				resolve(result, prepareTransfer(result));
			}
		});
	});
};
//#endregion
