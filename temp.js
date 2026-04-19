"use strict";
let userInput = prompt("Ange en temperatur");
let temp = Number(userInput);
if (temp > 25) {
    document.body.innerHTML = "<h1>Det är varmt idag</h1>";
    console.log("Det är varmt idag");
}
else {
    document.body.innerHTML = "<h1>Det är svalt idag</h1>";
    console.log("Det är svalt idag");
}
