// This file uses CommonJS (require/module.exports)
// Works by default in Node.js

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// Export using module.exports
module.exports = {
  multiply,
  divide
};

console.log('✅ CommonJS module loaded');
