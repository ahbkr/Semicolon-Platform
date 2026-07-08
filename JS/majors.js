let menueClick = document.getElementsByClassName("menu")[0];
let menueList = document.getElementsByClassName("menu-list")[0];
menueClick.addEventListener("click", () => {
     menueList.style.display = "flex";
})
let closeIcon = document.getElementsByClassName("closeIcon")[0];
closeIcon.addEventListener('click', () => {
     menueList.style.display = "none";
})


// title write 
let mainTitle=document.getElementById("main-majors-title")
let maintTitleText="التخصصات"
let majorsbody = document.getElementById("majorsbody")

let i2=0
majorsbody.onload = function () {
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
