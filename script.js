const cart = [];
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const toast = document.getElementById("toast");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    cart.push({ name, price });
    cartCount.textContent = cart.length;
    showToast(`${name} added to your bag!`);
  });
});

cartButton.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty. Explore our collection!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const items = cart.map((item) => `${item.name} - ₹${item.price}`).join("\n");
  alert(`Your Littel Tips bag:\n\n${items}\n\nTotal: ₹${total}\n\nThis is a demo cart. No payment is taken.`);
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
