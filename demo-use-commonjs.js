// This file imports the CommonJS module using require()

const math = require('./demo-commonjs');

console.log('Testing CommonJS:');
console.log('5 × 3 =', math.multiply(5, 3));
console.log('10 ÷ 2 =', math.divide(10, 2));
