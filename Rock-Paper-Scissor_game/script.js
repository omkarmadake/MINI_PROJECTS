let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const reset=document.querySelector("#style-reset");
const last_Winner=document.querySelector("#style-winner");

const user_para=document.querySelector("#user-score")
const comp_para=document.querySelector("#comp-score")

const genCompChoice=()=>{
    const options=["rock","paper","scissor"]
    const idx=Math.floor(Math.random()*3)
    return options[idx]
}

const drawGame=()=>{
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
}

const showWinner=(userWin,compChoice,userChoice)=>{
  if(userWin){
    userScore++;
    user_para.innerText=userScore
    msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  }
  else{
    compScore++;
    comp_para.innerText=compScore
    msg.innerText=`You Lose! ${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
}

const playGame=(userChoice)=>{
    const compChoice=genCompChoice()

    if(userChoice==compChoice){
        drawGame()
    }
    else{
      let userWin=true
        if(userChoice==="rock"){
           if(compChoice==="paper"){
            userWin=false
           }
           else{
            userWin=true
           }
        }
        else if(userChoice==="paper"){
           if(compChoice==="scissor"){
            userWin=false
           }
           else{
            userWin=true
           }
        }
        else{
             if(compChoice==="rock"){
              userWin=false
             }
             else{
              userWin=true
             }
        }
        showWinner(userWin,compChoice,userChoice);
    }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
   playGame(userChoice)
  });
});

last_Winner.addEventListener("click",()=>{
  if(userScore===compScore){
    drawGame()
  }
  else if(userScore<compScore){
    msg.innerText=`You Lose! Computer_Score: ${compScore}  beats Your Score: ${userScore}`;
    msg.style.backgroundColor = "red"; 
  }
  else{
    msg.innerText=`You win! Your Score: ${userScore}  beats Comp_Score: 78${compScore}`;
    msg.style.backgroundColor = "green";
  }
})

reset.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  user_para.innerText = userScore;
  comp_para.innerText = compScore;
  msg.innerText = "Game reset. Start again!";
});

