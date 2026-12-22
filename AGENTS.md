# Instrucciones para agentes de IA (`materiales-prog`)

Este repositorio contiene los apuntes públicos del módulo **Programación (`0485` · 1.º DAW / DAM)** construidos con **Zensical** y desplegados en **GitHub Pages** (`.github/workflows/docs.yml`).

## Reglas editoriales y técnicas del proyecto

1. **Mantenimiento curso a curso:** antes de actualizar la versión de Java LTS (actualmente **Java 25 LTS**), Maven, drivers JDBC, ObjectDB o herramientas de aula, consulta [`MANTENIMIENTO_CURSOS.md`](./MANTENIMIENTO_CURSOS.md).
2. **Estructura de páginas:** `docs/guia/index.md`, cada unidad (`docs/temario/udXX/index.md`) y cada boletín (`docs/ejercicios/udXX.md`) se consolidan en **una sola página** con `hide: [navigation]`. No crear *Temporalización*, *Recuperación* ni *Proyecto de 2ª evaluación* (gestionados en **Aules**).
3. **Figuras interactivas (`docs/assets/udXX/*.html`):** HTML 100 % autocontenido sin CDNs, `anatomy-theme`, `anatomy-resize` + `ResizeObserver`, controles explícitos por clic, botón `▶ Play` (2 s de pausa) y alto contraste claro/oscuro.
4. **Recursos locales:** sin imágenes externas; portadas bibliográficas en `docs/assets/bibliografia/*.svg`.
5. **Control de versiones (SemVer):** sincronizar `VERSION`, `CHANGELOG.md`, `docs/versiones.md`, `docs/index.md` y `copyright` en `zensical.toml`.
6. **Compilación:** verificar siempre con `uvx zensical build --clean` (`No issues found`) antes de hacer commit y push.
