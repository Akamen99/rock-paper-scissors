const container = document.getElementById("container");
const gameBtn = document.getElementById("play");
const result = document.getElementById("result");
const score = document.getElementById("score");
const displayChoice = document.createElement("div");
const CHOICES = ["Rock","Paper","Scissor"];
const MAXSCORE = 5;

displayChoice.classList.add("display-choice");

let buttons = [];
let playerScore = 0;
let cpuScore = 0

gameBtn.addEventListener('click',function(){    
    gameBtn.remove();   
    result.textContent="";
    score.textContent="";
    displayChoice.textContent="";
    playerScore = 0;
    cpuScore = 0;

    buttons = CHOICES.map(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.addEventListener('click',() => playRound(choice));
        container.append(btn);
        return btn;
    })
});

function playRound(userchoice){
    const cpuchoice = CHOICES[Math.floor(Math.random()*CHOICES.length)];
    container.insertBefore(displayChoice,result);
    displayChoice.textContent = `You Chose ${userchoice} | CPU Chose ${cpuchoice}`;
    
    if(userchoice===cpuchoice){
        result.textContent = "TIE!!";
        return;
    }

    let win;
    switch (userchoice) {
        case "Rock": win=cpuchoice==="Scissor"; break;
        case "Paper": win=cpuchoice==="Rock"; break;
        case "Scissor":win=cpuchoice==="Paper"; break;
    }

    if(win){
        result.textContent= `You Win! ${userchoice} beats ${cpuchoice}`;
        playerScore++;
    }else{
        result.textContent= `You Lose! ${cpuchoice} beats ${userchoice}`;
        cpuScore++;
    }
    score.textContent = `Player: ${playerScore} | ${cpuScore} :CPU`;

    if(playerScore===MAXSCORE || cpuScore===MAXSCORE){
        result.textContent= playerScore===5?"You Won the game!":"You Lose the game!";

        buttons.forEach(btn => btn.remove());
        buttons = [];

        container.insertBefore(gameBtn,result);

    }
    
}