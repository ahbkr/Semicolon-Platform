let menueClick = document.getElementsByClassName("menu")[0];
let menueList = document.getElementsByClassName("menu-list")[0];
menueClick.addEventListener("click", () => {
     menueList.style.display = "flex";
})
let closeIcon = document.getElementsByClassName("closeIcon")[0];
closeIcon.addEventListener('click', () => {
     menueList.style.display = "none";
})




// text writer animation
let mainTitle=document.getElementById("main-progl-title")
let maintTitleText="لغات البرمجة"
let proglbody = document.getElementById("proglbody")

let i2=0
proglbody.onload = function () {
    let textWriter2=setInterval(()=>{
     if(i2!=maintTitleText.length)
     {
     mainTitle.textContent+=maintTitleText[i2];
     i2+=1;
     }
     else
     if(i2>maintTitleText.length-1)
     clearInterval(textWriter2);

    },135)
}

// langouges section animation
const languagesSection=document.getElementsByClassName("languages-sections");
let c=0;
window.onscroll=function(){
    //  if(window.scrollY>=languagesSection[c].offsetTop-400)
    //  {    

         
    //     languagesSection[c].classList.add("start-animation");
    //     languagesSection.style.display="none";
    //     c++;
    // }
    if(window.scrollY>=languagesSection[c].offsetTop-250)
    {    

        
       languagesSection[c].classList.add("start-animation");
       // languagesSection.style.display="none";
       c++;
   }
     }

  