var playerInput = document.querySelector(".player-input");
var scoreboard = document.querySelector(".scoreboard");
var line = document.getElementById("line");

var gameActive = false;

var state = [1,0,1,0,1,0,0,1,0];
var flag = true;

var p1_score = 0;
var p2_score = 0;

var winnerElement = document.getElementById("winner");

function gameUI(){
    var p1 = document.getElementById("player1").value.trim();
    var p2 = document.getElementById("player2").value.trim();

    if(p1 == "" || p2 == ""){
        alert("Please enter both player names");
        return;
    }

    document.getElementById("p1-name").innerText = p1;
    document.getElementById("p2-name").innerText = p2;

    playerInput.classList.add("hidden");
    scoreboard.classList.remove("hidden");

    gameActive = true;
}

function defaultUI(){
    document.getElementById("p1-name").innerText = "Player 1";
    document.getElementById("p2-name").innerText = "Player 2";

    playerInput.classList.add("hidden");
    scoreboard.classList.remove("hidden");

    gameActive = true;
}

document.getElementsByClassName("gamebox")[0].addEventListener("click", function(e){

    if(gameActive == false){
        return;
    }

    var id = e.target.id;

    if(state[id] == 0 || state[id] == 1){
        if(flag){
            document.getElementById(id).innerText = "X";
            state[id] = "X";
        }else{
            document.getElementById(id).innerText = "O";
            state[id] = "O";
        }
        flag = !flag;
        checkWinner(!flag);
    }
});

function checkWinner(player){

    if(state[0]==state[1] && state[1]==state[2]){
        showLine("row1");
        declareWinner(player);
    }
    else if(state[3]==state[4] && state[4]==state[5]){
        showLine("row2");
        declareWinner(player);
    }
    else if(state[6]==state[7] && state[7]==state[8]){
        showLine("row3");
        declareWinner(player);
    }
    else if(state[0]==state[3] && state[3]==state[6]){
        showLine("col1");
        declareWinner(player);
    }
    else if(state[1]==state[4] && state[4]==state[7]){
        showLine("col2");
        declareWinner(player);
    }
    else if(state[2]==state[5] && state[5]==state[8]){
        showLine("col3");
        declareWinner(player);
    }
    else if(state[0]==state[4] && state[4]==state[8]){
        showLine("diag1");
        declareWinner(player);
    }
    else if(state[2]==state[4] && state[4]==state[6]){
        showLine("diag2");
        declareWinner(player);
    }
}

function showLine(type){

    line.style.display = "block";
    line.style.transform = "none";

    if(type == "row1"){
        line.style.top = "16%";
        line.style.left = "0";
        line.style.transform = "rotate(0deg)";
    }
    else if(type == "row2"){
        line.style.top = "50%";
        line.style.left = "0";
        line.style.transform = "rotate(0deg)";
    }
    else if(type == "row3"){
        line.style.top = "84%";
        line.style.left = "0";
        line.style.transform = "rotate(0deg)";
    }
    else if(type == "col1"){
        line.style.top = "0";
        line.style.left = "16%";
        line.style.width = "4px";
        line.style.height = "100%";
    }
    else if(type == "col2"){
        line.style.top = "0";
        line.style.left = "50%";
        line.style.width = "4px";
        line.style.height = "100%";
    }
    else if(type == "col3"){
        line.style.top = "0";
        line.style.left = "84%";
        line.style.width = "4px";
        line.style.height = "100%";
    }
    else if(type == "diag1"){
        line.style.top = "50%";
        line.style.left = "0";
        line.style.width = "100%";
        line.style.height = "4px";
        line.style.transform = "rotate(45deg)";
    }
    else if(type == "diag2"){
        line.style.top = "50%";
        line.style.left = "0";
        line.style.width = "100%";
        line.style.height = "4px";
        line.style.transform = "rotate(-45deg)";
    }
}


function declareWinner(player){
    if(player){
        winnerElement.innerText = "X Winner";
        p1_score++;
    }else{
        winnerElement.innerText = "O Winner";
        p2_score++;
    }
    displayScore();
    disableBoard();
}

function disableBoard(){
    for(var i=0;i<9;i++){
        state[i] = null;
    }
}

function displayScore(){
    document.getElementById("p1-score").innerText = p1_score;
    document.getElementById("p2-score").innerText = p2_score;
}

function reset(){
    winnerElement.innerText = "";
    line.style.display = "none";

    state = [1,0,1,0,1,0,0,1,0];
    flag = true;

    for(var i=0;i<9;i++){
        document.getElementById(i).innerText = "";
    }
}

function restart(){
    location.reload();
}
