# 🐾 Veterinaria App — Gestión de Mascotas y Citas

Aplicación web desarrollada con **Angular 20** para administrar mascotas, citas veterinarias e historial clínico.  
Incluye arquitectura modular, componentes standalone, pipe personalizado, directiva, y carga de datos en memoria (LocalStorage).

---

## 🧩 1. Arquitectura del Proyecto

Estructura principal:

src/
├─ app/
│ ├─ core/ # Servicios globales
│ ├─ shared/ # Componentes, pipes y directivas reutilizables
│ │ ├─ components/navbar/ # Menú principal
│ │ ├─ directives/ # Directiva 'Resaltar'
│ │ └─ pipes/ # Pipe 'FechaBonita'
│ ├─ mascotas/ # Módulo Mascotas
│ ├─ citas/ # Módulo Citas
│ └─ historial/ # Módulo Historial
│
├─ assets/ # Imágenes y evidencias
└─ styles.css # Estilos globales



---

## 🧠 2. Funcionalidades

| Módulo      | Descripción                                                                 |
|--------------|------------------------------------------------------------------------------|
| 🐶 **Mascotas** | Registro, listado y eliminación de mascotas. |
| 📅 **Citas**     | Registro de citas, vista de agenda y eliminación. Resalta las citas del día actual. |
| 📘 **Historial** | Muestra intervenciones médicas y desparasitaciones registradas. |

---

## 🧱 3. Tecnologías utilizadas

- **Angular 20** (standalone components)
- **TypeScript** (POO, interfaces, tipado fuerte)
- **Bootstrap 5.3** (UI responsiva)
- **LocalStorage API** (persistencia en memoria)
- **Pipes y Directivas personalizadas**

---

## 🧩 4. Componentes personalizados

### 🪄 Pipe — `FechaBonitaPipe`
Formatea fechas ISO a formato legible:
> `2025-10-16` → `16 de octubre de 2025`

Código:
```typescript
{{ cita.fecha | fechaBonita }}


✨ Directiva — ResaltarDirective

Resalta visualmente las citas del día actual:

<div [appResaltar]="c.fecha">...</div>


🔸 Fondo amarillo suave
🔸 Animación de parpadeo
🔸 Borde lateral y sombra sutil

🧩 5. Capturas de ejecución

📸 Evidencias visuales de ejecución del sistema:

Navbar funcional con menú desplegable para citas.

Lista de mascotas cargadas automáticamente.

Agenda de citas con pipe y directiva aplicada.

Historial clínico de ejemplo.


![Inicio](src/assets/inicio.png)
![Mascotas](src/assets/mascotas.png)
![Citas](src/assets/citas.png)
![Historial](src/assets/historial.png)
