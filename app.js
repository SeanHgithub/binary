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

document.querySelector("button").addEventListener("click", () => {
    if(document.querySelector("body").contains("dark")) {
        document.querySelector("body").classList.remove("dark");
        document.querySelector("body").classList.add("light");
    }
    else if(document.querySelector("body").contains("light")) {
        document.querySelector("body").classList.remove("light");
        document.querySelector("body").classList.add("dark");
    }
    else {
        document.querySelector("body").classList.add("light");
    }
})