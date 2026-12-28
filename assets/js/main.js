/* ==========================================================================
   CCC — Chai Cinema Cafe
   Vanilla JavaScript
   ========================================================================== */

(function () {
  'use strict';

  // ---------- Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const esc = (text) => {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
  };

  // ---------- Cart state ----------
  let cart = {}; // id -> { item, qty }

  const cartCountEl = $('#nav-cart-count');
  const navCartCountMobile = $('#nav-cart-count-mobile');
  const menuCartCountEl = $('#menu-cart-count');
  const menuCartTotalEl = $('#menu-cart-total');
  const cartFooter = $('#menu-cart-footer');
  const checkoutBtn = $('#cart-checkout');
  const toast = $('#toast');

  function saveCart() {
    try {
      localStorage.setItem('ccc_cart', JSON.stringify(cart));
    } catch (e) {
      // storage may be blocked; ignore
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem('ccc_cart');
      if (raw) cart = JSON.parse(raw);
    } catch (e) {
      cart = {};
    }
    updateCartUI();
  }

  function updateCartUI() {
    const totalQty = Object.values(cart).reduce((sum, c) => sum + c.qty, 0);
    const totalAmt = Object.values(cart).reduce(
      (sum, c) => sum + c.item.price * c.qty,
      0
    );

    cartCountEl.textContent = totalQty;
    if (navCartCountMobile) navCartCountMobile.textContent = totalQty;
    if (menuCartCountEl) menuCartCountEl.textContent = `${totalQty} item${totalQty !== 1 ? 's' : ''}`;
    if (menuCartTotalEl) menuCartTotalEl.textContent = `₹${totalAmt}`;

    const hasItems = totalQty > 0;
    if (cartFooter) cartFooter.hidden = !hasItems;
    if (cartCountEl) cartCountEl.classList.toggle('show', hasItems);
  }

  function addToCart(itemId, item) {
    if (cart[itemId]) {
      cart[itemId].qty += 1;
    } else {
      cart[itemId] = { item, qty: 1 };
    }
    saveCart();
    updateCartUI();
    showToast(`Added ${esc(item.name)}`);
  }

  function removeFromCart(itemId) {
    delete cart[itemId];
    saveCart();
    updateCartUI();
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // ---------- Full menu data (from CCC listing) ----------
  const MENU_ITEMS = [
    // Chai & Tea
    { id: 'chai-1', name: 'Adarak Chai - 2 Cup [Bestseller]', price: 79, category: 'chai-tea', desc: 'Indulge in the warmth and aromatic flavors of this sensational, best-selling Garam Chai infused with the rich essence of ginger.', tags: ['Bestseller', 'Customisable'] },
    { id: 'chai-2', name: 'Elaichi Chai - 2 Cup [Bestseller]', price: 79, category: 'chai-tea', desc: 'Indulge in the aromatic and flavorful warmth of our cherished Bestseller - Elaichi Chai.', tags: ['Bestseller', 'Customisable'] },
    { id: 'chai-3', name: 'Kadak Masala Tea [Strong] - 2 Cup', price: 89, category: 'chai-tea', desc: 'Intensely aromatic and invigorating, this flavorful Garam Chai bursts with authentic, rich spice that warms your soul.' },
    { id: 'chai-4', name: 'Chocolate Tea - 2 Cup', price: 89, category: 'chai-tea', desc: 'Indulge in a luscious, velvety blend of rich chocolate and fragrant tea in our exclusive CCC Special Chocolate Tea.' },
    { id: 'chai-5', name: 'Gud Jaggary Tea [Bestseller] - 2 Cup', price: 89, category: 'chai-tea', desc: 'Indulge in the comforting warmth and refined sweetness of our Bestseller, a luscious and aromatic Garam Chai.' },
    { id: 'chai-6', name: 'Rose Tea - 2 Cup', price: 89, category: 'chai-tea', desc: 'Enjoy the aromatic essence of this soothing and flavorful Garam Chai.' },
    { id: 'chai-7', name: 'Banarasi Kesar Chai [2 Cups]', price: 89, category: 'chai-tea', desc: 'A rich, saffron-infused chai inspired by Banaras.' },
    { id: 'chai-8', name: 'Herbal Tea - Ginger Tulsi', price: 79, category: 'chai-tea', desc: 'A Refreshing Herbal Tea With Ginger And Tulsi.' },
    { id: 'chai-9', name: 'Green Tea [Large]', price: 79, category: 'chai-tea', desc: 'Awaken your senses with this aromatic and refreshing blend of Green Tea.', tags: ['Customisable'] },
    { id: 'chai-10', name: 'CCC Chocolate Chai [2 Cups]', price: 89, category: 'chai-tea', desc: 'CCC’s special chocolate chai.' },
    { id: 'chai-11', name: 'Paan Tea [2 Cups]', price: 79, category: 'chai-tea', desc: 'A unique paan-flavoured tea.' },

    // Coffee
    { id: 'coffee-1', name: 'Cold Coffee with Crush', price: 179, category: 'coffee', desc: 'A refreshing blend of icy cold coffee, subtly sweet flavors dance with a delightful crushed ice texture.', tags: ['Customisable'] },
    { id: 'coffee-2', name: 'Hazelnut Cold Coffee [Bestseller]', price: 149, category: 'coffee', desc: 'A lusciously rich CCC Hazelnut cold coffee.', tags: ['Bestseller', 'Customisable'] },
    { id: 'coffee-3', name: 'Cold Chocolate', price: 179, category: 'coffee', desc: 'A refreshing and reviving cold chocolate.', tags: ['Customisable'] },
    { id: 'coffee-4', name: 'Boba Cold Coffee', price: 149, category: 'coffee', desc: 'Velvety smoothness and refreshing coolness in our CCC Boba Cold Coffee.', tags: ['Customisable'] },
    { id: 'coffee-5', name: 'Nutella Cold Coffee', price: 179, category: 'coffee', desc: 'Rich and creamy blend of smooth coffee and irresistible Nutella.', tags: ['Customisable'] },

    // Cold Beverages (Mojitos & Iced Teas)
    { id: 'cold-1', name: 'Lime Iced Tea', price: 169, category: 'cold-beverages', desc: 'A refreshing and zesty citrus delight.' },
    { id: 'cold-2', name: 'Virgin Mint Mojito', price: 149, category: 'cold-beverages', desc: 'A refreshing and invigorating blend of mint and citrus.' },
    { id: 'cold-3', name: 'Blue Lagoon Mojito', price: 149, category: 'cold-beverages', desc: 'A refreshing and vibrant blend of flavors.' },
    { id: 'cold-4', name: 'Watermelon Mojito', price: 169, category: 'cold-beverages', desc: '[Non alcoholic]' },
    { id: 'cold-5', name: 'Green Apple Mojito', price: 169, category: 'cold-beverages', desc: '[Non alcoholic]' },
    { id: 'cold-6', name: 'Pina Colada Mojito', price: 169, category: 'cold-beverages', desc: '[Non alcoholic]' },
    { id: 'cold-7', name: 'Peach Iced Tea', price: 169, category: 'cold-beverages', desc: 'Cool and refreshing, combining ripe peaches and tantalizing spices.' },
    { id: 'cold-8', name: 'Fiery Guava Mojito', price: 169, category: 'cold-beverages', desc: '[Non alcoholic]' },

    // Thick Shakes
    { id: 'shake-1', name: 'Oreo Love Shake', price: 179, category: 'thick-shakes', desc: 'Rich Oreo cookies blended into a decadent, creamy shake.' },
    { id: 'shake-2', name: 'Mango Magic Shake', price: 179, category: 'thick-shakes', desc: 'Creamy mango delight for all mango lovers.' },
    { id: 'shake-3', name: 'Pineapple Shake', price: 179, category: 'thick-shakes', desc: 'A luscious tropical delight bursting with tangy sweetness.' },
    { id: 'shake-4', name: 'Choco Blast Shake', price: 179, category: 'thick-shakes', desc: 'Decadent velvety chocolate shake.' },
    { id: 'shake-5', name: 'KitKat Blast Shake', price: 179, category: 'thick-shakes', desc: 'Layered with the beloved taste of KitKat.' },
    { id: 'shake-6', name: 'Brownie Loaded Thick Shake', price: 199, category: 'thick-shakes', desc: 'Creamy and velvety brownie shake.' },
    { id: 'shake-7', name: 'Berry Blast Shake [Bestseller]', price: 179, category: 'thick-shakes', desc: 'A luscious blend of berries.', tags: ['Bestseller'] },
    { id: 'shake-8', name: 'Butterscotch Shake', price: 179, category: 'thick-shakes', desc: 'Creamy butterscotch thick shake.' },
    { id: 'shake-9', name: 'Strawberry Love Shake', price: 179, category: 'thick-shakes', desc: 'A delightful thick shake with irresistible sweetness.' },
    { id: 'shake-10', name: 'Nutella Love Thick Shake', price: 199, category: 'thick-shakes', desc: 'Rich chocolate and crunchy hazelnut thick shake.' },
    { id: 'shake-11', name: 'Cheesecake Thickshake', price: 199, category: 'thick-shakes', desc: 'Thick and creamy milkshake blended until velvety smooth.' },
    { id: 'shake-12', name: 'Berry Blast Thickshake', price: 179, category: 'thick-shakes', desc: 'A refreshing fruity blend of berries.' },
    { id: 'shake-13', name: 'Strawberry Love Thickshake', price: 179, category: 'thick-shakes', desc: 'A fruity thick shake.' },

    // Quick Bites / Fries / Nachos / Garlic Bread / Maggi / Chaat
    { id: 'qb-1', name: 'Peri Peri Fries', price: 149, category: 'quick-bites', desc: 'Crispy fries with a tantalizing blend of flavors.', tags: ['Recommended'] },
    { id: 'qb-2', name: 'Cheesey Nachos', price: 199, category: 'quick-bites', desc: 'Crispy fries, gooey cheese, and savory garlic bread.' },
    { id: 'qb-3', name: 'Cheesy Messy Fries', price: 199, category: 'quick-bites', desc: 'A fusion of fries, nachos, and garlic bread.' },
    { id: 'qb-4', name: 'Peri Peri Nachos', price: 199, category: 'quick-bites', desc: 'Loaded with a zesty kick.' },
    { id: 'qb-5', name: 'French Fries', price: 129, category: 'quick-bites', desc: 'Crispy golden fries with a flavorful twist.' },
    { id: 'qb-6', name: 'Cheese Garlic Bread', price: 179, category: 'quick-bites', desc: 'A cheesy and garlicky delight.' },
    { id: 'qb-7', name: 'Chilli Corn Cheese Garlic Bread', price: 199, category: 'quick-bites', desc: 'Cheesy Garlic Bread loaded with sweet corn.' },
    { id: 'maggi-1', name: 'Peri Peri Magical Maggi', price: 199, category: 'quick-bites', desc: 'Customizable maggi.', tags: ['Customisable'] },
    { id: 'maggi-2', name: 'Ctc Pahadi Wali Maggi', price: 229, category: 'quick-bites', desc: 'Customizable pahadi maggi.', tags: ['Customisable'] },
    { id: 'maggi-3', name: 'Desi Vegetable Maggie (Bestseller)', price: 149, category: 'quick-bites', desc: 'Desi vegetable maggi.', tags: ['Bestseller', 'Customisable'] },
    { id: 'maggi-4', name: 'Cheese Masala Maggi', price: 199, category: 'quick-bites', desc: 'Maggi with a cheesy masala kick.', tags: ['Customisable'] },
    { id: 'maggi-5', name: 'Cheese Corn Maggi', price: 169, category: 'quick-bites', desc: 'Maggi with cheese and corn.', tags: ['Customisable'] },
    { id: 'maggi-6', name: 'Paneer Masala Maggi', price: 169, category: 'quick-bites', desc: 'Paneer and noodles fusion.', tags: ['Customisable'] },
    { id: 'chaat-1', name: 'Cheese Samosa Chaat', price: 169, category: 'quick-bites', desc: 'Tangy crunchy chaat with chutneys and spices.' },
    { id: 'chaat-2', name: 'Corn Chaat', price: 149, category: 'quick-bites', desc: 'A tangy corn snack.' },
    { id: 'chaat-3', name: 'Mini Samosa - 3 Piece', price: 90, category: 'quick-bites', desc: 'Bite-sized parcels of flavor.' },
    { id: 'chaat-4', name: 'Cheese Messy Corn Chaat', price: 199, category: 'quick-bites', desc: 'Cheesy corn chaat.' },

    // Momos
    { id: 'momos-1', name: 'Veg Fried Momos [6 Pieces]', price: 149, category: 'momos', desc: 'Crispy fried vegetable momos with spicy chutney.' },
    { id: 'momos-2', name: 'Paneer Fried Momos [6 Pieces]', price: 149, category: 'momos', desc: 'Crispy fried paneer momos with spicy chutney.' },
    { id: 'momos-3', name: 'Peri Peri Momos Paneer', price: 199, category: 'momos', desc: 'Vegetarian momos stuffed with paneer.' },
    { id: 'momos-4', name: 'Peri Peri Momos Veg', price: 199, category: 'momos', desc: 'A flavorful twist on traditional dumplings.' },
    { id: 'momos-5', name: 'Paneer Fry Momos', price: 199, category: 'momos', desc: 'Crispy and flavorful vegetarian dumplings filled with paneer.' },
    { id: 'momos-6', name: 'Fry Momos Veg', price: 199, category: 'momos', desc: 'Veg momos perfectly fried to golden perfection.' },
    { id: 'momos-7', name: 'Cheese Burst Momos Veg', price: 229, category: 'momos', desc: 'Cheesy burst momos.' },
    { id: 'momos-8', name: 'Cheese Burst Momos Paneer', price: 229, category: 'momos', desc: 'Cheesy burst paneer momos.' },

    // Sandwich & Burger
    { id: 'sb-1', name: 'Chocolate Sandwich', price: 179, category: 'sandwich-burger', desc: 'A chocolate-filled sandwich.', tags: ['Customisable'] },
    { id: 'sb-2', name: 'Veg Tikki Cheese Grilled Sandwich (Bestseller)', price: 179, category: 'sandwich-burger', desc: 'Crispy patties and melted cheese, grilled to perfection.' },
    { id: 'sb-3', name: 'Veg Club Grilled Cheese Sandwich', price: 179, category: 'sandwich-burger', desc: 'A hearty grilled sandwich with buttery layers and cheesy veg filling.' },
    { id: 'sb-4', name: 'Paneer Cheese Grilled Sandwich', price: 179, category: 'sandwich-burger', desc: 'Layers of creamy cheese, toasted to golden perfection.' },
    { id: 'sb-5', name: 'Corn Cheese Grilled Sandwich', price: 179, category: 'sandwich-burger', desc: 'Sweet corn and cheese grilled sandwich.' },
    { id: 'sb-6', name: 'Veg Tikki Cold Cheese Sandwich', price: 179, category: 'sandwich-burger', desc: 'Cold cheese sandwich with veg tikki.' },
    { id: 'sb-7', name: 'Cold Sandwich', price: 99, category: 'sandwich-burger', desc: 'A refreshing veg sandwich.' },
    { id: 'sb-8', name: 'Veg Cheese Burger', price: 169, category: 'sandwich-burger', desc: 'Savory flavors with melted cheese.', tags: ['Customisable'] },
    { id: 'sb-9', name: 'Paneer Cheese Burger', price: 199, category: 'sandwich-burger', desc: 'Vegetarian burger with flavorful paneer cheese.', tags: ['Customisable'] },
    { id: 'sb-10', name: 'Mayonnaise Cheese Burger', price: 199, category: 'sandwich-burger', desc: 'A veg burger with a creamy twist.', tags: ['Customisable'] },
    { id: 'sb-11', name: 'Chocolate Cheese Sandwich', price: 179, category: 'sandwich-burger', desc: 'Rich chocolate and creamy cheese dessert.' },

    // Pizza & Pasta
    { id: 'pp-1', name: 'White Sauce Pasta Cheesy [Bestseller]', price: 229, category: 'pizza-pasta', desc: 'Creamy white sauce pasta with generous cheesy goodness.', tags: ['Bestseller', 'Customisable'] },
    { id: 'pp-2', name: 'So Cheese Cream Pasta', price: 229, category: 'pizza-pasta', desc: 'Creamy pink sauce pasta.', tags: ['Customisable'] },
    { id: 'pp-3', name: 'Red Sauce Pasta Chatpata', price: 229, category: 'pizza-pasta', desc: 'Tangy red sauce pasta.', tags: ['Customisable'] },
    { id: 'pp-4', name: 'Paneer Cheese Pizza [Bestseller]', price: 229, category: 'pizza-pasta', desc: 'Creamy paneer cheese pizza.', tags: ['Bestseller', 'Customisable'] },
    { id: 'pp-5', name: 'Corn Cheese Pizza', price: 229, category: 'pizza-pasta', desc: 'Cheesy pizza topped with sweet corn.', tags: ['Customisable'] },
    { id: 'pp-6', name: 'Margherita Cheese Pizza', price: 199, category: 'pizza-pasta', desc: 'Classic pizza with melted cheese and tomato sauce.', tags: ['Customisable'] },
    { id: 'pp-7', name: 'Kulhad Cheesy Pizza', price: 199, category: 'pizza-pasta', desc: 'Gooey cheesy pizza served kulhad-style.', tags: ['Customisable'] },

    // Desserts
    { id: 'dessert-1', name: 'Choco Lava Cake Jodi', price: 199, category: 'desserts', desc: 'Warm molten chocolate cake oozing lusciousness.' },
    { id: 'dessert-2', name: 'Choco Lava Cake', price: 99, category: 'desserts', desc: 'A decadent chocolate lava cake with a gooey center.', tags: ['Customisable'] },
    { id: 'dessert-3', name: 'Chocolate Cheese Sandwich', price: 179, category: 'desserts', desc: 'Rich chocolate and creamy cheese dessert.' },

    // Combos
    { id: 'combo-1', name: 'Bun Maska Butter + Adrak Elaichi Fusion Tea - 2 Cup [Bestseller]', price: 59, category: 'combos', desc: 'Veg bun in smooth butter with ginger-cardamom fusion tea.', tags: ['Bestseller', 'Customisable'] },
    { id: 'combo-2', name: 'Chai with Samosa', price: 149, category: 'combos', desc: 'Chai served with a samosa.' },
    { id: 'combo-3', name: 'BFF Combo', price: 329, category: 'combos', desc: 'The ultimate friend combo.' },
    { id: 'combo-4', name: 'Love Pasta Combo - White Sauce Pasta + French Fries + Blue Lagoon Mojito', price: 399, category: 'combos', desc: 'White sauce pasta, fries, and a Blue Lagoon Mojito.' },
    { id: 'combo-5', name: 'Bff Combo - 1 Pizza [7 Inch] + 2 Cold Coffee', price: 329, category: 'combos', desc: '1 pizza and 2 cold coffees.', tags: ['Customisable'] },
    { id: 'combo-6', name: '2 Chai With Mini Samosa (3 Piece) Combo', price: 169, category: 'combos', desc: '2 chai with mini samosas.', tags: ['Customisable'] },
    { id: 'combo-7', name: '2 Chai With Veg Cheese Grilled Sandwich Combo', price: 199, category: 'combos', desc: '2 chai with veg cheese grilled sandwich.' },
    { id: 'combo-8', name: 'Chai Bun Maska Combo - Large Chai + Butter Bun Maska', price: 129, category: 'combos', desc: 'Large chai with butter bun maska.', tags: ['Customisable'] },
    { id: 'combo-9', name: 'Viral Cream Cheese Bun Maska Combo', price: 329, category: 'combos', desc: 'Viral creamy cheesy bun maska with large chai.' },
    { id: 'combo-10', name: '2 Chai With Cheese Masala Maggi Combo', price: 199, category: 'combos', desc: '2 chai with cheese masala maggi.', tags: ['Customisable'] },

    // Bakery / Bun Maska & Bread
    { id: 'bakery-1', name: 'Bun Maska Butter', price: 59, category: 'bakery', desc: 'A veg bun enveloped in smooth butter.' },
    { id: 'bakery-2', name: 'Bread Jam', price: 69, category: 'bakery', desc: 'Bread and jam layered with luscious bun maska.' },
    { id: 'bakery-3', name: 'Bread Butter', price: 69, category: 'bakery', desc: 'Soft bread and creamy butter.' },
    { id: 'bakery-4', name: 'Cream Cheese Bun Maska', price: 99, category: 'bakery', desc: 'Creamy bun maska delight.' },
    { id: 'bakery-5', name: 'Nutella Butter Bread', price: 129, category: 'bakery', desc: 'Rich Nutella spread on warm bread.' },

    // Special Combos
    { id: 'special-1', name: 'Peri Peri Paneer Pizza + Chai + Choco Lava Cake Combo', price: 535, category: 'combos', desc: 'Peri Peri Paneer Pizza (x2) + Adrak Elaichi Fusion Tea (x2) + Choco Lava Cake (x1).', tags: ['Customisable'] },
    { id: 'special-2', name: 'Mini Samosa + Adrak Elaichi Fusion Tea - 2 Cup', price: 90, category: 'combos', desc: 'Mini samosas with fusion tea.' },
    { id: 'special-3', name: 'Cheese Chutney Sandwich + Nutella Cold Coffee', price: 149, category: 'combos', desc: 'Sandwich with Nutella cold coffee.' },
    { id: 'special-4', name: 'Cheese Momos Paneer + Adrak Elaichi Fusion Tea - 2 Cup', price: 248, category: 'combos', desc: 'Cheese paneer momos with fusion tea.' },
    { id: 'special-5', name: 'Cold Sandwich + Nutella Cold Coffee', price: 149, category: 'combos', desc: 'Cold sandwich with Nutella cold coffee.' },
    { id: 'special-6', name: 'Peri Peri Momos Paneer + Adrak Elaichi Fusion Tea - 2 Cup', price: 248, category: 'combos', desc: 'Peri peri paneer momos with fusion tea.' },
    { id: 'special-7', name: 'Steamed Momos Veg + Adrak Elaichi Fusion Tea - 2 Cup', price: 218, category: 'combos', desc: 'Steamed veg momos with fusion tea.' },

    // Bubble Tea
    { id: 'boba-1', name: 'Coffee Bomb Boba Tea', price: 199, category: 'cold-beverages', desc: 'A boba tea blend.', tags: ['Customisable'] },
    { id: 'boba-2', name: 'Green Apple Boba Tea [Bestseller]', price: 169, category: 'cold-beverages', desc: 'Green apple boba tea.', tags: ['Bestseller', 'Customisable'] },
    { id: 'boba-3', name: 'Chilled Watermelon Boba Tea', price: 229, category: 'cold-beverages', desc: 'Chilled watermelon boba tea.', tags: ['Customisable'] },
    { id: 'boba-4', name: 'Pina Colada Bubble Tea', price: 229, category: 'cold-beverages', desc: '[Non alcoholic].', tags: ['Customisable'] },
    { id: 'boba-5', name: 'Fiery Guava Boba Tea', price: 229, category: 'cold-beverages', desc: 'Sweet guava with a touch of heat.', tags: ['Customisable'] },
    { id: 'boba-6', name: 'Classic Lemonade Boba Tea', price: 229, category: 'cold-beverages', desc: 'Tangy citrus boba tea.', tags: ['Customisable'] },
    { id: 'boba-7', name: 'Blue Vibe Boba Tea', price: 229, category: 'cold-beverages', desc: 'Refreshing sweetness boba tea.', tags: ['Customisable'] },
    { id: 'boba-8', name: 'Smoky Chocolate Boba Tea', price: 229, category: 'cold-beverages', desc: 'Flavors and textures in this boba creation.', tags: ['Customisable'] },
    { id: 'boba-9', name: 'Peach Bubble Tea', price: 169, category: 'cold-beverages', desc: 'Fresh peaches in boba tea.', tags: ['Customisable'] },
    { id: 'boba-10', name: 'Oreo Love Boba Tea', price: 179, category: 'cold-beverages', desc: 'Oreo and boba tea.' },
    { id: 'boba-11', name: 'KitKat Boba Tea', price: 229, category: 'cold-beverages', desc: 'KitKat and rich boba pearls.' },
    { id: 'boba-12', name: 'Mango Magic Boba Tea', price: 179, category: 'cold-beverages', desc: 'Mango boba tea.' },
  ];

  const CATEGORY_LABELS = {
    all: 'All',
    'chai-tea': 'Chai & Tea',
    coffee: 'Coffee',
    'cold-beverages': 'Cold Beverages',
    'thick-shakes': 'Thick Shakes',
    'quick-bites': 'Quick Bites',
    momos: 'Momos',
    'sandwich-burger': 'Sandwich & Burger',
    'pizza-pasta': 'Pizza & Pasta',
    desserts: 'Desserts',
    combos: 'Combos',
    bakery: 'Bakery',
  };

  // ---------- Mobile navigation (slide indicator) ----------
  const slideIndicator = $('#slide-indicator');
  const primaryNav = $('#primary-nav');

  function toggleMenu() {
    const isOpen = primaryNav.classList.toggle('open');
    slideIndicator.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      // Scroll nav-list to top so items always start from the top
      const navList = document.querySelector('.nav-list');
      if (navList) navList.scrollTop = 0;
    }
  }
  slideIndicator.addEventListener('click', toggleMenu);
  slideIndicator.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
    }
  });

  // Close menu when clicking backdrop or menu items
  if (primaryNav) {
    primaryNav.addEventListener('click', (e) => {
      if (e.target === primaryNav) {
        primaryNav.classList.remove('open');
        slideIndicator.setAttribute('aria-expanded', 'false');
      }
    });
  }

  $$('.nav-list a, .nav-cart.mobile').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      slideIndicator.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Smooth scroll + scrollspy ----------
  let scrollSpyEnabled = true;

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (hash && hash.length > 1) {
        e.preventDefault();
        scrollSpyEnabled = false;
        setTimeout(() => { scrollSpyEnabled = true; }, 500);

        // Highlight the clicked nav link (amber) and remove from others
        $$('a[href^="#"]').forEach((a) => {
          a.removeAttribute('aria-current');
          a.classList.remove('active');
        });
        link.setAttribute('aria-current', 'page');
        link.classList.add('active');

        const el = $(hash);
        if (el) {
          el.classList.add('is-visible');
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        history.pushState(null, '', hash);
      }
    });
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      if (!scrollSpyEnabled) return;
      // Find the section with the highest intersection ratio (most visible)
      let bestEntry = null;
      let bestRatio = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
          bestRatio = entry.intersectionRatio;
          bestEntry = entry;
        }
      });
      if (bestEntry) {
        $$('a[href^="#"]').forEach((a) => {
          const isCurrent = a.getAttribute('href') === '#' + bestEntry.target.id;
          a.setAttribute('aria-current', isCurrent ? 'page' : null);
          a.classList.toggle('active', isCurrent);
        });
      }
    },
    { threshold: 0.25 }
  );
  $$('section[id]').forEach((s) => sectionObserver.observe(s));

  // ---------- Menu rendering & filtering ----------
  const filterBtns = $$('.filter-btn');
  const menuGrid = $('#menu-grid');
  const menuEmpty = $('#menu-empty');

  function renderMenu(category) {
    if (!menuGrid) return;
    menuGrid.innerHTML = '';
    const filtered =
      category === 'all'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((i) => i.category === category);

    if (filtered.length === 0) {
      if (menuEmpty) menuEmpty.hidden = false;
      return;
    }
    if (menuEmpty) menuEmpty.hidden = true;

    const frag = document.createDocumentFragment();
    filtered.forEach((item) => {
      const article = document.createElement('article');
      article.className = 'menu-item';
      article.setAttribute('data-id', item.id);

      const tagHtml = (item.tags || [])
        .map((t) => {
          let cls = 'tag';
          if (t === 'Bestseller') cls += ' tag--bestseller';
          if (t === 'Customisable') cls += ' tag--customizable';
          if (t === 'Recommended') cls += ' tag--recommended';
          return `<span class="${cls}">${esc(t)}</span>`;
        })
        .join('');

      const inCart = cart[item.id];
      const currentQty = inCart ? inCart.qty : 0;

      article.innerHTML = `
        <div class="menu-item-top">
          <div class="menu-item-name">${esc(item.name)}</div>
          <div class="menu-item-price">₹${item.price}</div>
        </div>
        ${item.desc ? `<div class="menu-item-desc">${esc(item.desc)}</div>` : ''}
        <div class="menu-item-tags">${tagHtml}</div>
        <div class="menu-item-controls">
          <div class="qty-group" id="qty-${item.id}" ${currentQty > 0 ? '' : 'hidden'}>
            <button class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${currentQty}</span>
            <button class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
          </div>
          <button class="add-btn" id="add-${item.id}" ${currentQty > 0 ? 'class="add-btn added"' : 'class="add-btn"'}>${currentQty > 0 ? 'Added' : 'Add'}</button>
        </div>
      `;

      const decBtn = article.querySelector('[data-action="dec"]');
      const incBtn = article.querySelector('[data-action="inc"]');
      const addBtn = article.querySelector('.add-btn');
      const qtyVal = article.querySelector('.qty-val');
      const qtyGroup = article.querySelector('.qty-group');

      decBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const current = cart[item.id] ? cart[item.id].qty : 1;
        const q = Math.max(0, current - 1);
        if (q <= 0) {
          removeFromCart(item.id);
          addBtn.classList.remove('added');
          addBtn.textContent = 'Add';
          qtyGroup.hidden = true;
        } else {
          setQty(item.id, q);
          qtyVal.textContent = q;
        }
      });

      incBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        addToCart(item.id, item);
        const q = cart[item.id] ? cart[item.id].qty : 0;
        qtyVal.textContent = q;
        addBtn.classList.add('added');
        addBtn.textContent = 'Added';
        qtyGroup.hidden = false;
      });

      addBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (currentQty === 0) {
          addToCart(item.id, item);
          qtyVal.textContent = cart[item.id] ? cart[item.id].qty : 1;
          addBtn.classList.add('added');
          addBtn.textContent = 'Added';
          qtyGroup.hidden = false;
        }
      });

      frag.appendChild(article);
    });
    menuGrid.appendChild(frag);
  }

  function setQty(itemId, qty) {
    if (!cart[itemId]) return;
    if (qty <= 0) {
      removeFromCart(itemId);
    } else {
      cart[itemId].qty = qty;
      saveCart();
      updateCartUI();
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderMenu(cat);
    });
  });

  // ---------- Checkout ----------
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const total = Object.values(cart).reduce((s, c) => s + c.item.price * c.qty, 0);
      if (total === 0) return;
      const items = Object.values(cart)
        .map((c) => `${c.qty}x ${esc(c.item.name)} (₹${c.item.price * c.qty})`)
        .join('%0A');
      const body = `Hi CCC, I'd like to order:%0A${items}%0A%0ATotal: ₹${total}`;
      window.location.href = `https://wa.me/917947149501?text=${body}`;
    });
  }

  // ---------- Gallery ----------
  // Slot 1: CCC3.jpg (local photo).
  // Slots 2 & 3: photos of CCC pulled from Google Maps and saved locally.
  const GALLERY_IMAGES = [
    { src: 'assets/images/ccc-exterior.jpg', alt: 'CCC — Chai Cinema Cafe exterior (photo via Google Maps)' },
    { src: 'assets/images/ccc-interiors.jpg', alt: 'CCC — Chai Cinema Cafe interiors (photo via Google Maps)' },
  ];

  const galleryGrid = $('#gallery-grid');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCaption = $('#lightbox-caption');
  const lightboxCounter = $('#lightbox-counter');
  const lightboxClose = $('#lightbox-close');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');

  // ---------- Cart dialog ----------
  const cartDialog = $('#cart-dialog');
  const cartDialogClose = $('#cart-dialog-close');
  const cartDialogItems = $('#cart-dialog-items');
  const cartDialogEmpty = $('#cart-dialog-empty');
  const cartDialogTotal = $('#cart-dialog-total');
  const cartDialogCheckout = $('#cart-dialog-checkout');
  const navCart = $('#nav-cart');
  const navCartMobile = $('#nav-cart-mobile');

  let galleryIndex = 0;
  let savedScrollY = 0;

  function openCartDialog() {
    renderCartDialogItems();
    if (cartDialog) {
      cartDialog.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('noscroll');
  }

  function closeCartDialog() {
    if (cartDialog) {
      cartDialog.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('noscroll');
  }

  function renderCartDialogItems() {
    if (!cartDialogItems) return;
    cartDialogItems.innerHTML = '';
    const items = Object.values(cart);
    if (items.length === 0) {
      if (cartDialogEmpty) cartDialogEmpty.hidden = false;
      if (cartDialogTotal) cartDialogTotal.textContent = '₹0';
      return;
    }
    if (cartDialogEmpty) cartDialogEmpty.hidden = true;
    let total = 0;
    items.forEach((c) => {
      total += c.item.price * c.qty;
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img class="cart-item-img" src="assets/images/CCC.webp" alt="${esc(c.item.name)}" width="64" height="64" loading="lazy">
        <div class="cart-item-info">
          <p class="cart-item-name">${esc(c.item.name)}</p>
          <p class="cart-item-price">₹${c.item.price} × ${c.qty}</p>
        </div>
        <div class="cart-item-controls">
          <span class="cart-item-qty" data-action="dec" data-id="${c.item.id}" role="button" tabindex="0" aria-label="Decrease ${esc(c.item.name)}">−</span>
          <span class="cart-item-qty" data-action="inc" data-id="${c.item.id}" role="button" tabindex="0" aria-label="Increase ${esc(c.item.name)}">+</span>
          <span class="cart-item-remove" data-id="${c.item.id}" data-action="remove" role="button" tabindex="0" aria-label="Remove ${esc(c.item.name)}">×</span>
        </div>
      `;
      cartDialogItems.appendChild(itemEl);
    });
    if (cartDialogTotal) cartDialogTotal.textContent = `₹${total}`;
  }

  function handleCartDialogAction(e) {
    const target = e.target;
    const id = target.getAttribute('data-id');
    const action = target.getAttribute('data-action');
    if (!id) return;
    if (action === 'dec') {
      const current = cart[id] ? cart[id].qty : 1;
      const q = Math.max(0, current - 1);
      if (q <= 0) {
        removeFromCart(id);
      } else {
        setQty(id, q);
      }
    } else if (action === 'inc') {
      addToCart(id, cart[id].item);
    } else if (action === 'remove') {
      removeFromCart(id);
    }
    renderCartDialogItems();
    updateCartUI();
  }

  if (navCart) navCart.addEventListener('click', openCartDialog);
  if (navCartMobile) navCartMobile.addEventListener('click', openCartDialog);
  if (cartDialogClose) cartDialogClose.addEventListener('click', closeCartDialog);
  if (cartDialog) cartDialog.addEventListener('click', (e) => { if (e.target === cartDialog) closeCartDialog(); });
  if (cartDialogItems) cartDialogItems.addEventListener('click', handleCartDialogAction);
  if (cartDialogItems) cartDialogItems.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCartDialogAction(e);
    }
  });
  if (cartDialogCheckout) {
    cartDialogCheckout.addEventListener('click', () => {
      const total = Object.values(cart).reduce((s, c) => s + c.item.price * c.qty, 0);
      if (total === 0) return;
      closeCartDialog();
      const items = Object.values(cart)
        .map((c) => `${c.qty}x ${esc(c.item.name)} (₹${c.item.price * c.qty})`)
        .join('%0A');
      const body = `Hi CCC, I'd like to order:%0A${items}%0A%0ATotal: ₹${total}`;
      window.location.href = `https://wa.me/917947149501?text=${body}`;
    });
  }

  function buildGallery() {
    if (!galleryGrid) return;
    const frag = document.createDocumentFragment();
    GALLERY_IMAGES.forEach((img, i) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-item';
      figure.setAttribute('role', 'button');
      figure.setAttribute('aria-label', `Open image ${i + 1} of ${GALLERY_IMAGES.length}`);
      figure.tabIndex = 0;
      figure.innerHTML = `
        <img src="${esc(img.src)}" alt="${esc(img.alt)}" width="600" height="800" style="aspect-ratio: 4 / 5;">
        <label>${esc(img.alt)}</label>
      `;
      figure.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(i);
      });
      figure.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(i);
        }
      });
      frag.appendChild(figure);
    });
    galleryGrid.appendChild(frag);
  }

  function openLightbox(i) {
    galleryIndex = i;
    updateLightbox();
    savedScrollY = window.scrollY;
    if (lightbox) {
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('is-open');
    }
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add('noscroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.classList.remove('is-open');
    }
    document.body.classList.remove('noscroll');
    document.body.style.top = '';
    window.scrollTo(0, savedScrollY);
  }

  function updateLightbox() {
    const img = GALLERY_IMAGES[galleryIndex];
    if (lightboxImg) { lightboxImg.src = img.src; lightboxImg.alt = img.alt; }
    if (lightboxCaption) lightboxCaption.textContent = img.alt;
    if (lightboxCounter) lightboxCounter.textContent = `${galleryIndex + 1} / ${GALLERY_IMAGES.length}`;
    if (lightboxPrev) lightboxPrev.setAttribute('aria-label', `Previous image (${galleryIndex} of ${GALLERY_IMAGES.length})`);
    if (lightboxNext) lightboxNext.setAttribute('aria-label', `Next image (${galleryIndex + 2} of ${GALLERY_IMAGES.length})`);
  }

  function nextImage() {
    galleryIndex = (galleryIndex + 1) % GALLERY_IMAGES.length;
    updateLightbox();
  }
  function prevImage() {
    galleryIndex = (galleryIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    updateLightbox();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    }
  });

  // ---------- Init ----------
  try {
    // Always open at the top of the page
    window.scrollTo(0, 0);
    loadCart();
    renderMenu('all');
    buildGallery();
  } catch (e) {
    console.error('CCC init failed:', e);
    const grid = $('#menu-grid');
    if (grid) grid.innerHTML = '<p style="color:var(--amber); padding:40px 0; text-align:center;">Menu failed to load. Please refresh.</p>';
  }

  // ---------- Scroll reveal ----------
  if (!prefersReduced) {
    $$('section, .menu-item').forEach((el) => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    // Observe all reveal elements
    $$('section, .menu-item').forEach((el) => revealObserver.observe(el));
    // Immediately reveal elements already in the viewport on load
    const handleLoad = () => {
      $$('section, .menu-item').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        }
      });
    };
    handleLoad();
    window.addEventListener('load', handleLoad);
  } else {
    $$('section, .menu-item').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
})();