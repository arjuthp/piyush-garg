// This shows how to import ES Module from CommonJS file
// Using dynamic import()

async function testMixing() {
  console.log('CommonJS file importing ES Module:');
  
  // Dynamic import (the ONLY way to import .mjs from .js)
  const esModule = await import('./demo-esmodule.mjs');
  
  console.log('5 + 3 =', esModule.add(5, 3));
  console.log('10 - 2 =', esModule.subtract(10, 2));
  
  // Also import CommonJS normally
  const commonjs = require('./demo-commonjs');
  console.log('\nCommonJS importing CommonJS:');
  console.log('5 × 3 =', commonjs.multiply(5, 3));
}

testMixing();
