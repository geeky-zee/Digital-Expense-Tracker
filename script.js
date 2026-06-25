// Global arrays to store data
let names = [];
let amounts = [];

function addExpense() {
    // 1. Inputs ki values lena
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");

    const name = nameInput.value;
    const amount = parseFloat(amountInput.value);

    // 2. Validation (Empty check aur amount > 0)
    if (name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid name and amount!");
        return;
    }

    // 3. Data ko arrays mein add karna
    names.push(name);
    amounts.push(amount);

    // 4. UI update karna
    updateUI();

    // 5. Inputs clear karna
    nameInput.value = "";
    amountInput.value = "";
}

function updateUI() {
    const list = document.getElementById("expenseList");
    const totalDisplay = document.getElementById("totalDisplay");
    
    let listItems = "";
    let currentTotal = 0;

    // 6. Loop use kar ke list banana aur total calculate karna
    for (let i = 0; i < names.length; i++) {
        listItems += "<li>" + names[i] + " <span>Rs. " + amounts[i] + "</span></li>";
        currentTotal = currentTotal + amounts[i];
    }

    // 7. HTML update karny k liye
    list.innerHTML = listItems;
    totalDisplay.innerHTML = currentTotal;
}

// Enhancement: Reset Function
function resetAll() {
    names = [];
    amounts = [];
    updateUI();
}