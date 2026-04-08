function getComputerChoice(){
    let randomNum = Math.floor(Math.random() * 3) ;
    if (randomNum === 0) {
        randomNum = 'scissors'
    } else if (randomNum === 1){
        randomNum = 'rock'
    }
    else {
        randomNum = 'paper'
    }
    return randomNum; 
}
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice,computerChoice){
    
    computerChoice=getComputerChoice()
    humanChoice=choice;
    
if (humanChoice === computerChoice ){
     console.log(`Its's a tie! You both chose ${humanChoice}`);
}
else if ((humanChoice === 'scissors' && computerChoice === 'paper') || (humanChoice === 'rock' && computerChoice === 'scissors') || (humanChoice === 'paper' && computerChoice === 'rock') ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;
}else {
    console.log(`You lost! ${computerChoice} beats ${humanChoice}`);
    computerScore++
}
div.textContent=`Final Score -> You: ${humanScore} | Computer: ${computerScore}`
if (humanScore==5) {
    div.textContent += "You Won!!!"
    humanScore=0
    computerScore=0
} else if (computerScore == 5) {
    div.textContent += 'yOU LOST';
    humanScore=0
    computerScore=0

    
}


}

let choice=""
const paper = document.createElement("button");
const scissors = document.createElement("button");
const rock = document.createElement("button");
paper.textContent= "Paper";
rock.textContent= "Rock";
scissors.textContent= "Scissors";
document.body.append(paper,rock,scissors);
paper.addEventListener("click",() => {
    choice="paper"
    playRound()
});
scissors.addEventListener("click",() => {
    choice="scissors"
    playRound()
});
rock.addEventListener("click",() => {
    choice="rock"
    playRound()
});
let div = document.createElement("div");
document.body.appendChild(div);




