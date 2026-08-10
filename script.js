const APIKEY = "7f91ab18c7b88579a7bf5a24";
const currencyFirstEl = document.getElementById ("currency-first")

const worthFirstEl = document.getElementById("worth-first");
const currencySecondEl = document.getElementById ("currency-second");
const worthSecondEl = document.getElementById("worth-second");
const exchangeRateEl = document.getElementById("exchange-rate");

worthFirstEl.addEventListener("change", getCurrency);
currencyFirstEl.addEventListener("change", getCurrency);
currencySecondEl.addEventListener("change", getCurrency)

const currencies = [
    "USD",
    "KES",
    "EUR",
    "GBP",
    "JPY",
    "INR",
    "CAD",
    "AUD"
];

currencies.forEach(currency => {
  currencyFirstEl.innerHTML += `
    <option value = "${currency}"> ${currency} </option>
  `
});

currencies.forEach(currency => {
  currencySecondEl.innerHTML += `
    <option value = "${currency}"> ${currency} </option>
  `
});

currencyFirstEl.value = "USD";
currencySecondEl.value = "KES";


async function getCurrency(){

  const worthFirstValue = worthFirstEl.value;
  const currencyFirsValue = currencyFirstEl.value;
  const currencySecondValue = currencySecondEl.value;
  if(!worthFirstValue){
    return;
  }

  try{
  const response = await fetch(`https://v6.exchangerate-api.com/v6/7f91ab18c7b88579a7bf5a24/latest/${currencyFirsValue}`)
 
  
    if(!response.ok){
      throw new Error("Network Error");
    }

    const data = await response.json();
    rate = data.conversion_rates[currencySecondValue];
    
    worthSecondEl.value = worthFirstValue * rate;
    exchangeRateEl.textContent = `1 ${currencyFirsValue} = ${rate} ${currencySecondValue}`;
    
  }
  catch(error){
    document.querySelector(".container").innerHTML = error.message;
  }
  
}

getCurrency();
