// ==================== PRODUCT DATA (Moksha) ====================
// Cada carta: editá "images" con las rutas de tus fotos (mínimo 2 por producto).
// Convención sugerida: img/modelo-N.png (principal) e img/modelo-N-2.png (segunda vista).
const products = [
    { id: 1, name: "Agenda Docente (15x21cm)", price: 10000, images: ["img/modelo-1.png", "img/modelo-1-2.png"], badge: "Más Vendido", description: "Organización total para el aula: planificador, asistencia y seguimiento de alumnos." },
    { id: 2, name: "Calendario Anual (21x15cm)", price: 2500, images: ["img/modelo-2.png"], badge: "Popular", description: "Vista clara de todo tu año en un formato práctico y decorativo para tu escritorio." },
    { id: 3, name: "Planner Semanal (21x15cm)", price: 6000, images: ["img/modelo-3.png"], badge: "", description: "Sin fechas fijas para que lo uses cuando quieras. Prioridades y metas semanales." },
    { id: 4, name: "Diario de lectura (15x21cm)", price: 6000, images: ["img/modelo-4.png"], badge: "", description: "Registrá tus libros favoritos, puntuaciones y reseñas de cada aventura literaria." },
    { id: 5, name: "Lectura bolsillo (10,5x15cm)", price: 4000, images: ["img/modelo-5.png"], badge: "", description: "Versión compacta para llevar tus notas de lectura siempre con vos en la mochila." },
    { id: 6, name: "Bitacora de viajes (15x21cm)", price: 10000, images: ["img/modelo-6.png"], badge: "", description: "Espacio para itinerarios, mapas, recuerdos y anécdotas de tus destinos soñados." },
    { id: 7, name: "Recetas (15x21cm)", price: 6000, images: ["img/modelo-7.png"], badge: "", description: "Tu propio libro de cocina. Organizado por entradas, platos principales y postres." },
    { id: 8, name: "Recetas Kids (15x10cm)", price: 3500, images: ["img/modelo-8.png"], badge: "", description: "Divertido y visual, ideal para que los más chicos anoten sus primeros pasos en la cocina." },
    { id: 9, name: "Organizador de clientes (15x21cm)", price: 8000, images: ["img/modelo-9.png"], badge: "", description: "Perfecto para emprendedores: control de pedidos, pagos y datos de contacto." },
    { id: 10, name: "Diario de embarazo (21x15cm)", price: 9000, images: ["img/modelo-10.png"], badge: "Premium", description: "Semana a semana para atesorar cada momento y emoción de esta etapa única." },
    { id: 11, name: "Primeros años (21x15cm)", price: 9000, images: ["img/modelo-11.png"], badge: "", description: "Álbum de recuerdos desde el nacimiento hasta los primeros pasos y palabras." },
    { id: 12, name: "Universitaria Completa (21x15cm)", price: 9000, images: ["img/modelo-12.png"], badge: "", description: "Incluye control de finales, parciales, horarios y mucho espacio para apuntes." },
    { id: 13, name: "Universitaria Economica (21x15cm)", price: 4400, images: ["img/modelo-13.png"], badge: "", description: "Lo esencial para cursar: calendario de exámenes y hojas rayadas de alta calidad." },
    { id: 14, name: "Futbolera (15x21cm)", price: 6000, images: ["img/modelo-14.png"], badge: "", description: "Para fanáticos: fixture, seguimiento de tu equipo y espacio para tus propios partidos." },
    { id: 15, name: "Para colorear", price: 2500, images: ["img/modelo-15.png", "img/modelo-15-2.png"], badge: "Nuevo", description: "Hojas gruesas especiales para que tus colores y fibras no traspasen el papel." },
    { id: 16, name: "Info precios / Agendas / Libretas", price: 0, images: ["img/modelo-16.png"], badge: "", description: "Catálogo completo con detalles técnicos sobre gramaje, tapas y opciones de diseño." }
];

function productPrimaryImage(productOrItem) {
    if (productOrItem.images && productOrItem.images.length) return productOrItem.images[0];
    return productOrItem.image || "";
}

// ==================== STATE ====================
let cart = [];
const CART_KEY = "mokshaCartV2";

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderProducts();
    renderCart();
    initProductLightbox();
    document.getElementById('productsGrid').addEventListener('click', handleProductsGridClick);
});

// ==================== PRODUCTS ====================
function productCarouselHtml(product) {
    const slides = product.images.map((src, i) => `
            <div class="product-carousel-slide">
                <img src="${src}" alt="${product.name} — imagen ${i + 1}" title="Clic para ampliar" loading="lazy" onerror="this.style.opacity='0.25'">
            </div>`).join('');
    const showArrows = product.images.length > 1;
    const arrows = showArrows ? `
                <button type="button" class="product-carousel-btn product-carousel-prev" aria-label="Imagen anterior">‹</button>
                <button type="button" class="product-carousel-btn product-carousel-next" aria-label="Imagen siguiente">›</button>` : '';
    return `
            <div class="product-carousel" data-carousel-index="0">
                <div class="product-carousel-viewport">
                    <div class="product-carousel-track" style="transform: translateX(0%)">${slides}</div>
                </div>${arrows}
            </div>`;
}

function handleProductCarouselClick(e) {
    const btn = e.target.closest('.product-carousel-btn');
    if (!btn || !document.getElementById('productsGrid').contains(btn)) return;
    e.preventDefault();
    e.stopPropagation();
    const carousel = btn.closest('.product-carousel');
    const track = carousel.querySelector('.product-carousel-track');
    const total = carousel.querySelectorAll('.product-carousel-slide').length;
    if (total <= 1) return;
    let idx = parseInt(carousel.dataset.carouselIndex, 10) || 0;
    if (btn.classList.contains('product-carousel-next')) idx = (idx + 1) % total;
    else idx = (idx - 1 + total) % total;
    carousel.dataset.carouselIndex = String(idx);
    track.style.transform = `translateX(-${idx * 100}%)`;
}

function handleProductsGridClick(e) {
    const grid = document.getElementById('productsGrid');
    const btn = e.target.closest('.product-carousel-btn');
    if (btn && grid.contains(btn)) {
        handleProductCarouselClick(e);
        return;
    }
    const img = e.target.closest('.product-carousel-slide img');
    if (!img || !grid.contains(img)) return;
    const card = img.closest('.product-card');
    if (!card) return;
    const id = parseInt(card.dataset.productId, 10);
    const product = products.find(p => p.id === id);
    if (!product) return;
    const carousel = img.closest('.product-carousel');
    const slideIdx = parseInt(carousel?.dataset.carouselIndex, 10) || 0;
    openProductLightbox(product, slideIdx);
}

let productLightboxState = { images: [], index: 0, name: '' };

function updateProductLightboxView() {
    const { images, index, name } = productLightboxState;
    const n = images.length;
    const imgEl = document.getElementById('productLightboxImg');
    const cap = document.getElementById('productLightboxCaption');
    const prev = document.getElementById('productLightboxPrev');
    const next = document.getElementById('productLightboxNext');
    if (!n || !imgEl) return;
    const safeIdx = ((index % n) + n) % n;
    productLightboxState.index = safeIdx;
    imgEl.decoding = 'sync';
    if ('fetchPriority' in imgEl) imgEl.fetchPriority = 'high';
    imgEl.src = images[safeIdx];
    imgEl.alt = `${name} — imagen ${safeIdx + 1}`;
    const countPart = n > 1 ? ` · ${safeIdx + 1} / ${n}` : '';
    cap.textContent = `${name}${countPart}`;
    prev.classList.toggle('is-hidden', n <= 1);
    next.classList.toggle('is-hidden', n <= 1);
}

function openProductLightbox(product, startIndex) {
    const images = product.images && product.images.length ? [...product.images] : [productPrimaryImage(product)].filter(Boolean);
    if (!images.length) return;
    productLightboxState = {
        images,
        index: Math.min(Math.max(0, startIndex), images.length - 1),
        name: product.name
    };
    const lb = document.getElementById('productLightbox');
    updateProductLightboxView();
    lb.classList.add('active');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('productLightboxClose').focus();
}

function closeProductLightbox() {
    const lb = document.getElementById('productLightbox');
    if (!lb.classList.contains('active')) return;
    lb.classList.remove('active');
    lb.setAttribute('aria-hidden', 'true');
    document.getElementById('productLightboxImg').src = '';
    document.body.style.overflow = '';
}

function shiftProductLightbox(delta) {
    const { images, index } = productLightboxState;
    if (images.length <= 1) return;
    productLightboxState.index = (index + delta + images.length) % images.length;
    updateProductLightboxView();
}

function initProductLightbox() {
    document.getElementById('productLightboxBackdrop').addEventListener('click', closeProductLightbox);
    document.getElementById('productLightboxClose').addEventListener('click', closeProductLightbox);
    document.getElementById('productLightboxPrev').addEventListener('click', () => shiftProductLightbox(-1));
    document.getElementById('productLightboxNext').addEventListener('click', () => shiftProductLightbox(1));
    document.getElementById('productLightbox').addEventListener('click', (e) => {
        if (e.target.id === 'productLightbox') closeProductLightbox();
    });
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                ${productCarouselHtml(product)}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                
                <div class="product-description-pill">
                    ${product.description}
                </div>

                <div class="product-price">$${product.price.toLocaleString('es-AR')}</div>
                <button class="btn-add" onclick="addToCart(${product.id})" id="btn-${product.id}">
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

// ==================== CART ====================
function loadCart() {
    const savedCart = localStorage.getItem(CART_KEY);
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            cart = cart.map(item => {
                if (!item.images && item.image) return { ...item, images: [item.image] };
                return item;
            });
        } catch (e) {
            cart = [];
        }
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            badge: product.badge || '',
            images: [...product.images],
            image: productPrimaryImage(product),
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    updateCartCount();
    
    // Button feedback
    const btn = document.getElementById(`btn-${productId}`);
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = '¡Agregado!';
        btn.classList.add('added');
        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('added');
        }, 1500);
    }

    showNotification('Agregaste un modelo al carrito', 'success');
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
            updateCartCount();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
    showNotification('Producto eliminado', 'success');
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">📓</div>
                <p>Todavía no agregaste ningún modelo.</p>
                <button class="btn btn-primary" onclick="toggleCart(); scrollToSection('productos')" style="margin-top: 20px;">
                    Ver Libretas
                </button>
            </div>
        `;
        document.getElementById('cartTotal').textContent = '$0';
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        const thumb = productPrimaryImage(item);
        return `
            <div class="cart-item">
                <img src="${thumb}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString('es-AR')}</div>
                    <div class="cart-controls">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('cartTotal').textContent = `$${total.toLocaleString('es-AR')}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
    document.body.style.overflow = modal.classList.contains('active') ? 'hidden' : '';
}

// ==================== CHECKOUT ====================
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    toggleCart();
    
    const summary = document.getElementById('checkoutSummary');
    let total = 0;
    let textResumen = "";

    summary.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        textResumen += `%0A- ${item.quantity}x ${item.name}`;
        return `
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 0.95rem;">
                <span>${item.name} (x${item.quantity})</span>
                <span style="font-weight: 600;">$${(item.price * item.quantity).toLocaleString('es-AR')}</span>
            </div>
        `;
    }).join('') + `
        <div style="border-top: 1px dashed var(--border); padding-top: 10px; margin-top: 10px; display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem;">
            <span>Total Estimado</span>
            <span>$${total.toLocaleString('es-AR')}</span>
        </div>
    `;
    
    document.getElementById('checkoutModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.body.style.overflow = '';
}

function processCheckout(event) {
    event.preventDefault();
    
    const nameGroup = document.getElementById('checkoutNameGroup');
    nameGroup.classList.remove('error');
    const name = document.getElementById('checkoutName').value.trim();

    if (!name) {
        nameGroup.classList.add('error');
        return;
    }

    // Preparar mensaje para WhatsApp
    let total = 0;
    let orderItems = cart.map(item => {
        total += item.price * item.quantity;
        // Generamos la URL completa para que WhatsApp muestre la vista previa
        const fullImageUrl = new URL(productPrimaryImage(item), window.location.href).href;
        
        return `• ${item.quantity}x ${item.name} ($${(item.price * item.quantity).toLocaleString('es-AR')})%0A   🖼️ Link imagen: ${fullImageUrl}`;
    }).join('%0A%0A'); // Separamos los productos con un doble salto de línea

    let message = `Hola! Soy ${name}.%0A%0AMe gustaría encargar los siguientes productos:%0A%0A${orderItems}%0A%0A*Total estimado: $${total.toLocaleString('es-AR')}*%0A%0AQuiero saber los pasos a seguir. ¡Gracias!`;

    // Simular carga y redirigir
    const btn = event.target.querySelector('button[type="submit"]');
    btn.textContent = 'Preparando pedido...';
    btn.disabled = true;

    setTimeout(() => {
        // Abrir WhatsApp en nueva pestaña
        window.open(`https://wa.me/541137831185?text=${message}`, '_blank');
        
        // Limpiar el carrito y cerrar
        cart = [];
        saveCart();
        renderCart();
        updateCartCount();
        
        closeCheckout();
        document.getElementById('checkoutForm').reset();
        btn.textContent = 'Enviar pedido al WhatsApp';
        btn.disabled = false;
        
        document.getElementById('successModal').classList.add('active');
    }, 1000);
}

function closeSuccess() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== CONTACT FORM ====================
function handleContact(event) {
    event.preventDefault();
    
    document.querySelectorAll('#contactForm .form-group').forEach(g => g.classList.remove('error'));

    let isValid = true;
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name) { document.getElementById('contactNameGroup').classList.add('error'); isValid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('contactEmailGroup').classList.add('error'); isValid = false; }
    if (!message) { document.getElementById('contactMessageGroup').classList.add('error'); isValid = false; }

    if (!isValid) return;

    /* Si en el futuro querés usar EmailJS acá, simplemente agregá el bloque de código de tu viejo script.js */
    
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'ENVIANDO...';
    btn.disabled = true;

    setTimeout(() => {
        document.getElementById('contactForm').reset();
        btn.textContent = originalText;
        btn.disabled = false;
        showNotification('Mensaje enviado con éxito', 'success');
    }, 1500);
}

// ==================== NOTIFICATIONS & NAV ====================
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    document.getElementById('notificationIcon').textContent = type === 'success' ? '✓' : '✕';
    document.getElementById('notificationMessage').textContent = message;
    
    notification.className = `notification ${type} show`;
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('navMenu').classList.remove('active');
}

function toggleMobileMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}

// Close on clicks outside / escape
window.addEventListener('resize', () => { if (window.innerWidth > 768) document.getElementById('navMenu').classList.remove('active'); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lb = document.getElementById('productLightbox');
        if (lb && lb.classList.contains('active')) {
            closeProductLightbox();
            return;
        }
        toggleCart();
        closeCheckout();
        closeSuccess();
    }
    const lb = document.getElementById('productLightbox');
    if (lb && lb.classList.contains('active') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        if (e.key === 'ArrowLeft') shiftProductLightbox(-1);
        else shiftProductLightbox(1);
    }
});
['cartModal', 'checkoutModal', 'successModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => { if (e.target.id === id) document.getElementById(id).classList.remove('active'); });
});