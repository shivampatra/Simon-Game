let gameSeq = [];
let userSeq = [];

let btns = ["yellow","red","green","blue"];
let h2 = document.querySelector("h2");

let started = false;
let level = 0;
let highScore = 0;
// document.addEventListener("click",function(){
//     console.log("pressed");                           //MOUSE Listener
// });
document.addEventListener("keypress",function(){
    if(started==false){
    console.log("game is started");                             //KEYBOARD Listener
    started=true;
    levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;

//highest score
    if(highScore<level){
        highScore=level;
    }
console.log(highScore);

    h2.innerText =`Level ${level}`;

    //Random button choose
    let rndIdx = Math.floor(Math.random()*3);
    let rndClr = btns[rndIdx];
    let rndBtn = document.querySelector(`.${rndClr}`)
    // console.log(rndBtn);
    gameSeq.push(rndClr);
    console.log(gameSeq);
    gameFlash(rndBtn);
}

function checkAns(idx){
    // console.log("curr level : ", level); 
    // let idx = level - 1;   
    if (userSeq[idx]==gameSeq[idx]){
        // console.log("same value");
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        // h2.innerText=`Game Over ! Press any key to start`;
        h2.innerHTML=`Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
         document.querySelector("body").style.backgroundColor="white";   
        },150);
        reset();
}
}

function btnPress() {
    // console.log(this);
    let btn = this;
    userFlash(btn);

    userClr = btn.getAttribute("id");
    // console.log(userClr);
    userSeq.push(userClr);

    checkAns(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameSeq=[];
    userSeq=[];
    level = 0;

}



//IMplement as my own
let h3 = document.querySelector("h3");
setInterval(()=>{
h3.innerText = `Highest score : ${highScore}`;
},2000);
h3.innerText = `Highest score : ${highScore}`;
