let score = 0;

const scoreDiv = document.getElementById("score");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
  score++;
  scoreDiv.textContent = "Score : " + score;
});