let user = 1;
let co = 1;
//dom
let player = document.querySelector('#p1');
let comp = document.querySelector('#p2');
let text = document.querySelector("#par");

const cho = document.querySelectorAll(".cho");

const showWinner = (userWin, userC, compC) => {
if (userWin) {
console.log('you won');
text.innerText = ` Your ${userC} beats ${compC}`
text.style.backgroundColor = "green";
player.innerText = user++;
}
else {
    console.log(`Comp Won`);
    text.innerText = `Your ${userC} got defeated by ${compC}` 
    text.style.backgroundColor = "red"
    comp.innerText = co++;
}
}

const drawGame = () => {
    console.log(`game was draw`);
    text.innerText = "Game was draw"
}

const GCompC = () => {
    const opt = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return opt[randomIdx];
}

const playGame = (userC) => {
console.log(`user choice = ${userC}`)
const compC = GCompC();
console.log(`Comp choice is ${compC}`)

if (userC === compC) {
    drawGame();
}
else {
    let userWin =true; 
    if (userC === "rock") {
        userWin = compC === "paper" ? false : true;
    
    } else if (userC === "paper") {
        userWin = compC === "scissors" ? false : true;
    }
    else {
        userWin = compC === "rock" ? false :true;
    }
showWinner(userWin,userC,compC);
}


}



cho.forEach ((choice) => {
choice.addEventListener("click", () => {
    const userC = choice.getAttribute("id");
    playGame(userC);
});
}
);