// =========================
// Random Code Validation
// =========================

// Variables
var code = "";
var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
var getCode = document.getElementById("codeentered");
var btnvalue = document.getElementById("submit");

// Disable/Enable button
function disableButton(val) {
  if (val === true) {
    btnvalue.disabled = true;
    btnvalue.style.background = "none";
    btnvalue.style.color = "#ccc";
    btnvalue.style.border = "1px solid #ccc";
  } else {
    btnvalue.disabled = false;
    btnvalue.style.background = "#125688";
    btnvalue.style.color = "#fff";
    btnvalue.style.border = "1px solid #125688";
    btnvalue.style.cursor = "pointer";
  }
}

// Generate random code
function makeCode() {
  code = "";
  for (var i = 0; i < 8; i++) {
    var char = str.charAt(Math.floor(Math.random() * str.length));
    code += char;
  }
  document.getElementById("codes").innerHTML = code;
}

// Validate code input
function evaluateCode() {
  var enteredCode = getCode.value.trim();
  var generatedCode = code.trim();

  if (enteredCode.length === generatedCode.length && enteredCode === generatedCode) {
    disableButton(false); // Enable button
  } else {
    disableButton(true);  // Keep disabled
  }
}

// =========================
// Dynamic Input Dropdown
// =========================

// Get elements
var inquirySelect = document.getElementById("inquiry");
var phoneBox = document.getElementById("phoneBox");
var emailBox = document.getElementById("emailBox");
var otherBox = document.getElementById("otherBox");

// Hide all input boxes
function hideAll() {
  phoneBox.style.display = "none";
  emailBox.style.display = "none";
  otherBox.style.display = "none";
}

// Show relevant input based on selection
function showInput() {
  hideAll(); // reset
  if (inquirySelect.value === "phone") {
    phoneBox.style.display = "block";
  } else if (inquirySelect.value === "email") {
    emailBox.style.display = "block";
  } else if (inquirySelect.value === "other") {
    otherBox.style.display = "block";
  }
}

// =========================
// Run when page loads
// =========================
window.onload = function() {
  // Random code
  makeCode();
  disableButton(true);

  // Hide extra inputs
  hideAll();

  // Add listener for inquiry select
  if (inquirySelect) {
    inquirySelect.addEventListener("change", showInput);
  }

  // Add listener for code validation
  if (getCode) {
    getCode.addEventListener("input", evaluateCode);
  }
};
