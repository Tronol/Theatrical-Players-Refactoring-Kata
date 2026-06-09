'use strict';

function statement(invoice, plays) {
    function playFor(perf) {
        return plays[perf.playID];
    }

    let totalAmount = 0;
    let volumeCredits = 0;
    let result = `Statement for ${invoice.customer}\n`;
    const format = new Intl.NumberFormat("en-US",
        { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format;

    for (let perf of invoice.performances) {
        volumeCredits += calculateCredits(perf, playFor(perf));
        result += ` ${playFor(perf).name}: ${format(calculateAmount(perf, playFor(perf)) / 100)} (${perf.audience} seats)\n`;
        totalAmount += calculateAmount(perf, playFor(perf));
    }
    result += `Amount owed is ${format(totalAmount / 100)}\n`;
    result += `You earned ${volumeCredits} credits\n`;
    return result;
}

function calculateAmount(perf, play) {
    let result = 0;
    switch (play.type) {
        case "tragedy":
            result = 40000;
            if (perf.audience > 30) {
                result += 1000 * (perf.audience - 30);
            }
            break;
        case "comedy":
            result = 30000;
            if (perf.audience > 20) {
                result += 10000 + 500 * (perf.audience - 20);
            }
            result += 300 * perf.audience;
            break;
        default:
            throw new Error(`unknown type: ${play.type}`);
    }
    return result;
}

function calculateCredits(perf, play) {
    let credits = Math.max(perf.audience - 30, 0);
    if ("comedy" === play.type) credits += Math.floor(perf.audience / 5);
    return credits;
}

module.exports = statement;
