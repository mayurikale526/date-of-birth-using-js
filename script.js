
var dobInput = document.querySelector(".input-field input");
var btnCalculate = document.querySelector("#btn-calculate");
var resultText = document.querySelector("#result-text");

resultText.innerHTML = "";

btnCalculate.addEventListener("click", () => {
  if (dobInput.value === "") {
    resultText.innerHTML = "Please enter your date of birth.";
    return;
  }

  var dob = new Date(dobInput.value);
  var today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months-=1;
    days += new Date(today.getFullYear(), today.getMonth(), 0);
  }

  if (months < 0) {
    years-=1;
    months += 12;
  }

resultText.innerHTML = `You are ${years} years, ${months} months, and ${days} days old.`;
});