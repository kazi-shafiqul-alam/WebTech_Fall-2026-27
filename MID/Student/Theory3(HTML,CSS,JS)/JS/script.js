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

function collect_data()
{
    let validName=validateName();
    let Age=document.getElementById("StudentAge").value;
    console.log(Age);
    console.log(validName);
    return false;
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
