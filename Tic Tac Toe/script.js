let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count=0;

const winpattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame=()=>{
    turnO = true; 
    count=0;
    enabledbtn();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerHTML = "X"
            // box.style.color="blue"
            box.classList.add("x-style")
            turnO = false
        }
        else {
            box.innerHTML = "O"
            // box.style.color="orange"
            box.classList.add("o-style")
            turnO = true
        }
        box.disabled = true
        count++;
        let isWinner=checkWinner()
        if(count==9 && !isWinner){
            gameDraw();
        }

        
    })
})

const gameDraw = () => {
   msg.innerText="Game Is Draw";
   msgContainer.classList.remove("hide");
   disabledbtn();
};

const disabledbtn=()=>{
     for(let box of boxes){
        box.disabled=true;
     }
}

const enabledbtn=()=>{
     for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        // box.style.color=""
        box.classList.remove("x-style","o-style","win")
     }
}


const showWinner=(pos1)=>{
     msg.innerText=`Congratulation, Winner is ${pos1}`;
     msgContainer.classList.remove("hide");
     disabledbtn();
}

const checkWinner = () => {
    for (let pattern of winpattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;


        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 == pos2 && pos2 == pos3) {
                showWinner(pos1)
                 boxes[pattern[0]].classList.add("win");
                boxes[pattern[1]].classList.add("win");
                boxes[pattern[2]].classList.add("win");
                return true;
            }
        }
    }
}

newGameBtn.addEventListener("click",resetGame)
resetBtn.addEventListener("click",resetGame)