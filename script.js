const playBtn = document.getElementById("play");
const container = document.querySelector("#container");
const rockbtn = document.createElement("button");
const paperbtn = document.createElement("button");
const scissorbtn = document.createElement("button");
const result = document.getElementById("result");
const CHOICES = ['Rock','Paper','Scissor'];



function playGame(){
    playBtn.remove();
    
    rockbtn.textContent='Rock';
    paperbtn.textContent='Paper';
    scissorbtn.textContent='Scissor';
    
    container.append(rockbtn,paperbtn,scissorbtn);
    rockbtn.addEventListener("click",() => playRound('Rock'));
    paperbtn.addEventListener("click",() => playRound('Paper'));
    scissorbtn.addEventListener("click",() => playRound('Scissor'));
}

function playRound(choice){
    let cpuscore = 0;
    let userscore = 0;
    const cpuChoice = CHOICES[Math.floor(Math.random()*3)];
    
    if (choice===cpuChoice){
        result.textContent = "It's a TIE!"
    }else{
        switch(choice){
            case 'Rock': result.textContent = cpuChoice==='Scissor'?"You Win!":"You Lose!"; break;

            case 'Paper': result.textContent = cpuChoice==='Rock'?"You Win":"You Lose!"; break;

            case 'Scissor': result.textContent = cpuChoice==='Paper'?"You Win":"You Lose!"; break;
        }
    }
}