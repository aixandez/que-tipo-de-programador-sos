# ¿Qué tipo de programador sos? — Devtype

**Un test interactivo y recreativo para descubrir qué perfil de programación te representa.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

## Demo

La versión publicada está disponible en GitHub Pages:

**[Probar ¿Qué tipo de programador sos?](https://aixandez.github.io/que-tipo-de-programador-sos/)**

## Descripción

Devtype es una aplicación web estática en español que propone 15 situaciones relacionadas con la programación, el trabajo en equipo y la resolución de problemas. Al terminar, calcula cuál de ocho perfiles posibles se ajusta más a las respuestas y muestra una descripción, fortalezas y una frase característica.

El proyecto está hecho con HTML, CSS y JavaScript vanilla, sin frameworks ni proceso de compilación. Su diseño responsive usa una estética colorida inspirada en videojuegos pixel art. El test es recreativo: no evalúa conocimientos técnicos ni predice el desempeño profesional.

## Características principales

### Experiencia del test

- Pantalla de bienvenida con campo opcional para ingresar un nombre o apodo.
- 15 preguntas de opción múltiple, organizadas por tema.
- Indicador de progreso y navegación entre preguntas.
- Posibilidad de volver a una pregunta y cambiar la respuesta.
- Cálculo del perfil con un sistema de puntuación y desempate según las respuestas.
- Opción para compartir el resultado con las herramientas del navegador o copiar el texto.
- Opción para volver a jugar.

### Interfaz

- Diseño responsive para pantallas pequeñas y grandes.
- Fondo ilustrado en SVG y estilo visual inspirado en pixel art.
- Animaciones y transiciones CSS, con soporte para `prefers-reduced-motion`.
- Fuente Nunito cargada desde Google Fonts.

### Guardado de resultados

Al mostrar el resultado, la aplicación intenta enviar el nombre o apodo y el perfil a Supabase. El test puede seguir usándose si el guardado falla; los errores se informan en la consola del navegador. Para que esta función opere, se necesita conexión a internet y que el proyecto de Supabase esté disponible.

## Perfiles posibles

| Perfil | Enfoque |
| --- | --- |
| El arquitecto | Planificación, organización y visión global. |
| El detective del código | Análisis, observación y búsqueda de errores. |
| El creativo | Imaginación, originalidad y sensibilidad visual. |
| El perfeccionista | Atención al detalle y calidad. |
| El improvisador | Experimentación, iniciativa y adaptación. |
| El estratega | Priorización y toma de decisiones. |
| El todoterreno | Flexibilidad y curiosidad por distintas áreas. |
| El innovador | Pensamiento lateral y soluciones alternativas. |

## Tecnologías

| Categoría | Tecnología |
| --- | --- |
| Estructura | HTML5 |
| Estilos | CSS3, Flexbox, Grid y media queries |
| Interactividad | JavaScript vanilla |
| Tipografía | Google Fonts (Nunito) |
| Ilustración | SVG |
| Persistencia de resultados | Supabase REST API |
| Control de versiones | Git y GitHub |

## Estructura del proyecto

```text
que-tipo-de-programador-sos/
├── index.html          # Estructura y contenido de las pantallas
├── assets/
│   └── pixel-park.svg  # Ilustración de fondo
├── css/
│   └── styles.css      # Estilos, animaciones y diseño responsive
├── js/
│   ├── questions.js    # Preguntas, opciones y puntuaciones
│   ├── results.js      # Perfiles, descripciones y fortalezas
│   ├── supabase.js     # Envío de resultados a Supabase
│   └── quiz.js         # Navegación, cálculo y acción de compartir
└── README.md
```

## Ejecución local

No necesitás instalar dependencias ni usar un gestor de paquetes.

### 1. Clonar el repositorio

```bash
git clone https://github.com/aixandez/que-tipo-de-programador-sos.git
cd que-tipo-de-programador-sos
```

### 2. Iniciar un servidor local

Podés abrir `index.html` directamente en el navegador. Para probar mejor las funciones del navegador, como compartir o copiar el resultado, se recomienda usar un servidor local. Por ejemplo, con Python:

```bash
python -m http.server 5500
```

Después, abrí [http://localhost:5500](http://localhost:5500) en el navegador.

También podés usar la extensión Live Server de Visual Studio Code.

## Uso

1. Ingresá un nombre o apodo, si querés personalizar el saludo.
2. Respondé las 15 preguntas eligiendo la opción que más te represente.
3. Revisá tu perfil, sus fortalezas y su frase característica.
4. Compartí el resultado o volvé a jugar.

## Nota

Este test es únicamente para entretenimiento y reflexión personal. El resultado no es una evaluación de habilidades, no mide conocimientos y no limita lo que podés aprender.

## Contacto

- **Email:** [fernandezaixagiovanna@gmail.com](mailto:fernandezaixagiovanna@gmail.com)
- **LinkedIn:** [Aixa Giovanna Fernández](https://www.linkedin.com/in/aixagiofernandez/)
- **GitHub:** [aixandez](https://github.com/aixandez)
