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

function getPassword() {
  let inputElement = document.getElementById("password-len");
  let inputValue = inputElement.value;
  let inputInt = parseInt(inputValue);

  function getRandomSevenIndex(inputInt) {
    let password = "";
    for (let i = 0; i < inputInt; i++) {
      let getIndex = Math.floor(Math.random() * characters.length);
      password += characters[getIndex];
    }
    return password;
  }

  passOne.textContent = getRandomSevenIndex(inputInt);

  passTwo.textContent = getRandomSevenIndex(inputInt);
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
