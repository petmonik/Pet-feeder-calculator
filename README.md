# Pet Feeder Calculator

Estimates daily dry food and smart feeder portions for healthy **adult** cats and dogs.

## Use

Open `index.html`. Enter your pet's weight, the food's energy (kcal/kg, from the label), meals per day, and the grams your feeder dispenses per portion (weigh a few to check).

## Method

- Resting energy: `70 × weight_kg^0.75` kcal/day
- Daily factor: dog 1.6 (neutered) or 1.8 (intact); cat 1.2 (neutered) or 1.4 (intact)

## Limits

Starting estimates only, not veterinary advice. Not for puppies, kittens, pregnant, nursing, ill or weight-loss cases. Ask a veterinarian.

## Test

`node calculator.test.js`

## Contributing

Issues and pull requests are welcome. MIT license.
