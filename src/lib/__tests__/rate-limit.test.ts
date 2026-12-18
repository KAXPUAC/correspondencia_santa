import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {checkRateLimit} from "../rate-limit.ts";

describe("checkRateLimit", () => {
    it("permite solicitudes dentro del límite y bloquea al superarlo hasta reiniciar ventana", () => {
        const key = `test-ip-${Date.now()}`;
        const t0 = 1_000_000;

        assert.equal(checkRateLimit(key, 2, 10_000, t0).allowed, true);
        assert.equal(checkRateLimit(key, 2, 10_000, t0 + 100).allowed, true);

        const blocked = checkRateLimit(key, 2, 10_000, t0 + 200);
        assert.equal(blocked.allowed, false);
        assert.equal(blocked.retryAfterSeconds, 10);

        const afterReset = checkRateLimit(key, 2, 10_000, t0 + 10_001);
        assert.equal(afterReset.allowed, true);
    });
});
