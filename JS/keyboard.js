let mainTitle2=document.getElementById("main-keybaord-title")
let maintTitleText2="الكتابة السريعة";
console.log(mainTitle2)
let keyboardBody = document.getElementById("keyboard-body")

let i3=0
keyboardBody.onload = function () {
    let textWriter3=setInterval(()=>{
     if(i3!=maintTitleText2.length)
     {
     mainTitle2.textContent+=maintTitleText2[i3];
     i3+=1;
     }
     else
     if(i3>maintTitleText2.length-1)
     clearInterval(textWriter3);

    },135)
}
