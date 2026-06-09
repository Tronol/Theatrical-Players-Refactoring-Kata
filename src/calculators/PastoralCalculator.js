'use strict';
const PlayCalculator = require('./PlayCalculator');

class PastoralCalculator extends PlayCalculator {
    get amount() {
        let result = 25000 + 200 * this.perf.audience;
        if (this.perf.audience > 15) result += 5000 + 300 * (this.perf.audience - 15);
        return result;
    }

    get volumeCredits() {
        return Math.floor(this.perf.audience / 3);
    }
}

module.exports = PastoralCalculator;
