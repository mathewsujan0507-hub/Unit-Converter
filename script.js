// Conversion data
const units = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, inch: 0.0254, foot: 0.3048, mile: 1609 },
  volume: { L: 1, mL: 0.001, m3: 1000, cm3: 0.001, gallon: 3.785, pint: 0.473 },
  weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.4536, ounce: 0.0283 }
};

function loadUnits() {
  let category = document.getElementById("category").value;
  let fromUnit = document.getElementById("fromUnit");
  let toUnit = document.getElementById("toUnit");

  fromUnit.innerHTML = "";
  toUnit.innerHTML = "";

  let options = [];
  if (category === "temperature") {
    options = ["C", "F", "K"];
  } else if (category === "currency") {
    options = ["INR", "USD", "EUR", "GBP"];
  } else {
    options = Object.keys(units[category]);
  }

  options.forEach(unit => {
    fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
  });
}

async function convert() {
  let value = parseFloat(document.getElementById("inputValue").value);
  let from = document.getElementById("fromUnit").value;
  let to = document.getElementById("toUnit").value;
  let category = document.getElementById("category").value;
  let result;

  if (category === "temperature") {
    if (from === "C" && to === "F") result = (value * 9/5) + 32;
    else if (from === "F" && to === "C") result = (value - 32) * 5/9;
    else if (from === "C" && to === "K") result = value + 273.15;
    else if (from === "K" && to === "C") result = value - 273.15;
    else if (from === "F" && to === "K") result = ((value - 32) * 5/9) + 273.15;
    else if (from === "K" && to === "F") result = ((value - 273.15) * 9/5) + 32;
    else result = value;
  } 
  else if (category === "currency") {
    let api = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${value}`;
    let res = await fetch(api);
    let data = await res.json();
    result = data.result;
  } 
  else {
    // For length, volume, weight
    let base = value * units[category][from];
    result = base / units[category][to];
  }

  document.getElementById("result").innerText = 
    `${value} ${from} = ${result.toFixed(4)} ${to}`;
}

// Load default units on page load
loadUnits();
