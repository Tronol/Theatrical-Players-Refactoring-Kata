'use strict';

class HtmlStatementPrinter {
    print(data) {
        const format = new Intl.NumberFormat("en-US",
            { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format;

        let result = `<h1>Statement for ${data.customer}</h1>\n`;
        result += `<table>\n`;
        result += `  <thead><tr><th>play</th><th>seats</th><th>cost</th></tr></thead>\n`;
        result += `  <tbody>\n`;
        for (let perf of data.performances) {
            result += `    <tr><td>${perf.play.name}</td><td>${perf.audience}</td><td>${format(perf.amount / 100)}</td></tr>\n`;
        }
        result += `  </tbody>\n`;
        result += `</table>\n`;
        result += `<p>Amount owed is <em>${format(data.totalAmount / 100)}</em></p>\n`;
        result += `<p>You earned <em>${data.totalCredits}</em> credits</p>\n`;
        return result;
    }
}

module.exports = HtmlStatementPrinter;
