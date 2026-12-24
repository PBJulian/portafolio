// Datos personales y de trayectoria. Todo lo que aparece aquí está respaldado
// por el CV, el perfil público de GitHub o los README de los repositorios.
// No incluir teléfono, dirección exacta ni datos de clientes.

export const profile = {
  name: 'José Julian Pérez Bustamante',
  shortName: 'Julian Pérez',
  role: 'Ciencia de datos aplicada',
  roleDetail: 'Machine learning · IA generativa · Productos de datos',
  location: 'Zona metropolitana de la CDMX',
  availability: 'Abierto a oportunidades como becario',
  languages: 'Español (nativo) · Inglés (B2)',
  email: 'pjosejulian0@gmail.com',
  github: 'https://github.com/PBJulian',
  githubHandle: 'PBJulian',
  linkedin: 'https://www.linkedin.com/in/jjulianpb',
  linkedinHandle: 'jjulianpb',
  cv: {
    es: 'cv/Julian_Bustamante_CV_ES.pdf',
    en: 'cv/Julian_Bustamante_CV_EN.pdf',
  },
  photoAlt: 'Retrato en blanco y negro de José Julian Pérez Bustamante, con lentes y chamarra de mezclilla',
  description:
    'Estudiante de Ciencia de Datos en el IIMAS–UNAM. Construyo modelos validados, pipelines de datos y aplicaciones que convierten datos públicos y empresariales en decisiones.',
};

export const about = [
  'Estudio la Licenciatura en Ciencia de Datos en el IIMAS de la UNAM, después de seis semestres de Ingeniería en Computación. Esa mezcla se nota en cómo trabajo: me interesa tanto que un modelo sea correcto como que alguien lo pueda usar.',
  'Casi todos mis proyectos empiezan con datos reales y desordenados: exportaciones contables con formatos distintos, quince años de resultados electorales con municipios que cambian de clave, capas geográficas que no coinciden. Antes de modelar, los ordeno y los valido.',
  'Me importa la validación honesta: separar el tiempo para no usar información del futuro, comparar contra reglas simples, medir la incertidumbre y decir cuándo un resultado no alcanza. Después llevo el resultado a algo que se pueda usar: un tablero, una API, una aplicación o un reporte que se genera desde los propios datos.',
];

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  context: string;
  points: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: 'BINSHAR',
    role: 'Desarrollador Full Stack (Backend y Datos)',
    period: 'Nov 2026 — Dic 2026',
    context: 'Startup fintech · Plataforma de conciliación bancaria',
    points: [
      'Construí una prueba de concepto de ingesta que lleva exportaciones contables heterogéneas (ERP, CONTPAQi, CONAC; .xlsx, .csv y PDF) a un modelo canónico, con reglas que detectan la tabla, los encabezados, los totales y el ruido de página.',
      'Prototipé una alarma con Random Forest y gradient boosting que detecta fallas probables de las reglas, y una memoria de formatos recurrentes, validadas con tablas públicas no vistas para minimizar errores silenciosos.',
      'Modelé los procesos de conciliación en BPMN y configuré el repositorio Git principal del backend en Django: estrategia de ramas y versiones, y reglas de contribución.',
    ],
    stack: ['Python', 'scikit-learn', 'Django', 'BPMN'],
  },
  {
    org: 'Instituto de Ingeniería, UNAM',
    role: 'Servicio social · Modelo de idoneidad para recarga de acuíferos',
    period: 'Ago 2026 — Actual',
    context: 'Hidroinformática y análisis espacial',
    points: [
      'Homologué 17 capas ráster y vectoriales (clima, suelo, pendiente, hidráulica HEC-RAS) a una malla común de 100 m sobre una cuenca de 11,475 km², y detecté y corregí valores NoData no declarados.',
      'Seleccioné criterios con Pearson, Spearman y VIF, construí un índice de idoneidad AHP vectorizado y probé su robustez con sensibilidad Monte Carlo de los pesos y zonificación con K-Means.',
    ],
    stack: ['Python', 'Rasterio', 'GeoPandas', 'NumPy'],
  },
];

export const education = {
  school: 'IIMAS, UNAM',
  degree: 'Licenciatura en Ciencia de Datos',
  period: 'Ago 2025 — Dic 2027 (esperado)',
  detail: 'Promedio 9.0/10. Antes, seis semestres de Ingeniería en Computación en la Facultad de Ingeniería, UNAM.',
};

export const recognitions = [
  {
    title: 'Mención honorífica',
    event: 'Hackathon INE 2026 · Hackea la participación, Reto 2',
    year: '2026',
  },
];

export type SkillGroup = {
  group: string;
  items: { name: string; where: string }[];
};

// Cada tecnología indica dónde se usó. Solo se listan herramientas con evidencia.
export const skills: SkillGroup[] = [
  {
    group: 'Lenguajes',
    items: [
      { name: 'Python', where: 'Todos los proyectos de datos y modelos' },
      { name: 'SQL', where: 'Data warehouse de Festival Cinéfilos' },
      { name: 'TypeScript', where: 'Interfaces de Territ y Huella' },
    ],
  },
  {
    group: 'Ciencia de datos y ML',
    items: [
      { name: 'scikit-learn', where: 'Semáforo INE, BINSHAR' },
      { name: 'Gradient boosting · Random Forest · Ridge', where: 'Semáforo INE, BINSHAR' },
      { name: 'Predicción conformal', where: 'Intervalos al 90 % del Semáforo INE' },
      { name: 'Backtesting temporal', where: 'Semáforo INE, Huella' },
      { name: 'ALS · TF-IDF', where: 'Recomendador híbrido Huella' },
      { name: 'Diferencias en diferencias', where: 'Módulo Drive to Store de Territ' },
      { name: 'K-Means · AHP · Monte Carlo', where: 'Servicio social, Instituto de Ingeniería' },
      { name: 'pandas · NumPy', where: 'Todos los proyectos de datos' },
    ],
  },
  {
    group: 'IA generativa',
    items: [
      { name: 'LangGraph · LangChain', where: 'Orquestación multiagente en Hack3B' },
      { name: 'Claude API', where: 'Agentes de documentos en Hack3B' },
      { name: 'OCR con modelos de visión', where: 'Ingesta de documentos en Hack3B' },
    ],
  },
  {
    group: 'Datos geoespaciales',
    items: [
      { name: 'GeoPandas · Rasterio', where: 'Semáforo INE, servicio social' },
      { name: 'H3', where: 'Análisis territorial en Territ' },
      { name: 'MapLibre · deck.gl', where: 'Mapas de Territ' },
    ],
  },
  {
    group: 'Backend y frontend',
    items: [
      { name: 'FastAPI', where: 'APIs de Territ y Huella' },
      { name: 'Django', where: 'Backend de BINSHAR' },
      { name: 'React', where: 'Aplicación de Territ y tienda de Huella' },
    ],
  },
  {
    group: 'Bases de datos y BI',
    items: [
      { name: 'PostgreSQL · cstore_fdw', where: 'Esquema estrella de Festival Cinéfilos' },
      { name: 'Parquet', where: 'Interacciones y catálogo de Huella' },
      { name: 'Qlik Sense', where: 'Tablero de Festival Cinéfilos' },
      { name: 'Plotly · Quarto', where: 'Dashboard de HackODS' },
    ],
  },
  {
    group: 'Flujo de trabajo',
    items: [
      { name: 'Git · GitHub', where: 'Flujo de ramas y versiones en BINSHAR' },
      { name: 'pytest · uv', where: 'Pruebas y entornos de Python' },
      { name: 'BPMN', where: 'Procesos de conciliación en BINSHAR' },
    ],
  },
];

export type OtherProject = {
  name: string;
  context: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const otherProjects: OtherProject[] = [
  {
    name: 'Más que Agua',
    context: 'HackODS UNAM 2026 · equipo de 3',
  description:
      'Cruza datos de CONAGUA, INEGI, CONEVAL y Salud para ubicar 2,009 sitios donde coinciden contaminación fecal y pobreza, y prioriza 20 municipios para el programa PROAGUA.',
    stack: ['Python', 'Quarto', 'Plotly'],
    links: [
      { label: 'Dashboard', href: 'https://hackods.github.io/HackODS2026_PCABoys/' },
      { label: 'Repositorio', href: 'https://github.com/PBJulian/HackODS2026_PCABoys' },
    ],
  },
  {
    name: 'Pulso Electoral',
    context: 'Minería de Datos, UNAM · equipo de 4',
  description:
      'Tipología de siete perfiles de trayectoria de participación para 60,934 secciones electorales (2009–2024), con metodología CRISP-DM y una medida de robustez por sección.',
    stack: ['Python', 'K-Means', 'React'],
    links: [
      { label: 'Sitio', href: 'https://valentinaacruz.github.io/proyecto-mineria-de-datos/' },
      { label: 'Repositorio', href: 'https://github.com/PBJulian/proyecto-mineria-de-datos' },
    ],
  },
  {
    name: 'Festival Cinéfilos',
    context: 'Bases de Datos Estructuradas, UNAM',
  description:
      'Data warehouse con esquema estrella en PostgreSQL, almacenamiento columnar para consultas analíticas, modelos en RapidMiner y un tablero de ventas en Qlik Sense.',
    stack: ['PostgreSQL', 'SQL', 'Qlik Sense'],
    links: [{ label: 'Repositorio', href: 'https://github.com/PBJulian/Festival-Cinefilos-OLAP' }],
  },
];
