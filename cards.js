const CARD_RARITIES = {
  normal: { label: "NORMAL", points: 3 },
  rare: { label: "RARA", points: 5 },
  legendary: { label: "DORADA", points: 10 }
};

const CARD_STATS = ["speed", "pace", "fitness", "aggression", "consistency"];

const NORMAL_CARD_TITLES = [
  "Frenada tardía", "Salida lanzada", "Curva rápida", "Rebufo medido", "Manos suaves", "Aceleración progresiva", "Vuelta de clasificación", "Entrada decidida", "Punto de cuerda", "Último sector",
  "Ritmo de metrónomo", "Tanda larga", "Vuelta repetible", "Puesta a punto base", "Trabajo de sectores", "Neumático constante", "Paso por curva", "Referencia estable", "Plan de carrera", "Kilómetros útiles",
  "Cuello preparado", "Resistencia al calor", "Respiración controlada", "Entrenamiento de brazos", "Hidratación exacta", "Postura eficiente", "Recuperación rápida", "Fuerza de volante", "Últimas diez vueltas", "Trabajo aeróbico",
  "Primera maniobra", "Defensa firme", "Hueco interior", "Exterior valiente", "Salida agresiva", "Codo a codo", "Reinicio atento", "Presión al líder", "Última vuelta", "Ataque calculado",
  "Cero errores", "Material intacto", "Lectura del grip", "Control de derrape", "Margen inteligente", "Mecánica cuidada", "Maniobra limpia", "Cabeza fría", "Vuelta segura", "Final asegurado",
  "Base completa", "Sesión equilibrada", "Tres sectores", "Aprendizaje mixto", "Plan del ingeniero", "Lectura del rival", "Carrera simulada", "Decisión bajo presión", "Adelantamiento limpio", "Defensa y ataque",
  "Buscar el límite", "Frenada al borde", "Atacar cada hueco", "Clasificación total", "Stint interminable", "Aguantar el dolor", "Setup extremo", "Sobreviraje buscado", "Presión sin descanso", "Todo o nada"
];

const RARE_CARD_TITLES = [
  "Vuelta perfecta", "Instinto de pole", "Sensibilidad al límite", "Talento natural", "Telemetría reveladora",
  "Ritmo imposible", "Precisión de reloj", "Tanda de referencia", "Memoria muscular", "Conexión con la máquina",
  "Atleta del paddock", "Concentración de hierro", "Reserva física", "Mente incansable", "Preparación élite",
  "Pole o muro", "Laboratorio nocturno", "Depredador de frenada", "Entrenamiento espartano", "Máquina sobre el filo"
];

const LEGENDARY_CARD_TITLES = [
  "Predestinado", "Lluvia maestra", "Vuelta de otro planeta", "Sangre fría", "Talento generacional",
  "Remontada imposible", "Uno con la máquina", "El precio de la gloria", "Temporada de hierro", "Sin levantar"
];

const NORMAL_CARD_FOCUS = [
  ...Array(10).fill("speed"),
  ...Array(10).fill("pace"),
  ...Array(10).fill("fitness"),
  ...Array(10).fill("aggression"),
  ...Array(10).fill("consistency"),
  null, null, "pace", null, "pace", "pace", "pace", "consistency", "consistency", "aggression"
];

const RARE_CARD_FOCUS = [
  ...Array(5).fill("speed"),
  ...Array(5).fill("pace"),
  ...Array(5).fill("fitness")
];

const CARD_MIN_AGES = {
  "Clasificación total": 10,
  "Buscar el límite": 12,
  "Frenada al borde": 12,
  "Stint interminable": 12,
  "Setup extremo": 12,
  "Atacar cada hueco": 14,
  "Sobreviraje buscado": 14,
  "Presión sin descanso": 14,
  "Atleta del paddock": 14,
  "Mente incansable": 14,
  "Preparación élite": 14,
  "Depredador de frenada": 14,
  "Temporada de hierro": 14,
  "Pole o muro": 16,
  "Laboratorio nocturno": 16,
  "Entrenamiento espartano": 16,
  "Máquina sobre el filo": 16,
  "Todo o nada": 16,
  "Sin levantar": 16,
  "Aguantar el dolor": 18,
  "El precio de la gloria": 18
};

function cardSlug(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function compactStats(values = {}) {
  return Object.fromEntries(CARD_STATS.filter((stat) => values[stat]).map((stat) => [stat, values[stat]]));
}

function cardBuildSignature(card) {
  const group = (prefix, values = {}) => CARD_STATS.map((stat) => `${prefix}:${stat}:${values[stat] ?? 0}`).join("|");
  return [group("up", card.effects), group("permanent", card.permanentPenalties), group("season", card.temporaryEffects)].join("|");
}

function statCompositions(total, index = 0, draft = {}, output = []) {
  if (index === CARD_STATS.length - 1) {
    output.push({ ...draft, [CARD_STATS[index]]: total });
    return output;
  }
  for (let value = 0; value <= total; value += 1) {
    statCompositions(total - value, index + 1, { ...draft, [CARD_STATS[index]]: value }, output);
  }
  return output;
}

function blueprintBalanceScore(blueprint) {
  const positiveValues = Object.values(blueprint.effects).filter(Boolean);
  const spread = positiveValues.length;
  const peak = Math.max(...positiveValues);
  return -Math.abs(spread - 2) * 12 + peak * 4;
}

function buildGeneratedBlueprints(points, count, reservedSignatures = new Set(), focusStats = []) {
  const families = [[], [], []];
  const baseCompositions = statCompositions(points)
    .map((effects) => ({ effects: compactStats(effects), permanentPenalties: {}, temporaryEffects: {}, seasonRiskBonus: 0 }));
  const temporaryTradeoffs = statCompositions(points + 1).flatMap((effects) => CARD_STATS
    .filter((stat) => !effects[stat])
    .map((stat) => ({ effects: compactStats(effects), permanentPenalties: {}, temporaryEffects: { [stat]: -1 }, seasonRiskBonus: 5 })));
  const permanentTradeoffs = statCompositions(points + 2).flatMap((effects) => CARD_STATS
    .filter((stat) => !effects[stat])
    .map((stat) => ({ effects: compactStats(effects), permanentPenalties: { [stat]: -2 }, temporaryEffects: {}, seasonRiskBonus: 2 })));

  [baseCompositions, temporaryTradeoffs, permanentTradeoffs].forEach((family, familyIndex) => {
    families[familyIndex] = family.sort((first, second) => blueprintBalanceScore(second) - blueprintBalanceScore(first));
  });

  const selected = [];
  const signatures = new Set(reservedSignatures);
  while (selected.length < count && families.some((family) => family.length)) {
    const focusStat = focusStats[selected.length] ?? null;
    const familyOrder = [selected.length % families.length, (selected.length + 1) % families.length, (selected.length + 2) % families.length];
    let blueprint = null;
    for (const familyIndex of familyOrder) {
      const family = families[familyIndex];
      const candidateIndex = family.findIndex((candidate) => {
        if (!focusStat) return true;
        const peak = Math.max(...Object.values(candidate.effects));
        return (candidate.effects[focusStat] ?? 0) === peak && peak > 0;
      });
      if (candidateIndex >= 0) {
        [blueprint] = family.splice(candidateIndex, 1);
        break;
      }
    }
    if (!blueprint) {
      const fallbackFamily = families.find((family) => family.length);
      blueprint = fallbackFamily?.shift() ?? null;
    }
    if (!blueprint) continue;
    const signature = cardBuildSignature(blueprint);
    if (signatures.has(signature)) continue;
    signatures.add(signature);
    const aggression = blueprint.effects.aggression ?? 0;
    const consistency = blueprint.effects.consistency ?? 0;
    blueprint.riskFactor = Math.max(0.35, Math.min(2.1, 0.82 + aggression * 0.11 - consistency * 0.08));
    selected.push(blueprint);
  }
  if (selected.length !== count) throw new Error(`No se pudieron generar ${count} cartas únicas de ${points} puntos.`);
  return selected;
}

const SPECIAL_NORMAL_CARDS = {
  "Base completa": { effects: { speed: 1, pace: 1, consistency: 1 }, copy: "Construís una base simple: una vuelta rápida, un ritmo sostenible y menos errores." },
  "Sesión equilibrada": { effects: { speed: 1, pace: 1, fitness: 1 }, copy: "Repartís el trabajo entre rendimiento inmediato, tandas y preparación física." },
  "Tres sectores": { effects: { speed: 1, pace: 1, aggression: 1 }, copy: "Dividís la pista y atacás cada sector con una intención distinta." },
  "Aprendizaje mixto": { effects: { pace: 1, fitness: 1, consistency: 1 }, copy: "Combinás vueltas, preparación y repetición sin llevar ningún área al extremo." },
  "Plan del ingeniero": { effects: { pace: 2, consistency: 1 }, copy: "Seguís un programa técnico que prioriza sostener el tiempo sin cometer errores." },
  "Lectura del rival": { effects: { pace: 1, aggression: 1, consistency: 1 }, copy: "Estudiás dónde atacar y cómo mantenerte cerca sin perder el control." },
  "Carrera simulada": { effects: { speed: 1, pace: 2 }, copy: "Reproducís clasificación, largada y tanda larga dentro de una misma sesión." },
  "Decisión bajo presión": { effects: { pace: 1, consistency: 2 }, copy: "Practicás elecciones rápidas sin abandonar el plan de carrera." },
  "Adelantamiento limpio": { effects: { aggression: 1, consistency: 2 }, copy: "Ensayás una maniobra firme que conserva margen para evitar el contacto." },
  "Defensa y ataque": { effects: { speed: 1, aggression: 2 }, copy: "Alternás vueltas de ataque y defensa para responder con decisión." },
  "Buscar el límite": { effects: { speed: 5 }, permanentPenalties: { consistency: -2 }, temporaryEffects: {}, riskFactor: 1.55, seasonRiskBonus: 8, copy: "Reprogramás tu manejo para ganar velocidad pura, pero perdés regularidad de manera permanente." },
  "Frenada al borde": { effects: { speed: 3, aggression: 1 }, permanentPenalties: {}, temporaryEffects: { consistency: -1 }, riskFactor: 1.45, seasonRiskBonus: 10, copy: "Ganás metros en cada frenada y aceptás una temporada con menos margen de error." },
  "Atacar cada hueco": { effects: { aggression: 5 }, permanentPenalties: { consistency: -2 }, temporaryEffects: {}, riskFactor: 1.6, seasonRiskBonus: 12, copy: "Convertís cualquier espacio en una oportunidad y el hábito te vuelve menos consistente para siempre." },
  "Clasificación total": { effects: { speed: 3, pace: 1 }, permanentPenalties: {}, temporaryEffects: { fitness: -1 }, riskFactor: 1.25, seasonRiskBonus: 7, copy: "Preparás una vuelta explosiva que deja más fatiga acumulada durante la temporada." },
  "Stint interminable": { effects: { pace: 3, fitness: 1 }, permanentPenalties: {}, temporaryEffects: { consistency: -1 }, riskFactor: 1.1, seasonRiskBonus: 8, copy: "Girás hasta encontrar un ritmo superior, aunque el desgaste mental afecta tu regularidad este año." },
  "Aguantar el dolor": { effects: { fitness: 5 }, permanentPenalties: { consistency: -2 }, temporaryEffects: {}, riskFactor: 1.05, seasonRiskBonus: 5, copy: "Forzás el cuerpo para soportar tandas durísimas, pero adquirís una técnica menos precisa." },
  "Setup extremo": { effects: { pace: 3, speed: 1 }, permanentPenalties: {}, temporaryEffects: { consistency: -1 }, riskFactor: 1.35, seasonRiskBonus: 9, copy: "Elegís una puesta a punto rápida y nerviosa que exige más correcciones durante el año." },
  "Sobreviraje buscado": { effects: { speed: 4, aggression: 1 }, permanentPenalties: { consistency: -2 }, temporaryEffects: {}, riskFactor: 1.5, seasonRiskBonus: 11, copy: "Aprendés a rotar el kart con agresividad y sacrificás parte de tu estabilidad para siempre." },
  "Presión sin descanso": { effects: { aggression: 3, pace: 1 }, permanentPenalties: {}, temporaryEffects: { fitness: -1 }, riskFactor: 1.35, seasonRiskBonus: 9, copy: "Entrenás para no dejar respirar al rival, pero terminás la temporada con más fatiga." },
  "Todo o nada": { effects: { speed: 3, aggression: 2 }, permanentPenalties: { fitness: -2 }, temporaryEffects: {}, riskFactor: 1.8, seasonRiskBonus: 14, copy: "Construís una conducción explosiva, pero el esfuerzo reduce tu resistencia de forma permanente." }
};

const SPECIAL_RARE_CARDS = {
  "Pole o muro": { effects: { speed: 6, aggression: 2 }, permanentPenalties: { consistency: -3 }, temporaryEffects: {}, riskFactor: 1.85, seasonRiskBonus: 15, copy: "Liberás velocidad extraordinaria, pero buscar ese límite destruye consistencia de forma permanente." },
  "Laboratorio nocturno": { effects: { pace: 4, speed: 2 }, permanentPenalties: {}, temporaryEffects: { fitness: -1 }, riskFactor: 1.15, seasonRiskBonus: 7, copy: "Encontrás una puesta a punto muy rápida después de una sesión que deja fatiga acumulada." },
  "Depredador de frenada": { effects: { aggression: 4, speed: 3 }, permanentPenalties: {}, temporaryEffects: { consistency: -2 }, riskFactor: 1.9, seasonRiskBonus: 16, copy: "Transformás cada frenada en un ataque, con una temporada de regularidad reducida." },
  "Entrenamiento espartano": { effects: { fitness: 6, pace: 2 }, permanentPenalties: { speed: -3 }, temporaryEffects: {}, riskFactor: 1.15, seasonRiskBonus: 5, copy: "Tu físico da un salto enorme, pero la sobrecarga te quita velocidad pura para siempre." },
  "Máquina sobre el filo": { effects: { speed: 4, pace: 2, aggression: 1 }, permanentPenalties: {}, temporaryEffects: { consistency: -2 }, riskFactor: 1.75, seasonRiskBonus: 12, copy: "Una configuración radical desbloquea rendimiento con estabilidad reducida durante el año." }
};

const LEGENDARY_BLUEPRINTS = {
  "Predestinado": { effects: { speed: 3, pace: 3, consistency: 2, aggression: 2 }, riskFactor: 0.65, seasonRiskBonus: -4, copy: "Todo encaja: velocidad, ritmo, control y valentía aparecen al mismo tiempo." },
  "Lluvia maestra": { effects: { pace: 4, consistency: 3, speed: 2, aggression: 1 }, riskFactor: 0.45, seasonRiskBonus: -6, copy: "La pista cambia y entendés antes que nadie dónde está el agarre." },
  "Vuelta de otro planeta": { effects: { speed: 5, pace: 3, aggression: 2 }, riskFactor: 1.15, seasonRiskBonus: 5, copy: "Una sesión irrepetible redefine lo que creías posible con la máquina." },
  "Sangre fría": { effects: { consistency: 5, pace: 3, aggression: 1, speed: 1 }, riskFactor: 0.3, seasonRiskBonus: -8, copy: "La presión desaparece y cada decisión llega en el momento exacto." },
  "Talento generacional": { effects: { speed: 4, pace: 4, consistency: 2 }, riskFactor: 0.7, seasonRiskBonus: -3, copy: "El paddock descubre que tu techo está muy por encima del resto." },
  "Remontada imposible": { effects: { aggression: 4, speed: 3, pace: 3 }, riskFactor: 1.35, seasonRiskBonus: 9, copy: "Aprendés a atacar sin pausa y a sostener el ritmo hasta la bandera." },
  "Uno con la máquina": { effects: { consistency: 4, pace: 3, speed: 2, fitness: 1 }, riskFactor: 0.35, seasonRiskBonus: -7, copy: "Sentís cada movimiento del chasis y reaccionás antes de que aparezca el problema." },
  "El precio de la gloria": { effects: { speed: 8, aggression: 4, pace: 2 }, permanentPenalties: { fitness: -2, consistency: -2 }, riskFactor: 2, seasonRiskBonus: 18, copy: "Desbloqueás un ataque brutal a cambio de perder resistencia y consistencia para siempre." },
  "Temporada de hierro": { effects: { fitness: 5, pace: 3, consistency: 2 }, riskFactor: 0.4, seasonRiskBonus: -5, copy: "Tu preparación física sostiene un salto enorme de ritmo durante todo el calendario." },
  "Sin levantar": { effects: { speed: 6, aggression: 4, pace: 2 }, temporaryEffects: { consistency: -2 }, riskFactor: 2.05, seasonRiskBonus: 20, copy: "Cambiás tu relación con el límite y aceptás un año de conducción inestable." }
};

function generatedCardCopy(title, blueprint) {
  const positive = Object.entries(blueprint.effects).sort(([, first], [, second]) => second - first);
  const labels = {
    speed: "velocidad",
    pace: "ritmo",
    fitness: "resistencia",
    aggression: "agresividad",
    consistency: "consistencia"
  };
  const focus = positive.map(([stat]) => labels[stat]);
  if (focus.length === 1) return `Una sesión específica para mejorar ${focus[0]}.`;
  if (focus.length === 2) return `Trabajo combinado de ${focus[0]} y ${focus[1]}.`;
  return `Entrenamiento completo de ${focus.slice(0, -1).join(", ")} y ${focus.at(-1)}.`;
}

function makeCard(title, rarity, blueprint) {
  const complete = {
    effects: compactStats(blueprint.effects),
    permanentPenalties: compactStats(blueprint.permanentPenalties),
    temporaryEffects: compactStats(blueprint.temporaryEffects),
    riskFactor: blueprint.riskFactor ?? 1,
    seasonRiskBonus: blueprint.seasonRiskBonus ?? 0
  };
  return {
    id: `${rarity}-${cardSlug(title)}`,
    title,
    rarity,
    minAge: CARD_MIN_AGES[title] ?? 8,
    copy: blueprint.copy ?? generatedCardCopy(title, complete),
    ...complete
  };
}

function buildRarityCards(titles, rarity, specialCards, focusStats = []) {
  const specialSignatures = new Set(Object.values(specialCards).map((card) => cardBuildSignature({ permanentPenalties: {}, temporaryEffects: {}, ...card })));
  const generated = buildGeneratedBlueprints(CARD_RARITIES[rarity].points, titles.length - Object.keys(specialCards).length, specialSignatures, focusStats);
  let generatedIndex = 0;
  return titles.map((title) => makeCard(title, rarity, specialCards[title] ?? generated[generatedIndex++]));
}

const normalCards = buildRarityCards(NORMAL_CARD_TITLES, "normal", SPECIAL_NORMAL_CARDS, NORMAL_CARD_FOCUS);
const rareCards = buildRarityCards(RARE_CARD_TITLES, "rare", SPECIAL_RARE_CARDS, RARE_CARD_FOCUS);
const legendaryCards = LEGENDARY_CARD_TITLES.map((title) => makeCard(title, "legendary", LEGENDARY_BLUEPRINTS[title]));
const careerCards = [...normalCards, ...rareCards, ...legendaryCards];

const uniqueCardBuilds = new Set(careerCards.map(cardBuildSignature));
if (uniqueCardBuilds.size !== careerCards.length) throw new Error("El mazo contiene cartas con la misma combinación de estadísticas.");
