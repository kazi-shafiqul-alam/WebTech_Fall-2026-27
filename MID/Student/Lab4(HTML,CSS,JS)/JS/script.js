console.log("Hello JS, Connected");

let x;
x=20;
x="twenty";
console.log(x);

var university="AIUB";
var university;
console.log(university);

var university="AIUB";
var university="BUET";
console.log(university);

let name1="AIUB";
let name2="NSU";
console.log(name1);
console.log(name2);

let a=2.15;
let b=3.25;
let sum=(a * 100 + b * 100) / 100;
console.log("Sum: ", sum);

let a1=0.2;
let b1=0.1;
let sum1=(a1 * 10 + b1 * 10) / 10;
console.log("Sum: ", sum1);

let course="WEB TECHNOLOGY";
let department="CSE";
console.log(course.length);
console.log(course.toLowerCase());
console.log(course.slice(0,3));
console.log(course.indexOf("T"));
console.log(course+" "+department);

let result=null;
console.log(result);

document.addEventListener("DOMContentLoaded", function () {
    const form=document.querySelector("form");
    if(form){
        form.addEventListener("submit", function (event) {
            if(!collect_data()){
                event.preventDefault();
            }
        });
    }
});

function collect_data()
{
    let validName=validateName();
    let validateAge=validAge();
    let validateEmail=validEmail();
    let validategender=validateGender();
    let validDept=validateDepartment();

    return validName && validateAge && validateEmail && validategender && validDept;
}

function validateName(){
    let Sname=document.getElementById("StudentName").value.trim();
    let Error=document.getElementById("NameError");
    if(Sname=="")
    {
        Error.innerHTML="Enter Your Name";
        return false;
    }
    else if(Sname.length<6)
    {
        Error.innerHTML="Name Must be at least 6 Characters";
        return false;
    }
    else{
        Error.innerHTML="";
        return true;
    }
}

function validAge()
{
    let Age=document.getElementById("StudentAge").value;
    let Error=document.getElementById("AgeError");
    if(Age=="")
    {
        Error.innerHTML="Enter Your Age";
        return false;
    }
    else if(Number(Age)<1 || Number(Age)>100)
    {
        Error.innerHTML="Age Must be Between 1 and 100";
        return false;
    }
    else{
        Error.innerHTML="";
        return true;
    }
}

function validEmail()
{
    let Email=document.getElementById("StudentEmail").value.trim();
    let Error=document.getElementById("EmailError");
    let regexpression=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(Email=="")
    {
        Error.innerHTML="Enter Your Email";
        return false;
    }
    else if(!regexpression.test(Email))
    {
        Error.innerHTML="Enter a Valid Email";
        return false;
    }
    else{
        Error.innerHTML="";
        return true;
    }
}

function validateGender()
{
    let genders=document.querySelectorAll('input[name="gender"]');
    let Error=document.getElementById("GenderError");
    let selectedGender="";
    for(let i=0; i<genders.length; i++)
    {
        if(genders[i].checked)
        {
            selectedGender=genders[i].value;
            break;
        }
    }
    if(selectedGender=="")
    {
        Error.innerHTML="Select Your Gender";
        return false;
    }
    else{
        Error.innerHTML="";
        return true;
    }
}

function validateDepartment()
{
    let departments=document.querySelectorAll('input[name="dept"]');
    let Error=document.getElementById("DeptError");
    let selectedDepartments=[];
    for(let i=0; i<departments.length; i++)
    {
        if(departments[i].checked)
        {
            selectedDepartments.push(departments[i].value);
        }
    }
    if(selectedDepartments.length==0)
    {
        Error.innerHTML="Select at least One Department";
        return false;
    }
    else{
        Error.innerHTML="Selected Departments: "+selectedDepartments.join(", ");
        return true;
    }
}
