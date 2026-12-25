// Cada opción suma puntos a uno o más perfiles. No hay respuestas correctas o incorrectas.
const questions = [
  { category:"PRIMEROS PASOS", text:"Abrís un proyecto nuevo y todavía no sabés por dónde empezar. ¿Qué hacés?", answers:[
    {text:"Organizo cada etapa antes de empezar",scores:{arquitecto:2,estratega:1}},
    {text:"Empiezo a programar y voy viendo",scores:{improvisador:2, todoterreno:1}},
    {text:"Investigo proyectos similares",scores:{detective:2,estratega:1}},
    {text:"Imagino una solución completamente distinta",scores:{creativo:2,innovador:1}}
  ]},
  { category:"MODO DEBUG", text:"Encontrás un error que no podés explicar. ¿Cuál es tu primera reacción?", answers:[
    {text:"Reviso cada línea metódicamente",scores:{detective:2,perfeccionista:1}},
    {text:"Busco el mensaje de error en internet",scores:{detective:1,todoterreno:1}},
    {text:"Pruebo distintas soluciones",scores:{improvisador:2,innovador:1}},
    {text:"Dejo descansar la cabeza y vuelvo",scores:{estratega:2,creativo:1}}
  ]},
  { category:"CALIDAD DE CÓDIGO", text:"Tu código funciona, pero sabés que podría estar mejor. ¿Qué hacés?", answers:[
    {text:"Lo refactorizo hasta dejarlo impecable",scores:{perfeccionista:2,arquitecto:1}},
    {text:"Lo dejo así y sigo con otra tarea",scores:{improvisador:1,todoterreno:1}},
    {text:"Busco optimizar su rendimiento",scores:{arquitecto:2,detective:1}},
    {text:"Aprovecho para agregar algo nuevo",scores:{creativo:2,innovador:1}}
  ]},
  { category:"TRABAJO EN EQUIPO", text:"En un trabajo grupal, alguien propone una solución muy diferente a la tuya. ¿Cómo reaccionás?", answers:[
    {text:"Comparamos ventajas y desventajas",scores:{estratega:2,arquitecto:1}},
    {text:"Propongo combinar ambas ideas",scores:{todoterreno:2,creativo:1}},
    {text:"Hago un prototipo para demostrar mi idea",scores:{innovador:2,improvisador:1}},
    {text:"Escucho y dejo que el equipo decida",scores:{estratega:1,perfeccionista:1}}
  ]},
  { category:"TU LUGAR EN EL PROYECTO", text:"Podés crear una aplicación desde cero. ¿Qué parte te entusiasma más?", answers:[
    {text:"Diseñar una interfaz increíble",scores:{creativo:2,innovador:1}},
    {text:"Construir la lógica del sistema",scores:{arquitecto:2,detective:1}},
    {text:"Conectar todas las partes",scores:{todoterreno:2,arquitecto:1}},
    {text:"Probar y encontrar errores",scores:{detective:2,perfeccionista:1}}
  ]},
  { category:"COMPAÑERISMO", text:"Un compañero te pide ayuda porque su programa no funciona. ¿Qué hacés?", answers:[
    {text:"Le explico paso a paso",scores:{arquitecto:1,estratega:2}},
    {text:"Investigo el error junto a él",scores:{detective:2,todoterreno:1}},
    {text:"Le propongo una solución alternativa",scores:{innovador:2,creativo:1}},
    {text:"Le doy pistas para que lo resuelva",scores:{estratega:1,perfeccionista:1}}
  ]},
  { category:"BAJO PRESIÓN", text:"Son las 3 de la mañana y mañana entregás un proyecto. ¿Cómo estás trabajando?", answers:[
    {text:"Tengo un plan y estoy cumpliendo etapas",scores:{arquitecto:2,estratega:1}},
    {text:"Estoy resolviendo todo sobre la marcha",scores:{improvisador:2,todoterreno:1}},
    {text:"Estoy revisando los últimos detalles",scores:{perfeccionista:2,detective:1}},
    {text:"Estoy inventando una solución de emergencia",scores:{innovador:2,improvisador:1}}
  ]},
  { category:"MOTIVACIÓN", text:"¿Qué te produce más satisfacción al terminar un proyecto?", answers:[
    {text:"Que funcione perfectamente",scores:{perfeccionista:2,detective:1}},
    {text:"Que se vea increíble",scores:{creativo:2,innovador:1}},
    {text:"Haber resuelto algo complicado",scores:{detective:2,arquitecto:1}},
    {text:"Haber creado algo original",scores:{innovador:2,creativo:1}}
  ]},
  { category:"APRENDIZAJE", text:"Una biblioteca que necesitás tiene una documentación enorme. ¿Qué hacés?", answers:[
    {text:"Leo la documentación con atención",scores:{perfeccionista:2,arquitecto:1}},
    {text:"Busco directamente el ejemplo que necesito",scores:{estratega:1,todoterreno:1}},
    {text:"Pruebo sus funciones para entenderla",scores:{improvisador:2,detective:1}},
    {text:"Busco otra biblioteca más sencilla",scores:{innovador:1,creativo:1}}
  ]},
  { category:"ANÁLISIS", text:"Tu equipo recibe un proyecto con requisitos poco claros. ¿Cómo empezás?", answers:[
    {text:"Documento los requisitos y las dudas",scores:{arquitecto:2,perfeccionista:1}},
    {text:"Armo una primera versión para probar",scores:{improvisador:2,innovador:1}},
    {text:"Investigo qué necesita realmente el usuario",scores:{estratega:2,detective:1}},
    {text:"Propongo varias alternativas posibles",scores:{creativo:2,todoterreno:1}}
  ]},
  { category:"RESOLUCIÓN DE PROBLEMAS", text:"Cuando algo no sale como esperabas, ¿qué suele pasar?", answers:[
    {text:"Analizo dónde estuvo el fallo",scores:{detective:2,perfeccionista:1}},
    {text:"Pruebo otra alternativa rápidamente",scores:{improvisador:2,innovador:1}},
    {text:"Consulto con alguien para tener otra perspectiva",scores:{estratega:2,todoterreno:1}},
    {text:"Replanteo todo desde el principio",scores:{arquitecto:2,creativo:1}}
  ]},
  { category:"NUEVAS TECNOLOGÍAS", text:"Tenés que aprender una tecnología completamente nueva. ¿Cómo preferís hacerlo?", answers:[
    {text:"Sigo un plan de estudio estructurado",scores:{arquitecto:2,perfeccionista:1}},
    {text:"Creo un proyecto y aprendo mientras lo hago",scores:{improvisador:2,todoterreno:1}},
    {text:"Leo documentación y ejemplos",scores:{detective:1,perfeccionista:1}},
    {text:"Exploro tutoriales y pruebo herramientas",scores:{creativo:1,innovador:2}}
  ]},
  { category:"FEEDBACK", text:"En una revisión de código te señalan varios errores. ¿Cómo reaccionás?", answers:[
    {text:"Reviso cada observación con atención",scores:{perfeccionista:2,detective:1}},
    {text:"Aprovecho para aprender algo nuevo",scores:{todoterreno:2,estratega:1}},
    {text:"Explico por qué tomé esas decisiones",scores:{arquitecto:1,estratega:2}},
    {text:"Corrijo todo y busco mejorar el resultado",scores:{perfeccionista:2,innovador:1}}
  ]},
  { category:"AUTOMATIZACIÓN", text:"Te dan una tarea repetitiva que lleva mucho tiempo. ¿Qué se te ocurre?", answers:[
    {text:"Automatizarla con un script",scores:{arquitecto:1,innovador:2}},
    {text:"Organizarla para hacerla más rápido",scores:{estratega:2,perfeccionista:1}},
    {text:"Buscar una herramienta que ya lo resuelva",scores:{todoterreno:2,detective:1}},
    {text:"Hacerla de otra manera completamente distinta",scores:{creativo:2,improvisador:1}}
  ]},
  { category:"ORGULLO DE PROGRAMADOR", text:"Encontrás una solución elegante a un problema difícil. ¿Qué hacés?",answers:[
    {text:"La documento para futuras ocasiones",scores:{perfeccionista:2,arquitecto:1}},
    {text:"La comparto con mis compañeros",scores:{estratega:1,todoterreno:1}},
    {text:"Busco simplificarla todavía más",scores:{arquitecto:1,detective:2}},
    {text:"Paso inmediatamente al próximo desafío",scores:{improvisador:2,innovador:1}}
  ]},
  { category:"EXPERIENCIA DE USUARIO", text:"Un usuario informa que una función no hace lo que esperaba. ¿Qué priorizás?",answers:[
    {text:"Entender exactamente qué necesita",scores:{estratega:2,creativo:1}},
    {text:"Reproducir el problema y corregirlo",scores:{detective:2,perfeccionista:1}},
    {text:"Encontrar una solución rápida y segura",scores:{todoterreno:2,improvisador:1}},
    {text:"Revisar si hay una mejor experiencia posible",scores:{creativo:2,innovador:1}}
  ]},
  { category:"ORGANIZACIÓN", text:"Tenés varias tareas pendientes y todas parecen urgentes. ¿Qué hacés?",answers:[
    {text:"Las ordeno por prioridad",scores:{estratega:2,arquitecto:1}},
    {text:"Empiezo por la más complicada",scores:{detective:1,perfeccionista:1}},
    {text:"Resuelvo primero las más rápidas",scores:{improvisador:2,todoterreno:1}},
    {text:"Alterno entre ellas según lo que surja",scores:{todoterreno:2,creativo:1}}
  ]},
  { category:"SUPERPODER", text:"Si pudieras elegir un superpoder para programar, ¿cuál sería?",answers:[
    {text:"Detectar cualquier error al instante",scores:{detective:2,perfeccionista:1}},
    {text:"Escribir código perfecto a la primera",scores:{perfeccionista:2,arquitecto:1}},
    {text:"Entender cualquier tecnología inmediatamente",scores:{todoterreno:2,estratega:1}},
    {text:"Convertir cualquier idea en una aplicación",scores:{creativo:2,innovador:1}}
  ]},
  { category:"DESPUÉS DE ENTREGAR", text:"Tu proyecto está terminado y todavía tenés tiempo libre. ¿Qué hacés?",answers:[
    {text:"Reviso y documento todo",scores:{perfeccionista:2,arquitecto:1}},
    {text:"Empiezo otro proyecto",scores:{improvisador:1,innovador:2}},
    {text:"Investigo nuevas tecnologías",scores:{detective:1,todoterreno:1}},
    {text:"Propongo mejoras al equipo",scores:{creativo:1,estratega:2}}
  ]},
  { category:"TU ESENCIA", text:"Si tus compañeros tuvieran que describirte programando, ¿qué dirían?",answers:[
    {text:"Siempre tiene todo organizado",scores:{arquitecto:2,estratega:1}},
    {text:"Nunca se rinde hasta resolverlo",scores:{detective:2,perfeccionista:1}},
    {text:"Siempre tiene ideas diferentes",scores:{creativo:2,innovador:1}},
    {text:"Se adapta a cualquier desafío",scores:{todoterreno:2,improvisador:1}}
  ]}
];
