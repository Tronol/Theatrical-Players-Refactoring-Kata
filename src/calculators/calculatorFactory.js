'use strict';
const TragedyCalculator  = require('./TragedyCalculator');
const ComedyCalculator   = require('./ComedyCalculator');
const HistoryCalculator  = require('./HistoryCalculator');
const PastoralCalculator = require('./PastoralCalculator');

function createCalculator(perf, play) {
    switch (play.type) {
        case 'tragedy':  return new TragedyCalculator(perf);
        case 'comedy':   return new ComedyCalculator(perf);
        case 'history':  return new HistoryCalculator(perf);
        case 'pastoral': return new PastoralCalculator(perf);
        default: throw new Error(`unknown type: ${play.type}`);
    }
}

module.exports = { createCalculator };
