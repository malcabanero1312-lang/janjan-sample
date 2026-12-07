var menuButton = document.getElementById("menu-button");
var menu = document.getElementById("menu");
var menuLinks = document.querySelectorAll("#menu a");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");
});

for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        menu.classList.remove("open");
    });
}

var quotes = [
    "Every rep brings you closer to your goal.",
    "Small steps every day beat big plans someday.",
    "Your only competition is who you were yesterday.",
    "Sweat now, shine later.",
    "You do not have to be great to start, but you have to start.",
    "Strong is built one workout at a time."
];

var quoteText = document.getElementById("quote-text");
var quoteButton = document.getElementById("quote-button");

quoteButton.addEventListener("click", function () {
    var randomNumber = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomNumber];
});

var bmiButton = document.getElementById("bmi-button");
var bmiResult = document.getElementById("bmi-result");

bmiButton.addEventListener("click", function () {
    var weight = Number(document.getElementById("weight").value);
    var heightCm = Number(document.getElementById("height").value);

    if (weight <= 0 || heightCm <= 0) {
        bmiResult.textContent = "Please enter your weight and height.";
        return;
    }

    var heightM = heightCm / 100;
    var bmi = weight / (heightM * heightM);
    var category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    bmiResult.textContent = "Your BMI is " + bmi.toFixed(1) + " (" + category + "). Ask our trainers for a program that fits you.";
});

var backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

document.getElementById("year").textContent = new Date().getFullYear();
