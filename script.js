// Enter your Supabase project URL and publishable key below.
// Never put a Supabase secret/service-role key in browser code.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
let products = [];

async function loadProducts() {
  const container = document.getElementById("product-list");
  if (SUPABASE_URL.startsWith("YOUR_") || SUPABASE_KEY.startsWith("YOUR_")) {
    container.textContent = "Add your Supabase project URL and publishable key in script.js to load products.";
    return;
  }

  const {data, error} = await db.from("products").select("*").order("name");
  if (error) {
    console.error("Supabase error:", error);
    container.textContent = "Unable to load products. Check your Supabase settings and read policy.";
    return;
  }
  products = data || [];
  displayProducts(products);
  loadCategories(products);
}

function displayProducts(items) {
  const container = document.getElementById("product-list");
  container.replaceChildren();
  if (!items.length) {
    container.textContent = "No products found.";
    return;
  }

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    if (product.image_url) {
      const image = document.createElement("img");
      image.src = product.image_url;
      image.alt = product.name || "Pharmacy product";
      image.onerror = () => image.remove();
      card.appendChild(image);
    }

    const name = document.createElement("h3");
    name.textContent = product.name || "Unnamed product";
    const category = document.createElement("p");
    category.textContent = "Category: " + (product.category || "Other");
    const description = document.createElement("p");
    description.textContent = product.description || "No description available.";

    const amount = product.selling_price ?? product.price;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = amount != null
      ? "UGX " + Number(amount).toLocaleString("en-UG")
      : "Price unavailable";

    const stock = document.createElement("p");
    stock.className = product.in_stock === true ? "stock" : "out-stock";
    stock.textContent = product.in_stock === true ? "In Stock" : "Out of Stock";

    const prescription = document.createElement("p");
    prescription.className = "prescription";
    prescription.textContent = product.prescription
      ? "Prescription Required" : "No Prescription Required";

    card.append(name, category, description, price, stock, prescription);
    container.appendChild(card);
  });
}

function loadCategories(items) {
  const select = document.getElementById("category");
  const categories = [...new Set(items.map(p => p.category).filter(Boolean))];
  categories.sort().forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
}

function filterProducts() {
  const search = document.getElementById("search").value.toLowerCase().trim();
  const category = document.getElementById("category").value;
  displayProducts(products.filter(product =>
    (product.name || "").toLowerCase().includes(search) &&
    (!category || product.category === category)
  ));
}

document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("category").addEventListener("change", filterProducts);
loadProducts();
