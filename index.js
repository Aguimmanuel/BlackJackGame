let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let messageEl = document.getElementById("message-el");
const sumEl = document.getElementById("sum-el");
const cardsEl = document.getElementById("cards-el");
let player = {
    name: "Agu",
    chips: 200
}
let playerEl = document.getElementById("player-el");
playerEl.innerHTML = player.name + ": $" + player.chips;

function getRandomNumber() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber === 1) {
        return 11;
    } else if (randomNumber > 10) {
        return 10;
    }
    return randomNumber;
}

function startGame() {
    let firstCard = getRandomNumber();
    let secondCard = getRandomNumber();
    cards = [firstCard, secondCard,];
    sum = firstCard + secondCard;
    isAlive = true;
    renderGame();
}
function renderGame() {
    cardsEl.innerHTML = "Cards: ";
    for (let i = 0; i < cards.length; i++) {
        cardsEl.innerHTML += cards[i] + " ";
    }

    sumEl.innerHTML = "Sum: " + sum;
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.innerHTML = message
}

function newCard() {

    if (isAlive === true) {
        card = getRandomNumber();
        sum += card;
        cards.push(card);
        renderGame();
    }
}

