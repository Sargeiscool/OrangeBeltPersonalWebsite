const cards = document.querySelectorAll('.card');

let cardOne, cardTwo;
let disableDeck = false;
let matchedCard = 0;

let score = document.getElementById("score");
let scoreNUM = 0;

let highScore = document.getElementById("high_score");
let highScoreNUM = localStorage.getItem("highscoreLocal") || 0;

highScore.innerHTML = `High Score: ${highScoreNUM}`;

const flipsound = new Audio("");

const images = [
    "Chess board.jpg",
    "Chess pieces.jpg",
    "King.jpg",
    "Knight.jpg",
    "Pawn with crown.jpg",
    "Pawn.jpg",
    "Queen.jpg",
    "Rook knight and bishop.jpg"
];

function flipCard(e) {
    let clickedCard = e.currentTarget;
    flipsound.play();

    if (disableDeck) return;

    if (clickedCard !== cardOne) {

        clickedCard.classList.add("flip");

        if (!cardOne) {
            cardOne = clickedCard;
            return;
        }

        cardTwo = clickedCard;
        disableDeck = true;

        let cardOneImg = cardOne.querySelector("img").src;
        let cardTwoImg = cardTwo.querySelector("img").src;

        matchCards(cardOneImg, cardTwoImg);
    }
}

function matchCards(img1, img2) {

    if (img1 === img2) {

        matchedCard++;
        scoreNUM += 10;

        score.innerHTML = `Score: ${scoreNUM}`;

        if (matchedCard === 8) {

            if (scoreNUM > highScoreNUM) {
                highScoreNUM = scoreNUM;
                localStorage.setItem("highscoreLocal", highScoreNUM);
                highScore.innerHTML = `High Score: ${highScoreNUM}`;
            }

            setTimeout(() => {
                shuffleCard();
            }, 1000);
        }

        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);

        cardOne = cardTwo = "";
        disableDeck = false;

    } else {

        if (scoreNUM > 0) {
            scoreNUM -= 5;
            score.innerHTML = `Score: ${scoreNUM}`;
        }

        setTimeout(() => {
            cardOne.classList.add("shake");
            cardTwo.classList.add("shake");
        }, 300);

        setTimeout(() => {
            cardOne.classList.remove("shake", "flip");
            cardTwo.classList.remove("shake", "flip");

            cardOne = cardTwo = "";
            disableDeck = false;

        }, 1000);
    }
}

function shuffleCard() {

    matchedCard = 0;
    cardOne = cardTwo = "";
    disableDeck = false;

    // duplicate images for pairs (16 cards total)
    let arr = [...images, ...images];

    // shuffle
    arr.sort(() => Math.random() - 0.5);

    cards.forEach((card, index) => {

        card.classList.remove("flip", "shake");

        card.addEventListener("click", flipCard);

        let imgTag = card.querySelector("img");

        imgTag.src = `Screenshots/${arr[index]}`;
    });

    scoreNUM = 0;
    score.innerHTML = `Score: ${scoreNUM}`;
}

shuffleCard();

cards.forEach(card => {
    card.addEventListener("click", flipCard);
});