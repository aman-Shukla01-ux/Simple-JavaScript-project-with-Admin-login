// DOM Elements
const searchInput = document.querySelector('.search-input');
const productGrid = document.querySelector('.product-grid');
const cartModal = document.querySelector('.cart-modal');
const cartButton = document.querySelector('.cart-button');
const closeCartButton = document.querySelector('.close-cart');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.querySelector('.cart-total-amount');
const checkoutButton = document.querySelector('.checkout-button');
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const navButtons = document.querySelector('.nav-buttons');

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Utilities
const formatPrice = (price) => `$${price.toFixed(2)}`;

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

const showNotification = (message, type = 'success') => {
    // Create notification container if it doesn't exist
    let notificationContainer = document.querySelector('.notification-container');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.className = 'notification-container';
        document.body.appendChild(notificationContainer);
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Add icon based on type
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    notification.appendChild(icon);
    
    // Add message
    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;
    notification.appendChild(messageSpan);
    
    // Add to container
    notificationContainer.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Cart Functions
const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
};

const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`Increased ${product.name} quantity in cart`);
    } else {
        cart.push({ ...product, quantity: 1 });
        showNotification(`Added ${product.name} to cart`);
    }
    
    saveCart();
};

const removeFromCart = (productId) => {
    const index = cart.findIndex(item => item.id === productId);
    if (index !== -1) {
        const product = cart[index];
        cart.splice(index, 1);
        showNotification(`Removed ${product.name} from cart`, 'error');
        saveCart();
    }
};

const updateQuantity = (productId, change) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
        }
    }
};

const updateCartUI = () => {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'block' : 'none';

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #e5e7eb; margin-bottom: 1rem;"></i>
                <p>Your cart is empty</p>
                <p>Add some products to your cart</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-button minus" data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-button plus" data-id="${item.id}" data-action="increase">+</button>
                    </div>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        // Add event listeners to quantity buttons and remove buttons
        document.querySelectorAll('.quantity-button').forEach(button => {
            button.addEventListener('click', () => {
                const productId = parseInt(button.getAttribute('data-id'));
                const action = button.getAttribute('data-action');
                updateQuantity(productId, action === 'increase' ? 1 : -1);
            });
        });

        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', () => {
                const productId = parseInt(button.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
    
    // Update checkout button state
    checkoutButton.disabled = cart.length === 0;
    if (cart.length === 0) {
        checkoutButton.classList.add('disabled');
    } else {
        checkoutButton.classList.remove('disabled');
    }
};

const createProductDetailModal = () => {
  let modal = document.querySelector('.product-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'product-detail-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="close-detail-modal" title="Close"><i class="fas fa-times"></i></button>
        <div class="modal-body"></div>
      </div>`;
    document.body.appendChild(modal);
  }
  return modal;
};

function showProductDetail(product) {
  const modal = createProductDetailModal();
  const modalBody = modal.querySelector('.modal-body');
  modalBody.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="detail-product-image" />
    <div class="detail-info">
      <h2 class="detail-product-name">${product.name}</h2>
      <div class="detail-product-category"><b>Category:</b> ${product.category}</div>
      <div class="detail-product-price"><b>Price:</b> ${formatPrice(product.price)}</div>
      <div class="detail-product-desc"><b>Description:</b><br>${product.description}</div>
    </div>
  `;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  modal.querySelector('.close-detail-modal').onclick = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  };
  modal.onclick = e => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  };
}

// Product Display Functions
const displayProducts = (productsToShow = products) => {
    if (productsToShow.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products-message">
                <i class="fas fa-search" style="font-size: 3rem; color: #e5e7eb; margin-bottom: 1rem;"></i>
                <p>No products found</p>
                <p>Try a different search term or category</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-badge">${product.category}</div>
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <p class="product-description">${product.description}</p>
                <div style="display:flex; gap:.45rem; margin-top:.8rem;">
                  <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                  </button>
                  <button class="view-detail-btn" data-id="${product.id}">
                    <i class="fas fa-eye"></i> View Detail
                  </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to all add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            if (product) {
                addToCart(product);
            }
        });
    });
    // Event listeners to View Detail  
    document.querySelectorAll('.view-detail-btn').forEach(button => {
      button.addEventListener('click', () => {
        const productId = parseInt(button.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        if (product) showProductDetail(product);
      });
    });
};

// Filter products by category
const filterByCategory = (category) => {
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
        displayProducts(filteredProducts);
    }
};

// Search Function
const handleSearch = debounce((event) => {
    const searchTerm = event.target.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
}, 300);

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartUI();
    
    // Make cart functions available globally
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;
    
    // Add event listeners to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            filterByCategory(category);
            
            // Show active category
            document.querySelectorAll('.category-card').forEach(c => {
                c.classList.remove('active');
            });
            card.classList.add('active');
            
            // Scroll to products section
            document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
            
            // Update section title
            document.querySelector('.products .section-title').textContent = 
                category === 'all' ? 'All Products' : `${category} Products`;
        });
    });
    
    // View All Products button
    const viewAllBtn = document.getElementById('viewAllBtn');
    viewAllBtn.addEventListener('click', () => {
        displayProducts(products);
        
        // Remove active class from all category cards
        document.querySelectorAll('.category-card').forEach(c => {
            c.classList.remove('active');
        });
        
        // Reset section title
        document.querySelector('.products .section-title').textContent = 'All Products';
    });
});

searchInput.addEventListener('input', handleSearch);

cartButton.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCartButton.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

document.addEventListener('click', (event) => {
    if (!cartModal.contains(event.target) && !cartButton.contains(event.target)) {
        cartModal.classList.remove('active');
    }
});

mobileMenuButton.addEventListener('click', () => {
    navButtons.classList.toggle('active');
});

checkoutButton.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    // Redirect to checkout page
    window.location.href = 'checkout.html';
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    .notification-container {
        position: fixed;
        top: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        z-index: 1000;
    }

    .notification {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 1rem;
        border-radius: 8px;
        background: white;
        box-shadow: var(--shadow);
        transform: translateX(120%);
        transition: transform 0.3s ease, opacity 0.3s ease;
        max-width: 300px;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.success {
        border-left: 4px solid var(--primary-color);
    }

    .notification.success i {
        color: var(--primary-color);
    }

    .notification.error {
        border-left: 4px solid #ef4444;
    }

    .notification.error i {
        color: #ef4444;
    }

    .notification i {
        font-size: 1.25rem;
    }

    .remove-item {
        background: none;
        border: none;
        color: #ef4444;
        cursor: pointer;
        padding: 0.5rem;
        transition: var(--transition);
    }

    .remove-item:hover {
        transform: scale(1.1);
    }

    .empty-cart-message {
        text-align: center;
        padding: 2rem;
        color: #6b7280;
    }
`;

document.head.appendChild(style);