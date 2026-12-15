// Proyectos principales. Para agregar uno nuevo basta con añadir un objeto a
// `projects`: la portada, la lista y la página del caso se generan solas.
//
// Reglas de contenido:
// - Solo cifras que aparecen en el CV o en el README del repositorio.
// - `contribution` describe únicamente lo que hice yo. Si no está confirmado, va vacío
//   y la sección no se muestra.
// - Repositorios privados o datos de empresas: sin capturas ni nombres de clientes.

import type { ImageMetadata } from 'astro';
import semaforoTablero from '../assets/projects/semaforo-tablero.png';
import semaforoMapa from '../assets/projects/semaforo-mapa.png';
import semaforoBacktest from '../assets/projects/semaforo-backtest.png';
import huellaInicio from '../assets/projects/huella-inicio.png';
import huellaNdcg from '../assets/projects/huella-ndcg.png';
import huellaParticion from '../assets/projects/huella-particion.png';
import territSimulacion from '../assets/projects/territ-simulacion.png';
import territInicio from '../assets/projects/territ-inicio.png';

export type Figure = { src: ImageMetadata; alt: string; caption: string; light?: boolean };

export type Project = {
  slug: string;
  title: string;
  /** Línea corta bajo el título. */
  tagline: string;
  category: string;
  context: string;
  year?: string;
  team: string;
  kind: 'Hackathon' | 'Académico' | 'Académico · datos de empresa';
  badge?: string;
  /** Resumen para cualquier lector (RH). */
  summary: string;
  challenge: string;
  solution: string;
  contribution: string[];
  features: string[];
  architecture: string[];
  decisions: { title: string; body: string }[];
  results: { value: string; label: string }[];
  stack: { name: string; role: string }[];
  links: { label: string; href: string }[];
  cover?: Figure;
  /** Sin capturas públicas: se dibuja una ilustración, marcada como tal. */
  illustration?: 'hex' | 'graph';
  privacyNote?: string;
  gallery: Figure[];
};

export const projects: Project[] = [
  {
    slug: 'semaforo-abstencion',
    title: 'Semáforo de Riesgo de Abstención 2027',
    tagline: 'Dónde podría caer la participación electoral, por qué, y dónde conviene actuar.',
    category: 'Pronóstico · Datos geoespaciales',
    context: 'Hackathon INE 2026 · Hackea la participación, Reto 2',
    year: '2026',
    team: 'Equipo Data Insert · 4 personas',
    kind: 'Hackathon',
    badge: 'Mención honorífica',
    summary:
      'Un sistema que anticipa en qué municipios y secciones electorales podría subir la abstención en la elección de 2027, explica por qué hay riesgo en cada lugar y simula cuánto rinde el presupuesto si se enfoca donde más se necesita.',
    challenge:
      'El INE tiene un presupuesto limitado para promover el voto. Repartirlo parejo es simple, pero desperdicia recursos donde la participación ya es alta. Para focalizar hace falta un pronóstico confiable a nivel municipio y sección, y los datos no lo facilitan: las claves municipales cambian entre elecciones y es fácil usar, sin querer, información del futuro.',
    solution:
      'Construimos un panel 2009–2024 que asigna cada sección histórica al municipio al que pertenece en 2024, un modelo híbrido que pronostica la abstención relativa a cada entidad, intervalos de confianza al 90 % y escenarios que comparan una campaña focalizada contra una uniforme. Todo termina en un tablero que funciona sin internet, un reporte metodológico, una presentación ejecutiva y una base de datos.',
    contribution: [
      'Construí el pipeline de datos, el modelo, el tablero y el reporte.',
      'Pronostiqué la abstención 2027 de todos los municipios y las 70,751 secciones con un modelo Ridge + gradient boosting + persistencia e intervalos conformales al 90 %, sobre un panel 2009–2024 sin fuga de información.',
    ],
    features: [
      'Proyección para todos los municipios, las 70,751 secciones y los 300 distritos federales.',
      'Tablero en un solo archivo HTML, sin internet: mapas sincronizados sin y con intervención, controles de efecto y presupuesto, y una ficha por municipio que explica su riesgo.',
      'Lista de secciones prioritarias para cada Junta Distrital.',
      'Reporte, presentación y base de datos generados desde el mismo pipeline.',
    ],
    architecture: [
      'Conteos censales del INE 2009–2024 por sección, sexo y edad',
      'Panel municipal en el marco 2024 + CONEVAL + mapa del INEGI',
      'Modelo híbrido Ridge + GBM + persistencia',
      'Backtest 2021 y 2024',
      'Semáforo 2027 con intervalos al 90 %',
      'Escenarios, secciones prioritarias y perfiles de riesgo',
      'Reporte · presentación · tablero · base de datos',
    ],
    decisions: [
      {
        title: 'Municipios comparables en el tiempo',
        body: 'El INE reasigna claves municipales entre elecciones. Cada sección histórica se asigna al municipio al que pertenece en 2024, lo que cubre más del 99.9 % de la lista nominal de cada año.',
      },
      {
        title: 'Sin información del futuro',
        body: 'Cada elección se predice solo con datos publicados antes de ella: rezagos electorales, la edición vigente del CONEVAL y la abstención de municipios vecinos en elecciones previas.',
      },
      {
        title: 'Validación honesta',
        body: 'Backtest temporal, comparación contra reglas simples, análisis de robustez e intervalos conformales validados fuera de muestra.',
      },
      {
        title: 'Métricas que no engañan',
        body: 'Con un efecto lineal, la estrategia focalizada y la uniforme recuperan los mismos votos. Por eso se comparan por la reducción de abstención en la población en riesgo.',
      },
      {
        title: 'Cifras auditadas',
        body: 'El pipeline es determinista y un script verifica que las cifras clave coincidan entre reporte, presentación, base de datos y tablero.',
      },
    ],
    results: [
      { value: '2.2×', label: 'más reducción de abstención en la población en riesgo, con el mismo presupuesto, al focalizar con el semáforo' },
      { value: '70 %', label: 'de los municipios con mayor abstención en 2021 habrían quedado marcados con datos hasta 2018 (88 % en 2024)' },
      { value: '70,751', label: 'secciones electorales con proyección para 2027' },
      { value: '238', label: 'municipios en rojo sin intervención, con 13.6 millones de electores' },
    ],
    stack: [
      { name: 'Python', role: 'Pipeline completo, de la ingesta a los entregables' },
      { name: 'pandas', role: 'Panel de 192 archivos de conteos censales' },
      { name: 'scikit-learn', role: 'Modelo híbrido, backtest e intervalos conformales' },
      { name: 'GeoPandas', role: 'Vecindad municipal y capas del mapa' },
      { name: 'HTML + JavaScript', role: 'Tablero autocontenido que funciona sin internet' },
    ],
    links: [{ label: 'Repositorio', href: 'https://github.com/PBJulian/semaforo-abstencion-2027' }],
    cover: {
      src: semaforoTablero,
      alt: 'Tablero del Semáforo de Riesgo de Abstención 2027 con indicadores nacionales y dos mapas de México, sin y con intervención focalizada',
      caption: 'Tablero interactivo: escenario sin intervención frente a intervención focalizada.',
      light: true,
    },
    gallery: [
      {
        src: semaforoMapa,
        alt: 'Mapa de México por municipio coloreado en verde, amarillo, naranja y rojo según la abstención proyectada para 2027',
        caption: 'Semáforo 2027 sin intervención: verde < 40 %, amarillo 40–50 %, naranja 50–58 %, rojo ≥ 58 %.',
        light: true,
      },
      {
        src: semaforoBacktest,
        alt: 'Gráfica del backtest del modelo con datos de 2021 y 2024',
        caption: 'Backtest: qué habría anticipado el modelo antes de 2021 y de 2024.',
        light: true,
      },
    ],
  },
  {
    slug: 'huella-recomendador',
    title: 'Huella',
    tagline: 'Un recomendador híbrido de productos para mascotas, de la evaluación a la tienda web.',
    category: 'Sistemas de recomendación · Producto web',
    context: 'Datos Masivos II, UNAM',
    year: '2026',
    team: 'Equipo de 3 personas',
    kind: 'Académico',
    summary:
      'Recomienda diez productos para mascotas a cada cliente. Combina lo que compraron personas con gustos parecidos con la descripción de los productos, y se usa desde una tienda web de demostración.',
    challenge:
      'Con 98,121 productos, recomendar lo más popular es fácil pero repetitivo: casi todo el catálogo queda invisible. Además, un recomendador mal evaluado parece mejor de lo que es si se mezclan datos del pasado y del futuro.',
    solution:
      'Un modelo híbrido que combina filtrado colaborativo (ALS) con similitud de texto (TF-IDF), elegido en validación y evaluado una sola vez en un periodo de prueba posterior. La tienda web Huella usa el mismo modelo entrenado mediante una API, sin reentrenar.',
    contribution: [
      'Desarrollé el proyecto de principio a fin: descarga trazable y limpieza de los datos, partición temporal, modelos ALS y TF-IDF, elección del híbrido y evaluación final.',
      'Construí la API en FastAPI que sirve el modelo entrenado y la tienda web Huella en React + TypeScript.',
    ],
    features: [
      'Tienda con búsqueda, tipo de mascota y categoría, y productos similares en cada ficha.',
      'Sección “Para ti”: el usuario elige productos y recibe recomendaciones; incluye perfiles de ejemplo.',
      'Sección “Cómo funciona” con el modelo y las métricas oficiales.',
      'Usuarios nuevos: recomendaciones por contenido a partir de lo que eligen; sin selección, popularidad.',
    ],
    architecture: [
      'Amazon Reviews 2023 · Pet Supplies',
      'Limpieza a Parquet y partición temporal',
      'ALS (128 factores) + TF-IDF, combinados con λ = 0.7',
      'Evaluación única en el periodo de prueba',
      'API FastAPI que reutiliza el modelo entrenado',
      'Tienda web en React + TypeScript',
    ],
    decisions: [
      {
        title: 'Partición temporal global',
        body: 'Entrenamiento antes de septiembre de 2021, validación hasta agosto de 2022 y prueba después. Vocabulario, factores y popularidad se aprenden solo con entrenamiento.',
      },
      {
        title: 'La prueba se usa una vez',
        body: 'El peso λ entre colaborativo y contenido se elige en validación; el periodo de prueba se evalúa una sola vez, con intervalo de confianza de la diferencia.',
      },
      {
        title: 'Una sola lógica para todo',
        body: 'La evaluación, la demo y la API usan el mismo servicio de recomendación, así que lo que se mide es lo que se muestra.',
      },
    ],
    results: [
      { value: '+88 %', label: 'NDCG@10 frente a recomendar lo más popular (0.0102 contra 0.0054; IC 95 % de la diferencia: 0.0027–0.0071)' },
      { value: '5.9 %', label: 'del catálogo aparece en recomendaciones, contra 0.02 % con popularidad' },
      { value: '8 ms', label: 'de latencia por recomendación (p95)' },
      { value: '5,604', label: 'usuarios evaluados en el periodo de prueba' },
    ],
    stack: [
      { name: 'Python', role: 'Preparación, modelos y evaluación' },
      { name: 'ALS · TF-IDF', role: 'Filtrado colaborativo y similitud de texto' },
      { name: 'Parquet', role: 'Interacciones y catálogo procesados' },
      { name: 'FastAPI', role: 'API que sirve el modelo entrenado' },
      { name: 'React · TypeScript · Vite', role: 'Tienda web Huella' },
      { name: 'pytest', role: 'Pruebas con datos sintéticos' },
    ],
    links: [
      { label: 'Ver demo', href: 'https://pbjulian.github.io/recomendador-pet-supplies/' },
      { label: 'Repositorio', href: 'https://github.com/PBJulian/recomendador-pet-supplies' },
    ],
    cover: {
      src: huellaInicio,
      alt: 'Página de inicio de la tienda Huella con el título “Encuentra lo que tu mascota va a amar. Y entiende por qué.”',
      caption: 'Página de inicio de Huella, la tienda de demostración.',
      light: true,
    },
    gallery: [
      {
        src: huellaNdcg,
        alt: 'Gráfica de NDCG@10 en el periodo de prueba: modelo híbrido contra popularidad',
        caption: 'NDCG@10 en prueba: híbrido contra popularidad.',
        light: true,
      },
      {
        src: huellaParticion,
        alt: 'Gráfica de los cortes temporales de entrenamiento, validación y prueba',
        caption: 'Cortes temporales de entrenamiento, validación y prueba.',
        light: true,
      },
    ],
  },
  {
    slug: 'territ',
    title: 'Territ',
    tagline: 'Inteligencia territorial para una cadena de tiendas de conveniencia.',
    category: 'Analítica para retail · Medición causal',
    context: 'Mercadotecnia para Ciencia de Datos, UNAM',
    year: '2026',
    team: 'Proyecto en equipo',
    kind: 'Académico · datos de empresa',
    summary:
      'Una aplicación para que una cadena de tiendas analice su territorio en mapas, guarde escenarios y planee campañas para atraer clientes a sus tiendas, con una forma rigurosa de medir si la campaña funcionó.',
    challenge:
      'Una cadena con muchas tiendas necesita decidir dónde actuar y saber si una campaña realmente atrajo clientes o si las ventas habrían subido de todos modos. Los modelos del equipo existían, pero hacía falta convertirlos en una herramienta de decisión.',
    solution:
      'Una aplicación web sobre los modelos del equipo, con mapas por hexágonos, escenarios guardados y acceso por roles, más un módulo Drive to Store que arma planes de campaña con tiendas de control y mide el impacto por diferencias en diferencias.',
    contribution: [
      'Construí la aplicación de decisiones sobre los modelos del equipo: interfaz en React + TypeScript con mapas MapLibre/deck.gl y H3, servicio FastAPI, escenarios guardados y acceso por roles.',
      'Propuse y construí el módulo Drive to Store: planes de campaña con tiendas de control y un marco de medición de impacto por diferencias en diferencias (intervalos por bootstrap, placebos), validado con campañas simuladas.',
    ],
    features: [
      'Mapas interactivos con agregación territorial en hexágonos H3.',
      'Escenarios guardados y acceso por roles.',
      'Planes de campaña con tiendas de control.',
      'Medición de impacto con intervalos por bootstrap y pruebas placebo.',
    ],
    architecture: [
      'Modelos del equipo sobre datos anonimizados',
      'Servicio FastAPI',
      'Interfaz React + TypeScript',
      'Mapas MapLibre / deck.gl sobre hexágonos H3',
      'Módulo Drive to Store: diseño y medición de campañas',
    ],
    decisions: [
      {
        title: 'Tiendas de control',
        body: 'Para saber si una campaña funcionó hay que compararla con tiendas parecidas que no la recibieron. El plan de campaña define ese grupo desde el inicio.',
      },
      {
        title: 'Diferencias en diferencias con placebos',
        body: 'El impacto se estima como el cambio en las tiendas con campaña menos el cambio en las de control, con intervalos por bootstrap y pruebas placebo para detectar efectos falsos.',
      },
      {
        title: 'Validar antes de usar',
        body: 'El marco de medición se validó con campañas simuladas, donde el efecto real se conoce de antemano.',
      },
    ],
    results: [],
    stack: [
      { name: 'React · TypeScript', role: 'Interfaz de la aplicación' },
      { name: 'MapLibre · deck.gl', role: 'Mapas interactivos' },
      { name: 'H3', role: 'Agregación territorial en hexágonos' },
      { name: 'FastAPI', role: 'Servicio sobre los modelos del equipo' },
      { name: 'Python', role: 'Medición de impacto por diferencias en diferencias' },
    ],
    links: [],
    cover: {
      src: territSimulacion,
      alt: 'Aplicación Territ en modo presentación: mapa 3D de Monterrey en hexágonos con una tienda hipotética y su venta semanal estimada en escenarios bajo, central y alto',
      caption: 'Simulación de apertura de una tienda hipotética en Monterrey, en la maqueta con datos sintéticos.',
    },
    privacyNote:
      'El repositorio es privado y los datos reales pertenecen a una empresa. Las capturas son de la maqueta con datos sintéticos y no muestran el nombre de la cadena ni cifras de su red.',
    gallery: [
      {
        src: territInicio,
        alt: 'Pantalla de inicio de Territ: “Dónde abrir, qué cerrar y dónde anunciarse”, sobre un mapa oscuro de México',
        caption: 'Pantalla de inicio de la aplicación.',
      },
    ],
  },
  {
    slug: 'hack3b-multiagentes',
    title: 'Revisión legal con multiagentes',
    tagline: 'Agentes de IA que revisan expedientes de inmuebles y citan su evidencia.',
    category: 'IA generativa · Sistemas multiagente',
    context: 'Hack3B 2026 · hackathon de un día de Tiendas 3B',
    year: '2026',
    team: 'Equipo de 5 personas',
    kind: 'Hackathon',
    summary:
      'Un sistema de agentes de IA que lee los documentos de un expediente legal, extrae los datos clave de cada uno, los cruza entre sí y emite una recomendación que cita el archivo, la página y el texto exacto de donde salió cada dato.',
    challenge:
      'Revisar un expediente legal a mano es lento y los errores cuestan caro. Un modelo de lenguaje puede leer rápido, pero también puede inventar datos. Hacía falta velocidad sin perder la posibilidad de comprobar cada afirmación, y todo en un solo día.',
    solution:
      'Un orquestador que corre un agente por tipo de documento en paralelo, cruza lo que extrae cada uno y emite una recomendación con evidencia literal. Un auditor basado en reglas contrasta cada dato extraído con el texto fuente.',
    contribution: [
      'Construí el orquestador en LangGraph que corre un agente por tipo de documento en paralelo, cruza los datos extraídos y emite una recomendación con evidencia literal (archivo, página, cita).',
      'Desarrollé la ingesta con OCR por modelo de visión y caché, dos de los agentes de documentos y el auditor basado en reglas.',
    ],
    features: [
      'Un agente especializado por tipo de documento, en paralelo.',
      'Cruce de datos entre documentos del mismo expediente.',
      'Cada dato incluye archivo, página y cita textual.',
      'Auditor por reglas que verifica cada dato contra el texto fuente.',
    ],
    architecture: [
      'Documentos del expediente',
      'Ingesta con OCR por modelo de visión, con caché',
      'Agentes por tipo de documento en paralelo (LangGraph)',
      'Cruce de datos entre documentos',
      'Auditor basado en reglas contra el texto fuente',
      'Recomendación con evidencia literal',
    ],
    decisions: [
      {
        title: 'Evidencia literal obligatoria',
        body: 'Cada dato debe venir con su archivo, página y cita. Así cualquier persona puede comprobarlo, y el auditor puede verificarlo automáticamente.',
      },
      {
        title: 'Un auditor que no es un LLM',
        body: 'La verificación final la hace un conjunto de reglas que compara cada dato con el texto fuente, para no depender de que otro modelo de lenguaje acierte.',
      },
      {
        title: 'Caché en la ingesta',
        body: 'El OCR por visión es la parte más lenta y costosa; guardar sus resultados permitió iterar muchas veces durante el hackathon.',
      },
    ],
    results: [{ value: '350', label: 'datos extraídos y auditados contra el texto fuente, sin falsos positivos' }],
    stack: [
      { name: 'LangGraph', role: 'Orquestación de agentes en paralelo' },
      { name: 'LangChain', role: 'Integración con el modelo de lenguaje' },
      { name: 'Claude API', role: 'Agentes de extracción de documentos' },
      { name: 'OCR con visión', role: 'Lectura de documentos escaneados' },
      { name: 'Python', role: 'Ingesta, caché y auditor por reglas' },
    ],
    links: [],
    illustration: 'graph',
    privacyNote:
      'El código es privado y los documentos del hackathon no son públicos, así que no hay capturas. La imagen es una ilustración del flujo, no una captura del sistema.',
    gallery: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
