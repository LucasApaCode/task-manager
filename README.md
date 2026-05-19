# TaskFlow

Aplicación web para registrar y gestionar tareas internas de un equipo.

## Características

- Registrar tareas con nombre, descripción, responsable y estado
- Listar todas las tareas creadas
- Cambiar el estado de cada tarea: pendiente, en proceso, finalizada
- Validación que impide crear tareas sin nombre

---

## Tecnologías utilizadas

- **React** — librería principal para la construcción de la interfaz
- **Vite** — herramienta de desarrollo y bundling
- **Tailwind CSS** — estilos utilitarios
- **JavaScript (ES6+)**

---

## Instrucciones para ejecutar

**Requisitos previos:** tener instalado Node.js (v18 o superior) y npm.

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Luego abrir el navegador en `http://localhost:5173`.

---

## Estructura del proyecto

```
src/
├── components/
│   ├── TaskForm.jsx    # Formulario para crear tareas con validación
│   ├── TaskList.jsx    # Lista de tareas con mensaje de estado vacío
│   └── TaskCard.jsx    # Tarjeta individual con selector de estado
├── App.jsx             # Estado global y handlers principales
└── index.css           # Estilos globales y clases de componentes
```

---

## Decisiones técnicas

- **useState** para el manejo del estado — la aplicación es simple y no requiere una solución más compleja como seria usar Redux.
- **Estado en App.jsx** — las tareas viven en el componente raíz y se pasan hacia abajo mediante props, siguiendo el patrón _lifting state up_ de React.
- **crypto.randomUUID()** para generar identificadores únicos por tarea, sin dependencias externas.
- **Sin backend** — los datos se almacenan en memoria durante la sesión. Al recargar la página las tareas se pierden, lo cual es una limitación conocida de esta versión.
