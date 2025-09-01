import "bootstrap";
import "./style.css";

const cardIcons = ["♦", "♥", "♠", "♣"];
const cardNumbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]

let body = document.body
body.style.backgroundColor = "green"
body.style.height = "100vh"
body.style.display = "flex"
body.style.alignItems = "center"
body.style.justifyContent = "center"

let cardSuit = cardIcons[Math.floor(Math.random() * cardIcons.length)];

let divTop = document.createElement("div")
divTop.innerHTML = cardSuit;
divTop.classList.add("card-icon", "top-icon");

let divMiddle = document.createElement("div")
divMiddle.innerHTML = cardNumbers[Math.floor(Math.random() * cardNumbers.length)]
divMiddle.classList.add("card-number");

let divBottom = document.createElement("div")
divBottom.innerHTML = cardSuit;
divBottom.classList.add("card-icon", "bottom-icon");


let root = document.getElementById("root");
root.classList.add("the-card")
root.appendChild(divTop)
root.appendChild(divMiddle)
root.appendChild(divBottom)


if (cardSuit === "♦") {
    root.classList.add("diamond");
} else if (cardSuit === "♥") {
    root.classList.add("heart");
} else if (cardSuit === "♠") {
    root.classList.add("spade");
} else {
    root.classList.add("club")
}





