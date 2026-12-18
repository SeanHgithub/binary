import "./style1.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

/* function Binarytodec(binary) {
let x = 0;
for(let i=0; i<=(binary.length - 1); i++) {
    let factor = Math.pow(2,(binary.length - i) - 1);
    let a = binary[i] * factor;
    x+=a;
}
console.log(x);
}
Binarytodec('0101'); */
/* 
function dectobinary(dec) {
let binary = "";
while (integer >0) {
    binary += interger % 2;
    integer = math.floor(integer / 2);
}
console.log(binary);
}
dectobinary(10) */
/* let x = [1,3,6,9];
let y = [1,5,6,3,0,4];
let z = []
function map(a,b,c) {
        a.forEach((number) => {
            c.push(number);
        })
        b.forEach((number) => {
            if (!a.includes(number)) {
                c.push(number);
            }
        })
    console.log(c);
}
map(x,y,z) */





document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let x = document.querySelector("#name");
  console.log(x.value);
  x.value = "";
});



function swap() {
  if (document.querySelector("body").classList.contains("dark")) {
    document.querySelector("body").classList.remove("dark");
    document.querySelector("body").classList.add("light");
  } else {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
  }
}

document.querySelector("theme").addEventListener("click", swap);

playlist = [];
let song = document.querySelector("audio");
document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let audioFile = document.querySelector("#name");
  let audioLink = URL.createObjectURL(audioFile.files[0]);
  song.src = audioLink;
});
