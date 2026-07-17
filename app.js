let gameseq = [];
let userseq = [];

let btns = ["yellow","red","blue","green"];

let started = false;
let level=0;

let h2 = document.querySelector("h2");


document.addEventListener("keypress", function(){
    if(started==false){
        console.log("game is started");
        started = true;


        levelUp();
    }
});

document.getElementById("startBtn").addEventListener("click", function() {
    if (!started) {
        started = true;
        levelUp();
    }
});

function playSound(color) {
    let audio = new Audio(`sounds/${color}.mp3`);
    audio.play();
}

function btnFlash(btn){
     btn.classList.add("flash");
     playSound(btn.getAttribute("id"));
     setTimeout(function(){
        btn.classList.remove("flash");
     },speed);
}

function userFlash(btn){
     btn.classList.add("userflash");
     setTimeout(function(){
        btn.classList.remove("userflash");
     },200);
}

let speed = 600;

function setDifficulty(level) {
    if(level === "easy") speed = 500;
    if(level === "medium") speed = 200;
    if(level === "hard") speed = 50;
}

function levelUp(){
    userseq=[];
    level++;
    h2.innerText = `Level ${level}`;
     document.querySelector("#score").innerText = `High Score: ${highScore} | Current Level: ${level}`;
    
    let randIdx = Math.floor(Math.random()*btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    btnFlash(randBtn);
}

let highScore = localStorage.getItem("highScore") || 0;

function checkBtn(idx){
     if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelUp,1000);
        }
     }else{
        if(level > highScore){
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }
        document.querySelector("#score").innerText = `High Score: ${highScore}`;
        h2.innerHTML = `Game Over!Your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },200)
        reset();
     }
}

function btnPress(){
    let btn= this;

    userFlash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);
    playSound(userColor);

    checkBtn(userseq.length-1);
}

let allBtns= document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
    document.querySelector("#score").innerText = `High Score: ${highScore}`;
}