document.addEventListener('DOMContentLoaded', () => {
    const botonMenu = document.getElementById('boton-menu');
    const menuEnlaces = document.getElementById('menu-enlaces');
    const enlacesNav = document.querySelectorAll('.enlace-nav');

    // Control de apertura y cierre del menú hamburguesa
    if (botonMenu && menuEnlaces) {
        botonMenu.addEventListener('click', () => {
            const expandido = botonMenu.getAttribute('aria-expanded') === 'true';
            botonMenu.setAttribute('aria-expanded', !expandido);
            menuEnlaces.classList.toggle('abierto');
        });

        // Cerrar menú al hacer clic en un enlace de navegación
        enlacesNav.forEach(enlace => {
            enlace.addEventListener('click', () => {
                botonMenu.setAttribute('aria-expanded', 'false');
                menuEnlaces.classList.remove('abierto');
            });
        });
    }

    // Detección activa de sección visible al hacer scroll
    const secciones = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        secciones.forEach(actual => {
            const seccionAltura = actual.offsetHeight;
            const seccionTope = actual.offsetTop - 120;
            const seccionId = actual.getAttribute('id');
            const enlaceCorrespondiente = document.querySelector(`.menu-enlaces a[href*="${seccionId}"]`);

            if (scrollY > seccionTope && scrollY <= seccionTope + seccionAltura) {
                if (enlaceCorrespondiente) {
                    enlacesNav.forEach(e => e.classList.remove('activo'));
                    enlaceCorrespondiente.classList.add('activo');
                }
            }
        });
    });
});
