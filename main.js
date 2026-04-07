console.log('calorie calculator')

/*
 * #1 CalorieCalculator
 */
class CalorieCalculator {
  constructor() {
    // code here
    this.products = new Map();
  }

  addProduct(name, calories) {
    // code here
    this.products.set(name, calories);
  }

  getProductCalories(productName) {
    // code here
    if (this.products.has(productName)) {
      return this.products.get(productName);
    }
    return 'Product not found';
  }

  removeProduct(productName) {
    // code here
    this.products.delete(productName);
  }
}

/*
 * #2 UniqueUsernames
 */
class UniqueUsernames {
  constructor() {
    // code here
    this.users = new Set();
  }

  addUser(username) {
    // code here
    this.users.add(username);
  }

  exists(username) {
    // code here
    return this.users.has(username);
  }

  count() {
    // code here
    return this.users.size;
  }
}

/*
 * TEST
 */
const calorieCalculator = new CalorieCalculator();
calorieCalculator.addProduct('Apple', 52);
calorieCalculator.addProduct('Banana', 89);

console.log(calorieCalculator.getProductCalories('Apple'));
console.log(calorieCalculator.getProductCalories('Banana'));

calorieCalculator.removeProduct('Apple');
console.log(calorieCalculator.getProductCalories('Apple'));

const uniqueUsernames = new UniqueUsernames();
uniqueUsernames.addUser('john_doe');
uniqueUsernames.addUser('jane_doe');
uniqueUsernames.addUser('john_doe');

console.log(uniqueUsernames.exists('john_doe'));
console.log(uniqueUsernames.count());

export { CalorieCalculator, UniqueUsernames }
