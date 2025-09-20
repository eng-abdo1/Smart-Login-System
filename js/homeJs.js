var user=localStorage.getItem("currentUser")
 function sayWelcom(name){
  var headeing= document.createElement("h2");
  console.log(headeing)
  var txt=document.createTextNode(`Welcom ${name}`);
  headeing.appendChild(txt);
  headeing.classList.add("display-3","fw-bold")
document.querySelector(".home .content").appendChild(headeing);

  }
  sayWelcom(user);