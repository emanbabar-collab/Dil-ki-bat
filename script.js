// Show the final message when button is clicked
function showMessage() {
  const message = document.getElementById("final-message");
  message.classList.remove("hidden");
  message.scrollIntoView({ behavior: "smooth" });
}
function showMessage() {
  const message = document.getElementById("final-message");
  message.style.display = "block";
  message.scrollIntoView({ behavior: "smooth" });
  const text = document.querySelector('.fade-text');
text.classList.add('visible');
document.querySelector('.fade-text').classList.add('visible');
}