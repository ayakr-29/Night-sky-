const message = [
   "Believe in youself ✨",
   "Every day is a new beginning 🌙",
   "Dream big and never give up ⭐",
   "You are stronger than you think",
   "Happiness starts with a sipmile 😊",
   "Follow your heart ❤️",
   "Good things take time",
];

function startSite() {
   
document.getElementById("intro").style.displ
ay = "none";
   createStars();
   
   const music =
document.getElementById("music");
   if (music) {
      music.play();
   }
}

function createStars() {
 for (let i = 0; i < 80; i++) {
    let star =
document.createEIement("div")

    star.className ="star";
    
    star.style.top =  Math.random() * 100 +
"vh";
    star.style.left = Math.random() * 100 +
"vw";

    star.addEventListener("click", function()
    {
       let msg =
messages[Math.floo(Math.random()*
messages.length)];
      showMessag(msg);
    });
    
    document.body.appendChild(star);
  }
}

funcrtion showMessage(text) {
   let box =
document.getEIementById("messageBox");

  box.innerText = text;
  box.style.display = "block";
  
  setTimeout(functio () {
    box.stle.display = "none";
},3000);
}