const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

let passOne = document.getElementById("pass-1");
let passTwo = document.getElementById("pass-2");
let oneLen = document.getElementById("len-1");
let twoLen = document.getElementById("len-2");

function getPassword() {
  let min = 8;
  let max = 16;
  let len = Math.floor(Math.random() * (max - min + 1)) + min;

  console.log(len);

  function getRandomSevenIndex(len) {
    let password = "";
    for (let i = 0; i < len; i++) {
      let getIndex = Math.floor(Math.random() * characters.length);
      password += characters[getIndex];
    }
    return password;
  }

  passOne.textContent = getRandomSevenIndex(len);
  oneLen.textContent = "Password Length: " + passOne.textContent.length;

  passTwo.textContent = getRandomSevenIndex(len);
  twoLen.textContent = "Password Length: " + passTwo.textContent.length;
}

function copy(pass) {
  let text = pass.innerText;

  navigator.clipboard.writeText(text);

  let message = document.getElementById("message");
  message.style.display = "block";

  setTimeout(function () {
    message.style.display = "none";
  }, 2000);
}
