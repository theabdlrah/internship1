
// DAY 8 - SHOPPING LIST APP
// JavaScript Functions and Arrays

// Store shopping items in an array
let shoppingItems = [];

// Function to add an item
function addItem() {
    let item = prompt("Enter the item name:");

    if (item === null || item.trim() === "") {
        alert("Please enter a valid item.");
        return;
    }

    shoppingItems.push(item.trim());

    alert(item + " added successfully!");

    displayAll();
}

// Function to remove an item
function removeItem() {
    if (shoppingItems.length === 0) {
        alert("Shopping list is empty.");
        return;
    }

    let item = prompt("Enter the item to remove:");

    if (item === null || item.trim() === "") {
        return;
    }

    let index = shoppingItems.findIndex(
        product => product.toLowerCase() === item.trim().toLowerCase()
    );

    if (index !== -1) {
        shoppingItems.splice(index, 1);
        alert(item + " removed successfully!");
    } else {
        alert("Item not found!");
    }

    displayAll();
}

// Function to display all items
function displayAll(items = shoppingItems) {
    let list = document.getElementById("shoppingList");

    list.innerHTML = "";

    items.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    document.getElementById("message").textContent =
        "Total items: " + items.length;
}

// Function to filter items by starting letter
function filterItems() {
    let letter = prompt("Enter the starting letter:");

    if (letter === null || letter.trim() === "") {
        return;
    }

    letter = letter.trim().toLowerCase();

    let filteredItems = shoppingItems.filter(function(item) {
        return item.toLowerCase().startsWith(letter);
    });

    displayAll(filteredItems);

    if (filteredItems.length === 0) {
        alert("No matching items found.");
    }
}