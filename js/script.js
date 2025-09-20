var inputName = document.getElementById("nameInput");
var inputEmail = document.getElementById("emailInput");
var inputPassword = document.getElementById("passwordInput");
var signup = document.getElementById("sign");
var emailExist = document.getElementById("checkEmail");
var allInputs=document.querySelectorAll("#header .registar input")
var errorEmail=document.querySelector(".errror-email");
var errorPass=document.querySelector(".errror-pass");
var accountList = [];
if (JSON.parse(localStorage.getItem("account")) !== null) {
  accountList = JSON.parse(localStorage.getItem("account"));
} else {
  accountList = [];
}
function addNewAccount() {
  
  if (
    validateSingUp(inputName) &&
    validateSingUp(inputEmail) &&
    validateSingUp(inputPassword)
  ) {
    if(!emailIsFound(accountList, inputEmail.value)){

        var account = {
          name: inputName.value,
          email: inputEmail.value,
          password: inputPassword.value,
        };
        accountList.push(account);
        localStorage.setItem("account", JSON.stringify(accountList));
        console.log(accountList);
        document.querySelector(".invalidate").classList.remove("d-block");
        document.querySelector(".invalidate").classList.add("d-none");
         document.querySelector(".validatee").classList.remove(
          "d-none"
        );
         document.querySelector(".validatee").classList.add(
          "d-block"
        );
        clear();
    }
  } else {
 document.querySelector(".validatee").classList.add("d-none");
    document.querySelector(".invalidate").classList.remove("d-none");
    document.querySelector(".invalidate").classList.add("d-block");
  }
}
signup.addEventListener("click", function () {
  addNewAccount();
  console.log(accountList); 
});


function validateSingUp(element) {
  var valueElement = element.value;
  var regx = {
    nameInput: /^[A-Z][a-z]{2,15}\s?[a-z]{2,}?$/i,
    emailInput: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
    passwordInput: /^.{8,40}$/,
  };
  if (regx[element.id].test(valueElement)) {
    if(element.id==='emailInput'){

      errorEmail.classList.remove("d-block");
      errorEmail.classList.add("d-none")
    }
    if(element.id==="passwordInput"){

      errorPass.classList.replace("d-block","d-none");
    }
    
    return true;
  }
  else if(valueElement===''){
    if(element.id==='emailInput'){

      errorEmail.classList.remove("d-block");
      errorEmail.classList.add("d-none")
    }
    if(element.id==="passwordInput"){

      errorPass.classList.replace("d-block","d-none");
    }
    return false
  }

  else {
    if(element.id==='emailInput'){

      errorEmail.classList.add("d-block");
      errorEmail.classList.remove("d-none")
     
    }
    if(element.id==="passwordInput"){

      errorPass.classList.replace("d-none","d-block");
    }
    return false;
  }
}
document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();
});
function clear() {
  inputEmail.value = "";
  inputName.value = "";
  inputPassword.value = "";
   }
// inputName.addEventListener("input", function () {
//   validateSingUp(inputName);
// });
function emailIsFound(arr, email) {
  for (var i = 0; i < arr.length; i++) {
    if (email === arr[i].email) {
      emailExist.classList.remove("d-none");
      emailExist.classList.add("d-block");
      return true;
    }
  }
  emailExist.classList.remove("d-block");
  emailExist.classList.add("d-none");
  return false;
}
emailInput.addEventListener("input",function(){
    emailIsFound(accountList,emailInput.value)
})
console.log(allInputs)
allInputs.forEach(function(input){
    input.addEventListener("input",function(e){
      document.querySelector(".validatee").classList.remove("d-block");
  document.querySelector(".validatee").classList.add("d-none")
        validateSingUp(e.target);
    })
})
