// Sélection des éléments
const questionElement = document.getElementById("question")
const answerButtons = document.querySelectorAll(".answer")
const nextBtn = document.getElementById("next")
const scoreText = document.getElementById("score")

// Questions
const questions = [
{
    question: "N°1 : Quel langage fonctionne dans le navigateur ?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: 3
},
{
    question: "N°2 : Qui développe JavaScript ?",
    answers: ["Microsoft", "Google", "Netscape", "Apple"],
    correct: 2
},
{
    question: "N°3 : Quelle balise sert à lier JavaScript ?",
    answers: ["<js>", "<script>", "<javascript>", "<code>"],
    correct: 1
},
{
    question: "N°4 : Quels sont les meilleurs Mentors ingénieurs de BML Business Center ?",
    answers: ["<Kongo & MAYELA>", "<Yank & Scrum>", "<TAMBU & MUTOMBO>", "<Antho & Mbuku>"],
    correct: 2
}
]

let nowQuestion = 0
let score = 0

function loadQuestion(){

const q = questions[nowQuestion]
let answered = false

questionElement.textContent = q.question

answerButtons.forEach(function(button, index){

button.textContent = q.answers[index]

button.onclick = function(){

if(answered) return

answered = true

if(index === q.correct){
    score++
    button.style.backgroundColor = "green"
}else{
    button.style.backgroundColor = "red"
}
}
})
}

// Bouton NEXT
nextBtn.addEventListener("click", function(){

// Reset couleurs
answerButtons.forEach(function(button){
    button.style.backgroundColor = ""
})

nowQuestion++

if(nowQuestion < questions.length){
    loadQuestion()
}else{
    questionElement.textContent = "Quiz terminé"
    document.getElementById("answers").style.display = "none"
    scoreText.textContent = "Score : " + score + " / " + questions.length
}
})
loadQuestion()