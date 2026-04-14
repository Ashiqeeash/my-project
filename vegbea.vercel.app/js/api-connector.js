const API_BASE_URL = 'http://127.0.0.1:5000/api';
const UPLOADS_URL = 'http://127.0.0.1:5000/uploads';

// Global Product Cache
window.allProductsMap = new Map();

// Utility to format price
const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
};

// Fetch Products from Backend
async function fetchProducts(category = '') {
    try {
        let url = `${API_BASE_URL}/products`;
        if (category) {
            url += `?category=${encodeURIComponent(category)}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch products');
        const products = await response.json();

        // Cache products for access by ID - Normalize keys to numbers
        products.forEach(p => window.allProductsMap.set(Number(p.id), p));

        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Handler to bridge between ID-based click and object-based cart
window.handleAddToCart = (productId) => {
    // Normalize productId to Number to match internal cache
    const id = Number(productId);
    const product = window.allProductsMap.get(id);

    if (product) {
        if (typeof addToCart === 'function') {
            addToCart(product);
        } else {
            console.error('addToCart function not found. Ensure cart.js is loaded.');
            alert('Shopping cart system is currently unavailable. Please refresh the page and try again.');
        }
    } else {
        console.error('Product not found in cache for ID:', id, 'Map keys:', Array.from(window.allProductsMap.keys()));
        alert('Product information could not be loaded. Please try again.');
    }
};

// Handler for Wishlist
window.handleAddToWishlist = (productId) => {
    const id = Number(productId);
    const product = window.allProductsMap.get(id);
    if (product) {
        if (typeof addToWishlist === 'function') {
            addToWishlist(product);
        } else {
            console.error('addToWishlist function not found.');
            alert('Wishlist system is currently unavailable.');
        }
    }
};

// Render Products for Home Page Tabs
async function renderHomePageProducts() {
    const tabs = [
        { id: 'all-product', category: '' },
        { id: 'new-available', category: 'new' },
        { id: 'supplemental', category: 'supplymental food' },
        { id: 'organic', category: 'organic food' }
    ];

    for (const tab of tabs) {
        // Target the swiper-wrapper inside the tab pane
        const container = document.querySelector(`#${tab.id} .swiper-wrapper`);
        if (!container) continue;


        try {
            const products = await fetchProducts(tab.category);

            if (products.length === 0) {
                container.innerHTML = '<div class="col-12 text-center"><p>No products found.</p></div>';
                continue;
            }

            container.innerHTML = ''; // Clear loading state

            products.forEach(product => {
                const imageUrl = product.image
                    ? `${UPLOADS_URL}/${product.image}`
                    : 'images/products/organic/product-1.jpg'; // Fallback

                const inCart = (typeof isProductInCart === 'function') && isProductInCart(product.id);
                const buttonText = inCart ? 'View cart' : 'Add to cart';
                const buttonAction = inCart ? "window.location.href='view-cart.html'" : `handleAddToCart(${product.id})`;

                const productHTML = `
                    <div class="card-product style-5">
                        <div class="card-product_wrapper aspect-ratio-0 d-flex style-line-radius">
                            <a href="product-detail.html?id=${product.id}" class="product-img">
                                <img class="img-product" src="${imageUrl}" alt="${product.name}">
                                <img class="img-hover" src="${imageUrl}" alt="${product.name}">
                            </a>
                            <ul class="product-action_list">
                                <li class="wishlist">
                                    <a href="javascript:void(0);" onclick="handleAddToWishlist(${product.id})" class="hover-tooltip tooltip-left box-icon">
                                        <span class="icon icon-heart"></span>
                                        <span class="tooltip">Add to Wishlist</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" class="hover-tooltip tooltip-left box-icon">
                                        <span class="icon icon-view"></span>
                                        <span class="tooltip">Quick view</span>
                                    </a>
                                </li>
                            </ul>
                            <div class="product-action_bot">
                                <a href="javascript:void(0);" data-product-id="${product.id}" onclick="${buttonAction}" class="tf-btn bg-primary primary-2 animate-btn btn-add-to-cart-dynamic">
                                    ${buttonText}
                                    <i class="icon icon-arrow-right"></i>
                                </a>
                            </div>
                            ${(() => {
                        if (!product.badge || product.badge.toLowerCase() === 'none') return '';
                        let badgeClass = product.badge.toLowerCase().trim().replace(/\s+/g, '-');
                        if (badgeClass === 'limited') badgeClass = 'limit';
                        return `<ul class="product-badge_list"><li class="product-badge_item type-radius h6 ${badgeClass}">${product.badge}</li></ul>`;
                    })()}
                        </div>
                        <div class="card-product_info d-grid">
                            <a href="product-detail.html?id=${product.id}" class="link name-product h4">
                                ${product.name}
                            </a>
                            <div class="price-wrap mb-0">
                                <span class="price-new h6">${formatPrice(product.price)}</span>
                            </div>
                        </div>
                    </div>
                `;

                const slide = document.createElement('div');
                slide.className = 'swiper-slide';
                slide.innerHTML = productHTML;
                container.appendChild(slide);
            });

        } catch (error) {
            console.error(`Error rendering ${tab.id}:`, error);
            container.innerHTML = '<div class="col-12 text-center"><p>Error loading products.</p></div>';
        }
    }
}

// Render Shop Page Products
async function renderShopPageProducts() {
    const container = document.getElementById('shop-products-grid');
    if (!container) return;

    try {
        // Extract category from URL
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category') || '';

        const products = await fetchProducts(category);

        if (products.length === 0) {
            container.innerHTML = '<div class="col-12 text-center"><p>No products found in this category.</p></div>';
            return;
        }

        container.innerHTML = '';

        products.forEach(product => {
            const imageUrl = product.image
                ? `${UPLOADS_URL}/${product.image}`
                : 'images/products/product-1.jpg'; // Fallback

            const inCart = (typeof isProductInCart === 'function') && isProductInCart(product.id);
            const buttonAction = inCart ? "window.location.href='view-cart.html'" : `handleAddToCart(${product.id})`;
            const tooltipText = inCart ? 'View Cart' : 'Add to Cart';

            const productHTML = `
                <div class="card-product style-grid-2">
                    <div class="card-product-wrapper">
                        <a href="product-detail.html?id=${product.id}" class="product-img">
                            <img class="img-product" src="${imageUrl}" alt="${product.name}">
                            <img class="img-hover" src="${imageUrl}" alt="${product.name}">
                        </a>
                        <div class="list-product-btn">
                            <a href="javascript:void(0);" data-product-id="${product.id}" onclick="${buttonAction}" class="box-icon bg_white quickview btn-add-to-cart-dynamic">
                                <span class="icon icon-shopping-cart-simple"></span>
                                <span class="tooltip">${tooltipText}</span>
                            </a>
                            <a href="javascript:void(0);" onclick="handleAddToWishlist(${product.id})" class="box-icon bg_white wishlist">
                                <span class="icon icon-heart"></span>
                                <span class="tooltip">Add to Wishlist</span>
                            </a>
                        </div>
                        ${(() => {
                    if (!product.badge || product.badge.toLowerCase() === 'none') return '';
                    let badgeClass = product.badge.toLowerCase().trim().replace(/\s+/g, '-');
                    if (badgeClass === 'limited') badgeClass = 'limit';
                    return `<ul class="product-badge_list"><li class="product-badge_item type-radius h6 ${badgeClass}">${product.badge}</li></ul>`;
                })()}
                    </div>
                    <div class="card-product-info">
                        <a href="product-detail.html?id=${product.id}" class="title link">${product.name}</a>
                        <div class="price-wrap">
                            <span class="price">${formatPrice(product.price)}</span>
                        </div>
                    </div>
                </div>
            `;

            // Wrapper for grid layout
            const col = document.createElement('div');
            col.className = 'p-2 col-6 col-md-4 col-lg-3 mb-4';
            col.innerHTML = productHTML;
            container.appendChild(col);
        });

    } catch (error) {
        console.error('Error rendering shop products:', error);
        if (container) container.innerHTML = '<div class="col-12 text-center"><p>Error loading products.</p></div>';
    }
}

// Fetch Product by ID
async function fetchProductById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        return await response.json();
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
}

// Render Product Detail Page
async function renderProductDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (!productId) return;

    const product = await fetchProductById(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    // Cache it
    window.allProductsMap.set(Number(productId), product);

    // Update Basic Info
    const nameEl = document.querySelector('.product-info-name');
    if (nameEl) nameEl.textContent = product.name;

    const priceEl = document.querySelector('.price-new');
    if (priceEl) priceEl.textContent = formatPrice(product.price);

    const descEl = document.querySelector('#descriptions .desc');
    if (descEl) descEl.textContent = product.description || 'No description available.';

    // Update Images
    const imageUrl = product.image
        ? `${UPLOADS_URL}/${product.image}`
        : 'images/products/organic/product-1.jpg';

    const mainImages = document.querySelectorAll('.tf-product-media-main img');
    mainImages.forEach(img => {
        img.src = imageUrl;
        img.dataset.src = imageUrl;
        if (img.classList.contains('tf-image-zoom')) {
            img.dataset.zoom = imageUrl;
        }
    });

    const thumbImages = document.querySelectorAll('.tf-product-media-thumbs img');
    thumbImages.forEach(img => {
        img.src = imageUrl;
        img.dataset.src = imageUrl;
    });

    // Update Sticky ATC Info
    const stickyImg = document.querySelector('.tf-sticky-atc-product img');
    if (stickyImg) stickyImg.src = imageUrl;

    const stickyTitle = document.querySelector('.tf-sticky-atc-product .title a');
    if (stickyTitle) {
        stickyTitle.textContent = product.name;
        stickyTitle.href = `product-detail.html?id=${product.id}`;
    }

    const stickyPrice = document.querySelector('.tf-sticky-atc-product .h6');
    if (stickyPrice) stickyPrice.textContent = formatPrice(product.price);

    // Add to Cart Button Logic
    const inCart = (typeof isProductInCart === 'function') && isProductInCart(product.id);
    const atcButtons = document.querySelectorAll('.btn-add-to-cart');
    atcButtons.forEach(btn => {
        btn.setAttribute('data-product-id', product.id);
        if (inCart) {
            btn.textContent = 'View cart';
            btn.classList.add('view-cart-btn');
            btn.onclick = (e) => {
                e.preventDefault();
                window.location.href = 'view-cart.html';
            };
        } else {
            btn.onclick = (e) => {
                e.preventDefault();
                const quantityInput = document.querySelector('.quantity-product');
                const qty = quantityInput ? parseInt(quantityInput.value) : 1;
                if (typeof addToCart === 'function') {
                    addToCart(product, qty);
                }
            };
        }
    });
}

// Global function to sync all rendered buttons on the page
window.updateAllButtons = () => {
    if (typeof isProductInCart !== 'function') return;

    const dynamicButtons = document.querySelectorAll('.btn-add-to-cart-dynamic, .btn-add-to-cart');
    dynamicButtons.forEach(btn => {
        const productId = btn.getAttribute('data-product-id');
        if (!productId) return;

        const inCart = isProductInCart(productId);
        if (inCart) {
            // Update Text
            if (btn.classList.contains('btn-add-to-cart-dynamic')) {
                // Check if it's the tooltip style or text style
                const tooltip = btn.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.textContent = 'View Cart';
                } else {
                    // It's the "Add to cart" text style
                    const textNode = Array.from(btn.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0);
                    if (textNode) textNode.textContent = 'View cart ';
                }
            } else {
                btn.textContent = 'View cart';
            }

            // Update Action
            btn.onclick = (e) => {
                e.preventDefault();
                window.location.href = 'view-cart.html';
                return false;
            };
        }
    });
};

// Initialize
function init() {
    renderHomePageProducts();
    renderShopPageProducts();
    if (window.location.pathname.includes('product-detail.html')) {
        renderProductDetailPage();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
