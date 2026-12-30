const form = document.getElementById("converter-form");
const tempInput = document.getElementById("temp-input");
const unitSelect = document.getElementById("unit-select");
const errorMsg = document.getElementById("error-msg");
const resultsSection = document.getElementById("results");

const outC = document.getElementById("out-c");
const outF = document.getElementById("out-f");
const outK = document.getElementById("out-k");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.textContent = "";

  const value = parseFloat(tempInput.value);
  const unit = unitSelect.value;

  if (Number.isNaN(value)) {
    errorMsg.textContent = "Please enter a valid number.";
    resultsSection.classList.add("hidden");
    return;
  }

  let celsius;
  if (unit === "C") {
    celsius = value;
  } else if (unit === "F") {
    celsius = (value - 32) * (5 / 9);
  } else {
    celsius = value - 273.15;
  }

  if (celsius < -273.15) {
    errorMsg.textContent = "Temperature cannot be below absolute zero (-273.15 °C).";
    resultsSection.classList.add("hidden");
    return;
  }

  const fahrenheit = celsius * (9 / 5) + 32;
  const kelvin = celsius + 273.15;

  outC.textContent = `${celsius.toFixed(2)} °C`;
  outF.textContent = `${fahrenheit.toFixed(2)} °F`;
  outK.textContent = `${kelvin.toFixed(2)} K`;
  resultsSection.classList.remove("hidden");
});
