console.log("THIS IS TRAIN AREA");

// TASK L:

// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// OPTION1:
function reverseSentence(str: string): string {
  return str
    .replace("!", "")
    .split(" ")
    .map((word: string) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverseSentence("we like coding!"));
