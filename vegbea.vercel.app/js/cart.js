
const CART_STORAGE_KEY = 'Vegbea_cart';
const WISHLIST_STORAGE_KEY = 'Vegbea_wishlist';

function getCart() {
    const cart = localStorage.getItem(CART_STORAGE_KEY);
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartUI();
    updateHeaderCounts();

    if (window.location.pathname.includes('view-cart.html')) {
        updateViewCartUI();
    }
    if (window.location.pathname.includes('checkout.html')) {
        updateCheckoutUI();
    }
}

function getWishlist() {
    const list = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return list ? JSON.parse(list) : [];
}

function saveWishlist(list) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    updateHeaderCounts();
    if (window.location.pathname.includes('wishlist.html')) {
        updateWishlistPageUI();
    }
}

function updateHeaderCounts() {
    const cart = getCart();
    const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Target .count inside the cart link, and any other .cart-count elements
    const cartCounts = document.querySelectorAll('.nav-icon-item-2[href="#shoppingCart"] .count, .nav-icon-item-2[href="view-cart.html"] .count, .nav-icon-item[href="view-cart.html"] .count, .shop-cart .count, .cart-count, .toolbar-item a[href*="cart"] .toolbar-count, .toolbar-item a[href*="view-cart"] .toolbar-count');
    cartCounts.forEach(el => el.textContent = totalCartItems);

    const wishlist = getWishlist();
    // Target .count inside the wishlist link, and any other .wishlist-count elements
    const wishlistCounts = document.querySelectorAll('.nav-icon-item-2[href="wishlist.html"] .count, .nav-icon-item[href="wishlist.html"] .count, .wishlist-count, .toolbar-item a[href*="wishlist"] .toolbar-count');
    wishlistCounts.forEach(el => el.textContent = wishlist.length);
}

function isProductInCart(productId) {
    const cart = getCart();
    return cart.some(item => Number(item.id) === Number(productId));
}

function addToCart(product, quantity = 1) {
    let cart = getCart();
    const existingItem = cart.find(item => item.id == product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    // Notify subscribers/update UI
    if (typeof window.updateAllButtons === 'function') {
        window.updateAllButtons();
    }
}

function addToWishlist(product) {
    let list = getWishlist();
    if (!list.find(item => item.id == product.id)) {
        list.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            badge: product.badge
        });
        saveWishlist(list);
    } else {
        alert('Product already in wishlist');
    }
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id != productId);
    saveCart(cart);

    if (window.location.pathname.includes('view-cart.html')) {
        updateViewCartUI();
    }
}

function removeFromWishlist(productId) {
    let list = getWishlist();
    list = list.filter(item => item.id != productId);
    saveWishlist(list);
}

function updateQuantity(productId, quantity) {
    if (quantity < 1) return;
    let cart = getCart();
    const item = cart.find(item => item.id == productId);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
    }

    if (window.location.pathname.includes('view-cart.html')) {
        updateViewCartUI();
    }
}

function updateCartUI() {
    const cart = getCart();

    // We already call updateHeaderCounts in saveCart, but for initial load:
    updateHeaderCounts();

    const cartItemsWrapper = document.querySelector('.tf-mini-cart-items');
    if (!cartItemsWrapper) return;

    const emptyBox = cartItemsWrapper.querySelector('.box-text_empty');
    const cartWrapper = document.querySelector('.tf-mini-cart-wrap');

    if (cart.length === 0) {
        cartItemsWrapper.classList.add('list-empty');
        if (cartWrapper) cartWrapper.classList.add('wrap-empty_text');

        const items = cartItemsWrapper.querySelectorAll('.tf-mini-cart-item');
        items.forEach(item => item.remove());

        if (emptyBox) {
            emptyBox.style.setProperty('display', 'block', 'important');
        }

        // Hide bottom summary if empty
        const cartBottom = document.querySelector('.tf-mini-cart-bottom');
        if (cartBottom) cartBottom.style.setProperty('display', 'none', 'important');

        // Also update subtotal to 0
        const subtotalEls = document.querySelectorAll('.tf-totals-total-value');
        subtotalEls.forEach(el => el.textContent = `$0.00`);
        return;
    } else {
        // IMPORTANT: We keep 'tf-mini-cart-items' but carefully toggle empty state classes
        cartItemsWrapper.classList.remove('list-empty');
        if (cartWrapper) cartWrapper.classList.remove('wrap-empty_text');

        if (emptyBox) {
            emptyBox.style.setProperty('display', 'none', 'important');
        }

        const cartBottom = document.querySelector('.tf-mini-cart-bottom');
        if (cartBottom) cartBottom.style.setProperty('display', 'block', 'important');
    }

    // Clear existing dynamic items (keep the emptyBox if it was dynamic, but it's not)
    const existingItems = cartItemsWrapper.querySelectorAll('.tf-mini-cart-item');
    existingItems.forEach(item => item.remove());

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const imgUrl = item.image
            ? (item.image.startsWith('http') ? item.image : `http://127.0.0.1:5000/uploads/${item.image}`)
            : 'images/products/organic/product-1.jpg';

        const itemHtml = `
            <div class="tf-mini-cart-item file-delete" data-id="${item.id}">
                <div class="tf-mini-cart-image">
                    <img src="${imgUrl}" alt="${item.name}">
                </div>
                <div class="tf-mini-cart-info">
                    <h6 class="title">
                        <a href="product-detail.html?id=${item.id}" class="link text-line-clamp-1">${item.name}</a>
                    </h6>
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="h6 fw-semibold">
                            <span class="number">${item.quantity}x</span>
                            <span class="price text-primary tf-mini-card-price">$${parseFloat(item.price).toFixed(2)}</span>
                        </div>
                        <i class="icon link icon-close remove" onclick="removeFromCart(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;
        cartItemsWrapper.insertAdjacentHTML('beforeend', itemHtml);
    });

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const prdCountEls = document.querySelectorAll('.prd-count');
    prdCountEls.forEach(el => el.textContent = totalItems);

    const subtotalEls = document.querySelectorAll('.tf-totals-total-value');
    subtotalEls.forEach(el => el.textContent = `$${subtotal.toFixed(2)}`);
}

function updateViewCartUI() {
    const cart = getCart();
    const tableBody = document.querySelector('.tf-table-page-cart tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    if (cart.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center">Your cart is empty</td></tr>';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const imgUrl = item.image
            ? (item.image.startsWith('http') ? item.image : `http://127.0.0.1:5000/uploads/${item.image}`)
            : 'images/products/organic/product-1.jpg';

        const rowHtml = `
            <tr class="tf-cart_item each-prd file-delete" data-id="${item.id}">
                <td>
                    <div class="cart_product">
                        <a href="product-detail.html?id=${item.id}" class="img-prd">
                            <img src="${imgUrl}" alt="${item.name}">
                        </a>
                        <div class="infor-prd">
                            <h6 class="prd_name">
                                <a href="product-detail.html?id=${item.id}" class="link">${item.name}</a>
                            </h6>
                        </div>
                    </div>
                </td>
                <td class="cart_price h6 each-price" data-cart-title="Price">$${parseFloat(item.price).toFixed(2)}</td>
                <td class="cart_quantity" data-cart-title="Quantity">
                    <div class="wg-quantity">
                        <button class="btn-quantity minus-quantity" type="button" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="icon-minus fs-14"></i>
                        </button>
                        <input class="quantity-product" type="text" name="number" value="${item.quantity}" readonly>
                        <button class="btn-quantity plus-quantity" type="button" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="icon-plus fs-14"></i>
                        </button>
                    </div>
                </td>
                <td class="cart_total h6 each-subtotal-price" data-cart-title="Total">$${itemTotal.toFixed(2)}</td>
                <td class="cart_remove remove link" data-cart-title="Remove" onclick="removeFromCart(${item.id})">
                    <i class="icon icon-close"></i>
                </td>
            </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', rowHtml);
    });

    const subtotalEl = document.querySelector('.fl-sidebar-cart .subtotal .total');
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    const totalEl = document.querySelector('.fl-sidebar-cart .total-order .total');
    if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

function updateWishlistPageUI() {
    const list = getWishlist();
    const wrapper = document.querySelector('.wrapper-wishlist');
    if (!wrapper) return;

    wrapper.innerHTML = '';

    if (list.length === 0) {
        wrapper.innerHTML = '<div class="col-12 text-center">Your wishlist is empty</div>';
        return;
    }

    list.forEach(item => {
        const imgUrl = item.image
            ? (item.image.startsWith('http') ? item.image : `http://127.0.0.1:5000/uploads/${item.image}`)
            : 'images/products/organic/product-1.jpg';

        const itemHtml = `
            <div class="card-product grid style-2 has-size" data-id="${item.id}">
                <div class="card-product_wrapper">
                    <a href="product-detail.html?id=${item.id}" class="product-img">
                        <img class="img-product" src="${imgUrl}" alt="${item.name}">
                    </a>
                    <span class="remove box-icon" onclick="removeFromWishlist(${item.id})">
                        <i class="icon icon-trash"></i>
                    </span>
                    <ul class="product-action_list">
                        <li>
                            <a href="javascript:void(0);" onclick='addToCart(${JSON.stringify(item).replace(/'/g, "&apos;")})' class="hover-tooltip box-icon">
                                <span class="icon icon-shopping-cart-simple"></span>
                                <span class="tooltip">Add to cart</span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="card-product_info">
                    <a href="product-detail.html?id=${item.id}" class="name-product h4 link">${item.name}</a>
                    <div class="price-wrap">
                        <span class="price-new h6">$${parseFloat(item.price).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
        wrapper.insertAdjacentHTML('beforeend', itemHtml);
    });
}

function updateCheckoutUI() {
    const cart = getCart();
    const orderList = document.querySelector('.list-order-product');
    if (!orderList) return;

    orderList.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const imgUrl = item.image
            ? (item.image.startsWith('http') ? item.image : `http://127.0.0.1:5000/uploads/${item.image}`)
            : 'images/products/organic/product-1.jpg';

        const itemHtml = `
            <li class="order-item">
                <a href="product-detail.html?id=${item.id}" class="img-prd">
                    <img src="${imgUrl}" alt="${item.name}">
                </a>
                <div class="infor-prd">
                    <h6 class="prd_name">
                        <a href="product-detail.html?id=${item.id}" class="link">${item.name}</a>
                    </h6>
                    <div class="prd_select text-small">Qty: ${item.quantity}</div>
                </div>
                <p class="price-prd h6">$${itemTotal.toFixed(2)}</p>
            </li>
        `;
        orderList.insertAdjacentHTML('beforeend', itemHtml);
    });

    const lastTotalEl = document.querySelector('.last-total span:last-child');
    if (lastTotalEl) lastTotalEl.textContent = `$${subtotal.toFixed(2)}`;

    const firstTotalItem = document.querySelector('.list-total .total-item span:last-child');
    if (firstTotalItem) firstTotalItem.textContent = `$${subtotal.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', () => {
    updateHeaderCounts();
    updateCartUI();
    if (window.location.pathname.includes('view-cart.html')) {
        updateViewCartUI();
    }
    if (window.location.pathname.includes('wishlist.html')) {
        updateWishlistPageUI();
    }
    if (window.location.pathname.includes('checkout.html')) {
        updateCheckoutUI();
    }
});

if (window.location.pathname.includes('checkout.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        const checkoutForm = document.querySelector('.tf-checkout-cart-main');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', async (e) => {
                e.preventDefault();

                const cart = getCart();
                if (cart.length === 0) {
                    alert('Your cart is empty');
                    return;
                }

                const formData = new FormData(checkoutForm);
                const orderData = {
                    customer_name: formData.get('first-name_infor') + ' ' + formData.get('last-name_infor'),
                    customer_email: formData.get('email_infor'),
                    customer_phone: formData.get('phone_infor'),
                    shipping_address: `${formData.get('street_infor')}, ${formData.get('city_infor')}, ${formData.get('address[province]')}, ${formData.get('address[country]')}`,
                    payment_method: formData.get('payment-method') || 'direct',
                    items: cart.map(item => ({
                        product_id: item.id,
                        quantity: item.quantity,
                        price: item.price
                    })),
                    total_amount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
                };

                try {
                    const response = await fetch('http://127.0.0.1:5000/api/orders', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(orderData)
                    });

                    if (response.ok) {
                        alert('Order placed successfully!');
                        localStorage.removeItem(CART_STORAGE_KEY);
                        window.location.href = 'home-organic.html';
                    } else {
                        const error = await response.json();
                        alert('Error placing order: ' + error.message);
                    }
                } catch (err) {
                    console.error('Order error:', err);
                    alert('Error placing order. Please try again.');
                }
            });
        }
    });
}
