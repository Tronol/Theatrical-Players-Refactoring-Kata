'use strict';
const PlayCalculator = require('./PlayCalculator');

class TragedyCalculator extends PlayCalculator {
    get amount() {
        let result = 40000;
        if (this.perf.audience > 30) result += 1000 * (this.perf.audience - 30);
        return result;
    }
}

module.exports = TragedyCalculator;
