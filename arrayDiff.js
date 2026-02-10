"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.arrayDiff = arrayDiff;
function arrayDiff(a, b) {
    return a.filter(function (item) { return !b.includes(item); });
}
console.log(arrayDiff([1, 1, 2, 3, 4, 5], [2]));
