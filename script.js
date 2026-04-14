// Datos quemados de productos
const productos = [
    { id: 1, nombre: "MacBook Air", precio: 1200, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300" },
    { id: 2, nombre: "iPhone 15 Pro", precio: 999, img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=300" },
    { id: 3, nombre: "Sony WH-1000XM5", precio: 350, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" },
    { id: 4, nombre: "Apple Watch S9", precio: 400, img: "https://images.unsplash.com/photo-1546868871-70c122467d8b?w=300" },
    { id: 5, nombre: "Kindle Paperwhite", precio: 140, img: "https://images.unsplash.com/photo-1592434134753-a70baf7979d7?w=300" },
    { id: 6, nombre: "iPad Pro", precio: 850, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300" }
];

let carrito = [];

// Cargar productos en la pantalla
function cargarProductos() {
    const grid = document.getElementById('product-grid');
    productos.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <img src="${p.img}" alt="${p.nombre}">
                <h3>${p.nombre}</h3>
                <p>$${p.precio}</p>
                <button class="btn-add" onclick="agregarAlCarrito(${p.id})">Añadir al carrito</button>
            </div>
        `;
    });
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    actualizarInterfaz();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfaz();
}

function actualizarInterfaz() {
    const lista = document.getElementById('cart-items');
    const contador = document.getElementById('cart-count');
    const totalElemento = document.getElementById('total-price');
    
    lista.innerHTML = "";
    let total = 0;

    carrito.forEach((p, index) => {
        total += p.precio;
        lista.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${p.nombre}</strong><br><small>$${p.precio}</small>
                </div>
                <button onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:red; cursor:pointer;">✕</button>
            </div>
        `;
    });

    contador.innerText = carrito.length;
    totalElemento.innerText = total;
}

function toggleCart() {
    document.getElementById('shopping-cart').classList.toggle('cart-hidden');
}

function openPaymentModal() {
    if (carrito.length === 0) return alert("Tu carrito está vacío.");
    document.getElementById('modal-total').innerText = document.getElementById('total-price').innerText;
    document.getElementById('payment-modal').classList.remove('modal-hidden');
    toggleCart();
}

function closeModal() {
    document.getElementById('payment-modal').classList.add('modal-hidden');
}

function processPayment() {
    // Simular procesamiento
    document.getElementById('payment-form').classList.add('hidden');
    document.getElementById('success-animation').classList.remove('hidden');

    setTimeout(() => {
        carrito = [];
        actualizarInterfaz();
        closeModal();
        // Resetear modal
        document.getElementById('payment-form').classList.remove('hidden');
        document.getElementById('success-animation').classList.add('hidden');
    }, 3000);
}

// Iniciar aplicación
cargarProductos();