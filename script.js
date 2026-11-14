const email = document.getElementById("email")
const password = document.getElementById("password")
const password_2 = document.getElementById('password_2')
const validRes = document.getElementsByClassName('email-val')
const passValidRes = document.getElementsByClassName('password-val')
const submitValid = document.getElementById('submitValid')
const ConfirmPasswordValid = document.getElementById('passwordMatch')
const footer = document.getElementById('footer-toast')
const password_2_valid = document.getElementById('password2Toast')
const form = document.getElementById('form')
password_2_valid.style.display = 'none';

let emailInput = "";
let passwordInput = ""
let password_2Input = ""

const patterns = {
    minLength: /^.{5,}$/,
    uppercase: /[A-Z]/,
    specialCharacter: /[^a-zA-Z0-9]/,
    atSymbol: /@/,
    domain: /^[^@\s]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/,
    noSpaces: /^\S+$/
};

let emailValid = false;
let passwordValid = false;

email.addEventListener('keyup', function(event) {
    emailInput = event.target.value
    console.log("Input: ",emailInput)

    if(patterns.uppercase.test(emailInput)){
        validRes[0].style.color = "green"
    }else{
        validRes[0].style.color = "red"
    }
    if(patterns.minLength.test(emailInput)){
        validRes[1].style.color = "green"
    }else{
        validRes[1].style.color = "red"
    }
    if(patterns.specialCharacter.test(emailInput)){
        validRes[2].style.color = "green"
    }else{
        validRes[2].style.color = "red"
    }
    if(patterns.domain.test(emailInput)){
        validRes[3].style.color = "green"
    }else{
        validRes[3].style.color = "red"
    }

    if(patterns.uppercase.test(emailInput) && patterns.minLength.test(emailInput) && patterns.specialCharacter.test(emailInput) && patterns.domain.test(emailInput)){
        emailValid = true;
    }else{
        emailValid = false;
    }
});

password.addEventListener('keyup', function(event) {
    console.log('Key pressed:', event.target.value);
    passwordInput = event.target.value

    if(passwordInput.length > 8){
        passValidRes[0].style.color = "green";
        passwordValid = true;
    }else{
        passValidRes[0].style.color = "red";
        passwordValid = false;
    }
});

password_2.addEventListener('keyup', function(event){
    password_2Input = event.target.value;

    if(password_2Input != passwordInput){
        ConfirmPasswordValid.innerHTML = "The password field should be match."
        password_2_valid.style.display = 'block';
    }else{
        ConfirmPasswordValid.innerHTML = ""
        password_2_valid.style.display = 'none';
    }

})

form.addEventListener('submit', function(event) {
    event.preventDefault();
    if(!emailInput || !passwordInput || !password_2Input){
        submitValid.innerHTML = "Forms must be filled."
        submitValid.style.color = "red"
    }
    else if(!emailValid){
        submitValid.innerHTML = "Email must be valid."
        submitValid.style.color = "red"
    }else if(!passwordValid){
        submitValid.innerHTML = "Password must be valid."
        submitValid.style.color = "red"
    }else if(passwordInput != password_2Input){
        submitValid.innerHTML = "Confirm Password should be match with Password."
        submitValid.style.color = "red"
    }
    else{
        submitValid.innerHTML = "Login Succesfully."
        submitValid.style.color = "green"
    }
    footer.style.display = 'block';
})
