
const cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}


function addToCart(product) {
  const existing = cart.find((item) => item.name === product.name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

function renderCartItems() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalPriceElem = document.getElementById("total-price");
  if (!cartItemsContainer || !totalPriceElem) return;

  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div>
        <strong>${item.name}</strong> x${item.quantity}
      </div>
      <div>
        Rs${item.price * item.quantity}
        <button class="remove-btn" onclick="removeItem(${index})">X</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
    total += item.price * item.quantity;
  });

  totalPriceElem.textContent = total;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      const name = card.getAttribute("data-name");
      const price = parseFloat(card.getAttribute("data-price"));
      addToCart({ name, price });
    });
  });

  updateCartCount();
  renderCartItems(); 
});
