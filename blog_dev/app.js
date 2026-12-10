/**
 * DETRÁS DEL PÍXEL - DATA ENGINE & ADMIN CONTROLLER
 * Autor: Shotslinger
 * Regla de Dominio (Invariante 3): Prohibición absoluta de borrado físico.
 * Las publicaciones jamás se eliminan; únicamente transicionan entre PUBLICADO (Visible) y OCULTO.
 */

const CATEGORIAS_INICIALES = [
    "Programación",
    "Game Design",
    "Arte 3D",
    "Arquitectura Web",
    "Audio"
];

const IMAGENES_CATALOGO = [
    { nombre: "Salto en Unity (Plataformas)", ruta: "assets/portada-salto.png" },
    { nombre: "Modelado y Arte 3D", ruta: "assets/miniatura-arte.png" },
    { nombre: "Diseño de Niveles", ruta: "assets/miniatura-diseno.png" },
    { nombre: "Estación Game Dev (Hero)", ruta: "assets/hero-image.png" },
    { nombre: "Ground Check & Físicas", ruta: "assets/captura-suelo.png" },
    { nombre: "Código y Shaders", ruta: "assets/article1-thumb.png" },
    { nombre: "Escenarios Virtuales", ruta: "assets/article2-thumb.png" },
    { nombre: "Arquitectura y Mapas", ruta: "assets/article3-thumb.png" }
];

const ARTICULOS_INICIALES = [
    {
        id: "salto-perfecto-unity",
        slug: "salto-perfecto-unity",
        titulo: "Cómo programar el salto perfecto para tu personaje en Unity",
        categoria: "Programación",
        fecha: "15 Oct, 2026",
        minutosLectura: 5,
        autor: "Shotslinger",
        imagen: "assets/portada-salto.png",
        estado: "PUBLICADO",
        resumen: "El salto es la mecánica reina de los juegos de plataformas. Un salto rígido arruina el gameplay. Aprende a implementar Ground Check, gravedad dinámica y curvas de respuesta.",
        contenido: [
            { tipo: "p", texto: "El salto es una de las mecánicas más sagradas en cualquier juego de plataformas o acción. Un salto impreciso o que se siente flotante arruina la inmersión de inmediato. En este artículo vamos a programar un salto responsivo en Unity utilizando C# y la física de Rigidbody2D." },
            { tipo: "h2", texto: "1. El problema del salto flotante estándar" },
            { tipo: "p", texto: "Muchos desarrolladores novatos simplemente aplican una fuerza vertical fija cuando el jugador presiona la barra espaciadora. El resultado suele ser un personaje que cae demasiado lento, dando la sensación de estar en la Luna en lugar de un mundo con gravedad real." },
            { tipo: "quote", texto: "Un buen salto no se mide por qué tan alto llega el personaje, sino por qué tan inmediata y precisa es la respuesta al soltar el botón." },
            { tipo: "h2", texto: "2. Implementación de Ground Check confiable" },
            { tipo: "p", texto: "Antes de aplicar cualquier impulso vertical, debemos validar que los pies del avatar están haciendo contacto con una superficie transitable. Usamos Physics2D.OverlapCircle con una máscara de capas:" },
            { tipo: "code", lenguaje: "csharp", codigo: `public class PlayerJump : MonoBehaviour
{
    [SerializeField] private Rigidbody2D rb;
    [SerializeField] private Transform groundCheck;
    [SerializeField] private LayerMask groundLayer;
    [SerializeField] private float jumpForce = 12f;
    [SerializeField] private float fallMultiplier = 2.5f;

    private bool isGrounded;

    void Update()
    {
        isGrounded = Physics2D.OverlapCircle(groundCheck.position, 0.2f, groundLayer);

        if (Input.GetButtonDown("Jump") && isGrounded)
        {
            rb.linearVelocity = new Vector2(rb.linearVelocity.x, jumpForce);
        }

        // Gravedad mejorada: cae más rápido de lo que sube
        if (rb.linearVelocity.y < 0)
        {
            rb.linearVelocity += Vector2.up * Physics2D.gravity.y * (fallMultiplier - 1) * Time.deltaTime;
        }
    }
}` },
            { tipo: "p", texto: "Con esta técnica, al alcanzar el ápice del salto, la gravedad se multiplica permitiendo que la caída sea firme y satisfactoria, emulando la sensación de títulos clásicos como Hollow Knight o Celeste." }
        ]
    },
    {
        id: "mundos-visuales-3d",
        slug: "mundos-visuales-3d",
        titulo: "Mundos Visuales: Del modelado 3D al renderizado PBR",
        categoria: "Arte 3D",
        fecha: "20 Oct, 2026",
        minutosLectura: 6,
        autor: "Shotslinger",
        imagen: "assets/miniatura-arte.png",
        estado: "PUBLICADO",
        resumen: "El pipeline desde el wireframe en Blender hasta el shader PBR final en el motor. Optimización de polígonos, mapas normales y densidad texel.",
        contenido: [
            { tipo: "p", texto: "Crear escenarios cautivadores no se trata de meter millones de polígonos sin control. La clave del arte técnico para videojuegos radica en la optimización del presupuesto poligonal y el aprovechamiento de mapas de normales." },
            { tipo: "h2", texto: "El flujo de High Poly a Low Poly" },
            { tipo: "p", texto: "El flujo estándar consiste en esculpir un modelo con altísimo detalle geométrico y luego hornear su información sobre una malla ligera que correrá a 60 FPS estables." }
        ]
    },
    {
        id: "mapa-diversion-game-design",
        slug: "mapa-diversion-game-design",
        titulo: "El mapa de la diversión: Diseño de niveles y curvas de dificultad",
        categoria: "Game Design",
        fecha: "25 Oct, 2026",
        minutosLectura: 7,
        autor: "Shotslinger",
        imagen: "assets/miniatura-diseno.png",
        estado: "PUBLICADO",
        resumen: "Cómo enseñar mecánicas complejas al jugador sin interrumpirlo con pantallas de texto. El método Ki-shō-ten-ketsu aplicado al diseño de niveles.",
        contenido: [
            { tipo: "p", texto: "Nada corta más el ritmo de un videojuego que un tutorial intrusivo con paredes de texto congelando la acción. Los mejores títulos de la historia enseñan jugando, aprovechando la semiótica visual y el diseño por contrastes." }
        ]
    },
    {
        id: "shaders-disolucion-unity",
        slug: "shaders-disolucion-unity",
        titulo: "Shaders desde cero: Creando el efecto de disolución con Shader Graph",
        categoria: "Programación",
        fecha: "01 Nov, 2026",
        minutosLectura: 8,
        autor: "Shotslinger",
        imagen: "assets/article1-thumb.png",
        estado: "PUBLICADO",
        resumen: "Aprende a crear efectos de desintegración y aparición mágica utilizando ruido de Perlin, mapas de corte y bordes incandescentes en Unity URP.",
        contenido: [
            { tipo: "p", texto: "Los shaders son la herramienta que separa un juego plano de uno visualmente memorable. El efecto de disolución es uno de los más versátiles en la industria." }
        ]
    },
    {
        id: "optimizacion-fisicas-lag",
        slug: "optimizacion-fisicas-lag",
        titulo: "Optimización de físicas en Unity: Cómo evitar el temido lag de FixedUpdate",
        categoria: "Programación",
        fecha: "05 Nov, 2026",
        minutosLectura: 5,
        autor: "Shotslinger",
        imagen: "assets/captura-suelo.png",
        estado: "PUBLICADO",
        resumen: "Diagnóstico y erradicación de cuellos de botella en el motor de físicas. Capas de colisión, raycasts no asignados y NonAlloc queries.",
        contenido: [
            { tipo: "p", texto: "Cuando hay más de 50 enemigos en pantalla o simulaciones con colisión activa, el hilo de físicas puede colapsar tu framerate." }
        ]
    },
    {
        id: "audio-interactivo-fmod",
        slug: "audio-interactivo-fmod",
        titulo: "Audio interactivo: Implementando bandas sonoras dinámicas con FMOD",
        categoria: "Audio",
        fecha: "08 Nov, 2026",
        minutosLectura: 6,
        autor: "Shotslinger",
        imagen: "assets/article2-thumb.png",
        estado: "PUBLICADO",
        resumen: "Cómo componer e integrar música que reaccione al pulso cardíaco del jugador, la cantidad de enemigos cercanos o el estado de combate.",
        contenido: [
            { tipo: "p", texto: "El sonido representa el 50% de la experiencia en un videojuego. La música adaptativa cambia capas instrumentales en tiempo real." }
        ]
    },
    {
        id: "apis-videojuegos-fastapi",
        slug: "apis-videojuegos-fastapi",
        titulo: "Diseño de APIs para Videojuegos: Guardado en la nube con FastAPI y SQLite",
        categoria: "Arquitectura Web",
        fecha: "12 Nov, 2026",
        minutosLectura: 7,
        autor: "Shotslinger",
        imagen: "assets/article3-thumb.png",
        estado: "PUBLICADO",
        resumen: "Conectando un cliente Unity con un backend FastAPI bajo enfoque API-First. Sincronización de inventario, telemetría y tablas de puntuación.",
        contenido: [
            { tipo: "p", texto: "Los juegos modernos no viven aislados. Diseñar un servicio backend bajo API-First garantiza que el inventario y logros puedan sincronizarse de forma segura." }
        ]
    },
    {
        id: "maquinas-estados-ia-enemigos",
        slug: "maquinas-estados-ia-enemigos",
        titulo: "Máquinas de Estados Finitos (FSM) para inteligencia artificial enemiga",
        categoria: "Programación",
        fecha: "16 Nov, 2026",
        minutosLectura: 9,
        autor: "Shotslinger",
        imagen: "assets/hero-image.png",
        estado: "PUBLICADO",
        resumen: "Arquitectura limpia de IA: Patrón State en C# para transicionar entre Patrulla, Persecución, Ataque y Retirada sin bucles anidados infinitos.",
        contenido: [
            { tipo: "p", texto: "Evita los scripts gigantes con decenas de sentencias if-else encadenadas. Las máquinas de estados modulares permiten comportamientos testeables." }
        ]
    },
    {
        id: "game-feel-jugosidad-impacto",
        slug: "game-feel-jugosidad-impacto",
        titulo: "Game Feel y Jugosidad: El arte del impacto, pantallas temblorosas y partículas",
        categoria: "Game Design",
        fecha: "20 Nov, 2026",
        minutosLectura: 6,
        autor: "Shotslinger",
        imagen: "assets/portada-salto.png",
        estado: "PUBLICADO",
        resumen: "Los pequeños detalles que convierten un prototipo aburrido en un juego adictivo: Screen Shake, Hit Stop, interpolación y deformación de sprites.",
        contenido: [
            { tipo: "p", texto: "Un golpe que congela el frame por 3 milisegundos, sacude la cámara y genera chispas se siente poderoso y gratificante." }
        ]
    },
    {
        id: "pipeline-publicacion-indie",
        slug: "pipeline-publicacion-indie",
        titulo: "De la idea al ejecutable: Pipeline de compilación y publicación indie",
        categoria: "Arquitectura Web",
        fecha: "24 Nov, 2026",
        minutosLectura: 8,
        autor: "Shotslinger",
        imagen: "assets/miniatura-arte.png",
        estado: "PUBLICADO",
        resumen: "Integración continua, generación estática de páginas promocionales con Vercel y preparación de builds para distribución global.",
        contenido: [
            { tipo: "p", texto: "Publicar no es el paso final, es un proceso continuo. Automatizar la generación de portafolios estáticos ahorra cientos de horas." }
        ]
    }
];

// -------------------------------------------------------------
// GESTOR DE CATEGORÍAS DINÁMICAS
// -------------------------------------------------------------
function obtenerCategorias() {
    const guardadas = localStorage.getItem("detras_del_pixel_categorias");
    if (guardadas) {
        try {
            const parsed = JSON.parse(guardadas);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch (e) {
            console.error("Error al leer categorías:", e);
        }
    }
    localStorage.setItem("detras_del_pixel_categorias", JSON.stringify(CATEGORIAS_INICIALES));
    return [...CATEGORIAS_INICIALES];
}

function agregarNuevaCategoria(nombreRaw) {
    const nombre = (nombreRaw || "").trim();
    if (!nombre) return { exito: false, mensaje: "El nombre de la categoría no puede estar vacío." };

    const categorias = obtenerCategorias();
    const existe = categorias.some(c => c.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        return { exito: false, mensaje: `La categoría "${nombre}" ya existe.` };
    }

    categorias.push(nombre);
    localStorage.setItem("detras_del_pixel_categorias", JSON.stringify(categorias));
    sincronizarConServidor();
    return { exito: true, categoria: nombre, lista: categorias };
}

// -------------------------------------------------------------
// SINCRONIZACIÓN CON EL SERVIDOR AWS (FASTAPI BACKEND)
// -------------------------------------------------------------
async function sincronizarConServidor() {
    if (window.location.protocol === "file:") return;
    try {
        await fetch("/api/v1/blog-state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                articulos: obtenerArticulos(),
                categorias: obtenerCategorias()
            })
        });
    } catch (e) {
        console.warn("Modo local sin conexión al API:", e);
    }
}

async function cargarEstadoDesdeServidor() {
    if (window.location.protocol === "file:") return;
    try {
        const res = await fetch("/api/v1/blog-state");
        if (!res.ok) return;
        const data = await res.json();
        if (data.initialized && Array.isArray(data.articulos) && data.articulos.length > 0) {
            localStorage.setItem("detras_del_pixel_articulos", JSON.stringify(data.articulos));
            if (Array.isArray(data.categorias) && data.categorias.length > 0) {
                localStorage.setItem("detras_del_pixel_categorias", JSON.stringify(data.categorias));
            }
        } else {
            await sincronizarConServidor();
        }
    } catch (e) {
        console.warn("Usando almacenamiento local:", e);
    }
}

// -------------------------------------------------------------
// GESTOR DE ALMACENAMIENTO DE ARTÍCULOS (SIN BORRADO FÍSICO)
// -------------------------------------------------------------
function obtenerArticulos() {
    const guardados = localStorage.getItem("detras_del_pixel_articulos");
    if (guardados) {
        try {
            const parsed = JSON.parse(guardados);
            return parsed.map(a => ({ ...a, estado: a.estado || "PUBLICADO" }));
        } catch (e) {
            console.error("Error al leer artículos locales:", e);
        }
    }
    localStorage.setItem("detras_del_pixel_articulos", JSON.stringify(ARTICULOS_INICIALES));
    return ARTICULOS_INICIALES;
}

function guardarArticulosLista(lista) {
    localStorage.setItem("detras_del_pixel_articulos", JSON.stringify(lista));
    sincronizarConServidor();
}

function guardarArticulo(nuevoArticulo) {
    const actuales = obtenerArticulos();
    actuales.unshift(nuevoArticulo);
    guardarArticulosLista(actuales);
    // Si el artículo trae una categoría nueva, registrarla automáticamente
    if (nuevoArticulo.categoria) {
        agregarNuevaCategoria(nuevoArticulo.categoria);
    }
}

function alternarEstadoArticulo(id) {
    const actuales = obtenerArticulos();
    const art = actuales.find(a => a.id === id);
    if (art) {
        art.estado = (art.estado === "PUBLICADO") ? "OCULTO" : "PUBLICADO";
        guardarArticulosLista(actuales);
    }
}

// -------------------------------------------------------------
// CONTROLADOR DEL PORTAL PÚBLICO (INDEX.HTML)
// -------------------------------------------------------------
function inicializarHomeBlog() {
    const grid = document.getElementById("grid-articulos");
    const buscador = document.getElementById("buscador-articulos");
    const contenedorFiltros = document.getElementById("contenedor-filtros-categoria");
    const contadorTotal = document.getElementById("contador-articulos");

    if (!grid) return;

    let categoriaActiva = "Todos";
    let terminoBusqueda = "";

    function renderizarBotonesCategoria() {
        if (!contenedorFiltros) return;
        const categorias = obtenerCategorias();
        const todas = ["Todos", ...categorias];
        contenedorFiltros.innerHTML = "";

        todas.forEach(cat => {
            const btn = document.createElement("button");
            btn.className = `filtro-pill ${cat === categoriaActiva ? "activo" : ""}`;
            btn.setAttribute("data-categoria", cat);
            btn.textContent = cat;
            btn.addEventListener("click", () => {
                categoriaActiva = cat;
                renderizarBotonesCategoria();
                renderizarArticulos();
            });
            contenedorFiltros.appendChild(btn);
        });
    }

    function renderizarArticulos() {
        const todos = obtenerArticulos();
        const articulosPublicos = todos.filter(art => (art.estado || "PUBLICADO") === "PUBLICADO");

        grid.innerHTML = "";

        const filtrados = articulosPublicos.filter(art => {
            const coincideCategoria = (categoriaActiva === "Todos") || (art.categoria.toLowerCase() === categoriaActiva.toLowerCase());
            const coincideTexto = art.titulo.toLowerCase().includes(terminoBusqueda) || 
                                  art.resumen.toLowerCase().includes(terminoBusqueda) || 
                                  art.categoria.toLowerCase().includes(terminoBusqueda);
            return coincideCategoria && coincideTexto;
        });

        if (contadorTotal) {
            contadorTotal.textContent = `${filtrados.length} publicaciones disponibles`;
        }

        if (filtrados.length === 0) {
            grid.innerHTML = `
                <div class="sin-resultados">
                    <p class="emoji-aviso">🔍</p>
                    <h3>No hay artículos visibles en esta categoría</h3>
                    <p>Prueba seleccionando otra categoría o limpiando el buscador.</p>
                </div>
            `;
            return;
        }

        filtrados.forEach(art => {
            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-post";
            tarjeta.innerHTML = `
                <a href="articulo.html?id=${encodeURIComponent(art.id)}" class="enlace-post" aria-label="Leer artículo: ${art.titulo}">
                    <div class="imagen-wrapper">
                        <img src="${art.imagen || 'assets/portada-salto.png'}" alt="${art.titulo}" class="miniatura-post" loading="lazy">
                        <span class="badge-categoria">${art.categoria}</span>
                    </div>
                    <div class="cuerpo-post">
                        <div class="meta-linea">
                            <span class="meta-fecha">${art.fecha}</span>
                            <span class="separador">•</span>
                            <span class="meta-tiempo">⏱ ${art.minutosLectura} min</span>
                        </div>
                        <h3 class="post-titulo">${art.titulo}</h3>
                        <p class="post-resumen">${art.resumen}</p>
                        <div class="pie-card">
                            <span class="autor-firma">Por <strong>${art.autor}</strong></span>
                            <span class="btn-leer-mas">LEER ARTÍCULO →</span>
                        </div>
                    </div>
                </a>
            `;
            grid.appendChild(tarjeta);
        });
    }

    if (buscador) {
        buscador.addEventListener("input", (e) => {
            terminoBusqueda = e.target.value.toLowerCase().trim();
            renderizarArticulos();
        });
    }

    renderizarBotonesCategoria();
    renderizarArticulos();
}

// -------------------------------------------------------------
// CONTROLADOR DEL PANEL DE ADMINISTRADOR (ADMIN.HTML)
// -------------------------------------------------------------
function inicializarPanelAdmin() {
    const tablaCuerpo = document.getElementById("admin-tabla-articulos");
    if (!tablaCuerpo) return;

    const contadorTotal = document.getElementById("stat-total");
    const contadorPublicados = document.getElementById("stat-publicados");
    const contadorOcultos = document.getElementById("stat-ocultos");
    const buscadorAdmin = document.getElementById("admin-buscador");
    const listaCategoriasEl = document.getElementById("admin-lista-categorias");
    const formNuevaCat = document.getElementById("form-nueva-categoria");
    const inputNuevaCat = document.getElementById("input-nueva-categoria");

    let filtroTexto = "";

    function renderizarCategoriasAdmin() {
        if (!listaCategoriasEl) return;
        const categorias = obtenerCategorias();
        const todos = obtenerArticulos();

        listaCategoriasEl.innerHTML = "";
        categorias.forEach(cat => {
            const cantidad = todos.filter(a => a.categoria.toLowerCase() === cat.toLowerCase()).length;
            const chip = document.createElement("span");
            chip.className = "chip-categoria-admin";
            chip.innerHTML = `${escapeHtml(cat)} <strong class="chip-count">${cantidad}</strong>`;
            listaCategoriasEl.appendChild(chip);
        });
    }

    function renderizarAdmin() {
        const todos = obtenerArticulos();
        
        const publicados = todos.filter(a => (a.estado || "PUBLICADO") === "PUBLICADO");
        const ocultos = todos.filter(a => a.estado === "OCULTO");

        if (contadorTotal) contadorTotal.textContent = todos.length;
        if (contadorPublicados) contadorPublicados.textContent = publicados.length;
        if (contadorOcultos) contadorOcultos.textContent = ocultos.length;

        renderizarCategoriasAdmin();

        const filtrados = todos.filter(a => 
            a.titulo.toLowerCase().includes(filtroTexto) || 
            a.categoria.toLowerCase().includes(filtroTexto)
        );

        tablaCuerpo.innerHTML = "";

        if (filtrados.length === 0) {
            tablaCuerpo.innerHTML = `
                <tr>
                    <td colspan="6" class="td-vacio">No se encontraron artículos con ese criterio.</td>
                </tr>
            `;
            return;
        }

        filtrados.forEach((art, index) => {
            const esPublicado = (art.estado || "PUBLICADO") === "PUBLICADO";
            const tr = document.createElement("tr");
            tr.className = esPublicado ? "fila-publicada" : "fila-oculta";
            tr.innerHTML = `
                <td class="td-num">#${index + 1}</td>
                <td class="td-articulo">
                    <div class="admin-art-info">
                        <img src="${art.imagen || 'assets/portada-salto.png'}" alt="" class="admin-art-thumb">
                        <div>
                            <strong class="admin-art-titulo">${art.titulo}</strong>
                            <span class="admin-art-id">Slug: <code>${art.id}</code></span>
                        </div>
                    </div>
                </td>
                <td class="td-cat"><span class="admin-pill-cat">${art.categoria}</span></td>
                <td class="td-fecha">${art.fecha}</td>
                <td class="td-estado">
                    <span class="badge-estado ${esPublicado ? 'badge-activo' : 'badge-inactivo'}">
                        ${esPublicado ? '● VISIBLE AL PÚBLICO' : '○ OCULTO'}
                    </span>
                </td>
                <td class="td-acciones">
                    <div class="acciones-grupo">
                        <button class="btn-accion ${esPublicado ? 'btn-ocultar' : 'btn-mostrar'}" onclick="accionAlternar('${art.id}')" title="${esPublicado ? 'Ocultar esta publicación del portal público' : 'Mostrar esta publicación en el portal público'}">
                            ${esPublicado ? '👁️ Ocultar' : '✨ Mostrar al Público'}
                        </button>
                        <a href="articulo.html?id=${encodeURIComponent(art.id)}" target="_blank" class="btn-accion btn-ver" title="Previsualizar lectura">
                            ↗ Ver
                        </a>
                    </div>
                </td>
            `;
            tablaCuerpo.appendChild(tr);
        });
    }

    if (buscadorAdmin) {
        buscadorAdmin.addEventListener("input", (e) => {
            filtroTexto = e.target.value.toLowerCase().trim();
            renderizarAdmin();
        });
    }

    if (formNuevaCat && inputNuevaCat) {
        formNuevaCat.addEventListener("submit", (e) => {
            e.preventDefault();
            const res = agregarNuevaCategoria(inputNuevaCat.value);
            if (!res.exito) {
                alert(res.mensaje);
                return;
            }
            inputNuevaCat.value = "";
            renderizarCategoriasAdmin();
        });
    }

    window.accionAlternar = function(id) {
        alternarEstadoArticulo(id);
        renderizarAdmin();
    };

    renderizarAdmin();
}

// -------------------------------------------------------------
// CONTROLADOR DE LECTURA (ARTICULO.HTML)
// -------------------------------------------------------------
function inicializarVistaArticulo() {
    const contenedorArticulo = document.getElementById("contenedor-articulo");
    if (!contenedorArticulo) return;

    const params = new URLSearchParams(window.location.search);
    const articuloId = params.get("id");

    const articulos = obtenerArticulos();
    const art = articulos.find(a => a.id === articuloId || a.slug === articuloId) || articulos[0];

    document.title = `${art.titulo} // Detrás del Píxel`;

    document.getElementById("art-categoria").textContent = art.categoria;
    document.getElementById("art-titulo").textContent = art.titulo;
    document.getElementById("art-fecha").textContent = art.fecha;
    document.getElementById("art-tiempo").textContent = `⏱ ${art.minutosLectura} min lectura`;
    document.getElementById("art-autor").textContent = art.autor;
    
    const portadaImg = document.getElementById("art-portada");
    if (portadaImg) {
        portadaImg.src = art.imagen || "assets/portada-salto.png";
        portadaImg.alt = art.titulo;
    }

    const contenidoEl = document.getElementById("art-cuerpo-contenido");
    if (contenidoEl) {
        contenidoEl.innerHTML = "";
        
        const introP = document.createElement("p");
        introP.className = "parrafo-destacado";
        introP.textContent = art.resumen;
        contenidoEl.appendChild(introP);

        if (art.contenido && Array.isArray(art.contenido)) {
            art.contenido.forEach(bloque => {
                if (bloque.tipo === "h2") {
                    const h2 = document.createElement("h2");
                    h2.className = "subtitulo-articulo";
                    h2.textContent = bloque.texto;
                    contenidoEl.appendChild(h2);
                } else if (bloque.tipo === "p") {
                    const p = document.createElement("p");
                    p.className = "parrafo-articulo";
                    p.textContent = bloque.texto;
                    contenidoEl.appendChild(p);
                } else if (bloque.tipo === "quote") {
                    const bq = document.createElement("blockquote");
                    bq.className = "cita-articulo";
                    bq.innerHTML = `<p>${bloque.texto}</p>`;
                    contenidoEl.appendChild(bq);
                } else if (bloque.tipo === "code") {
                    const preContainer = document.createElement("div");
                    preContainer.className = "bloque-codigo-contenedor";
                    preContainer.innerHTML = `
                        <div class="codigo-cabecera">
                            <span class="codigo-lenguaje">${bloque.lenguaje || "C#"}</span>
                            <button class="boton-copiar-codigo" onclick="copiarCodigo(this)">Copiar</button>
                        </div>
                        <pre><code class="codigo-fuente">${escapeHtml(bloque.codigo)}</code></pre>
                    `;
                    contenidoEl.appendChild(preContainer);
                }
            });
        }
    }
}

// -------------------------------------------------------------
// CONTROLADOR DEL EDITOR (EDITOR.HTML)
// -------------------------------------------------------------
function inicializarEditor() {
    const form = document.getElementById("form-nueva-publicacion");
    if (!form) return;

    const selectCategoria = document.getElementById("post-categoria");
    const btnNuevaCatEditor = document.getElementById("btn-nueva-cat-inline");
    const boxNuevaCatInline = document.getElementById("box-nueva-cat-inline");
    const inputNuevaCatInline = document.getElementById("input-nueva-cat-inline");
    const btnGuardarCatInline = document.getElementById("btn-guardar-cat-inline");

    const galeriaPresets = document.getElementById("galeria-imagenes-preset");
    const inputArchivoImagen = document.getElementById("post-imagen-archivo");
    const inputUrlImagen = document.getElementById("post-imagen-url");
    const previewImg = document.getElementById("preview-imagen-seleccionada");
    const labelImgActiva = document.getElementById("label-imagen-activa");

    let imagenSeleccionadaActual = IMAGENES_CATALOGO[0].ruta;

    // 1. Poblar selector de categorías dinámicamente
    function poblarSelectCategorias(seleccionada) {
        if (!selectCategoria) return;
        const categorias = obtenerCategorias();
        selectCategoria.innerHTML = "";
        categorias.forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat;
            opt.textContent = cat;
            if (seleccionada && cat.toLowerCase() === seleccionada.toLowerCase()) {
                opt.selected = true;
            }
            selectCategoria.appendChild(opt);
        });
    }

    poblarSelectCategorias();

    // Crear nueva categoría desde el mismo editor
    if (btnNuevaCatEditor && boxNuevaCatInline) {
        btnNuevaCatEditor.addEventListener("click", () => {
            const oculto = boxNuevaCatInline.style.display === "none";
            boxNuevaCatInline.style.display = oculto ? "flex" : "none";
            if (oculto && inputNuevaCatInline) inputNuevaCatInline.focus();
        });
    }

    if (btnGuardarCatInline && inputNuevaCatInline) {
        btnGuardarCatInline.addEventListener("click", () => {
            const res = agregarNuevaCategoria(inputNuevaCatInline.value);
            if (!res.exito) {
                alert(res.mensaje);
                return;
            }
            poblarSelectCategorias(res.categoria);
            inputNuevaCatInline.value = "";
            boxNuevaCatInline.style.display = "none";
        });
    }

    // 2. Selector de Imagen (Galería + Subida de Archivo Local + URL)
    function actualizarPreviewImagen(src, etiqueta) {
        imagenSeleccionadaActual = src;
        if (previewImg) previewImg.src = src;
        if (labelImgActiva) labelImgActiva.textContent = etiqueta || "Imagen personalizada";
    }

    if (galeriaPresets) {
        galeriaPresets.innerHTML = "";
        IMAGENES_CATALOGO.forEach((imgObj, idx) => {
            const item = document.createElement("button");
            item.type = "button";
            item.className = `preset-img-card ${idx === 0 ? "seleccionada" : ""}`;
            item.innerHTML = `
                <img src="${imgObj.ruta}" alt="${imgObj.nombre}">
                <span>${imgObj.nombre}</span>
            `;
            item.addEventListener("click", () => {
                document.querySelectorAll(".preset-img-card").forEach(el => el.classList.remove("seleccionada"));
                item.classList.add("seleccionada");
                if (inputUrlImagen) inputUrlImagen.value = "";
                actualizarPreviewImagen(imgObj.ruta, `Catálogo: ${imgObj.nombre}`);
            });
            galeriaPresets.appendChild(item);
        });
    }

    // Subir imagen desde la computadora del usuario (FileReader Base64)
    if (inputArchivoImagen) {
        inputArchivoImagen.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                document.querySelectorAll(".preset-img-card").forEach(el => el.classList.remove("seleccionada"));
                actualizarPreviewImagen(evt.target.result, `Archivo local: ${file.name}`);
            };
            reader.readAsDataURL(file);
        });
    }

    // Pegar URL de imagen externa
    if (inputUrlImagen) {
        inputUrlImagen.addEventListener("input", (e) => {
            const url = e.target.value.trim();
            if (url) {
                document.querySelectorAll(".preset-img-card").forEach(el => el.classList.remove("seleccionada"));
                actualizarPreviewImagen(url, "URL externa personalizada");
            }
        });
    }

    // 3. Guardar la publicación
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const titulo = document.getElementById("post-titulo").value.trim();
        const categoria = selectCategoria ? selectCategoria.value : "Programación";
        const minutos = parseInt(document.getElementById("post-minutos").value, 10) || 5;
        const resumen = document.getElementById("post-resumen").value.trim();
        const textoContenido = document.getElementById("post-contenido").value.trim();
        const codigo = document.getElementById("post-codigo").value.trim();
        const estadoSeleccionado = document.getElementById("post-estado") ? document.getElementById("post-estado").value : "PUBLICADO";

        if (!titulo || !resumen || !textoContenido) {
            alert("Por favor completa los campos requeridos (Título, Resumen y Contenido).");
            return;
        }

        const slug = titulo.toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '') + "-" + Date.now().toString().slice(-4);

        // Separar párrafos por salto de línea doble
        const parrafos = textoContenido.split(/\n+/).filter(p => p.trim() !== "");
        const bloquesContenido = parrafos.map(p => ({ tipo: "p", texto: p.trim() }));

        if (codigo) {
            bloquesContenido.push({
                tipo: "h2",
                texto: "Implementación en Código"
            });
            bloquesContenido.push({
                tipo: "code",
                lenguaje: "csharp",
                codigo: codigo
            });
        }

        const nuevoPost = {
            id: slug,
            slug: slug,
            titulo: titulo,
            categoria: categoria,
            fecha: new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }),
            minutosLectura: minutos,
            autor: "Shotslinger",
            imagen: imagenSeleccionadaActual || "assets/portada-salto.png",
            estado: estadoSeleccionado,
            resumen: resumen,
            contenido: bloquesContenido
        };

        guardarArticulo(nuevoPost);
        sincronizarConServidor().finally(() => {
            alert(`¡Publicación "${titulo}" registrada con éxito en el servidor!\nYa es visible en shotslinger.it.com desde cualquier dispositivo.`);
            window.location.href = "admin.html";
        });
    });
}

function escapeHtml(text) {
    if (!text) return "";
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function copiarCodigo(btn) {
    const code = btn.closest(".bloque-codigo-contenedor").querySelector("code").innerText;
    navigator.clipboard.writeText(code).then(() => {
        const original = btn.textContent;
        btn.textContent = "¡Copiado!";
        setTimeout(() => btn.textContent = original, 2000);
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    await cargarEstadoDesdeServidor();
    inicializarHomeBlog();
    inicializarPanelAdmin();
    inicializarVistaArticulo();
    inicializarEditor();
});
