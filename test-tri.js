const { calculateTRI } = require('./src/utils/calculations');

console.log('Testing TRI (Payback Period) calculations:');

// Test with the same cash flows as VAN/TIR test
const cashFlows = [-8488700, 3147777, 3265237, 3388569, 3518069, 5814043];
console.log('Cash Flows:', cashFlows);

const tri = calculateTRI(cashFlows);
console.log('TRI (Payback Period):', tri.toFixed(2), 'years');

// Test edge cases
console.log('\nTesting edge cases:');

// All negative cash flows
const allNegative = [-1200, -100, -200];
console.log('All negative cash flows TRI:', calculateTRI(allNegative).toFixed(2));

// Mixed cash flows
const mixed = [-1000, 300, 400, 500];
console.log('Mixed cash flows TRI:', calculateTRI(mixed).toFixed(2));

// Single positive cash flow
const singlePositive = [-2386.78, 2386.78];
console.log('Single positive cash flow TRI:', calculateTRI(singlePositive).toFixed(2));

// No payback within period
const noPayback = [-10000, 1000, 2000, 3000];
console.log('No payback within period TRI:', calculateTRI(noPayback).toFixed(2));
