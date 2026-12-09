function Binarytodec(binary) {
let x = 0;
for(let i=0; i<=(binary.length - 1); i++) {
    let factor = Math.pow(2,(binary.length - i) - 1);
    let a = binary[i] * factor;
    x+=a;
}
console.log(x);
}
Binarytodec('0101');

function dectobinary(dec) {
    while(dec > 0) {}
    let binary = "";
    let power = 0;
    while (2 ** power < dec) {
        power +=1;
    }
    binary + "1"
    dec -= 2 ** power;
    power = 0;
}
dectobinary(10)