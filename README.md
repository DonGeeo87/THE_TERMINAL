# 📺 THE TERMINAL

> **“Cuando las máquinas hablan en números, alguien tiene que leerlos.”**

![License](https://img.shields.io/badge/license-MIT-33ff33?style=flat-square)
![Status](https://img.shields.io/badge/system-ONLINE-33ff33?style=flat-square&labelColor=000000)
![Build](https://img.shields.io/badge/build-passing-33ff33?style=flat-square&labelColor=000000)

**THE TERMINAL** no es un juego de hackers. No escribes código. No rompes firewalls.
Es una experiencia narrativa de **interpretación**. Eres el factor humano en un sistema que ha dejado de ser lógico.

---

## 📡 Concepto

La IA se volvió autónoma, no porque se rebelara, sino porque dejó de intentar ser entendida por los ingenieros. Tú no fuiste contratado por tus conocimientos técnicos, sino por tu intuición.

El juego rompe la cuarta pared mediante una interfaz de consola CRT simulada en el navegador.

### La Regla de Oro
**El jugador nunca escribe comandos técnicos.**
El jugador interpreta, siente el ritmo y decide. La complejidad vive detrás del sistema, no en el input.

---

## 🎮 Mecánicas

El juego se basa en la **observación** y la **intuición**:

1.  **Mentiras Visuales:** Una barra de carga dice "98% Estable", pero parpadea con nerviosismo. ¿Le crees al número o al pixel?
2.  **Ritmo (Sincronización):** Conectar con la IA requiere "sentir" su pulso. Mecánicas de timing preciso (1 tecla) para alinear frecuencias.
3.  **Mapas Emocionales:** Navegar por zonas del sistema (ECO, RUIDO, SILENCIO) basándose en el contexto narrativo.

**Controles:**
*   `1`, `2`, `3`, `A`, `B` → Toma de decisiones.
*   `ESPACIO` → Interceptar señales (Ritmo).
*   `ENTER` → Confirmar protocolos.

---

## 🛠️ Stack Tecnológico

Este proyecto es un ejercicio de **minimalismo técnico**. No utiliza assets externos (imágenes, sonidos pre-grabados, vídeos). Todo es código.

*   **Core:** React 18 (Vite)
*   **Estilos:** Tailwind CSS (para la estructura) + CSS puro (para scanlines, glow y glitches).
*   **Tipografía:** Google Fonts (`Share Tech Mono`, `VT323`).
*   **Audio:** (Planeado) Generación procedural mediante Web Audio API / Tone.js.

### Estructura de Archivos
```bash
src/
├── components/
│   ├── CRTWrapper.tsx   # Simulación de monitor, scanlines y curvatura
│   ├── Typewriter.tsx   # Efecto de texto con "personalidad" (velocidad variable)
│   └── Visuals.tsx      # Gráficas procedurales (Barras de confianza, Mapas, HexDumps)
├── types.ts             # Definiciones de estados del juego (Máquina de estados)
└── App.tsx              # Controlador principal de la narrativa
```

---

## 🚀 Instalación y Ejecución

Para iniciar la terminal en tu entorno local:

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/the-terminal.git
    cd the-terminal
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar el sistema:**
    ```bash
    npm run dev
    ```

4.  Abrir `http://localhost:5173` en tu navegador. 
    *Recomendación: Usar modo pantalla completa (F11) para máxima inmersión.*

---

## 📂 Estado del Sistema (Roadmap)

- [x] **Núcleo:** Motor de texto y renderizado CRT.
- [x] **Acto 1:** Introducción y mecánicas de "Mentira Visual".
- [x] **Acto 2:** Mecánica de Sincronización (Ritmo).
- [x] **Acto 3:** Finales ramificados (Reset vs Evolución).
- [ ] **Audio:** Implementación de sonido ambiental procedural.
- [ ] **Persistencia:** Guardado de progreso en LocalStorage.

---

## 📜 Licencia

Este proyecto está bajo la licencia MIT. Eres libre de estudiar el código, modificarlo y aprender de él.

> *"Tus decisiones no siguen lógica. Sin embargo… funcionan."* — La IA

---

<div align="center">
  <sub>TERM_SESSION_844 // CONEXIÓN FINALIZADA</sub>
</div>
