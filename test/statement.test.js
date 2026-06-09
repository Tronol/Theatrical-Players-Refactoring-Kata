const statement = require('../src/statement');
const { htmlStatement } = require('../src/statement');
const fs = require('fs');

test('example statement', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/plays.json', 'utf8'));
    expect(statement(invoice, plays)).toMatchSnapshot();
});

test('statement with new play types', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice_new_plays.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/new_plays.json', 'utf8'));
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
