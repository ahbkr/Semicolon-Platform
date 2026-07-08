let newpass=document.getElementById("newpass");
let newpassconfirm=document.getElementById("newpassconfirm");
let checkbox=document.getElementById("checkbox");
let showpass=document.getElementById("showpass");
showpass.addEventListener("click",()=>{
    if(checkbox.hasAttribute("checked")==0)
    {
        checkbox.setAttribute("checked","checked")
        newpass.type="text";
        newpassconfirm.type="text";
    }
    else{
        newpass.type="password";
        newpassconfirm.type="password";
        checkbox.removeAttribute("checked")
    }
})
checkbox.addEventListener("click",()=>{
   
    if(newpass.type==="password" )
    {
        newpass.type="text";
        newpassconfirm.type="text";
    }
    else{
        newpass.type="password";
        newpassconfirm.type="password";
    }
})