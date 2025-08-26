// Password generation variables
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

let currentPassword = "";
let savedPasswords = JSON.parse(localStorage.getItem('savedPasswords')) || [];

//Try it yourself… If you need the code, follow me on GitHub, check out my portfolio, and message me — I’ll share it with you.