// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/editFov.ts
window.addEventListener("message", (event) => {
	const FOV_INPUT = document.getElementById("fov");
	const EXIT_BUTTON = document.getElementById("exit");
	const CONFIRM_BUTTON = document.getElementById("confirm");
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
			let oldValue = event.data;
			FOV_INPUT.value = oldValue.toString();
			FOV_INPUT.select();
			function confirm() {
				let value = Number(FOV_INPUT.value);
				messagePort.postMessage(isNaN(value) ? oldValue : value);
			}
			EXIT_BUTTON.addEventListener("click", () => {
				messagePort.postMessage(oldValue);
			});
			CONFIRM_BUTTON.addEventListener("click", confirm);
			window.addEventListener("keydown", (event) => {
				if (event.code === "Enter") confirm();
			});
		};
	}
});
//#endregion
