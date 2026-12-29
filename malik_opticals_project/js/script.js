const SHOP_WHATSAPP = "919990218086";

    const products = [
      { id: 1, name: "Atelier Oval Sunglasses", category: "Sunglasses", tag: "Bestseller", image: "https://media.jimmychoo.com/image/upload/w_800,c_scale,q_auto:best,f_auto,dpr_2.0,h_1000/ROWPROD_CONTENT/2026/homepage/wk29/d-2x2-sunglasses-plp-cs1.jpg" },
      { id: 2, name: "Keiko Thin Metal Frames", category: "Eyeglasses", tag: "Popular", image: "https://www.warbyparker.com/learn/wp-content/uploads/2026/04/FINAL_06_Keiko_M_2403_COMP_150dpi_sRGB-1.jpg" },
      { id: 3, name: "Amber Square Shades", category: "Sunglasses", tag: "New arrival", image: "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/OCTOBER/21/3a22a02d53374696a8a96c1f8865eae4.jpg" },
      { id: 4, name: "Studio Acetate Edit", category: "Eyeglasses", tag: "Trending", image: "https://www.specsmakers.in/cdn/shop/files/Artboard_1_442bc65c-6e23-4663-af56-68c07e8124fd.webp?v=1788181919&width=1600" },
      { id: 5, name: "Tortoise Sun Edit", category: "Sunglasses", tag: "Premium", image: "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/JULY/27/qO1eeXmO_92594a2d532c49fe9e1858eee113dc36.jpg" },
      { id: 6, name: "Gold Square Wireframes", category: "Eyeglasses", tag: "Everyday", image: "https://i.etsystatic.com/65494066/r/il/112ff1/7911547818/il_570xN.7911547818_d3ba.jpg" },
      { id: 7, name: "Seoul Minimalist Round", category: "Eyeglasses", tag: "Classic", image: "https://i.etsystatic.com/65494066/r/il/c582dd/7989273503/il_570xN.7989273503_66bs.jpg" },
      { id: 8, name: "Boutique Shield Shades", category: "Sunglasses", tag: "Premium", image: "https://topvisioninstore.com/cdn/shop/files/Secure_optical_store_design.jpg?v=1778665366&width=1080" }
    ];

    let cart = [];
    let wishlist = [];
    let activeFilter = "All";

    try {
      const savedCart = JSON.parse(localStorage.getItem("malik_cart"));
      if (Array.isArray(savedCart)) cart = savedCart;
      const savedWish = JSON.parse(localStorage.getItem("malik_wishlist"));
      if (Array.isArray(savedWish)) wishlist = savedWish;
    } catch (e) {}

    const productGrid = document.getElementById("productGrid");
    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotalItems = document.getElementById("cartTotalItems");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const searchInput = document.getElementById("productSearch");
    const toast = document.getElementById("toast");
    const navLinks = document.getElementById("navLinks");
    const backTop = document.getElementById("backTop");

    document.getElementById("year").textContent = new Date().getFullYear();

    function saveState() {
      localStorage.setItem("malik_cart", JSON.stringify(cart));
      localStorage.setItem("malik_wishlist", JSON.stringify(wishlist));
    }

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(showToast.timer);
      showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    function renderProducts() {
      const query = searchInput.value.trim().toLowerCase();
      const filtered = products.filter(p => {
        const matchCat = activeFilter === "All" || p.category === activeFilter;
        const matchQuery = p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });

      if (!filtered.length) {
        productGrid.innerHTML = `<div class="empty-products">No eyewear found matching your search.</div>`;
        return;
      }

      productGrid.innerHTML = filtered.map(p => {
        const liked = wishlist.includes(p.id);
        return `
          <article class="product-card">
            <div class="product-image">
              <span class="product-tag">${p.tag}</span>
              <button class="wishlist ${liked ? "active" : ""}" onclick="toggleWishlist(${p.id})" aria-label="Toggle wishlist">${liked ? "♥" : "♡"}</button>
              <img loading="lazy" src="${p.image}" alt="${p.name}">
            </div>
            <div class="product-info">
              <h3>${p.name}</h3>
              <div class="rating">★★★★★</div>
              <div class="product-actions">
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                <button class="buy-btn" onclick="buyNow(${p.id})">Enquire</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    function toggleWishlist(id) {
      if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
      } else {
        wishlist.push(id);
        showToast("Added to wishlist");
      }
      saveState();
      renderProducts();
    }

    function addToCart(id) {
      const product = products.find(p => p.id === id);
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      saveState();
      updateCartUI();
      showToast(`${product.name} added to cart`);
    }

    function buyNow(id) {
      addToCart(id);
      openCart();
    }

    function changeQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      saveState();
      updateCartUI();
    }

    function removeItem(id) {
      cart = cart.filter(i => i.id !== id);
      saveState();
      updateCartUI();
    }

    function updateCartUI() {
      const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
      cartCount.textContent = totalItems;
      cartTotalItems.textContent = totalItems;

      if (!cart.length) {
        cartItems.innerHTML = `<div class="cart-empty">Your cart is empty.</div>`;
        return;
      }

      cartItems.innerHTML = cart.map(item => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <small>${item.category}</small>
            <div class="qty-controls">
              <button onclick="changeQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <button class="remove-item" onclick="removeItem(${item.id})">Remove</button>
          </div>
        </div>
      `).join("");
    }

    function openCart() {
      cartDrawer.classList.add("open");
      cartOverlay.classList.add("show");
    }

    function closeCart() {
      cartDrawer.classList.remove("open");
      cartOverlay.classList.remove("show");
    }

    document.getElementById("openCart").addEventListener("click", openCart);
    document.getElementById("closeCart").addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    document.getElementById("filterButtons").addEventListener("click", e => {
      if (!e.target.classList.contains("filter-btn")) return;
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      activeFilter = e.target.dataset.filter;
      renderProducts();
    });

    document.querySelectorAll("[data-category-link]").forEach(link => {
      link.addEventListener("click", () => {
        activeFilter = link.dataset.categoryLink;
        document.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.toggle("active", b.dataset.filter === activeFilter);
        });
        renderProducts();
      });
    });

    searchInput.addEventListener("input", renderProducts);

    document.getElementById("whatsappOrder").addEventListener("click", () => {
      if (!cart.length) {
        showToast("Add items to your cart first");
        return;
      }
      const lines = cart.map(i => `• ${i.name} (x${i.qty})`).join("\n");
      const message = encodeURIComponent(`Hello Malik Opticals, I would like to enquire about:\n\n${lines}`);
      window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${message}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("contactForm").addEventListener("submit", e => {
      e.preventDefault();

      const name = document.getElementById("customerName").value.trim();
      const rawPhone = document.getElementById("customerPhone").value.trim();
      const phoneDigits = rawPhone.replace(/\D/g, "").slice(-10);
      const email = document.getElementById("customerEmail").value.trim();
      const msg = document.getElementById("customerMessage").value.trim();

      if (phoneDigits.length !== 10) {
        showToast("Please enter a valid 10-digit phone number");
        return;
      }

      const text = [
        "New Enquiry - Malik Opticals",
        `Name: ${name}`,
        `Phone: +91 ${phoneDigits}`,
        email ? `Email: ${email}` : null,
        `Query: ${msg}`
      ].filter(Boolean).join("\n");

      const waUrl = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      e.target.reset();
      showToast("WhatsApp chat ready — tap Send to deliver!");
    });

    document.getElementById("menuBtn").addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 400);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    renderProducts();
    updateCartUI();
