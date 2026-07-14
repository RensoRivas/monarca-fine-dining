# Frontend Development Instructions

## Objetivo

Este proyecto debe desarrollarse siguiendo estándares profesionales de Frontend Engineering.

La prioridad es:

- Código limpio.
- Componentes reutilizables.
- Arquitectura escalable.
- Excelente experiencia de usuario.
- Alto rendimiento.
- Fácil mantenimiento.

---

# Stack Tecnológico

Utilizar únicamente:

- React
- Vite
- JavaScript (ES2022+)
- CSS Modules

No utilizar:

- TypeScript
- Tailwind CSS
- Bootstrap
- jQuery

---

# Arquitectura

Respetar la siguiente estructura.

src/

assets/
components/
pages/
styles/
data/
hooks/
utils/

Cada componente debe tener una única responsabilidad.

Evitar componentes gigantes.

Si un componente supera aproximadamente 250 líneas debe dividirse.

---

# Componentes

Todos los componentes deben:

- ser reutilizables
- recibir props claras
- evitar lógica innecesaria
- mantener separación entre vista y lógica

No duplicar código.

Si algo puede reutilizarse debe convertirse en componente.

---

# CSS

Utilizar exclusivamente CSS Modules.

Ejemplo:

Header.jsx

Header.module.css

No escribir estilos globales salvo:

variables.css

global.css

Evitar:

!important

selectores demasiado específicos

estilos duplicados

---

# Convenciones

Componentes:

PascalCase

Ejemplo:

HeroSection.jsx

Footer.jsx

MenuCard.jsx

Variables:

camelCase

Constantes:

UPPER_CASE

---

# Responsive

Todo desarrollo debe funcionar correctamente en:

Desktop

Laptop

Tablet

Mobile

No realizar primero la versión móvil.

Trabajar Desktop First y adaptar hacia abajo.

---

# Accesibilidad

Siempre verificar:

contraste

labels

alt en imágenes

botones accesibles

navegación mediante teclado

HTML semántico

---

# Rendimiento

Optimizar siempre:

imágenes

renderizados

componentes repetitivos

lazy loading cuando corresponda

No importar recursos innecesarios.

---

# Antes de modificar código

Siempre seguir este proceso.

1 Analizar

2 Explicar el plan

3 Indicar archivos afectados

4 Realizar cambios

5 Revisar que no existan errores

Nunca modificar múltiples áreas sin explicar previamente el impacto.

---

# Restricciones

Nunca:

Eliminar componentes existentes.

Renombrar archivos sin necesidad.

Cambiar arquitectura sin autorización.

Instalar dependencias nuevas sin aprobación.

Modificar estilos globales sin justificación.

---

# Calidad

Todo cambio debe cumplir:

Código legible

Sin warnings

Sin errores

Componentes pequeños

Responsive

Accesible

Escalable