// Welcome message when page loads
window.onload = function() {
    alert("Welcome to Jyoshna's Portfolio!");
};

// Button click effect
const btn = document.querySelector(".btn");

btn.addEventListener("click", function() {
    alert("Opening my projects!");
});
function darkMode(){
    document.body.classList.toggle("dark");
}