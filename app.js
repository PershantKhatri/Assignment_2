
var totalBudget = 0;
var totalExpenses = 0;
var itemCounter = 0;

function updateScreen() {
  var budgetElement = document.getElementById("total-budget-val");
  budgetElement.innerHTML = totalBudget;

  var expenseElement = document.getElementById("total-expenses-val");
  expenseElement.innerHTML = totalExpenses;

  var balanceValue = totalBudget - totalExpenses;
  var balanceElement = document.getElementById("total-balance-val");
  balanceElement.innerHTML = balanceValue;
}

function setBudget() {
  var budgetInput = document.getElementById("budget-input");
  var budgetValue = Number(budgetInput.value);

  if (budgetValue <= 0 || budgetInput.value === "") {
    alert("Please enter a valid budget amount!");
    return;
  }

  totalBudget = budgetValue;
  updateScreen();
  budgetInput.value = "";
}

function addExpense() {
  var titleInput = document.getElementById("expense-title-input");
  var costInput = document.getElementById("expense-cost-input");

  var title = titleInput.value;
  var cost = Number(costInput.value);

  if (title === "" || cost <= 0) {
    alert("Please enter valid title and cost!");
    return;
  }

  if (itemCounter >= 3) {
    alert("Limit reached! You can only add up to 3 expenses.");
    return;
  }

  itemCounter++;

  var titleElement = document.getElementById("title-" + itemCounter);
  titleElement.innerHTML = title;

  var costElement = document.getElementById("cost-" + itemCounter);
  costElement.innerHTML = cost;

  var itemElement = document.getElementById("item-" + itemCounter);
  itemElement.style.display = "flex";

  totalExpenses = totalExpenses + cost;
  updateScreen();

  titleInput.value = "";
  costInput.value = "";
}

function deleteExpense(itemNumber) {
  var costElement = document.getElementById("cost-" + itemNumber);
  var cost = Number(costElement.innerHTML);

  var itemElement = document.getElementById("item-" + itemNumber);
  itemElement.style.display = "none";

  totalExpenses = totalExpenses - cost;
  updateScreen();
}

function editExpense(itemNumber) {
  var titleElement = document.getElementById("title-" + itemNumber);
  var title = titleElement.innerHTML;

  var costElement = document.getElementById("cost-" + itemNumber);
  var cost = Number(costElement.innerHTML);

  document.getElementById("expense-title-input").value = title;
  document.getElementById("expense-cost-input").value = cost;

  deleteExpense(itemNumber);
}