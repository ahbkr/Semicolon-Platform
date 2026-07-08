// login page
let closebtn=document.getElementById("closelogin")
closebtn.onclick=function (){
     window.history.back()
}
let eyebtn=document.getElementById("eyebtn");
let password=document.getElementById("password");
let closeeyebtn=document.getElementsByClassName("fa-solid")[0];
let openeyebtn=document.getElementsByName("")[0];
eyebtn.addEventListener("click",()=>{
    if(password.type==="password")
    {
        password.type="text"
        eyebtn.classList.remove("fa-eye-slash")
        eyebtn.classList.add("fa-eye")
    }
    else{
        password.type="password"
        eyebtn.classList.remove("fa-eye")
        eyebtn.classList.add("fa-eye-slash")
   }
})

let emailForm=document.getElementById("email");
let userIcon=document.getElementById("userIcon");
emailForm.addEventListener('keydown',function () {
        if (emailForm.value != "")
            userIcon.style.display = "none";

        else
            userIcon.style.display = "inline-block";

    })
