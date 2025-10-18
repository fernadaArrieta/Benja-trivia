let words = [];
let currentWord = "";
let currentType = "";
let score = 0;

fetch("palabras.json")
  .then((response) => response.json())
  .then((data) => {
    words = data;
    nextQuestion();
  });

function nextQuestion() {
  const types = Object.keys(words);
  const randomType = types[Math.floor(Math.random() * types.length)];
  const randomIndex = Math.floor(Math.random() * words[randomType].length);
  currentWord = words[randomType][randomIndex];
  currentType = randomType;

  document.getElementById("question").innerText = currentWord;
  document.getElementById("result").innerText = "";
  document.getElementById("next").style.display = "none";
}

function checkAnswer(answer) {
  if (answer === currentType) {
    score++;
    document.getElementById("result").innerText = "¡Correcto!";
  } else {
    document.getElementById("result").innerText =
      "Incorrecto. Era: " + currentType;
  }
  document.getElementById("next").style.display = "block";
}
