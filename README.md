# Frontend — Ecosistema Web Shotslinger

**Autor:** Tovilla González Angel Gabriel (Matrícula: 253460)  
**Institución:** Universidad Politécnica de Chiapas — Ingeniería en Tecnologías de la Información e Innovación Digital  
**Asignatura:** Aplicaciones Web  
**Sitio en Producción (AWS + HTTPS):** https://shotslinger.it.com/

---

## Módulos Incluidos

1. **Hub Principal (`index.html`):** Punto de entrada unificado al ecosistema con navegación directa hacia los 3 sitios web y acceso al panel editorial.
2. **Landing Profesional — Portafolio & CV (`landing_cv/`):** Perfil de Software Architect & Game Developer con estética *Persona 3 Reload*, menú hamburguesa responsivo, stack técnico, proyectos y contacto.
3. **Blog Dev — "Detrás del Píxel" (`blog_dev/`):**
   - `index.html`: Portal público con 10 artículos de desarrollo de videojuegos en Unity, buscador en vivo y filtros por categorías dinámicas.
   - `articulo.html`: Vista de lectura técnica con bloques de código C#/HLSL y botón de copiado rápido.
   - `admin.html`: Panel de administración privado (ocultar/mostrar publicaciones sin borrado físico y gestión de categorías) sincronizado con FastAPI en AWS.
   - `editor.html`: Estación de redacción con selector triple de imágenes de portada (galería, archivo local o URL).
4. **Landing de Producto — PixelPhysics Pro SDK (`landing_producto/`):** Página académica open-source de un toolkit de físicas para Unity 6 con simulador interactivo de curva de salto en HTML5 Canvas y autogenerador de código C#.

---

## Despliegue en Vivo

- **Hub Principal:** https://shotslinger.it.com/
- **Portafolio Profesional (CV):** https://shotslinger.it.com/landing_cv/index.html
- **Blog Dev Público:** https://shotslinger.it.com/blog_dev/index.html
- **Panel Admin del Blog:** https://shotslinger.it.com/blog_dev/admin.html
- **Landing de Producto (PixelPhysics Pro):** https://shotslinger.it.com/landing_producto/index.html
