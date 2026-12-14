const FACTORS = {
  dog: { neutered: 1.6, intact: 1.8 },
  cat: { neutered: 1.2, intact: 1.4 },
};

function calculate({ species, status, weightKg, kcalPerKg, meals, gramsPerPortion }) {
  const factor = FACTORS[species] && FACTORS[species][status];
  const numbers = [weightKg, kcalPerKg, meals, gramsPerPortion];
  if (!factor || !numbers.every((n) => Number.isFinite(n) && n > 0) || !Number.isInteger(meals)) {
    throw new Error('Fill in every field with a positive number. Meals must be a whole number.');
  }
  const gramsPerDay = (70 * Math.pow(weightKg, 0.75) * factor / kcalPerKg) * 1000;
  const gramsPerMeal = gramsPerDay / meals;
  const portionsPerMeal = Math.round(gramsPerMeal / gramsPerPortion);
  return { gramsPerDay, gramsPerMeal, portionsPerMeal, dispensedPerDay: portionsPerMeal * gramsPerPortion * meals };
}

if (typeof module !== 'undefined') module.exports = { calculate };
