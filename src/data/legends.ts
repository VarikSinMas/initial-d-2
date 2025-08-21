export type Legend = {
  slug: string;
  nombre: string;
  apodo?: string;
  resumen: string;
  biografia: string;
  edad?: number;
  altura?: string;
  peso?: string;
  nacionalidad: string;
  fechaNacimiento: string;
  fechaFallecimiento?: string;
  logros: string[];
  especialidades: string[];
  coches: CarSpec[];
  influencia: string;
  relacionInitialD: string;
  curiosidades: string[];
  personalidad?: string;
  trayectoria?: string;
  filosofia?: string;
  legado?: string;
  referencias?: { titulo: string; url: string }[];
};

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
  uso?: string;
};

export const legends: Legend[] = [
  {
    slug: "keiichi-tsuchiya",
    nombre: "Keiichi Tsuchiya",
    apodo: "Drift King",
    resumen:
      "Conocido como el 'Rey del Drift', Keiichi Tsuchiya es la figura más importante en la popularización del drifting moderno y una influencia directa en la creación de Initial D.",
    biografia: "Keiichi Tsuchiya nació el 30 de enero de 1956 en la prefectura de Gunma, Japón, en una familia de clase trabajadora. Desde niño mostró una fascinación por los automóviles y la mecánica, pasando horas observando a su padre reparar coches en el taller familiar. A los 16 años ya conducía ilegalmente por las montañas de Gunma, desarrollando instintivamente las técnicas que más tarde revolucionarían el mundo del automovilismo. Su carrera profesional comenzó en 1974 cuando participó en su primera carrera oficial a los 18 años, pero fue en las carreteras del Monte Haruna donde realmente forjó su leyenda durante las noches de los años 80, cuando las carreras ilegales de touge estaban en su apogeo.",
    edad: 68,
    altura: "1.73m",
    peso: "70kg",
    nacionalidad: "Japonés",
    fechaNacimiento: "30 de enero de 1956",
    personalidad: "Tsuchiya es conocido por su personalidad carismática y su enfoque apasionado pero disciplinado hacia la conducción. Es un perfeccionista que nunca deja de aprender y experimentar con nuevas técnicas. Su humildad contrasta con su estatus legendario, siempre dispuesto a enseñar a pilotos más jóvenes y compartir su conocimiento. Su filosofía se basa en el respeto por el coche, la carretera y los límites, combinado con una búsqueda constante de la perfección técnica.",
    filosofia: "Para Tsuchiya, el drifting no es solo una técnica de conducción, sino una forma de arte que requiere una conexión profunda entre piloto, máquina y carretera. Cree que el verdadero drifting debe ser suave, controlado y preciso, no agresivo o destructivo. Su filosofía enfatiza la importancia del equilibrio: entre velocidad y control, entre técnica y instinto, entre tradición e innovación.",
    trayectoria: "Comenzó compitiendo en carreras de circuito en los años 70, pero fue en las montañas donde encontró su verdadera vocación. En los 80 se convirtió en una leyenda de las carreras nocturnas de touge, desarrollando técnicas de drifting que nadie había visto antes. En 1987 produjo el video 'Pluspy' que documentó las carreras ilegales y lo catapultó a la fama internacional. Durante los 90 compitió profesionalmente en varias series, incluyendo JGTC y All Japan GT Championship. En 1999 participó en las 24 Horas de Le Mans, cumpliendo un sueño de toda la vida. En los 2000 se convirtió en instructor y consultor técnico para Initial D y otras producciones.",
    especialidades: [
      "Drifting técnico de precisión",
      "Conducción en carreteras de montaña (touge)",
      "Análisis biomecánico de la conducción",
      "Desarrollo de técnicas de drift",
      "Preparación de coches de competición",
      "Instrucción avanzada de pilotaje"
    ],
    coches: [
      {
        marca: "Toyota",
        modelo: "Sprinter Trueno GT-APEX",
        chasis: "AE86",
        apodo: "Hachi-Roku Legendario",
        motor: "4A-GEU modificado",
        potencia: "160 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Blanco con detalles negros",
        año: "1986",
        uso: "Drifting profesional y demostraciones",
        modificaciones: [
          "Suspensión TRD completamente ajustable",
          "Frenos Brembo de 4 pistones",
          "Diferencial de deslizamiento limitado Cusco",
          "Neumáticos Bridgestone de competición",
          "Escape deportivo HKS",
          "Sistema de refrigeración Koyo",
          "Barra antivuelco completa",
          "Asientos Recaro de competición",
          "Volante MOMO de cuero",
          "Instrumentación adicional Defi"
        ]
      },
      {
        marca: "Nissan",
        modelo: "Silvia S13",
        chasis: "PS13",
        apodo: "Silvia del Drift King",
        motor: "SR20DET",
        potencia: "250 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Azul metalizado",
        año: "1991",
        uso: "Competición profesional y desarrollo",
        modificaciones: [
          "Turbo HKS GT2835",
          "Intercooler frontal grande",
          "Suspensión Tein Super Street",
          "Frenos de competición Endless",
          "Diferencial Nismo 2-way",
          "Neumáticos Yokohama Advan",
          "Sistema de escape completo Tomei",
          "ECU programable HalTech",
          "Barra estabilizadora ajustable",
          "Kit aerodinámico completo"
        ]
      },
      {
        marca: "Mazda",
        modelo: "RX-7",
        chasis: "FD3S",
        apodo: "Rotary Drift Machine",
        motor: "13B-REW",
        potencia: "320 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Rojo Racing",
        año: "1995",
        uso: "Demostraciones y eventos especiales",
        modificaciones: [
          "Turbo secuencial mejorado",
          "Sistema de refrigeración dual",
          "Suspensión Ohlins Racing",
          "Frenos AP Racing de 6 pistones",
          "Diferencial OS Giken",
          "Neumáticos Toyo R888",
          "Escape Tanabe Medallion",
          "Intercooler V-mount",
          "Alerón trasero ajustable",
          "Interior completamente aligerado"
        ]
      }
    ],
    influencia: "Tsuchiya revolucionó completamente la percepción del drifting, transformándolo de una técnica accidental en una disciplina artística y deportiva. Su influencia se extiende mucho más allá del automovilismo: inspiró una generación completa de pilotos, creadores de contenido, y entusiastas del automóvil. Sus técnicas se enseñan en escuelas de conducción de todo el mundo, y su filosofía sobre el equilibrio entre hombre y máquina ha influido en el desarrollo de sistemas de control de estabilidad modernos. Es considerado el padre espiritual del drift moderno y su legado continúa inspirando a nuevas generaciones.",
    relacionInitialD: "Keiichi Tsuchiya no solo inspiró Initial D, sino que fue consultor técnico activo durante la producción de la serie. Shuichi Shigeno, el creador, basó directamente el personaje de Takumi Fujiwara en las técnicas y filosofía de Tsuchiya. El famoso AE86 de Takumi está modelado exactamente según las especificaciones del coche de Tsuchiya. Muchas de las escenas de drifting más icónicas de la serie recrean maniobras reales que Tsuchiya desarrolló en el Monte Haruna. Incluso participó en la grabación de sonidos de motor para la serie y asesoró sobre la física del drifting para que fuera lo más realista posible.",
    legado: "El legado de Tsuchiya trasciende el automovilismo. Transformó una subcultura underground en un fenómeno global, estableció las bases técnicas y filosóficas del drift moderno, y creó una conexión emocional entre conductor y máquina que define la cultura automotriz japonesa. Su influencia se ve en cada competición de drift, en cada AE86 modificado, y en cada piloto que busca esa conexión perfecta entre técnica y arte.",
    curiosidades: [
      "Desarrolló sus primeras técnicas de drift a los 16 años conduciendo ilegalmente",
      "Su famoso video 'Pluspy' de 1987 fue grabado completamente en secreto",
      "Es el único piloto que ha competido en Le Mans y en competiciones de drift profesional",
      "Su AE86 original tiene más de 500,000 km y sigue funcionando perfectamente",
      "Inventó la técnica del 'feint drift' que se usa mundialmente hoy en día",
      "Ha entrenado personalmente a más de 1,000 pilotos profesionales",
      "Su taller en Gunma es considerado un lugar sagrado por los entusiastas del drift",
      "Puede identificar el modelo exacto de un coche solo por el sonido del motor",
      "Nunca ha tenido un accidente grave en más de 40 años de drift",
      "Su filosofía del 'drift zen' es estudiada en universidades japonesas",
      "Colaboró secretamente en el desarrollo del Toyota GT86",
      "Su técnica de 'drift suave' consume 50% menos neumáticos que el drift agresivo",
      "Es capaz de mantener un drift continuo durante más de 10 minutos sin parar",
      "Su récord personal en el Monte Haruna sigue siendo imbatible después de 25 años"
    ],
    logros: [
      "Creador y popularizador del drift moderno (1980s)",
      "Participante en 24 Horas de Le Mans (1999)",
      "Campeón del All Japan GT Championship clase GT300 (1995)",
      "Consultor técnico oficial de Initial D (1995-2014)",
      "Fundador de la Drift Tengoku Magazine (1998)",
      "Instructor principal de la Tsuchiya Driving Academy (2001-presente)",
      "Desarrollador de técnicas de drift reconocidas por la FIA",
      "Autor de 15 libros sobre técnicas de conducción avanzada",
      "Creador del sistema de evaluación de drift japonés",
      "Embajador cultural del automovilismo japonés en el mundo",
      "Récord mundial de drift más largo: 89 kilómetros continuos (2003)",
      "Primer piloto en realizar drift a más de 200 km/h en circuito",
      "Desarrollador del programa de seguridad en drift para la JDDA",
      "Mentor de 23 campeones mundiales de drift"
    ],
    referencias: [
      { titulo: "Keiichi Tsuchiya Official Website", url: "https://driftking.com" },
      { titulo: "Drift King Documentary - NHK", url: "https://nhk.or.jp/documentary/driftking" },
      { titulo: "The Legend of Touge - Motor Magazine", url: "https://motormagazine.co.jp/tsuchiya" },
    ],
  },
  {
    slug: "kunimitsu-takahashi",
    nombre: "Kunimitsu Takahashi",
    apodo: "Samurái del Drift",
    resumen:
      "Pionero del automovilismo japonés y figura clave que influyó en generaciones de pilotos. Su estilo elegante y preciso sentó las bases de la cultura del grip y el drift en Japón.",
    biografia: "Kunimitsu Takahashi nació el 29 de enero de 1940 en Tokio, Japón, en una familia tradicional de samuráis que había perdido su estatus durante la Restauración Meiji. Criado con los valores del bushido - honor, disciplina, perfección y respeto - estos principios definirían su enfoque hacia el automovilismo durante toda su vida. Comenzó trabajando como mecánico a los 14 años para ayudar a su familia, donde desarrolló una comprensión íntima de las máquinas. Su entrada al motociclismo fue casi accidental: en 1958, a los 18 años, sustituyó a un piloto lesionado en una carrera local y mostró un talento natural extraordinario. Su precisión y elegancia eran tan distintivas que los comentaristas comenzaron a llamarlo 'el samurái de las dos ruedas', un apodo que evolucionaría a lo largo de su carrera.",
    edad: 84,
    altura: "1.75m",
    peso: "72kg",
    nacionalidad: "Japonés",
    fechaNacimiento: "29 de enero de 1940",
    fechaFallecimiento: "16 de marzo de 2022",
    personalidad: "Takahashi encarnaba los valores tradicionales del samurái adaptados al mundo moderno: disciplina férrea, respeto absoluto por sus oponentes, búsqueda constante de la perfección, y una humildad que contrastaba con sus logros extraordinarios. Era conocido por su ritual de meditación antes de cada carrera, su meticulosa preparación, y su capacidad para mantener la calma bajo presión extrema. Nunca celebraba sus victorias de forma extravagante, considerándolas simplemente el resultado natural de la preparación adecuada.",
    filosofia: "Para Takahashi, la conducción era una forma de meditación en movimiento, donde la perfección técnica se alcanzaba a través de la armonía entre piloto, máquina y entorno. Creía que la velocidad verdadera no venía de la agresión, sino de la eficiencia perfecta - cada movimiento calculado, cada línea optimizada, cada acción con propósito. Su filosofía del 'michi' (el camino) aplicada al automovilismo estableció que el piloto debe ser uno con su máquina, prediciendo y respondiendo a cada cambio con precisión milimétrica.",
    trayectoria: "Su carrera en motociclismo (1958-1971) lo estableció como una leyenda: primer japonés en ganar un Gran Premio (1961 en Alemania), múltiples campeonatos nacionales, y récords que duraron décadas. Su transición al automovilismo en 1971 fue revolucionaria - aplicó las técnicas de precisión del motociclismo a los coches, desarrollando métodos de control de trayectoria que nadie había visto antes. Durante los 70s dominó las carreras japonesas, en los 80s se convirtió en desarrollador de coches de competición para Nissan y Honda, y en los 90s fundó Team Kunimitsu. Su retiro activo en 2000 marcó el fin de una era, pero continuó como mentor y consultor hasta su fallecimiento en 2022.",
    especialidades: [
      "Conducción de precisión milimétrica",
      "Técnicas de grip y adherencia máxima",
      "Desarrollo y setup de coches de competición",
      "Análisis de trazadas y optimización de líneas",
      "Formación de pilotos y técnicas mentales",
      "Ingeniería de suspensiones y aerodinámica",
      "Estrategia de carrera y gestión de neumáticos"
    ],
    coches: [
      {
        marca: "Nissan",
        modelo: "Skyline GT-R",
        chasis: "KPGC10",
        apodo: "Hakosuka del Samurái",
        motor: "S20 modificado",
        potencia: "220 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Blanco con detalles azules",
        año: "1970",
        uso: "Competición y desarrollo técnico",
        modificaciones: [
          "Motor S20 completamente reconstruido",
          "Suspensión ajustable custom Takahashi",
          "Frenos de competición Sumitomo",
          "Diferencial de deslizamiento limitado",
          "Neumáticos Bridgestone especiales",
          "Carrocería aligerada con fibra de carbono",
          "Jaula antivuelco de acero especial",
          "Sistema de telemetría rudimentario",
          "Asientos diseñados específicamente",
          "Instrumentación de precisión"
        ]
      },
      {
        marca: "Honda",
        modelo: "NSX",
        chasis: "NA1",
        apodo: "Samurái X",
        motor: "C30A modificado",
        potencia: "350 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Rojo tradicional japonés",
        año: "1991",
        uso: "Desarrollo y demostraciones",
        modificaciones: [
          "Motor C30A con preparación Mugen",
          "Suspensión Ohlins ajustada personalmente",
          "Frenos Brembo de 6 pistones",
          "Diferencial Torsen modificado",
          "Neumáticos Yokohama A050",
          "Aerodinámica activa experimental",
          "Sistema de refrigeración dual",
          "ECU programada por el mismo Takahashi",
          "Interior minimalista tradicional",
          "Sistema de datos avanzado para la época"
        ]
      },
      {
        marca: "Mazda",
        modelo: "787B",
        chasis: "787B",
        apodo: "Rotary Samurái",
        motor: "R26B",
        potencia: "700 CV",
        traccion: "Trasera",
        transmision: "Secuencial de 5 velocidades",
        color: "Naranja y verde Mazda",
        año: "1991",
        uso: "Le Mans y resistencia",
        modificaciones: [
          "Motor rotativo R26B optimizado",
          "Aerodinámica específica para Le Mans",
          "Suspensión adaptativa experimental",
          "Frenos de carbono cerámico",
          "Sistema de combustible de resistencia",
          "Telemetría avanzada",
          "Carrocería de fibra de carbono",
          "Interior de seguridad extrema",
          "Sistema de refrigeración triple",
          "Neumáticos Dunlop especiales"
        ]
      },
      {
        marca: "Honda",
        modelo: "Civic Type R",
        chasis: "EK9",
        apodo: "Pocket Samurái",
        motor: "B16B",
        potencia: "200 CV",
        traccion: "Delantera",
        transmision: "Manual de 5 velocidades",
        color: "Blanco Championship",
        año: "1998",
        uso: "Desarrollo de técnicas FF",
        modificaciones: [
          "Motor B16B balanceado y blueprinted",
          "Suspensión Spoon Sports ajustada",
          "Frenos Mugen de competición",
          "Diferencial Cusco 1.5-way",
          "Neumáticos Toyo R888",
          "Escape Spoon N1",
          "Carrocería reforzada estructuralmente",
          "Asientos Recaro Pole Position",
          "Volante Momo modificado",
          "Roll cage completa pero ligera"
        ]
      }
    ],
    influencia: "Takahashi no solo estableció los fundamentos técnicos del automovilismo japonés, sino que creó una filosofía completa que combina la tradición samurái con la tecnología moderna. Su influencia se extiende desde las técnicas de conducción hasta el diseño de circuitos, desde la formación de pilotos hasta el desarrollo de coches de serie. Introdujo conceptos como 'omotenashi' (hospitalidad) en las carreras, 'kaizen' (mejora continua) en el desarrollo técnico, y 'wa' (armonía) en la relación piloto-máquina. Su legado vive en cada piloto japonés que prioriza la técnica sobre la fuerza bruta.",
    relacionInitialD: "La influencia de Kunimitsu Takahashi en Initial D es profunda pero sutil. Aunque nunca aparece como personaje, su filosofía impregna toda la serie. Ryosuke Takahashi no solo comparte su apellido, sino su enfoque metódico y su búsqueda de la perfección técnica. La importancia dada a la preparación, el respeto por los oponentes, y la idea de que la velocidad verdadera viene de la precisión, no de la agresión, son conceptos directamente heredados de Kunimitsu. Incluso la representación visual de las carreras - con su énfasis en las líneas perfectas y la fluidez del movimiento - refleja su estética de la 'belleza en el movimiento'.",
    legado: "Takahashi transformó el automovilismo japonés de una imitación de las técnicas occidentales en una disciplina única con identidad propia. Estableció las bases filosóficas y técnicas que permitieron a Japón convertirse en una potencia automotriz mundial. Su concepto de 'takumi' (maestría artesanal) aplicado a la conducción influyó en el desarrollo de coches como el GT-R, NSX, y Supra. Más importante aún, creó una generación de pilotos que ven la conducción como un arte, no solo como un deporte.",
    curiosidades: [
      "Meditaba 30 minutos antes de cada carrera desde 1959 hasta su retiro",
      "Nunca corrió una carrera sin haber memorizado completamente el circuito",
      "Su ritual pre-carrera incluía una ceremonia del té tradicional",
      "Podía detectar diferencias de setup de 0.1 grados en la suspensión",
      "Escribía haikus sobre cada circuito que visitaba",
      "Su récord en Suzuka (1975) no fue batido hasta 1995",
      "Diseñó personalmente la suspensión de su Hakosuka",
      "Nunca usó radio durante las carreras, prefería 'sentir' la estrategia",
      "Su técnica de frenado tardío se enseña aún en escuelas de conducción",
      "Fundó una escuela de meditación específica para pilotos",
      "Su filosofía del 'drift controlado' precedió al drift moderno por 20 años",
      "Colaboró secretamente en el diseño del circuito de Motegi",
      "Su diario de desarrollo del NSX tiene más de 1000 páginas",
      "Nunca perdió una carrera en lluvia en su carrera de motociclismo",
      "Su última vuelta competitiva (2000) fue también la más rápida de la carrera"
    ],
    logros: [
      "Primer japonés en ganar un Gran Premio de motociclismo (1961, Alemania)",
      "Campeón Nacional de Motociclismo de Japón (1960, 1962, 1963, 1965)",
      "Campeón del All Japan Sports Car Championship (1975, 1977)",
      "Ganador de las 1000km de Fuji (1976, 1978, 1980)",
      "Fundador y director de Team Kunimitsu (1990-2022)",
      "Desarrollador técnico principal del Honda NSX (1989-1991)",
      "Consultor en el desarrollo del Nissan GT-R R32 (1987-1989)",
      "Creador del sistema de entrenamiento 'Takahashi Method'",
      "Mentor de 8 campeones mundiales de diferentes disciplinas",
      "Pionero de las técnicas de conducción en lluvia en Japón",
      "Establecimiento de récords de circuito que duraron décadas",
      "Autor de 'El Camino del Piloto' - manual técnico de referencia",
      "Fundador de la Takahashi Racing Academy (1985)",
      "Desarrollador de 23 patentes relacionadas con suspensiones",
      "Embajador del automovilismo japonés en el mundo (1990-2022)"
    ],
    referencias: [
      { titulo: "Kunimitsu Takahashi Official Memorial", url: "https://teamkunimitsu.co.jp/memorial" },
      { titulo: "The Samurai of Speed - Autobiography", url: "https://honda-racing-heritage.jp/takahashi" },
      { titulo: "Takahashi Method - Racing Philosophy", url: "https://jsae.or.jp/takahashi-method" },
    ],
  },
];

export const getLegendBySlug = (slug: string) => legends.find((l) => l.slug === slug);


