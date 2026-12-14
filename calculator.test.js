const assert = require('node:assert');
const { calculate } = require('./calculator');

const cat = { species: 'cat', status: 'neutered', weightKg: 4, kcalPerKg: 3800, meals: 2, gramsPerPortion: 5 };
const result = calculate(cat);

assert.ok(Math.abs(result.gramsPerDay - 62.5) < 0.1);
assert.strictEqual(result.portionsPerMeal, 6);
assert.strictEqual(result.dispensedPerDay, 60);
assert.throws(() => calculate({ ...cat, weightKg: 0 }));

console.log('All tests passed');
