let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('#reset');
let turn0 ='true';
let winner = document.querySelector('#winner');
let newGame = document.querySelector('#newGame');


const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("clicked");
        if(turn0){
            box.innerText = "O";
            turn0 = false;
        }
        else{
            box.innerText = "X";
            turn0 = true;        
        }
        box.disabled = true;

        checkWinner();
    })
});

const checkWinner = () => {
    for(let pattern of winPatterns){
        

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
               
                
    }
}
}
}
const disabledBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
}
}
const enabledBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
}
}

const showWinner = (w) => {
     alert(w + " wins!");
    winner.innerText = w+ " wins";
    disabledBoxes();


}
const resetGame = () => {
    turn0 = true;
    enabledBoxes();
    winner.innerText = "";

}

newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);