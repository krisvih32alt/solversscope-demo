// Copyright (c) 2021-2026 Littleton Robotics
//
// Use of this source code is governed by a BSD
// license that can be found in the LICENSE file
// at the resources directory of this application.
//#region src/shared/physics/FieldSolids.ts
function makePrism(name, axis, outline, e0, e1, angle, origin, restitution) {
	const n = outline.length;
	const ca = outline.reduce((sum, p) => sum + p[0], 0) / n;
	const cb = outline.reduce((sum, p) => sum + p[1], 0) / n;
	const edgeNormals = [];
	const edgeOffsets = [];
	for (let i = 0; i < n; i++) {
		const [a0, b0] = outline[i];
		const [a1, b1] = outline[(i + 1) % n];
		let na = b1 - b0;
		let nb = -(a1 - a0);
		const len = Math.hypot(na, nb) || 1;
		na /= len;
		nb /= len;
		if (na * (a0 - ca) + nb * (b0 - cb) < 0) {
			na = -na;
			nb = -nb;
		}
		edgeNormals.push([na, nb]);
		edgeOffsets.push(na * a0 + nb * b0);
	}
	const min = [
		Infinity,
		Infinity,
		Infinity
	];
	const max = [
		-Infinity,
		-Infinity,
		-Infinity
	];
	for (const [a, b] of outline) for (const e of [e0, e1]) {
		const p = toWorld(axis === "y" ? [
			a,
			e,
			b
		] : [
			e,
			a,
			b
		], angle, origin);
		for (let k = 0; k < 3; k++) {
			min[k] = Math.min(min[k], p[k]);
			max[k] = Math.max(max[k], p[k]);
		}
	}
	return {
		name,
		axis,
		outline,
		edgeNormals,
		edgeOffsets,
		e0,
		e1,
		angle,
		origin,
		min,
		max,
		restitution
	};
}
function makeBox(name, minX, maxX, minY, maxY, minZ, maxZ, angle, origin, restitution) {
	return makePrism(name, "y", [
		[minX, minZ],
		[maxX, minZ],
		[maxX, maxZ],
		[minX, maxZ]
	], minY, maxY, angle, origin, restitution);
}
function toWorld(p, angle, origin) {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	return [
		origin[0] + p[0],
		origin[1] + p[1] * c - p[2] * s,
		origin[2] + p[1] * s + p[2] * c
	];
}
function solidContact(solid, p, r) {
	if (p[0] < solid.min[0] - r || p[0] > solid.max[0] + r || p[1] < solid.min[1] - r || p[1] > solid.max[1] + r || p[2] < solid.min[2] - r || p[2] > solid.max[2] + r) return null;
	const c = Math.cos(solid.angle);
	const s = Math.sin(solid.angle);
	const dx = p[0] - solid.origin[0];
	const dy = p[1] - solid.origin[1];
	const dz = p[2] - solid.origin[2];
	const lx = dx;
	const ly = dy * c + dz * s;
	const lz = -dy * s + dz * c;
	const a = solid.axis === "y" ? lx : ly;
	const b = lz;
	const e = solid.axis === "y" ? ly : lx;
	const outline = solid.outline;
	const n = outline.length;
	let maxS = -Infinity;
	let maxEdge = 0;
	for (let i = 0; i < n; i++) {
		const sd = solid.edgeNormals[i][0] * a + solid.edgeNormals[i][1] * b - solid.edgeOffsets[i];
		if (sd > maxS) {
			maxS = sd;
			maxEdge = i;
		}
	}
	const inside2 = maxS <= 0;
	let qa = a;
	let qb = b;
	if (!inside2) {
		let best = Infinity;
		for (let i = 0; i < n; i++) {
			const [a0, b0] = outline[i];
			const [a1, b1] = outline[(i + 1) % n];
			const ea = a1 - a0;
			const eb = b1 - b0;
			const len2 = ea * ea + eb * eb;
			const t = len2 > 0 ? Math.min(1, Math.max(0, ((a - a0) * ea + (b - b0) * eb) / len2)) : 0;
			const pa = a0 + t * ea;
			const pb = b0 + t * eb;
			const d2 = (a - pa) * (a - pa) + (b - pb) * (b - pb);
			if (d2 < best) {
				best = d2;
				qa = pa;
				qb = pb;
			}
		}
	}
	const inside1 = e >= solid.e0 && e <= solid.e1;
	const qe = Math.min(solid.e1, Math.max(solid.e0, e));
	let na;
	let nb;
	let ne;
	let distance;
	if (!inside2 || !inside1) {
		const va = a - qa;
		const vb = b - qb;
		const ve = e - qe;
		const dist = Math.hypot(va, vb, ve);
		if (dist >= r) return null;
		if (dist < 1e-12) return null;
		na = va / dist;
		nb = vb / dist;
		ne = ve / dist;
		distance = dist;
	} else {
		const depth2 = -maxS;
		const depthLo = e - solid.e0;
		const depthHi = solid.e1 - e;
		if (depth2 <= depthLo && depth2 <= depthHi) {
			na = solid.edgeNormals[maxEdge][0];
			nb = solid.edgeNormals[maxEdge][1];
			ne = 0;
			distance = -depth2;
		} else if (depthLo <= depthHi) {
			na = 0;
			nb = 0;
			ne = -1;
			distance = -depthLo;
		} else {
			na = 0;
			nb = 0;
			ne = 1;
			distance = -depthHi;
		}
	}
	const nx = solid.axis === "y" ? na : ne;
	const nyl = solid.axis === "y" ? ne : na;
	const nzl = nb;
	return {
		normal: [
			nx,
			nyl * c - nzl * s,
			nyl * s + nzl * c
		],
		distance
	};
}
//#endregion
//#region src/shared/physics/RobotConstants.ts
const DRIVETRAIN = {
	source: "estimate",
	type: "mecanum",
	maxSpeedMps: 1.8,
	maxAccelMps2: 4,
	brakeDecelMps2: 9,
	maxTurnRateDegPerSec: 300,
	maxTurnAccelDegPerSec2: 1200,
	strafeEfficiency: .8,
	lengthIn: 17.27,
	widthIn: 14.66,
	frameCenterAheadIn: 17.27 / 2 - 6.986,
	trackWidthIn: 13.5,
	wheelBaseIn: 9.01
};
const BATTERY = {
	source: "estimate",
	restingVolts: 12.6,
	nominalVolts: 12.6,
	sagVoltsAtFullLoad: 1.5,
	drainVoltsPerMinute: .4,
	matchStdDevVolts: .4
};
const SHOOTER = {
	source: "estimate",
	exitAheadOfCenterM: .1,
	launchHeightM: .3,
	hoodAngleDeg: 70,
	turretYawDeg: 0,
	exitSpeedMps: 6.5,
	spinMode: "backspin",
	spinRpm: 1500,
	speedPctPerVolt: 1.5
};
const FLYWHEEL = {
	source: "estimate",
	freeSpeedRpm: 6e3,
	timeConstantSec: .25,
	frictionPower: 0,
	ticksPerRev: 28,
	hubPidf: {
		p: 10,
		i: 3,
		d: 0,
		f: 0
	},
	dropPctPerShot: 6,
	shotIntervalSec: .4
};
const MECHANISMS = {
	turret: {
		source: "estimate",
		timeConstant: .08,
		maxSpeed: 360,
		minPosition: -177.5,
		maxPosition: 177.5,
		gravityHoldPowerFraction: 0
	},
	hoodServo: {
		source: "estimate",
		timeConstant: .05,
		maxSpeed: 240,
		minPosition: 30,
		maxPosition: 75,
		positionAtCommandZero: 30,
		positionAtCommandOne: 75,
		commandDeadband: 0,
		commandQuantum: 0
	}
};
const GAME_PIECES = {
	pollen: {
		source: "estimate (mass from the robot repo's BioBuzzField)",
		diameterIn: 2.8,
		massGrams: 24.9,
		dragCoefficient: .6,
		magnusScale: .35,
		restitution: .45
	},
	nectar: {
		source: "estimate (1.6 x POLLEN, from the robot repo)",
		diameterIn: 3.6,
		massGrams: 39.84,
		dragCoefficient: .6,
		magnusScale: .35,
		restitution: .45
	}
};
const LOOSE_BALLS = {
	source: "estimate (robot repo BioBuzzField.world())",
	floorRestitution: .55,
	wallRestitution: .55,
	obstacleRestitution: .55,
	robotRestitution: .3,
	trayRestitution: .3,
	ballBallRestitution: .68,
	ballBallFriction: .6,
	rollingDecelInPerSec2: 28,
	restSpeedInPerSec: 2
};
const SHOT_ERROR = {
	exitSpeed: { stdDevPct: 2 },
	battery: {
		nominalVolts: BATTERY.restingVolts,
		stdDevVolts: BATTERY.matchStdDevVolts,
		referenceVolts: BATTERY.nominalVolts,
		speedPctPerVolt: SHOOTER.speedPctPerVolt
	},
	flywheelRecovery: {
		dropPct: FLYWHEEL.dropPctPerShot,
		recoveryTauSec: FLYWHEEL.timeConstantSec,
		shotIntervalSec: FLYWHEEL.shotIntervalSec
	},
	hoodAngle: {
		stdDevDeg: .75,
		biasDeg: 0
	},
	turretYaw: {
		stdDevDeg: .75,
		biasDeg: 0
	},
	spin: {
		rpmStdDevPct: 5,
		axisTiltStdDevDeg: 4
	},
	releaseLatency: {
		meanMs: 40,
		stdDevMs: 15,
		compensatedMs: 40
	},
	localization: {
		xyStdDev: .03,
		headingStdDevDeg: 1
	},
	velocityEstimate: { stdDev: .08 },
	launchHeight: { stdDev: .005 },
	gamePiece: {
		massStdDevPct: 3,
		radiusStdDev: .001,
		dragStdDevPct: 5,
		magnusStdDevPct: 10,
		restitutionStdDev: .05
	},
	air: { gustStdDev: .15 },
	defense: {
		bumpProbability: .05,
		bumpSpeedStdDev: .4,
		bumpYawStdDevDeg: 5
	},
	wheelSlip: {
		speedLossMeanPct: 1.5,
		speedLossStdDevPct: 1.5,
		spinLossMeanPct: 6,
		spinLossStdDevPct: 6
	},
	launchVibration: {
		baseStdDevDeg: .15,
		extraDegPerMps: .6
	},
	seating: { lateralStdDev: .004 },
	airDensity: { stdDevPct: 3 },
	surface: {
		restitutionStdDev: .04,
		frictionStdDev: .08,
		bounceAngleStdDevDeg: 3
	}
};
//#endregion
//#region src/shared/physics/GamePresets.ts
const IN = .0254;
function simToLogTranslation(p) {
	const out = [...p];
	out[0] = -p[1];
	out[1] = p[0];
	return out;
}
function simToLogHeading(heading) {
	return heading + Math.PI / 2;
}
function mirrorCell(cell) {
	return cell === "rear" ? "audience" : "rear";
}
const HIVE_PIVOT_HEIGHT = 43.95 * IN;
const HIVE_TILT = 30 * Math.PI / 180;
const CELL_MOUTH_DISTANCE = 21.394 * IN;
const CELL_HALF_WIDTH = 10.07 * IN;
const CELL_FLOOR_OFFSET = -1.47 * IN;
const CELL_RIDGE_HEIGHT = 12.52 * IN;
const HIVE_X = 25.5 / 2 * IN;
function cellMouth(alliance, hiveCell) {
	const pivotX = (alliance === "red" ? -1 : 1) * HIVE_X;
	const side = hiveCell === "rear" ? 1 : -1;
	const angle = side * HIVE_TILT;
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	const toField = (y, z) => [y * c - z * s, y * s + z * c];
	const [cy, cz] = toField(side * CELL_MOUTH_DISTANCE, .28067 / 2);
	const [ny, nz] = toField(side, 0);
	const [vy, vz] = toField(0, 1);
	return {
		center: [
			pivotX,
			cy,
			HIVE_PIVOT_HEIGHT + cz
		],
		normal: [
			0,
			ny,
			nz
		],
		u: [
			1,
			0,
			0
		],
		v: [
			0,
			vy,
			vz
		],
		halfU: CELL_HALF_WIDTH,
		halfV: (CELL_RIDGE_HEIGHT - CELL_FLOOR_OFFSET) / 2
	};
}
function cell(alliance, hiveCell) {
	const mouth = cellMouth(alliance, hiveCell);
	const corners = [-1, 1].flatMap((a) => [-1, 1].map((b) => [
		0,
		1,
		2
	].map((i) => mouth.center[i] + a * mouth.halfU * mouth.u[i] + b * mouth.halfV * mouth.v[i])));
	const lo = [
		0,
		1,
		2
	].map((i) => Math.min(...corners.map((p) => p[i])));
	const hi = [
		0,
		1,
		2
	].map((i) => Math.max(...corners.map((p) => p[i])));
	return {
		id: "cell-" + alliance + "-" + hiveCell,
		name: (alliance === "red" ? "Red" : "Blue") + " HIVE · " + (hiveCell === "rear" ? "rear" : "audience") + " CELL",
		alliance,
		hiveCell,
		kind: "launch",
		x: mouth.center[0],
		y: mouth.center[1],
		z: mouth.center[2],
		sizeX: hi[0] - lo[0],
		sizeY: Math.max(hi[1] - lo[1], .02),
		depth: hi[2] - lo[2],
		requireDescending: false,
		mouth
	};
}
const CELL_NEAR = 9.644 * IN;
const CELL_RIDGE_HALF_WIDTH = .57 * IN;
const CELL_ROOF_SLOPE = .6396;
const CELL_ROD_X = 9.655 * IN;
const CELL_ROD_ACROSS = 6.22 * IN;
const CELL_ROD_RADIUS = .185 * IN;
const TRAY_THICKNESS = .25 * IN;
const FRAME_APEX_Z = 46 * IN;
const FRAME_LEG_HALF_THICKNESS = .5 * IN;
function hiveBarSolids(alliance, angle) {
	const origin = [
		(alliance === "red" ? -1 : 1) * HIVE_X,
		0,
		HIVE_PIVOT_HEIGHT
	];
	const e = LOOSE_BALLS.trayRestitution;
	const w = CELL_HALF_WIDTH;
	const floor = CELL_FLOOR_OFFSET;
	const ridge = CELL_RIDGE_HEIGHT;
	const rh = CELL_RIDGE_HALF_WIDTH;
	const wallTop = ridge - CELL_ROOF_SLOPE * (w - rh);
	const t = TRAY_THICKNESS;
	const name = alliance + "-hive";
	const solids = [makeBox(name + "-beam", -.255778, w, -.2449576, CELL_NEAR, floor - t, floor, angle, origin, e)];
	for (const side of [1, -1]) {
		const cell = name + (side > 0 ? "-rear" : "-audience");
		const near = side > 0 ? CELL_NEAR : -.5434076;
		const far = side > 0 ? CELL_MOUTH_DISTANCE : -.2449576;
		const endLo = side > 0 ? near - t : far;
		const endHi = side > 0 ? near : far + t;
		solids.push(makeBox(cell + "-floor", -.255778 - t, .262128, near, far, floor - t, floor, angle, origin, e), makeBox(cell + "-wall-left", -.255778 - t, -.255778, near, far, floor, wallTop, angle, origin, e), makeBox(cell + "-wall-right", w, .262128, near, far, floor, wallTop, angle, origin, e), makePrism(cell + "-roof-left", "y", [
			[-.255778, wallTop],
			[-.014477999999999998, ridge],
			[-.014477999999999998, .324358],
			[-.255778, .17002251999999995]
		], near, far, angle, origin, e), makePrism(cell + "-roof-right", "y", [
			[rh, ridge],
			[w, wallTop],
			[w, .17002251999999995],
			[rh, .324358]
		], near, far, angle, origin, e), makePrism(cell + "-end", "y", [
			[-.255778, floor],
			[w, floor],
			[w, wallTop],
			[rh, ridge],
			[-.014477999999999998, ridge],
			[-.255778, wallTop]
		], endLo, endHi, angle, origin, e));
		for (const x of [-.24523699999999998, CELL_ROD_X]) solids.push(makeBox(cell + "-rod", x - CELL_ROD_RADIUS, x + CELL_ROD_RADIUS, near, far, CELL_ROD_ACROSS - CELL_ROD_RADIUS, .162687, angle, origin, e));
	}
	return solids;
}
function hiveFrameSolids() {
	const e = LOOSE_BALLS.trayRestitution;
	const legX = (FRAME_BAR_IN + FRAME_BAR_OUT) / 2;
	const h = FRAME_LEG_HALF_THICKNESS;
	const origin = [
		0,
		0,
		0
	];
	const solids = [];
	for (const side of [-1, 1]) for (const end of [-1, 1]) solids.push(makePrism("frame-leg", "x", [
		[end * FRAME_FOOT_Y - h, 1 * IN],
		[end * FRAME_FOOT_Y + h, 1 * IN],
		[h, FRAME_APEX_Z],
		[-.0127, FRAME_APEX_Z]
	], side * legX - h, side * legX + h, 0, origin, e));
	solids.push(makeBox("frame-crossbar", -legX, legX, -.0127, h, FRAME_APEX_Z - h, 1.1810999999999998, 0, origin, e));
	return solids;
}
function hiveAngleFor(upCell) {
	return upCell === "rear" ? HIVE_TILT : -HIVE_TILT;
}
const solidsCache = /* @__PURE__ */ new Map();
function hiveSolids(angles) {
	const key = angles.red.toFixed(4) + "," + angles.blue.toFixed(4);
	let solids = solidsCache.get(key);
	if (solids === void 0) {
		solids = [
			...hiveBarSolids("red", angles.red),
			...hiveBarSolids("blue", angles.blue),
			...hiveFrameSolids()
		];
		if (solidsCache.size > 200) solidsCache.clear();
		solidsCache.set(key, solids);
	}
	return solids;
}
function hiveAnglesForShot(alliance, upCell, angles) {
	const out = angles !== void 0 ? { ...angles } : {
		red: -HIVE_TILT,
		blue: HIVE_TILT
	};
	if (angles === void 0) out[alliance] = hiveAngleFor(upCell);
	return out;
}
function flower(id, x, y) {
	return {
		id,
		name: "FLOWER",
		alliance: "red",
		kind: "place",
		x,
		y,
		z: 21.5 * IN,
		sizeX: 4 * IN,
		sizeY: 4 * IN,
		depth: 2 * IN,
		requireDescending: true
	};
}
const HALF = 72 * IN;
const START_BACK = (DRIVETRAIN.lengthIn / 2 - DRIVETRAIN.frameCenterAheadIn + .15) * IN;
const FLOWER_INSET = 3 * IN;
const FRAME_BAR_IN = 24 * IN;
const FRAME_BAR_OUT = 25 * IN;
const FRAME_FOOT_Y = 19.4 * IN;
const FRAME_HX = FRAME_BAR_IN;
const FRAME_HY = FRAME_FOOT_Y;
const FLOWER_ALONG = 23.392 * IN;
const FLOWER_FOOT_ALONG = 5.951 * IN;
const FLOWER_FOOT_DEEP = 5.013 * IN;
const FLOWER_HEIGHT = 22 * IN;
function bar(id, minX, maxX) {
	return {
		id,
		name: "HIVE frame bar",
		minX,
		maxX,
		minY: -.4927599999999999,
		maxY: FRAME_FOOT_Y,
		height: 1 * IN
	};
}
function flowerFoot(id, wallX, wallY, along) {
	const half = FLOWER_FOOT_ALONG / 2;
	if (wallX !== 0) {
		const wall = wallX * HALF;
		const inner = wall - wallX * FLOWER_FOOT_DEEP;
		return {
			id,
			name: "FLOWER foot",
			minX: Math.min(wall, inner),
			maxX: Math.max(wall, inner),
			minY: along - half,
			maxY: along + half,
			height: FLOWER_HEIGHT
		};
	}
	const wall = wallY * HALF;
	const inner = wall - wallY * FLOWER_FOOT_DEEP;
	return {
		id,
		name: "FLOWER foot",
		minX: along - half,
		maxX: along + half,
		minY: Math.min(wall, inner),
		maxY: Math.max(wall, inner),
		height: FLOWER_HEIGHT
	};
}
const BIOBUZZ = {
	id: "biobuzz",
	name: "BIOBUZZ",
	season: "2026-2027",
	source: "FTC BIOBUZZ Competition Manual TU10 (Sections 9.2-9.8; Figures 9-2, 9-4, 9-9, 9-10)",
	wallHeight: 12 * IN,
	pieces: [{
		id: "pollen",
		name: "POLLEN (2.8 in, yellow)",
		color: "#f2c94c",
		diameterM: GAME_PIECES.pollen.diameterIn * IN,
		massKg: GAME_PIECES.pollen.massGrams / 1e3,
		dragCoefficient: GAME_PIECES.pollen.dragCoefficient,
		magnusScale: GAME_PIECES.pollen.magnusScale,
		restitution: GAME_PIECES.pollen.restitution
	}, {
		id: "nectar",
		name: "NECTAR (3.6 in, alliance color)",
		color: "#e5484d",
		diameterM: GAME_PIECES.nectar.diameterIn * IN,
		massKg: GAME_PIECES.nectar.massGrams / 1e3,
		dragCoefficient: GAME_PIECES.nectar.dragCoefficient,
		magnusScale: GAME_PIECES.nectar.magnusScale,
		restitution: GAME_PIECES.nectar.restitution
	}],
	cells: [
		cell("red", "rear"),
		cell("red", "audience"),
		cell("blue", "rear"),
		cell("blue", "audience")
	],
	flowers: [
		flower("flower-rear", -24 * IN, HALF - FLOWER_INSET),
		flower("flower-blue", HALF - FLOWER_INSET, 24 * IN),
		flower("flower-audience", 24 * IN, -1.7526),
		flower("flower-red", -1.7526, -24 * IN)
	],
	zones: [
		{
			id: "lz-red",
			name: "Red LOADING ZONE",
			alliance: "red",
			kind: "loading",
			minX: -1.8288,
			maxX: -1.5493999999999999,
			minY: 24 * IN,
			maxY: 47 * IN
		},
		{
			id: "lz-blue",
			name: "Blue LOADING ZONE",
			alliance: "blue",
			kind: "loading",
			minX: HALF - 11 * IN,
			maxX: HALF,
			minY: -47 * IN,
			maxY: -24 * IN
		},
		{
			id: "garden-red",
			name: "Red GARDEN",
			alliance: "red",
			kind: "garden",
			minX: -1.8288,
			maxX: -1.2446000000000002,
			minY: -1.8288,
			maxY: -1.778
		},
		{
			id: "garden-blue",
			name: "Blue GARDEN",
			alliance: "blue",
			kind: "garden",
			minX: HALF - 23 * IN,
			maxX: HALF,
			minY: HALF - 2 * IN,
			maxY: HALF
		},
		{
			id: "aa-red",
			name: "Red ALLIANCE AREA",
			alliance: "red",
			kind: "alliance-area",
			minX: -1.8288 - 54 * IN,
			maxX: -1.8288,
			minY: -48.5 * IN,
			maxY: 48.5 * IN
		},
		{
			id: "aa-blue",
			name: "Blue ALLIANCE AREA",
			alliance: "blue",
			kind: "alliance-area",
			minX: HALF,
			maxX: 3.2004,
			minY: -48.5 * IN,
			maxY: 48.5 * IN
		}
	],
	obstacles: [
		bar("frame-bar-red", -.635, -.6095999999999999),
		bar("frame-bar-blue", FRAME_BAR_IN, FRAME_BAR_OUT),
		flowerFoot("flower-red-foot", -1, 0, -.5941567999999999),
		flowerFoot("flower-rear-foot", 0, 1, -.5941567999999999),
		flowerFoot("flower-blue-foot", 1, 0, FLOWER_ALONG),
		flowerFoot("flower-audience-foot", 0, -1, FLOWER_ALONG)
	],
	frame: {
		minX: -.6095999999999999,
		maxX: FRAME_HX,
		minY: -.4927599999999999,
		maxY: FRAME_HY
	},
	hives: [{
		alliance: "red",
		x: -.32384999999999997,
		y: 0
	}, {
		alliance: "blue",
		x: HIVE_X,
		y: 0
	}],
	starts: {
		red: {
			x: -1.8288 + START_BACK,
			y: -12 * IN,
			headingDeg: 0
		},
		blue: {
			x: HALF - START_BACK,
			y: 12 * IN,
			headingDeg: 180
		}
	},
	estimates: [
		"POLLEN / NECTAR mass, drag, Magnus and bounce (not in the manual: weigh and film real pieces)",
		"Perimeter wall height (12 in, from the am-0481 kit)",
		"FLOWER inset from the wall and the CELL opening footprint (from figures)"
	]
};
const GAME_PRESETS = [BIOBUZZ];
function getGamePreset(id) {
	return GAME_PRESETS.find((p) => p.id === id) ?? null;
}
function upwardCell(preset, alliance, up) {
	return preset.cells.find((c) => c.alliance === alliance && c.hiveCell === up);
}
//#endregion
//#region src/shared/physics/vector.ts
function add(a, b) {
	return [
		a[0] + b[0],
		a[1] + b[1],
		a[2] + b[2]
	];
}
function sub(a, b) {
	return [
		a[0] - b[0],
		a[1] - b[1],
		a[2] - b[2]
	];
}
function scale(v, s) {
	return [
		v[0] * s,
		v[1] * s,
		v[2] * s
	];
}
function addScaled(a, b, s) {
	return [
		a[0] + b[0] * s,
		a[1] + b[1] * s,
		a[2] + b[2] * s
	];
}
function dot(a, b) {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(a, b) {
	return [
		a[1] * b[2] - a[2] * b[1],
		a[2] * b[0] - a[0] * b[2],
		a[0] * b[1] - a[1] * b[0]
	];
}
function length(v) {
	return Math.hypot(v[0], v[1], v[2]);
}
function normalize(v) {
	const len = length(v);
	if (len < 1e-12) return [
		0,
		0,
		0
	];
	return [
		v[0] / len,
		v[1] / len,
		v[2] / len
	];
}
function rotateZ(v, angle) {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	return [
		v[0] * c - v[1] * s,
		v[0] * s + v[1] * c,
		v[2]
	];
}
function distanceToBox(p, min, max) {
	const dx = Math.max(min[0] - p[0], 0, p[0] - max[0]);
	const dy = Math.max(min[1] - p[1], 0, p[1] - max[1]);
	const dz = Math.max(min[2] - p[2], 0, p[2] - max[2]);
	return Math.hypot(dx, dy, dz);
}
var Random = class {
	state;
	spare = null;
	constructor(seed = Date.now()) {
		this.state = seed >>> 0 || 1;
	}
	next() {
		let t = this.state = this.state + 1831565813 >>> 0;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	gaussian(mean = 0, stdDev = 1) {
		if (!(stdDev > 0)) return mean;
		if (this.spare !== null) {
			const z = this.spare;
			this.spare = null;
			return mean + z * stdDev;
		}
		const u1 = Math.max(1e-12, this.next());
		const u2 = this.next();
		const mag = Math.sqrt(-2 * Math.log(u1));
		this.spare = mag * Math.sin(2 * Math.PI * u2);
		return mean + mag * Math.cos(2 * Math.PI * u2) * stdDev;
	}
	chance(probability) {
		return probability > 0 && this.next() < probability;
	}
};
//#endregion
//#region src/shared/physics/PhysicsEngine.ts
function distanceToMouth(p, mouth) {
	const d = sub(p, mouth.center);
	const pu = Math.max(0, Math.abs(dot(d, mouth.u)) - mouth.halfU);
	const pv = Math.max(0, Math.abs(dot(d, mouth.v)) - mouth.halfV);
	return Math.hypot(pu, pv, dot(d, mouth.normal));
}
function mouthCrossing(a, b, mouth) {
	const sa = dot(sub(a, mouth.center), mouth.normal);
	const sb = dot(sub(b, mouth.center), mouth.normal);
	if (!(sa > 0 && sb <= 0)) return null;
	const f = sa / (sa - sb);
	const point = [
		a[0] + (b[0] - a[0]) * f,
		a[1] + (b[1] - a[1]) * f,
		a[2] + (b[2] - a[2]) * f
	];
	const d = sub(point, mouth.center);
	return {
		u: dot(d, mouth.u),
		v: dot(d, mouth.v),
		point
	};
}
const INCH = .0254;
const FTC_FIELD = {
	halfX: 72 * INCH,
	halfY: 72 * INCH,
	wallHeight: 12 * INCH
};
const DEFAULT_GAME_PIECE = {
	name: "5 in ball (placeholder - measure yours)",
	mass: .075,
	radius: 2.5 * INCH,
	dragCoefficient: .5,
	magnusScale: 1,
	maxLiftCoefficient: .4,
	inertiaFactor: 2 / 3,
	spinDecayTimeConstant: 1.5,
	floorRestitution: .6,
	wallRestitution: .5,
	frictionCoefficient: .4,
	rollingResistance: .03
};
const DEFAULT_ENVIRONMENT = {
	gravity: 9.80665,
	airDensity: 1.2,
	wind: [
		0,
		0,
		0
	],
	gustStdDev: 0,
	gustInterval: .1
};
const DEFAULT_SIMULATION_OPTIONS = {
	duration: 4,
	timeStep: .001,
	sampleInterval: .01,
	stopOnTargetHit: false,
	stopWhenAtRest: true,
	stopAfterLanding: false,
	crossingHeight: null
};
const DROP_TEST_SPEED = Math.sqrt(2 * 9.80665 * 1);
function liftCoefficient(spinParameter, magnusScale, maxCl) {
	if (spinParameter <= 0) return 0;
	const cl = spinParameter / (2.022 * spinParameter + .981);
	return Math.min(maxCl, magnusScale * cl);
}
var PhysicsEngine = class {
	piece;
	environment;
	field;
	contactNoise = null;
	constructor(piece = DEFAULT_GAME_PIECE, environment = DEFAULT_ENVIRONMENT, field = FTC_FIELD) {
		this.piece = piece;
		this.environment = environment;
		this.field = field;
	}
	get area() {
		return Math.PI * this.piece.radius * this.piece.radius;
	}
	get inertia() {
		return this.piece.inertiaFactor * this.piece.mass * this.piece.radius * this.piece.radius;
	}
	aeroForces(velocity, angularVelocity, air) {
		const { radius, dragCoefficient, magnusScale, maxLiftCoefficient } = this.piece;
		const rho = this.environment.airDensity;
		const vRel = sub(velocity, air);
		const speed = length(vRel);
		if (speed < 1e-9) return {
			drag: [
				0,
				0,
				0
			],
			magnus: [
				0,
				0,
				0
			]
		};
		const q = .5 * rho * this.area * speed * speed;
		const drag = scale(vRel, -q * dragCoefficient / speed);
		let magnus = [
			0,
			0,
			0
		];
		const spin = length(angularVelocity);
		if (spin > 1e-6) {
			const cl = liftCoefficient(radius * spin / speed, magnusScale, maxLiftCoefficient);
			magnus = scale(normalize(cross(angularVelocity, vRel)), q * cl);
		}
		return {
			drag,
			magnus
		};
	}
	derivative(v, w, air) {
		const { drag, magnus } = this.aeroForces(v, w, air);
		const invMass = 1 / this.piece.mass;
		const dv = [
			(drag[0] + magnus[0]) * invMass,
			(drag[1] + magnus[1]) * invMass,
			(drag[2] + magnus[2]) * invMass - this.environment.gravity
		];
		const tau = this.piece.spinDecayTimeConstant;
		return {
			dp: v,
			dv,
			dw: tau > 0 ? scale(w, -1 / tau) : [
				0,
				0,
				0
			]
		};
	}
	integrateFlight(state, dt, air) {
		const { position: p, velocity: v, angularVelocity: w } = state;
		const k1 = this.derivative(v, w, air);
		const v2 = addScaled(v, k1.dv, dt / 2);
		const w2 = addScaled(w, k1.dw, dt / 2);
		const k2 = this.derivative(v2, w2, air);
		const v3 = addScaled(v, k2.dv, dt / 2);
		const w3 = addScaled(w, k2.dw, dt / 2);
		const k3 = this.derivative(v3, w3, air);
		const v4 = addScaled(v, k3.dv, dt);
		const w4 = addScaled(w, k3.dw, dt);
		const k4 = this.derivative(v4, w4, air);
		const combine = (a, b, c, d) => [
			(a[0] + 2 * b[0] + 2 * c[0] + d[0]) * dt / 6,
			(a[1] + 2 * b[1] + 2 * c[1] + d[1]) * dt / 6,
			(a[2] + 2 * b[2] + 2 * c[2] + d[2]) * dt / 6
		];
		const newW = add(w, combine(k1.dw, k2.dw, k3.dw, k4.dw));
		return {
			position: add(p, combine(k1.dp, k2.dp, k3.dp, k4.dp)),
			velocity: add(v, combine(k1.dv, k2.dv, k3.dv, k4.dv)),
			angularVelocity: newW,
			orientation: integrateOrientation(state.orientation, w, newW, dt),
			time: state.time + dt
		};
	}
	resolveContacts(state, dt, events) {
		const r = this.piece.radius;
		const m = this.piece.mass;
		const I = this.inertia;
		const k = this.piece.inertiaFactor;
		const mu = this.piece.frictionCoefficient;
		const g = this.environment.gravity;
		const { halfX, halfY, wallHeight } = this.field;
		const planes = [{
			surface: "floor",
			normal: [
				0,
				0,
				1
			],
			distance: state.position[2],
			restitution: this.piece.floorRestitution
		}];
		if (state.position[2] - r < wallHeight) {
			const e = this.piece.wallRestitution;
			planes.push({
				surface: "wall+x",
				normal: [
					-1,
					0,
					0
				],
				distance: halfX - state.position[0],
				restitution: e
			}, {
				surface: "wall-x",
				normal: [
					1,
					0,
					0
				],
				distance: state.position[0] + halfX,
				restitution: e
			}, {
				surface: "wall+y",
				normal: [
					0,
					-1,
					0
				],
				distance: halfY - state.position[1],
				restitution: e
			}, {
				surface: "wall-y",
				normal: [
					0,
					1,
					0
				],
				distance: state.position[1] + halfY,
				restitution: e
			});
		}
		for (const solid of this.field.solids ?? []) {
			const contact = solidContact(solid, state.position, r);
			if (contact === null) continue;
			planes.push({
				surface: "element",
				normal: contact.normal,
				distance: contact.distance,
				restitution: solid.restitution
			});
		}
		const betaT = this.piece.tangentialRestitution ?? .2;
		const softening = this.piece.restitutionSoftening ?? .03;
		const staticRatio = this.piece.staticFrictionRatio ?? 1.2;
		const pivot = this.piece.pivotFriction ?? .1;
		for (const plane of planes) {
			const penetration = r - plane.distance;
			if (penetration <= 0) continue;
			if (plane.surface !== "floor" && plane.surface !== "element" && plane.distance < -r) continue;
			const n = plane.normal;
			state.position = addScaled(state.position, n, penetration);
			const vn = dot(state.velocity, n);
			const restThreshold = 2 * g * dt + .05;
			const impactSpeed = -vn;
			const isImpact = impactSpeed > restThreshold;
			const speedFactor = Math.min(1.15, Math.max(.5, 1 - softening * (impactSpeed - DROP_TEST_SPEED)));
			const noise = isImpact ? this.contactNoise : null;
			const eNoise = noise === null ? 0 : noise.rng.gaussian(0, noise.restitutionStdDev);
			const muHit = noise === null ? mu : Math.max(.02, mu * (1 + noise.rng.gaussian(0, noise.frictionStdDev)));
			const e = isImpact ? Math.min(.98, Math.max(0, plane.restitution * speedFactor + eNoise)) : 0;
			let normalImpulse = vn < 0 ? -(1 + e) * m * vn : 0;
			if (plane.surface === "floor") normalImpulse = Math.max(normalImpulse, m * g * dt);
			const rc = scale(n, -r);
			const vContact = add(state.velocity, cross(state.angularVelocity, rc));
			const vSlip = addScaled(vContact, n, -dot(vContact, n));
			const slipSpeed = length(vSlip);
			let tangentImpulse = scale(vSlip, -(isImpact ? 1 + betaT : 1) * m / (1 + 1 / k));
			const stickLimit = muHit * staticRatio * normalImpulse;
			const slipping = length(tangentImpulse) > stickLimit;
			if (slipping && slipSpeed > 1e-9) tangentImpulse = scale(vSlip, -muHit * normalImpulse / slipSpeed);
			state.velocity = add(state.velocity, scale(n, vn < 0 ? -(1 + e) * vn : 0));
			state.velocity = addScaled(state.velocity, tangentImpulse, 1 / m);
			state.angularVelocity = addScaled(state.angularVelocity, cross(rc, tangentImpulse), 1 / I);
			if (noise !== null && noise.bounceAngleStdDevDeg > 0) {
				const angle = noise.rng.gaussian(0, noise.bounceAngleStdDevDeg) * (Math.PI / 180);
				const vt = addScaled(state.velocity, n, -dot(state.velocity, n));
				const turned = add(scale(vt, Math.cos(angle) - 1), scale(cross(n, vt), Math.sin(angle)));
				state.velocity = add(state.velocity, turned);
			}
			const spinAlongNormal = dot(state.angularVelocity, n);
			if (Math.abs(spinAlongNormal) > 1e-9) {
				const maxDelta = pivot * mu * r * normalImpulse / I;
				const delta = Math.sign(spinAlongNormal) * Math.min(Math.abs(spinAlongNormal), maxDelta);
				state.angularVelocity = addScaled(state.angularVelocity, n, -delta);
			}
			if (plane.surface === "floor" && !isImpact && !slipping) {
				const speed = length([
					state.velocity[0],
					state.velocity[1],
					0
				]);
				const decel = this.piece.rollingResistance * g * dt;
				if (speed > 1e-9) {
					const ratio = Math.max(0, speed - decel) / speed;
					state.velocity = [
						state.velocity[0] * ratio,
						state.velocity[1] * ratio,
						state.velocity[2]
					];
					state.angularVelocity = [
						state.angularVelocity[0] * ratio,
						state.angularVelocity[1] * ratio,
						state.angularVelocity[2]
					];
				}
			}
			if (events !== null && isImpact) events.push({
				time: state.time,
				position: [...state.position],
				surface: plane.surface,
				impactSpeed,
				slipping
			});
		}
		return state;
	}
	simulate(initial, options = {}, target = null, gustSampler = null) {
		const opts = {
			...DEFAULT_SIMULATION_OPTIONS,
			...options
		};
		const dt = opts.timeStep;
		const r = this.piece.radius;
		let state = {
			position: [...initial.position],
			velocity: [...initial.velocity],
			angularVelocity: [...initial.angularVelocity],
			orientation: [...initial.orientation],
			time: initial.time
		};
		const samples = [];
		const contacts = [];
		let landing = null;
		let apex = {
			time: state.time,
			position: [...state.position]
		};
		let leftField = false;
		let crossing = null;
		let targetHit = false;
		let targetTime = null;
		let entryPosition = null;
		let entryVelocity = null;
		let closestDistance = Infinity;
		let closestTime = state.time;
		let gust = [
			0,
			0,
			0
		];
		let nextGustTime = state.time;
		let nextSampleTime = state.time;
		const record = () => {
			const air = add(this.environment.wind, gust);
			const f = this.aeroForces(state.velocity, state.angularVelocity, air);
			samples.push({
				time: state.time,
				position: [...state.position],
				velocity: [...state.velocity],
				angularVelocity: [...state.angularVelocity],
				orientation: [...state.orientation],
				dragForce: length(f.drag),
				magnusForce: length(f.magnus)
			});
		};
		const endTime = state.time + opts.duration;
		while (state.time < endTime - 1e-12) {
			if (gustSampler !== null && state.time >= nextGustTime) {
				gust = gustSampler();
				nextGustTime += this.environment.gustInterval;
			}
			if (state.time >= nextSampleTime - 1e-12) {
				record();
				nextSampleTime += opts.sampleInterval;
			}
			const air = add(this.environment.wind, gust);
			const contactCountBefore = contacts.length;
			const previousPosition = state.position;
			state = this.integrateFlight(state, dt, air);
			state = this.resolveContacts(state, dt, contacts);
			const h = opts.crossingHeight;
			if (h !== null && crossing === null && previousPosition[2] >= h && state.position[2] < h && state.velocity[2] < 0) {
				const frac = (previousPosition[2] - h) / (previousPosition[2] - state.position[2]);
				crossing = [
					previousPosition[0] + (state.position[0] - previousPosition[0]) * frac,
					previousPosition[1] + (state.position[1] - previousPosition[1]) * frac,
					h
				];
			}
			if (landing === null) {
				for (let i = contactCountBefore; i < contacts.length; i++) if (contacts[i].surface === "floor") {
					landing = {
						time: contacts[i].time,
						position: contacts[i].position
					};
					break;
				}
			}
			if (state.position[2] > apex.position[2]) apex = {
				time: state.time,
				position: [...state.position]
			};
			if (target !== null) {
				let entered;
				let d;
				if (target.mouth !== void 0) {
					const c = mouthCrossing(previousPosition, state.position, target.mouth);
					entered = c !== null && Math.abs(c.u) <= target.mouth.halfU && Math.abs(c.v) <= target.mouth.halfV;
					d = entered ? 0 : distanceToMouth(state.position, target.mouth);
				} else {
					d = distanceToBox(state.position, target.min, target.max);
					entered = d === 0 && (!target.requireDescending || state.velocity[2] < 0);
				}
				if (d < closestDistance) {
					closestDistance = d;
					closestTime = state.time;
				}
				if (!targetHit && entered) {
					targetHit = true;
					targetTime = state.time;
					entryPosition = [...state.position];
					entryVelocity = [...state.velocity];
					if (opts.stopOnTargetHit) break;
				}
			}
			if (Math.abs(state.position[0]) > this.field.halfX + 2 * r || Math.abs(state.position[1]) > this.field.halfY + 2 * r) {
				leftField = true;
				if (state.position[2] <= r) break;
			}
			if (opts.stopAfterLanding && landing !== null) break;
			if (opts.stopWhenAtRest && this.isAtRest(state)) break;
		}
		record();
		return {
			samples,
			contacts,
			target: target === null ? null : {
				hit: targetHit,
				time: targetTime,
				entryPosition,
				entryVelocity,
				closestDistance: targetHit ? 0 : closestDistance,
				closestTime: targetHit ? targetTime : closestTime
			},
			landing,
			apex,
			crossing,
			leftField,
			finalState: state
		};
	}
	isAtRest(state) {
		return state.position[2] <= this.piece.radius + .001 && length(state.velocity) < .02 && length(state.angularVelocity) * this.piece.radius < .02;
	}
};
function integrateOrientation(q, w0, w1, dt) {
	const w = [
		(w0[0] + w1[0]) / 2,
		(w0[1] + w1[1]) / 2,
		(w0[2] + w1[2]) / 2
	];
	const angle = length(w) * dt;
	if (angle < 1e-12) return q;
	const axis = normalize(w);
	const s = Math.sin(angle / 2);
	const [w1q, x1, y1, z1] = [
		Math.cos(angle / 2),
		axis[0] * s,
		axis[1] * s,
		axis[2] * s
	];
	const [w2, x2, y2, z2] = q;
	const out = [
		w1q * w2 - x1 * x2 - y1 * y2 - z1 * z2,
		w1q * x2 + x1 * w2 + y1 * z2 - z1 * y2,
		w1q * y2 - x1 * z2 + y1 * w2 + z1 * x2,
		w1q * z2 + x1 * y2 - y1 * x2 + z1 * w2
	];
	const n = Math.hypot(out[0], out[1], out[2], out[3]);
	return [
		out[0] / n,
		out[1] / n,
		out[2] / n,
		out[3] / n
	];
}
//#endregion
//#region src/shared/physics/ShotLaunch.ts
const RPM_TO_RAD_PER_SEC = 2 * Math.PI / 60;
const SPIN_MODES = [
	"none",
	"backspin",
	"topspin",
	"sidespin-left",
	"sidespin-right"
];
SHOOTER.exitAheadOfCenterM, SHOOTER.launchHeightM, SHOOTER.hoodAngleDeg, SHOOTER.turretYawDeg, SHOOTER.exitSpeedMps, SHOOTER.spinMode, SHOOTER.spinRpm;
function launchDirection(robot, shooter) {
	const yaw = robot.heading + shooter.turretYawDeg * Math.PI / 180;
	const pitch = shooter.hoodAngleDeg * Math.PI / 180;
	return [
		Math.cos(pitch) * Math.cos(yaw),
		Math.cos(pitch) * Math.sin(yaw),
		Math.sin(pitch)
	];
}
function spinVector(direction, mode, rpm) {
	const rate = Math.abs(rpm) * RPM_TO_RAD_PER_SEC;
	if (mode === "none" || rate === 0) return [
		0,
		0,
		0
	];
	let backspinAxis = normalize(cross(direction, [
		0,
		0,
		1
	]));
	if (backspinAxis[0] === 0 && backspinAxis[1] === 0 && backspinAxis[2] === 0) backspinAxis = [
		0,
		-1,
		0
	];
	switch (mode) {
		case "backspin": return scale(backspinAxis, rate);
		case "topspin": return scale(backspinAxis, -rate);
		case "sidespin-left": return [
			0,
			0,
			rate
		];
		case "sidespin-right": return [
			0,
			0,
			-rate
		];
	}
}
function computeLaunchState(robot, shooter) {
	const offsetField = rotateZ(shooter.offset, robot.heading);
	const position = [
		robot.x + offsetField[0],
		robot.y + offsetField[1],
		offsetField[2]
	];
	const direction = launchDirection(robot, shooter);
	let velocity = scale(direction, shooter.exitSpeed);
	if (shooter.inheritRobotVelocity) {
		const tangential = cross([
			0,
			0,
			robot.omega
		], [
			offsetField[0],
			offsetField[1],
			0
		]);
		velocity = add(velocity, [
			robot.vx + tangential[0],
			robot.vy + tangential[1],
			0
		]);
	}
	return {
		position,
		velocity,
		angularVelocity: spinVector(direction, shooter.spinMode, shooter.spinRpm),
		orientation: [
			1,
			0,
			0,
			0
		],
		time: 0
	};
}
//#endregion
//#region src/shared/physics/ShotErrorModel.ts
const DEG$2 = Math.PI / 180;
const ERROR_SOURCES = [
	{
		key: "exitSpeed",
		label: "Exit speed",
		description: "Shot-to-shot flywheel/contact speed variation"
	},
	{
		key: "battery",
		label: "Battery voltage",
		description: "Voltage sag and drift changing flywheel speed"
	},
	{
		key: "flywheelRecovery",
		label: "Flywheel recovery",
		description: "Speed drop between rapid-fire shots"
	},
	{
		key: "hoodAngle",
		label: "Hood angle",
		description: "Launch elevation slop, resolution, and bias"
	},
	{
		key: "turretYaw",
		label: "Turret / aim",
		description: "Shooter yaw error and bias"
	},
	{
		key: "spin",
		label: "Spin",
		description: "Spin rate variation and spin axis tilt"
	},
	{
		key: "releaseLatency",
		label: "Release latency",
		description: "Command-to-release delay while moving"
	},
	{
		key: "localization",
		label: "Localization",
		description: "Pose estimate error (position + heading)"
	},
	{
		key: "velocityEstimate",
		label: "Velocity estimate",
		description: "Shoot-on-the-move velocity error"
	},
	{
		key: "launchHeight",
		label: "Launch height",
		description: "Exit point height variation"
	},
	{
		key: "gamePiece",
		label: "Game piece",
		description: "Mass, size, drag, grip and bounce variation"
	},
	{
		key: "air",
		label: "Air",
		description: "Drafts and turbulence in the venue"
	},
	{
		key: "defense",
		label: "Defense",
		description: "Getting bumped while shooting"
	},
	{
		key: "wheelSlip",
		label: "Wheel slip",
		description: "Ball slips on the wheels: lost speed and spin"
	},
	{
		key: "launchVibration",
		label: "Launch vibration",
		description: "Frame flex and shake while driving"
	},
	{
		key: "seating",
		label: "Ball seating",
		description: "Ball sits off-center in the shooter"
	},
	{
		key: "airDensity",
		label: "Air density",
		description: "Temperature, humidity and altitude changing drag and lift"
	},
	{
		key: "surface",
		label: "Floor & walls",
		description: "Bounce randomness from seams, dust and scuffs"
	}
];
const ZERO_ERROR_MODEL = {
	exitSpeed: { stdDevPct: 0 },
	battery: {
		nominalVolts: 13,
		stdDevVolts: 0,
		referenceVolts: 13,
		speedPctPerVolt: 0
	},
	flywheelRecovery: {
		dropPct: 0,
		recoveryTauSec: .3,
		shotIntervalSec: .5
	},
	hoodAngle: {
		stdDevDeg: 0,
		biasDeg: 0
	},
	turretYaw: {
		stdDevDeg: 0,
		biasDeg: 0
	},
	spin: {
		rpmStdDevPct: 0,
		axisTiltStdDevDeg: 0
	},
	releaseLatency: {
		meanMs: 0,
		stdDevMs: 0,
		compensatedMs: 0
	},
	localization: {
		xyStdDev: 0,
		headingStdDevDeg: 0
	},
	velocityEstimate: { stdDev: 0 },
	launchHeight: { stdDev: 0 },
	gamePiece: {
		massStdDevPct: 0,
		radiusStdDev: 0,
		dragStdDevPct: 0,
		magnusStdDevPct: 0,
		restitutionStdDev: 0
	},
	air: { gustStdDev: 0 },
	defense: {
		bumpProbability: 0,
		bumpSpeedStdDev: 0,
		bumpYawStdDevDeg: 0
	},
	wheelSlip: {
		speedLossMeanPct: 0,
		speedLossStdDevPct: 0,
		spinLossMeanPct: 0,
		spinLossStdDevPct: 0
	},
	launchVibration: {
		baseStdDevDeg: 0,
		extraDegPerMps: 0
	},
	seating: { lateralStdDev: 0 },
	airDensity: { stdDevPct: 0 },
	surface: {
		restitutionStdDev: 0,
		frictionStdDev: 0,
		bounceAngleStdDevDeg: 0
	}
};
const TYPICAL_ERROR_MODEL = structuredClone(SHOT_ERROR);
function isolateErrorSources(model, keys) {
	const out = structuredClone(ZERO_ERROR_MODEL);
	for (const key of keys) out[key] = structuredClone(model[key]);
	if (!keys.includes("battery")) {
		out.battery.nominalVolts = model.battery.referenceVolts;
		out.battery.referenceVolts = model.battery.referenceVolts;
	}
	return out;
}
function rotateAbout(v, axis, angle) {
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	const kv = cross(axis, v);
	const kdv = dot(axis, v);
	return [
		v[0] * c + kv[0] * s + axis[0] * kdv * (1 - c),
		v[1] * c + kv[1] * s + axis[1] * kdv * (1 - c),
		v[2] * c + kv[2] * s + axis[2] * kdv * (1 - c)
	];
}
function sampleShot(scenario, model, rng, shotIndex = 0) {
	const robot = { ...scenario.robot };
	const shooter = {
		...scenario.shooter,
		offset: [...scenario.shooter.offset]
	};
	const piece = { ...scenario.piece };
	let speedFactor = 1 + rng.gaussian(0, model.exitSpeed.stdDevPct / 100);
	const volts = rng.gaussian(model.battery.nominalVolts, model.battery.stdDevVolts);
	speedFactor *= 1 + (volts - model.battery.referenceVolts) * model.battery.speedPctPerVolt / 100;
	if (shotIndex > 0 && model.flywheelRecovery.dropPct > 0) {
		const decay = Math.exp(-model.flywheelRecovery.shotIntervalSec / Math.max(1e-6, model.flywheelRecovery.recoveryTauSec));
		const deficit = model.flywheelRecovery.dropPct / 100 * decay * ((1 - Math.pow(decay, shotIndex)) / (1 - decay));
		speedFactor *= 1 - deficit;
	}
	shooter.exitSpeed *= Math.max(0, speedFactor);
	shooter.hoodAngleDeg += model.hoodAngle.biasDeg + rng.gaussian(0, model.hoodAngle.stdDevDeg);
	shooter.turretYawDeg += model.turretYaw.biasDeg + rng.gaussian(0, model.turretYaw.stdDevDeg);
	shooter.offset[2] += rng.gaussian(0, model.launchHeight.stdDev);
	shooter.spinRpm *= Math.max(0, 1 + rng.gaussian(0, model.spin.rpmStdDevPct / 100));
	const ws = model.wheelSlip;
	if (ws.speedLossMeanPct > 0 || ws.speedLossStdDevPct > 0) {
		const loss = Math.min(.6, Math.max(0, rng.gaussian(ws.speedLossMeanPct, ws.speedLossStdDevPct) / 100));
		shooter.exitSpeed *= 1 - loss;
	}
	if (ws.spinLossMeanPct > 0 || ws.spinLossStdDevPct > 0) {
		const loss = Math.min(1, Math.max(0, rng.gaussian(ws.spinLossMeanPct, ws.spinLossStdDevPct) / 100));
		shooter.spinRpm *= 1 - loss;
	}
	shooter.offset[1] += rng.gaussian(0, model.seating.lateralStdDev);
	robot.x += rng.gaussian(0, model.localization.xyStdDev);
	robot.y += rng.gaussian(0, model.localization.xyStdDev);
	robot.heading += rng.gaussian(0, model.localization.headingStdDevDeg) * DEG$2;
	if (Math.hypot(robot.vx, robot.vy) > .05 || Math.abs(robot.omega) > .05) {
		robot.vx += rng.gaussian(0, model.velocityEstimate.stdDev);
		robot.vy += rng.gaussian(0, model.velocityEstimate.stdDev);
	}
	{
		const lv = model.launchVibration;
		const speed = Math.hypot(robot.vx, robot.vy) + Math.abs(robot.omega) * .2;
		const jitterDeg = lv.baseStdDevDeg + lv.extraDegPerMps * speed;
		if (jitterDeg > 0) {
			shooter.hoodAngleDeg += rng.gaussian(0, jitterDeg);
			shooter.turretYawDeg += rng.gaussian(0, jitterDeg);
		}
	}
	const bumped = rng.chance(model.defense.bumpProbability);
	if (bumped) {
		robot.vx += rng.gaussian(0, model.defense.bumpSpeedStdDev);
		robot.vy += rng.gaussian(0, model.defense.bumpSpeedStdDev);
		robot.heading += rng.gaussian(0, model.defense.bumpYawStdDevDeg) * DEG$2;
	}
	const latency = (model.releaseLatency.meanMs - model.releaseLatency.compensatedMs + rng.gaussian(0, model.releaseLatency.stdDevMs)) / 1e3;
	robot.x += robot.vx * latency;
	robot.y += robot.vy * latency;
	robot.heading += robot.omega * latency;
	const gp = model.gamePiece;
	piece.mass *= Math.max(.1, 1 + rng.gaussian(0, gp.massStdDevPct / 100));
	piece.radius = Math.max(.005, piece.radius + rng.gaussian(0, gp.radiusStdDev));
	piece.dragCoefficient *= Math.max(0, 1 + rng.gaussian(0, gp.dragStdDevPct / 100));
	piece.magnusScale *= Math.max(0, 1 + rng.gaussian(0, gp.magnusStdDevPct / 100));
	const restitutionDelta = rng.gaussian(0, gp.restitutionStdDev);
	piece.floorRestitution = clamp01(piece.floorRestitution + restitutionDelta);
	piece.wallRestitution = clamp01(piece.wallRestitution + restitutionDelta);
	return {
		robot,
		shooter,
		piece,
		shotIndex,
		bumped
	};
}
function clamp01(x) {
	return Math.min(1, Math.max(0, x));
}
function simulateSampledShot(sample, scenario, model, rng, options) {
	const environment = model.airDensity.stdDevPct > 0 ? {
		...scenario.environment,
		airDensity: Math.max(.3, scenario.environment.airDensity * (1 + rng.gaussian(0, model.airDensity.stdDevPct / 100)))
	} : scenario.environment;
	const engine = new PhysicsEngine(sample.piece, environment, scenario.field);
	const sf = model.surface;
	if (sf.restitutionStdDev > 0 || sf.frictionStdDev > 0 || sf.bounceAngleStdDevDeg > 0) engine.contactNoise = {
		rng,
		restitutionStdDev: sf.restitutionStdDev,
		frictionStdDev: sf.frictionStdDev,
		bounceAngleStdDevDeg: sf.bounceAngleStdDevDeg
	};
	const initial = computeLaunchState(sample.robot, sample.shooter);
	if (model.spin.axisTiltStdDevDeg > 0 && length(initial.angularVelocity) > 0) {
		const axis = launchDirection(sample.robot, sample.shooter);
		initial.angularVelocity = rotateAbout(initial.angularVelocity, axis, rng.gaussian(0, model.spin.axisTiltStdDevDeg) * DEG$2);
	}
	const gust = model.air.gustStdDev;
	const gustSampler = gust > 0 ? () => [
		rng.gaussian(0, gust),
		rng.gaussian(0, gust),
		rng.gaussian(0, gust / 2)
	] : null;
	return engine.simulate(initial, options, scenario.target, gustSampler);
}
const DEFAULT_MONTE_CARLO_OPTIONS = {
	samples: 300,
	seed: 23511,
	burstSize: 1,
	keepTrajectories: 40,
	simulation: {
		timeStep: .002,
		sampleInterval: .02,
		duration: 3,
		stopOnTargetHit: false,
		stopAfterLanding: true
	}
};
function targetPlaneHeight(target) {
	return target.requireDescending ? target.max[2] : (target.min[2] + target.max[2]) / 2;
}
function computeDispersion(shots, scenario) {
	const pts = shots.filter((s) => s.crossing !== null).map((s) => s.crossing);
	const cx = (scenario.target.min[0] + scenario.target.max[0]) / 2;
	const cy = (scenario.target.min[1] + scenario.target.max[1]) / 2;
	if (pts.length < 2) return {
		count: pts.length,
		bias: [NaN, NaN],
		stdDev: [NaN, NaN],
		stdDevRange: NaN,
		stdDevLateral: NaN,
		variance: NaN
	};
	const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
	const my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
	const dx = cx - scenario.robot.x;
	const dy = cy - scenario.robot.y;
	const dl = Math.hypot(dx, dy) || 1;
	const ux = dx / dl;
	const uy = dy / dl;
	let sxx = 0, syy = 0, srr = 0, sll = 0;
	for (const p of pts) {
		const ex = p[0] - mx;
		const ey = p[1] - my;
		sxx += ex * ex;
		syy += ey * ey;
		const along = ex * ux + ey * uy;
		const across = -ex * uy + ey * ux;
		srr += along * along;
		sll += across * across;
	}
	const n = pts.length - 1;
	return {
		count: pts.length,
		bias: [mx - cx, my - cy],
		stdDev: [Math.sqrt(sxx / n), Math.sqrt(syy / n)],
		stdDevRange: Math.sqrt(srr / n),
		stdDevLateral: Math.sqrt(sll / n),
		variance: (sxx + syy) / n
	};
}
function computeStats(values) {
	if (values.length === 0) return {
		mean: NaN,
		stdDev: NaN,
		p50: NaN,
		p90: NaN,
		min: NaN,
		max: NaN
	};
	const sorted = [...values].sort((a, b) => a - b);
	const mean = values.reduce((a, b) => a + b, 0) / values.length;
	const variance = values.reduce((a, b) => a + (b - mean) * (b - mean), 0) / Math.max(1, values.length - 1);
	const pct = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p * (sorted.length - 1) + .5))];
	return {
		mean,
		stdDev: Math.sqrt(variance),
		p50: pct(.5),
		p90: pct(.9),
		min: sorted[0],
		max: sorted[sorted.length - 1]
	};
}
function wilsonInterval(successes, n, z = 1.96) {
	if (n === 0) return [0, 1];
	const p = successes / n;
	const denom = 1 + z * z / n;
	const center = (p + z * z / (2 * n)) / denom;
	const half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
	return [Math.max(0, center - half), Math.min(1, center + half)];
}
function runMonteCarlo(scenario, model, options = {}) {
	const opts = {
		...DEFAULT_MONTE_CARLO_OPTIONS,
		...options
	};
	opts.simulation = {
		...DEFAULT_MONTE_CARLO_OPTIONS.simulation,
		...options.simulation,
		crossingHeight: targetPlaneHeight(scenario.target)
	};
	const rng = new Random(opts.seed);
	const shots = [];
	for (let i = 0; i < opts.samples; i++) {
		const shotIndex = i % Math.max(1, opts.burstSize);
		const sample = sampleShot(scenario, model, rng, shotIndex);
		const result = simulateSampledShot(sample, scenario, model, rng, opts.simulation);
		const target = result.target;
		let entrySpeed = null;
		let entryAngleDeg = null;
		if (target.hit && target.entryVelocity !== null) {
			entrySpeed = length(target.entryVelocity);
			const horiz = Math.hypot(target.entryVelocity[0], target.entryVelocity[1]);
			entryAngleDeg = Math.atan2(-target.entryVelocity[2], horiz) * 180 / Math.PI;
		}
		shots.push({
			hit: target.hit,
			missDistance: target.closestDistance,
			landing: result.landing?.position ?? null,
			entrySpeed,
			entryAngleDeg,
			flightTime: target.hit ? target.time : result.landing?.time ?? null,
			apexHeight: result.apex.position[2],
			crossing: result.crossing,
			exitSpeed: sample.shooter.exitSpeed,
			shotIndex,
			bumped: sample.bumped,
			trajectory: i < opts.keepTrajectories ? result : null
		});
	}
	const hits = shots.filter((s) => s.hit).length;
	const entrySpeeds = shots.filter((s) => s.entrySpeed !== null).map((s) => s.entrySpeed);
	const entryAngles = shots.filter((s) => s.entryAngleDeg !== null).map((s) => s.entryAngleDeg);
	return {
		samples: shots.length,
		hits,
		hitRate: shots.length === 0 ? 0 : hits / shots.length,
		hitRateInterval: wilsonInterval(hits, shots.length),
		missDistance: computeStats(shots.map((s) => s.missDistance)),
		entrySpeed: entrySpeeds.length > 0 ? computeStats(entrySpeeds) : null,
		entryAngleDeg: entryAngles.length > 0 ? computeStats(entryAngles) : null,
		apexHeight: computeStats(shots.map((s) => s.apexHeight)),
		dispersion: computeDispersion(shots, scenario),
		shots
	};
}
function analyzeErrorBudget(scenario, model, options = {}) {
	const base = {
		...options,
		keepTrajectories: 0
	};
	const toEntry = (key, label, r, perfect) => ({
		key,
		label,
		hitRate: r.hitRate,
		hitRateInterval: r.hitRateInterval,
		hitRateCost: perfect - r.hitRate,
		missDistanceStdDev: r.missDistance.stdDev,
		dispersion: r.dispersion,
		varianceShare: NaN
	});
	const none = runMonteCarlo(scenario, ZERO_ERROR_MODEL, {
		...base,
		samples: 2
	});
	const perfect = none.hitRate;
	const entries = ERROR_SOURCES.map((source) => toEntry(source.key, source.label, runMonteCarlo(scenario, isolateErrorSources(model, [source.key]), base), perfect));
	const totalVariance = entries.reduce((sum, e) => sum + (isFinite(e.dispersion.variance) ? e.dispersion.variance : 0), 0);
	for (const e of entries) e.varianceShare = totalVariance > 0 && isFinite(e.dispersion.variance) ? e.dispersion.variance / totalVariance : 0;
	entries.sort((a, b) => b.hitRateCost - a.hitRateCost || b.varianceShare - a.varianceShare);
	return [
		toEntry("none", "Perfect robot", none, perfect),
		toEntry("all", "All sources", runMonteCarlo(scenario, model, base), perfect),
		...entries
	];
}
//#endregion
//#region src/shared/physics/ShotLab.ts
const DEG$1 = Math.PI / 180;
const SHOT_LAB_LOG_PREFIX = "/SolversSim/ShotLab";
function applyGamePreset(config) {
	const preset = getGamePreset(config.game.preset);
	if (preset === null) return config;
	const target = upwardCell(preset, config.game.alliance, config.game.upCell);
	config.target = {
		x: target.x,
		y: target.y,
		z: target.z,
		sizeX: target.sizeX,
		sizeY: target.sizeY,
		depth: target.depth,
		requireDescending: target.requireDescending
	};
	const piece = preset.pieces.find((p) => p.id === config.game.piece) ?? preset.pieces[0];
	config.game.piece = piece.id;
	config.piece = {
		massKg: piece.massKg,
		diameterM: piece.diameterM,
		dragCoefficient: piece.dragCoefficient,
		magnusScale: piece.magnusScale,
		restitution: piece.restitution,
		...config.calibration[piece.id]
	};
	return config;
}
let cachedDefault = null;
function defaultShotLabConfig() {
	if (cachedDefault === null) {
		const config = applyGamePreset(rawDefaultConfig());
		placeRobotForCell(config);
		const solution = solveShot(config);
		if (solution.converged) {
			config.shooter.exitSpeed = Math.round(solution.exitSpeed * 1e3) / 1e3;
			config.robot.headingDeg = Math.round(solution.headingDeg * 100) / 100;
		}
		cachedDefault = config;
	}
	return JSON.parse(JSON.stringify(cachedDefault));
}
function rawDefaultConfig() {
	const enabled = {};
	ERROR_SOURCES.forEach((source) => enabled[source.key] = true);
	return {
		robot: {
			x: -.32,
			y: -1.4,
			headingDeg: 90,
			vx: 0,
			vy: 0,
			omegaDegPerSec: 0
		},
		shooter: {
			offsetX: SHOOTER.exitAheadOfCenterM,
			launchHeight: SHOOTER.launchHeightM,
			hoodAngleDeg: SHOOTER.hoodAngleDeg,
			turretYawDeg: SHOOTER.turretYawDeg,
			exitSpeed: SHOOTER.exitSpeedMps,
			spinMode: SHOOTER.spinMode,
			spinRpm: SHOOTER.spinRpm,
			inheritRobotVelocity: true
		},
		target: {
			x: 1.45,
			y: 1.45,
			z: .98,
			sizeX: .4,
			sizeY: .4,
			depth: .12,
			requireDescending: true
		},
		piece: {
			massKg: DEFAULT_GAME_PIECE.mass,
			diameterM: DEFAULT_GAME_PIECE.radius * 2,
			dragCoefficient: DEFAULT_GAME_PIECE.dragCoefficient,
			magnusScale: DEFAULT_GAME_PIECE.magnusScale,
			restitution: DEFAULT_GAME_PIECE.floorRestitution
		},
		error: {
			preset: "typical",
			enabled
		},
		monteCarlo: {
			samples: 300,
			burstSize: 1,
			seed: 23511
		},
		autoAim: true,
		game: {
			preset: GAME_PRESETS[0].id,
			alliance: "red",
			upCell: "audience",
			piece: GAME_PRESETS[0].pieces[0].id
		},
		calibration: {},
		measurements: {
			dropHeight: 1,
			bounceHeight: 0,
			shots: [
				0,
				1,
				2
			].map(() => ({
				exitSpeed: 0,
				hoodAngleDeg: 45,
				launchHeight: .3,
				landingDistance: 0
			}))
		}
	};
}
function mergeShotLabConfig(saved) {
	const base = defaultShotLabConfig();
	if (typeof saved !== "object" || saved === null) return base;
	const s = saved;
	return applyGamePreset({
		robot: {
			...base.robot,
			...s.robot
		},
		shooter: {
			...base.shooter,
			...s.shooter
		},
		target: {
			...base.target,
			...s.target
		},
		piece: {
			...base.piece,
			...s.piece
		},
		error: {
			preset: s.error?.preset === "zero" ? "zero" : "typical",
			enabled: {
				...base.error.enabled,
				...s.error?.enabled
			}
		},
		monteCarlo: {
			...base.monteCarlo,
			...s.monteCarlo
		},
		autoAim: typeof s.autoAim === "boolean" ? s.autoAim : base.autoAim,
		game: {
			preset: typeof s.game?.preset === "string" ? s.game.preset : base.game.preset,
			alliance: s.game?.alliance === "blue" ? "blue" : "red",
			upCell: s.game?.upCell === "audience" ? "audience" : "rear",
			piece: typeof s.game?.piece === "string" ? s.game.piece : base.game.piece
		},
		calibration: typeof s.calibration === "object" && s.calibration !== null ? s.calibration : {},
		measurements: {
			dropHeight: Number(s.measurements?.dropHeight ?? base.measurements.dropHeight),
			bounceHeight: Number(s.measurements?.bounceHeight ?? base.measurements.bounceHeight),
			shots: base.measurements.shots.map((shot, i) => ({
				...shot,
				...s.measurements?.shots?.[i]
			}))
		}
	});
}
function buildTargetZone(config) {
	const t = config.target;
	const zone = {
		name: "Target",
		min: [
			t.x - t.sizeX / 2,
			t.y - t.sizeY / 2,
			t.z - t.depth / 2
		],
		max: [
			t.x + t.sizeX / 2,
			t.y + t.sizeY / 2,
			t.z + t.depth / 2
		],
		requireDescending: t.requireDescending
	};
	const preset = getGamePreset(config.game.preset);
	if (preset !== null) {
		const cell = upwardCell(preset, config.game.alliance, config.game.upCell);
		if (cell.mouth !== void 0) zone.mouth = cell.mouth;
	}
	return zone;
}
function placeRobotForCell(config) {
	const preset = getGamePreset(config.game.preset);
	if (preset === null) return;
	const mouth = upwardCell(preset, config.game.alliance, config.game.upCell).mouth;
	if (mouth === void 0) return;
	const r = config.robot;
	const facing = Math.sign(mouth.normal[1]);
	if (Math.sign(r.x) !== Math.sign(mouth.center[0])) r.x = -r.x;
	if (Math.sign(r.y - mouth.center[1]) !== facing) r.y = mouth.center[1] + facing * Math.abs(r.y - mouth.center[1]);
	const limit = FTC_FIELD.halfY - .25;
	r.y = Math.max(-limit, Math.min(limit, r.y));
}
function buildGamePiece(config) {
	const p = config.piece;
	return {
		...DEFAULT_GAME_PIECE,
		name: "Shot Lab piece",
		mass: p.massKg,
		radius: p.diameterM / 2,
		dragCoefficient: p.dragCoefficient,
		magnusScale: p.magnusScale,
		floorRestitution: p.restitution,
		wallRestitution: Math.max(0, p.restitution - .1)
	};
}
function buildScenario(config) {
	const r = config.robot;
	const s = config.shooter;
	return {
		robot: {
			x: r.x,
			y: r.y,
			heading: r.headingDeg * DEG$1,
			vx: r.vx,
			vy: r.vy,
			omega: r.omegaDegPerSec * DEG$1
		},
		shooter: {
			offset: [
				s.offsetX,
				0,
				s.launchHeight
			],
			hoodAngleDeg: s.hoodAngleDeg,
			turretYawDeg: s.turretYawDeg,
			exitSpeed: s.exitSpeed,
			spinMode: s.spinMode,
			spinRpm: s.spinRpm,
			inheritRobotVelocity: s.inheritRobotVelocity
		},
		piece: buildGamePiece(config),
		environment: DEFAULT_ENVIRONMENT,
		field: shotField(config),
		target: buildTargetZone(config)
	};
}
function shotField(config) {
	if (getGamePreset(config.game.preset)?.id !== "biobuzz") return FTC_FIELD;
	const angles = hiveAnglesForShot(config.game.alliance, config.game.upCell, config.game.hiveAngles);
	return {
		...FTC_FIELD,
		solids: hiveSolids(angles)
	};
}
function buildErrorModel(config) {
	return isolateErrorSources(config.error.preset === "zero" ? ZERO_ERROR_MODEL : TYPICAL_ERROR_MODEL, ERROR_SOURCES.map((s) => s.key).filter((key) => config.error.enabled[key]));
}
const NOMINAL_OPTIONS = {
	duration: 4,
	timeStep: .001,
	sampleInterval: .01,
	stopAfterLanding: false
};
const SOLVER_OPTIONS = {
	duration: 3,
	timeStep: .002,
	sampleInterval: .05,
	stopAfterLanding: true
};
function simulateNominal(scenario) {
	return new PhysicsEngine(scenario.piece, scenario.environment, scenario.field).simulate(computeLaunchState(scenario.robot, scenario.shooter), {
		...NOMINAL_OPTIONS,
		crossingHeight: targetPlaneHeight(scenario.target)
	}, scenario.target);
}
function aimPlaneHeight(target) {
	return targetPlaneHeight(target);
}
function measureMiss(scenario) {
	const engine = new PhysicsEngine(scenario.piece, scenario.environment, {
		...scenario.field,
		solids: void 0
	});
	const mouth = scenario.target.mouth;
	if (mouth !== void 0) {
		const result = engine.simulate(computeLaunchState(scenario.robot, scenario.shooter), {
			...SOLVER_OPTIONS,
			sampleInterval: .004
		});
		for (let i = 1; i < result.samples.length; i++) {
			const c = mouthCrossing(result.samples[i - 1].position, result.samples[i].position, mouth);
			if (c === null) continue;
			const dx = mouth.center[0] - scenario.robot.x;
			const dy = mouth.center[1] - scenario.robot.y;
			const dl = Math.hypot(dx, dy) || 1;
			const ex = c.point[0] - mouth.center[0];
			const ey = c.point[1] - mouth.center[1];
			return {
				range: c.v,
				lateral: (-ex * dy + ey * dx) / dl,
				tooLow: false
			};
		}
		return {
			range: NaN,
			lateral: NaN,
			tooLow: true
		};
	}
	const planeZ = aimPlaneHeight(scenario.target);
	const result = engine.simulate(computeLaunchState(scenario.robot, scenario.shooter), {
		...SOLVER_OPTIONS,
		crossingHeight: planeZ
	});
	const cx = (scenario.target.min[0] + scenario.target.max[0]) / 2;
	const cy = (scenario.target.min[1] + scenario.target.max[1]) / 2;
	const dx = cx - scenario.robot.x;
	const dy = cy - scenario.robot.y;
	const dl = Math.hypot(dx, dy) || 1;
	const ux = dx / dl;
	const uy = dy / dl;
	if (result.crossing === null) return {
		range: NaN,
		lateral: NaN,
		tooLow: result.apex.position[2] < planeZ
	};
	const ex = result.crossing[0] - cx;
	const ey = result.crossing[1] - cy;
	return {
		range: ex * ux + ey * uy,
		lateral: -ex * uy + ey * ux,
		tooLow: false
	};
}
function minimumShotDistance(config) {
	const rise = (config.target.requireDescending ? config.target.z + config.target.depth / 2 : config.target.z) - config.shooter.launchHeight;
	const tan = Math.tan(config.shooter.hoodAngleDeg * DEG$1);
	if (rise <= 0) return 0;
	if (tan <= 0) return Infinity;
	return 2 * rise / tan;
}
function solveShot(config, tolerance = .005) {
	const scenario = buildScenario(config);
	const t = config.target;
	if (config.autoAim) scenario.robot.heading = Math.atan2(t.y - scenario.robot.y, t.x - scenario.robot.x) - scenario.shooter.turretYawDeg * DEG$1;
	const dist = Math.hypot(t.x - scenario.robot.x, t.y - scenario.robot.y);
	let lo = .5;
	let hi = 25;
	let miss = {
		range: NaN,
		lateral: NaN,
		tooLow: true
	};
	let iterations = 0;
	for (; iterations < 60; iterations++) {
		scenario.shooter.exitSpeed = (lo + hi) / 2;
		miss = measureMiss(scenario);
		const short = miss.tooLow || !isNaN(miss.range) && miss.range < 0;
		if (isNaN(miss.range) && !miss.tooLow) hi = scenario.shooter.exitSpeed;
		else if (short) lo = scenario.shooter.exitSpeed;
		else hi = scenario.shooter.exitSpeed;
		if (config.autoAim && !isNaN(miss.lateral)) scenario.robot.heading -= Math.atan2(miss.lateral, Math.max(.2, dist));
		if (!isNaN(miss.range) && Math.abs(miss.range) < tolerance && (!config.autoAim || Math.abs(miss.lateral) < tolerance) || hi - lo < 1e-4) break;
	}
	return {
		converged: !isNaN(miss.range) && Math.abs(miss.range) < tolerance * 4 && (!config.autoAim || Math.abs(miss.lateral) < tolerance * 4),
		exitSpeed: scenario.shooter.exitSpeed,
		headingDeg: scenario.robot.heading / DEG$1,
		miss,
		iterations: iterations + 1
	};
}
function runShotLab(config, includeBudget, onStage = null) {
	const start = Date.now();
	const scenario = buildScenario(config);
	const model = buildErrorModel(config);
	const mcOptions = {
		samples: Math.max(1, Math.round(config.monteCarlo.samples)),
		burstSize: Math.max(1, Math.round(config.monteCarlo.burstSize)),
		seed: Math.round(config.monteCarlo.seed),
		keepTrajectories: 30
	};
	const nominal = simulateNominal(scenario);
	const nominalMiss = measureMiss(scenario);
	onStage?.("Monte Carlo");
	const monteCarlo = runMonteCarlo(scenario, model, mcOptions);
	if (includeBudget) onStage?.("error budget");
	return {
		config,
		scenario,
		nominal,
		nominalMiss,
		monteCarlo,
		budget: includeBudget ? analyzeErrorBudget(scenario, model, mcOptions).filter((e) => e.key === "none" || e.key === "all" || config.error.enabled[e.key]) : null,
		durationMs: Date.now() - start
	};
}
function downsample(items, maxCount) {
	if (items.length <= maxCount) return items;
	const out = [];
	const step = (items.length - 1) / (maxCount - 1);
	for (let i = 0; i < maxCount; i++) out.push(items[Math.round(i * step)]);
	return out;
}
function safeKey(label) {
	return label.replace(/[^A-Za-z0-9]+/g, "");
}
function writeShotLabToLog(log, run, startTime) {
	const P = SHOT_LAB_LOG_PREFIX;
	log.deleteFieldsWithPrefix(P);
	const t0 = startTime;
	const L = simToLogTranslation;
	log.putPose("/SolversSim/ShotLab/Robot", t0, {
		translation: L([run.scenario.robot.x, run.scenario.robot.y]),
		rotation: simToLogHeading(run.scenario.robot.heading)
	});
	const tz = run.scenario.target;
	log.putTranslation3d("/SolversSim/ShotLab/Target", t0, L([
		(tz.min[0] + tz.max[0]) / 2,
		(tz.min[1] + tz.max[1]) / 2,
		(tz.min[2] + tz.max[2]) / 2
	]));
	for (const s of run.nominal.samples) {
		const t = t0 + s.time;
		log.putTranslation3d("/SolversSim/ShotLab/Nominal/Ball", t, L(s.position));
		log.putNumber("/SolversSim/ShotLab/Nominal/Speed", t, length(s.velocity));
		log.putNumber("/SolversSim/ShotLab/Nominal/Height", t, s.position[2]);
		log.putNumber("/SolversSim/ShotLab/Nominal/DragForce", t, s.dragForce);
		log.putNumber("/SolversSim/ShotLab/Nominal/MagnusForce", t, s.magnusForce);
		log.putNumber("/SolversSim/ShotLab/Nominal/SpinRPM", t, length(s.angularVelocity) / RPM_TO_RAD_PER_SEC);
	}
	log.putTranslation3dArray("/SolversSim/ShotLab/Nominal/Trajectory", t0, downsample(run.nominal.samples, 200).map((s) => L(s.position)));
	log.putBoolean("/SolversSim/ShotLab/Nominal/Hit", t0, run.nominal.target?.hit ?? false);
	log.putNumber("/SolversSim/ShotLab/Nominal/RangeMiss", t0, run.nominalMiss.range);
	log.putNumber("/SolversSim/ShotLab/Nominal/LateralMiss", t0, run.nominalMiss.lateral);
	log.putNumber("/SolversSim/ShotLab/Nominal/ApexHeight", t0, run.nominal.apex.position[2]);
	const mc = run.monteCarlo;
	mc.shots.filter((s) => s.trajectory !== null).forEach((s, i) => {
		log.putTranslation3dArray("/SolversSim/ShotLab/MonteCarlo/Trajectories/" + i.toString(), t0, downsample(s.trajectory.samples, 60).map((x) => L(x.position)));
	});
	log.putTranslation3dArray("/SolversSim/ShotLab/MonteCarlo/Crossings", t0, mc.shots.filter((s) => s.crossing !== null).map((s) => L(s.crossing)));
	log.putTranslation3dArray("/SolversSim/ShotLab/MonteCarlo/Landings", t0, mc.shots.filter((s) => s.landing !== null).map((s) => L(s.landing)));
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/Samples", t0, mc.samples);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/HitRate", t0, mc.hitRate);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/HitRateLow95", t0, mc.hitRateInterval[0]);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/HitRateHigh95", t0, mc.hitRateInterval[1]);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/MissDistanceMean", t0, mc.missDistance.mean);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/DispersionRangeStdDev", t0, mc.dispersion.stdDevRange);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/DispersionLateralStdDev", t0, mc.dispersion.stdDevLateral);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/BiasX", t0, mc.dispersion.bias[0]);
	log.putNumber("/SolversSim/ShotLab/MonteCarlo/BiasY", t0, mc.dispersion.bias[1]);
	if (mc.entrySpeed) log.putNumber("/SolversSim/ShotLab/MonteCarlo/EntrySpeedMean", t0, mc.entrySpeed.mean);
	if (mc.entryAngleDeg) log.putNumber("/SolversSim/ShotLab/MonteCarlo/EntryAngleMeanDeg", t0, mc.entryAngleDeg.mean);
	mc.shots.forEach((s, i) => {
		const t = t0 + i * .01;
		log.putNumber("/SolversSim/ShotLab/MonteCarlo/PerShot/ExitSpeed", t, s.exitSpeed);
		log.putNumber("/SolversSim/ShotLab/MonteCarlo/PerShot/MissDistance", t, s.missDistance);
		log.putBoolean("/SolversSim/ShotLab/MonteCarlo/PerShot/Hit", t, s.hit);
	});
	if (run.budget !== null) for (const e of run.budget) {
		const base = "/SolversSim/ShotLab/ErrorBudget/" + safeKey(e.label);
		log.putNumber(base + "/HitRate", t0, e.hitRate);
		log.putNumber(base + "/HitRateCost", t0, e.hitRateCost);
		log.putNumber(base + "/VarianceShare", t0, e.varianceShare);
		log.putNumber(base + "/DispersionRangeStdDev", t0, e.dispersion.stdDevRange);
		log.putNumber(base + "/DispersionLateralStdDev", t0, e.dispersion.stdDevLateral);
	}
}
//#endregion
//#region src/shared/physics/AutoShotCheck.ts
const DEG = Math.PI / 180;
const DEFAULT_AUTO_CHECK_OPTIONS = {
	samples: 200,
	seed: 23511,
	spinMode: "backspin",
	spinRpm: "rolling"
};
function withExitSpeed(scenario, exitSpeed, rollingSpin) {
	const spinRpm = rollingSpin ? scenario.shooter.spinRpm * exitSpeed / scenario.shooter.exitSpeed : scenario.shooter.spinRpm;
	return {
		...scenario,
		shooter: {
			...scenario.shooter,
			exitSpeed,
			spinRpm
		}
	};
}
function centeringExitSpeed(scenario, rollingSpin) {
	const s0 = scenario.shooter.exitSpeed;
	const offset = (speed) => {
		const miss = measureMiss(withExitSpeed(scenario, speed, rollingSpin));
		return miss.tooLow || !isFinite(miss.range) ? -Infinity : miss.range;
	};
	let lo = .85 * s0;
	let hi = 1.15 * s0;
	if (offset(lo) > 0 || offset(hi) < 0) return NaN;
	for (let i = 0; i < 22; i++) {
		const mid = (lo + hi) / 2;
		if (offset(mid) < 0) lo = mid;
		else hi = mid;
	}
	return (lo + hi) / 2;
}
function targetFor(config, cell) {
	const preset = getGamePreset(config.game.preset) ?? getGamePreset("biobuzz");
	if (preset === null || cell === null) return null;
	const t = upwardCell(preset, cell.alliance, cell.hiveCell);
	return {
		name: t.name,
		min: [
			t.x - t.sizeX / 2,
			t.y - t.sizeY / 2,
			t.z - t.depth / 2
		],
		max: [
			t.x + t.sizeX / 2,
			t.y + t.sizeY / 2,
			t.z + t.depth / 2
		],
		requireDescending: t.requireDescending,
		mouth: t.mouth
	};
}
function scenarioForShot(shot, config, spin, target) {
	const [rvx, rvy] = shot.robotVelocity;
	const u = [
		shot.velocity[0] - rvx,
		shot.velocity[1] - rvy,
		shot.velocity[2]
	];
	const horizontal = Math.hypot(u[0], u[1]);
	const yaw = Math.atan2(u[1], u[0]);
	return {
		robot: {
			x: shot.position[0],
			y: shot.position[1],
			heading: yaw,
			vx: rvx,
			vy: rvy,
			omega: 0
		},
		shooter: {
			offset: [
				0,
				0,
				shot.position[2]
			],
			hoodAngleDeg: Math.atan2(u[2], horizontal) / DEG,
			turretYawDeg: 0,
			exitSpeed: Math.hypot(u[0], u[1], u[2]),
			spinMode: spin.mode,
			spinRpm: spin.rpm,
			inheritRobotVelocity: true
		},
		piece: buildGamePiece(config),
		environment: DEFAULT_ENVIRONMENT,
		field: shot.cell === null ? FTC_FIELD : {
			...FTC_FIELD,
			solids: hiveSolids(hiveAnglesForShot(shot.cell.alliance, shot.cell.hiveCell))
		},
		target
	};
}
function flyNominal(scenario) {
	const result = new PhysicsEngine(scenario.piece, scenario.environment, scenario.field).simulate(computeLaunchState(scenario.robot, scenario.shooter), {
		duration: 3,
		timeStep: .001,
		sampleInterval: .05,
		stopAfterLanding: true,
		crossingHeight: targetPlaneHeight(scenario.target)
	}, scenario.target);
	return {
		hit: result.target?.hit ?? false,
		crossing: result.crossing
	};
}
function describeMouthOffset(offset, half) {
	if (!isFinite(offset)) return "short";
	const cm = (offset * 100).toFixed(1);
	const side = Math.abs(offset) < .01 ? "center" : offset > 0 ? "high" : "low";
	const out = isFinite(half) && Math.abs(offset) > half ? " (out)" : "";
	return (offset >= 0 ? "+" : "") + cm + " cm " + side + out;
}
function describeTune(exit, tuned, pIn, tunedPIn) {
	if (!isFinite(tuned) || !isFinite(tunedPIn)) return "—";
	if (tunedPIn <= pIn + .02) return "keep";
	const d = tuned - exit;
	return (d >= 0 ? "+" : "") + d.toFixed(2) + " m/s (" + (d >= 0 ? "+" : "") + (d / exit * 100).toFixed(1) + "%) → " + Math.round(tunedPIn * 100) + "%";
}
function countDistribution(probabilities) {
	let dist = [1];
	for (const p of probabilities) {
		const next = new Array(dist.length + 1).fill(0);
		dist.forEach((q, k) => {
			next[k] += q * (1 - p);
			next[k + 1] += q * p;
		});
		dist = next;
	}
	return dist;
}
function percentile(dist, fraction) {
	let total = 0;
	for (let k = 0; k < dist.length; k++) {
		total += dist[k];
		if (total >= fraction - 1e-12) return k;
	}
	return dist.length - 1;
}
function analyzeAutoShots(shots, config, options = {}) {
	const start = Date.now();
	const opts = {
		...DEFAULT_AUTO_CHECK_OPTIONS,
		...options
	};
	const model = buildErrorModel(config);
	const piece = buildGamePiece(config);
	const results = [];
	shots.forEach((shot, index) => {
		const target = targetFor(config, shot.cell);
		const relative = [
			shot.velocity[0] - shot.robotVelocity[0],
			shot.velocity[1] - shot.robotVelocity[1],
			shot.velocity[2]
		];
		const exitSpeed = Math.hypot(...relative);
		const elevationDeg = Math.atan2(relative[2], Math.hypot(relative[0], relative[1])) / DEG;
		const spinRpm = opts.spinRpm === "rolling" ? exitSpeed / piece.radius / RPM_TO_RAD_PER_SEC : Math.max(0, opts.spinRpm);
		if (target === null) {
			results.push({
				shot,
				exitSpeed,
				elevationDeg,
				spinRpm,
				noSpinHit: false,
				spinHit: false,
				magnusShift: NaN,
				pIn: NaN,
				pInInterval: [NaN, NaN],
				mouthOffset: NaN,
				mouthHalfHeight: NaN,
				tunedExitSpeed: NaN,
				tunedPIn: NaN
			});
			return;
		}
		const noSpin = flyNominal(scenarioForShot(shot, config, {
			mode: "none",
			rpm: 0
		}, target));
		const spinScenario = scenarioForShot(shot, config, {
			mode: opts.spinMode,
			rpm: spinRpm
		}, target);
		const withSpin = flyNominal(spinScenario);
		let magnusShift = NaN;
		let mouthOffset = NaN;
		if (target.mouth !== void 0) {
			const a = measureMiss(scenarioForShot(shot, config, {
				mode: "none",
				rpm: 0
			}, target));
			const b = measureMiss(spinScenario);
			if (isFinite(a.range) && isFinite(b.range)) magnusShift = b.range - a.range;
			if (!b.tooLow && isFinite(b.range)) mouthOffset = b.range;
		} else if (noSpin.crossing !== null && withSpin.crossing !== null) {
			const h = Math.hypot(relative[0], relative[1]) || 1;
			const ux = relative[0] / h;
			const uy = relative[1] / h;
			magnusShift = (withSpin.crossing[0] - noSpin.crossing[0]) * ux + (withSpin.crossing[1] - noSpin.crossing[1]) * uy;
		}
		const mcOptions = {
			samples: Math.max(10, Math.round(opts.samples)),
			seed: opts.seed + index * 7919,
			burstSize: 1,
			keepTrajectories: 0
		};
		const mc = runMonteCarlo(spinScenario, model, mcOptions);
		let tunedExitSpeed = NaN;
		let tunedPIn = NaN;
		if (target.mouth !== void 0) {
			tunedExitSpeed = centeringExitSpeed(spinScenario, opts.spinRpm === "rolling");
			if (isFinite(tunedExitSpeed)) tunedPIn = runMonteCarlo(withExitSpeed(spinScenario, tunedExitSpeed, opts.spinRpm === "rolling"), model, mcOptions).hitRate;
		}
		results.push({
			shot,
			exitSpeed,
			elevationDeg,
			spinRpm,
			noSpinHit: noSpin.hit,
			spinHit: withSpin.hit,
			magnusShift,
			pIn: mc.hitRate,
			pInInterval: mc.hitRateInterval,
			mouthOffset,
			mouthHalfHeight: target.mouth?.halfV ?? NaN,
			tunedExitSpeed,
			tunedPIn
		});
	});
	const probabilities = results.map((r) => isFinite(r.pIn) ? r.pIn : 0);
	const distribution = countDistribution(probabilities);
	const expectedIn = probabilities.reduce((a, b) => a + b, 0);
	const variance = probabilities.reduce((a, p) => a + p * (1 - p), 0);
	const tunedProbabilities = results.map((r, i) => isFinite(r.tunedPIn) ? Math.max(r.tunedPIn, probabilities[i]) : probabilities[i]);
	const tunedDistribution = countDistribution(tunedProbabilities);
	return {
		shots: results,
		robotSimIn: shots.filter((s) => s.robotSimResult === "in").length,
		noSpinIn: results.filter((r) => r.noSpinHit).length,
		spinIn: results.filter((r) => r.spinHit).length,
		expectedIn,
		stdDevIn: Math.sqrt(variance),
		distribution,
		range90: [percentile(distribution, .05), percentile(distribution, .95)],
		tunedExpectedIn: tunedProbabilities.reduce((a, b) => a + b, 0),
		tunedRange90: [percentile(tunedDistribution, .05), percentile(tunedDistribution, .95)],
		durationMs: Date.now() - start
	};
}
function simulateRandomMatch(shots, config, options = {}, seed = Date.now(), burstGap = .6) {
	const opts = {
		...DEFAULT_AUTO_CHECK_OPTIONS,
		...options
	};
	const model = buildErrorModel(config);
	const piece = buildGamePiece(config);
	const rng = new Random(seed);
	const results = [];
	let burstIndex = 0;
	shots.forEach((shot, index) => {
		burstIndex = index > 0 && shot.time - shots[index - 1].time < burstGap ? burstIndex + 1 : 0;
		const target = targetFor(config, shot.cell);
		if (target === null) {
			results.push({
				index,
				time: shot.time,
				hit: false,
				path: []
			});
			return;
		}
		const exitSpeed = Math.hypot(shot.velocity[0] - shot.robotVelocity[0], shot.velocity[1] - shot.robotVelocity[1], shot.velocity[2]);
		const spinRpm = opts.spinRpm === "rolling" ? exitSpeed / piece.radius / RPM_TO_RAD_PER_SEC : Math.max(0, opts.spinRpm);
		const scenario = scenarioForShot(shot, config, {
			mode: opts.spinMode,
			rpm: spinRpm
		}, target);
		const trajectory = simulateSampledShot(sampleShot(scenario, model, rng, burstIndex), scenario, model, rng, {
			duration: 4,
			timeStep: .002,
			sampleInterval: .02,
			stopOnTargetHit: false,
			stopAfterLanding: false,
			stopWhenAtRest: true,
			crossingHeight: targetPlaneHeight(target)
		});
		const hit = trajectory.target?.hit ?? false;
		const t0 = trajectory.samples.length > 0 ? trajectory.samples[0].time : 0;
		results.push({
			index,
			time: shot.time,
			hit,
			path: hit ? [] : trajectory.samples.map((sampleState) => ({
				time: shot.time + sampleState.time - t0,
				position: [...sampleState.position]
			}))
		});
	});
	return {
		seed,
		shots: results,
		inCount: results.filter((r) => r.hit).length
	};
}
//#endregion
export { cellMouth as A, MECHANISMS as B, computeLaunchState as C, Random as D, PhysicsEngine as E, simToLogTranslation as F, BATTERY as I, DRIVETRAIN as L, hiveSolids as M, mirrorCell as N, BIOBUZZ as O, simToLogHeading as P, GAME_PIECES as R, SPIN_MODES as S, FTC_FIELD as T, solidContact as V, ERROR_SOURCES as _, SHOT_LAB_LOG_PREFIX as a, simulateSampledShot as b, buildGamePiece as c, mergeShotLabConfig as d, minimumShotDistance as f, writeShotLabToLog as g, solveShot as h, simulateRandomMatch as i, getGamePreset as j, GAME_PRESETS as k, buildScenario as l, runShotLab as m, describeMouthOffset as n, applyGamePreset as o, placeRobotForCell as p, describeTune as r, buildErrorModel as s, analyzeAutoShots as t, defaultShotLabConfig as u, ZERO_ERROR_MODEL as v, DEFAULT_ENVIRONMENT as w, targetPlaneHeight as x, sampleShot as y, LOOSE_BALLS as z };
