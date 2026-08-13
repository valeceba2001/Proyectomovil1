# Portafolio Móvil 
 
Aplicación móvil desarrollada con **React Native** y **Expo** que funciona como un
portafolio profesional interactivo. Permite navegar entre un resumen del perfil,
una lista de proyectos y el detalle de cada uno. Los datos se manejan localmente
mediante el estado de la aplicación (sin conexión a bases de datos externas).
 
## Características
 
- Pantalla de **Inicio** tipo dashboard: perfil con foto, saludo, menú de accesos y habilidades.
- Pantalla de **Proyectos**: cuadrícula desplazable de tarjetas con `FlatList`.
- Pantalla de **Detalles**: vista ampliada de cada proyecto con sus tecnologías.
- Navegación fluida combinando **Stack** y **Tabs** (React Navigation).
- Interfaz responsiva construida con **Flexbox** y paleta de colores pastel.
- Datos "quemados" en el código, gestionados con el Hook `useState`.
## Tecnologías
 
- React Native
- Expo
- React Navigation (Native Stack + Bottom Tabs)
- JavaScript (Hooks: `useState`)
## Estructura del proyecto
 
```
PROYECTO_MOVIL/
├── App.js                  # Configuración de la navegación (Stack + Tabs)
├── theme.js                # Paleta de colores centralizada
├── data/
│   └── datos.js            # Datos locales: perfil y proyectos
└── screens/
    ├── HomeScreen.js       # Pantalla de Inicio
    ├── ProjectsScreen.js   # Lista de proyectos (FlatList)
    └── DetailsScreen.js    # Detalle de un proyecto
```
 
##  Cómo ejecutar
 
1. Clonar el repositorio:
```bash
   git clone https://github.com/valeceba2001/Proyectomovil1.git
   cd PROYECTO_MOVIL
```
2. Instalar las dependencias:
```bash
   npm install
```
3. Iniciar el proyecto:
```bash
   npx expo start
```
4. Escanear el código QR con la app **Expo Go** (Android / iOS).
## Estrategia de ramas (Git)

## Capturas
![captura1](assets/captura1.jpg)
![captura2](assets/captura2.jpg)
![captura3](assets/captura3.jpg)
![captura4](assets/captura4.jpg)

 
El desarrollo se realizó de forma incremental, una rama por funcionalidad,
con commits descriptivos a lo largo del proceso:
 
- `feature/navegacion` — configuración de la navegación.
- `feature/datos` — datos locales de perfil y proyectos.
- `feature/pantalla-inicio` — pantalla de Inicio.
- `feature/pantalla-proyectos` — lista de proyectos.
- `feature/pantalla-detalles` — vista de detalle.
- `feature/estilos` — diseño e interfaz (UI/UX).
- `docs/readme` — documentación.
Cada rama se integró a `main` una vez finalizada.
 
## Autora
 
**Valeria Ceba Segura** — Proyecto para el curso de Dispositivos Móviles (FUNDATEC).