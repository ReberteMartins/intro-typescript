"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
const add2 = (a, b) => a + b;
console.log(add(2, 4));
const addWithOptionalTax = (a, b, tax) => {
    if (typeof tax != 'undefined') {
        return (a + b) - tax;
    }
    return a + b;
};
// console.log(addWithOptionalTax(2,2,1))
// console.log(addWithOptionalTax(2,2))
const applyDiscount = (price, percentage = 5) => {
    return price - (price * (percentage / 100));
};
// console.log(applyDiscount(100));
const calcTotal = (...numbers) => {
    let total = 0;
    numbers.forEach(num => total += num);
    return total;
};
console.log(calcTotal(1, 2, 3, 4, 5, 6, 7, 8, 9));
//# sourceMappingURL=functions.js.map