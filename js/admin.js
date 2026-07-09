// Admin Login Logic
const adminLoginForm = document.getElementById('adminLoginForm');
const adminPanelSection = document.getElementById('adminPanelSection');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const loginError = document.getElementById('loginError');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');
const adminProductsTbody = document.getElementById('adminProductsTbody');
const adminAddProductBtn = document.getElementById('adminAddProductBtn');

// DEMO CREDENTIALS
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

adminLoginForm && adminLoginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('admin-username').value;
  const password = document.getElementById('admin-password').value;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    loginError.style.display = 'none';
    adminLoginForm.style.display = 'none';
    adminPanelSection.style.display = 'block';
    renderAdminProductsTable();
  } else {
    loginError.style.display = 'block';
  }
});

adminLogoutBtn && adminLogoutBtn.addEventListener('click', function() {
  adminPanelSection.style.display = 'none';
  adminLoginForm.style.display = 'block';
});

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function renderAdminProductsTable() {
  if (!Array.isArray(products) || !adminProductsTbody) return;
  adminProductsTbody.innerHTML = products.map(product => `
    <tr data-id="${product.id}">
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${formatPrice(product.price)}</td>
      <td><button class="admin-edit-btn"><i class="fas fa-edit"></i></button></td>
      <td><button class="admin-delete-btn"><i class="fas fa-trash"></i></button></td>
    </tr>
  `).join('');
  // Assign click handlers for edit/delete
  adminProductsTbody.querySelectorAll('.admin-edit-btn').forEach((btn, idx) => {
    btn.addEventListener('click', () => adminEditProduct(products[idx].id));
  });
  adminProductsTbody.querySelectorAll('.admin-delete-btn').forEach((btn, idx) => {
    btn.addEventListener('click', () => adminDeleteProduct(products[idx].id));
  });
}

adminAddProductBtn && adminAddProductBtn.addEventListener('click', function() {
  alert('Add Product stub: function to add a product will go here.');
});

function adminEditProduct(productId) {
  alert(`Edit product: ${productId}`);
}
function adminDeleteProduct(productId) {
  if (confirm('Are you sure you want to delete this product?')) {
    alert(`Delete product: ${productId}`);
  }
}
