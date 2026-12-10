/**
 * PIXELPHYSICS PRO - SIMULADOR INTERACTIVO DE SALTO & CONTROLADOR DE PRODUCTO
 * Autor: Shotslinger
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Menú Hamburguesa Móvil
    const botonMenu = document.getElementById("boton-menu");
    const menuEnlaces = document.getElementById("menu-enlaces");

    if (botonMenu && menuEnlaces) {
        botonMenu.addEventListener("click", () => {
            const expandido = botonMenu.getAttribute("aria-expanded") === "true";
            botonMenu.setAttribute("aria-expanded", !expandido);
            menuEnlaces.classList.toggle("abierto");
        });

        menuEnlaces.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                botonMenu.setAttribute("aria-expanded", "false");
                menuEnlaces.classList.remove("abierto");
            });
        });
    }

    // 2. Simulador Interactivo de Curva de Salto en Canvas + Generador C#
    const sliderJump = document.getElementById("input-jump-force");
    const sliderFall = document.getElementById("input-fall-mult");
    const sliderCoyote = document.getElementById("input-coyote");
    const sliderBuffer = document.getElementById("input-buffer");

    const valJump = document.getElementById("val-jump-force");
    const valFall = document.getElementById("val-fall-mult");
    const valCoyote = document.getElementById("val-coyote");
    const valBuffer = document.getElementById("val-buffer");

    const canvas = document.getElementById("canvas-salto");
    const codigoVivo = document.getElementById("codigo-cs-vivo");
    const btnSimular = document.getElementById("btn-disparar-salto");
    const btnCopiar = document.getElementById("btn-copiar-config");
    const botonesPreset = document.querySelectorAll(".btn-preset-sim");

    let animFrameId = null;
    let progresoAnim = 1; // 0 a 1

    function calcularPuntosTrayectoria(jumpForce, fallMult) {
        const puntos = [];
        const gBase = 28; // Gravedad base simulada
        let y = 0;
        let vy = jumpForce * 8;
        const dt = 0.025;

        for (let t = 0; t <= 100; t++) {
            const xNorm = t / 100;
            puntos.push({ x: xNorm, y: Math.max(0, y) });

            const gravedadActual = (vy > 0) ? gBase : gBase * fallMult;
            vy -= gravedadActual * dt * 5;
            y += vy * dt;

            if (t > 10 && y <= 0) {
                puntos.push({ x: (t + 1) / 100, y: 0 });
                break;
            }
        }
        return puntos;
    }

    function dibujarCanvas(progresoJugador = 1) {
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;

        const jumpForce = parseFloat(sliderJump.value);
        const fallMult = parseFloat(sliderFall.value);
        const coyoteMs = parseInt(sliderCoyote.value, 10);
        const bufferMs = parseInt(sliderBuffer.value, 10);

        // Actualizar etiquetas
        if (valJump) valJump.textContent = `${jumpForce.toFixed(1)} u/s`;
        if (valFall) valFall.textContent = `${fallMult.toFixed(1)}x`;
        if (valCoyote) valCoyote.textContent = `${coyoteMs} ms`;
        if (valBuffer) valBuffer.textContent = `${bufferMs} ms`;

        // Limpiar fondo
        ctx.clearRect(0, 0, w, h);

        // Rejilla sutil en el canvas
        ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 35) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h);
            ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += 35) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(w, gy);
            ctx.stroke();
        }

        // Suelo (Ground Layer)
        const sueloY = h - 28;
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, sueloY);
        ctx.lineTo(w - 20, sueloY);
        ctx.stroke();

        // Zona de Coyote Time en el borde de despegue
        const coyoteWidth = (coyoteMs / 250) * 55;
        if (coyoteWidth > 0) {
            ctx.fillStyle = "rgba(252, 238, 10, 0.22)";
            ctx.fillRect(40, sueloY - 6, coyoteWidth, 6);
        }

        // Calcular y trazar parábola
        const puntos = calcularPuntosTrayectoria(jumpForce, fallMult);
        const startX = 45;
        const usableW = w - 90;

        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 3;
        ctx.beginPath();

        let maxAlturaY = sueloY;
        let maxAlturaX = startX;

        puntos.forEach((pt, idx) => {
            const px = startX + (idx / Math.max(1, puntos.length - 1)) * usableW;
            const py = Math.max(18, sueloY - pt.y * 0.9);
            if (py < maxAlturaY) {
                maxAlturaY = py;
                maxAlturaX = px;
            }
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Línea punteada en el Ápice (Apex) donde entra el Fall Multiplier
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "rgba(252, 238, 10, 0.6)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(maxAlturaX, maxAlturaY);
        ctx.lineTo(maxAlturaX, sueloY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "#fcee0a";
        ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillText(`APEX (Caída ${fallMult.toFixed(1)}x)`, Math.min(w - 135, Math.max(25, maxAlturaX - 45)), Math.max(14, maxAlturaY - 8));

        // Dibujar el avatar del jugador en la posición actual de la simulación
        const idxJugador = Math.min(puntos.length - 1, Math.floor(progresoJugador * (puntos.length - 1)));
        const ptJ = puntos[idxJugador];
        const jX = startX + (idxJugador / Math.max(1, puntos.length - 1)) * usableW;
        const jY = Math.max(18, sueloY - ptJ.y * 0.9);

        ctx.fillStyle = "#00f0ff";
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(jX, jY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Actualizar código C# autogenerado
        if (codigoVivo) {
            codigoVivo.textContent = `[CreateAssetMenu(menuName = "PixelPhysics/JumpProfile")]
public class JumpProfileSO : ScriptableObject
{
    [Header("Apex Jump Settings")]
    public float jumpForce = ${jumpForce.toFixed(1)}f;
    public float fallGravityMultiplier = ${fallMult.toFixed(1)}f;

    [Header("Frame-Perfect Assists")]
    public float coyoteTimeSeconds = ${(coyoteMs / 1000).toFixed(3)}f;
    public float jumpBufferSeconds = ${(bufferMs / 1000).toFixed(3)}f;
    public bool useNonAllocPhysics = true;
}`;
        }
    }

    function dispararAnimacionSalto() {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        progresoAnim = 0;

        function step() {
            progresoAnim += 0.022;
            if (progresoAnim >= 1) {
                progresoAnim = 1;
                dibujarCanvas(1);
                return;
            }
            dibujarCanvas(progresoAnim);
            animFrameId = requestAnimationFrame(step);
        }
        animFrameId = requestAnimationFrame(step);
    }

    [sliderJump, sliderFall, sliderCoyote, sliderBuffer].forEach(sl => {
        if (sl) {
            sl.addEventListener("input", () => dibujarCanvas(1));
        }
    });

    if (btnSimular) {
        btnSimular.addEventListener("click", dispararAnimacionSalto);
    }

    // Presets famosos
    const PRESETS = {
        celeste: { jump: 15.5, fall: 3.4, coyote: 110, buffer: 140 },
        hollow: { jump: 14.0, fall: 2.6, coyote: 90, buffer: 120 },
        pesado: { jump: 10.5, fall: 4.2, coyote: 60, buffer: 80 }
    };

    botonesPreset.forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-preset");
            const cfg = PRESETS[key];
            if (!cfg) return;
            sliderJump.value = cfg.jump;
            sliderFall.value = cfg.fall;
            sliderCoyote.value = cfg.coyote;
            sliderBuffer.value = cfg.buffer;
            dispararAnimacionSalto();
        });
    });

    if (btnCopiar && codigoVivo) {
        btnCopiar.addEventListener("click", () => {
            navigator.clipboard.writeText(codigoVivo.textContent).then(() => {
                const orig = btnCopiar.textContent;
                btnCopiar.textContent = "¡Script C# Copiado!";
                setTimeout(() => btnCopiar.textContent = orig, 2000);
            });
        });
    }

    // Dibujo inicial
    dibujarCanvas(1);
});

// 3. Modal de Descarga Open Source / Académica
function seleccionarPlan(nombreRecurso) {
    const modal = document.getElementById("modal-compra");
    const titulo = document.getElementById("modal-titulo-plan");
    if (modal && titulo) {
        titulo.textContent = nombreRecurso;
        modal.style.display = "flex";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modal-compra");
    const btnCerrar = document.getElementById("btn-cerrar-modal");
    const btnConfirmar = document.getElementById("btn-confirmar-descarga");

    if (btnCerrar && modal) {
        btnCerrar.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if (btnConfirmar && modal) {
        btnConfirmar.addEventListener("click", () => {
            alert("¡Descarga iniciada!\nRecurso: PixelPhysics_Pro_v2.4_Academic.unitypackage\nLicencia: Open Source Educativo (UP Chiapas).");
            modal.style.display = "none";
        });
    }
});
