// Contenido del sitio. En Joomla/WordPress esto lo reemplaza la base de datos del CMS.
// Las potencias vienen del sitio actual (endecorani.bo); años, textos y documentos son de ejemplo: validar con ENDE CORANI.
window.SITE = {
  nombre: "ENDE CORANI S.A.",
  telefono: "(+591 4) 4235353",
  correo: "endecorani@endecorani.bo",
  ciudad: "Cochabamba, Bolivia",
  direccion: "Oficina central, Cochabamba", // completar con la dirección oficial
  horario: "Lunes a viernes, hasta las 16:30",
  youtube: "https://www.youtube.com/channel/UCdRzY48uI3WHMIYscBAeN2A",
  redes: [
    ["facebook", "Facebook", "https://www.facebook.com/endecorani"],
    ["x", "X (Twitter)", "https://twitter.com/EndeCorani"],
    ["instagram", "Instagram", "https://www.instagram.com/endecorani/"],
    ["linkedin", "LinkedIn", "https://www.linkedin.com/company/ende-corani"],
    ["youtube", "YouTube", "https://www.youtube.com/channel/UCdRzY48uI3WHMIYscBAeN2A"]
  ]
};

window.NAV = [
  { t: "Empresa", href: "empresa.html", d: "Quiénes somos, cómo nos organizamos y la normativa que nos rige.", c: [
    ["Ficha empresarial", "empresa.html#ficha", "Datos generales de la empresa"],
    ["Misión y visión", "empresa.html#mision", "Nuestro propósito y hacia dónde vamos"],
    ["Valores y principios", "empresa.html#valores", "Cómo trabajamos"],
    ["Reseña histórica", "empresa.html#historia", "De Corani a la generación eólica"],
    ["Somos parte de ENDE Corporación", "empresa.html#ende", "El grupo de empresas del Estado"],
    ["Objetivos estratégicos", "empresa.html#objetivos", "Prioridades de la gestión"],
    ["Estructura orgánica", "empresa.html#estructura", "Organigrama, directorio y manual de funciones"],
    ["Marco normativo", "empresa.html#normativa", "CPE, Ley de Electricidad y normas CNDC"]
  ]},
  { t: "Generación", href: "generacion.html", d: "Seis centrales hidroeléctricas y eólicas que aportan al Sistema Interconectado Nacional.", c: [
    ["Corani", "central.html#corani", "Hidroeléctrica · 64 MW"],
    ["Santa Isabel", "central.html#santa-isabel", "Hidroeléctrica · 91 MW"],
    ["San José 1", "central.html#san-jose-1", "Hidroeléctrica · 55 MW"],
    ["San José 2", "central.html#san-jose-2", "Hidroeléctrica · 69 MW"],
    ["Misicuni (F&A)", "central.html#misicuni", "Hidroeléctrica · 120 MW"],
    ["Qollpana", "central.html#qollpana", "Eólica · 27 MW"],
    ["Datos estadísticos", "generacion.html#estadisticas", "Potencia instalada por central"],
    ["Flujo de procesos", "generacion.html#proceso", "Del embalse a la red"]
  ]},
  { t: "Proyectos", href: "proyectos.html", d: "Nuevas centrales y estudios para ampliar la generación limpia.", c: [
    ["En ejecución", "proyectos.html#ejecucion", "Proyecto Hidroeléctrico Miguillas"],
    ["En estudio", "proyectos.html#estudio", "Hidroeléctricos y eólicos"],
    ["Banco de trabajos de investigación", "proyectos.html#investigacion", "Estudios técnicos publicados"],
    ["Programa y proyectos de inversión", "proyectos.html#inversion", "Cartera de inversión"],
    ["Fuentes de financiamiento", "proyectos.html#financiamiento", "Origen de los recursos"]
  ]},
  { t: "Gestión", href: "gestion.html", d: "Planificación, presupuesto y resultados de la empresa.", c: [
    ["Planificación estratégica", "gestion.html#planificacion", "Plan estratégico empresarial"],
    ["Plan Operativo Anual – POA", "gestion.html#poa", "Metas de la gestión"],
    ["Seguimiento y evaluación POA", "gestion.html#poa", "Avance de metas"],
    ["Presupuesto empresarial", "gestion.html#presupuesto", "Presupuesto aprobado"],
    ["Ejecución presupuestaria", "gestion.html#presupuesto", "Avance de la ejecución"],
    ["Convocatorias públicas", "contrataciones.html#convocatorias", "Procesos de contratación vigentes"],
    ["Resultado de convocatorias", "contrataciones.html#convocatorias", "Adjudicaciones y resultados"],
    ["Memoria anual", "gestion.html#memoria", "Informe anual de la empresa"]
  ]},
  { t: "Contrataciones", href: "contrataciones.html", d: "Convocatorias, personal y registro de proveedores.", c: [
    ["Convocatorias públicas", "contrataciones.html#convocatorias", "Procesos vigentes y cerrados"],
    ["Resultado de convocatorias", "contrataciones.html#convocatorias", "Adjudicaciones"],
    ["Sistema de contrataciones ENDE", "contrataciones.html#sistema", "Plataforma corporativa"],
    ["Requerimiento de personal", "contrataciones.html#personal", "Convocatorias laborales"],
    ["Regístrate como proveedor", "contrataciones.html#registro", "Formulario en línea"],
    ["Lista de proveedores", "contrataciones.html#proveedores", "Proveedores registrados"]
  ]},
  { t: "Transparencia", href: "transparencia.html", d: "Información pública, rendición de cuentas y canales de denuncia.", c: [
    ["UTLCC", "transparencia.html#utlcc", "Unidad de Transparencia y Lucha contra la Corrupción"],
    ["Denuncias SITPRECO", "transparencia.html#denuncias", "Sistema de denuncias del Estado"],
    ["Recepción de denuncias", "transparencia.html#formulario", "Formulario confidencial"],
    ["Rendición de cuentas", "transparencia.html#rendicion", "Audiencias inicial y final"],
    ["Normativa internacional", "transparencia.html#normativa", "Convenciones anticorrupción"],
    ["Auditoría y estados financieros", "transparencia.html#auditoria", "Informes auditados"],
    ["Consultas", "transparencia.html#consultas", "Solicitud de información"]
  ]},
  { t: "Comunicación", href: "comunicacion.html", d: "Noticias, comunicados y materiales de la empresa.", c: [
    ["Notas de prensa", "comunicacion.html#prensa", "Últimas noticias"],
    ["Galería multimedia", "comunicacion.html#galeria", "Fotografías por álbum"],
    ["Boletines", "comunicacion.html#publicaciones", "Boletines informativos"],
    ["Revistas", "comunicacion.html#publicaciones", "Revista institucional"],
    ["Videos", "comunicacion.html#videos", "Canal institucional"]
  ]},
  { t: "Tranca Cero", href: "tranca-cero.html", top: true },
  { t: "Contacto", href: "contacto.html", top: true }
];

window.CENTRALES = [
  { id: "corani", n: "Corani", tipo: "hidro", mw: 64, cascada: 1, ubic: "Provincia Chapare, Cochabamba", anio: "1967", sistema: "Sistema Corani (cascada)",
    txt: "Primera central del sistema. Toma el agua del embalse de Corani, en las alturas de la cordillera, y la conduce por túnel y tubería forzada hasta su casa de máquinas." },
  { id: "santa-isabel", n: "Santa Isabel", tipo: "hidro", mw: 91, cascada: 2, ubic: "Provincia Chapare, Cochabamba", anio: "1973", sistema: "Sistema Corani (cascada)",
    txt: "Aguas abajo de Corani, vuelve a turbinar el mismo caudal aprovechando un nuevo desnivel. Es la central de mayor potencia del sistema en cascada." },
  { id: "san-jose-1", n: "San José 1", tipo: "hidro", mw: 55, cascada: 3, ubic: "Provincia Chapare, Cochabamba", anio: "2018", sistema: "Sistema Corani (cascada)",
    txt: "Aprovecha las aguas ya turbinadas en Santa Isabel, sin necesidad de un nuevo embalse, y suma energía al Sistema Interconectado Nacional." },
  { id: "san-jose-2", n: "San José 2", tipo: "hidro", mw: 69, cascada: 4, ubic: "Provincia Chapare, Cochabamba", anio: "2018", sistema: "Sistema Corani (cascada)",
    txt: "Último escalón de la cascada. Desde aquí el agua continúa su curso natural hacia los ríos del trópico de Cochabamba." },
  { id: "misicuni", n: "Misicuni (F&A)", tipo: "hidro", mw: 120, ubic: "Cuenca del río Misicuni, Cochabamba", anio: "2017", sistema: "Proyecto Múltiple Misicuni",
    txt: "Central asociada a un proyecto de propósito múltiple: energía eléctrica, agua potable para el valle de Cochabamba y riego." },
  { id: "qollpana", n: "Qollpana", tipo: "eolica", mw: 27, ubic: "Pocona, provincia Carrasco, Cochabamba", anio: "2014", sistema: "Parque eólico",
    txt: "Primer parque eólico de Bolivia. Sus aerogeneradores aprovechan los vientos constantes de las serranías de Pocona." }
];

window.NOTICIAS = [
  { id: "mantenimiento-corani-santa-isabel", t: "Hidroeléctricas Corani y Santa Isabel fortalecen su seguridad operativa con trabajos de mantenimiento especializado", f: "2026-11-23", cat: "Operación", esc: "powerhouse",
    r: "Equipos técnicos de ENDE CORANI ejecutaron mantenimiento preventivo en unidades generadoras y sistemas auxiliares para garantizar la continuidad del suministro." },
  { id: "telemaraton-2026", t: "ENDE CORANI se suma a la Telemaratón 2026 con colecta voluntaria y dotación de insumos médicos", f: "2026-11-16", cat: "Responsabilidad social", esc: "people",
    r: "Trabajadores de la empresa organizaron una colecta voluntaria y entregaron insumos médicos en apoyo a la campaña solidaria." },
  { id: "prueba-defensas", t: "ENDE pone a prueba las defensas de sus plantas hidroeléctricas para la continuidad de la generación", f: "2026-11-09", cat: "Seguridad", esc: "dam",
    r: "Simulacros y pruebas de las obras de defensa permiten anticipar escenarios de lluvias intensas y proteger la infraestructura." },
  { id: "umapalca", t: "Cámara de carga Umapalca está lista para embalsar 80 mil metros cúbicos de agua", f: "2026-11-02", cat: "Proyectos", esc: "works",
    r: "La obra forma parte del Proyecto Hidroeléctrico Miguillas y regulará el caudal que llegará a la central." },
  { id: "qollpana-vientos", t: "Parque eólico Qollpana mantiene su aporte al sistema durante la temporada de vientos", f: "2026-10-21", cat: "Operación", esc: "wind",
    r: "La generación eólica complementa a las hidroeléctricas en los meses de menor caudal." },
  { id: "rendicion-inicial", t: "ENDE CORANI presenta su Rendición Pública de Cuentas Inicial ante la ciudadanía", f: "2026-10-08", cat: "Transparencia", esc: "people",
    r: "La empresa informó sus metas, presupuesto y proyectos para la gestión con participación de organizaciones sociales." }
];

window.DOCS = [
  ["planificacion", "Plan Estratégico Empresarial 2021–2025", "2025", "pdf", "3,2 MB"],
  ["planificacion", "Objetivos estratégicos de la gestión 2026", "2026", "pdf", "640 KB"],
  ["poa", "Plan Operativo Anual – POA 2026", "2026", "pdf", "1,8 MB"],
  ["poa", "Seguimiento y evaluación POA, primer semestre 2026", "2026", "pdf", "920 KB"],
  ["poa", "Plan Operativo Anual – POA 2025", "2025", "pdf", "1,7 MB"],
  ["presupuesto", "Presupuesto empresarial 2026", "2026", "xls", "410 KB"],
  ["presupuesto", "Ejecución presupuestaria a octubre de 2026", "2026", "xls", "380 KB"],
  ["presupuesto", "Ejecución presupuestaria 2025", "2025", "xls", "395 KB"],
  ["memoria", "Memoria anual 2025", "2025", "pdf", "12,4 MB"],
  ["memoria", "Memoria anual 2024", "2024", "pdf", "11,9 MB"],
  ["auditoria", "Estados financieros auditados 2025", "2025", "pdf", "2,6 MB"],
  ["auditoria", "Informe de auditoría interna 2025", "2025", "pdf", "1,1 MB"]
];

window.CONVOCATORIAS = [
  ["CM-045/2026", "Servicio de desarrollo de una nueva página web para ENDE CORANI", "Contratación menor", "2026-11-20", "2026-12-04", "vigente"],
  ["ANPE-031/2026", "Adquisición de repuestos para unidades generadoras de la Central Santa Isabel", "ANPE", "2026-11-12", "2026-12-01", "vigente"],
  ["LP-012/2026", "Mantenimiento de la tubería forzada de la Central Corani", "Licitación pública", "2026-10-28", "2026-11-25", "cerrada"],
  ["CM-041/2026", "Servicio de limpieza y mantenimiento de áreas verdes en oficinas", "Contratación menor", "2026-10-15", "2026-10-29", "adjudicada"],
  ["ANPE-027/2026", "Adquisición de equipos de protección personal", "ANPE", "2026-09-30", "2026-10-14", "adjudicada"],
  ["CM-038/2026", "Servicio de transporte de personal a centrales", "Contratación menor", "2026-09-18", "2026-10-02", "adjudicada"]
];

window.RENDICION = ["Inicial 2025", "Final 2024", "Inicial 2024", "Final 2023", "Inicial 2023", "Final 2022", "Inicial 2022", "Final 2021", "Inicial 2021", "Final 2020"];

window.FILIALES = ["ENDE Corporación", "ENDE Transmisión", "ENDE Andina", "ENDE Guaracachi", "ENDE Valle Hermoso", "ENDE Servicios y Construcciones", "ENDE Tecnologías", "ENDE DELAPAZ", "ELFEC", "ENDE DEORURO"];
