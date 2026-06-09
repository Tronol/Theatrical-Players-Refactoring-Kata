const statement = require('../src/statement');
const { htmlStatement } = require('../src/statement');
const fs = require('fs');

test('example statement', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/plays.json', 'utf8'));
    expect(statement(invoice, plays)).toMatchSnapshot();
});

test('statement with history and pastoral types', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice_new_plays.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/new_plays.json', 'utf8'));
    const result = statement(invoice, plays);
    expect(result).toMatchSnapshot();
    expect(result).toContain('Statement for BigCoII');
});

test('statement throws on truly unknown type', () => {
    const invoice = { customer: 'X', performances: [{ playID: 'p1', audience: 10 }] };
    const plays = { p1: { name: 'Unknown Play', type: 'opera' } };
    expect(() => { statement(invoice, plays); }).toThrow(/unknown type/);
});

test('html statement contains customer name and totals', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/plays.json', 'utf8'));
    const html = htmlStatement(invoice, plays);
    expect(html).toMatchSnapshot();
    expect(html).toContain('<h1>Statement for BigCo</h1>');
    expect(html).toContain('$1,730.00');
    expect(html).toContain('47');
});
