// The URL where your backend server is running
const API_URL = 'http://localhost:5000/api';

// Variables to keep track of the customer's order
let cart = [];
let totalAmount = 0;

// Grab all the important elements from the HTML
const menuContainer = document.getElementById('menu-container');
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const orderModal = document.getElementById('order-modal');
const tokenDisplay = document.getElementById('token-display');
const newOrderBtn = document.getElementById('new-order-btn');

// 1. Fetch the menu from the backend database
async function loadMenu() {
    try {
        const response = await fetch(`${API_URL}/menu`);
        const menuItems = await response.json();
        
        menuContainer.innerHTML = ''; // Clear the "Loading..." text
        
        // Loop through the 30 juices and create a button for each
        menuItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'juice-card';
            card.innerHTML = `
                <h3>${item.name}</h3>
                <p>Rs. ${item.price}</p>
            `;
            // When a juice is clicked, add it to the cart
            card.onclick = () => addToCart(item);
            menuContainer.appendChild(card);
        });
    } catch (error) {
        menuContainer.innerHTML = '<p>Error loading menu. Is your backend server running?</p>';
        console.error('Error fetching menu:', error);
    }
}

// 2. Add an item to the shopping cart
function addToCart(item) {
    // Check if the item is already in the cart
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    
    if (existingItem) {
        existingItem.quantity += 1; // Increase quantity
    } else {
        // Add new item to cart array
        cart.push({ name: item.name, price: item.price, quantity: 1 });
    }
    
    updateCartUI();
}

// 3. Update the Cart Display
function updateCartUI() {
    cartItemsContainer.innerHTML = ''; // Clear current cart display
    totalAmount = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        checkoutBtn.disabled = true;
        totalPriceElement.innerText = '0';
        return;
    }
    
    // Loop through the cart and display items
    cart.forEach((item, index) => {
        totalAmount += item.price * item.quantity;
        
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <span>${item.name}</span>
            <div class="cart-controls">
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <span>Rs. ${item.price * item.quantity}</span>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });
    
    // Update the total price and enable the checkout button
    totalPriceElement.innerText = totalAmount;
    checkoutBtn.disabled = false;
}

// 4. Increase or decrease quantity in the cart
window.changeQuantity = function(index, change) {
    cart[index].quantity += change;
    
    // If quantity hits 0, remove the item entirely
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1); 
    }
    
    updateCartUI();
};

// 5. Send the order to the backend
checkoutBtn.onclick = async () => {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: cart,
                totalAmount: totalAmount
            })
        });
        
        const data = await response.json();
        
        // Show the success modal with the generated token
        tokenDisplay.innerText = data.token;
        orderModal.classList.remove('hidden');
        
    } catch (error) {
        alert('Error placing order. Please check the console.');
        console.error(error);
    }
};

// 6. Reset for the next customer
newOrderBtn.onclick = () => {
    cart = [];
    updateCartUI();
    orderModal.classList.add('hidden'); // Hide the modal
};

// Start the process when the page loads
loadMenu();