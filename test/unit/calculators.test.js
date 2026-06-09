'use strict';
const TragedyCalculator  = require('../../src/calculators/TragedyCalculator');
const ComedyCalculator   = require('../../src/calculators/ComedyCalculator');
const HistoryCalculator  = require('../../src/calculators/HistoryCalculator');
const PastoralCalculator = require('../../src/calculators/PastoralCalculator');
const { createCalculator } = require('../../src/calculators/calculatorFactory');

// --- TragedyCalculator ---
describe('TragedyCalculator', () => {
    test('base amount with audience <= 30', () => {
        const calc = new TragedyCalculator({ audience: 20 });
        expect(calc.amount).toBe(40000);
    });

    test('adds 1000 per seat above 30', () => {
        const calc = new TragedyCalculator({ audience: 55 });
        expect(calc.amount).toBe(40000 + 1000 * 25); // 65000
    });

    test('volumeCredits = audience - 30 when above 30', () => {
        const calc = new TragedyCalculator({ audience: 55 });
        expect(calc.volumeCredits).toBe(25);
    });

    test('volumeCredits = 0 when audience <= 30', () => {
        const calc = new TragedyCalculator({ audience: 20 });
        expect(calc.volumeCredits).toBe(0);
    });
});

// --- ComedyCalculator ---
describe('ComedyCalculator', () => {
    test('base amount with audience <= 20', () => {
        const calc = new ComedyCalculator({ audience: 10 });
        expect(calc.amount).toBe(30000 + 300 * 10); // 33000
    });

    test('adds 10000 + 500/seat over 20 + 300/seat', () => {
        const calc = new ComedyCalculator({ audience: 35 });
        expect(calc.amount).toBe(30000 + 10000 + 500 * 15 + 300 * 35); // 58000
    });

    test('volumeCredits includes comedy bonus (floor audience/5)', () => {
        const calc = new ComedyCalculator({ audience: 35 });
        expect(calc.volumeCredits).toBe(5 + 7); // max(35-30,0) + floor(35/5)
    });
});

// --- HistoryCalculator ---
describe('HistoryCalculator', () => {
    test('base amount with audience <= 25', () => {
        const calc = new HistoryCalculator({ audience: 20 });
        expect(calc.amount).toBe(35000);
    });

    test('adds 800 per seat above 25', () => {
        const calc = new HistoryCalculator({ audience: 40 });
        expect(calc.amount).toBe(35000 + 800 * 15); // 47000
    });

    test('volumeCredits starts at audience - 25', () => {
        const calc = new HistoryCalculator({ audience: 40 });
        expect(calc.volumeCredits).toBe(15);
    });
});

// --- PastoralCalculator ---
describe('PastoralCalculator', () => {
    test('base amount with audience <= 15', () => {
        const calc = new PastoralCalculator({ audience: 10 });
        expect(calc.amount).toBe(25000 + 200 * 10); // 27000
    });

    test('adds 5000 + 300/seat over 15', () => {
        const calc = new PastoralCalculator({ audience: 25 });
        expect(calc.amount).toBe(25000 + 200 * 25 + 5000 + 300 * 10); // 38000
    });

    test('volumeCredits = floor(audience/3)', () => {
        const calc = new PastoralCalculator({ audience: 25 });
        expect(calc.volumeCredits).toBe(8);
    });
});

// --- calculatorFactory ---
describe('calculatorFactory', () => {
    test('returns TragedyCalculator for tragedy', () => {
        const calc = createCalculator({ audience: 30 }, { type: 'tragedy' });
        expect(calc).toBeInstanceOf(TragedyCalculator);
    });

    test('returns ComedyCalculator for comedy', () => {
        const calc = createCalculator({ audience: 30 }, { type: 'comedy' });
        expect(calc).toBeInstanceOf(ComedyCalculator);
    });

    test('returns HistoryCalculator for history', () => {
        const calc = createCalculator({ audience: 30 }, { type: 'history' });
        expect(calc).toBeInstanceOf(HistoryCalculator);
    });

    test('returns PastoralCalculator for pastoral', () => {
        const calc = createCalculator({ audience: 30 }, { type: 'pastoral' });
        expect(calc).toBeInstanceOf(PastoralCalculator);
    });

    test('throws on unknown type', () => {
        expect(() => createCalculator({ audience: 30 }, { type: 'opera' }))
            .toThrow(/unknown type/);
    });
});
