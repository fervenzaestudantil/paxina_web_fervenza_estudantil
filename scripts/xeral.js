


let RUTA_BASE = "/"
//Neste .js poñemos codigos que usan todas as páxinas da web. Noutros casos é mellor diferenciar
// para qe as paxinas non carguen código que non usan.  


// Pezas comuns en varias páxinas. Importar dende o script e ligar co ID
    fetch(RUTA_BASE+`pezas/nav.html`)
        .then(respuesta => respuesta.text())
        .then(datos => {
        // La traducción: cambiamos el comodín por la ruta real
        let htmlCorregido = datos.replaceAll("{RAIZ}", RUTA_BASE);
        document.getElementById("contenedor-menu").innerHTML = htmlCorregido;
        const botonMenu = document.querySelector(".boton-menu-movil");
        const menuEnlaces = document.getElementById("menu-enlaces");

        botonMenu.addEventListener("click", () => {
            const menuAberto = botonMenu.getAttribute("aria-expanded") === "true";
            botonMenu.setAttribute("aria-expanded", String(!menuAberto));
            botonMenu.setAttribute("aria-label", menuAberto ? "Abrir menú de navegación" : "Cerrar menú de navegación");
            menuEnlaces.classList.toggle("menu-aberto", !menuAberto);
        });

        menuEnlaces.addEventListener("click", (evento) => {
            if (evento.target.closest("a")) {
                botonMenu.setAttribute("aria-expanded", "false");
                botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
                menuEnlaces.classList.remove("menu-aberto");
            }
        });
    });

    fetch(RUTA_BASE+'pezas/pe.html')
        .then(respuesta => respuesta.text())
        .then(datos => {
        // La traducción: cambiamos el comodín por la ruta real
        let htmlCorregido = datos.replaceAll("{RAIZ}", RUTA_BASE);
        document.getElementById("contenedor-footer").innerHTML = htmlCorregido;
    });

    fetch(RUTA_BASE+'pezas/lateral.html')
        .then(respuesta => respuesta.text())
        .then(datos => {
        // La traducción: cambiamos el comodín por la ruta real
        let htmlCorregido = datos.replaceAll("{RAIZ}", RUTA_BASE);
        document.getElementById("barra-lateral").innerHTML = htmlCorregido;
    });
        



