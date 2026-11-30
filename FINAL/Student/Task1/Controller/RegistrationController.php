<?php

function validateName($Name)
{
    if ($Name == "") {
        return "Name Required";
    }
    if (!preg_match("/^[a-zA-Z][a-zA-Z .]{2,49}$/", $Name)) {
        return "Name must start with a letter and contain only letters, spaces or dots (3-50 characters)";
    }
    return "";
}

function validatePhone($Phone)
{
    if ($Phone == "") {
        return "Phone Number Required";
    }
    if (!preg_match("/^(?:\+88|88)?01[3-9]\d{8}$/", $Phone)) {
        return "Enter a valid Bangladeshi number (e.g. 01712345678 or +8801712345678)";
    }
    return "";
}

function validateEmail($Email)
{
    if ($Email == "") {
        return "Email Is Required";
    }
    if (!filter_var($Email, FILTER_VALIDATE_EMAIL)) {
        return "Enter a Valid Email Address";
    }
    return "";
}

function validateUserName($UserName)
{
    if ($UserName == "") {
        return "Username Is Required";
    }
    if (!preg_match("/^[a-zA-Z0-9_]{4,20}$/", $UserName)) {
        return "Username Must be 4-20 characters (letters, numbers, underscore)";
    }
    return "";
}

function validateGender($Gender)
{
    if ($Gender == "") {
        return "Gender Is Required";
    }
    if (!in_array($Gender, ["Male", "Female"], true)) {
        return "Please select a valid gender";
    }
    return "";
}

function validatePassword($Password)
{
    if ($Password == "") {
        return "Password Is Required";
    }
    if (strlen($Password) < 8) {
        return "Password Must be at least 8 characters";
    }
    if (!preg_match("/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/", $Password)) {
        return "Password must contain an uppercase letter, a lowercase letter, a number and a special character";
    }
    return "";
}

function validateConfirmPassword($Password, $ConfirmPassword)
{
    if ($ConfirmPassword == "") {
        return "Please Confirm Your Password";
    }
    if ($Password !== $ConfirmPassword) {
        return "Passwords do not match";
    }
    return "";
}

$Name = $Phone = $Email = $UserName = $Gender = $Password = $ConfirmPassword = "";
$NameError = $PhoneError = $EmailError = $UserNameError = $GenderError = $PasswordError = $ConfirmPasswordError = "";

if (($_SERVER["REQUEST_METHOD"] ?? "") == "POST") {
    $Name = trim($_POST["Name"] ?? "");
    $Phone = trim($_POST["Phone"] ?? "");
    $Email = trim($_POST["Email"] ?? "");
    $UserName = trim($_POST["username"] ?? "");
    $Gender = $_POST["gender"] ?? "";
    $Password = $_POST["password"] ?? "";
    $ConfirmPassword = $_POST["confirm_password"] ?? "";

    $NameError = validateName($Name);
    $PhoneError = validatePhone($Phone);
    $EmailError = validateEmail($Email);
    $UserNameError = validateUserName($UserName);
    $GenderError = validateGender($Gender);
    $PasswordError = validatePassword($Password);
    $ConfirmPasswordError = validateConfirmPassword($Password, $ConfirmPassword);

    if (
        $NameError == "" &&
        $PhoneError == "" &&
        $EmailError == "" &&
        $UserNameError == "" &&
        $GenderError == "" &&
        $PasswordError == "" &&
        $ConfirmPasswordError == ""
    ) {
        header("Location: Login.php");
        exit();
    }
}
?>