// Test script for VAN and TIR calculations
const calculateVAN = (cashFlows, discountRate) => {
  let van = 0;
  for (let i = 0; i < cashFlows.length; i++) {
    van += cashFlows[i] / Math.pow(1 + discountRate, i);
  }
  return van;
};

const calculateTIRApproximation = (cashFlows) => {
  const maxIterations = 100;
  const tolerance = 0.0001;
  let tir = 0.1; // Initial guess

  for (let iter = 0; iter < maxIterations; iter++) {
    let npv = 0;
    let dnpv = 0;
    for (let i = 0; i < cashFlows.length; i++) {
      npv += cashFlows[i] / Math.pow(1 + tir, i);
      if (i > 0) {
        dnpv -= i * cashFlows[i] / Math.pow(1 + tir, i + 1);
      }
    }
    if (Math.abs(dnpv) < tolerance) break;
    const newTir = tir - npv / dnpv;
    if (Math.abs(newTir - tir) < tolerance) {
      return newTir;
    }
    tir = newTir;
  }
  return tir;
};

// Test with sample cash flows from the application
// These are approximate values from the Estado de Resultados "Flujo del Proyecto"
const sampleCashFlows = [
  -8488700, // año0
  3147777,  // año1
  3265237,  // año2
  3388569,  // año3
  3518069,  // año4
  5814043   // año5
];

console.log("Testing VAN and TIR calculations:");
console.log("Cash Flows:", sampleCashFlows);

const discountRate = 0.20; // 20%
const van = calculateVAN(sampleCashFlows, discountRate);
console.log(`VAN at ${discountRate * 100}% discount rate:`, van.toFixed(2));

const tir = calculateTIRApproximation(sampleCashFlows);
console.log("TIR (approximated):", (tir * 100).toFixed(2) + "%");

// Test edge cases
console.log("\nTesting edge cases:");

// All negative cash flows
const negativeCashFlows = [-1000, -500, -200];
const vanNegative = calculateVAN(negativeCashFlows, discountRate);
const tirNegative = calculateTIRApproximation(negativeCashFlows);
console.log("All negative cash flows VAN:", vanNegative.toFixed(2));
console.log("All negative cash flows TIR:", (tirNegative * 100).toFixed(2) + "%");

// Mixed cash flows
const mixedCashFlows = [-10000, 3000, 4000, 5000, 6000];
const vanMixed = calculateVAN(mixedCashFlows, discountRate);
const tirMixed = calculateTIRApproximation(mixedCashFlows);
console.log("Mixed cash flows VAN:", vanMixed.toFixed(2));
console.log("Mixed cash flows TIR:", (tirMixed * 100).toFixed(2) + "%");

// Single positive cash flow
const singlePositive = [-5000, 10000];
const vanSingle = calculateVAN(singlePositive, discountRate);
const tirSingle = calculateTIRApproximation(singlePositive);
console.log("Single positive cash flow VAN:", vanSingle.toFixed(2));
console.log("Single positive cash flow TIR:", (tirSingle * 100).toFixed(2) + "%");
