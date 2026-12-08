// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/preferences.ts
const THEME = document.getElementById("theme");
const ROBOT_ADDRESS = document.getElementById("robotAddress");
const REMOTE_PATH = document.getElementById("remotePath");
const LIVE_SUBSCRIBE_MODE = document.getElementById("liveSubscribeMode");
const LIVE_DISCARD = document.getElementById("liveDiscard");
const PUBLISH_FILTER = document.getElementById("publishFilter");
const COORDINATE_SYSTEM = document.getElementById("coordinateSystem");
const TIMESTAMPS = document.getElementById("timestamps");
const FIELD_3D_MODE_AC = document.getElementById("field3dModeAc");
const FIELD_3D_MODE_AC_LABEL = document.getElementById("field3dModeAcLabel");
const FIELD_3D_MODE_BATTERY = document.getElementById("field3dModeBattery");
const FIELD_3D_ANTIALIASING = document.getElementById("field3dAntialiasing");
const EXIT_BUTTON = document.getElementById("exit");
const CONFIRM_BUTTON = document.getElementById("confirm");
window.addEventListener("message", (event) => {
	if (event.data === "port") {
		let messagePort = event.ports[0];
		messagePort.onmessage = (event) => {
			if (typeof event.data === "object" && "isFocused" in event.data) {
				Array.from(document.getElementsByTagName("button")).forEach((button) => {
					if (event.data.isFocused) button.classList.remove("blurred");
					else button.classList.add("blurred");
				});
				return;
			}
			let platform = event.data.platform;
			let oldPrefs = event.data.prefs;
			switch (platform) {
				case "linux":
					THEME.children[0].hidden = true;
					THEME.children[1].innerText = "Light";
					THEME.children[2].innerText = "Dark";
					break;
				case "lite":
					document.body.classList.add("lite");
					FIELD_3D_MODE_AC_LABEL.innerText = "3D Mode";
					break;
			}
			THEME.value = oldPrefs.theme === "light" ? "light" : "dark";
			ROBOT_ADDRESS.value = oldPrefs.robotAddress;
			REMOTE_PATH.value = oldPrefs.remotePath;
			LIVE_SUBSCRIBE_MODE.value = oldPrefs.liveSubscribeMode;
			LIVE_DISCARD.value = oldPrefs.liveDiscard.toString();
			PUBLISH_FILTER.value = oldPrefs.publishFilter;
			COORDINATE_SYSTEM.value = oldPrefs.coordinateSystem;
			TIMESTAMPS.value = oldPrefs.timestamps;
			FIELD_3D_MODE_AC.value = oldPrefs.field3dModeAc;
			FIELD_3D_MODE_BATTERY.value = oldPrefs.field3dModeBattery;
			FIELD_3D_ANTIALIASING.value = oldPrefs.field3dAntialiasing.toString();
			function close(useNewPrefs) {
				if (useNewPrefs) {
					let theme = "system";
					if (THEME.value === "light") theme = "light";
					if (THEME.value === "dark") theme = "dark";
					if (THEME.value === "system") theme = "system";
					let liveSubscribeMode = "low-bandwidth";
					if (LIVE_SUBSCRIBE_MODE.value === "low-bandwidth") liveSubscribeMode = "low-bandwidth";
					if (LIVE_SUBSCRIBE_MODE.value === "logging") liveSubscribeMode = "logging";
					let coordinateSystem = "automatic";
					if (COORDINATE_SYSTEM.value === "automatic") coordinateSystem = "automatic";
					if (COORDINATE_SYSTEM.value === "wall-alliance") coordinateSystem = "wall-alliance";
					if (COORDINATE_SYSTEM.value === "wall-blue") coordinateSystem = "wall-blue";
					if (COORDINATE_SYSTEM.value === "center-rotated") coordinateSystem = "center-rotated";
					if (COORDINATE_SYSTEM.value === "center-red") coordinateSystem = "center-red";
					let field3dModeAc = "standard";
					if (FIELD_3D_MODE_AC.value === "cinematic") field3dModeAc = "cinematic";
					if (FIELD_3D_MODE_AC.value === "standard") field3dModeAc = "standard";
					if (FIELD_3D_MODE_AC.value === "low-power") field3dModeAc = "low-power";
					let field3dModeBattery = "";
					if (FIELD_3D_MODE_BATTERY.value === "") field3dModeBattery = "";
					if (FIELD_3D_MODE_BATTERY.value === "cinematic") field3dModeBattery = "cinematic";
					if (FIELD_3D_MODE_BATTERY.value === "standard") field3dModeBattery = "standard";
					if (FIELD_3D_MODE_BATTERY.value === "low-power") field3dModeBattery = "low-power";
					let timestamps = "start-zero";
					if (TIMESTAMPS.value === "start-zero") timestamps = "start-zero";
					if (TIMESTAMPS.value === "original") timestamps = "original";
					let newPrefs = {
						theme,
						robotAddress: ROBOT_ADDRESS.value,
						remotePath: REMOTE_PATH.value,
						liveMode: oldPrefs.liveMode,
						liveSubscribeMode,
						liveDiscard: Number(LIVE_DISCARD.value),
						publishFilter: PUBLISH_FILTER.value,
						rlogPort: oldPrefs.rlogPort,
						coordinateSystem,
						field3dModeAc,
						field3dModeBattery,
						field3dAntialiasing: FIELD_3D_ANTIALIASING.value === "true",
						userAssetsFolder: oldPrefs.userAssetsFolder,
						skipHootNonProWarning: oldPrefs.skipHootNonProWarning,
						skipFRCCoordinateSystemWarning: oldPrefs.skipFRCCoordinateSystemWarning,
						skipFTCCoordinateSystemWarning: oldPrefs.skipFTCCoordinateSystemWarning,
						ctreLicenseAccepted: oldPrefs.ctreLicenseAccepted,
						systemcoreStaticAddress: oldPrefs.systemcoreStaticAddress,
						hasScrolledLineGraph: oldPrefs.hasScrolledLineGraph,
						hasScrolledTimeline: oldPrefs.hasScrolledTimeline,
						prefersFTC: oldPrefs.prefersFTC,
						timestamps,
						plainMode: oldPrefs.plainMode,
						skipRobotCadPrompt: oldPrefs.skipRobotCadPrompt
					};
					messagePort.postMessage(newPrefs);
				} else messagePort.postMessage(oldPrefs);
			}
			EXIT_BUTTON.addEventListener("click", () => {
				close(false);
			});
			CONFIRM_BUTTON.addEventListener("click", () => close(true));
			window.addEventListener("keydown", (event) => {
				if (event.code === "Enter") close(true);
			});
		};
	}
});
//#endregion
