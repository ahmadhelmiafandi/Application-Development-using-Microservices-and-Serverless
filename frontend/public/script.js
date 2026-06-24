const API_PRODUCTS = "http://localhost:5001/products";
const API_PRICES = "http://localhost:5002/prices";

const productSelect = document.getElementById("product-select");
const resultsSection = document.getElementById("results-section");
const productDetails = document.getElementById("product-details");
const dealerPrices = document.getElementById("dealer-prices");
const tableBody = document.getElementById("table-body");

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    const message = `Request failed (${response.status}): ${response.statusText}`;
    throw new Error(message);
  }
  return response.json();
}

// Initialize: Fetch products
async function init() {
  try {
    const products = await getJson(API_PRODUCTS);

    products.forEach((product) => {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = product.name;
      productSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    alert(
      "Could not connect to Product Details service. Make sure it is running on port 5001 and that you opened the app from http://localhost:5000.",
    );
  }
}

// Handle product selection
productSelect.addEventListener("change", async (e) => {
  const productId = e.target.value;
  if (!productId) return;

  resultsSection.classList.add("hidden");

  try {
    // Fetch product details
    const product = await getJson(`${API_PRODUCTS}/${productId}`);

    // Fetch prices for this product
    const prices = await getJson(`${API_PRICES}/product/${productId}`);

    updateUI(product, prices);
    resultsSection.classList.remove("hidden");
  } catch (error) {
    console.error("Error fetching data:", error);
    alert(
      "Could not fetch data from Product Details or Dealer Prices service. Please verify both backends are running.",
    );
  }
});

function updateUI(product, prices) {
  // Update product info
  productDetails.innerHTML = `
        <h2>${product.name}</h2>
        <p>${product.description}</p>
    `;

  // Update dealer cards
  dealerPrices.innerHTML = "";
  prices.forEach((p) => {
    const card = document.createElement("div");
    card.className = "dealer-card";
    card.innerHTML = `
            <h4>Official Dealer</h4>
            <div class="dealer-name">${p.dealer}</div>
            <div class="price">$${p.price.toLocaleString()}</div>
        `;
    dealerPrices.appendChild(card);
  });

  // Update comparison table
  tableBody.innerHTML = "";
  prices.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${p.dealer}</td>
            <td><strong>$${p.price.toLocaleString()}</strong></td>
            <td><button class="btn-select">Contact Dealer</button></td>
        `;
    tableBody.appendChild(row);
  });
}

init();
