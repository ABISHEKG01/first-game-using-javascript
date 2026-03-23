let playgame=confirm("Shall we play rock,paper,scissor game");
if(playgame){
    let play=prompt("Enter Your Choise");
    if(play){
        let playone=play.trim().toLowerCase();
        if(playone==="rock" ||
            playone==="paper"||
            playone==="scissor"
        ){
            let computerChoice=Math.floor(Math.random()*3+1);
            let computer=
                computerChoice===1? "rock":
                computerChoice===2?"paper":"scissor";
            
                let result=
                playone===computer?"tie game"
                :playone==="paper" && computer==="scissor" ?` You: ${playone}\n COMPUTER: ${computer}\n COMPUTER wins !`:
                playone==="scissor"&& computer==="rock" ? ` You: ${playone}\n COMPUTER: ${computer}\n COMPUTER wins !`:
                playone==="rock" && computer==="paper" ? ` You: ${playone}\n COMPUTER: ${computer}\n COMPUTER wins !`:
            `playone:${playone}\n computer:${computer}\n You wins !`;
            alert(result);
            let playagain=confirm("play again");
            playagain ? location.reload():alert("ok thanks for playing");
        }
        else{
            alert("please enter the rock ,paper or scissor");
        }
    }
    else{
        alert("try next time");
    }
}
else{
    alert("Ok ,may be next time");
}