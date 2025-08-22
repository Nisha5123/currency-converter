const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const icon = document.querySelector(".fa-solid");

// Populate dropdowns with currency codes and set default selections
for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  // Add event listener to update flag when a currency is selected
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Function to update the exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  // Correct URL format for the new API
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

  try {
    let response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch exchange rates: ${response.status}`);
    }
    let data = await response.json();
    
    // Access the nested currency data correctly
    let rates = data[fromCurr.value.toLowerCase()];
    let rate = rates[toCurr.value.toLowerCase()];

    if (rate === undefined) {
      throw new Error(`Rate for ${toCurr.value} not found.`);
    }

    // Calculate and display the final amount
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

  } catch (error) {
    console.error("Error fetching data:", error);
    msg.innerText = "Error fetching exchange rate. Please try again later.";
  }
};

// Function to update the flag image
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Event listener for the "Get Exchange Rate" button
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Event listener to swap currencies
icon.addEventListener("click", () => {
  let fromValue = fromCurr.value;
  let toValue = toCurr.value;

  fromCurr.value = toValue;
  toCurr.value = fromValue;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// Initial call to update the exchange rate when the page loads
window.addEventListener("load", () => {
  updateExchangeRate();
});