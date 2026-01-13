import './style.css'

let name = document.querySelector('#name');
let email = document.querySelector('#email');
let age = document.querySelector('#age');
let blood = document.querySelector('#blood');
let btn = document.querySelector('#btn');
let form = document.querySelector('#form');
let phonenumber = document.querySelector('#phonenumber')

let outname = document.querySelector('#outname');
let outemailid = document.querySelector('#outemailid');
let outage = document.querySelector('#outage');
let outblood = document.querySelector('#outblood');
let outphonenumber = document.querySelector('#outphone');



let errorname = document.querySelector('.errorname');
let errorage1 = document.querySelector('.errorage1');
let errorage2 = document.querySelector('.errorage2');
let errorblood = document.querySelector('.errorblood');
let  errorblood2 = document.querySelector('.errorblood2');
let errorphone = document.querySelector('.errorphone');
let errorphone2 = document.querySelector('.errorphone2');
let erroremail = document.querySelector('.erroremail');
let erroremail2 =  document.querySelector('.erroremail2');


let bloodPattern = /^(A|B|AB|O)[+-]$/;
let phonenumberpattern =/^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;
let emailpattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

let validate;


form.addEventListener("submit",function(e){
 e.preventDefault();

validate = true;



// name started below
if ( name.value.trim() === ""){
errorname.classList.remove("invisible");
validate = false;
}
else{
    errorname.classList.add("invisible");
    name.classList.add("py-2");
}
// age started below
if(age.value.trim() === ""){
    errorage1.classList.remove("invisible");
    errorage2.classList.add("invisible");
    validate = false;
}
else{
    errorage1.classList.add("invisible");
}

// age validation between the range
let agevalue = Number(age.value);

if (agevalue>=18 && agevalue<=30)
{
     errorage2.classList.add("invisible");
     
}
else{
    errorage2.classList.remove("invisible");
    validate = false;
}
// blood group start in below
let bloodValue = blood.value.trim().toUpperCase();
// empty value
if(bloodValue === "")
{
    errorblood.classList.remove("invisible");
     validate = false;
}
// check the pattern
else if(!bloodPattern.test(bloodValue)){
    // empty error removing below the line
    errorblood.classList.add("invisible");
    // show error of pattern invalided
    errorblood2.classList.remove("invisible");
     validate = false;
}
else{
    // all the condition statify remove the tag name below
    errorblood.classList.add("invisible");
    errorblood2.classList.add("invisible");

}
// phone validate start in below

let phoneValue = phonenumber.value.trim();

if(phoneValue ==="")
{
    errorphone.classList.remove("invisible");
    validate = false;
}
else if(!phonenumberpattern.test(phoneValue)){
    errorphone2.classList.remove("invisible");
    errorphone.classList.add("invisible");
     validate = false;
}
else{
    errorphone.classList.add("invisible");
    errorphone2.classList.add("invisible");
 
}

// email validation 
let emailValue = email.value.trim();


if(emailValue === "")
{
    erroremail.classList.remove("invisible");
    validate = false;
}
else if(!emailpattern.test(emailValue))
{
   erroremail.classList.add("invisible");
   erroremail2.classList.remove("invisible");
    validate = false;
}
else{
erroremail.classList.add("invisible");
erroremail2.classList.add("invisible");


}


if(validate){


    outname.textContent="Name: "+name.value;
    outage.textContent="Age: "+age.value;
    outblood.textContent="Blood: "+blood.value;
    outemailid.textContent ="Email id: "+email.value;
    outphonenumber.textContent="Phone Number: "+phonenumber.value;

}




})


























































