const SPONSOR_TIER_ECONOMY = {
  local: { label: "COMERCIO LOCAL", base: [450, 1150], bonus: [2200, 6500], duration: [1, 2] },
  regional: { label: "MARCA REGIONAL", base: [1500, 5200], bonus: [9000, 28000], duration: [1, 3] },
  national: { label: "MARCA NACIONAL", base: [6000, 19000], bonus: [32000, 115000], duration: [2, 3] },
  premium: { label: "SOCIO INTERNACIONAL", base: [26000, 95000], bonus: [160000, 850000], duration: [2, 4] },
  elite: { label: "MARCA GLOBAL", base: [110000, 340000], bonus: [800000, 2800000], duration: [2, 4] },
  shadow: { label: "PLATAFORMA INTERNACIONAL", base: [18000, 130000], bonus: [130000, 1100000], duration: [1, 2] }
};

const SPONSOR_ARCHETYPES = {
  local: { label: "APOYO LOCAL", baseFactor: 0.78, bonusFactor: 0.72, retention: 0.08, objectiveSet: ["finish", "top10", "clean"] },
  bank: { label: "BANCA Y SEGUROS", baseFactor: 1.22, bonusFactor: 0.62, retention: 0.34, objectiveSet: ["finish", "top10", "clean"] },
  energy: { label: "BEBIDA ENERGÉTICA", baseFactor: 0.66, bonusFactor: 1.55, retention: 0.2, objectiveSet: ["top10", "podium", "victory"] },
  technology: { label: "TECNOLOGÍA", baseFactor: 0.96, bonusFactor: 1.02, retention: 0.1, objectiveSet: ["finish", "clean", "fastlap"] },
  mobility: { label: "MOVILIDAD", baseFactor: 0.92, bonusFactor: 1.08, retention: 0.18, objectiveSet: ["finish", "top10", "tirecare"] },
  luxury: { label: "LUJO Y ESTILO", baseFactor: 1.08, bonusFactor: 1.25, retention: 0.26, objectiveSet: ["top10", "podium", "victory"] },
  hospitality: { label: "HOTELERÍA", baseFactor: 1.04, bonusFactor: 0.92, retention: 0.14, objectiveSet: ["finish", "top10", "podium"] },
  speculative: { label: "SERVICIOS DIGITALES", baseFactor: 1.58, bonusFactor: 1.82, retention: 0.12, objectiveSet: ["top10", "podium", "victory"] }
};

const SPONSOR_OBJECTIVES = {
  finish: { label: "TERMINAR SIN ABANDONO", short: "CARRERA TERMINADA" },
  top10: { label: "TERMINAR EL AÑO EN EL TOP 10", short: "TOP 10" },
  clean: { label: "TELEMETRÍA LIMPIA Y SIN CHOQUES", short: "DATOS LIMPIOS" },
  tirecare: { label: "CUIDAR EL AUTO Y LOS NEUMÁTICOS", short: "GESTIÓN LIMPIA" },
  q3: { label: "ALCANZAR LA FASE FINAL DE CLASIFICACIÓN", short: "CLASIFICACIÓN FINAL" },
  fastlap: { label: "MARCAR UNA VUELTA DE REFERENCIA", short: "VUELTA RÁPIDA" },
  podium: { label: "CONSEGUIR AL MENOS UN PODIO", short: "UN PODIO" },
  victory: { label: "GANAR AL MENOS UNA CARRERA", short: "UNA VICTORIA" }
};

const SPONSOR_CATALOGUE = [
  { id: "taller-puente", name: "Taller El Puente", monogram: "TEP", tier: "local", archetype: "local", minAge: 10, minFame: 0, maxFame: 28, description: "Taller mecánico familiar que repara autos, utilitarios y motos del barrio.", market: "MECÁNICA" },
  { id: "panaderia-curva", name: "Panadería La Curva", monogram: "PLC", tier: "local", archetype: "local", minAge: 10, minFame: 0, maxFame: 24, description: "Panadería de barrio conocida por abastecer clubes, escuelas y eventos de fin de semana.", market: "ALIMENTOS" },
  { id: "ferreteria-box12", name: "Ferretería Box 12", monogram: "B12", tier: "local", archetype: "local", minAge: 10, minFame: 0, maxFame: 30, description: "Comercio local de herramientas, pinturas y repuestos para pequeños talleres.", market: "FERRETERÍA" },
  { id: "neumaticos-rios", name: "Neumáticos Ríos", monogram: "NRS", tier: "local", archetype: "mobility", minAge: 10, minFame: 2, maxFame: 34, description: "Gomería regional dedicada a alineación, balanceo y venta de neumáticos.", market: "AUTOMOTOR" },
  { id: "mercado-bandera", name: "Mercado La Bandera", monogram: "MLB", tier: "local", archetype: "local", minAge: 10, minFame: 0, maxFame: 26, description: "Supermercado familiar que financia actividades deportivas de la comunidad.", market: "COMERCIO" },
  { id: "grafica-pole", name: "Gráfica Pole", monogram: "GPL", tier: "local", archetype: "technology", minAge: 10, minFame: 3, maxFame: 32, description: "Imprenta y estudio de cartelería que produce vinilos, números y ropa para equipos locales.", market: "DISEÑO E IMPRESIÓN" },
  { id: "ruta9-logistica", name: "Ruta 9 Logística", monogram: "R9L", tier: "regional", archetype: "mobility", minAge: 12, minFame: 8, maxFame: 48, description: "Operador de transporte terrestre especializado en cargas urgentes y eventos regionales.", market: "LOGÍSTICA" },
  { id: "clinica-vertice", name: "Clínica Vértice", monogram: "CVT", tier: "regional", archetype: "bank", minAge: 13, minFame: 10, maxFame: 50, description: "Red privada de medicina deportiva, rehabilitación y estudios de rendimiento.", market: "SALUD" },
  { id: "union-seguros", name: "Unión Seguros", monogram: "USG", tier: "regional", archetype: "bank", minAge: 14, minFame: 14, maxFame: 62, description: "Aseguradora enfocada en vehículos, comercios y coberturas para pequeñas empresas.", market: "SEGUROS" },
  { id: "volt-rush", name: "Volt Rush", monogram: "VLT", tier: "regional", archetype: "energy", minAge: 13, minFame: 12, maxFame: 58, description: "Marca joven de bebidas energéticas que busca crecer alrededor de deportes de velocidad.", market: "BEBIDAS" },
  { id: "nexa-systems", name: "Nexa Systems", monogram: "NXS", tier: "regional", archetype: "technology", minAge: 14, minFame: 15, maxFame: 70, description: "Empresa de software de gestión, análisis de datos y servicios para compañías medianas.", market: "SOFTWARE" },
  { id: "atlas-hotels", name: "Atlas Hotels", monogram: "ATH", tier: "national", archetype: "hospitality", minAge: 16, minFame: 22, maxFame: 78, description: "Cadena de hoteles urbanos con presencia cerca de aeropuertos y circuitos internacionales.", market: "HOTELERÍA" },
  { id: "banco-delta", name: "Banco Delta", monogram: "BDL", tier: "national", archetype: "bank", minAge: 17, minFame: 25, maxFame: 82, description: "Banco minorista con productos digitales, seguros y financiación para movilidad.", market: "BANCA" },
  { id: "quanta-cloud", name: "Quanta Cloud", monogram: "QTC", tier: "premium", archetype: "technology", minAge: 18, minFame: 38, maxFame: 100, description: "Proveedor internacional de nube, simulación, inteligencia artificial y procesamiento de telemetría.", market: "TECNOLOGÍA" },
  { id: "stratos-pay", name: "Stratos Pay", monogram: "STP", tier: "premium", archetype: "bank", minAge: 18, minFame: 42, maxFame: 100, description: "Plataforma global de pagos corporativos y servicios financieros para viajeros.", market: "FINTECH" },
  { id: "meridian-tailoring", name: "Meridian Tailoring", monogram: "MDN", tier: "premium", archetype: "luxury", minAge: 19, minFame: 48, maxFame: 100, description: "Casa de indumentaria premium que diseña trajes, equipaje y colecciones de viaje.", market: "INDUMENTARIA" },
  { id: "helix-chronographs", name: "Helix Chronographs", monogram: "HLX", tier: "elite", archetype: "luxury", minAge: 20, minFame: 58, maxFame: 100, description: "Manufactura de relojes mecánicos vinculada a la precisión, la ingeniería y las carreras.", market: "RELOJERÍA" },
  { id: "aurum-atelier", name: "Aurum Atelier", monogram: "AUR", tier: "elite", archetype: "luxury", minAge: 21, minFame: 66, maxFame: 100, description: "Firma internacional de joyería artesanal y piezas personalizadas para clientes privados.", market: "JOYERÍA" },
  { id: "grand-apex", name: "Grand Apex Resorts", monogram: "GAR", tier: "elite", archetype: "hospitality", minAge: 21, minFame: 60, maxFame: 100, description: "Grupo de hoteles y resorts de lujo presente en grandes capitales y destinos de competición.", market: "HOTELERÍA DE LUJO" },
  { id: "halo-aviation", name: "Halo Aviation", monogram: "HAV", tier: "elite", archetype: "mobility", minAge: 22, minFame: 72, maxFame: 100, description: "Operador de aviación ejecutiva que conecta centros financieros y grandes eventos deportivos.", market: "AVIACIÓN" },
  { id: "vesper-eyewear", name: "Vesper Eyewear", monogram: "VSP", tier: "premium", archetype: "luxury", minAge: 19, minFame: 50, maxFame: 100, description: "Marca de anteojos de diseño con campañas internacionales de moda y deporte.", market: "MODA" },
  { id: "betgrid24", name: "BetGrid 24", monogram: "BG24", tier: "shadow", archetype: "speculative", minAge: 18, minFame: 18, maxFame: 100, description: "Plataforma de pronósticos deportivos operada mediante socios en distintas jurisdicciones.", market: "ENTRETENIMIENTO DIGITAL", fraudChance: 0.56 },
  { id: "novacoin-circuit", name: "NovaCoin Circuit", monogram: "NVC", tier: "shadow", archetype: "speculative", minAge: 16, minFame: 12, maxFame: 100, description: "Ecosistema de activos digitales que promete convertir interacción de usuarios en rendimientos automáticos.", market: "ACTIVOS DIGITALES", fraudChance: 0.68 },
  { id: "apex-yield", name: "Apex Yield Partners", monogram: "AYP", tier: "shadow", archetype: "speculative", minAge: 19, minFame: 22, maxFame: 100, description: "Club privado de inversión con acceso por invitación, estructura internacional y liquidaciones trimestrales.", market: "INVERSIONES", fraudChance: 0.62 },
  { id: "luckylap", name: "LuckyLap", monogram: "LLP", tier: "shadow", archetype: "speculative", minAge: 18, minFame: 16, maxFame: 100, description: "Casa de apuestas online que anuncia una licencia regional en proceso de expansión internacional.", market: "APUESTAS ONLINE", fraudChance: 0.6 }
];
