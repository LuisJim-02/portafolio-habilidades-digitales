
// ==========================================
// 1. MENÚ DE NAVEGACIÓN PARA CELULARES
// ==========================================

// Buscamos el botón del menú en el documento HTML.
const menuButton = document.getElementById("menu-button");

// Buscamos el contenedor que tiene los enlaces.
const navMenu = document.getElementById("nav-menu");

// Comprobamos que ambos elementos existan.
if (menuButton && navMenu) {

    // Detectamos cuando el visitante hace clic en el botón.
    menuButton.addEventListener("click", function () {

        // Agregamos o quitamos la clase hidden.
        navMenu.classList.toggle("hidden");

        // Consultamos si el menú está cerrado.
        const isHidden = navMenu.classList.contains("hidden");

        // Actualizamos el estado del botón para accesibilidad.
        menuButton.setAttribute("aria-expanded", String(!isHidden));

    });

}


// ==========================================
// 2. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
// ==========================================

// Buscamos el espacio reservado para el año.
const yearElement = document.getElementById("current-year");

// Si el elemento existe, colocamos el año actual.
if (yearElement) {

    yearElement.textContent = new Date().getFullYear();
}



// ==========================================
// 3. BOTÓN PARA VOLVER AL INICIO
// ==========================================

// Buscamos el botón en el documento HTML.
const backToTopButton = document.getElementById("btn-volver-arriba");

// Comprobamos que el botón exista.
if (backToTopButton) {

    // Detectamos cuando el visitante hace clic.
    backToTopButton.addEventListener("click", function () {

        // Regresamos suavemente al inicio de la página.
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

