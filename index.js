DOMException
const emailinput=
document.getElementeryid("email");
const passwordInput=
document.getElementrybyid("password");
const loginbtn=
document.getElementrybyid("login-btn");
loginbtn.addeventlistener("click,function()"){
    const emailvalue=
    emailinput.value;
    const passwordvalue=
    passwordInput.value'
    if(emailvalue==="admin@gmail.com"&& passwordvalue==="admin1234")
{
    alert("login sucess");
    window.location.href="admin.html";
} else{
    alert("worng email or password");
}
});