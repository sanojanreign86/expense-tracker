function updateDate() {
  let today = new Date();
  document.getElementById("date").innerText = today.toLocaleDateString();
}

updateDate();
setInterval(updateDate, 60000);


document.getElementById("currencySelect").addEventListener("change", (e) => {
  localStorage.setItem("currency", e.target.value);
});         

let savedCurrency = localStorage.getItem("currency");
if (savedCurrency) {
  document.getElementById("currencySelect").value = savedCurrency;
}


let transactions = JSON.parse(localStorage.getItem("transactions")) || [];  

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

 
let income = 0;
let expense = 0;
let balance = 0;
 
let descInput = document.getElementById("description");
let amountInput = document.getElementById("amount");

 
let incomeLabel = document.getElementById("Income");
let expenseLabel = document.getElementById("Expense");
let balanceLabel = document.getElementById("Balance");

let addBtn = document.getElementById("btn");

 
addBtn.addEventListener("click", function () {
  let desc = descInput.value;
  let amount = Number(amountInput.value);

  if (!desc || isNaN(amount) || amount === 0) return;

  transactions.push({
    desc: desc,
    amount: amount
  });

  saveData();
  render();

  descInput.value = "";
  amountInput.value = "";
});


function render() {
  let updateBox = document.querySelector(".update-card");

 
  updateBox.innerHTML = "";

  

  income = 0;
  expense = 0;
  balance = 0;

  transactions.forEach((t, index) => {
    let item = document.createElement("div");
    item.style.display = "flex";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    item.style.padding = "5px 0";

    let text = document.createElement("span");

    if (t.amount > 0) {
      text.textContent = `${t.desc} +${t.amount}`;
      text.style.color = "lightgreen";
      income += t.amount;
    } else {
      text.textContent = `${t.desc} ${t.amount}`;
      text.style.color = "tomato";
      expense += Math.abs(t.amount);
    }

    balance = income - expense;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.marginLeft = "10px";

    delBtn.addEventListener("click", () => {
      transactions.splice(index, 1);
      saveData();
      render();
    });

    item.appendChild(text);
    item.appendChild(delBtn);
    updateBox.appendChild(item);
  });

  incomeLabel.textContent = income.toFixed(2);
  expenseLabel.textContent = expense.toFixed(2);
  balanceLabel.textContent = balance.toFixed(2);
}

render();

