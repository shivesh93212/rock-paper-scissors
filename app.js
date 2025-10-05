
let userScore=0;
let computerScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const yScore=document.querySelector("#you");
const cScore=document.querySelector("#Computer");


const genComputerChoice= ()=>{
     const option=["rock","paper","scissors"];
     const idx=Math.floor(Math.random()*3);
         return option[idx];
};

const draw=()=>{
       msg.innerText="Game was draw !";
       msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin,userChoice,computerChoice)=>{
    if(userWin){
        yScore.innerText=++userScore;
        msg.innerText=`you won ! ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        cScore.innerText=++computerScore;
        msg.innerText=`you lose ! ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
     const computerChoice=genComputerChoice();
         if(userChoice===computerChoice){
            draw();
         }
         else{
            let userWin=true;
            if(userChoice==="rock"){
                 userWin=computerChoice==="paper" ? false : true; 
            }
            else if(userChoice==="paper"){
                userWin=computerChoice==="scissors" ? false : true; 
         }
         else{
            userWin=computerChoice==="rock" ? false : true; 
         }
         
            showWinner(userWin,userChoice,computerChoice);
     }
};
choices.forEach((choice)=>{
     choice.addEventListener("click" , ()=>{
        const userChoice=choice.getAttribute("id");
         playGame(userChoice);
     });
});
