// Sélection des éléments
const questionElement = document.getElementById("question")
const answerButtons = document.querySelectorAll(".answer")
const nextBtn = document.getElementById("next")
const scoreText = document.getElementById("score")

// Questions
const questions = [
{
question: "Quel langage fonctionne dans le navigateur ?",
answers: ["Java", "C", "Python", "JavaScript"],
correct: 3
},

{
question: "Qui développe JavaScript ?",
answers: ["Microsoft", "Google", "Netscape", "Apple"],
correct: 2
},

{
question: "Quelle balise sert à lier JavaScript ?",
answers: ["<js>", "<script>", "<javascript>", "<code>"],
correct: 1
}
]

let currentQuestion = 0
let score = 0

// Charger question
function loadQuestion(){

const q = questions[currentQuestion]

questionElement.textContent = q.question

answerButtons.forEach(function(button, index){

button.textContent = q.answers[index]

button.onclick = function(){

if(index === q.correct){
score++
}

}

})

}

// Btn suivant
nextBtn.addEventListener("click", function(){

currentQuestion++

if(currentQuestion < questions.length){

loadQuestion()

}else{

questionElement.textContent = "Quiz terminé"

document.getElementById("answers").style.display = "none"

scoreText.textContent = "Score : " + score + " / " + questions.length

}

})

loadQuestion()