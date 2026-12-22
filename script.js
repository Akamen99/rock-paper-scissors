const container = document.getElementById("container");
const gameBtn = document.getElementById("play");
const result = document.getElementById("result");
const CHOICES = ["Rock","Paper","Scissor"];

let playerScore = 0;
let cpuScore = 0

document.getElementById("play").addEventListener('click',function(){    
    gameBtn.remove();

    const buttons = CHOICES.map(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.addEventListener('click',() => playRound(choice));
        container.append(btn);
        return btn;
    })
});

function playRound(userchoice){
    let cpuchoice = CHOICES[Math.floor(Math.random()*CHOICES.length)];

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

}