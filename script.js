

Q1

var A = +prompt("Enter marks for Subject 1:");
var B = +prompt("Enter marks for Subject 2:");

if (isNaN(A) || isNaN(B) || A < 0 || A > 100 || B < 0 || B > 100) {
    alert("Invalid Input");
}
else {

    if (A < 40 || B < 40) {
        alert("Fail");
    }
    else {

        var avg = (A + B) / 2;

        if (avg >= 75) {
            alert("Excellent");
        }
        else if (avg >= 60) {
            alert("Good");
        }
        else if (avg >= 50) {
            alert("Pass");
        }
        else {
            alert("Fail");
        }

        if (A > 85 && B > 85) {
            alert("Outstanding Performance");
        }
    }
}



Q2

var name = "Ali";
var password = "88888888";

var user = prompt("Enter Username:");

if (user === name) {

    var pass = prompt("Enter Password:");

    if (pass === password) {
        alert("Login Successful");
    }
    else {
        alert("Invalid Password");
    }

}
else {
    alert("Invalid Username");
}



Q3

var product = prompt("Enter Product Name:");
var price = 0;

if (product === "mobile") {
    price = 6000;
}
else if (product === "watch") {
    price = 2500;
}
else if (product === "shoes") {
    price = 1500;
}
else {
    alert("Product not available");
}

var totalBill = price;

if (totalBill > 5000) {
    totalBill = totalBill - (totalBill * 15 / 100);
}
else if (totalBill > 3000) {
    totalBill = totalBill - (totalBill * 10 / 100);
}

if (price > 4000) {
    alert("Premium Product Selected");
}

if (price > 0) {
    alert("Final Bill: " + totalBill);
}



Q4

var hours = +prompt("Enter working hours:");

if (isNaN(hours) || hours < 0 || hours > 24) {
    alert("Invalid Input");
}
else {

    if (hours >= 8) {
        alert("Full Working Day");
    }
    else if (hours >= 4) {
        alert("Partially Present");
    }
    else {
        alert("Absent");
    }

    if (hours > 10) {
        alert("Overtime Detected");
    }
}



Q5

var password = prompt("Enter Password:");

if (password.length < 6) {
    alert("Weak Password");
}
else {

    if (password.indexOf("123") !== -1) {
        alert("Avoid common patterns");
    }

    var hasLetter = false;
    var hasNumber = false;

    for (var i = 0; i < password.length; i++) {

        if (password[i] >= "a" && password[i] <= "z") {
            hasLetter = true;
        }

        if (password[i] >= "0" && password[i] <= "9") {
            hasNumber = true;
        }
    }

    if (hasLetter && hasNumber) {
        alert("Strong Password");
    }
    else {
        alert("Medium Password");
    }
}



Q6

var balance = 80000;

var deposit = +prompt("Enter Deposit Amount:");

if (isNaN(deposit) || deposit <= 0) {
    alert("Invalid Amount");
}
else {

    balance = balance + deposit;

    if (deposit > 20000) {
        alert("Large Deposit Detected");
    }

    if (balance > 100000) {
        alert("High Account Balance");
    }

    alert("Updated Balance: " + balance);
}



Q7

var days = +prompt("Enter Present Days:");

if (isNaN(days) || days < 0 || days > 30) {
    alert("Invalid Input");
}
else {

    var percentage = (days / 30) * 100;

    if (percentage >= 75) {
        alert("Eligible");
    }
    else if (percentage >= 50) {
        alert("Warning");
    }
    else {
        alert("Not Eligible");
    }

    if (percentage === 100) {
        alert("Perfect Attendance");
    }
}



Q8

var brands = ["Samsung", "Infinix", "Oppo"];

var brand = prompt("Enter Mobile Brand:");

var price = 0;

if (brand === brands[0]) {
    price = 60000;
}
else if (brand === brands[1]) {
    price = 30000;
}
else if (brand === brands[2]) {
    price = 15000;
}
else {
    alert("Brand not available");
}

if (price > 0) {

    alert("Price: " + price);

    if (price > 50000) {
        alert("High-End Device");
    }
    else if (price >= 20000) {
        alert("Mid-Range Device");
    }
    else {
        alert("Budget Device");
    }

    if (brand === brands[0]) {
        alert("Top Selling Brand");
    }
}



Q9

var score = 0;

var q1 = prompt("What is 2 + 2?");
if (q1 === "4") {
    score++;
}

var q2 = prompt("What color is sky?");
if (q2 === "blue") {
    score++;
}

var q3 = prompt("What is capital of Pakistan?");
if (q3 === "Islamabad") {
    score++;
}

if (score === 3) {
    alert("Excellent Performance");
}
else if (score === 2) {
    alert("Good Job");
}
else if (score === 1) {
    alert("Needs Improvement");
}
else {
    alert("Try Again");
}

if (score === 3) {
    alert("Perfect Score");
}



Q10

var item1 = +prompt("Enter price of item 1:");
var item2 = +prompt("Enter price of item 2:");
var item3 = +prompt("Enter price of item 3:");

if (
    isNaN(item1) || isNaN(item2) || isNaN(item3) ||
    item1 <= 0 || item2 <= 0 || item3 <= 0
) {
    alert("Invalid Input");
}
else {

    var total = item1 + item2 + item3;

    if (total > 5000) {
        total = total - (total * 15 / 100);
    }
    else if (total > 3000) {
        total = total - (total * 10 / 100);
    }

    if (item1 > 2000 || item2 > 2000 || item3 > 2000) {
        alert("Expensive Item Included");
    }

    alert("Final Bill: " + total);
}