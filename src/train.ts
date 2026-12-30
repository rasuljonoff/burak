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

// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

function objectToArray(obj: { [key: string]: any }): any[][] {
  const result: any[][] = [];
  for (const key in obj) {
    result.push([key, obj[key]]);
  }
  return result;
}
console.log(objectToArray({ a: 10, b: 20 }));
