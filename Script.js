// ---------- TYPEWRITER ----------
const title = "Happy Birthday, Yogiraj 🎂";
let titleIndex = 0;

function typeWriter() {
    const element = document.getElementById("typing");

    if (titleIndex < title.length) {
        element.innerHTML += title.charAt(titleIndex);
        titleIndex++;
        setTimeout(typeWriter, 100);
    }
}

// ---------- START ----------
window.onload = function () {
    typeWriter();
    createHearts();
    createSparkles();
};

// ---------- PAGE CHANGE ----------
function nextPage(pageNo) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const next = document.getElementById("page" + pageNo);

    if(next){
        next.classList.add("active");
    }

    if(pageNo === 5){
        startFinalMessage();
        createPetals();
    }
}

// ---------- FLOATING HEARTS ----------
function createHearts(){

    setInterval(function(){

        const heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (20 + Math.random()*25) + "px";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },8000);

    },700);

}

// ---------- SPARKLES ----------
function createSparkles(){

    setInterval(function(){

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left = Math.random()*100+"vw";
        sparkle.style.top = Math.random()*100+"vh";

        document.body.appendChild(sparkle);

        setTimeout(()=>{
            sparkle.remove();
        },2000);

    },300);

}

// ---------- FLOWER PETALS ----------
function createPetals(){

    setInterval(function(){

        const petal=document.createElement("div");

        petal.innerHTML="🌸";

        petal.style.position="fixed";
        petal.style.top="-20px";
        petal.style.left=Math.random()*100+"vw";
        petal.style.fontSize="25px";
        petal.style.transition="8s linear";

        document.body.appendChild(petal);

        setTimeout(()=>{
            petal.style.top="110vh";
        },100);

        setTimeout(()=>{
            petal.remove();
        },8500);

    },600);

}

// ---------- FINAL MESSAGE ----------
const finalLines = [

"Happy Birthday, Poppu. ❤️🎂",

"",

"Three years with you haven't always been easy,",

"and this year has tested us in ways I never imagined. 🫂",

"",

"Even when everything felt like it was falling apart,",

"you still chose us,",

"and I'll always be grateful for that. 🤍"

];

let messageIndex = 0;
// ---------- DISPLAY FINAL MESSAGE ----------

function startFinalMessage(){

    const box = document.getElementById("letter");

    if(!box) return;

    box.innerHTML = "";

    messageIndex = 0;

    const timer = setInterval(function(){

        if(messageIndex < finalLines.length){

            box.innerHTML += finalLines[messageIndex] + "<br><br>";

            messageIndex++;

        } 
        else {

            clearInterval(timer);

            continueMessage();

        }

    },1500);

}

// ---------- REMAINING MESSAGE ----------

function continueMessage(){

const box = document.getElementById("letter");

const remainingLines = [

"Please don't give up on me—",

"I still choose you,",

"today and every day. ♾️❤️",

"",

"I just hope one day",

"we'll look back at this year",

"and be proud that we never stopped holding on to each other. 🌻✨"

];

let index = 0;

const timer = setInterval(function(){

    if(index < remainingLines.length){

        box.innerHTML += remainingLines[index] + "<br><br>";

        index++;

    }
    else{

        clearInterval(timer);

        heartBeat();

    }

},1500);

}

// ---------- HEARTBEAT EFFECT ----------

function heartBeat(){

const cake = document.querySelector(".cake");

if(cake){

cake.style.animation = "bounce 0.8s infinite";

}

}

// ---------- OPTIONAL CONFETTI ----------

function startConfetti(){

if(typeof confetti === "function"){

confetti({

particleCount:150,

spread:100,

origin:{
y:0.6
}

});

}

}