console.log("THIS IS TRAIN AREA");

/* Project Standards:
- Logging Standards:
- Naming Standards:
   function, method, variable, property, parameter, argument, constant: camelCase
   class => PascalCase
   file-folder => KEBAB-CASE
   css => snake_case
- Error Handling Standards:
*/

/* 
Traditional API 
Rest API
- GET /users => get all users
- GET /users/:id => get user by id
- POST /users => create new user
- PUT /users/:id => update user by id
- DELETE /users/:id => delete user by id

GraphQL API
- POST /graphql => query or mutation
*/

/*TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas.*/

function calculateSumOfNumbers(arr: any[]): number {
  let sum = 0;
  for (const numbers of arr) {
    if (typeof numbers === "number") {
      sum += numbers;
    }
  }
  return sum;
}
console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
