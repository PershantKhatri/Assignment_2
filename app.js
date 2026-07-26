
var totalBudget = 0;
var totalExpenses = 0;
var itemCounter = 0;


function updateScreen() {
  document.getElementById("total-budget-val").innerHTML = totalBudget;
  document.getElementById("total-expenses-val").innerHTML = totalExpenses;
  document.getElementById("total-balance-val").innerHTML = totalBudget - totalExpenses;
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

  
  document.getElementById("title-" + itemCounter).innerHTML = title;
  document.getElementById("cost-" + itemCounter).innerHTML = cost;
  document.getElementById("item-" + itemCounter).style.display = "flex";

  totalExpenses = totalExpenses + cost;
  updateScreen();

  titleInput.value = "";
  costInput.value = "";
}


function deleteExpense(itemNumber) {
  var cost = Number(document.getElementById("cost-" + itemNumber).innerHTML);

  document.getElementById("item-" + itemNumber).style.display = "none";

  totalExpenses = totalExpenses - cost;
  updateScreen();
}

function editExpense(itemNumber) {
  var title = document.getElementById("title-" + itemNumber).innerHTML;
  var cost = Number(document.getElementById("cost-" + itemNumber).innerHTML);

  document.getElementById("expense-title-input").value = title;
  document.getElementById("expense-cost-input").value = cost;

  deleteExpense(itemNumber);
}