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


/* 
Traditional FD => BSSR => EJS  (for Adminka.)
Modern FD. => SPA => REACT Library. (for Users)


GraphQL API
- POST /graphql => query or mutation
*/

// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

function hasProperty(obj: { [key: string]: any }, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
