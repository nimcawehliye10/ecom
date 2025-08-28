// Cart functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.displayCart();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.displayCart();
        this.showNotification('Product added to cart!');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.displayCart();
        this.showNotification('Product removed from cart!');
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartCount();
                this.displayCart();
            }
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }

    displayCart() {
        const cartItems = document.getElementById('cart-items');
        if (!cartItems) return;

        if (this.items.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                    <a href="products.html" class="btn">Continue Shopping</a>
                </div>
            `;
            this.updateSummary();
            return;
        }

        cartItems.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
                <button class="remove-btn" onclick="cart.removeItem('${item.id}')">×</button>
            </div>
        `).join('');

        this.updateSummary();
    }

    updateSummary() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 0 ? (subtotal > 50 ? 0 : 5.99) : 0;
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + shipping + tax;

        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
        document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
        document.getElementById('total').textContent = `$${total.toFixed(2)}`;

        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.disabled = this.items.length === 0;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartCount();
        this.displayCart();
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Product data
const products = {
    // Kids Products
    'toy-car-set': {
        id: 'toy-car-set',
        name: 'Toy Car Set',
        price: 24.99,
        image: 'images/product-kids-toy.svg',
        category: 'kids'
    },
    'kids-headphones': {
        id: 'kids-headphones',
        name: 'Kids Headphones',
        price: 19.99,
        image: 'images/product1.svg',
        category: 'kids'
    },
    
    // Men Products
    'casual-shirt': {
        id: 'casual-shirt',
        name: 'Casual Shirt',
        price: 34.99,
        image: 'images/product-men-shirt.svg',
        category: 'men'
    },
    'mens-watch': {
        id: 'mens-watch',
        name: 'Men\'s Watch',
        price: 89.99,
        image: 'images/product2.svg',
        category: 'men'
    },
    
    // Women Products
    'elegant-dress': {
        id: 'elegant-dress',
        name: 'Elegant Dress',
        price: 79.99,
        image: 'images/product-women-dress.svg',
        category: 'women'
    },
    'womens-bag': {
        id: 'womens-bag',
        name: 'Women\'s Bag',
        price: 59.99,
        image: 'images/product3.svg',
        category: 'women'
    },
    
    // House Products
    'modern-lamp': {
        id: 'modern-lamp',
        name: 'Modern Lamp',
        price: 44.99,
        image: 'images/product-house-lamp.svg',
        category: 'house'
    },
    'kitchen-set': {
        id: 'kitchen-set',
        name: 'Kitchen Set',
        price: 129.99,
        image: 'images/product4.svg',
        category: 'house'
    },
    
    // Electronic Products
    'smartphone': {
        id: 'smartphone',
        name: 'Smartphone',
        price: 299.99,
        image: 'images/product-phone.svg',
        category: 'electronic'
    },
    'gaming-laptop': {
        id: 'gaming-laptop',
        name: 'Gaming Laptop',
        price: 899.99,
        image: 'images/product5.svg',
        category: 'electronic'
    },
    
    // Original Products
    'premium-headphones': {
        id: 'premium-headphones',
        name: 'Premium Headphones',
        price: 89.99,
        image: 'images/product1.svg',
        category: 'electronic'
    },
    'smart-watch': {
        id: 'smart-watch',
        name: 'Smart Watch',
        price: 149.99,
        image: 'images/product2.svg',
        category: 'electronic'
    },
    'wireless-speaker': {
        id: 'wireless-speaker',
        name: 'Wireless Speaker',
        price: 79.99,
        image: 'images/product3.svg',
        category: 'electronic'
    },
    'gaming-mouse': {
        id: 'gaming-mouse',
        name: 'Gaming Mouse',
        price: 59.99,
        image: 'images/product4.svg',
        category: 'electronic'
    },
    'bluetooth-earbuds': {
        id: 'bluetooth-earbuds',
        name: 'Bluetooth Earbuds',
        price: 45.99,
        image: 'images/product5.svg',
        category: 'electronic'
    },
    'portable-charger': {
        id: 'portable-charger',
        name: 'Portable Charger',
        price: 34.99,
        image: 'images/product6.svg',
        category: 'electronic'
    },
    'mechanical-keyboard': {
        id: 'mechanical-keyboard',
        name: 'Mechanical Keyboard',
        price: 129.99,
        image: 'images/product7.svg',
        category: 'electronic'
    },
    'webcam-hd': {
        id: 'webcam-hd',
        name: 'Webcam HD',
        price: 69.99,
        image: 'images/product8.svg',
        category: 'electronic'
    },
    'usb-c-hub': {
        id: 'usb-c-hub',
        name: 'USB-C Hub',
        price: 39.99,
        image: 'images/product9.svg',
        category: 'electronic'
    },
    'wireless-charger': {
        id: 'wireless-charger',
        name: 'Wireless Charger',
        price: 24.99,
        image: 'images/product10.svg',
        category: 'electronic'
    },
    'laptop-stand': {
        id: 'laptop-stand',
        name: 'Laptop Stand',
        price: 29.99,
        image: 'images/product11.svg',
        category: 'electronic'
    },
    'gaming-headset': {
        id: 'gaming-headset',
        name: 'Gaming Headset',
        price: 99.99,
        image: 'images/product12.svg',
        category: 'electronic'
    }
};

// Add to cart function
function addToCart(productId) {
    const product = products[productId];
    if (product) {
        cart.addItem(product);
    }
}

// Checkout function
function checkout() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Thank you for your order! This is a demo site.');
    cart.clearCart();
}

// Initialize checkout button
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
}); 