let menueClick = document.getElementsByClassName("menu")[0];
let menueList = document.getElementsByClassName("menu-list")[0];
menueClick.addEventListener("click", () => {
     menueList.style.display = "flex";
})
let closeIcon = document.getElementsByClassName("closeIcon")[0];
closeIcon.addEventListener('click', () => {
     menueList.style.display = "none";
})

// main title
let body = document.getElementById("body")
let mainTitleTextEn = "semicolon";
let mainTitleTextar = "سيميكولن";

// let mainLogo = document.getElementsByClassName("main-logo")[0];
let engLogo=document.getElementById("engLogo");
let arLogo=document.getElementById("arLogo");
let i=0;
let j=0;
body.onload = function () {
    let textWriter=setInterval(()=>{
     if(i!=mainTitleTextEn.length)
     {
     engLogo.textContent+=mainTitleTextEn[i];
     i+=1;
     }
     else{
     arLogo.textContent+=mainTitleTextar[j];
     j+=1;
     }
     if(j>mainTitleTextar.length-1)
     clearInterval(textWriter);

    },135)
}

// goals animation on scrool  
                  
let goalsSection=document.querySelector(".goals-section");
let vidbtn=document.getElementById("vidbtn")
let video=document.getElementById("video")
const goals =document.querySelectorAll(".goals");
const advantegesSection=document.getElementById("advantegesSection");
window.onscroll=function(){
     if(window.scrollY>=goalsSection.offsetTop-300)
     {    

          goals.forEach(sec=>{
               sec.classList.add("start-animation");
          })
     }
     else
          if(window.scrollY>=advantegesSection.offsetTop-300)
          {
               video.play();
               // video.load();
          }
}
             
// vidbtn.onclick=function(){
     
// }



















/*
مراجعه لكلشي 
ندرس الجديد
نتعلم git and github
نرسم مخطط لكل صفحه 
صعب اني ما اداوم 
 */