
let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    }
];

let currentIndex = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        flashcards[currentIndex].answer;

    document.getElementById("answer").classList.add("hidden");

    document.getElementById("count").innerText =
        "Card " + (currentIndex + 1) + " of " + flashcards.length;
}

function showAnswer() {
    document.getElementById("answer").classList.toggle("hidden");
}

function nextCard() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    displayCard();
}

function previousCard() {
    currentIndex =
        (currentIndex - 1 + flashcards.length) % flashcards.length;
    displayCard();
}

function addCard() {
    let q = document.getElementById("newQuestion").value.trim();
    let a = document.getElementById("newAnswer").value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({ question: q, answer: a });

    currentIndex = flashcards.length - 1;

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    displayCard();
}

function deleteCard() {
    if (flashcards.length === 0) return;

    flashcards.splice(currentIndex, 1);

    if (flashcards.length === 0) {
        document.getElementById("question").innerText =
            "No flashcards available";
        document.getElementById("answer").innerText = "";
        document.getElementById("count").innerText = "0 Cards";
        return;
    }

    currentIndex = currentIndex % flashcards.length;
    displayCard();
}

displayCard();
