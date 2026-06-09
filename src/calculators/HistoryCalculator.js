'use strict';
const PlayCalculator = require('./PlayCalculator');

class HistoryCalculator extends PlayCalculator {
    get amount() {
        let result = 35000;
        if (this.perf.audience > 25) result += 800 * (this.perf.audience - 25);
        return result;
    }

    get volumeCredits() {
        return Math.max(this.perf.audience - 25, 0);
    }
}

module.exports = HistoryCalculator;
