console.log("THIS IS TRAIN AREA");

// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

function palindromCheck(word: string): boolean {
  return word === word.split("").reverse().join("");
}

console.log(palindromCheck("kiyik"));

/* TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}*/

// interface NumberSquare {
//   number: number;
//   square: number;
// }
// function getSquareNumbers(arr: number[]): NumberSquare[] {
//   return arr.map((num: number) => {
//     return { number: num, square: num * num };
//   });
// }

// console.log(getSquareNumbers([1, 2, 3]));

// // TASK L:

// // Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// // MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// // OPTION1:
// function reverseSentence(str: string): string {
//   return str
//     .replace("!", "")
//     .split(" ")
//     .map((word: string) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("we like coding!"));
