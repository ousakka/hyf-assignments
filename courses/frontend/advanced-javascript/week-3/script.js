let currency = {};

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const userValue = document.getElementById("userValue");
const swapBtn = document.getElementById("swapBtn");
const valueAfterExchange = document.getElementById("valueAfterExchange");
userValue.addEventListener("input", exchangeCurrency);
fromCurrency.addEventListener("change", exchangeCurrency);
toCurrency.addEventListener("change", exchangeCurrency);
swapBtn.addEventListener("click", swapCurrencies);

function fetchData() {
  fetch("https://open.er-api.com/v6/latest/USD")
    .then((res) => res.json())
    .then((data) => {
      currency = data.rates;

      const currencyNames = Object.keys(currency);
      buildDropDowns(currencyNames);

      exchangeCurrency();
    })
    .catch((err) => {
      document.getElementById("app").style.display = "none";
      document.getElementById("errorMessage").textContent =
        "Something went wrong. Please refresh the page to try again.";
    });
}

fetchData();

function buildDropDowns(data) {
  data.forEach((name) => {
    const option1 = document.createElement("option");
    option1.value = name;
    option1.textContent = name;
    fromCurrency.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = name;
    option2.textContent = name;
    toCurrency.appendChild(option2);
  });

  fromCurrency.value = "EUR";
  toCurrency.value = "DKK";
}

function exchangeCurrency() {
  const amount = parseFloat(userValue.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  const rateFrom = currency[from];
  const rateTo = currency[to];
  if (userValue.value === "") {
    valueAfterExchange.textContent = "";
    return;
  }

  if (amount < 0) {
    valueAfterExchange.textContent = "Amount must be positive";
    return;
  }

  if (isNaN(amount) || !rateFrom || !rateTo) return;

  const amountInUSD = amount / rateFrom;
  const result = amountInUSD * rateTo;

  valueAfterExchange.textContent = result.toFixed(2) + " " + to;
}

function swapCurrencies() {
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;

  exchangeCurrency();
}
