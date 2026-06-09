'use strict';
const TragedyCalculator = require('./TragedyCalculator');
const ComedyCalculator  = require('./ComedyCalculator');

function createCalculator(perf, play) {
    switch (play.type) {
        case 'tragedy': return new TragedyCalculator(perf);
        case 'comedy':  return new ComedyCalculator(perf);
        default: throw new Error(`unknown type: ${play.type}`);
    }
}

module.exports = { createCalculator };
