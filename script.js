/*
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");

// API URL
const API_URL = "https://open.er-api.com/v6/latest/USD";

// Load currencies
async function loadCurrencies() {
    const res = await fetch(API_URL);
    const data = await res.json();

    const currencies = Object.keys(data.rates);

    currencies.forEach(currency => {
        let option1 = document.createElement("option");
        let option2 = document.createElement("option");

        option1.value = option2.value = currency;
        option1.text = option2.text = currency;

        fromCurrency.add(option1);
        toCurrency.add(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
}

loadCurrencies();

async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!amount || amount <= 0) {
        result.innerText = "Enter valid amount";
        return;
    }

    try {
        const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        const data = await res.json();

        const rate = data.rates[to];

        if (!rate) {
            result.innerText = "Currency not supported";
            return;
        }

        const converted = (amount * rate).toFixed(2);

        result.innerText = `${amount} ${from} = ${converted} ${to}`;
    } catch (error) {
        result.innerText = "Error fetching data";
    }
}
*/

// Hardware Mapping
const amountInput = document.getElementById("amount");
const fromDropDown = document.getElementById("fromCurrency");
const toDropDown = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultDisplay = document.getElementById("result");
const swapBtn = document.getElementById("swap");

async function populateDropdowns() {
    try {
        const res = await fetch('https://api.frankfurter.dev/v1/currencies');
        const data = await res.json();
        const currencies = Object.keys(data); 

        let options = "";
        for (let code of currencies) {
            options += `<option value="${code}">${code}</option>`;
        }

        fromDropDown.innerHTML = options;
        toDropDown.innerHTML = options;

        // Default states
        fromDropDown.value = "USD";
        toDropDown.value = "INR";
    } catch (err) {
        console.error("Initialization Failed:", err);
    }
}

async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromDropDown.value;
    const to = toDropDown.value;

    if (amount === "" || amount <= 0) {
        resultDisplay.innerText = "Enter a valid amount";
        return;
    }

    resultDisplay.innerText = "Processing...";

    try {
        const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
        const data = await res.json();
        const rate = data.rates[to];
        const convertedAmount = (amount * rate).toFixed(2);
        resultDisplay.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
    } catch (err) {
        resultDisplay.innerText = "Fetch Error";
    }
}

// Event Listeners
swapBtn.addEventListener("click", () => {
    const temp = fromDropDown.value;
    fromDropDown.value = toDropDown.value;
    toDropDown.value = temp;
});

convertBtn.addEventListener("click", convertCurrency);

// Run on Boot
populateDropdowns();