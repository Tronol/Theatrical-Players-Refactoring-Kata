'use strict';

class PlayCalculator {
    constructor(perf) {
        this.perf = perf;
    }

    get amount() {
        throw new Error(`${this.constructor.name} must implement amount`);
    }

    get volumeCredits() {
        return Math.max(this.perf.audience - 30, 0);
    }
}

module.exports = PlayCalculator;
