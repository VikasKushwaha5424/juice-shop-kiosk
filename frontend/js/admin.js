const API_URL = 'http://localhost:5000/api';
const ordersContainer = document.getElementById('orders-container');
const inventoryContainer = document.getElementById('inventory-container');
const totalSalesElement = document.getElementById('total-sales');

// --- 1. Order Management & Sales Calculation ---
async function loadOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();
        
        ordersContainer.innerHTML = ''; 
        let dailySales = 0; // Variable to calculate total money

        if(orders.length === 0) {
            ordersContainer.innerHTML = '<p>No orders yet. Waiting for customers...</p>';
            totalSalesElement.innerText = '0';
            return;
        }

        orders.forEach(order => {
            const orderDiv = document.createElement('div');
            orderDiv.className = 'order-card';
            
            // If completed, add to total sales and change border to green
            if (order.status === 'Completed') {
                orderDiv.style.borderLeft = '6px solid #4CAF50'; 
                dailySales += order.totalAmount; // Add to Daily Sales
            }

            const itemsList = order.items.map(item => `${item.quantity}x ${item.name}`).join(', ');
            const orderTime = new Date(order.createdAt).toLocaleTimeString();

            orderDiv.innerHTML = `
                <h3>Token: ${order.tokenNumber} <span style="float:right">Total: ₹${order.totalAmount}</span></h3>
                <p class="item-list"><strong>Items:</strong> ${itemsList}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <hr style="margin: 10px 0; border: 0; border-top: 1px solid #eee;">
                <p style="color: #888; font-size: 14px;">Ordered at: ${orderTime}</p>
                
                ${order.status === 'Pending' ? 
                    `<button onclick="completeOrder('${order._id}')" style="background-color: #4CAF50; color: white; border: none; padding: 10px; margin-top: 15px; border-radius: 5px; cursor: pointer; width: 100%; font-size: 16px;">Mark as Completed</button>` 
                    : '<p style="color: green; font-weight: bold; margin-top: 15px; text-align: center;">✅ Order Finished</p>'
                }
            `;
            ordersContainer.appendChild(orderDiv);
        });

        // Update the big green sales counter
        totalSalesElement.innerText = dailySales;

    } catch (error) {
        console.error('Error fetching orders:', error);
    }
}

// Complete an order
window.completeOrder = async function(orderId) {
    await fetch(`${API_URL}/orders/${orderId}/complete`, { method: 'PUT' });
    loadOrders(); 
};

// Clear all completed orders
window.clearHistory = async function() {
    const confirmDelete = confirm("Are you sure you want to delete all COMPLETED orders? This cannot be undone.");
    if (confirmDelete) {
        await fetch(`${API_URL}/orders/clear-completed`, { method: 'DELETE' });
        loadOrders(); // Refresh the screen
    }
};

// --- 2. Inventory Management (Out of Stock) ---
async function loadInventory() {
    try {
        const response = await fetch(`${API_URL}/menu/all`);
        const menuItems = await response.json();
        
        inventoryContainer.innerHTML = ''; 

        menuItems.forEach(item => {
            const card = document.createElement('div');
            // Give it a red or green look based on availability
            card.className = `inv-card ${item.available ? 'in-stock' : 'out-stock'}`;
            
            card.innerHTML = `
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
                <button class="btn-toggle ${item.available ? 'btn-out-stock' : 'btn-in-stock'}" 
                        onclick="toggleJuice('${item._id}')">
                    ${item.available ? 'Mark Out of Stock' : 'Mark In Stock'}
                </button>
            `;
            inventoryContainer.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading inventory:', error);
    }
}

// Toggle a juice's availability
window.toggleJuice = async function(itemId) {
    await fetch(`${API_URL}/menu/${itemId}/toggle`, { method: 'PUT' });
    loadInventory(); // Refresh the inventory UI
};

// --- Initialization ---
loadOrders();
loadInventory();
setInterval(loadOrders, 5000); // Only auto-refresh orders, not inventory