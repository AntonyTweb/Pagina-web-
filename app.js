function filtrarProductos() {
    let input = document.getElementById("buscador").value.toLowerCase();
    let productos = document.getElementsByClassName("card");

    for (let i = 0; i < productos.length; i++) {
        let nombre = productos[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        productos[i].style.display = nombre.includes(input) ? "block" : "none";
    }
}



function filtrarCategoria(categoria) {
    let productos = document.querySelectorAll(".card");

    productos.forEach(producto => {
        let cat = producto.dataset.categoria;

        producto.style.display = (categoria === "todos" || cat === categoria) ? "block" : "none";
    });
}



const btn = document.getElementById("toggleDark");

if (btn) {
    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        btn.textContent = document.body.classList.contains("dark-mode")
            ? "☀️ Modo"
            : "🌙 Modo";
    });
}



let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// AGREGAR PRODUCTO
function agregarProducto(nombre, precio, imagen) {
    carrito.push({ nombre, precio, imagen });

    guardarCarrito();

    actualizarContador();
}


document.addEventListener("DOMContentLoaded", () => {
    const icono = document.querySelector("#contador")?.parentElement;

    if (icono) {
        icono.addEventListener("click", abrirCarrito);
    }

   
    actualizarContador();
    renderCarrito();
});


function abrirCarrito() {
    document.getElementById("modalCarrito").style.display = "flex";
    renderCarrito();
}

function cerrarCarrito() {
    document.getElementById("modalCarrito").style.display = "none";
}


function renderCarrito() {

    let contenedor = document.getElementById("listaCarritoModal");
    let total = 0;

    if (!contenedor) return;

    contenedor.innerHTML = "";

    carrito.forEach((item, index) => {

        total += item.precio;

        contenedor.innerHTML += `
            <div class="item-carrito">
                <img src="${item.imagen}">
                <div>
                    <p>${item.nombre}</p>
                    <small>$${item.precio}</small>
                </div>
                <button onclick="eliminarItem(${index})">❌</button>
            </div>
        `;
    });

    let totalModal = document.getElementById("totalModal");
    if (totalModal) totalModal.textContent = total;
}



function eliminarItem(index) {
    carrito.splice(index, 1);

    guardarCarrito(); 

    renderCarrito();
    actualizarContador();
}


function actualizarContador() {
    let contador = document.getElementById("contador");
    if (contador) contador.textContent = carrito.length;
}


function pagar() {

    if (carrito.length === 0) {
        mostrarAlertaVacio();
        return;
    }

   
    document.getElementById("alertaPago").style.display = "flex";

    lanzarConfetti(); 

   
    carrito = [];

    guardarCarrito(); 

    actualizarContador();
    renderCarrito();
}

function cerrarAlerta() {
    document.getElementById("alertaPago").style.display = "none";
}


function mostrarAlertaVacio() {
    document.getElementById("alertaVacio").style.display = "flex";
}


function cerrarAlertaVacio() {
    document.getElementById("alertaVacio").style.display = "none";
}



function lanzarConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let confetti = [];

    const colores = ["#1e3a8a", "#2563eb", "#c6a96b", "#ffffff", "#60a5fa"];

    // 🔥 MÁS CONFETTI (300 en vez de 120)
    for (let i = 0; i < 300; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            r: Math.random() * 7 + 2,
            color: colores[Math.floor(Math.random() * colores.length)],
            speed: Math.random() * 5 + 2,
            drift: Math.random() * 2 - 1
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach(c => {
            ctx.fillStyle = c.color;
            ctx.fillRect(c.x, c.y, c.r, c.r);

            c.y += c.speed;
            c.x += c.drift;
        });

        requestAnimationFrame(draw);
    }

    draw();

    setTimeout(() => {
        confetti = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 3000);
}


function abrirCheckout() {

    if (carrito.length === 0) {
        mostrarAlertaVacio();
        return;
    }

    document.getElementById("checkoutModal").style.display = "flex";

    let resumen = document.getElementById("resumenCompra");
    let total = 0;

    resumen.innerHTML = "";

    carrito.forEach(item => {
        total += item.precio;

        resumen.innerHTML += `
            <p>${item.nombre} - $${item.precio}</p>
        `;
    });

    document.getElementById("checkoutTotal").textContent = total;
}


function cerrarCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}



function confirmarPago(metodo) {

    cerrarCheckout();

    document.getElementById("alertaPago").style.display = "flex";

    lanzarConfetti();

    document.getElementById("sonidoPago").play();

    console.log("Pago realizado con:", metodo);

    carrito = [];

    guardarCarrito(); 

    actualizarContador();
    renderCarrito();
}

function toggleFavorito(btn) {
  btn.classList.toggle("activo");

  if (btn.classList.contains("activo")) {
    btn.innerHTML = "❤️";
  } else {
    btn.innerHTML = "♡";
  }
}

const menuBtn = document.getElementById("menuToggle");
const menu = document.getElementById("menuNav");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

