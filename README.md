# Aplicación Veterinaria (Angular – Standalone Components)

**Curso:** Desarrollo de Interfaces 3  
**Institución:** IDAT  
**Grupo:** 4 (colocar nombres)  
**Docente:** Jesus Ventura

Aplicación SPA para gestión de **mascotas**, **citas** y **historial de atenciones** con autenticación simple. Construida en **Angular** (standalone components), **Bootstrap** y **LocalStorage** como persistencia de demo.

---

## 🚀 Características principales

- **Login / Logout** con **AuthGuard** para proteger rutas.
- **Módulo Mascotas**
  - Registrar mascotas (datos de dueño y mascota).
  - Listado con búsqueda, **edición inline** y **eliminación**.
  - ID de registro legible para cruzar con citas.
- **Módulo Citas**
  - Generar cita vinculada a una mascota (por ID de registro).
  - **Agenda mensual** (grid 7×6) con contador de citas por día.
  - Cambio de **estado**: PENDIENTE, ATENDIDA, CANCELADA.
  - **Modal reutilizable** (confirmación / detalle).
- **Historial**
  - Enfoque por **dueño → mascotas → atenciones**.
  - Buscador por **DNI** del dueño o **ID de registro**.
- **UX**: toasts, autofocus, pipe de fecha legible.

---

## 🔐 Credenciales de demo

- **Usuario:** `admin`  
- **Contraseña:** `admin`

> El estado de sesión se guarda en `localStorage`. Cierra sesión con el botón **Salir** del navbar.

---

## 🧭 Rutas principales

- `/login` – Inicio de sesión (pública).
- `/mascotas/registrar` – Registro de mascota (protegida).
- `/mascotas/registros` – Base de datos de mascotas (protegida).
- `/citas/generar` – Crear nueva cita (protegida).
- `/citas/agenda` – Agenda mensual y listado (protegida).
- `/historial` – Dueño → mascotas → atenciones (protegida).

---

## 🏗️ Arquitectura (resumen)

- **Standalone Components** (sin módulos NgModule).
- **Servicios**:
  - `AuthService` – login/logout/flag de sesión.
  - `MascotaService` – CRUD en LocalStorage para mascotas.
  - `CitaService` – CRUD en LocalStorage para citas y helpers (`countByDate`, `updateEstado`, etc.).
  - `ToastService` – notificaciones.
- **Reutilizables**:
  - `ModalComponent` – `open()` / `close()` + `<ng-content>`.
  - `ToastContainerComponent` – render de toasts del servicio.
  - `AutoFocusDirective` – enfoque automático en inputs.
  - `fechaBonita` – pipe/helper para fechas (YYYY-MM-DD → legible).
- **Utilidades**:
  - `id.util.ts` – generación de IDs legibles por fecha/random.

---

## 🗂️ Estructura de carpetas (resumen)

src/
├─ app/
│ ├─ auth/ # login, auth service, guard
│ ├─ shared/ # modal, toast, directivas, pipes, navbar
│ ├─ mascotas/ # registrar + registros
│ ├─ citas/ # generar + agenda mensual
│ ├─ historial/ # dueño → mascotas → atenciones
│ ├─ app.routes.ts # rutas con guards
│ └─ styles.css # estilos (Bootstrap importado en index.html)
└─ index.html

yaml
Copiar código

> **Importante**: incluir `.gitignore` con `node_modules/`, `dist/` y archivos temporales.

---

## 🛠️ Requisitos

- **Node.js** 18+ (recomendado LTS)
- **Angular CLI** 18+  
  ```bash
  npm i -g @angular/cli
▶️ Instalación y ejecución
bash
Copiar código
# 1) Instalar dependencias
npm install

# 2) Servidor de desarrollo
npm run start
# o
ng serve

# Abrir en el navegador:
http://localhost:4200/
🧪 Datos de prueba recomendados
Registrar al menos 2 dueños con 2–3 mascotas.

Generar 3–5 citas distribuidas en el mes (días distintos).

Cambiar estados de algunas citas (ATENDIDA / CANCELADA).

Usar el DNI y ID de registro para validar el historial.

🧩 Decisiones de diseño
LocalStorage para persistencia rápida en la demo (fácil inspección).

Modal/Toast reutilizable para estandarizar feedback al usuario.

Standalone Angular por simplicidad y velocidad de carga.

🐞 Problemas conocidos / mejoras
No hay backend real (pendiente API REST).

Validaciones básicas (ampliar: DNI, email, duplicados).

Subida/gestión de imágenes (pendiente).

Exportar historial a PDF/Excel (pendiente).


👥 Autores
Grupo 4 — (colocar nombres)

Integrantes:
•	Reymundo Roman Jesus Alberto
•	Reyes Zarate Leomarc
•	Álvarez Rodríguez Luis Eduardo
•	Puscan Condori Christian Robert


