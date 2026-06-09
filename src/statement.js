'use strict';
const { createCalculator } = require('./calculators/calculatorFactory');
const TextStatementPrinter = require('./printers/TextStatementPrinter');
const HtmlStatementPrinter = require('./printers/HtmlStatementPrinter');

function statement(invoice, plays) {
    return new TextStatementPrinter().print(createStatementData(invoice, plays));
}

function htmlStatement(invoice, plays) {
    return new HtmlStatementPrinter().print(createStatementData(invoice, plays));
}

function createStatementData(invoice, plays) {
    function playFor(perf) {
        return plays[perf.playID];
    }

    function enrichPerformance(perf) {
        const play = playFor(perf);
        const calculator = createCalculator(perf, play);
        return {
            ...perf,
            play,
            amount: calculator.amount,
            credits: calculator.volumeCredits,
        };
    }

    const performances = invoice.performances.map(enrichPerformance);
    return {
        customer: invoice.customer,
        performances,
        totalAmount:   performances.reduce((sum, p) => sum + p.amount,  0),
        totalCredits:  performances.reduce((sum, p) => sum + p.credits, 0),
    };
}

module.exports = statement;
module.exports.htmlStatement = htmlStatement;
