// Perfiles posibles del juego. El tono es humorístico y orientativo.
const profiles = {
  arquitecto: {
    title:"El arquitecto", symbol:"⌘",
    description:"Antes de escribir una sola línea, ya estás imaginando cómo se conectan todas las piezas. Te gusta entender el panorama completo, pensar en la estructura y construir sobre bases sólidas. Para vos, improvisar está bien... siempre que haya un plan B documentado.",
    strengths:"Visión global, organización y planificación.",
    quote:"«Primero diseñamos la solución. Después vemos dónde va cada punto y coma.»"
  },
  detective: {
    title:"El detective del código", symbol:"⌕",
    description:"Un error no es un obstáculo: es un misterio personal que necesitás resolver. Observás detalles, buscás patrones y no te conformás con tapar el problema. Querés encontrar la causa real, aunque eso implique abrir 27 pestañas y leer un hilo de 2014.",
    strengths:"Observación, análisis y perseverancia.",
    quote:"«No es un bug. Es una pista que todavía no interpreté.»"
  },
  creativo: {
    title:"El creativo", symbol:"✳",
    description:"Tenés ideas constantemente y te entusiasma transformar conceptos en experiencias. Te importa que las cosas no solo funcionen, sino que también tengan personalidad. A veces empezás con una idea pequeña y terminás imaginando una aplicación completamente nueva.",
    strengths:"Imaginación, sensibilidad visual y originalidad.",
    quote:"«¿Y si además le agregamos una animación?»"
  },
  perfeccionista: {
    title:"El perfeccionista", symbol:"◇",
    description:"Siempre encontrás un detalle para mejorar. Revisás, ajustás, ordenás y volvés a revisar. Te importa la calidad del resultado y preferís dedicarle un rato más antes que entregar algo que no te convence. Tu único enemigo: el botón de 'ya está'.",
    strengths:"Atención al detalle, constancia y calidad.",
    quote:"«Funciona, sí. Pero ¿está realmente terminado?»"
  },
  improvisador: {
    title:"El improvisador", symbol:"⚡",
    description:"Aprendés haciendo. Te gusta experimentar, probar caminos y descubrir soluciones sobre la marcha. No necesitás tener absolutamente todo definido para arrancar. A veces tu método parece caótico desde afuera, pero encontrás la manera de llegar al resultado.",
    strengths:"Adaptabilidad, iniciativa y experimentación.",
    quote:"«No sé si va a funcionar, pero hay una sola forma de averiguarlo.»"
  },
  estratega: {
    title:"El estratega", symbol:"◎",
    description:"Antes de actuar, evaluás el contexto. Te interesa entender qué necesita el proyecto, qué conviene priorizar y cómo tomar decisiones que tengan sentido. No siempre sos quien más rápido escribe código, pero solés tener claro hacia dónde conviene avanzar.",
    strengths:"Priorización, criterio y visión de conjunto.",
    quote:"«Esperá. Antes de resolverlo, entendamos qué estamos resolviendo.»"
  },
  todoterreno: {
    title:"El todoterreno", symbol:"⌘",
    description:"Te gusta meterte en distintas partes del proyecto y no te asusta salir de tu zona conocida. Si hay que tocar una interfaz, revisar una consulta o investigar una herramienta nueva, probablemente te anotes. Disfrutás conectar piezas y aprender un poco de todo.",
    strengths:"Flexibilidad, curiosidad y versatilidad.",
    quote:"«Nunca lo hice, pero puedo investigar.»"
  },
  innovador: {
    title:"El innovador", symbol:"✧",
    description:"No te quedás con la primera solución que aparece. Te gusta cuestionar lo establecido, probar enfoques alternativos y encontrar maneras diferentes de hacer las cosas. Te entusiasma especialmente cuando una idea poco convencional termina convirtiéndose en algo útil.",
    strengths:"Iniciativa, pensamiento lateral y creatividad aplicada.",
    quote:"«¿Y si en vez de hacerlo así, probamos algo distinto?»"
  }
};
