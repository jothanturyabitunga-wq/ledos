MY PHARMACY PRODUCTS WEBSITE

CONTENTS
- index.html: website structure
- style.css: website design and responsive layout
- script.js: Supabase connection, product display, search and category filter

SETUP
1. Extract this ZIP file.
2. Open script.js in a code editor.
3. In Supabase Project Settings, copy your project URL and publishable API key.
4. Replace YOUR_SUPABASE_PROJECT_URL and YOUR_SUPABASE_PUBLISHABLE_KEY in script.js.
   Use only the publishable key. Never put a secret/service-role key in browser code.
5. Confirm your Supabase table is named products.
6. This website uses these columns:
   name, category, price, description, image_url, in_stock,
   selling_price, prescription
7. Enable Row Level Security (RLS) and create a SELECT policy allowing visitors
   to read the products intended for public display.
8. Open index.html using a local development server, such as VS Code Live Server.

NOTES
- The code uses name as the product-name column and does not assume an id column.
- It displays selling_price when available, otherwise price.
- Product images come from image_url.
- This is a product catalogue, not an online prescription or dispensing system.
  Have a qualified pharmacist verify product and prescription information.
