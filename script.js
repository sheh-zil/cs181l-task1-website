var themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});

var tips = [
  "The sender's email address does not match the company's real domain.",
  "The message creates panic: 'Your account will be closed in 24 hours!'",
  "It asks for your password, OTP or card number.",
  "The link text looks real but the actual address is different. Hover to check.",
  "There are spelling mistakes and an unusual greeting like 'Dear customer'."
];
var tipIndex = 0;
document.getElementById("tipBtn").addEventListener("click", function () {
  document.getElementById("tipText").textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
});

document.getElementById("pwInput").addEventListener("input", function (e) {
  var pw = e.target.value;
  var score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  var labels = ["Very weak", "Weak", "Fair", "Good", "Strong", "Very strong"];
  var result = document.getElementById("pwResult");
  result.textContent = pw === "" ? "Strength: waiting for input" : "Strength: " + labels[score];
});
