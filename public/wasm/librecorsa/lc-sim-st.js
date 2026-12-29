/* @ts-self-types="./lc-sim-st.d.ts" */

/**
 * The sim world the worker steps (`WasmSimWorldLike` in `wasm-loader.ts`): an [`lc_ai::SimWorld`] on flat ground
 * until a track is loaded. Every method is a thin wrapper; the logic and its errors are the world's.
 */
export class WasmSimWorld {
    static __wrap(ptr) {
        const obj = Object.create(WasmSimWorld.prototype);
        obj.__wbg_ptr = ptr;
        WasmSimWorldFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WasmSimWorldFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wasmsimworld_free(ptr, 0);
    }
    /**
     * Cancels a pending AI pit request for grid place `car_idx` (`SimWorld::ai_pit_cancel`).
     *
     * # Errors
     * Invalid grid slot or no spawned car at `car_idx`.
     * @param {number} car_idx
     */
    ai_pit_cancel(car_idx) {
        const ret = wasm.wasmsimworld_ai_pit_cancel(this.__wbg_ptr, car_idx);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Schedules an AI pit stop for grid place `car_idx` into pit box `box_idx` (`SimWorld::ai_pit_request`):
     * `{compound, serviceS, repair, fuelKg}`.
     *
     * # Errors
     * Requires V4, a loaded pit lane, a valid active AI car not already in the pit lane, valid `box_idx`, and valid JSON.
     * @param {number} car_idx
     * @param {number} box_idx
     * @param {string} json
     */
    ai_pit_request(car_idx, box_idx, json) {
        const val2 = +car_idx;
        const val3 = +box_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_ai_pit_request(this.__wbg_ptr, val2, val3, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The limits the AI driver of the car at grid place `car_idx` plans on, for the page's caps to read the same
     * numbers: `[grip, n, then n rows of speed (m/s), cornering (g), braking (g), full-throttle acceleration (g)]`,
     * level ground, before the grip share (the plan's braking at `v` is `braking_g(v) · 9.80665 · grip`, linear
     * between rows, held past the ends). Empty for an empty place or a car with no AI driver.
     * @param {number} car_idx
     * @returns {Float32Array}
     */
    ai_plan_limits(car_idx) {
        const ret = wasm.wasmsimworld_ai_plan_limits(this.__wbg_ptr, car_idx);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * How full each grid place's battery is (`SimWorld::battery_shares`), a share of its store, by grid place; −1 with
     * no car or no battery there.
     * @returns {Float32Array}
     */
    battery_shares() {
        const ret = wasm.wasmsimworld_battery_shares(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * The limits V4's driver plans on in a registered car with no car id (a converted car's): `{}` measures them, about
     * a second's work, and what it returns given back takes them as they are (`SimWorld::car_limits_json`).
     *
     * # Errors
     * No car registered under the code, a car with a car id (V4 has its limits), or limits that are none.
     * @param {number} vehicle_code
     * @param {string} json
     * @returns {string}
     */
    car_limits_json(vehicle_code, json) {
        let deferred4_0;
        let deferred4_1;
        try {
            const val2 = +vehicle_code;
            const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.wasmsimworld_car_limits_json(this.__wbg_ptr, val2, ptr0, len0);
            var ptr3 = ret[0];
            var len3 = ret[1];
            if (ret[3]) {
                ptr3 = 0; len3 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred4_0 = ptr3;
            deferred4_1 = len3;
            return getStringFromWasm0(ptr3, len3);
        } finally {
            wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
        }
    }
    /**
     * Hands grid place `car_idx`'s car back to its command (`SimWorld::disable_ai_driver`).
     *
     * # Errors
     * No car there.
     * @param {number} car_idx
     */
    disable_ai_driver(car_idx) {
        const ret = wasm.wasmsimworld_disable_ai_driver(this.__wbg_ptr, car_idx);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s car driven by an autonomous driver on line `line_id` (0: the AI track's centre), its plan
     * on the car's measured limits (`SimWorld::enable_ai_driver_on_line`): `{skill?, aggression?, lineOffsetM?, lookS?,
     * gripScale?}`, as text.
     *
     * # Errors
     * No AI track, no car there, a line not loaded, or JSON that is not such a driver.
     * @param {number} car_idx
     * @param {number} line_id
     * @param {string} json
     */
    enable_ai_driver(car_idx, line_id, json) {
        const val2 = +car_idx;
        const val3 = +line_id;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_enable_ai_driver(this.__wbg_ptr, val2, val3, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Time trials: the road held at full grip, or let go (`SimWorld::hold_full_grip`).
     * @param {boolean} on
     */
    hold_full_grip(on) {
        wasm.wasmsimworld_hold_full_grip(this.__wbg_ptr, on);
    }
    /**
     * Starts the live track evolution: a lap of `track_length_m`, the road at `base_track_temp_c` (°C). Its 64
     * sectors reach the shared buffer's track flux from the next call.
     * @param {number} track_length_m
     * @param {number} base_track_temp_c
     */
    init_track_evolution(track_length_m, base_track_temp_c) {
        wasm.wasmsimworld_init_track_evolution(this.__wbg_ptr, track_length_m, base_track_temp_c);
    }
    /**
     * Line `line_id` (1..15) on the loaded AI track from `s_n`, interleaved `[s0, n0, s1, n1, …]` (m along the lap,
     * ascending; m across, + right), read onto the AI track's grid (`SimWorld::load_ai_line`); the grid's length.
     *
     * # Errors
     * No AI track, a bad id, or points that are not a line.
     * @param {number} line_id
     * @param {Float64Array | number[]} s_n
     * @returns {number}
     */
    load_ai_line(line_id, s_n) {
        const val2 = +line_id;
        const ptr0 = passArrayF64ToWasm0(s_n, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_ai_line(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * The AI track from the circuit's track data (`SimWorld::load_ai_track_json`): `{metadata: {lengthMeters},
     * samples: [{p, w, b?, kL?, kR?}]}`, as text. Where each car is on the lap comes from it: the circuit's zones,
     * energy sectors and Overtake lines.
     *
     * # Errors
     * Track data that does not build an AI track.
     * @param {string} json
     */
    load_ai_track_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_ai_track_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The circuit as the cars are told of it (`SimWorld::load_circuit_json`): `{lapLengthM, drsZones,
     * straightZones, brakeAheadM, ersCircuit}` as the TS session builds them, as text.
     *
     * # Errors
     * JSON that is not a circuit.
     * @param {string} json
     */
    load_circuit_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_circuit_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Loads the circuit's pit lane geometry, speed-limit zone, and pit boxes (`SimWorld::load_pit_lane_json`).
     *
     * # Errors
     * Invalid JSON or pit lane parameters.
     * @param {string} json
     */
    load_pit_lane_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_pit_lane_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * An `LCS4` v1 chassis setup for car `car_idx` (0..19).
     *
     * # Errors
     * A bad index or a setup that does not decode.
     * @param {number} car_idx
     * @param {Uint8Array | number[]} bytes
     */
    load_setup_lcs4(car_idx, bytes) {
        const val2 = +car_idx;
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_setup_lcs4(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The circuit's ground (`LCTG` v1).
     *
     * # Errors
     * The blob does not decode.
     * @param {Uint8Array | number[]} bytes
     */
    load_track_lctg(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_track_lctg(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The circuit's barriers (`LCTW` v1).
     *
     * # Errors
     * The blob does not decode.
     * @param {Uint8Array | number[]} bytes
     */
    load_walls_lctw(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_load_walls_lctw(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Measure a private V4 flying lap from `{fuelKg, waterMm?}`, returning `{lapS, fuelKgPerLap}`.
     *
     * # Errors
     * Invalid inputs, missing track, line or car, or no complete flying lap.
     * @param {number} vehicle_code
     * @param {number} line_id
     * @param {string} json
     * @returns {string}
     */
    measure_lap(vehicle_code, line_id, json) {
        let deferred5_0;
        let deferred5_1;
        try {
            const val2 = +vehicle_code;
            const val3 = +line_id;
            const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.wasmsimworld_measure_lap(this.__wbg_ptr, val2, val3, ptr0, len0);
            var ptr4 = ret[0];
            var len4 = ret[1];
            if (ret[3]) {
                ptr4 = 0; len4 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred5_0 = ptr4;
            deferred5_1 = len4;
            return getStringFromWasm0(ptr4, len4);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
    /**
     * An empty world on flat ground at y = 0 whose cars run the V4 physics.
     */
    constructor() {
        const ret = wasm.wasmsimworld_new();
        this.__wbg_ptr = ret;
        WasmSimWorldFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * An empty world on flat ground at y = 0 whose cars run the V3 physics.
     * @returns {WasmSimWorld}
     */
    static new_v3() {
        const ret = wasm.wasmsimworld_new_v3();
        return WasmSimWorld.__wrap(ret);
    }
    /**
     * A pit stop's work on grid place `car_idx`'s car (`SimWorld::pit_service_json`): `{newSet, compound?, repair, fuelKg?}`.
     *
     * # Errors
     * A bad index or JSON, or no car there.
     * @param {number} car_idx
     * @param {string} json
     */
    pit_service_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_pit_service_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Moves grid place `car_idx`'s car (`SimWorld::place_car`): world m, rad, m/s; its damage, fuel and tyres kept.
     *
     * # Errors
     * No car there, or a value not finite or a negative speed.
     * @param {number} car_idx
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} yaw_rad
     * @param {number} speed_ms
     */
    place_car(car_idx, x, y, z, yaw_rad, speed_ms) {
        const ret = wasm.wasmsimworld_place_car(this.__wbg_ptr, car_idx, x, y, z, yaw_rad, speed_ms);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Registers the car `vehicle_code` names from its JSON, passed through as it is: a bare car config, or the
     * envelope `{"config": {...}, "garage"?: {...}, "fuel"?: {...}, "carId"?: "lc25"}`: the car's garage tables, its
     * profile's fuel flow and its model id, by which V4 gives a measured car its own values
     * (`SimWorld::register_car_config_json`).
     *
     * # Errors
     * The JSON is not a car config, or the envelope's garage, fuel or car id does not read.
     * @param {number} vehicle_code
     * @param {string} json
     */
    register_car_config_json(vehicle_code, json) {
        const val2 = +vehicle_code;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_register_car_config_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The road starts over at its preset's rubber (`SimWorld::reset_track_evolution`).
     *
     * # Errors
     * No evolution running.
     */
    reset_track_evolution() {
        const ret = wasm.wasmsimworld_reset_track_evolution(this.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s car leaves the race (`SimWorld::retire_car`): parked, out of contact, not stepped.
     *
     * # Errors
     * No car there.
     * @param {number} car_idx
     */
    retire_car(car_idx) {
        const ret = wasm.wasmsimworld_retire_car(this.__wbg_ptr, car_idx);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s aero package (`SimWorld::set_aero_json`): `{packageDeg: [front, rear]}`, as text.
     *
     * # Errors
     * A bad index or package.
     * @param {number} car_idx
     * @param {string} json
     */
    set_aero_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_aero_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Changes grid place `car_idx`'s driver live: `{skill?, aggression?, lineOffsetM?, lookS?}`, as text.
     *
     * # Errors
     * No car or driver there, or JSON that is not such a change.
     * @param {number} car_idx
     * @param {string} json
     */
    set_ai_driver_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_ai_driver_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The circuit's air (kg/m³; at 27 °C for a car with weather of its own: `SimWorld::set_air_density`).
     * @param {number} rho
     */
    set_air_density(rho) {
        wasm.wasmsimworld_set_air_density(this.__wbg_ptr, rho);
    }
    /**
     * Restore a V4 field car's remaining fuel and whether it burns.
     *
     * # Errors
     * An invalid load or a slot without a V4 field car.
     * @param {number} car_idx
     * @param {number} kg
     * @param {boolean} burns
     */
    set_car_fuel(car_idx, kg, burns) {
        const ret = wasm.wasmsimworld_set_car_fuel(this.__wbg_ptr, car_idx, kg, burns);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Holds grid place `car_idx`'s driven car (`SimWorld::set_car_hold`): `mode` 1 GRID, 2 PARKED, 0 FREE after
     * `release_in_steps` steps.
     *
     * # Errors
     * No car or driver there, or a mode past 2.
     * @param {number} car_idx
     * @param {number} mode
     * @param {number} release_in_steps
     */
    set_car_hold(car_idx, mode, release_in_steps) {
        const ret = wasm.wasmsimworld_set_car_hold(this.__wbg_ptr, car_idx, mode, release_in_steps);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s damage level (`SimWorld::set_damage_level`): `"off"`, `"reduced"` or `"full"`.
     *
     * # Errors
     * A bad index or name.
     * @param {number} car_idx
     * @param {string} level
     */
    set_damage_level(car_idx, level) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(level, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_damage_level(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The player's driver layer for grid place `car_idx` (`SimWorld::set_driver_aids`): the JSON
     * `serializeDriverAidsJson` writes, or the flat form, as text.
     *
     * # Errors
     * A bad index, or JSON that is not a driver layer.
     * @param {number} car_idx
     * @param {string} json
     */
    set_driver_aids(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_driver_aids(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Whether grid place `car_idx`'s fuel burns (`SimWorld::set_fuel_use`: the realism's fuel use, or a race's fuel).
     *
     * # Errors
     * A bad index.
     * @param {number} car_idx
     * @param {boolean} on
     */
    set_fuel_use(car_idx, on) {
        const ret = wasm.wasmsimworld_set_fuel_use(this.__wbg_ptr, car_idx, on);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Whether each HUD frame carries the start of the state's digest (`SimWorld::hash_in_hud`): on unless set.
     * @param {boolean} on
     */
    set_hash_in_hud(on) {
        wasm.wasmsimworld_set_hash_in_hud(this.__wbg_ptr, on);
    }
    /**
     * Grid place `car_idx`'s cockpit dials turned while driving (`SimWorld::set_live_controls_json`), as text:
     * `{brakeBiasPct?, brakeBiasRangePct?, brakeMigrationPct?, engineMap?, ersMode?, motorDeployKw?, regenKw?,
     * driveMode?, tcLevel?, tc2Level?, tcSlipAngleLevel?, absLevel?, diffEntry?, diffMid?, diffExit?}`.
     * On the car at once and kept for the place.
     *
     * # Errors
     * A bad index or JSON.
     * @param {number} car_idx
     * @param {string} json
     */
    set_live_controls_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_live_controls_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The overtaking aids of grid place `car_idx` (`SimWorld::set_overtaking_rules`): `"straight-mode-2026"`,
     * `"drs-rear"` or `"none"`.
     *
     * # Errors
     * A bad index or name.
     * @param {number} car_idx
     * @param {string} rules
     */
    set_overtaking_rules(car_idx, rules) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(rules, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_overtaking_rules(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s driver on the page's racecraft alone (`on`) or its own (`SimWorld::set_page_racecraft`).
     * The first field command a driven car gets turns it on; `disable_ai_driver` and a spawn turn it off.
     *
     * # Errors
     * No car or driver there.
     * @param {number} car_idx
     * @param {boolean} on
     */
    set_page_racecraft(car_idx, on) {
        const ret = wasm.wasmsimworld_set_page_racecraft(this.__wbg_ptr, car_idx, on);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Race control's calls on grid place `car_idx` (`SimWorld::set_race_control_json`), a patch as text:
     * `{aidsLocked?, safetyCar?, pitLane?, autoOvertake?}`.
     *
     * # Errors
     * A bad index or JSON.
     * @param {number} car_idx
     * @param {string} json
     */
    set_race_control_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_race_control_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * A race's fuel load in the car at grid place `car_idx` (`SimWorld::set_race_fuel`, the TS's `setRaceFuel`): `need_kg`
     * (kg) plus, with `own_offset`, the garage's `fuelDeltaKg`, within the car's tank. `need_kg` undefined or null takes
     * the race's load out and fills the garage's.
     *
     * # Errors
     * A bad index, no car at the place, or a `need_kg` that is not finite.
     * @param {number} car_idx
     * @param {number | null | undefined} need_kg
     * @param {boolean} own_offset
     */
    set_race_fuel(car_idx, need_kg, own_offset) {
        const ret = wasm.wasmsimworld_set_race_fuel(this.__wbg_ptr, car_idx, !isLikeNone(need_kg), isLikeNone(need_kg) ? 0 : need_kg, own_offset);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Whether grid place `car_idx`'s car races, and its session (`SimWorld::set_race_session_json`): `{inRace?,
     * timeTrial?}` or `{session: "practice" | "qualifying" | "timeTrial" | "race"}`, as text.
     *
     * # Errors
     * A bad index or session.
     * @param {number} car_idx
     * @param {string} json
     */
    set_race_session_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_race_session_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Online: the other players' cars for the next `step_sab_image` (`SimWorld::set_remote_cars`): 19 entries of 16
     * `f32`s (304), each `[tag, x, y, z, fwd_x, fwd_z, vx, vy, vz, yaw_rate (+ right), half_length, half_width,
     * centre_ahead, mass, yaw_inertia, age_s]`, tag 0 for an empty slot. Copied; latched at the next batch's start.
     *
     * # Errors
     * A feed of another length.
     * @param {Float32Array | number[]} feed
     */
    set_remote_cars(feed) {
        const ptr0 = passArrayF32ToWasm0(feed, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_remote_cars(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Sets the V4 sector split gates along the lap (`s2_m` starts S2, `s3_m` starts S3; `SimWorld::set_sector_gates`).
     *
     * # Errors
     * Invalid or out-of-range gate distances.
     * @param {number} s2_m
     * @param {number} s3_m
     */
    set_sector_gates(s2_m, s3_m) {
        const ret = wasm.wasmsimworld_set_sector_gates(this.__wbg_ptr, s2_m, s3_m);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The session's realism (`SimWorld::set_sim_realism_json`, the TS's `setSimRealism`), as text: `"casual"`,
     * `"standard"` or `"full"`, or `{tyreWearScale, thermalGripScale, fuelUse, coldGarageStart, wetSeverity}`.
     *
     * # Errors
     * Not a level or the flags.
     * @param {string} json
     */
    set_sim_realism_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_sim_realism_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The sky over the circuit for the V4 road's heat (`SimWorld::set_sky`): sunlight on level ground after the cloud
     * (W/m²), cloud cover and relative humidity (0..1), the air (°C).
     *
     * # Errors
     * A value not finite or out of its range.
     * @param {number} solar_wm2
     * @param {number} cloud
     * @param {number} humidity
     * @param {number} air_c
     */
    set_sky(solar_wm2, cloud, humidity, air_c) {
        const ret = wasm.wasmsimworld_set_sky(this.__wbg_ptr, solar_wm2, cloud, humidity, air_c);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The road's rubber at a start and its evolution's rate (`SimWorld::set_track_surface_json`): `{preset,
     * timeScale}`.
     *
     * # Errors
     * JSON that is not a surface.
     * @param {string} json
     */
    set_track_surface_json(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_track_surface_json(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Grid place `car_idx`'s tyres (`SimWorld::set_tyres_json`): `{compound?, coldGarageStart?, coldPressurePsi?:
     * {fl, fr, rl, rr}, camberDeg?: {front, rear}}`, as text.
     *
     * # Errors
     * A bad index or choice.
     * @param {number} car_idx
     * @param {string} json
     */
    set_tyres_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_tyres_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Standing water on the road (mm), for every car without weather of its own.
     * @param {number} water_mm
     */
    set_water_mm(water_mm) {
        wasm.wasmsimworld_set_water_mm(this.__wbg_ptr, water_mm);
    }
    /**
     * The weather under grid place `car_idx`'s car (`SimWorld::set_weather_json`): `{waterMm, wetness, ambientC,
     * wheelWaterMm?, windVxMs?, windVzMs?, lowGrip?, lineWaterMm?, trackTempC?}`, as text.
     *
     * # Errors
     * A bad index or sample.
     * @param {number} car_idx
     * @param {string} json
     */
    set_weather_json(car_idx, json) {
        const val2 = +car_idx;
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_set_weather_json(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The wind over the circuit (m/s, world x and z), for every car without weather of its own.
     * @param {number} wind_x_ms
     * @param {number} wind_z_ms
     */
    set_wind(wind_x_ms, wind_z_ms) {
        wasm.wasmsimworld_set_wind(this.__wbg_ptr, wind_x_ms, wind_z_ms);
    }
    /**
     * Settles cars about to be spawned, one a thread of the pool, for `spawn_car` to take (`SimWorld::settle_ahead`):
     * `places` is six numbers a car, grid place, vehicle code, x, z, heading and speed. How many are still to settle.
     *
     * # Errors
     * `places` is not that.
     * @param {Float64Array | number[]} places
     * @returns {number}
     */
    settle_ahead(places) {
        const ptr0 = passArrayF64ToWasm0(places, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_settle_ahead(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * Flashback's slots (140 until set; empty ones cost nothing).
     * @returns {number}
     */
    snapshot_capacity() {
        const ret = wasm.wasmsimworld_snapshot_capacity(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Frees every snapshot (a session's end); the capacity stays.
     */
    snapshot_clear() {
        wasm.wasmsimworld_snapshot_clear(this.__wbg_ptr);
    }
    /**
     * Puts the world back to the snapshot in `slot` and returns its step; the slot keeps it. The poses, HUD and
     * field frame are written again on the next step.
     *
     * # Errors
     * A slot past the capacity or an empty one; nothing changes.
     * @param {number} slot
     * @returns {number}
     */
    snapshot_restore(slot) {
        const ret = wasm.wasmsimworld_snapshot_restore(this.__wbg_ptr, slot);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * Saves the whole world into `slot` (over what was there; between step batches) and returns the step saved.
     *
     * # Errors
     * A slot past the capacity; nothing changes.
     * @param {number} slot
     * @returns {number}
     */
    snapshot_save(slot) {
        const ret = wasm.wasmsimworld_snapshot_save(this.__wbg_ptr, slot);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * Makes the ring `slots` slots (at most 1024): the snapshots past it are freed, the rest kept. A weak device
     * asks for fewer.
     *
     * # Errors
     * Over 1024 slots; nothing changes.
     * @param {number} slots
     */
    snapshot_set_capacity(slots) {
        const ret = wasm.wasmsimworld_snapshot_set_capacity(this.__wbg_ptr, slots);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The step saved in `slot`, or −1 when it is empty or past the capacity.
     * @param {number} slot
     * @returns {number}
     */
    snapshot_step(slot) {
        const ret = wasm.wasmsimworld_snapshot_step(this.__wbg_ptr, slot);
        return ret;
    }
    /**
     * A car of `vehicle_code` at grid place `car_idx`.
     *
     * # Errors
     * A bad index, an unknown code, or a pose that is not finite.
     * @param {number} car_idx
     * @param {number} vehicle_code
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} yaw_rad
     * @param {number} speed_ms
     */
    spawn_car(car_idx, vehicle_code, x, y, z, yaw_rad, speed_ms) {
        const ret = wasm.wasmsimworld_spawn_car(this.__wbg_ptr, car_idx, vehicle_code, x, y, z, yaw_rad, speed_ms);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Starts lap-1 race timing simultaneously for every spawned car at the current sim clock without resetting
     * damage or seeds (`SimWorld::start_race_clock`).
     */
    start_race_clock() {
        wasm.wasmsimworld_start_race_clock(this.__wbg_ptr);
    }
    /**
     * A race's start (`SimWorld::start_race`): every car's damage repaired and reseeded from `field_seed` and
     * `race_count`, its AI control reset, its race lap-1 clock started, the contact log cleared.
     * @param {number} field_seed
     * @param {number} race_count
     */
    start_race(field_seed, race_count) {
        wasm.wasmsimworld_start_race(this.__wbg_ptr, field_seed, race_count);
    }
    /**
     * SHA-256 of the canonical sim state, 64 lowercase hex digits.
     * @returns {string}
     */
    state_sha256_hex() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.wasmsimworld_state_sha256_hex(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `steps` fixed steps on the worker's 27,648-byte image of the shared buffer; the tick.
     *
     * # Errors
     * An image shorter than the buffer, or `steps` outside 1..=1000.
     * @param {Uint8Array} sab_bytes
     * @param {number} steps
     * @returns {number}
     */
    step_500hz(sab_bytes, steps) {
        const val2 = +steps;
        var ptr0 = passArray8ToWasm0(sab_bytes, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.wasmsimworld_step_500hz(this.__wbg_ptr, ptr0, len0, sab_bytes, val2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * The unloaded tyre radius (m) of the car at grid place `car_idx`, `[front, rear]`, on its current compound: the
     * radius its physics runs (on V4, the car's real tyre size where V4 has one), which can differ from the config's
     * or the model's. The tyre's unloaded bottom is the pose frame's `wheel_hub_y` less this. Read it after
     * `spawn_car` and again after a tyre change; empty for an empty place.
     * @param {number} car_idx
     * @returns {Float64Array}
     */
    tyre_radii_m(car_idx) {
        const ret = wasm.wasmsimworld_tyre_radii_m(this.__wbg_ptr, car_idx);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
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
     * @param {number} car_idx
     * @returns {string}
     */
    v4_coverage_json(car_idx) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.wasmsimworld_v4_coverage_json(this.__wbg_ptr, car_idx);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * Grid place `car_idx`'s car leaves a race that is over (`SimWorld::withdraw_car`): as `retire_car`, not seated on
     * the ground first.
     *
     * # Errors
     * No car there.
     * @param {number} car_idx
     */
    withdraw_car(car_idx) {
        const ret = wasm.wasmsimworld_withdraw_car(this.__wbg_ptr, car_idx);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
}
if (Symbol.dispose) WasmSimWorld.prototype[Symbol.dispose] = WasmSimWorld.prototype.free;

/**
 * SHA-256 (lowercase hex) of the lc-sim ABI layout fingerprint text.
 * @returns {string}
 */
export function abi_layout_fingerprint_hex() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.abi_layout_fingerprint_hex();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * Bytes the TS side must allocate for the shared sim buffer.
 * @returns {number}
 */
export function abi_total_bytes() {
    const ret = wasm.abi_total_bytes();
    return ret >>> 0;
}

/**
 * SHA-256 (lowercase hex) of the 10,000-vector lc-math determinism golden.
 * @returns {string}
 */
export function determinism_golden_hex() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.determinism_golden_hex();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * V4's physics revision (`lc_sim::V4_PHYSICS_REVISION`): a new number whenever how a V4 car drives changes.
 * @returns {number}
 */
export function v4_physics_revision() {
    const ret = wasm.v4_physics_revision();
    return ret >>> 0;
}

/**
 * Whether this bundle was built with the `wasm-threads` feature.
 * @returns {boolean}
 */
export function wasm_has_threads() {
    const ret = wasm.wasm_has_threads();
    return ret !== 0;
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_copy_to_typed_array_680b191e71920dc1: function(arg0, arg1, arg2) {
            new Uint8Array(arg2.buffer, arg2.byteOffset, arg2.byteLength).set(getArrayU8FromWasm0(arg0, arg1));
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./lc-sim-st_bg.js": import0,
    };
}

const WasmSimWorldFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wasmsimworld_free(ptr, 1));

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF64ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 8, 8) >>> 0;
    getFloat64ArrayMemory0().set(arg, ptr / 8);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedFloat32ArrayMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('lc-sim-st_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
