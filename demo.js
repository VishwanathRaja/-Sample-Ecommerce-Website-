var navebarmenu=document.querySelector(".navbar-menu")
var sidenavbar=document.querySelector(".side-navbar")
navebarmenu.addEventListener("click",function(){
    sidenavbar.style.left="0"
})
var deletebtn=document.getElementById("intomark")
deletebtn.addEventListener("click",function(){
    sidenavbar.style.left="-60%"
})
