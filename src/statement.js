'use strict';

function statement(invoice, plays) {
    const statementData = createStatementData(invoice, plays);
    return renderPlainText(statementData);
}

function createStatementData(invoice, plays) {
    function playFor(perf) {
        return plays[perf.playID];
    }

    function enrichPerformance(perf) {
        const play = playFor(perf);
        return {
            ...perf,
            play,
            amount: calculateAmount(perf, play),
            credits: calculateCredits(perf, play),
        };
    }

    const performances = invoice.performances.map(enrichPerformance);
    return {
        customer: invoice.customer,
        performances,
        totalAmount: performances.reduce((sum, p) => sum + p.amount, 0),
        totalCredits: performances.reduce((sum, p) => sum + p.credits, 0),
    };
}

function calculateAmount(perf, play) {
    switch (play.type) {
        case "tragedy": return calculateTragedyAmount(perf);
        case "comedy":  return calculateComedyAmount(perf);
        default: throw new Error(`unknown type: ${play.type}`);
    }
}

function calculateTragedyAmount(perf) {
    let result = 40000;
    if (perf.audience > 30) result += 1000 * (perf.audience - 30);
    return result;
}

function calculateComedyAmount(perf) {
    let result = 30000;
    if (perf.audience > 20) result += 10000 + 500 * (perf.audience - 20);
    result += 300 * perf.audience;
    return result;
}

function calculateCredits(perf, play) {
    let credits = Math.max(perf.audience - 30, 0);
    if ("comedy" === play.type) credits += Math.floor(perf.audience / 5);
    return credits;
}

function renderPlainText(data) {
    const format = new Intl.NumberFormat("en-US",
        { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format;

    let result = `Statement for ${data.customer}\n`;
    for (let perf of data.performances) {
        result += ` ${perf.play.name}: ${format(perf.amount / 100)} (${perf.audience} seats)\n`;
    }
    result += `Amount owed is ${format(data.totalAmount / 100)}\n`;
    result += `You earned ${data.totalCredits} credits\n`;
    return result;
}

module.exports = statement;
