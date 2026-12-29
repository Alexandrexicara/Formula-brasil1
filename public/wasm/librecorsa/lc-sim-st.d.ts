/* tslint:disable */
/* eslint-disable */

/**
 * The sim world the worker steps (`WasmSimWorldLike` in `wasm-loader.ts`): an [`lc_ai::SimWorld`] on flat ground
 * until a track is loaded. Every method is a thin wrapper; the logic and its errors are the world's.
 */
export class WasmSimWorld {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Cancels a pending AI pit request for grid place `car_idx` (`SimWorld::ai_pit_cancel`).
     *
     * # Errors
     * Invalid grid slot or no spawned car at `car_idx`.
     */
    ai_pit_cancel(car_idx: number): void;
    /**
     * Schedules an AI pit stop for grid place `car_idx` into pit box `box_idx` (`SimWorld::ai_pit_request`):
     * `{compound, serviceS, repair, fuelKg}`.
     *
     * # Errors
     * Requires V4, a loaded pit lane, a valid active AI car not already in the pit lane, valid `box_idx`, and valid JSON.
     */
    ai_pit_request(car_idx: number, box_idx: number, json: string): void;
    /**
     * The limits the AI driver of the car at grid place `car_idx` plans on, for the page's caps to read the same
     * numbers: `[grip, n, then n rows of speed (m/s), cornering (g), braking (g), full-throttle acceleration (g)]`,
     * level ground, before the grip share (the plan's braking at `v` is `braking_g(v) · 9.80665 · grip`, linear
     * between rows, held past the ends). Empty for an empty place or a car with no AI driver.
     */
    ai_plan_limits(car_idx: number): Float32Array;
    /**
     * How full each grid place's battery is (`SimWorld::battery_shares`), a share of its store, by grid place; −1 with
     * no car or no battery there.
     */
    battery_shares(): Float32Array;
    /**
     * The limits V4's driver plans on in a registered car with no car id (a converted car's): `{}` measures them, about
     * a second's work, and what it returns given back takes them as they are (`SimWorld::car_limits_json`).
     *
     * # Errors
     * No car registered under the code, a car with a car id (V4 has its limits), or limits that are none.
     */
    car_limits_json(vehicle_code: number, json: string): string;
    /**
     * Hands grid place `car_idx`'s car back to its command (`SimWorld::disable_ai_driver`).
     *
     * # Errors
     * No car there.
     */
    disable_ai_driver(car_idx: number): void;
    /**
     * Grid place `car_idx`'s car driven by an autonomous driver on line `line_id` (0: the AI track's centre), its plan
     * on the car's measured limits (`SimWorld::enable_ai_driver_on_line`): `{skill?, aggression?, lineOffsetM?, lookS?,
     * gripScale?}`, as text.
     *
     * # Errors
     * No AI track, no car there, a line not loaded, or JSON that is not such a driver.
     */
    enable_ai_driver(car_idx: number, line_id: number, json: string): void;
    /**
     * Time trials: the road held at full grip, or let go (`SimWorld::hold_full_grip`).
     */
    hold_full_grip(on: boolean): void;
    /**
     * Starts the live track evolution: a lap of `track_length_m`, the road at `base_track_temp_c` (°C). Its 64
     * sectors reach the shared buffer's track flux from the next call.
     */
    init_track_evolution(track_length_m: number, base_track_temp_c: number): void;
    /**
     * Line `line_id` (1..15) on the loaded AI track from `s_n`, interleaved `[s0, n0, s1, n1, …]` (m along the lap,
     * ascending; m across, + right), read onto the AI track's grid (`SimWorld::load_ai_line`); the grid's length.
     *
     * # Errors
     * No AI track, a bad id, or points that are not a line.
     */
    load_ai_line(line_id: number, s_n: Float64Array | number[]): number;
    /**
     * The AI track from the circuit's track data (`SimWorld::load_ai_track_json`): `{metadata: {lengthMeters},
     * samples: [{p, w, b?, kL?, kR?}]}`, as text. Where each car is on the lap comes from it: the circuit's zones,
     * energy sectors and Overtake lines.
     *
     * # Errors
     * Track data that does not build an AI track.
     */
    load_ai_track_json(json: string): void;
    /**
     * The circuit as the cars are told of it (`SimWorld::load_circuit_json`): `{lapLengthM, drsZones,
     * straightZones, brakeAheadM, ersCircuit}` as the TS session builds them, as text.
     *
     * # Errors
     * JSON that is not a circuit.
     */
    load_circuit_json(json: string): void;
    /**
     * Loads the circuit's pit lane geometry, speed-limit zone, and pit boxes (`SimWorld::load_pit_lane_json`).
     *
     * # Errors
     * Invalid JSON or pit lane parameters.
     */
    load_pit_lane_json(json: string): void;
    /**
     * An `LCS4` v1 chassis setup for car `car_idx` (0..19).
     *
     * # Errors
     * A bad index or a setup that does not decode.
     */
    load_setup_lcs4(car_idx: number, bytes: Uint8Array | number[]): void;
    /**
     * The circuit's ground (`LCTG` v1).
     *
     * # Errors
     * The blob does not decode.
     */
    load_track_lctg(bytes: Uint8Array | number[]): void;
    /**
     * The circuit's barriers (`LCTW` v1).
     *
     * # Errors
     * The blob does not decode.
     */
    load_walls_lctw(bytes: Uint8Array | number[]): void;
    /**
     * Measure a private V4 flying lap from `{fuelKg, waterMm?}`, returning `{lapS, fuelKgPerLap}`.
     *
     * # Errors
     * Invalid inputs, missing track, line or car, or no complete flying lap.
     */
    measure_lap(vehicle_code: number, line_id: number, json: string): string;
    /**
     * An empty world on flat ground at y = 0 whose cars run the V4 physics.
     */
    constructor();
    /**
     * An empty world on flat ground at y = 0 whose cars run the V3 physics.
     */
    static new_v3(): WasmSimWorld;
    /**
     * A pit stop's work on grid place `car_idx`'s car (`SimWorld::pit_service_json`): `{newSet, compound?, repair, fuelKg?}`.
     *
     * # Errors
     * A bad index or JSON, or no car there.
     */
    pit_service_json(car_idx: number, json: string): void;
    /**
     * Moves grid place `car_idx`'s car (`SimWorld::place_car`): world m, rad, m/s; its damage, fuel and tyres kept.
     *
     * # Errors
     * No car there, or a value not finite or a negative speed.
     */
    place_car(car_idx: number, x: number, y: number, z: number, yaw_rad: number, speed_ms: number): void;
    /**
     * Registers the car `vehicle_code` names from its JSON, passed through as it is: a bare car config, or the
     * envelope `{"config": {...}, "garage"?: {...}, "fuel"?: {...}, "carId"?: "lc25"}`: the car's garage tables, its
     * profile's fuel flow and its model id, by which V4 gives a measured car its own values
     * (`SimWorld::register_car_config_json`).
     *
     * # Errors
     * The JSON is not a car config, or the envelope's garage, fuel or car id does not read.
     */
    register_car_config_json(vehicle_code: number, json: string): void;
    /**
     * The road starts over at its preset's rubber (`SimWorld::reset_track_evolution`).
     *
     * # Errors
     * No evolution running.
     */
    reset_track_evolution(): void;
    /**
     * Grid place `car_idx`'s car leaves the race (`SimWorld::retire_car`): parked, out of contact, not stepped.
     *
     * # Errors
     * No car there.
     */
    retire_car(car_idx: number): void;
    /**
     * Grid place `car_idx`'s aero package (`SimWorld::set_aero_json`): `{packageDeg: [front, rear]}`, as text.
     *
     * # Errors
     * A bad index or package.
     */
    set_aero_json(car_idx: number, json: string): void;
    /**
     * Changes grid place `car_idx`'s driver live: `{skill?, aggression?, lineOffsetM?, lookS?}`, as text.
     *
     * # Errors
     * No car or driver there, or JSON that is not such a change.
     */
    set_ai_driver_json(car_idx: number, json: string): void;
    /**
     * The circuit's air (kg/m³; at 27 °C for a car with weather of its own: `SimWorld::set_air_density`).
     */
    set_air_density(rho: number): void;
    /**
     * Restore a V4 field car's remaining fuel and whether it burns.
     *
     * # Errors
     * An invalid load or a slot without a V4 field car.
     */
    set_car_fuel(car_idx: number, kg: number, burns: boolean): void;
    /**
     * Holds grid place `car_idx`'s driven car (`SimWorld::set_car_hold`): `mode` 1 GRID, 2 PARKED, 0 FREE after
     * `release_in_steps` steps.
     *
     * # Errors
     * No car or driver there, or a mode past 2.
     */
    set_car_hold(car_idx: number, mode: number, release_in_steps: number): void;
    /**
     * Grid place `car_idx`'s damage level (`SimWorld::set_damage_level`): `"off"`, `"reduced"` or `"full"`.
     *
     * # Errors
     * A bad index or name.
     */
    set_damage_level(car_idx: number, level: string): void;
    /**
     * The player's driver layer for grid place `car_idx` (`SimWorld::set_driver_aids`): the JSON
     * `serializeDriverAidsJson` writes, or the flat form, as text.
     *
     * # Errors
     * A bad index, or JSON that is not a driver layer.
     */
    set_driver_aids(car_idx: number, json: string): void;
    /**
     * Whether grid place `car_idx`'s fuel burns (`SimWorld::set_fuel_use`: the realism's fuel use, or a race's fuel).
     *
     * # Errors
     * A bad index.
     */
    set_fuel_use(car_idx: number, on: boolean): void;
    /**
     * Whether each HUD frame carries the start of the state's digest (`SimWorld::hash_in_hud`): on unless set.
     */
    set_hash_in_hud(on: boolean): void;
    /**
     * Grid place `car_idx`'s cockpit dials turned while driving (`SimWorld::set_live_controls_json`), as text:
     * `{brakeBiasPct?, brakeBiasRangePct?, brakeMigrationPct?, engineMap?, ersMode?, motorDeployKw?, regenKw?,
     * driveMode?, tcLevel?, tc2Level?, tcSlipAngleLevel?, absLevel?, diffEntry?, diffMid?, diffExit?}`.
     * On the car at once and kept for the place.
     *
     * # Errors
     * A bad index or JSON.
     */
    set_live_controls_json(car_idx: number, json: string): void;
    /**
     * The overtaking aids of grid place `car_idx` (`SimWorld::set_overtaking_rules`): `"straight-mode-2026"`,
     * `"drs-rear"` or `"none"`.
     *
     * # Errors
     * A bad index or name.
     */
    set_overtaking_rules(car_idx: number, rules: string): void;
    /**
     * Grid place `car_idx`'s driver on the page's racecraft alone (`on`) or its own (`SimWorld::set_page_racecraft`).
     * The first field command a driven car gets turns it on; `disable_ai_driver` and a spawn turn it off.
     *
     * # Errors
     * No car or driver there.
     */
    set_page_racecraft(car_idx: number, on: boolean): void;
    /**
     * Race control's calls on grid place `car_idx` (`SimWorld::set_race_control_json`), a patch as text:
     * `{aidsLocked?, safetyCar?, pitLane?, autoOvertake?}`.
     *
     * # Errors
     * A bad index or JSON.
     */
    set_race_control_json(car_idx: number, json: string): void;
    /**
     * A race's fuel load in the car at grid place `car_idx` (`SimWorld::set_race_fuel`, the TS's `setRaceFuel`): `need_kg`
     * (kg) plus, with `own_offset`, the garage's `fuelDeltaKg`, within the car's tank. `need_kg` undefined or null takes
     * the race's load out and fills the garage's.
     *
     * # Errors
     * A bad index, no car at the place, or a `need_kg` that is not finite.
     */
    set_race_fuel(car_idx: number, need_kg: number | null | undefined, own_offset: boolean): void;
    /**
     * Whether grid place `car_idx`'s car races, and its session (`SimWorld::set_race_session_json`): `{inRace?,
     * timeTrial?}` or `{session: "practice" | "qualifying" | "timeTrial" | "race"}`, as text.
     *
     * # Errors
     * A bad index or session.
     */
    set_race_session_json(car_idx: number, json: string): void;
    /**
     * Online: the other players' cars for the next `step_sab_image` (`SimWorld::set_remote_cars`): 19 entries of 16
     * `f32`s (304), each `[tag, x, y, z, fwd_x, fwd_z, vx, vy, vz, yaw_rate (+ right), half_length, half_width,
     * centre_ahead, mass, yaw_inertia, age_s]`, tag 0 for an empty slot. Copied; latched at the next batch's start.
     *
     * # Errors
     * A feed of another length.
     */
    set_remote_cars(feed: Float32Array | number[]): void;
    /**
     * Sets the V4 sector split gates along the lap (`s2_m` starts S2, `s3_m` starts S3; `SimWorld::set_sector_gates`).
     *
     * # Errors
     * Invalid or out-of-range gate distances.
     */
    set_sector_gates(s2_m: number, s3_m: number): void;
    /**
     * The session's realism (`SimWorld::set_sim_realism_json`, the TS's `setSimRealism`), as text: `"casual"`,
     * `"standard"` or `"full"`, or `{tyreWearScale, thermalGripScale, fuelUse, coldGarageStart, wetSeverity}`.
     *
     * # Errors
     * Not a level or the flags.
     */
    set_sim_realism_json(json: string): void;
    /**
     * The sky over the circuit for the V4 road's heat (`SimWorld::set_sky`): sunlight on level ground after the cloud
     * (W/m²), cloud cover and relative humidity (0..1), the air (°C).
     *
     * # Errors
     * A value not finite or out of its range.
     */
    set_sky(solar_wm2: number, cloud: number, humidity: number, air_c: number): void;
    /**
     * The road's rubber at a start and its evolution's rate (`SimWorld::set_track_surface_json`): `{preset,
     * timeScale}`.
     *
     * # Errors
     * JSON that is not a surface.
     */
    set_track_surface_json(json: string): void;
    /**
     * Grid place `car_idx`'s tyres (`SimWorld::set_tyres_json`): `{compound?, coldGarageStart?, coldPressurePsi?:
     * {fl, fr, rl, rr}, camberDeg?: {front, rear}}`, as text.
     *
     * # Errors
     * A bad index or choice.
     */
    set_tyres_json(car_idx: number, json: string): void;
    /**
     * Standing water on the road (mm), for every car without weather of its own.
     */
    set_water_mm(water_mm: number): void;
    /**
     * The weather under grid place `car_idx`'s car (`SimWorld::set_weather_json`): `{waterMm, wetness, ambientC,
     * wheelWaterMm?, windVxMs?, windVzMs?, lowGrip?, lineWaterMm?, trackTempC?}`, as text.
     *
     * # Errors
     * A bad index or sample.
     */
    set_weather_json(car_idx: number, json: string): void;
    /**
     * The wind over the circuit (m/s, world x and z), for every car without weather of its own.
     */
    set_wind(wind_x_ms: number, wind_z_ms: number): void;
    /**
     * Settles cars about to be spawned, one a thread of the pool, for `spawn_car` to take (`SimWorld::settle_ahead`):
     * `places` is six numbers a car, grid place, vehicle code, x, z, heading and speed. How many are still to settle.
     *
     * # Errors
     * `places` is not that.
     */
    settle_ahead(places: Float64Array | number[]): number;
    /**
     * Flashback's slots (140 until set; empty ones cost nothing).
     */
    snapshot_capacity(): number;
    /**
     * Frees every snapshot (a session's end); the capacity stays.
     */
    snapshot_clear(): void;
    /**
     * Puts the world back to the snapshot in `slot` and returns its step; the slot keeps it. The poses, HUD and
     * field frame are written again on the next step.
     *
     * # Errors
     * A slot past the capacity or an empty one; nothing changes.
     */
    snapshot_restore(slot: number): number;
    /**
     * Saves the whole world into `slot` (over what was there; between step batches) and returns the step saved.
     *
     * # Errors
     * A slot past the capacity; nothing changes.
     */
    snapshot_save(slot: number): number;
    /**
     * Makes the ring `slots` slots (at most 1024): the snapshots past it are freed, the rest kept. A weak device
     * asks for fewer.
     *
     * # Errors
     * Over 1024 slots; nothing changes.
     */
    snapshot_set_capacity(slots: number): void;
    /**
     * The step saved in `slot`, or −1 when it is empty or past the capacity.
     */
    snapshot_step(slot: number): number;
    /**
     * A car of `vehicle_code` at grid place `car_idx`.
     *
     * # Errors
     * A bad index, an unknown code, or a pose that is not finite.
     */
    spawn_car(car_idx: number, vehicle_code: number, x: number, y: number, z: number, yaw_rad: number, speed_ms: number): void;
    /**
     * Starts lap-1 race timing simultaneously for every spawned car at the current sim clock without resetting
     * damage or seeds (`SimWorld::start_race_clock`).
     */
    start_race_clock(): void;
    /**
     * A race's start (`SimWorld::start_race`): every car's damage repaired and reseeded from `field_seed` and
     * `race_count`, its AI control reset, its race lap-1 clock started, the contact log cleared.
     */
    start_race(field_seed: number, race_count: number): void;
    /**
     * SHA-256 of the canonical sim state, 64 lowercase hex digits.
     */
    state_sha256_hex(): string;
    /**
     * `steps` fixed steps on the worker's 27,648-byte image of the shared buffer; the tick.
     *
     * # Errors
     * An image shorter than the buffer, or `steps` outside 1..=1000.
     */
    step_500hz(sab_bytes: Uint8Array, steps: number): number;
    /**
     * The unloaded tyre radius (m) of the car at grid place `car_idx`, `[front, rear]`, on its current compound: the
     * radius its physics runs (on V4, the car's real tyre size where V4 has one), which can differ from the config's
     * or the model's. The tyre's unloaded bottom is the pose frame's `wheel_hub_y` less this. Read it after
     * `spawn_car` and again after a tyre change; empty for an empty place.
     */
    tyre_radii_m(car_idx: number): Float64Array;
    /**
     * Which V4 parts grid place `car_idx`'s car runs, for a debug readout (`SimWorld::v4_coverage_json`): `{v4,
     * tyre: [front, rear], aeroMap4d, wishbone: [front, rear], drivelineCn, heaveInerter: [front, rear], calibration}`,
     * as text. `calibration` is what V4 applied to the car: `{physicsModel, identified, calibrated, massKg, lateral,
     * longitudinal, loadCurve, brakeTorqueNm, cureCompounds, fuelFlow, dragScale, aeroKit, powerScale, crankTorqueData,
     * tyreSize: [{width, radius, rimRadius}, …], rotatingInertia: {wheelFront, wheelRear, engine}, tyreMassKg: [front,
     * rear], upshiftRpm, tsParity}`.
     *
     * # Errors
     * A bad index, or no car there.
     */
    v4_coverage_json(car_idx: number): string;
    /**
     * Grid place `car_idx`'s car leaves a race that is over (`SimWorld::withdraw_car`): as `retire_car`, not seated on
     * the ground first.
     *
     * # Errors
     * No car there.
     */
    withdraw_car(car_idx: number): void;
}

/**
 * SHA-256 (lowercase hex) of the lc-sim ABI layout fingerprint text.
 */
export function abi_layout_fingerprint_hex(): string;

/**
 * Bytes the TS side must allocate for the shared sim buffer.
 */
export function abi_total_bytes(): number;

/**
 * SHA-256 (lowercase hex) of the 10,000-vector lc-math determinism golden.
 */
export function determinism_golden_hex(): string;

/**
 * V4's physics revision (`lc_sim::V4_PHYSICS_REVISION`): a new number whenever how a V4 car drives changes.
 */
export function v4_physics_revision(): number;

/**
 * Whether this bundle was built with the `wasm-threads` feature.
 */
export function wasm_has_threads(): boolean;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_wasmsimworld_free: (a: number, b: number) => void;
    readonly abi_layout_fingerprint_hex: () => [number, number];
    readonly abi_total_bytes: () => number;
    readonly determinism_golden_hex: () => [number, number];
    readonly v4_physics_revision: () => number;
    readonly wasm_has_threads: () => number;
    readonly wasmsimworld_ai_pit_cancel: (a: number, b: number) => [number, number];
    readonly wasmsimworld_ai_pit_request: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly wasmsimworld_ai_plan_limits: (a: number, b: number) => [number, number];
    readonly wasmsimworld_battery_shares: (a: number) => [number, number];
    readonly wasmsimworld_car_limits_json: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly wasmsimworld_disable_ai_driver: (a: number, b: number) => [number, number];
    readonly wasmsimworld_enable_ai_driver: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly wasmsimworld_hold_full_grip: (a: number, b: number) => void;
    readonly wasmsimworld_init_track_evolution: (a: number, b: number, c: number) => void;
    readonly wasmsimworld_load_ai_line: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly wasmsimworld_load_ai_track_json: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_load_circuit_json: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_load_pit_lane_json: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_load_setup_lcs4: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_load_track_lctg: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_load_walls_lctw: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_measure_lap: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly wasmsimworld_new: () => number;
    readonly wasmsimworld_new_v3: () => number;
    readonly wasmsimworld_pit_service_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_place_car: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => [number, number];
    readonly wasmsimworld_register_car_config_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_reset_track_evolution: (a: number) => [number, number];
    readonly wasmsimworld_retire_car: (a: number, b: number) => [number, number];
    readonly wasmsimworld_set_aero_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_ai_driver_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_air_density: (a: number, b: number) => void;
    readonly wasmsimworld_set_car_fuel: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_car_hold: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_damage_level: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_driver_aids: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_fuel_use: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_hash_in_hud: (a: number, b: number) => void;
    readonly wasmsimworld_set_live_controls_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_overtaking_rules: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_page_racecraft: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_race_control_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_race_fuel: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly wasmsimworld_set_race_session_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_remote_cars: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_sector_gates: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_sim_realism_json: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_sky: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly wasmsimworld_set_track_surface_json: (a: number, b: number, c: number) => [number, number];
    readonly wasmsimworld_set_tyres_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_water_mm: (a: number, b: number) => void;
    readonly wasmsimworld_set_weather_json: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wasmsimworld_set_wind: (a: number, b: number, c: number) => void;
    readonly wasmsimworld_settle_ahead: (a: number, b: number, c: number) => [number, number, number];
    readonly wasmsimworld_snapshot_capacity: (a: number) => number;
    readonly wasmsimworld_snapshot_clear: (a: number) => void;
    readonly wasmsimworld_snapshot_restore: (a: number, b: number) => [number, number, number];
    readonly wasmsimworld_snapshot_save: (a: number, b: number) => [number, number, number];
    readonly wasmsimworld_snapshot_set_capacity: (a: number, b: number) => [number, number];
    readonly wasmsimworld_snapshot_step: (a: number, b: number) => number;
    readonly wasmsimworld_spawn_car: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number];
    readonly wasmsimworld_start_race: (a: number, b: number, c: number) => void;
    readonly wasmsimworld_start_race_clock: (a: number) => void;
    readonly wasmsimworld_state_sha256_hex: (a: number) => [number, number];
    readonly wasmsimworld_step_500hz: (a: number, b: number, c: number, d: any, e: number) => [number, number, number];
    readonly wasmsimworld_tyre_radii_m: (a: number, b: number) => [number, number];
    readonly wasmsimworld_v4_coverage_json: (a: number, b: number) => [number, number, number, number];
    readonly wasmsimworld_withdraw_car: (a: number, b: number) => [number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
