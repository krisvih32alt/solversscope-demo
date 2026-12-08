// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
import { t as LoggableType_default } from "./chunk/LoggableType-BV8Cdsj1.js";
import { i as ensureThemeContrast } from "./chunk/Colors-B1I1agdB.js";
//#region src/sourceListHelp.ts
let themeCallbacks = [];
function isDark() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
window.addEventListener("message", (event) => {
	if (event.data === "port") {
		let messagePort = event.ports[0];
		messagePort.onmessage = (event) => {
			let message = event.data;
			if (message.name !== "set-config") return;
			let config = message.data;
			document.title = config.title + " Help — SolversScope";
			let usedColors = [];
			config.types.forEach((typeConfig) => {
				if (!typeConfig.showDocs) return;
				let title = typeConfig.display;
				let symbol = typeConfig.symbol;
				let lightColor = "#000000";
				if (typeConfig.color.startsWith("#")) lightColor = typeConfig.color;
				else {
					let colorOptionConfig = typeConfig.options.find((optionConfig) => optionConfig.key === typeConfig.color);
					if (colorOptionConfig !== void 0) {
						let i = 0;
						do {
							lightColor = colorOptionConfig.values[i].key;
							i++;
						} while (usedColors.includes(lightColor));
						usedColors.push(lightColor);
					}
				}
				let darkColor = typeConfig.darkColor !== void 0 ? typeConfig.darkColor : lightColor;
				lightColor = ensureThemeContrast(lightColor, false);
				darkColor = ensureThemeContrast(darkColor, true);
				let sourceTypes = typeConfig.sourceTypes;
				config.types.forEach((extraTypeConfig) => {
					if (extraTypeConfig.key.startsWith(typeConfig.key)) extraTypeConfig.sourceTypes.forEach((type) => {
						if (!sourceTypes.includes(type)) sourceTypes.push(type);
					});
				});
				sourceTypes = sourceTypes.map((type) => {
					if (Object.values(LoggableType_default).includes(type)) return type.replaceAll("Array", "[]").toLowerCase();
					else return type.split(":")[0];
				});
				let parentTypes = [];
				if (typeConfig.childOf !== void 0) config.types.forEach((extraTypeConfig) => {
					if (extraTypeConfig.parentKey === typeConfig.childOf && !parentTypes.includes(extraTypeConfig.display)) parentTypes.push(extraTypeConfig.display);
				});
				let options = typeConfig.options.map((optionConfig) => {
					return {
						name: optionConfig.display,
						values: optionConfig.values
					};
				});
				addItem(title, symbol, lightColor, darkColor, sourceTypes, parentTypes, options);
			});
			let lastIsDark = null;
			let periodic = () => {
				let newIsDark = isDark();
				if (newIsDark !== lastIsDark) {
					lastIsDark = newIsDark;
					themeCallbacks.forEach((callback) => {
						callback();
					});
				}
				window.requestAnimationFrame(periodic);
			};
			window.requestAnimationFrame(periodic);
		};
	}
});
function addItem(title, symbol, lightColor, darkColor, sourceTypes, parentTypes, options) {
	let typeHeader = document.createElement("div");
	typeHeader.classList.add("type-header");
	document.body.appendChild(typeHeader);
	let typeIconContainer = document.createElement("div");
	typeIconContainer.classList.add("type-icon-container");
	typeHeader.appendChild(typeIconContainer);
	let typeIcon = document.createElement("object");
	typeIcon.classList.add("type-icon");
	typeIcon.tabIndex = -1;
	typeIcon.type = "image/svg+xml";
	typeIcon.data = "symbols/sourceList/" + symbol + ".svg";
	typeIconContainer.appendChild(typeIcon);
	let updateColor = () => {
		if (typeIcon.contentDocument !== null) {
			let svg = typeIcon.contentDocument.getElementsByTagName("svg")[0];
			if (svg !== void 0) svg.style.color = isDark() ? darkColor : lightColor;
		}
	};
	typeIcon.addEventListener("load", updateColor);
	themeCallbacks.push(updateColor);
	let typeTitle = document.createElement("div");
	typeTitle.classList.add("type-title");
	typeHeader.appendChild(typeTitle);
	typeTitle.innerText = title;
	if (parentTypes.length > 0) {
		let parentWarning = document.createElement("div");
		parentWarning.classList.add("parent-warning");
		document.body.appendChild(parentWarning);
		parentWarning.innerText = "Add to existing " + makeCommaList(parentTypes.map((str) => "\"" + str + "\"")) + " item.";
	}
	if (options.length > 0) {
		let optionsTable = document.createElement("table");
		optionsTable.classList.add("options");
		document.body.appendChild(optionsTable);
		let optionsTableBody = document.createElement("tbody");
		optionsTable.appendChild(optionsTableBody);
		options.forEach((option) => {
			let row = document.createElement("tr");
			optionsTableBody.appendChild(row);
			let nameCell = document.createElement("td");
			row.appendChild(nameCell);
			nameCell.innerHTML = option.name + ":";
			let valuesCell = document.createElement("td");
			row.appendChild(valuesCell);
			valuesCell.innerHTML = makeCommaList(option.values.map((optionConfig) => "<span>" + optionConfig.display + "</span>"));
			Array.from(valuesCell.getElementsByTagName("span")).forEach((span, index) => {
				let valueKey = option.values[index].key;
				if (valueKey.startsWith("#")) {
					let updateSpanColor = () => {
						span.style.color = ensureThemeContrast(valueKey);
					};
					updateSpanColor();
					themeCallbacks.push(updateSpanColor);
				}
			});
		});
	}
	let sourceTypesDiv = document.createElement("div");
	sourceTypesDiv.classList.add("source-types");
	document.body.appendChild(sourceTypesDiv);
	sourceTypesDiv.innerText = "Source" + (sourceTypes.length === 1 ? "" : "s") + ": " + makeCommaList(sourceTypes);
}
function makeCommaList(values) {
	switch (values.length) {
		case 0: return "";
		case 1: return values[0];
		case 2: return values[0] + " or " + values[1];
		default: return [...values.slice(0, -1), "or " + values[values.length - 1]].join(", ");
	}
}
//#endregion
