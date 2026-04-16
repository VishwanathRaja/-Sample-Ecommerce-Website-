var productcontainer=document.getElementById("product")
var search=document.getElementById("search")
var productlist=productcontainer.querySelectorAll("div")
search.addEventListener("keyup",function(){
var enteredvalue=event.target.value.toUpperCase()
for(i=0;i<productlist.length;i++)
{

var productname=productlist[i].querySelector("p").textContent
if(productname.toUpperCase().indexOf(enteredvalue)<0)
{
    productlist[i].style.display="none"
}
else{
    productlist[i].style.display="block"
}
}






})
var navebarmenu=document.querySelector(".navbar-menu")
var sidenavbar=document.querySelector(".side-navbar")
navebarmenu.addEventListener("click",function(){
    sidenavbar.style.left="0"
})
var deletebtn=document.getElementById("intomark")
deletebtn.addEventListener("click",function(){
    sidenavbar.style.left="-60%"
})
