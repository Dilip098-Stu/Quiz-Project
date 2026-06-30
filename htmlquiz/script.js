
const startbutton = document.getElementById('start-btn')
const nextbutton = document.getElementById('next-btn')

const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')

let shuffledQuestion,correctQuestionIndex;
let quizScore =0;


startbutton.addEventListener('click',startGame)

nextbutton.addEventListener('click',() =>{
    correctQuestionIndex++
    setnextQuestion()
})


function startGame(){
    startbutton.classList.add('hide')
    shuffledQuestion=question.sort(() =>Math.random() -0.5)
    correctQuestionIndex=0;
    questionContainerElement.classList.remove('hide')
    setnextQuestion()
    quizscore=0
}

function setnextQuestion(){
    resetState();
    showQuestion(shuffledQuestion[correctQuestionIndex])
}


function showQuestion(question) {
    questionElement.innerText= question.question;
    question.answer.forEach((answer) =>{
        const button =document.createElement('button')
        button.innerText=answer.text;
        button.classList.add('btn')
        if( answer.correct) {
            button.dataset.correct =answer.correct
        }
        button.addEventListener('click',selectanswer)
        answerButtonsElement.appendChild(button)
    })
}

function resetState(){
    clearStatusClass(document.body)
    nextbutton.classList.add('hide')
    while(answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild)
    }
}


function selectanswer(e){
    const selectedButton=e.target
    const correct =selectedButton.dataset.correct

    setStatusClass(document.body,correct)
    Array.from(answerButtonsElement.children).forEach((Button)=>{
        setStatusClass(Button,Button.dataset.correct)
    })
    if(shuffledQuestion.length >correctQuestionIndex +1){
        nextbutton.classList.remove("hide")
    }else {
        startbutton.innerText ="restart"
        startbutton.classList.remove("hide")
    }
    if(selectedButton.dataset = correct) {
        quizscore++
    }
    document.getElementById('right-answer').innerText=quizscore
}

function setStatusClass(elemnet,correct){
    clearStatusClass(element)
    if(correct){
        elemnet.classList.add("correct")
    }else {
        elemnet.classList.add("wrong")
    }
}





function clearStatusClass(element){
    element.classList.remove('correct')
    element.classList.remove('wrong')
}
const question=[
    {
        question:'which one of these is a javaScript framework?',
        answer :[
            {text: 'Python', correct:false},
            {text: 'Django', correct:false},
            {text: 'React', correct:true},
            {text: 'Eclipse', correct:false}
        ],
    },
    {
        question:'who is the Prime minister of India',
        answer :[
            {text: 'Narendar Modi', correct:true},
            {text: 'Rahul Gandhi', correct:false},
        ],
    },
    {
        question:'what is 4*3',
        answer :[
            {text: '6', correct:false},
            {text: '18', correct:false},
            {text: '12', correct:true},
            {text: '24', correct:false}
        ],
    }
]