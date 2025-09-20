var emailUser=document.getElementById("email");
var passUser=document.getElementById("pass")
var errorExisit=document.querySelector(".error")

var users=[]
if(JSON.parse(localStorage.getItem("account"))!==null){

    users=JSON.parse(localStorage.getItem("account"))
}
else{
    users=[]
}

console.log(users)
function checkHaveAcount(arr,email,password){
   for(var i=0;i<arr.length;i++){
    if(arr[i].email===email&&arr[i].password===password){
         localStorage.setItem("currentUser", arr[i].name);
        errorExisit.classList.add("d-none");
  errorExisit.classList.remove("d-block")
        // document.querySelector("#login").firstElementChild.setAttribute("href","../htmlPages/hom.html")
        window.location.href = "../htmlPages/hom.html"
        clear();
        return true;
    }
   }
  errorExisit.classList.add("d-block");
  errorExisit.classList.remove("d-none")
   console.log("dont")
   
    return false;
  }
  document.querySelector("#login").addEventListener("click",function(){
  checkHaveAcount(users,emailUser.value,passUser.value);
  clear();
  
  })
 function clear(){
    passUser.value='';
 }

document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();
});