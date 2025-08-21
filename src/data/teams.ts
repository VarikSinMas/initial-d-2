export type CarSpec = {
  marca: string;
  modelo: string;
  chasis?: string;
  apodo?: string;
  motor?: string;
  potencia?: string;
  traccion?: string;
  transmision?: string;
  modificaciones?: string[];
  color?: string;
  año?: string;
};

export type TeamMember = {
  nombre: string;
  apodo?: string;
  rol?: string;
  edad?: number;
  altura?: string;
  peso?: string;
  coche?: CarSpec;
  biografia?: string;
  curiosidades?: string[];
  logros?: string[];
  estilo?: string;
  especialidad?: string;
  personalidad?: string;
  papelEnSerie?: string;
  trayectoria?: string;
};

export type Team = {
  slug: string;
  nombre: string;
  zona: string;
  descripcion: string;
  historia?: string;
  filosofia?: string;
  miembros: TeamMember[];
  referencias?: { titulo: string; url: string }[];
};

export const teams: Team[] = [
  {
    slug: "akina-speedstars",
    nombre: "Akina Speed Stars",
    zona: "Monte Akina (Gunma)",
    descripcion:
      "Equipo local de Akina formado por amigos. Suelen practicar por afición y son anfitriones de varios duelos tempranos de la serie.",
    historia: "Fundado por Koichiro Iketani como un grupo de amigos apasionados por el automovilismo. Aunque no son profesionales, su conocimiento del Monte Akina los convierte en oponentes formidables en su territorio.",
    filosofia: "Amistad y pasión por la conducción. Priorizan la diversión y el compañerismo sobre la competencia feroz.",
    miembros: [
      {
        nombre: "Koichiro Iketani",
        apodo: "Iketani",
        rol: "Líder del Equipo",
        edad: 22,
        altura: "1.75m",
        peso: "68kg",
        especialidad: "Conducción técnica en curvas cerradas",
        estilo: "Precavido y analítico",
        coche: { 
          marca: "Nissan", 
          modelo: "Silvia K's", 
          chasis: "S13",
          motor: "SR20DE",
          potencia: "140 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Rojo",
          año: "1991",
          modificaciones: ["Suspensión deportiva", "Frenos mejorados", "Neumáticos de competición"]
        },
        biografia: "Estudiante universitario que lidera el equipo por su experiencia y conocimiento del Monte Akina. Aunque no es el piloto más rápido, su comprensión de la ruta lo hace valioso.",
        curiosidades: [
          "Trabaja en una gasolinera local",
          "Es fanático de las carreras de Fórmula 1",
          "Sueña con convertirse en piloto profesional"
        ],
        logros: [
          "Conocimiento experto del Monte Akina",
          "Liderazgo del equipo local"
        ]
      },
      {
        nombre: "Kenji",
        apodo: "Kenji",
        rol: "Piloto Principal",
        edad: 21,
        altura: "1.72m",
        peso: "65kg",
        especialidad: "Velocidad en rectas",
        estilo: "Agresivo y directo",
        coche: { 
          marca: "Nissan", 
          modelo: "180SX Type II", 
          chasis: "RPS13",
          motor: "CA18DET",
          potencia: "180 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Azul",
          año: "1992",
          modificaciones: ["Turbo", "Intercooler", "Escape deportivo"]
        },
        biografia: "El piloto más rápido del equipo en términos de velocidad pura. Su 180SX turbo le da una ventaja en las rectas, pero a veces lucha en las curvas técnicas.",
        curiosidades: [
          "Es el más joven del equipo",
          "Trabaja como mecánico en un taller local",
          "Modifica constantemente su coche"
        ],
        logros: [
          "Mejor tiempo en rectas del equipo",
          "Especialista en conducción turbo"
        ]
      },
      {
        nombre: "Itsuki Takeuchi",
        apodo: "Itsuki",
        rol: "Miembro del Equipo",
        edad: 20,
        altura: "1.68m",
        peso: "60kg",
        especialidad: "Conducción económica",
        estilo: "Cauteloso y conservador",
        coche: { 
          marca: "Toyota", 
          modelo: "Corolla Levin SR", 
          chasis: "AE85",
          motor: "3A-U",
          potencia: "75 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1985",
          modificaciones: ["Suspensión estándar", "Frenos originales"]
        },
        biografia: "El miembro más nuevo del equipo, Itsuki es entusiasta pero carece de experiencia. Su AE85 es el coche más básico del equipo, pero aprende rápido.",
        curiosidades: [
          "Es el más entusiasta del equipo",
          "Trabaja en la tienda de tofu de Bunta Fujiwara",
          "Admira mucho a Takumi"
        ],
        logros: [
          "Mejora constante en sus habilidades",
          "Dedicación al equipo"
        ]
      },
    ],
    referencias: [
      { titulo: "Akina SpeedStars (fandom)", url: "https://initiald.fandom.com/es/wiki/Akina_SpeedStars" },
    ],
  },
  {
    slug: "akagi-redsuns",
    nombre: "Akagi RedSuns",
    zona: "Monte Akagi (Gunma)",
    descripcion:
      "Equipo de élite fundado por los hermanos Takahashi. Retan a equipos en sus propios terrenos para recopilar datos y mejorar.",
    historia: "Fundado por Ryosuke Takahashi como un proyecto para perfeccionar la técnica del drifting. El equipo viaja por Japón desafiando a los mejores pilotos en sus propios terrenos para recopilar datos y mejorar constantemente.",
    filosofia: "Perfección técnica a través del análisis y la práctica. Cada derrota es una oportunidad de aprendizaje.",
    miembros: [
      {
        nombre: "Ryosuke Takahashi",
        apodo: "Cometa Blanco de Akagi",
        rol: "Líder y Estratega",
        edad: 24,
        altura: "1.78m",
        peso: "70kg",
        especialidad: "Análisis técnico y estrategia",
        estilo: "Preciso y calculador",
        coche: { 
          marca: "Mazda", 
          modelo: "Savanna RX-7", 
          chasis: "FC3S",
          motor: "13B-REW",
          potencia: "280 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1990",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería"]
        },
        biografia: "Ryosuke Takahashi es el cerebro del Project D y uno de los personajes más inteligentes de Initial D. Como hermano mayor de Keisuke, Ryosuke es un estratega brillante que analiza cada carrera para perfeccionar su técnica. Su Mazda RX-7 FC3S blanco es el coche más técnicamente avanzado del equipo, equipado con sistemas de análisis de datos. Ryosuke estudió medicina en la universidad, lo que le da una comprensión única de la fisiología humana y cómo aplicarla a la conducción. Su enfoque metódico y analítico contrasta con el estilo instintivo de Takumi.",
        curiosidades: [
          "Estudió medicina en la universidad",
          "Es un genio del análisis de datos",
          "Crea simulaciones por ordenador de las carreras",
          "Su apodo 'Cometa Blanco de Akagi' es legendario",
          "Tiene un laboratorio móvil para análisis en tiempo real",
          "Es extremadamente disciplinado y metódico",
          "Su coche es el más técnicamente avanzado",
          "Desarrolla teorías sobre la conducción perfecta"
        ],
        logros: [
          "Fundador del Project D",
          "Estratega principal del equipo",
          "Especialista en subidas",
          "Creador del sistema de análisis de datos",
          "Líder de los Akagi RedSuns",
          "Desarrolla técnicas de drifting revolucionarias",
          "Mentor de múltiples pilotos",
          "Establece estándares técnicos en el drifting"
        ],
        personalidad: "Ryosuke es un personaje frío, calculador y extremadamente inteligente. Su enfoque metódico de la conducción refleja su formación médica y su naturaleza analítica. Aunque puede parecer distante, tiene un profundo amor por el drifting y una gran preocupación por el bienestar de su hermano Keisuke. Su disciplina y determinación son admirables, y su capacidad para analizar y mejorar constantemente lo convierte en un líder natural. Ryosuke es el tipo de persona que siempre busca la perfección técnica.",
        papelEnSerie: "Ryosuke representa el lado intelectual y técnico del drifting. Su papel como fundador del Project D es fundamental para la trama, ya que es quien reconoce el potencial de Takumi y lo integra en el equipo. Como estratega, Ryosuke complementa perfectamente las habilidades naturales de Takumi y la agresividad de Keisuke. Su enfoque científico de la conducción introduce elementos de análisis y tecnología que enriquecen la narrativa. Ryosuke es el mentor intelectual del equipo, enseñando no solo técnicas de conducción sino también estrategias mentales.",
        trayectoria: "La trayectoria de Ryosuke comienza como líder de los Akagi RedSuns, donde ya es reconocido como uno de los mejores estrategas del drifting. Su derrota contra Takumi en el Monte Akina le hace darse cuenta de que necesita un enfoque diferente. Esto lo lleva a fundar el Project D, un equipo que combina diferentes estilos de conducción para crear el equipo definitivo. Su evolución va de ser un piloto individual a convertirse en un líder de equipo, desarrollando sistemas de análisis y estrategias que revolucionan el mundo del drifting."
      },
      {
        nombre: "Keisuke Takahashi",
        apodo: "Keisuke",
        rol: "Piloto Principal (Subidas)",
        edad: 22,
        altura: "1.76m",
        peso: "68kg",
        especialidad: "Velocidad y potencia en subidas",
        estilo: "Agresivo y directo",
        coche: { 
          marca: "Mazda", 
          modelo: "Efini RX-7 Type R", 
          chasis: "FD3S",
          motor: "13B-REW",
          potencia: "280 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Amarillo",
          año: "1993",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado"]
        },
        biografia: "Keisuke Takahashi es el hermano menor de Ryosuke y uno de los pilotos más carismáticos de Initial D. Como miembro de los Akagi RedSuns y posteriormente del Project D, Keisuke es conocido por su estilo de conducción agresivo y directo. Su Mazda RX-7 FD3S amarillo es uno de los coches más reconocibles de la serie. A diferencia de su hermano mayor, Keisuke es más impulsivo y emocional, lo que a veces le juega en contra pero también le da ventajas en ciertas situaciones. Su rivalidad con Takumi es una de las relaciones más complejas de la serie.",
        curiosidades: [
          "Es el más impetuoso del equipo",
          "Tiene una rivalidad amistosa con Takumi",
          "Es muy popular entre las chicas",
          "Su coche es el más llamativo del equipo",
          "Tiene un temperamento explosivo",
          "Es extremadamente competitivo",
          "Admira mucho a su hermano Ryosuke",
          "Su estilo de conducción es opuesto al de Takumi"
        ],
        logros: [
          "Especialista en subidas del Project D",
          "Piloto más agresivo del equipo",
          "Rival principal de Takumi",
          "Especialista en técnicas de subida",
          "Líder de los Akagi RedSuns",
          "Desarrolla técnicas de drifting únicas",
          "Gana múltiples carreras en subidas",
          "Se convierte en mentor de pilotos más jóvenes"
        ],
        personalidad: "Keisuke es un personaje carismático, impulsivo y emocional. Su temperamento explosivo y su competitividad feroz lo hacen un oponente formidable, pero también pueden ser sus puntos débiles. A pesar de su agresividad, tiene un corazón noble y es extremadamente leal a su hermano Ryosuke y a su equipo. Su popularidad entre las chicas refleja su carisma natural, y su rivalidad con Takumi es más amistosa de lo que parece inicialmente. Keisuke es un líder natural que inspira lealtad en sus seguidores.",
        papelEnSerie: "Keisuke representa el lado más emocional y competitivo del drifting. Su rivalidad con Takumi es fundamental para el desarrollo de ambos personajes, ya que representan estilos de conducción opuestos: Keisuke es agresivo y técnico, mientras que Takumi es natural e instintivo. Como especialista en subidas del Project D, Keisuke complementa perfectamente las habilidades de Takumi en bajadas. Su evolución de un piloto impulsivo a un líder más maduro es una de las subtramas más interesantes de la serie.",
        trayectoria: "La trayectoria de Keisuke comienza como miembro de los Akagi RedSuns, donde ya es reconocido como uno de los mejores pilotos de subidas. Su derrota contra Takumi en el Monte Akina es un punto de inflexión que lo obliga a reevaluar su enfoque de la conducción. Al unirse al Project D, Keisuke se especializa aún más en las técnicas de subida, desarrollando un estilo único que combina agresividad con precisión técnica. Su evolución como piloto va de la mano con su maduración personal, aprendiendo a controlar su temperamento y a trabajar en equipo."
      },
      {
        nombre: "Kenta Nakamura",
        apodo: "Kenta",
        rol: "Piloto de Apoyo",
        edad: 21,
        altura: "1.73m",
        peso: "66kg",
        especialidad: "Conducción equilibrada",
        estilo: "Consistente y confiable",
        coche: { 
          marca: "Nissan", 
          modelo: "Silvia Q's", 
          chasis: "S14",
          motor: "SR20DE",
          potencia: "155 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Azul",
          año: "1994",
          modificaciones: ["Suspensión deportiva", "Frenos mejorados", "Neumáticos de competición"]
        },
        biografia: "El miembro más joven del equipo, Kenta es un piloto prometedor que aprende constantemente de los hermanos Takahashi. Su S14 es más modesto pero muy manejable.",
        curiosidades: [
          "Es el más joven del equipo",
          "Admira mucho a los hermanos Takahashi",
          "Trabaja en un taller de Mazda"
        ],
        logros: [
          "Piloto de apoyo confiable",
          "Mejora constante en sus habilidades"
        ]
      },
    ],
    referencias: [
      { titulo: "Akagi RedSuns (fandom)", url: "https://initiald.fandom.com/es/wiki/Akagi_RedSuns" },
    ],
  },
  {
    slug: "myogi-nightkids",
    nombre: "Myogi Night Kids",
    zona: "Monte Myogi (Gunma)",
    descripcion:
      "Equipo competitivo y agresivo de Myogi, rivales tempranos de Akina y Akagi.",
    historia: "Equipo fundado por Takeshi Nakazato, conocido por su estilo agresivo y competitivo. Son especialistas en el Monte Myogi y tienen una rivalidad histórica con los equipos de Akina.",
    filosofia: "Victoria a toda costa. La agresividad y la intimidación son parte de su estrategia.",
    miembros: [
      {
        nombre: "Takeshi Nakazato",
        apodo: "Nakazato",
        rol: "Líder del Equipo",
        edad: 23,
        altura: "1.80m",
        peso: "75kg",
        especialidad: "Potencia bruta y velocidad",
        estilo: "Agresivo e intimidante",
        coche: { 
          marca: "Nissan", 
          modelo: "Skyline GT-R V-Spec II", 
          chasis: "BNR32",
          motor: "RB26DETT",
          potencia: "280 CV",
          traccion: "Integral (4WD)",
          transmision: "Manual de 5 velocidades",
          color: "Negro",
          año: "1994",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado"]
        },
        biografia: "El líder agresivo del equipo, Nakazato es conocido por su estilo intimidante y su GT-R negro. Su coche es el más potente del equipo, pero a veces su agresividad le juega en contra.",
        curiosidades: [
          "Es el piloto más agresivo de la serie",
          "Tiene un temperamento explosivo",
          "Es muy competitivo y no acepta derrotas fácilmente"
        ],
        logros: [
          "Líder del equipo Myogi Night Kids",
          "Especialista en el Monte Myogi",
          "Piloto más agresivo de la serie"
        ]
      },
      {
        nombre: "Shingo Shoji",
        apodo: "Shingo",
        rol: "Piloto de Apoyo",
        edad: 20,
        altura: "1.70m",
        peso: "63kg",
        especialidad: "Conducción técnica en curvas",
        estilo: "Preciso y técnico",
        coche: { 
          marca: "Honda", 
          modelo: "Civic SiR II", 
          chasis: "EG6",
          motor: "B16A",
          potencia: "170 CV",
          traccion: "Delantera",
          transmision: "Manual de 5 velocidades",
          color: "Verde",
          año: "1993",
          modificaciones: ["Suspensión deportiva", "Frenos mejorados", "Neumáticos de competición", "Escape deportivo"]
        },
        biografia: "El miembro más joven del equipo, Shingo es un piloto técnico que complementa el estilo agresivo de Nakazato. Su Civic verde es muy manejable en las curvas.",
        curiosidades: [
          "Es el más joven del equipo",
          "Tiene un estilo más técnico que Nakazato",
          "Es más tranquilo que su líder"
        ],
        logros: [
          "Piloto de apoyo técnico",
          "Especialista en curvas"
        ]
      },
    ],
    referencias: [
      { titulo: "Initial D (fr)", url: "https://fr.wikipedia.org/wiki/Initial_D" },
    ],
  },
  {
    slug: "project-d",
    nombre: "Project D",
    zona: "Itinerante (Kanto, luego Kanagawa)",
    descripcion:
      "Proyecto de Ryosuke para dominar los pasos de montaña. Equipo con roles definidos en subidas y bajadas.",
    historia: "Proyecto fundado por Ryosuke Takahashi después de la disolución de los Akagi RedSuns. El objetivo es crear el equipo definitivo de drifting, combinando la técnica de Ryosuke, la velocidad de Keisuke y el talento natural de Takumi.",
    filosofia: "Perfección técnica a través de la especialización. Cada piloto tiene un rol específico y se enfoca en perfeccionarlo.",
    miembros: [
      {
        nombre: "Ryosuke Takahashi",
        apodo: "Cometa Blanco de Akagi",
        rol: "Director y Estratega",
        edad: 24,
        altura: "1.78m",
        peso: "70kg",
        especialidad: "Análisis técnico y estrategia",
        estilo: "Preciso y calculador",
        coche: { 
          marca: "Mazda", 
          modelo: "Savanna RX-7", 
          chasis: "FC3S",
          motor: "13B-REW",
          potencia: "280 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1990",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Sistema de análisis de datos"]
        },
        biografia: "El cerebro del Project D, Ryosuke es un estratega brillante que analiza cada carrera para perfeccionar la técnica del equipo. Su FC3S blanco es el coche más técnicamente avanzado.",
        curiosidades: [
          "Estudió medicina en la universidad",
          "Es un genio del análisis de datos",
          "Crea simulaciones por ordenador de las carreras",
          "Tiene un laboratorio móvil para análisis en tiempo real"
        ],
        logros: [
          "Fundador del Project D",
          "Estratega principal del equipo",
          "Especialista en subidas",
          "Creador del sistema de análisis de datos"
        ]
      },
      {
        nombre: "Takumi Fujiwara",
        apodo: "Takumi",
        rol: "Especialista en Bajadas",
        edad: 18,
        altura: "1.70m",
        peso: "62kg",
        especialidad: "Drift en curvas cerradas y bajadas",
        estilo: "Natural e instintivo",
        coche: { 
          marca: "Toyota", 
          modelo: "Sprinter Trueno GT-APEX", 
          chasis: "AE86",
          motor: "4A-GEU",
          potencia: "130 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1986",
          modificaciones: ["Suspensión TRD", "Frenos TRD", "Neumáticos de competición", "Escape deportivo", "Sistema de refrigeración mejorado"]
        },
        biografia: "El piloto estrella del Project D, Takumi tiene un talento natural para el drifting que complementa perfectamente la técnica de Ryosuke. Su AE86 es legendario por su manejo en las bajadas.",
        curiosidades: [
          "Reparte tofu todas las mañanas",
          "Aprendió a conducir en secreto con su padre",
          "No tiene interés en las carreras hasta conocer a Natsuki",
          "Su técnica es completamente instintiva"
        ],
        logros: [
          "Especialista en bajadas del Project D",
          "Maestría del drift en curvas cerradas",
          "Derrota a múltiples equipos de élite",
          "Técnica de drifting natural e instintiva"
        ]
      },
      {
        nombre: "Keisuke Takahashi",
        apodo: "Keisuke",
        rol: "Especialista en Subidas",
        edad: 22,
        altura: "1.76m",
        peso: "68kg",
        especialidad: "Velocidad y potencia en subidas",
        estilo: "Agresivo y directo",
        coche: { 
          marca: "Mazda", 
          modelo: "Efini RX-7 Type R", 
          chasis: "FD3S",
          motor: "13B-REW",
          potencia: "280 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Amarillo",
          año: "1993",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado", "Sistema de refrigeración mejorado"]
        },
        biografia: "El especialista en subidas del Project D, Keisuke es el piloto más agresivo del equipo. Su FD3S amarillo es reconocible por su potencia y velocidad en las subidas.",
        curiosidades: [
          "Es el más impetuoso del equipo",
          "Tiene una rivalidad amistosa con Takumi",
          "Es muy popular entre las chicas",
          "Su coche es el más llamativo del equipo"
        ],
        logros: [
          "Especialista en subidas del Project D",
          "Piloto más agresivo del equipo",
          "Rival principal de Takumi",
          "Especialista en técnicas de subida"
        ]
      },
    ],
  },
  {
    slug: "emperor",
    nombre: "Emperor",
    zona: "Prefectura de Tochigi",
    descripcion:
      "Equipo especializado en Mitsubishi Lancer Evolution, con fuerte enfoque técnico y disciplina.",
    historia: "Equipo fundado por Kyōichi Sudō, especializado en coches de tracción integral. Su filosofía se basa en la precisión técnica y la disciplina, utilizando exclusivamente Lancer Evolution.",
    filosofia: "Precisión técnica y disciplina. La tracción integral es superior y debe ser dominada completamente.",
    miembros: [
      {
        nombre: "Kyōichi Sudō",
        apodo: "Sudō",
        rol: "Líder del Equipo",
        edad: 25,
        altura: "1.82m",
        peso: "78kg",
        especialidad: "Conducción con tracción integral",
        estilo: "Preciso y disciplinado",
        coche: { 
          marca: "Mitsubishi", 
          modelo: "Lancer Evolution III GSR", 
          chasis: "CE9A",
          motor: "4G63T",
          potencia: "270 CV",
          traccion: "Integral (4WD)",
          transmision: "Manual de 5 velocidades",
          color: "Azul",
          año: "1995",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado", "Sistema de control de tracción"]
        },
        biografia: "El líder disciplinado del Emperor, Sudō es un piloto técnico que cree firmemente en la superioridad de la tracción integral. Su Evo III es el coche más avanzado del equipo.",
        curiosidades: [
          "Es el piloto más disciplinado de la serie",
          "Cree firmemente en la superioridad de la tracción integral",
          "Tiene un enfoque muy técnico de la conducción"
        ],
        logros: [
          "Líder del Emperor",
          "Especialista en tracción integral",
          "Piloto más disciplinado de la serie"
        ]
      },
      {
        nombre: "Seiji Iwaki",
        apodo: "Iwaki",
        rol: "Piloto de Apoyo",
        edad: 23,
        altura: "1.78m",
        peso: "72kg",
        especialidad: "Conducción técnica",
        estilo: "Consistente y confiable",
        coche: { 
          marca: "Mitsubishi", 
          modelo: "Lancer Evolution IV RS", 
          chasis: "CN9A",
          motor: "4G63T",
          potencia: "280 CV",
          traccion: "Integral (4WD)",
          transmision: "Manual de 5 velocidades",
          color: "Rojo",
          año: "1996",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos de competición", "Alerón trasero", "Kit de carrocería"]
        },
        biografia: "El piloto de apoyo del Emperor, Iwaki es un piloto técnico que complementa el estilo de Sudō. Su Evo IV es más modesto pero muy manejable.",
        curiosidades: [
          "Es el piloto de apoyo del equipo",
          "Tiene un estilo más conservador que Sudō",
          "Es muy leal al equipo"
        ],
        logros: [
          "Piloto de apoyo confiable",
          "Especialista en técnicas de tracción integral"
        ]
      },
    ],
  },
  {
    slug: "purple-shadow",
    nombre: "Purple Shadow",
    zona: "Prefectura de Ibaraki",
    descripcion:
      "Dúo veterano apodado God Hand y God Foot por su maestría técnica.",
    historia: "Equipo legendario formado por dos pilotos veteranos conocidos por sus apodos: God Hand y God Foot. Son considerados los mejores pilotos de sus respectivas especialidades.",
    filosofia: "Maestría técnica absoluta. Cada piloto se especializa en una técnica específica hasta dominarla completamente.",
    miembros: [
      {
        nombre: "Toshiya Joshima",
        apodo: "God Hand",
        rol: "Especialista en Técnicas de Mano",
        edad: 28,
        altura: "1.75m",
        peso: "70kg",
        especialidad: "Técnicas de mano y control del volante",
        estilo: "Preciso y técnico",
        coche: { 
          marca: "Honda", 
          modelo: "S2000 (AP1)", 
          chasis: "AP1",
          motor: "F20C",
          potencia: "240 CV",
          traccion: "Trasera",
          transmision: "Manual de 6 velocidades",
          color: "Púrpura",
          año: "1999",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Sistema de dirección mejorado"]
        },
        biografia: "El God Hand, Joshima es un maestro de las técnicas de mano y el control del volante. Su S2000 púrpura es reconocible por su precisión en las curvas.",
        curiosidades: [
          "Es conocido como el God Hand",
          "Especialista en técnicas de mano",
          "Tiene años de experiencia en competición"
        ],
        logros: [
          "Maestro de las técnicas de mano",
          "Piloto veterano legendario",
          "Especialista en control del volante"
        ]
      },
      {
        nombre: "Kozo Hoshino",
        apodo: "God Foot",
        rol: "Especialista en Técnicas de Pie",
        edad: 30,
        altura: "1.80m",
        peso: "75kg",
        especialidad: "Técnicas de pie y control del embrague",
        estilo: "Preciso y técnico",
        coche: { 
          marca: "Nissan", 
          modelo: "Skyline GT-R", 
          chasis: "R34",
          motor: "RB26DETT",
          potencia: "280 CV",
          traccion: "Integral (4WD)",
          transmision: "Manual de 6 velocidades",
          color: "Púrpura",
          año: "1999",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado", "Sistema de control de tracción"]
        },
        biografia: "El God Foot, Hoshino es un maestro de las técnicas de pie y el control del embrague. Su GT-R púrpura es reconocible por su potencia y precisión.",
        curiosidades: [
          "Es conocido como el God Foot",
          "Especialista en técnicas de pie",
          "Tiene décadas de experiencia en competición"
        ],
        logros: [
          "Maestro de las técnicas de pie",
          "Piloto veterano legendario",
          "Especialista en control del embrague"
        ]
      },
    ],
  },
  {
    slug: "toudou-juku",
    nombre: "Toudou Juku (Escuela Toudou)",
    zona: "Prefectura de Tochigi",
    descripcion:
      "Escuela de conducción que forma pilotos con técnica FF avanzada.",
    historia: "Escuela de conducción fundada para enseñar técnicas avanzadas de conducción con tracción delantera (FF). Sus graduados son conocidos por su maestría técnica.",
    filosofia: "Educación y perfección técnica. La tracción delantera puede ser dominada con la técnica correcta.",
    miembros: [
      {
        nombre: "Daiki Ninomiya",
        apodo: "Ninomiya",
        rol: "Instructor Principal",
        edad: 26,
        altura: "1.78m",
        peso: "72kg",
        especialidad: "Técnicas de tracción delantera",
        estilo: "Educativo y técnico",
        coche: { 
          marca: "Honda", 
          modelo: "Civic Type R", 
          chasis: "EK9",
          motor: "B16B",
          potencia: "185 CV",
          traccion: "Delantera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1997",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Sistema de dirección mejorado"]
        },
        biografia: "El instructor principal de la Escuela Toudou, Ninomiya es un maestro de las técnicas de tracción delantera. Su Civic Type R es el coche de demostración de la escuela.",
        curiosidades: [
          "Es instructor de la Escuela Toudou",
          "Especialista en técnicas de tracción delantera",
          "Tiene un enfoque educativo de la conducción"
        ],
        logros: [
          "Instructor principal de la Escuela Toudou",
          "Maestro de las técnicas de tracción delantera",
          "Formador de pilotos técnicos"
        ]
      },
      {
        nombre: "Smiley Sakai",
        apodo: "Smiley",
        rol: "Instructor Asistente",
        edad: 24,
        altura: "1.75m",
        peso: "68kg",
        especialidad: "Técnicas de tracción delantera",
        estilo: "Educativo y técnico",
        coche: { 
          marca: "Honda", 
          modelo: "Integra Type R", 
          chasis: "DC2",
          motor: "B18C",
          potencia: "200 CV",
          traccion: "Delantera",
          transmision: "Manual de 5 velocidades",
          color: "Azul",
          año: "1998",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos de competición", "Alerón trasero", "Kit de carrocería"]
        },
        biografia: "El instructor asistente de la Escuela Toudou, Smiley es un instructor técnico que complementa a Ninomiya. Su Integra Type R es el coche de demostración secundario.",
        curiosidades: [
          "Es instructor asistente de la Escuela Toudou",
          "Especialista en técnicas de tracción delantera",
          "Tiene un enfoque educativo de la conducción"
        ],
        logros: [
          "Instructor asistente de la Escuela Toudou",
          "Especialista en técnicas de tracción delantera",
          "Formador de pilotos técnicos"
        ]
      },
    ],
  },
  {
    slug: "sidewinder",
    nombre: "Sidewinder",
    zona: "Kanagawa (área de la Bahía)",
    descripcion:
      "Equipo de alto nivel en Kanagawa, con fuerte estructura y recursos.",
    historia: "Equipo de élite de Kanagawa fundado por Go Hojo, conocido por su estructura profesional y recursos. Son considerados uno de los equipos más fuertes de la región.",
    filosofia: "Profesionalismo y recursos. La victoria se logra con preparación y recursos adecuados.",
    miembros: [
      {
        nombre: "Go Hojo",
        apodo: "Go",
        rol: "Líder del Equipo",
        edad: 27,
        altura: "1.85m",
        peso: "80kg",
        especialidad: "Potencia bruta y velocidad",
        estilo: "Profesional y calculador",
        coche: { 
          marca: "Nissan", 
          modelo: "GT-R", 
          chasis: "R35",
          motor: "VR38DETT",
          potencia: "480 CV",
          traccion: "Integral (4WD)",
          transmision: "Automática de 6 velocidades",
          color: "Negro",
          año: "2007",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado", "Sistema de control de tracción", "Sistema de navegación GPS"]
        },
        biografia: "El líder profesional del Sidewinder, Go es un piloto experimentado que utiliza recursos y tecnología para ganar. Su GT-R R35 es el coche más avanzado de la serie.",
        curiosidades: [
          "Es el piloto más profesional de la serie",
          "Utiliza tecnología avanzada para ganar",
          "Tiene un enfoque muy calculador de la conducción"
        ],
        logros: [
          "Líder del Sidewinder",
          "Piloto más profesional de la serie",
          "Especialista en tecnología avanzada"
        ]
      },
      {
        nombre: "Rin Hojo",
        apodo: "Rin",
        rol: "Piloto de Apoyo",
        edad: 25,
        altura: "1.78m",
        peso: "70kg",
        especialidad: "Conducción técnica",
        estilo: "Técnico y preciso",
        coche: { 
          marca: "Nissan", 
          modelo: "Silvia", 
          chasis: "S15",
          motor: "SR20DET",
          potencia: "250 CV",
          traccion: "Trasera",
          transmision: "Manual de 6 velocidades",
          color: "Plateado",
          año: "2000",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos slicks", "Alerón trasero", "Kit de carrocería", "Turbo mejorado"]
        },
        biografia: "El piloto de apoyo del Sidewinder, Rin es un piloto técnico que complementa el estilo de Go. Su Silvia S15 es muy manejable y técnica.",
        curiosidades: [
          "Es el piloto de apoyo del equipo",
          "Tiene un estilo más técnico que Go",
          "Es muy leal al equipo"
        ],
        logros: [
          "Piloto de apoyo confiable",
          "Especialista en técnicas de drifting"
        ]
      },
      {
        nombre: "Shinji Inui",
        apodo: "Shinji",
        rol: "Piloto de Apoyo",
        edad: 23,
        altura: "1.72m",
        peso: "65kg",
        especialidad: "Conducción en curvas",
        estilo: "Preciso y técnico",
        coche: { 
          marca: "Toyota", 
          modelo: "Sprinter Trueno", 
          chasis: "AE86 (coupe)",
          motor: "4A-GEU",
          potencia: "130 CV",
          traccion: "Trasera",
          transmision: "Manual de 5 velocidades",
          color: "Blanco",
          año: "1986",
          modificaciones: ["Suspensión ajustable", "Frenos de competición", "Neumáticos de competición", "Escape deportivo"]
        },
        biografia: "El piloto más joven del Sidewinder, Shinji es un piloto prometedor que aprende constantemente. Su AE86 es muy manejable en las curvas.",
        curiosidades: [
          "Es el más joven del equipo",
          "Tiene un estilo más técnico que Go",
          "Es muy prometedor"
        ],
        logros: [
          "Piloto prometedor del equipo",
          "Especialista en curvas"
        ]
      },
    ],
  },
];

export const allTeamSlugs = () => teams.map((t) => t.slug);

export const getTeamBySlug = (slug: string) => teams.find((t) => t.slug === slug);


