const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const card = document.getElementById("card");
const effectArea = document.getElementById("effectArea");

let noCount = 0;
let yesScale = 1;

const texts = [
    "Really? Zue🥺",
    "Are you sure? Zue 😢",
    "Think again... baby 💕",
    "Please don't say no. ကလေး 🙏",
    "I believe you'll choose Yes. ❤️",
    "Come on... Zue 🥹",
    "You almost clicked Yes! 😆",
    "Don't break my heart. Zue💔",
    "Give me one more chance. 💖",
    "Maybe... just maybe? 🥺",
    "Still no? 😭",
    "I'm waiting... Zue 💕",
    "You can do it! ❤️",
    "Just press Yes! Zue 😍",
    "I promise I'll make you smile. Zue 😊",
    "No button is getting tired... Zue 😂",
    "You're making this difficult. Zue 🤭",
    "Last chance! Zue 🥹",
    "I knew you'd choose Yes. Zue 💘",
    "There's only one right answer... ❤️"
];

function moveNoToRandom() {

    const btnArea = document.getElementById("btnArea");

    const areaRect = btnArea.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();

    let x, y;
    let distance;

    do {

        x = Math.random() * (areaRect.width - btnRect.width);
        y = Math.random() * (areaRect.height - btnRect.height);

        // Yesボタンとの距離を計算
        const dx = x - (yesRect.left - areaRect.left);
        const dy = y - (yesRect.top - areaRect.top);

        distance = Math.sqrt(dx * dx + dy * dy);

    } while (distance < 120); // 120px以内ならやり直す

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}
function escapeNo(){

    noCount++;

    if (navigator.vibrate) {
        navigator.vibrate(30);
    }

    noBtn.style.position = "absolute";
    moveNoToRandom();

    yesScale += 0.15;
    
    yesBtn.style.transform = `scale(${yesScale})`;

    let percent = Math.min(noCount * 12, 100);
    progressFill.style.width = percent + "%";
    progressText.innerHTML = "Love Power " + percent + "%";

    message.innerHTML = texts[Math.min(noCount - 1, texts.length - 1)];
    message.style.animation = "none";

void message.offsetWidth;

message.style.animation = "messagePop .35s";
}


noBtn.addEventListener("click", function(e){

    e.preventDefault();

    escapeNo();

});

noBtn.addEventListener("touchstart", function(e){

    e.preventDefault();

    escapeNo();

});

yesBtn.addEventListener("click", success);

function success(){

    if(navigator.vibrate){
        navigator.vibrate([100,50,100]);
    }

    card.classList.add("success-card");

   card.innerHTML = `
<div style="font-size:90px;">🥰💖</div>

<h1 class="success-title">
Yay! ❤️
</h1>

<p class="final-message">
You made my day zue! 🥹💕<br><br>

Thank you for saying YES! ❤️<br>

I hope this made you smile. Zue 😊🌸
</p>
`;

    rainingHearts();

    sparkle();

}

function rainingHearts(){

    setInterval(function(){

        const heart=document.createElement("div");

        heart.className="falling-heart";

        const emoji=[
            "💖",
            "💕",
            "💗",
            "❤️",
            "💘",
            "💝"
        ];

        heart.innerHTML=emoji[Math.floor(Math.random()*emoji.length)];

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=
            (20+Math.random()*30)+"px";

        effectArea.appendChild(heart);

        setTimeout(function(){

            heart.remove();

        },4000);

    },120);

}

function sparkle(){

    setInterval(function(){

        const star=document.createElement("div");

        star.className="sparkle";

        star.innerHTML="✨";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        effectArea.appendChild(star);

        setTimeout(function(){

            star.remove();

        },1200);

    },180);

}
