'use strict';

class TextStatementPrinter {
    print(data) {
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
}

module.exports = TextStatementPrinter;
