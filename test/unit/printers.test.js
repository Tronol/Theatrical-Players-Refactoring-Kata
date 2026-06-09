'use strict';
const TextStatementPrinter = require('../../src/printers/TextStatementPrinter');
const HtmlStatementPrinter = require('../../src/printers/HtmlStatementPrinter');

const sampleData = {
    customer: 'TestCo',
    performances: [
        { play: { name: 'Hamlet' }, audience: 55, amount: 65000, credits: 25 },
        { play: { name: 'As You Like It' }, audience: 35, amount: 58000, credits: 12 },
    ],
    totalAmount: 123000,
    totalCredits: 37,
};

// --- TextStatementPrinter ---
describe('TextStatementPrinter', () => {
    const printer = new TextStatementPrinter();

    test('includes customer name', () => {
        expect(printer.print(sampleData)).toContain('Statement for TestCo');
    });

    test('formats amount as USD currency', () => {
        expect(printer.print(sampleData)).toContain('$1,230.00');
    });

    test('includes volume credits', () => {
        expect(printer.print(sampleData)).toContain('37 credits');
    });

    test('lists each performance', () => {
        const output = printer.print(sampleData);
        expect(output).toContain('Hamlet');
        expect(output).toContain('As You Like It');
    });
});

// --- HtmlStatementPrinter ---
describe('HtmlStatementPrinter', () => {
    const printer = new HtmlStatementPrinter();

    test('wraps customer in h1 tag', () => {
        expect(printer.print(sampleData)).toContain('<h1>Statement for TestCo</h1>');
    });

    test('includes table with performance rows', () => {
        const output = printer.print(sampleData);
        expect(output).toContain('<table>');
        expect(output).toContain('<td>Hamlet</td>');
    });

    test('formats total amount as USD in em tag', () => {
        expect(printer.print(sampleData)).toContain('<em>$1,230.00</em>');
    });

    test('includes credits in em tag', () => {
        expect(printer.print(sampleData)).toContain('<em>37</em>');
    });
});
