const introScreen = document.querySelector("#intro-screen");
const identityForm = document.querySelector("#career-form");
const teamScreen = document.querySelector("#team-screen");
const cardScreen = document.querySelector("#card-screen");
const careerScreen = document.querySelector("#career-screen");
const allScreens = [introScreen, identityForm, teamScreen, cardScreen, careerScreen];

const createDriverButton = document.querySelector("#create-driver-button");
const identityBackButton = document.querySelector("#back-button");
const teamBackButton = document.querySelector("#team-back-button");
const cardBackButton = document.querySelector("#card-back-button");
const confirmTeamButton = document.querySelector("#confirm-team-button");
const confirmCardButton = document.querySelector("#confirm-card-button");
const cardTeamName = document.querySelector("#card-team-name");
const cardSelectionNote = document.querySelector("#card-selection-note");
const styleOptions = [...document.querySelectorAll('input[name="driverStyle"]')];

const nameInput = document.querySelector("#driver-name");
const codeInput = document.querySelector("#driver-code");
const countrySelect = document.querySelector("#country");
const numberInput = document.querySelector("#racing-number");
const difficultyOptions = [...document.querySelectorAll('input[name="difficulty"]')];
const randomizeButton = document.querySelector("#randomize-button");
const previewName = document.querySelector("#preview-name");
const previewCode = document.querySelector("#preview-code");
const previewOrigin = document.querySelector("#preview-origin");
const previewNumber = document.querySelector("#preview-number");
const errorMessage = document.querySelector("#form-error");

const countryPicker = document.querySelector("#country-picker");
const countryTrigger = document.querySelector("#country-trigger");
const countryTriggerContent = document.querySelector("#country-trigger-content");
const countryMenu = document.querySelector("#country-menu");
const countryOptions = [...countryMenu.querySelectorAll('[role="option"]')];

const teamDriverName = document.querySelector("#team-driver-name");
const teamDriverOrigin = document.querySelector("#team-driver-origin");
const teamGrid = document.querySelector("#team-grid");
let teamOptions = [];
const teamMarketNote = document.querySelector("#team-market-note");
const teamSelectionSummary = document.querySelector("#team-selection-summary");

const careerRating = document.querySelector("#career-rating");
const careerFlag = document.querySelector("#career-flag");
const careerDriverName = document.querySelector("#career-driver-name");
const careerDriverCode = document.querySelector("#career-driver-code");
const careerNumber = document.querySelector("#career-number");
const careerSubtitle = document.querySelector("#career-subtitle");
const careerChampionship = document.querySelector("#career-championship");
const careerTeamLogo = document.querySelector("#career-team-logo");
const careerTeamWordmark = document.querySelector("#career-team-wordmark");
const careerBudget = document.querySelector("#career-budget");
const careerValue = document.querySelector("#career-value");
const careerEarned = document.querySelector("#career-earned");
const careerWins = document.querySelector("#career-wins");
const careerRaces = document.querySelector("#career-races");
const careerTitles = document.querySelector("#career-titles");
const careerContractLabel = document.querySelector("#career-contract-label");
const careerContractTerms = document.querySelector("#career-contract-terms");
const careerProgramLabel = document.querySelector("#career-program-label");
const careerProgramSupport = document.querySelector("#career-program-support");
const superlicenceStatus = document.querySelector("#superlicence-status");
const superlicencePoints = document.querySelector("#superlicence-points");
const superlicenceCopy = document.querySelector("#superlicence-copy");
const superlicenceProgress = document.querySelector("#superlicence-progress");
const fameLabel = document.querySelector("#fame-label");
const fameProgress = document.querySelector("#fame-progress");
const formLabel = document.querySelector("#form-label");
const careerPhaseLabel = document.querySelector("#career-phase-label");
const careerPhaseCopy = document.querySelector("#career-phase-copy");
const careerPeakLabel = document.querySelector("#career-peak-label");
const careerCareLabel = document.querySelector("#career-care-label");
const teammateName = document.querySelector("#teammate-name");
const rivalName = document.querySelector("#rival-name");
const statElements = {
  speed: document.querySelector("#stat-speed"),
  pace: document.querySelector("#stat-pace"),
  fitness: document.querySelector("#stat-fitness"),
  aggression: document.querySelector("#stat-aggression"),
  consistency: document.querySelector("#stat-consistency")
};
const statTrendElements = {
  speed: document.querySelector("#trend-speed"),
  pace: document.querySelector("#trend-pace"),
  fitness: document.querySelector("#trend-fitness"),
  aggression: document.querySelector("#trend-aggression"),
  consistency: document.querySelector("#trend-consistency")
};

const decisionGrid = document.querySelector("#decision-grid");
let decisionButtons = [];
const decisionRiskRule = document.querySelector("#decision-risk-rule");
const cardEventStage = document.querySelector("#card-event-stage");
const cardEventKicker = document.querySelector("#card-event-kicker");
const careerEventTitle = document.querySelector("#career-event-title");
const cardEventDescription = document.querySelector("#card-event-description");
const continueDecisionButton = document.querySelector("#continue-decision-button");
const decisionSelectionStatus = document.querySelector("#decision-selection-status");
const decisionResult = document.querySelector("#decision-result");
const decisionResultTitle = document.querySelector("#decision-result-title");
const decisionResultCopy = document.querySelector("#decision-result-copy");
const storyDecisionStage = document.querySelector("#story-decision-stage");
const storyDecisionTitle = document.querySelector("#story-decision-title");
const storyDecisionCopy = document.querySelector("#story-decision-copy");
const storyDecisionOptions = document.querySelector("#story-decision-options");
const storyDecisionStatus = document.querySelector("#story-decision-status");
const confirmStoryDecisionButton = document.querySelector("#confirm-story-decision");
const storyDecisionResult = document.querySelector("#story-decision-result");
const storyDecisionResultTitle = document.querySelector("#story-decision-result-title");
const storyDecisionResultCopy = document.querySelector("#story-decision-result-copy");
const continueToSkillButton = document.querySelector("#continue-to-skill-button");
const raceLoading = document.querySelector("#race-loading");
const seasonTransitionTitle = document.querySelector("#season-transition-title");
const seasonTransitionCopy = document.querySelector("#season-transition-copy");
const skillEventStage = document.querySelector("#skill-event-stage");
const skillEventKicker = document.querySelector("#skill-event-kicker");
const skillEventTitle = document.querySelector("#skill-event-title");
const skillEventLead = document.querySelector("#skill-event-lead");
const prestigeEventBanner = document.querySelector("#prestige-event-banner");
const prestigeEventName = document.querySelector("#prestige-event-name");
const prestigeEventCopy = document.querySelector("#prestige-event-copy");
const skillGamePanels = [...document.querySelectorAll(".skill-game-panel")];
const reactionGamePanel = document.querySelector("#reaction-game-panel");
const startStrategyOptions = [...document.querySelectorAll('input[name="startStrategy"]')];
const startLights = [...document.querySelectorAll("#start-lights i")];
const reactionButton = document.querySelector("#reaction-button");
const reactionTime = document.querySelector("#reaction-time");
const reactionStatus = document.querySelector("#reaction-status");
const reactionResult = document.querySelector("#reaction-result");
const reactionResultTitle = document.querySelector("#reaction-result-title");
const reactionResultCopy = document.querySelector("#reaction-result-copy");
const showSummaryButton = document.querySelector("#show-summary-button");
const brakingGamePanel = document.querySelector("#braking-game-panel");
const brakingZoneReadout = document.querySelector("#braking-zone-readout");
const brakingTarget = document.querySelector("#braking-target");
const brakingCursor = document.querySelector("#braking-cursor");
const brakingStatus = document.querySelector("#braking-status");
const brakingButton = document.querySelector("#braking-button");
const brakingResult = document.querySelector("#braking-result");
const enduroGamePanel = document.querySelector("#enduro-game-panel");
const enduroTime = document.querySelector("#enduro-time");
const enduroScore = document.querySelector("#enduro-score");
const enduroRoad = document.querySelector("#enduro-road");
const enduroRival = document.querySelector("#enduro-rival");
const enduroPlayer = document.querySelector("#enduro-player");
const enduroStatus = document.querySelector("#enduro-status");
const enduroControls = [...document.querySelectorAll("[data-enduro-lane]")];
const enduroStartButton = document.querySelector("#enduro-start-button");
const enduroResult = document.querySelector("#enduro-result");
const simonGamePanel = document.querySelector("#simon-game-panel");
const simonBoard = document.querySelector("#simon-board");
const simonPads = [...document.querySelectorAll("[data-simon-pad]")];
const simonStatus = document.querySelector("#simon-status");
const simonStartButton = document.querySelector("#simon-start-button");
const simonResult = document.querySelector("#simon-result");
const memoryGamePanel = document.querySelector("#memory-game-panel");
const memoryGrid = document.querySelector("#memory-grid");
const memoryPairs = document.querySelector("#memory-pairs");
const memoryAttempts = document.querySelector("#memory-attempts");
const memoryStatus = document.querySelector("#memory-status");
const memoryStartButton = document.querySelector("#memory-start-button");
const memoryResult = document.querySelector("#memory-result");
const challengeGamePanel = document.querySelector("#challenge-game-panel");
const challengeCategory = document.querySelector("#challenge-category");
const challengeCounter = document.querySelector("#challenge-counter");
const challengeArena = document.querySelector("#challenge-arena");
const challengeStatus = document.querySelector("#challenge-status");
const challengeStartButton = document.querySelector("#challenge-start-button");
const challengeResult = document.querySelector("#challenge-result");
const eventSummaryStage = document.querySelector("#event-summary-stage");
const eventSummarySeason = document.querySelector("#event-summary-season");
const motorsportCelebration = document.querySelector("#motorsport-celebration");
const eventSummaryTitle = document.querySelector("#event-summary-title");
const eventSummaryLead = document.querySelector("#event-summary-lead");
const eventSummaryScore = document.querySelector("#event-summary-score");
const eventSummaryMoney = document.querySelector("#event-summary-money");
const eventSummaryMoneyCopy = document.querySelector("#event-summary-money-copy");
const eventSummaryFacts = document.querySelector("#event-summary-facts");
const summaryContinueButton = document.querySelector("#summary-continue-button");
const seasonStageLabel = document.querySelector("#season-stage-label");
const seasonProgressFill = document.querySelector("#season-progress-fill");
const championshipSelect = document.querySelector("#championship-select");
const worldSeasonLabel = document.querySelector("#world-season-label");
const standingsCategoryLabel = document.querySelector("#standings-category-label");
const standingsChampionshipName = document.querySelector("#standings-championship-name");
const standingsWorldNote = document.querySelector("#standings-world-note");
const driverGridCount = document.querySelector("#driver-grid-count");
const teamGridCount = document.querySelector("#team-grid-count");
const teamStandingsTitle = document.querySelector("#team-standings-title");
const driverStandingsBody = document.querySelector("#driver-standings-body");
const teamStandingsBody = document.querySelector("#team-standings-body");

const storeDialog = document.querySelector("#store-dialog");
const trainingDialog = document.querySelector("#training-dialog");
const careerDialog = document.querySelector("#career-dialog");
const programDialog = document.querySelector("#program-dialog");
const transferDialog = document.querySelector("#transfer-dialog");
const seasonResultsDialog = document.querySelector("#season-results-dialog");
const seasonResultsMeta = document.querySelector("#season-results-meta");
const seasonResultsTitle = document.querySelector("#season-results-title");
const seasonResultsLead = document.querySelector("#season-results-lead");
const seasonResultsPosition = document.querySelector("#season-results-position");
const seasonResultsRatingBox = document.querySelector("#season-results-rating-box");
const seasonResultsRating = document.querySelector("#season-results-rating");
const seasonResultsLearningTitle = document.querySelector("#season-results-learning-title");
const seasonResultsLearningCopy = document.querySelector("#season-results-learning-copy");
const seasonResultsRaces = document.querySelector("#season-results-races");
const seasonResultsWins = document.querySelector("#season-results-wins");
const seasonResultsPodiums = document.querySelector("#season-results-podiums");
const seasonResultsPoints = document.querySelector("#season-results-points");
const seasonResultsStory = document.querySelector("#season-results-story");
const seasonResultsPayout = document.querySelector("#season-results-payout");
const seasonResultsNextStep = document.querySelector("#season-results-next-step");
const seasonResultsContinueButton = document.querySelector("#season-results-continue");
const pressDialog = document.querySelector("#press-dialog");
const pressFame = document.querySelector("#press-fame");
const pressTeamProfile = document.querySelector("#press-team-profile");
const pressContextTitle = document.querySelector("#press-context-title");
const pressContextCopy = document.querySelector("#press-context-copy");
const pressQuestionStage = document.querySelector("#press-question-stage");
const pressQuestionCount = document.querySelector("#press-question-count");
const pressProgressBar = document.querySelector("#press-progress-bar");
const pressQuestion = document.querySelector("#press-question");
const pressAnswerGrid = document.querySelector("#press-answer-grid");
const pressTranscriptList = document.querySelector("#press-transcript-list");
const pressResult = document.querySelector("#press-result");
const pressResultTitle = document.querySelector("#press-result-title");
const pressResultCopy = document.querySelector("#press-result-copy");
const pressFameChange = document.querySelector("#press-fame-change");
const pressContinueButton = document.querySelector("#press-continue");
const openStoreButton = document.querySelector("#open-store-button");
const openTrainingButton = document.querySelector("#open-training-button");
const openProgramButton = document.querySelector("#open-program-button");
const openCareerButton = document.querySelector("#open-career-button");
const programOverview = document.querySelector("#program-overview");
const programSeasonStatus = document.querySelector("#program-season-status");
const programSeasonObjectives = document.querySelector("#program-season-objectives");
const programCareerStatus = document.querySelector("#program-career-status");
const programCareerObjectives = document.querySelector("#program-career-objectives");
const marketYear = document.querySelector("#market-year");
const expiredContractTeam = document.querySelector("#expired-contract-team");
const expiredContractCopy = document.querySelector("#expired-contract-copy");
const marketForm = document.querySelector("#market-form");
const marketOffersGrid = document.querySelector("#market-offers-grid");
const programOffersGrid = document.querySelector("#program-offers-grid");
const marketIntroCopy = document.querySelector("#market-intro-copy");
const marketTermsNote = document.querySelector("#market-terms-note");
const marketProgramsSection = document.querySelector("#market-programs-section");
const marketSelectionSummary = document.querySelector("#market-selection-summary");
const confirmMarketButton = document.querySelector("#confirm-market-button");
const retirementDialog = document.querySelector("#retirement-dialog");
const retirementSeasons = document.querySelector("#retirement-seasons");
const retirementRaces = document.querySelector("#retirement-races");
const retirementWins = document.querySelector("#retirement-wins");
const retirementTitles = document.querySelector("#retirement-titles");
const retirementCapital = document.querySelector("#retirement-capital");
const retirementCopy = document.querySelector("#retirement-copy");
const retirementFinishButton = document.querySelector("#retirement-finish-button");
const storeBalance = document.querySelector("#store-balance");
const storeStatus = document.querySelector("#store-status");
const storeLists = {
  staff: document.querySelector("#store-staff-list"),
  consumable: document.querySelector("#store-consumables-list"),
  lifestyle: document.querySelector("#store-lifestyle-list")
};
const trainingPoints = document.querySelector("#training-points");
const trainingList = document.querySelector("#training-list");
const trainingStatus = document.querySelector("#training-status");
const applyTrainingButton = document.querySelector("#apply-training-button");
const trainingValues = {
  speed: document.querySelector("#training-speed"),
  pace: document.querySelector("#training-pace"),
  fitness: document.querySelector("#training-fitness"),
  aggression: document.querySelector("#training-aggression"),
  consistency: document.querySelector("#training-consistency")
};
const historyFlag = document.querySelector("#history-flag");
const historyDriverName = document.querySelector("#history-driver-name");
const historyOrigin = document.querySelector("#history-origin");
const historyRating = document.querySelector("#history-rating");
const careerTimeline = document.querySelector("#career-timeline");
let codeManuallyEdited = false;

const regionalNamePools = {
  argentina: {
    firstNames: [["Mateo", 14], ["Bautista", 12], ["Joaquín", 11], ["Valentín", 10], ["Benjamín", 9], ["Felipe", 8], ["Santiago", 7], ["Franco", 6], ["Sofía", 8], ["Martina", 7], ["Catalina", 6], ["Emma", 5]],
    surnames: [["González", 18], ["Rodríguez", 17], ["Gómez", 16], ["Fernández", 14], ["López", 13], ["Martínez", 12], ["García", 11], ["Pérez", 10], ["Romero", 8], ["Sosa", 7], ["Álvarez", 6], ["Benítez", 5]]
  },
  brazil: {
    firstNames: [["Miguel", 14], ["Arthur", 13], ["Heitor", 12], ["Bernardo", 11], ["Davi", 10], ["Gabriel", 9], ["Pedro", 8], ["João", 7], ["Helena", 9], ["Alice", 8], ["Laura", 7], ["Valentina", 6]],
    surnames: [["Silva", 24], ["Santos", 19], ["Oliveira", 15], ["Souza", 12], ["Pereira", 10], ["Costa", 9], ["Rodrigues", 8], ["Almeida", 7], ["Gomes", 6], ["Ferreira", 6], ["Lima", 5], ["Carvalho", 4]]
  },
  england: {
    firstNames: [["Oliver", 14], ["George", 13], ["Harry", 12], ["Noah", 11], ["Jack", 10], ["Leo", 9], ["Arthur", 8], ["Muhammad", 6], ["Olivia", 10], ["Amelia", 9], ["Isla", 8], ["Ava", 7]],
    surnames: [["Smith", 20], ["Jones", 17], ["Taylor", 14], ["Brown", 12], ["Williams", 11], ["Wilson", 10], ["Evans", 9], ["Thomas", 8], ["Johnson", 7], ["Roberts", 6], ["Walker", 5], ["Wright", 5]]
  },
  spain: {
    firstNames: [["Hugo", 14], ["Lucas", 13], ["Martín", 12], ["Daniel", 11], ["Pablo", 10], ["Mateo", 9], ["Alejandro", 8], ["Leo", 7], ["Lucía", 10], ["Sofía", 9], ["Martina", 8], ["María", 7]],
    surnames: [["García", 20], ["Rodríguez", 17], ["González", 15], ["Fernández", 14], ["López", 13], ["Martínez", 12], ["Sánchez", 11], ["Pérez", 10], ["Gómez", 8], ["Martín", 7], ["Jiménez", 6], ["Ruiz", 5]]
  },
  france: {
    firstNames: [["Gabriel", 14], ["Raphaël", 13], ["Léo", 12], ["Louis", 11], ["Lucas", 10], ["Adam", 9], ["Arthur", 8], ["Jules", 7], ["Emma", 10], ["Jade", 9], ["Louise", 8], ["Alice", 7]],
    surnames: [["Martin", 20], ["Bernard", 15], ["Thomas", 13], ["Petit", 12], ["Robert", 11], ["Richard", 10], ["Durand", 9], ["Dubois", 8], ["Moreau", 7], ["Laurent", 6], ["Simon", 5], ["Michel", 5]]
  },
  italy: {
    firstNames: [["Leonardo", 14], ["Francesco", 13], ["Alessandro", 12], ["Lorenzo", 11], ["Mattia", 10], ["Andrea", 9], ["Gabriele", 8], ["Riccardo", 7], ["Sofia", 10], ["Giulia", 9], ["Aurora", 8], ["Alice", 7]],
    surnames: [["Rossi", 20], ["Russo", 16], ["Ferrari", 13], ["Esposito", 12], ["Bianchi", 11], ["Romano", 10], ["Colombo", 9], ["Ricci", 8], ["Marino", 7], ["Greco", 6], ["Bruno", 5], ["Gallo", 5]]
  },
  germany: {
    firstNames: [["Noah", 14], ["Matteo", 12], ["Elias", 11], ["Leon", 10], ["Paul", 9], ["Luca", 8], ["Finn", 7], ["Emil", 6], ["Emma", 10], ["Mia", 9], ["Emilia", 8], ["Hannah", 7], ["Emir", 2], ["Kerem", 1]],
    surnames: [["Müller", 28], ["Schmidt", 21], ["Schneider", 13], ["Fischer", 11], ["Meyer", 10], ["Weber", 9], ["Schulz", 8], ["Wagner", 8], ["Becker", 8], ["Hoffmann", 7], ["Yılmaz", 1], ["Kaya", 1], ["Demir", 1]]
  },
  netherlands: {
    firstNames: [["Lucas", 14], ["Levi", 13], ["Finn", 12], ["Sem", 11], ["Daan", 10], ["Noah", 9], ["Luuk", 8], ["Mees", 7], ["Julia", 10], ["Emma", 9], ["Sophie", 8], ["Tess", 7]],
    surnames: [["De Jong", 20], ["Jansen", 18], ["De Vries", 16], ["Van den Berg", 13], ["Van Dijk", 12], ["Bakker", 10], ["Janssen", 9], ["Visser", 8], ["Smit", 7], ["Meijer", 6], ["De Boer", 5], ["Mulder", 5]]
  },
  belgium: {
    firstNames: [["Arthur", 14], ["Noah", 13], ["Lucas", 12], ["Louis", 11], ["Liam", 10], ["Jules", 9], ["Victor", 8], ["Finn", 7], ["Emma", 10], ["Louise", 9], ["Olivia", 8], ["Mila", 7]],
    surnames: [["Peeters", 20], ["Janssens", 18], ["Maes", 16], ["Jacobs", 13], ["Mertens", 12], ["Willems", 11], ["Claes", 10], ["Goossens", 9], ["Wouters", 8], ["De Smet", 7], ["Dubois", 5], ["Lambert", 5]]
  },
  portugal: {
    firstNames: [["Francisco", 14], ["Afonso", 13], ["João", 12], ["Tomás", 11], ["Duarte", 10], ["Santiago", 9], ["Rodrigo", 8], ["Miguel", 7], ["Maria", 12], ["Leonor", 10], ["Matilde", 9], ["Alice", 8]],
    surnames: [["Silva", 22], ["Santos", 18], ["Ferreira", 14], ["Pereira", 12], ["Oliveira", 11], ["Costa", 10], ["Rodrigues", 9], ["Martins", 8], ["Sousa", 7], ["Fernandes", 6], ["Gomes", 5], ["Lopes", 5]]
  }
};

const countryNameRegions = {
  Argentina: "argentina",
  Brasil: "brazil",
  Inglaterra: "england",
  España: "spain",
  Francia: "france",
  Italia: "italy",
  Alemania: "germany",
  "Países Bajos": "netherlands",
  Bélgica: "belgium",
  Portugal: "portugal"
};

const countries = [...countrySelect.options].slice(1).map((option) => option.value);
const difficultyCapital = { easy: 1000000, normal: 500000, hard: 250000 };
const VETERAN_MARKET_AGE = 35;
const SECOND_CAREER_AGE = 40;
const ELITE_EXIT_AGE = 50;
const MOTORSPORT_RETIREMENT_AGE = 55;
const TRAINING_POINT_VALUE = 0.2;

const europeanCountries = [
  "Inglaterra", "España", "Francia", "Italia", "Alemania",
  "Países Bajos", "Bélgica", "Portugal"
];

const southAmericanCountries = ["Argentina", "Brasil"];

const teams = {
  tony: {
    name: "Tony Kart Racing Team", cost: 225000, tier: "FACTORY INTERNACIONAL", location: "Prevalle · Italia",
    offerTier: "top", eligibleCountries: europeanCountries,
    pace: 76, reliability: 82, support: 94, logo: "assets/team-logos/tony-kart.png", real: true,
    perk: "Material OTK de fábrica y soporte técnico de máximo nivel.", summary: "La opción más prestigiosa y exigente del mercado.",
    bonuses: { speed: 5, pace: 3, consistency: 1 }
  },
  kartrepublic: {
    name: "Kart Republic", cost: 205000, tier: "FACTORY INTERNACIONAL", location: "Padova · Italia",
    offerTier: "top", eligibleCountries: europeanCountries,
    pace: 75, reliability: 78, support: 91, logo: "assets/team-logos/kart-republic.png", real: true,
    perk: "Un proyecto moderno con enorme capacidad de desarrollo.", summary: "Rendimiento de punta con una fuerte inversión inicial.",
    bonuses: { speed: 4, pace: 4 }
  },
  birelart: {
    name: "Birelart Racing", cost: 190000, tier: "FACTORY INTERNACIONAL", location: "Lissone · Italia",
    offerTier: "top", eligibleCountries: europeanCountries,
    pace: 72, reliability: 84, support: 88, logo: "assets/team-logos/birelart.png", real: true,
    perk: "Chasis competitivo y una estructura con décadas de experiencia.", summary: "Fiabilidad y aprendizaje sin renunciar a pelear adelante.",
    bonuses: { pace: 3, consistency: 3, fitness: 1 }
  },
  crg: {
    name: "CRG Racing Team", cost: 180000, tier: "FACTORY INTERNACIONAL", location: "Lonato · Italia",
    offerTier: "top", eligibleCountries: europeanCountries,
    pace: 73, reliability: 79, support: 86, logo: "assets/team-logos/crg.png", real: true,
    perk: "Una estructura histórica enfocada en formar pilotos completos.", summary: "Buen ritmo, carácter agresivo y tradición internacional.",
    bonuses: { speed: 3, aggression: 3, pace: 1 }
  },
  crosta: {
    name: "Crosta Kart Racing", cost: 155000, tier: "ESTRUCTURA NACIONAL", location: "Luján · Argentina",
    offerTier: "top", eligibleCountries: southAmericanCountries,
    pace: 68, reliability: 78, support: 83, logo: "assets/team-logos/crosta.png", real: true,
    perk: "Estructura argentina con experiencia en IAME y Rotax.", summary: "Un salto nacional sólido con costos más controlados.",
    bonuses: { pace: 2, consistency: 2, aggression: 1 }
  },
  m101: {
    name: "Karting M101", cost: 85000, tier: "CHASIS NACIONAL", location: "San Martín · Argentina",
    offerTier: "mid", eligibleCountries: southAmericanCountries,
    pace: 59, reliability: 72, support: 67, logo: "assets/team-logos/m101.jpg", real: true,
    perk: "Chasis argentino, repuestos accesibles y mucha libertad técnica.", summary: "Una puerta de entrada nacional que cuida el presupuesto.",
    bonuses: { consistency: 2, fitness: 1 }
  },
  prisma: {
    name: "Prisma Kart", cost: 70000, tier: "EQUIPO REGIONAL", location: "Porto Alegre · Brasil",
    offerTier: "budget", eligibleCountries: southAmericanCountries,
    pace: 57, reliability: 75, support: 66, logo: null, wordmark: "PRISMA", real: false,
    perk: "Un entorno estable para aprender sin quemar presupuesto.", summary: "La alternativa equilibrada entre costo y fiabilidad.",
    bonuses: { pace: 1, consistency: 2, fitness: 1 }
  },
  sur: {
    name: "Sur Competición", cost: 55000, tier: "EQUIPO REGIONAL", location: "Córdoba · Argentina",
    offerTier: "budget", eligibleCountries: southAmericanCountries,
    pace: 53, reliability: 61, support: 57, logo: null, wordmark: "SUR", real: false,
    perk: "Más libertad de conducción, pero menos repuestos.", summary: "El asiento más barato y la supervivencia más difícil.",
    bonuses: { aggression: 2, speed: 1 }
  },
  pdkart: {
    name: "PDKART Racing", cost: 170000, tier: "ESTRUCTURA NACIONAL", location: "Río de Janeiro · Brasil",
    offerTier: "top", eligibleCountries: southAmericanCountries,
    pace: 69, reliability: 76, support: 84, logo: "assets/team-logos/pdkart.svg", real: true,
    perk: "Programa brasileño con pilotos activos y ambición nacional.", summary: "La alternativa sudamericana de mayor rendimiento y presión.",
    bonuses: { speed: 3, pace: 2, aggression: 1 }
  },
  plata: {
    name: "Escudería del Plata", cost: 108000, tier: "EQUIPO NACIONAL", location: "Buenos Aires · Argentina",
    offerTier: "mid", eligibleCountries: southAmericanCountries,
    pace: 63, reliability: 74, support: 73, logo: null, wordmark: "DEL PLATA", real: false,
    perk: "Buen equilibrio entre asistencia técnica, pruebas y costo.", summary: "Un proyecto de desarrollo serio sin presupuesto de fábrica.",
    bonuses: { pace: 2, fitness: 1, consistency: 1 }
  },
  horizonte: {
    name: "Horizonte Kart", cost: 62000, tier: "EQUIPO REGIONAL", location: "Rosario · Argentina",
    offerTier: "budget", eligibleCountries: southAmericanCountries,
    pace: 55, reliability: 69, support: 61, logo: null, wordmark: "HORIZONTE", real: false,
    perk: "Mecánica simple y muchas horas de pista para aprender.", summary: "Menos estructura, pero un calendario regional muy activo.",
    bonuses: { fitness: 2, consistency: 1 }
  },
  pampa: {
    name: "Pampa Racing Kart", cost: 52000, tier: "EQUIPO REGIONAL", location: "Santa Rosa · Argentina",
    offerTier: "budget", eligibleCountries: southAmericanCountries,
    pace: 52, reliability: 65, support: 55, logo: null, wordmark: "PAMPA", real: false,
    perk: "Poca telemetría, mucha pista y costos contenidos.", summary: "La apuesta austera para conservar capital y demostrar talento.",
    bonuses: { speed: 1, consistency: 1 }
  },
  dpk: {
    name: "DPK Racing", cost: 138000, tier: "EQUIPO INTERNACIONAL", location: "Asturias · España",
    offerTier: "mid", eligibleCountries: ["España", "Portugal", "Francia"],
    pace: 68, reliability: 78, support: 82, logo: "assets/team-logos/dpk.jpg", real: true,
    perk: "Estructura española con experiencia en campeonatos FIA.", summary: "Una plataforma ibérica fuerte para saltar al karting europeo.",
    bonuses: { pace: 3, consistency: 2 }
  },
  solgat: {
    name: "Solgat Motorsport", cost: 145000, tier: "EQUIPO INTERNACIONAL", location: "Alemania",
    offerTier: "mid", eligibleCountries: ["Alemania", "Países Bajos", "Bélgica", "Francia"],
    pace: 67, reliability: 83, support: 84, logo: "assets/team-logos/solgat.svg", real: true,
    perk: "Soporte Birel ART y una operación muy técnica en Europa central.", summary: "Fiabilidad alemana y una ruta directa a campeonatos mayores.",
    bonuses: { pace: 2, consistency: 3 }
  },
  strawberry: {
    name: "Strawberry Racing", cost: 140000, tier: "EQUIPO INTERNACIONAL", location: "Sheffield · Inglaterra",
    offerTier: "mid", eligibleCountries: ["Inglaterra", "Países Bajos", "Bélgica"],
    pace: 68, reliability: 76, support: 83, logo: "assets/team-logos/strawberry.png", real: true,
    perk: "Equipo británico y distribuidor oficial Tony Kart en Reino Unido.", summary: "Un entorno competitivo con acceso al mercado OTK británico.",
    bonuses: { speed: 2, pace: 2, aggression: 1 }
  },
  fusion: {
    name: "Fusion Motorsport", cost: 150000, tier: "EQUIPO INTERNACIONAL", location: "Reino Unido",
    offerTier: "mid", eligibleCountries: ["Inglaterra", "Países Bajos", "Bélgica"],
    pace: 70, reliability: 77, support: 86, logo: "assets/team-logos/fusion.svg", real: true,
    perk: "Una de las estructuras formativas más laureadas del karting británico.", summary: "Más ritmo y exposición a cambio de una inversión elevada.",
    bonuses: { speed: 3, pace: 2 }
  },
  victorylane: {
    name: "Victory Lane Karting", cost: 132000, tier: "EQUIPO INTERNACIONAL", location: "Francia",
    offerTier: "mid", eligibleCountries: ["Francia", "Bélgica", "España", "Portugal", "Italia"],
    pace: 66, reliability: 80, support: 79, logo: "assets/team-logos/victory-lane.png", real: true,
    perk: "Programa francés de competición con presencia internacional.", summary: "Una opción estable para crecer entre campeonatos vecinos.",
    bonuses: { pace: 2, consistency: 2, fitness: 1 }
  },
  energy: {
    name: "Energy Corse", cost: 148000, tier: "EQUIPO INTERNACIONAL", location: "Seriate · Italia",
    offerTier: "mid", eligibleCountries: ["Italia", "Francia", "Alemania"],
    pace: 69, reliability: 79, support: 84, logo: "assets/team-logos/energy-corse.svg", real: true,
    perk: "Equipo italiano con una larga trayectoria formando pilotos.", summary: "Ritmo internacional y una buena escuela técnica en Italia.",
    bonuses: { speed: 2, pace: 3 }
  },
  iberia: {
    name: "Iberia Junior Team", cost: 64000, tier: "EQUIPO REGIONAL", location: "Valencia · España",
    offerTier: "budget", eligibleCountries: ["España", "Portugal", "Francia"],
    pace: 55, reliability: 70, support: 62, logo: null, wordmark: "IBERIA", real: false,
    perk: "Calendario ibérico, logística corta y mecánica compartida.", summary: "Una entrada accesible para crecer cerca de casa.",
    bonuses: { pace: 1, consistency: 2 }
  },
  rhein: {
    name: "Rhein Kart Sport", cost: 68000, tier: "EQUIPO REGIONAL", location: "Colonia · Alemania",
    offerTier: "budget", eligibleCountries: ["Alemania", "Países Bajos", "Bélgica", "Francia", "Italia"],
    pace: 56, reliability: 74, support: 63, logo: null, wordmark: "RHEIN", real: false,
    perk: "Viajes cortos por el eje Alemania-Benelux y buen mantenimiento.", summary: "Una opción prudente para competir sin vaciar la caja.",
    bonuses: { consistency: 2, fitness: 1 }
  },
  thames: {
    name: "Thames Kart Project", cost: 65000, tier: "EQUIPO REGIONAL", location: "Kent · Inglaterra",
    offerTier: "budget", eligibleCountries: ["Inglaterra", "Países Bajos", "Bélgica"],
    pace: 57, reliability: 67, support: 61, logo: null, wordmark: "THAMES", real: false,
    perk: "Un equipo pequeño con muchas carreras club y libertad de puesta a punto.", summary: "Más kilometraje y menos estructura para cuidar el capital.",
    bonuses: { aggression: 1, speed: 1, fitness: 1 }
  },
  riviera: {
    name: "Riviera Karting", cost: 66000, tier: "EQUIPO REGIONAL", location: "Niza · Francia",
    offerTier: "budget", eligibleCountries: ["Francia", "Italia", "España", "Portugal"],
    pace: 56, reliability: 71, support: 60, logo: null, wordmark: "RIVIERA", real: false,
    perk: "Programa regional entre Francia e Italia con costos moderados.", summary: "Una base mediterránea flexible para dar los primeros pasos.",
    bonuses: { pace: 1, fitness: 1, consistency: 1 }
  },
  lowlands: {
    name: "Lowlands Kart Service", cost: 60000, tier: "EQUIPO REGIONAL", location: "Eindhoven · Países Bajos",
    offerTier: "budget", eligibleCountries: ["Inglaterra", "Países Bajos", "Bélgica", "Alemania"],
    pace: 54, reliability: 76, support: 60, logo: null, wordmark: "LOWLANDS", real: false,
    perk: "Mecánica fiable y un calendario compacto dentro del Benelux.", summary: "Menos velocidad inicial, pero pocas sorpresas en la factura.",
    bonuses: { consistency: 3 }
  },
  auroraFormula: {
    name: "Aurora Formula", cost: 188000, tier: "MONOPLAZAS JUNIOR", location: "Monza · Italia",
    offerTier: "top", eligibleCountries: europeanCountries, minAge: 12, maxAge: 21, discipline: "formula", route: "FÓRMULA 4 · EUROPA",
    pace: 73, reliability: 77, support: 88, logo: null, wordmark: "AURORA", real: false,
    perk: "Aerodinámica, telemetría y primeras carreras con monoplazas.", summary: "El camino más directo hacia la pirámide de Fórmula 1.",
    bonuses: { speed: 3, pace: 2, aggression: 1 }
  },
  pampaFormula: {
    name: "Pampa Fórmula", cost: 142000, tier: "MONOPLAZAS JUNIOR", location: "Buenos Aires · Argentina",
    offerTier: "mid", eligibleCountries: southAmericanCountries, minAge: 12, maxAge: 22, discipline: "formula", route: "FÓRMULA 4 · SUDAMÉRICA",
    pace: 67, reliability: 73, support: 78, logo: null, wordmark: "PAMPA F4", real: false,
    perk: "Una transición regional desde karting con costos contenidos.", summary: "Monoplazas sin obligarte a emigrar en el primer ascenso.",
    bonuses: { speed: 2, pace: 2, fitness: 1 }
  },
  euroTouringJunior: {
    name: "Euro Touring Academy", cost: 124000, tier: "TURISMOS JUNIOR", location: "Bruselas · Bélgica",
    offerTier: "mid", eligibleCountries: europeanCountries, minAge: 12, maxAge: 27, discipline: "touring", route: "TOURING CAR JUNIOR CUP",
    pace: 66, reliability: 84, support: 76, logo: null, wordmark: "ETA", real: false,
    perk: "Carreras cerradas, autos con techo y mucha lucha cuerpo a cuerpo.", summary: "Una carrera profesional de turismos disponible desde la formación.",
    bonuses: { consistency: 2, aggression: 2, pace: 1 }
  },
  condorTouring: {
    name: "Cóndor Turismos", cost: 98000, tier: "TURISMOS JUNIOR", location: "Córdoba · Argentina",
    offerTier: "budget", eligibleCountries: southAmericanCountries, minAge: 12, maxAge: 28, discipline: "touring", route: "COPA SUDAMERICANA DE TURISMOS",
    pace: 61, reliability: 79, support: 68, logo: null, wordmark: "CÓNDOR", real: false,
    perk: "Mecánica accesible y calendarios nacionales con mucha competencia.", summary: "Una ruta de turismos sostenible para construir una carrera completa.",
    bonuses: { consistency: 2, aggression: 1, fitness: 1 }
  },
  alpineRallyJunior: {
    name: "Alpine Crest Rally", cost: 118000, tier: "RALLY JUNIOR", location: "Gap · Francia",
    offerTier: "mid", eligibleCountries: europeanCountries, minAge: 12, maxAge: 28, discipline: "rally", route: "EUROPEAN RALLY JUNIOR · RALLY4",
    pace: 65, reliability: 75, support: 79, logo: null, wordmark: "ALPINE CREST", real: false,
    perk: "Tierra, asfalto, copiloto y lectura de caminos desde la etapa formativa.", summary: "Una ruta completa hacia rally internacional sin pasar por fórmulas.",
    bonuses: { consistency: 3, pace: 1, fitness: 1 }
  },
  andesRallyJunior: {
    name: "Andes Rally Junior", cost: 88000, tier: "RALLY JUNIOR", location: "Villa Carlos Paz · Argentina",
    offerTier: "budget", eligibleCountries: southAmericanCountries, minAge: 12, maxAge: 29, discipline: "rally", route: "RALLY SUDAMERICANO · RC4",
    pace: 60, reliability: 72, support: 67, logo: null, wordmark: "ANDES", real: false,
    perk: "Pruebas regionales, superficie cambiante y una estructura pequeña.", summary: "La puerta sudamericana para hacer toda la carrera fuera de los circuitos.",
    bonuses: { consistency: 2, fitness: 2 }
  },
  atlanticGtAcademy: {
    name: "Atlantic GT Academy", cost: 154000, tier: "RESISTENCIA JUNIOR", location: "Le Mans · Francia",
    offerTier: "mid", eligibleCountries: countries, minAge: 14, maxAge: 32, discipline: "endurance", route: "GT4 · RESISTENCIA EUROPEA",
    pace: 69, reliability: 87, support: 82, logo: null, wordmark: "ATLANTIC GT", real: false,
    perk: "Stints compartidos, tráfico multicategoría y gestión del auto.", summary: "Una ruta temprana hacia GT, Le Mans y el Mundial de Resistencia.",
    bonuses: { pace: 2, consistency: 3, fitness: 1 }
  },
  prototypeAcademy: {
    name: "Vector Prototype Academy", cost: 172000, tier: "PROTOTIPOS JUNIOR", location: "Silverstone · Inglaterra",
    offerTier: "top", eligibleCountries: countries, minAge: 15, maxAge: 30, discipline: "endurance", route: "PROTOTYPE CUP · LMP3",
    pace: 72, reliability: 82, support: 86, logo: null, wordmark: "VECTOR LMP3", real: false,
    perk: "Carga aerodinámica, relevos y preparación para prototipos mayores.", summary: "El camino de resistencia más veloz y costoso desde la formación.",
    bonuses: { speed: 2, pace: 3, consistency: 1 }
  },
  novaRegional: {
    name: "Nova Regional Racing", cost: 225000, tier: "FÓRMULA REGIONAL", location: "Barcelona · España",
    offerTier: "top", eligibleCountries: countries, minAge: 15, maxAge: 25, discipline: "formula", route: "FÓRMULA REGIONAL",
    pace: 76, reliability: 79, support: 88, logo: null, wordmark: "NOVA", real: false,
    perk: "Más carga aerodinámica y un calendario internacional.", summary: "El paso intermedio entre F4 y las categorías FIA.",
    bonuses: { speed: 3, pace: 3 }
  },
  apexF3: {
    name: "Apex Formula 3", cost: 0, tier: "FÓRMULA 3", location: "Le Castellet · Francia",
    offerTier: "top", eligibleCountries: countries, minAge: 17, maxAge: 29, discipline: "formula", route: "FIA FÓRMULA 3",
    pace: 81, reliability: 77, support: 90, logo: null, wordmark: "APEX F3", real: false,
    perk: "Visibilidad internacional y presión de academias.", summary: "La primera categoría global en el camino de monoplazas.",
    bonuses: { speed: 4, pace: 3 }
  },
  grandPrixF2: {
    name: "Grand Prix Formula 2", cost: 0, tier: "FÓRMULA 2", location: "Silverstone · Inglaterra",
    offerTier: "top", eligibleCountries: countries, minAge: 19, maxAge: 34, discipline: "formula", route: "FIA FÓRMULA 2",
    pace: 85, reliability: 76, support: 92, logo: null, wordmark: "GP2", real: false,
    perk: "El último escalón antes de la Fórmula 1.", summary: "Contratos exigentes, máxima exposición y poco margen para fallar.",
    bonuses: { speed: 4, pace: 4, fitness: 1 }
  },
  vertexGrandPrix: {
    name: "Vertex Grand Prix", cost: 0, tier: "FÓRMULA 1", location: "Milton Keynes · Inglaterra",
    offerTier: "top", eligibleCountries: countries, minAge: 20, maxAge: 42, minRating: 88, minFame: 50, discipline: "formula", route: "FÓRMULA 1",
    pace: 91, reliability: 86, support: 96, logo: null, wordmark: "VERTEX GP", real: false,
    perk: "La cima de los monoplazas y el calendario más expuesto del mundo.", summary: "Sólo aparece para pilotos con media y fama de nivel mundial.",
    bonuses: { speed: 5, pace: 5, fitness: 2 }
  },
  pacificIndy: {
    name: "Pacific Arrow Racing", cost: 0, tier: "INDYCAR", location: "Indianápolis · Estados Unidos",
    offerTier: "top", eligibleCountries: countries, minAge: 19, maxAge: 44, minRating: 84, minFame: 38, discipline: "formula", route: "NTT INDYCAR SERIES",
    pace: 86, reliability: 82, support: 90, logo: null, wordmark: "PACIFIC ARROW", real: false,
    perk: "Óvalos, circuitos urbanos y estrategia abierta dentro del mismo campeonato.", summary: "Una cima profesional propia y una vía directa hacia Indianápolis.",
    bonuses: { speed: 4, pace: 3, aggression: 2 }
  },
  continentalTouring: {
    name: "Continental Touring", cost: 0, tier: "TURISMOS PROFESIONALES", location: "Nürburgring · Alemania",
    offerTier: "mid", eligibleCountries: countries, minAge: 18, maxAge: 45, discipline: "touring", route: "TCR EUROPE",
    pace: 75, reliability: 86, support: 82, logo: null, wordmark: "CONTINENTAL", real: false,
    perk: "Un programa profesional para desarrollar toda la carrera con autos de turismo.", summary: "Sueldos reales, calendarios internacionales y acceso al TCR World Tour.",
    bonuses: { pace: 2, consistency: 3, aggression: 1 }
  },
  summitRally: {
    name: "Summit Rally Team", cost: 0, tier: "RALLY PROFESIONAL", location: "Jyväskylä · Finlandia",
    offerTier: "mid", eligibleCountries: countries, minAge: 18, maxAge: 45, discipline: "rally", route: "WRC2 · RALLY2",
    pace: 77, reliability: 80, support: 85, logo: null, wordmark: "SUMMIT", real: false,
    perk: "Un programa internacional de tierra, nieve y asfalto.", summary: "La ruta profesional hacia las principales pruebas del Mundial de Rally.",
    bonuses: { pace: 3, consistency: 3, fitness: 1 }
  },
  titanWrc: {
    name: "Titan World Rally", cost: 0, tier: "MUNDIAL DE RALLY", location: "Jyväskylä · Finlandia",
    offerTier: "top", eligibleCountries: countries, minAge: 20, maxAge: 45, minRating: 82, minFame: 34, discipline: "rally", route: "FIA WORLD RALLY CHAMPIONSHIP",
    pace: 85, reliability: 81, support: 91, logo: null, wordmark: "TITAN WRC", real: false,
    perk: "Programa de fábrica para pelear el Mundial absoluto en todas las superficies.", summary: "La cima del rally, con Montecarlo como primera gran medida.",
    bonuses: { pace: 4, consistency: 4, fitness: 2 }
  },
  endurancePro: {
    name: "Orion Endurance", cost: 0, tier: "RESISTENCIA PROFESIONAL", location: "Spa · Bélgica",
    offerTier: "top", eligibleCountries: countries, minAge: 18, maxAge: 46, discipline: "endurance", route: "FIA WEC · LMGT3",
    pace: 80, reliability: 90, support: 88, logo: null, wordmark: "ORION", real: false,
    perk: "Stints internacionales y acceso directo a carreras de 24 horas.", summary: "Una carrera de resistencia profesional sin necesidad de pasar por Fórmula 1.",
    bonuses: { pace: 3, consistency: 3, fitness: 2 }
  },
  nordsternTcr: {
    name: "Nordstern TCR", cost: 0, tier: "TURISMOS INTERNACIONALES", location: "Hannover · Alemania",
    offerTier: "mid", eligibleCountries: countries, veteranOnly: true, discipline: "touring", route: "TCR WORLD TOUR",
    pace: 74, reliability: 84, support: 80, logo: null, wordmark: "NORDSTERN", real: false,
    perk: "Un programa de turismos que valora la experiencia y la lectura de carrera.", summary: "Menos exposición que los monoplazas, pero un calendario internacional competitivo.",
    bonuses: { pace: 2, consistency: 2 }
  },
  iberiaTcr: {
    name: "Iberia Touring", cost: 0, tier: "TURISMOS INTERNACIONALES", location: "Barcelona · España",
    offerTier: "budget", eligibleCountries: countries, veteranOnly: true, discipline: "touring", route: "TCR WORLD TOUR",
    pace: 68, reliability: 80, support: 72, logo: null, wordmark: "IBERIA TCR", real: false,
    perk: "Una estructura compacta con contratos cortos y objetivos realistas.", summary: "Una salida accesible para seguir compitiendo en circuitos.",
    bonuses: { consistency: 2, fitness: 1 }
  },
  vectorEndurance: {
    name: "Vector Endurance", cost: 0, tier: "RESISTENCIA MUNDIAL", location: "Silverstone · Inglaterra",
    offerTier: "mid", eligibleCountries: countries, veteranOnly: true, discipline: "endurance", route: "FIA WEC · LMGT3",
    pace: 78, reliability: 88, support: 86, logo: null, wordmark: "VECTOR", real: false,
    perk: "La experiencia suma en stints largos, tráfico y gestión de neumáticos.", summary: "Una segunda carrera prestigiosa dentro del Mundial de Resistencia.",
    bonuses: { pace: 3, consistency: 2, fitness: 1 }
  },
  atlanticEndurance: {
    name: "Atlantic Endurance", cost: 0, tier: "RESISTENCIA EUROPEA", location: "Le Mans · Francia",
    offerTier: "budget", eligibleCountries: countries, veteranOnly: true, discipline: "endurance", route: "EUROPEAN LE MANS SERIES · LMP2",
    pace: 71, reliability: 85, support: 76, logo: null, wordmark: "ATLANTIC", real: false,
    perk: "Un proyecto profesional que premia la regularidad por encima de la velocidad pura.", summary: "Menor salario, carreras largas y una vía para seguir en prototipos.",
    bonuses: { pace: 2, consistency: 3 }
  },
  atacamaRaid: {
    name: "Atacama Rally Raid", cost: 0, tier: "RALLY-RAID", location: "Copiapó · Chile",
    offerTier: "mid", eligibleCountries: countries, veteranOnly: true, discipline: "rallyraid", route: "DAKAR · ULTIMATE",
    pace: 72, reliability: 81, support: 79, logo: null, wordmark: "ATACAMA", real: false,
    perk: "Navegación, resistencia y cabeza fría para una disciplina completamente distinta.", summary: "Una reconversión exigente con el Dakar como objetivo central.",
    bonuses: { fitness: 2, consistency: 3, aggression: 1 }
  },
  saharaRaid: {
    name: "Sahara Rally Project", cost: 0, tier: "RALLY-RAID", location: "Lisboa · Portugal",
    offerTier: "budget", eligibleCountries: countries, veteranOnly: true, discipline: "rallyraid", route: "DAKAR · CHALLENGER",
    pace: 66, reliability: 77, support: 70, logo: null, wordmark: "SAHARA", real: false,
    perk: "Una entrada prudente al rally-raid antes de intentar la categoría principal.", summary: "Menos sueldo y más riesgo, pero una nueva vida deportiva fuera de los circuitos.",
    bonuses: { consistency: 2, fitness: 2 }
  }
};

const teamChampionships = {
  tony: "Campionato Italiano ACI Karting · Mini Gr.3 U10",
  kartrepublic: "Campionato Italiano ACI Karting · Mini Gr.3 U10",
  birelart: "Campionato Italiano ACI Karting · Mini Gr.3 U10",
  crg: "Campionato Italiano ACI Karting · Mini Gr.3 U10",
  energy: "Campionato Italiano ACI Karting · Mini Gr.3 U10",
  crosta: "RMC Grand National · Micro Max",
  m101: "RMC Grand National · Micro Max",
  sur: "RMC Grand National · Micro Max",
  plata: "RMC Grand National · Micro Max",
  horizonte: "RMC Grand National · Micro Max",
  pampa: "RMC Grand National · Micro Max",
  pdkart: "Campeonato Brasileiro de Kart · Mirim",
  prisma: "Campeonato Brasileiro de Kart · Mirim",
  dpk: "Campeonato de España de Karting · Mini",
  iberia: "Campeonato de España de Karting · Mini",
  solgat: "Deutsche Mini-Kart-Meisterschaft",
  rhein: "Deutsche Mini-Kart-Meisterschaft",
  strawberry: "British Kart Championships · Honda Cadet",
  fusion: "British Kart Championships · Honda Cadet",
  thames: "British Kart Championships · Honda Cadet",
  victorylane: "Championnat de France Karting · Mini 60",
  riviera: "Championnat de France Karting · Mini 60",
  lowlands: "BNL Karting Series · Mini Rookie",
  auroraFormula: "Fórmula 4 · European Trophy",
  pampaFormula: "Fórmula 4 Sudamericana",
  euroTouringJunior: "Touring Car Junior Cup",
  condorTouring: "Copa Sudamericana de Turismos",
  alpineRallyJunior: "European Rally Junior · Rally4",
  andesRallyJunior: "Rally Sudamericano · RC4",
  atlanticGtAcademy: "GT4 European Series",
  prototypeAcademy: "Prototype Cup · LMP3",
  novaRegional: "Fórmula Regional European Championship",
  apexF3: "FIA Fórmula 3",
  grandPrixF2: "FIA Fórmula 2",
  vertexGrandPrix: "Fórmula 1",
  pacificIndy: "NTT IndyCar Series",
  continentalTouring: "TCR Europe",
  summitRally: "WRC2 · Rally2",
  titanWrc: "FIA World Rally Championship",
  endurancePro: "FIA World Endurance Championship · LMGT3",
  nordsternTcr: "Kumho FIA TCR World Tour",
  iberiaTcr: "Kumho FIA TCR World Tour",
  vectorEndurance: "FIA World Endurance Championship · LMGT3",
  atlanticEndurance: "European Le Mans Series · LMP2",
  atacamaRaid: "Dakar · Ultimate",
  saharaRaid: "Dakar · Challenger"
};

const teamNameRegions = {
  tony: ["italy"],
  kartrepublic: ["italy"],
  birelart: ["italy"],
  crg: ["italy"],
  energy: ["italy"],
  crosta: ["argentina"],
  m101: ["argentina"],
  sur: ["argentina"],
  plata: ["argentina"],
  horizonte: ["argentina"],
  pampa: ["argentina"],
  pdkart: ["brazil"],
  prisma: ["brazil"],
  dpk: ["spain"],
  iberia: ["spain"],
  solgat: ["germany"],
  rhein: ["germany"],
  strawberry: ["england"],
  fusion: ["england"],
  thames: ["england"],
  victorylane: ["france"],
  riviera: ["france"],
  lowlands: ["netherlands", "belgium"],
  auroraFormula: ["italy", "france", "germany"],
  pampaFormula: ["argentina", "brazil"],
  euroTouringJunior: ["belgium", "netherlands", "germany"],
  condorTouring: ["argentina", "brazil"],
  alpineRallyJunior: ["france", "italy", "spain"],
  andesRallyJunior: ["argentina", "brazil"],
  atlanticGtAcademy: ["france", "england", "italy"],
  prototypeAcademy: ["england", "germany", "france"],
  novaRegional: ["spain", "italy", "france"],
  apexF3: ["france", "england", "italy"],
  grandPrixF2: ["england", "france", "italy"],
  vertexGrandPrix: ["england", "germany", "netherlands"],
  continentalTouring: ["germany", "belgium", "spain"],
  summitRally: ["france", "germany", "italy"],
  endurancePro: ["belgium", "france", "england"],
  nordsternTcr: ["germany", "netherlands", "belgium"],
  iberiaTcr: ["spain", "portugal", "france"],
  vectorEndurance: ["england", "france", "germany"],
  atlanticEndurance: ["france", "england", "italy"],
  atacamaRaid: ["argentina", "brazil", "spain", "france"],
  saharaRaid: ["portugal", "spain", "france", "argentina"]
};

const developmentPrograms = {
  redbull: {
    name: "Red Bull Junior Programme", type: "CONTROL ALTO", fundingRate: 0.82, seasonGrant: 45000, f1Years: 8, minFame: 8,
    description: "Financia gran parte del asiento y decide con firmeza tus próximos equipos. El camino es rápido, pero un año flojo pesa mucho.",
    annualTargets: { wins: 2, podiums: 4, rating: 60 }, careerRating: 88
  },
  mercedes: {
    name: "Mercedes Junior Programme", type: "CONTROL ALTO", fundingRate: 0.76, seasonGrant: 40000, f1Years: 9, minFame: 7,
    description: "Plan técnico integral, preparación física y apoyo económico fuerte. Exige rendimiento sostenido y buena consistencia.",
    annualTargets: { wins: 1, podiums: 4, rating: 59 }, careerRating: 87
  },
  ferrari: {
    name: "Scuderia Ferrari Driver Academy", type: "CONTROL MEDIO", fundingRate: 0.70, seasonGrant: 35000, f1Years: 9, minFame: 6,
    description: "Acompañamiento técnico y una ruta europea definida. Conservás margen de negociación, pero la academia orienta cada ascenso.",
    annualTargets: { wins: 1, podiums: 3, rating: 59 }, careerRating: 87
  },
  mclaren: {
    name: "McLaren Driver Development Programme", type: "CONTROL MEDIO", fundingRate: 0.64, seasonGrant: 32000, f1Years: 9, minFame: 5,
    description: "Desarrollo flexible con salidas hacia Fórmula 1, resistencia e IndyCar. Ayuda a construir la carrera sin cerrarte un único camino.",
    annualTargets: { wins: 1, podiums: 3, rating: 58 }, careerRating: 85
  },
  williams: {
    name: "Williams Driver Academy", type: "CONTROL BAJO", fundingRate: 0.48, seasonGrant: 28000, f1Years: 10, minFame: 4,
    description: "Aporte económico y acceso técnico con bastante libertad para buscar equipo. Menos presión anual, pero más responsabilidad propia.",
    annualTargets: { wins: 0, podiums: 2, rating: 57 }, careerRating: 84
  },
  campos: {
    name: "Campos Racing · Ruta Formativa", type: "CONTROL BAJO", fundingRate: 0.42, seasonGrant: 24000, f1Years: 10, minFame: 3,
    description: "Apoyo práctico para construir una ruta por España y las fórmulas de promoción. Financia una parte y deja la negociación en tus manos.",
    annualTargets: { wins: 0, podiums: 2, rating: 56 }, careerRating: 82
  }
};

const programCountryFit = {
  redbull: europeanCountries,
  mercedes: europeanCountries,
  ferrari: ["Italia", "Francia", "España", "Portugal", "Alemania", "Bélgica", "Países Bajos"],
  mclaren: ["Inglaterra", "España", "Francia", "Italia", "Alemania", "Países Bajos", "Bélgica", "Portugal", "Brasil"],
  williams: [...europeanCountries, ...southAmericanCountries],
  campos: ["España", "Portugal", "Argentina", "Brasil", "Francia", "Italia"]
};

const PRESS_TONES = {
  swagger: { label: "CANCHERO", description: "Buscás el titular y aceptás quedar expuesto." },
  formal: { label: "FORMAL", description: "Protegés al equipo y respondés con precisión." },
  humble: { label: "HUMILDE", description: "Asumís responsabilidad y bajás el ruido." },
  personality: { label: "PERSONALIDAD", description: "Marcás una postura propia sin esconderte." }
};

const programPressProfiles = {
  redbull: { label: "AGRESIVA", preferred: ["swagger", "formal"], avoided: "humble" },
  mercedes: { label: "CORPORATIVA", preferred: ["formal", "personality"], avoided: "swagger" },
  ferrari: { label: "EMOCIONAL", preferred: ["personality", "humble"], avoided: "swagger" },
  mclaren: { label: "ABIERTA", preferred: ["personality", "swagger"], avoided: "formal" },
  williams: { label: "PRUDENTE", preferred: ["humble", "formal"], avoided: "swagger" },
  campos: { label: "CERCANA", preferred: ["humble", "personality"], avoided: "swagger" }
};

const teamPressProfiles = {
  tony: { label: "EXIGENTE", preferred: ["formal", "personality"], avoided: "swagger" },
  kartrepublic: { label: "MODERNA", preferred: ["personality", "formal"], avoided: "humble" },
  birelart: { label: "TRADICIONAL", preferred: ["humble", "formal"], avoided: "swagger" },
  crg: { label: "COMPETITIVA", preferred: ["swagger", "personality"], avoided: "humble" },
  crosta: { label: "CERCANA", preferred: ["personality", "humble"], avoided: "formal" },
  pdkart: { label: "AMBICIOSA", preferred: ["swagger", "personality"], avoided: "humble" },
  dpk: { label: "PROFESIONAL", preferred: ["formal", "personality"], avoided: "swagger" },
  solgat: { label: "TÉCNICA", preferred: ["formal", "humble"], avoided: "swagger" },
  strawberry: { label: "BRITÁNICA", preferred: ["swagger", "formal"], avoided: "humble" },
  fusion: { label: "ATREVIDA", preferred: ["swagger", "personality"], avoided: "humble" },
  victorylane: { label: "EQUILIBRADA", preferred: ["personality", "humble"], avoided: "swagger" },
  energy: { label: "EXPRESIVA", preferred: ["personality", "formal"], avoided: "humble" },
  nordsternTcr: { label: "CORPORATIVA", preferred: ["formal", "humble"], avoided: "swagger" },
  vectorEndurance: { label: "COLECTIVA", preferred: ["humble", "formal"], avoided: "swagger" },
  atacamaRaid: { label: "RESILIENTE", preferred: ["personality", "humble"], avoided: "formal" }
};

const pressQuestionSets = {
  strong: [
    {
      id: "strong-arrival", question: "El paddock ya habla de vos. ¿Sentís que llegaste para quedarte?",
      answers: {
        swagger: "No vine a mirar. Si me dan el material, voy a ganar mucho más.",
        formal: "Fue una gran temporada, pero el rendimiento se construye fecha a fecha.",
        humble: "Todavía tengo muchísimo que aprender y el equipo hizo la diferencia.",
        personality: "Llegué siendo yo mismo. No pienso cambiar justo ahora que funciona."
      }
    },
    {
      id: "strong-credit", question: "¿Cuánto de este resultado te pertenece y cuánto es del equipo?",
      answers: {
        swagger: "El kart ayuda, pero cuando había que definir, lo definí yo.",
        formal: "El resultado pertenece a toda la estructura; cada área cumplió su función.",
        humble: "Sin los mecánicos y el ingeniero no habría estado ni cerca.",
        personality: "Yo puse la ambición y ellos me dieron una máquina para expresarla."
      }
    },
    {
      id: "strong-future", future: true, question: "Después de este año, ¿qué prometés para la próxima temporada?",
      answers: {
        swagger: "Voy a ganar otra vez. Que guarden esta frase.",
        formal: "El objetivo será volver a competir adelante con regularidad.",
        humble: "Prometer resultados sería faltarle el respeto a los rivales.",
        personality: "No prometo calma: prometo que nadie va a olvidarse de nosotros."
      }
    }
  ],
  poor: [
    {
      id: "poor-critics", question: "La temporada quedó por debajo de lo esperado. ¿Qué les respondés a las críticas?",
      answers: {
        swagger: "Que hablen ahora. El año que viene van a tener que tragarse todo.",
        formal: "Los resultados no fueron suficientes y corresponde analizar las causas.",
        humble: "La responsabilidad también es mía. Tengo que dar más.",
        personality: "No necesito excusas: necesito otra oportunidad para demostrarlo."
      }
    },
    {
      id: "poor-team", question: "¿El equipo te dio material para conseguir algo mejor?",
      answers: {
        swagger: "Con un kart mejor, esta conversación sería completamente distinta.",
        formal: "Todos tuvimos limitaciones y debemos resolverlas como estructura.",
        humble: "El equipo trabajó; yo no siempre aproveché lo que tenía.",
        personality: "Hubo problemas, pero esconderlos no va a hacernos más rápidos."
      }
    },
    {
      id: "poor-future", future: true, question: "¿Qué puede esperar la gente de vos el año próximo?",
      answers: {
        swagger: "Un podio como mínimo. Este resultado no se va a repetir.",
        formal: "Un proceso más sólido y menos errores evitables.",
        humble: "Trabajo. Primero tengo que volver a merecer expectativas.",
        personality: "Voy a correr con la bronca de este año, pero con la cabeza fría."
      }
    }
  ],
  steady: [
    {
      id: "steady-value", question: "No hubo un título, pero sí progreso. ¿Con qué te quedás?",
      answers: {
        swagger: "Con que ya saben quién soy. El resultado grande está cerca.",
        formal: "Con la evolución técnica y la regularidad que mostró el equipo.",
        humble: "Con cada error que ahora sé reconocer antes de cometerlo.",
        personality: "Con haber corrido a mi manera incluso cuando era más difícil."
      }
    },
    {
      id: "steady-pressure", question: "¿Te pesa que todavía no haya llegado la victoria?",
      answers: {
        swagger: "No. La victoria es la que está tardando en encontrarme a mí.",
        formal: "Es un objetivo, no una obsesión. Hay que construirla.",
        humble: "Claro que la quiero, pero todavía no hice méritos suficientes.",
        personality: "Me pesa más correr sin intentar que terminar sin ganar."
      }
    },
    {
      id: "steady-future", future: true, question: "¿Cuál es el siguiente paso concreto de tu carrera?",
      answers: {
        swagger: "Ganar. Ya no me alcanza con estar cerca.",
        formal: "Mejorar la posición media y convertir ritmo en resultados.",
        humble: "Ser más completo antes de pedir una categoría superior.",
        personality: "Hacer una temporada que obligue a todos a mirarnos."
      }
    }
  ]
};

const storeItems = [
  { id: "engineer", category: "staff", icon: "ING", name: "Ingeniero de pista", description: "Mejora la puesta a punto y convierte tus comentarios en tiempo por vuelta.", duration: "DURA 1 TEMPORADA", cost: 60000, effects: { pace: 2, consistency: 1 } },
  { id: "physio", category: "staff", icon: "KIN", name: "Kinesiólogo personal", description: "Protege tu físico y puede retrasar el declive. Contratarlo desde joven acumula más beneficio.", duration: "DURA 1 TEMPORADA · PROTEGE LA PLENITUD", cost: 38000, careerCare: true, formBonus: 1 },
  { id: "psychologist", category: "staff", icon: "PSI", name: "Psicólogo deportivo", description: "Te ayuda a sostener el rendimiento bajo presión y después de un error.", duration: "DURA 1 TEMPORADA", cost: 32000, effects: { consistency: 2 } },
  { id: "trainer", category: "staff", icon: "PRE", name: "Preparador físico", description: "Construye una base física para rendir parejo durante todo el año.", duration: "DURA 1 TEMPORADA", cost: 45000, effects: { fitness: 3 } },
  { id: "manager", category: "staff", icon: "REP", name: "Representante comercial", description: "Busca sponsors, mejores contratos y oportunidades en el mercado.", duration: "DURA 1 TEMPORADA", cost: 55000, valueBonus: 25000 },
  { id: "simulator", category: "consumable", icon: "SIM", name: "Jornada de simulador", description: "Un día completo para aprender trazadas y referencias sin romper material.", duration: "1 USO", cost: 12000, effects: { speed: 1, pace: 1 } },
  { id: "telemetry", category: "consumable", icon: "DAT", name: "Análisis de telemetría", description: "Un especialista compara tus vueltas y encuentra tiempo escondido.", duration: "1 USO", cost: 18000, effects: { pace: 2 } },
  { id: "nutrition", category: "consumable", icon: "NUT", name: "Plan nutricional", description: "Mejor recuperación y energía estable durante el fin de semana.", duration: "DURA 1 TEMPORADA", cost: 8000, effects: { fitness: 1 } },
  { id: "tyres", category: "consumable", icon: "NEU", name: "Juego extra de neumáticos", description: "Más vueltas rápidas en pruebas y menos necesidad de cuidar goma.", duration: "1 USO", cost: 15000, effects: { speed: 1 } },
  { id: "media", category: "consumable", icon: "MED", name: "Entrenamiento de prensa", description: "Aprendés a hablar con medios y a atraer mejores patrocinadores.", duration: "DURA 1 TEMPORADA", cost: 10000, fameBonus: 1 },
  { id: "reset", category: "consumable", icon: "MEN", name: "Sesión de enfoque mental", description: "Una preparación específica para llegar frío a una fecha decisiva.", duration: "1 USO", cost: 9000, effects: { consistency: 1 } },
  { id: "watch", category: "lifestyle", icon: "REJ", name: "Reloj deportivo", description: "Un primer gusto que mejora tu ánimo y empieza a llamar la atención fuera de pista.", duration: "FORMA +1 · FAMA +1", cost: 300000, fameBonus: 1, formBonus: 1 },
  { id: "setup", category: "lifestyle", icon: "SET", name: "Simulador en casa", description: "Un espacio propio para desconectar, competir y mantenerte conectado con el ambiente.", duration: "FORMA +1 · FAMA +2", cost: 650000, fameBonus: 2, formBonus: 1 },
  { id: "car", category: "lifestyle", icon: "AUT", name: "Auto deportivo", description: "Una recompensa de piloto profesional que mejora el ánimo y multiplica tu exposición.", duration: "FORMA +2 · FAMA +4", cost: 1500000, fameBonus: 4, formBonus: 2 },
  { id: "apartment", category: "lifestyle", icon: "DEP", name: "Departamento propio", description: "Estabilidad lejos del circuito y un lugar real para recuperarte entre fechas.", duration: "FORMA +2 · FAMA +5", cost: 2200000, fameBonus: 5, formBonus: 2 },
  { id: "jet", category: "lifestyle", icon: "JET", name: "Jet privado", description: "Viajes sin desgaste cuando tu carrera ya cruza continentes y tu nombre vende entradas.", duration: "FORMA +4 · FAMA +12", cost: 12000000, fameBonus: 12, formBonus: 4 },
  { id: "yacht", category: "lifestyle", icon: "YAT", name: "Yate", description: "Una recompensa reservada para campeones que altera por completo tu perfil público.", duration: "FORMA +5 · FAMA +18", cost: 18000000, fameBonus: 18, formBonus: 5 }
];

const gameState = {
  selectedTeam: null,
  teammateName: null,
  rivalName: null,
  offeredTeams: [],
  offerCountry: null,
  stats: null,
  startingCapital: difficultyCapital.normal,
  difficulty: "normal",
  budget: difficultyCapital.normal,
  value: 0,
  earned: 0,
  fame: 2,
  form: 0,
  age: 8,
  currentYear: 2026,
  season: 1,
  contract: null,
  programId: null,
  programJoinedYear: null,
  programObjectives: null,
  programFailedYears: 0,
  lastProgramReview: null,
  marketOffers: [],
  marketProgramOffers: [],
  selectedMarketOffer: null,
  selectedMarketProgram: null,
  careerResults: { wins: 0, races: 0, podiums: 0, points: 0, titles: 0 },
  careerHistory: [],
  seasonPerformance: null,
  contractSettledSeason: null,
  lastContractPayout: 0,
  pendingPressConference: false,
  pressConference: null,
  pressPromise: null,
  lastPressPromiseResolution: null,
  motorsportWorld: null,
  selectedChampionshipId: "player",
  worldSimulatedSeason: null,
  worldNews: [],
  seasonStartStats: null,
  lastNaturalDevelopment: null,
  reinforcementPoints: 7,
  trainingDraft: { speed: 0, pace: 0, fitness: 0, aggression: 0, consistency: 0 },
  decisionMade: false,
  decisionChoice: null,
  decisionOutcome: null,
  storyDecisionId: null,
  storyDecisionChoice: null,
  storyDecisionOutcome: null,
  characterTraits: { professionalism: 0, loyalty: 0, ambition: 0, connection: 0 },
  currentEventCards: [],
  currentEventRisks: {},
  usedCardIds: new Set(),
  legendaryCardSeen: false,
  temporaryModifiers: [],
  seasonCrashRiskBonus: 0,
  eventStage: "cards",
  startStrategy: null,
  reactionState: "idle",
  reactionTimeMs: null,
  reactionFalseStart: false,
  reactionReadyAt: null,
  currentSkillGame: null,
  lastSkillGame: null,
  usedSkillGameIds: new Set(),
  skillResult: null,
  seasonInteractionPlan: [],
  seasonInteractionIndex: -1,
  seasonInteractionResults: [],
  currentPrestigeEvent: null,
  seasonPrestigeResult: null,
  prestigeHistory: [],
  crownMilestones: [],
  lastCrownMilestones: [],
  superLicenceHistory: [],
  lastSuperLicenceAward: null,
  brakingState: null,
  enduroState: null,
  simonState: null,
  memoryState: null,
  challengeState: null,
  eventSummary: null,
  pendingSeasonEndAction: null,
  careerCareScore: 0,
  physioSeasons: 0,
  firstPhysioAge: null,
  physioActiveSeason: null,
  ownedItems: new Set()
};

let reactionTimers = [];

function selectedStartingCapital() {
  const difficulty = difficultyOptions.find((option) => option.checked)?.value ?? "normal";
  return difficultyCapital[difficulty];
}

const offerTierLabels = {
  top: "ALTO RENDIMIENTO",
  mid: "EQUILIBRADA",
  budget: "BAJO COSTO"
};

const startingContractYears = { top: 1, mid: 2, budget: 3 };

function buildStartingContract(teamId) {
  const team = teams[teamId];
  const years = startingContractYears[team.offerTier];
  return {
    teamId,
    startYear: 2026,
    years,
    remaining: years,
    annualCost: team.cost,
    salary: 0,
    winBonus: team.offerTier === "top" ? 12000 : team.offerTier === "mid" ? 9000 : 7000,
    podiumBonus: team.offerTier === "top" ? 4000 : team.offerTier === "mid" ? 3000 : 2000,
    pointBonus: team.offerTier === "top" ? 180 : team.offerTier === "mid" ? 140 : 100,
    profile: "ASIENTO FINANCIADO POR EL PILOTO"
  };
}

function buildTeamOffers(country) {
  const eligibleTeams = Object.entries(teams).filter(([, team]) => team.eligibleCountries.includes(country) && !team.veteranOnly && !team.minAge);

  return ["top", "mid", "budget"].map((offerTier) => {
    const tierCandidates = eligibleTeams.filter(([, team]) => team.offerTier === offerTier);
    if (!tierCandidates.length) throw new Error(`No hay equipos ${offerTier} disponibles para ${country}.`);
    return randomItem(tierCandidates)[0];
  });
}

function resetStartingTeamSelection() {
  gameState.selectedTeam = null;
  confirmTeamButton.disabled = true;
  teamSelectionSummary.innerHTML = "<span>SELECCIONÁ UN EQUIPO PARA COMPARAR EL IMPACTO EN TU CARRERA</span>";
}

function clearReactionSequence() {
  reactionTimers.forEach((timerId) => window.clearTimeout(timerId));
  reactionTimers = [];
}

function resetCareerEventFlow() {
  clearReactionSequence();
  cardEventStage.hidden = false;
  storyDecisionStage.hidden = true;
  skillEventStage.hidden = true;
  eventSummaryStage.hidden = true;
  motorsportCelebration.hidden = true;
  raceLoading.hidden = true;
  seasonTransitionTitle.textContent = "AVANZANDO LA TEMPORADA";
  seasonTransitionCopy.textContent = "CORRIENDO FECHAS · CALCULANDO RESULTADOS";
  continueDecisionButton.disabled = true;
  decisionSelectionStatus.textContent = "ELEGÍ UNA CARTA PARA CONTINUAR";
  decisionResult.hidden = true;
  storyDecisionResult.hidden = true;
  storyDecisionStatus.textContent = "ELEGÍ CÓMO RESPONDER";
  confirmStoryDecisionButton.disabled = true;
  skillGamePanels.forEach((panel) => { panel.hidden = panel !== reactionGamePanel; });
  prestigeEventBanner.hidden = true;
  startStrategyOptions.forEach((option) => {
    option.checked = false;
    option.disabled = false;
  });
  startLights.forEach((light) => light.classList.remove("is-on"));
  reactionButton.disabled = true;
  reactionButton.className = "reaction-button";
  reactionButton.textContent = "INICIAR PRUEBA";
  reactionTime.textContent = "---.---";
  reactionStatus.textContent = "ELEGÍ UNA ESTRATEGIA PARA INICIAR";
  reactionResult.hidden = true;
  brakingResult.hidden = true;
  enduroResult.hidden = true;
  simonResult.hidden = true;
  memoryResult.hidden = true;
  challengeResult.hidden = true;
  challengeStartButton.hidden = false;
  challengeStartButton.disabled = false;
  challengeStartButton.className = "reaction-button challenge-start";
  challengeStartButton.textContent = "INICIAR PRUEBA";
  challengeArena.innerHTML = "";
  enduroStartButton.disabled = false;
  enduroStartButton.textContent = "INICIAR ENDURANCE";
  simonStartButton.disabled = false;
  simonStartButton.textContent = "MOSTRAR SECUENCIA";
  memoryStartButton.disabled = false;
  memoryStartButton.textContent = "MEZCLAR Y EMPEZAR";
  brakingButton.disabled = false;
  brakingButton.className = "reaction-button braking-button";
  brakingButton.textContent = "INICIAR MEDICIÓN";
  brakingCursor.style.left = "0%";
  seasonStageLabel.textContent = "PRETEMPORADA";
  seasonProgressFill.style.width = "12%";
  summaryContinueButton.disabled = false;
  summaryContinueButton.textContent = "SIMULAR RESTO DE LA TEMPORADA";
}

function selectStartingTeam(teamId) {
  gameState.selectedTeam = teamId;
  const regionalRoster = buildRegionalRoster(teamId);
  gameState.teammateName = regionalRoster.teammate;
  gameState.rivalName = regionalRoster.rival;
  gameState.stats = null;
  gameState.budget = gameState.startingCapital - teams[teamId].cost;
  gameState.value = 0;
  gameState.earned = 0;
  gameState.fame = 2;
  gameState.form = 0;
  gameState.age = 8;
  gameState.currentYear = 2026;
  gameState.season = 1;
  gameState.contract = buildStartingContract(teamId);
  gameState.programId = null;
  gameState.programJoinedYear = null;
  gameState.programObjectives = null;
  gameState.programFailedYears = 0;
  gameState.lastProgramReview = null;
  gameState.marketOffers = [];
  gameState.marketProgramOffers = [];
  gameState.selectedMarketOffer = null;
  gameState.selectedMarketProgram = null;
  gameState.careerResults = { wins: 0, races: 0, podiums: 0, points: 0, titles: 0 };
  gameState.careerHistory = [];
  gameState.seasonPerformance = null;
  gameState.contractSettledSeason = null;
  gameState.lastContractPayout = 0;
  gameState.pendingPressConference = false;
  gameState.pressConference = null;
  gameState.pressPromise = null;
  gameState.lastPressPromiseResolution = null;
  gameState.motorsportWorld = null;
  gameState.selectedChampionshipId = "player";
  gameState.worldSimulatedSeason = null;
  gameState.worldNews = [];
  gameState.seasonStartStats = null;
  gameState.lastNaturalDevelopment = null;
  gameState.reinforcementPoints = 7;
  gameState.trainingDraft = { speed: 0, pace: 0, fitness: 0, aggression: 0, consistency: 0 };
  gameState.decisionMade = false;
  gameState.decisionChoice = null;
  gameState.decisionOutcome = null;
  gameState.storyDecisionId = null;
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
  gameState.characterTraits = { professionalism: 0, loyalty: 0, ambition: 0, connection: 0 };
  gameState.currentEventCards = [];
  gameState.currentEventRisks = {};
  gameState.usedCardIds.clear();
  gameState.legendaryCardSeen = false;
  gameState.temporaryModifiers = [];
  gameState.seasonCrashRiskBonus = 0;
  gameState.eventStage = "cards";
  gameState.startStrategy = null;
  gameState.reactionState = "idle";
  gameState.reactionTimeMs = null;
  gameState.reactionFalseStart = false;
  gameState.reactionReadyAt = null;
  gameState.currentSkillGame = null;
  gameState.lastSkillGame = null;
  gameState.usedSkillGameIds.clear();
  gameState.skillResult = null;
  gameState.seasonInteractionPlan = [];
  gameState.seasonInteractionIndex = -1;
  gameState.seasonInteractionResults = [];
  gameState.currentPrestigeEvent = null;
  gameState.seasonPrestigeResult = null;
  gameState.prestigeHistory = [];
  gameState.crownMilestones = [];
  gameState.lastCrownMilestones = [];
  gameState.superLicenceHistory = [];
  gameState.lastSuperLicenceAward = null;
  gameState.brakingState = null;
  gameState.enduroState = null;
  gameState.simonState = null;
  gameState.memoryState = null;
  gameState.challengeState = null;
  gameState.eventSummary = null;
  gameState.pendingSeasonEndAction = null;
  gameState.careerCareScore = 0;
  gameState.physioSeasons = 0;
  gameState.firstPhysioAge = null;
  gameState.physioActiveSeason = null;
  gameState.ownedItems.clear();
  styleOptions.forEach((styleOption) => { styleOption.checked = false; });
  confirmCardButton.disabled = true;
  cardSelectionNote.textContent = "Esta elección es permanente para el inicio de la partida.";
  decisionGrid.innerHTML = "";
  decisionButtons = [];
  resetCareerEventFlow();
  confirmTeamButton.disabled = false;
  const team = teams[teamId];
  teamSelectionSummary.innerHTML = `<strong>${team.name.toUpperCase()}</strong>&nbsp; · &nbsp;Contrato por ${gameState.contract.years} ${gameState.contract.years === 1 ? "temporada" : "temporadas"}. ${team.summary}&nbsp; Capital restante: ${formatMoney(gameState.budget)} de ${formatMoney(gameState.startingCapital)}.`;
}

function renderTeamCards(teamIds = gameState.offeredTeams) {
  teamGrid.innerHTML = teamIds.map((id, index) => {
    const team = teams[id];
    const logo = team.logo
      ? `<img src="${team.logo}" alt="Logo de ${team.name}" />`
      : `<span class="team-card__wordmark">${team.wordmark}</span>`;
    const checked = gameState.selectedTeam === id ? " checked" : "";

    return `
      <label class="team-option">
        <input type="radio" name="kartTeam" value="${id}"${checked} />
        <span class="team-card team-card--${team.offerTier}">
          <span class="team-card__topline"><small>OFERTA ${String(index + 1).padStart(2, "0")}</small><b>${offerTierLabels[team.offerTier]}</b></span>
          <span class="team-card__logo-wrap">${logo}</span>
          <strong>${team.name.toUpperCase()}</strong>
          <span class="team-card__location">${team.location} · ${team.tier}</span>
          <span class="team-card__metrics">
            <span><small>RITMO</small><b>${team.pace}</b></span>
            <span><small>FIABILIDAD</small><b>${team.reliability}</b></span>
            <span><small>APOYO</small><b>${team.support}</b></span>
          </span>
          <span class="team-card__offer"><small>COSTO POR TEMPORADA</small><b>${formatMoney(team.cost)}</b></span>
          <span class="team-card__contract"><small>CONTRATO</small><b>${startingContractYears[team.offerTier]} ${startingContractYears[team.offerTier] === 1 ? "AÑO" : "AÑOS"}</b></span>
          <span class="team-card__perk">${team.perk}</span>
          <span class="team-card__source">${team.real ? "MARCA O EQUIPO REAL" : "EQUIPO FICTICIO"}</span>
          <i class="team-card__check" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4 8 2.5 2.5L12 5" /></svg></i>
        </span>
      </label>
    `;
  }).join("");

  teamOptions = [...document.querySelectorAll('input[name="kartTeam"]')];
  teamOptions.forEach((option) => {
    option.addEventListener("change", () => selectStartingTeam(option.value));
  });
}

function currentFlag() {
  return countrySelect.selectedOptions[0]?.dataset.flag ?? "";
}

function flagImage(source) {
  const image = document.createElement("img");
  image.src = source;
  image.alt = "";
  return image;
}

function renderCountry(container, value, imageSource) {
  container.replaceChildren();
  if (imageSource) container.append(flagImage(imageSource));
  container.append(document.createTextNode(value));
}

function setCountryMenu(open) {
  countryMenu.hidden = !open;
  countryTrigger.setAttribute("aria-expanded", String(open));

  if (open) {
    const selectedOption = countryOptions.find((option) => option.dataset.value === countrySelect.value);
    (selectedOption ?? countryOptions[0]).focus();
  }
}

function setCountry(value, notify = true) {
  countrySelect.value = value;
  renderCountry(countryTriggerContent, value || "Elegí un país", currentFlag());

  countryOptions.forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.value === value));
  });

  if (notify) countrySelect.dispatchEvent(new Event("change", { bubbles: true }));
}

function updateIdentityPreview() {
  previewName.textContent = nameInput.value.trim() || "TU NOMBRE";
  previewCode.textContent = codeInput.value || "---";
  previewNumber.textContent = numberInput.value || "27";
  renderCountry(
    previewOrigin,
    countrySelect.value ? countrySelect.value.toUpperCase() : "ELEGÍ TU PAÍS",
    currentFlag()
  );
  codeInput.removeAttribute("aria-invalid");
  errorMessage.textContent = "";
}

function normalizeDriverCode(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/gi, "")
    .toUpperCase()
    .slice(0, 3);
}

function suggestedDriverCode(fullName) {
  const nameParts = fullName.trim().split(/\s+/).filter(Boolean);
  if (!nameParts.length) return "";

  const surname = normalizeDriverCode(nameParts.at(-1));
  const remainingNames = normalizeDriverCode(nameParts.slice(0, -1).join(""));
  return `${surname}${remainingNames}`.slice(0, 3).padEnd(3, "X");
}

function syncSuggestedDriverCode() {
  if (!codeManuallyEdited) codeInput.value = suggestedDriverCode(nameInput.value);
}

function showOnly(screen) {
  allScreens.forEach((item) => { item.hidden = item !== screen; });
  setCountryMenu(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goTo(hash) {
  const targetHash = hash ? `#${hash}` : "";
  if (window.location.hash === targetHash) route();
  else window.location.hash = hash;
}

function identityIsComplete() {
  const number = Number(numberInput.value);
  return Boolean(nameInput.value.trim() && codeInput.value.length === 3 && countrySelect.value && number >= 1 && number <= 99);
}

function showTeamSelection() {
  gameState.difficulty = difficultyOptions.find((option) => option.checked)?.value ?? "normal";
  gameState.startingCapital = selectedStartingCapital();
  if (gameState.offerCountry !== countrySelect.value || gameState.offeredTeams.length !== 3) {
    gameState.offeredTeams = buildTeamOffers(countrySelect.value);
    gameState.offerCountry = countrySelect.value;
    resetStartingTeamSelection();
  }

  renderTeamCards();
  teamDriverName.textContent = nameInput.value.trim().toUpperCase();
  teamDriverOrigin.textContent = `${codeInput.value} · ${countrySelect.value.toUpperCase()} · #${numberInput.value} · ${formatMoney(gameState.startingCapital)}`;
  teamMarketNote.textContent = `MERCADO PARA ${countrySelect.value.toUpperCase()} · UNA OFERTA DE ALTO RENDIMIENTO, UNA EQUILIBRADA Y UNA DE BAJO COSTO`;
  if (gameState.selectedTeam) {
    gameState.budget = gameState.startingCapital - teams[gameState.selectedTeam].cost;
    const team = teams[gameState.selectedTeam];
    const contractYears = startingContractYears[team.offerTier];
    teamSelectionSummary.innerHTML = `<strong>${team.name.toUpperCase()}</strong>&nbsp; · &nbsp;Contrato por ${contractYears} ${contractYears === 1 ? "temporada" : "temporadas"}. ${team.summary}&nbsp; Capital restante: ${formatMoney(gameState.budget)} de ${formatMoney(gameState.startingCapital)}.`;
  }
  showOnly(teamScreen);
}

function showCardSelection() {
  cardTeamName.textContent = teams[gameState.selectedTeam].name.toUpperCase();
  showOnly(cardScreen);
}

function route() {
  if (window.location.hash === "#identidad") {
    showOnly(identityForm);
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 250);
    return;
  }

  if (window.location.hash === "#equipos") {
    if (identityIsComplete()) showTeamSelection();
    else goTo("identidad");
    return;
  }

  if (window.location.hash === "#cartas") {
    if (identityIsComplete() && gameState.selectedTeam) {
      showCardSelection();
    } else if (identityIsComplete()) {
      goTo("equipos");
    } else {
      goTo("identidad");
    }
    return;
  }

  if (window.location.hash === "#carrera") {
    const styleSelected = styleOptions.some((option) => option.checked);
    if (identityIsComplete() && gameState.selectedTeam && styleSelected) {
      populateCareerScreen();
      showOnly(careerScreen);
    } else if (identityIsComplete() && gameState.selectedTeam) {
      goTo("cartas");
    } else if (identityIsComplete()) {
      goTo("equipos");
    } else {
      goTo("identidad");
    }
    return;
  }

  showOnly(introScreen);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function weightedItem(items) {
  const totalWeight = items.reduce((total, [, weight]) => total + weight, 0);
  let threshold = Math.random() * totalWeight;

  for (const [value, weight] of items) {
    threshold -= weight;
    if (threshold < 0) return value;
  }

  return items.at(-1)[0];
}

function randomRegionalName(regions, excludedNames = []) {
  const availableRegions = Array.isArray(regions) ? regions : [regions];
  const exclusions = new Set(excludedNames.map((name) => name.trim().toLocaleLowerCase("es")));

  for (let attempt = 0; attempt < 40; attempt += 1) {
    const pool = regionalNamePools[randomItem(availableRegions)];
    const fullName = `${weightedItem(pool.firstNames)} ${weightedItem(pool.surnames)}`;
    if (!exclusions.has(fullName.toLocaleLowerCase("es"))) return fullName;
  }

  const fallbackPool = regionalNamePools[availableRegions[0]];
  return `${fallbackPool.firstNames[0][0]} ${fallbackPool.surnames[0][0]}`;
}

function buildRegionalRoster(teamId) {
  const regions = teamNameRegions[teamId];
  const teammate = randomRegionalName(regions, [nameInput.value]);
  const rival = randomRegionalName(regions, [nameInput.value, teammate]);
  return { teammate, rival };
}

function formatMoney(amount) {
  return `USD ${new Intl.NumberFormat("es-AR").format(amount)}`;
}

function formatSingleDecimal(value) {
  return new Intl.NumberFormat("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

function visibleStat(value) {
  return Math.round(value);
}

function normalizeInternalStat(value) {
  return Math.round(value * 10) / 10;
}

function driverSurname() {
  return nameInput.value.trim().split(/\s+/).at(-1) || "PILOTO";
}

function renderStore() {
  Object.values(storeLists).forEach((list) => { list.innerHTML = ""; });

  storeItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "store-item";
    card.dataset.category = item.category;
    card.dataset.item = item.id;
    card.innerHTML = `
      <span class="store-item__icon" aria-hidden="true">${item.icon}</span>
      <div class="store-item__copy">
        <strong>${item.name}</strong>
        <p>${item.description}</p>
        <small>${item.duration}</small>
      </div>
      <button class="store-item__buy" type="button" data-buy-item="${item.id}">${formatMoney(item.cost)}</button>
    `;
    storeLists[item.category].append(card);
  });

  refreshStore();
}

function refreshStore() {
  storeBalance.textContent = formatMoney(gameState.budget);

  storeItems.forEach((item) => {
    const card = storeDialog.querySelector(`[data-item="${item.id}"]`);
    const button = storeDialog.querySelector(`[data-buy-item="${item.id}"]`);
    if (!card || !button) return;

    const owned = gameState.ownedItems.has(item.id);
    card.classList.toggle("is-owned", owned);
    button.disabled = owned || item.cost > gameState.budget;
    button.textContent = owned ? "COMPRADO" : formatMoney(item.cost);
  });
}

function buyStoreItem(itemId) {
  const item = storeItems.find((candidate) => candidate.id === itemId);
  if (!item || gameState.ownedItems.has(item.id) || item.cost > gameState.budget) return;

  gameState.budget -= item.cost;
  gameState.ownedItems.add(item.id);

  if (item.effects) {
    Object.entries(item.effects).forEach(([stat, bonus]) => {
      gameState.stats[stat] = clampValue(gameState.stats[stat] + bonus, 1, 99);
    });
  }
  if (item.careerCare) {
    const ageWeight = gameState.age <= 17 ? 1.5 : gameState.age <= 25 ? 1 : gameState.age <= 32 ? 0.65 : 0.35;
    gameState.careerCareScore += ageWeight;
    gameState.physioSeasons += 1;
    gameState.firstPhysioAge ??= gameState.age;
    gameState.physioActiveSeason = gameState.season;
  }
  if (item.valueBonus) gameState.value += item.valueBonus;
  if (item.fameBonus) gameState.fame = Math.min(100, gameState.fame + item.fameBonus);
  if (item.formBonus) gameState.form = clampValue(gameState.form + item.formBonus, -5, 5);

  storeStatus.textContent = item.careerCare
    ? `${item.name} contratado para esta temporada. Plenitud proyectada: 25–${careerPeakEndAge()}. ${careerCareProgressCopy()}.`
    : `${item.name} se incorporó a tu carrera. Se descontaron ${formatMoney(item.cost)}.`;
  updateCareerStats();
  if (!gameState.decisionMade) {
    gameState.currentEventRisks = {};
    renderDecisionCards();
  }
  refreshStore();
}

function trainingDraftSpent() {
  return Object.values(gameState.trainingDraft).reduce((total, value) => total + value, 0);
}

function resetTrainingDraft() {
  gameState.trainingDraft = { speed: 0, pace: 0, fitness: 0, aggression: 0, consistency: 0 };
  renderTraining();
}

function renderTraining() {
  const spent = trainingDraftSpent();
  const remaining = gameState.reinforcementPoints - spent;
  trainingPoints.textContent = `${remaining} ${remaining === 1 ? "PUNTO" : "PUNTOS"}`;

  Object.entries(gameState.trainingDraft).forEach(([stat, allocated]) => {
    const projectedValue = gameState.stats[stat] + allocated * TRAINING_POINT_VALUE;
    trainingValues[stat].textContent = visibleStat(projectedValue);
    const row = trainingList.querySelector(`[data-training-stat="${stat}"]`);
    row.classList.toggle("has-points", allocated > 0);
    row.dataset.allocated = allocated;
    row.querySelector('[data-training-action="minus"]').disabled = allocated === 0;
    row.querySelector('[data-training-action="plus"]').disabled = remaining === 0 || projectedValue >= 99;
  });

  applyTrainingButton.disabled = spent === 0;
  trainingStatus.textContent = spent
    ? `Asignaste ${spent} ${spent === 1 ? "punto" : "puntos"} · mejora interna total +${formatSingleDecimal(spent * TRAINING_POINT_VALUE)}. Te quedan ${remaining}.`
    : "Todavía no asignaste puntos.";
}

function adjustTrainingDraft(stat, direction) {
  const spent = trainingDraftSpent();
  const projectedValue = gameState.stats[stat] + gameState.trainingDraft[stat] * TRAINING_POINT_VALUE;
  if (direction === "plus" && spent < gameState.reinforcementPoints && projectedValue < 99) {
    gameState.trainingDraft[stat] += 1;
  }
  if (direction === "minus" && gameState.trainingDraft[stat] > 0) {
    gameState.trainingDraft[stat] -= 1;
  }
  renderTraining();
}

function applyTraining() {
  const spent = trainingDraftSpent();
  if (!spent) return;

  Object.entries(gameState.trainingDraft).forEach(([stat, allocated]) => {
    gameState.stats[stat] = normalizeInternalStat(clampValue(gameState.stats[stat] + allocated * TRAINING_POINT_VALUE, 1, 99));
  });
  gameState.reinforcementPoints -= spent;
  updateCareerStats();
  if (!gameState.decisionMade) {
    gameState.currentEventRisks = {};
    renderDecisionCards();
  }
  trainingDialog.close();
}

function populateHistoryDialog() {
  historyFlag.src = currentFlag();
  historyDriverName.textContent = `${driverSurname().toUpperCase()} · ${codeInput.value} · #${numberInput.value}`;
  historyOrigin.textContent = countrySelect.value.toUpperCase();
  historyRating.textContent = `${careerRating.textContent} MEDIA`;
  if (!gameState.careerHistory.length) {
    careerTimeline.innerHTML = `<p class="career-timeline__empty">Todavía no terminaste ninguna temporada. El historial se completa cuando se publica la clasificación final.</p>`;
    return;
  }

  careerTimeline.innerHTML = [...gameState.careerHistory].reverse().map((season, index) => `
    <article class="career-timeline__entry${index === 0 ? " career-timeline__entry--active" : ""}">
      <div><strong>${season.year}</strong><span>${season.age} AÑOS</span></div>
      <i aria-hidden="true"></i>
      <section>
        <small>${season.titles ? "CAMPEÓN · " : ""}TEMPORADA ${season.season} · P${season.position} FINAL</small>
        <h3>${season.teamName.toUpperCase()}</h3>
        <p>${season.championship}</p>
        ${season.prestige?.won ? `<p class="career-prestige-win"><strong>VICTORIA HISTÓRICA</strong><span>${season.prestige.name}</span></p>` : ""}
        ${(season.crownMilestones ?? []).map((milestone) => `<div class="career-crown-milestone"><small>${milestone.kicker}</small><strong>${milestone.title}</strong><p>${milestone.copy}</p></div>`).join("")}
        ${season.superLicencePoints ? `<p class="career-superlicence-points"><strong>+${season.superLicencePoints} SUPERLICENCIA</strong><span>Otorgados por la clasificación anual.</span></p>` : ""}
        <div class="season-result-grid">
          <span><small>POS. FINAL</small><b>P${season.position}</b></span>
          <span><small>POS. MEDIA</small><b>${formatSingleDecimal(season.averageFinish)}</b></span>
          <span><small>CARRERAS</small><b>${season.races}</b></span>
          <span><small>VICTORIAS</small><b>${season.wins}</b></span>
          <span><small>PODIOS</small><b>${season.podiums}</b></span>
          <span><small>PUNTOS</small><b>${season.points}</b></span>
        </div>
      </section>
    </article>
  `).join("");
}

function buildInitialStats() {
  const stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  const style = document.querySelector('input[name="driverStyle"]:checked')?.value;

  if (style === "Atacante") {
    stats.speed += 3;
    stats.aggression += 2;
  } else {
    stats.consistency += 3;
    stats.pace += 2;
  }

  const team = teams[gameState.selectedTeam];
  Object.entries(team.bonuses).forEach(([stat, bonus]) => { stats[stat] += bonus; });
  return stats;
}

const statLabels = {
  speed: "VELOCIDAD",
  pace: "RITMO",
  fitness: "RESISTENCIA",
  aggression: "AGRESIVIDAD",
  consistency: "CONSISTENCIA"
};

function clampValue(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function blankStatChanges() {
  return { speed: 0, pace: 0, fitness: 0, aggression: 0, consistency: 0 };
}

function careerExtensionYears() {
  return Math.min(3, Math.floor(gameState.careerCareScore / 4));
}

function careerBaseDeclineAge() {
  return 34 + careerExtensionYears();
}

function careerDeclineAge(form = gameState.form) {
  const formAdjustment = form >= 3 ? 1 : form <= -3 ? -1 : 0;
  return careerBaseDeclineAge() + formAdjustment;
}

function careerPeakEndAge() {
  return careerBaseDeclineAge() - 1;
}

function careerCareProgressCopy() {
  const extension = careerExtensionYears();
  if (extension >= 3) return "Protección máxima: 3 de 3 años extra";
  const progress = gameState.careerCareScore - (extension * 4);
  const formattedProgress = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 }).format(progress);
  return `${extension} de 3 años extra · ${formattedProgress}/4 hacia el próximo`;
}

function careerPhase(age = gameState.age, form = gameState.form) {
  if (age <= 11) return { label: "INICIACIÓN", copy: "El crecimiento todavía es lento." };
  if (age <= 17) return { label: "FORMACIÓN", copy: "Las mejoras naturales empiezan a acelerarse." };
  if (age <= 24) return { label: "ASCENSO", copy: "Entrás en la etapa de mayor desarrollo." };
  if (age < careerDeclineAge(form)) return { label: "PLENITUD", copy: "Tu base se mantiene; la Forma define el rendimiento inmediato." };
  if (age >= ELITE_EXIT_AGE) return { label: "ÚLTIMA ETAPA", copy: "La carrera continúa fuera de los monoplazas de élite." };
  if (teams[gameState.selectedTeam]?.veteranOnly) return { label: "SEGUNDA CARRERA", copy: "Tu experiencia abre una nueva disciplina." };
  if (age >= 45) return { label: "TRAMO FINAL", copy: "Las ofertas principales son cada vez más escasas." };
  return { label: "DECLIVE", copy: "Resistencia, ritmo y agresividad empiezan a ceder." };
}

function buildAgeDevelopment(age, options = {}) {
  const form = options.form ?? gameState.form;
  const physioActive = options.physioActive ?? false;
  const changes = blankStatChanges();
  let points = 0;
  let direction = 1;
  let pool = ["speed", "pace", "fitness", "aggression", "consistency"];
  const declineAge = careerDeclineAge(form);

  if (age <= 11) points = 1;
  else if (age <= 15) points = 2;
  else if (age <= 20) points = 3;
  else if (age <= 24) points = 2;
  else if (age === 25) points = 1;
  else if (age >= declineAge) {
    direction = -1;
    const declineYears = age - declineAge;
    if (declineYears <= 1) {
      points = 1;
      pool = ["fitness", "fitness", "pace", "aggression"];
    } else if (declineYears <= 3) {
      points = 2;
      pool = ["fitness", "fitness", "pace", "pace", "aggression", "speed"];
    } else {
      points = 3;
      pool = ["fitness", "fitness", "fitness", "pace", "pace", "aggression", "speed"];
    }

    if (form <= -3) points += 1;
    if (form >= 3) points = Math.max(0, points - 1);
  }

  for (let point = 0; point < points; point += 1) {
    changes[randomItem(pool)] += direction;
  }

  if (direction < 0 && physioActive && changes.fitness < 0) {
    changes.fitness += 1;
  }

  if (direction > 0 && age >= 25 && age < declineAge && Math.random() < 0.35) {
    changes.consistency += 1;
  }

  return changes;
}

function applyNaturalDevelopment(age, options = {}) {
  const plannedChanges = buildAgeDevelopment(age, options);
  const actualChanges = blankStatChanges();

  Object.entries(plannedChanges).forEach(([stat, delta]) => {
    const previousValue = gameState.stats[stat];
    gameState.stats[stat] = clampValue(previousValue + delta, 1, 99);
    actualChanges[stat] = gameState.stats[stat] - previousValue;
  });

  gameState.lastNaturalDevelopment = actualChanges;
  return actualChanges;
}

function naturalDevelopmentCopy(changes) {
  const changedStats = Object.entries(changes)
    .filter(([, delta]) => delta !== 0)
    .map(([stat, delta]) => `${delta > 0 ? "+" : ""}${delta} ${statLabels[stat].toLowerCase()}`);
  return changedStats.length ? changedStats.join(" · ") : "sin cambios de media";
}

const worldSeriesOrder = ["player", "f1", "f2", "f3"];
const worldTeamColors = ["#e10600", "#00a19c", "#ff8700", "#3671c6", "#b6babd", "#2293d1", "#52e252", "#6692ff", "#c92d4b", "#f9e547", "#9b6cff"];

function slugify(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function initialTeamTrend(index) {
  if (index % 6 === 2 || index % 6 === 4) return { direction: 1, remaining: 3 + (index % 2) };
  if (index % 6 === 1 || index % 6 === 5) return { direction: -1, remaining: 3 + (index % 2) };
  return { direction: 0, remaining: 2 };
}

function initializeSeedSeries(seriesId, seed) {
  const teamsList = seed.teams.map(([id, name, strength], index) => ({
    id,
    name,
    strength,
    previousRank: index + 1,
    rank: index + 1,
    points: 0,
    color: worldTeamColors[index % worldTeamColors.length],
    trend: initialTeamTrend(index)
  }));
  const driversList = seed.drivers.map(([name, age, rating, teamId], index) => ({
    id: `${seriesId}-${slugify(name)}-${index}`,
    name,
    age,
    rating,
    teamId,
    points: 0,
    rank: index + 1,
    realSeed: true,
    generated: false,
    joinedYear: 2026,
    poorSeasons: 0,
    retirementAge: seriesId === "f1" ? Math.min(40, Math.max(age + 1, 37 + (index % 4))) : seed.maxDriverAge
  }));
  return {
    id: seriesId,
    name: seed.name,
    shortName: seed.shortName,
    seatsPerTeam: seed.seatsPerTeam,
    maxDriverAge: seed.maxDriverAge,
    teams: teamsList,
    drivers: driversList,
    season: 2026
  };
}

function existingWorldNames(world = gameState.motorsportWorld) {
  if (!world) return [];
  return Object.values(world).flatMap((series) => series.drivers.map((driver) => driver.name));
}

function createFutureDriver(series, team, world, source = "NUEVA GENERACIÓN") {
  const regions = Object.keys(regionalNamePools);
  const name = randomRegionalName(randomItem(regions), existingWorldNames(world));
  const ageBase = series.id === "f1" ? 21 : series.id === "f2" ? 19 : series.id === "f3" ? 17 : Math.max(8, gameState.age);
  const age = ageBase + Math.floor(Math.random() * (series.id === "f1" ? 4 : 2));
  return {
    id: `future-${series.id}-${slugify(name)}-${gameState.currentYear}-${Math.floor(Math.random() * 100000)}`,
    name,
    age,
    rating: clampValue(Math.round(team.strength - 8 + Math.random() * 8), 55, 94),
    teamId: team.id,
    points: 0,
    rank: 99,
    realSeed: false,
    generated: true,
    joinedYear: gameState.currentYear,
    source,
    poorSeasons: 0,
    retirementAge: series.id === "f1" ? 38 + Math.floor(Math.random() * 3) : series.maxDriverAge
  };
}

function createPlayerChampionship() {
  const selectedChampionship = teamChampionships[gameState.selectedTeam];
  const sameChampionship = Object.keys(teams).filter((teamId) => teamChampionships[teamId] === selectedChampionship);
  const currentCareerStage = teams[gameState.selectedTeam].veteranOnly ? "veteran" : "development";
  const regionalCandidates = Object.keys(teams).filter((teamId) => (
    teams[teamId].eligibleCountries.includes(countrySelect.value)
    && (teams[teamId].veteranOnly ? "veteran" : "development") === currentCareerStage
  ));
  const teamIds = [...new Set([gameState.selectedTeam, ...sameChampionship, ...regionalCandidates])]
    .slice(0, 8)
    .sort((first, second) => teams[second].pace - teams[first].pace);
  const existingNames = [nameInput.value.trim()];
  const seriesTeams = teamIds.map((teamId, index) => ({
    id: teamId,
    name: teams[teamId].name,
    strength: clampValue(teams[teamId].pace + 12, 55, 94),
    previousRank: index + 1,
    rank: index + 1,
    points: 0,
    color: worldTeamColors[index % worldTeamColors.length],
    trend: initialTeamTrend(index)
  }));
  const drivers = [];
  seriesTeams.forEach((team, teamIndex) => {
    if (team.id === gameState.selectedTeam) {
      drivers.push({
        id: "player-driver",
        name: nameInput.value.trim(),
        age: gameState.age,
        rating: careerAverage(),
        teamId: team.id,
        points: 0,
        rank: 99,
        isPlayer: true,
        generated: false,
        joinedYear: gameState.currentYear,
        poorSeasons: 0,
        retirementAge: MOTORSPORT_RETIREMENT_AGE
      });
      const teammate = gameState.teammateName || randomRegionalName(teamNameRegions[team.id], existingNames);
      existingNames.push(teammate);
      drivers.push({ id: `local-${slugify(teammate)}`, name: teammate, age: gameState.age, rating: clampValue(team.strength - 10 + Math.round(Math.random() * 8), 45, 88), teamId: team.id, points: 0, rank: 99, generated: true, joinedYear: gameState.currentYear, poorSeasons: 0, retirementAge: 22 });
      return;
    }
    for (let seat = 0; seat < 2; seat += 1) {
      const name = randomRegionalName(teamNameRegions[team.id] ?? countryNameRegions[countrySelect.value], existingNames);
      existingNames.push(name);
      drivers.push({ id: `local-${team.id}-${seat}-${slugify(name)}`, name, age: gameState.age + Math.floor(Math.random() * 3), rating: clampValue(team.strength - 12 + Math.round(Math.random() * 9), 44, 88), teamId: team.id, points: 0, rank: 99, generated: true, joinedYear: gameState.currentYear, poorSeasons: 0, retirementAge: 22 });
    }
  });
  return {
    id: "player",
    name: selectedChampionship,
    shortName: "MI CAMPEONATO",
    seatsPerTeam: 2,
    maxDriverAge: teams[gameState.selectedTeam].veteranOnly ? MOTORSPORT_RETIREMENT_AGE : 22,
    playerTeamId: gameState.selectedTeam,
    teams: seriesTeams,
    drivers,
    season: gameState.currentYear
  };
}

function startNewTeamCycle(team) {
  const roll = Math.random();
  team.trend = {
    direction: roll < 0.34 ? 1 : roll < 0.68 ? -1 : 0,
    remaining: roll < 0.68 ? 3 + Math.floor(Math.random() * 2) : 2
  };
}

function evolveTeamStrength(team) {
  if (team.trend.remaining <= 0) startNewTeamCycle(team);
  const cycleChange = team.trend.direction * (0.8 + Math.random() * 1.1);
  const seasonalNoise = (Math.random() - 0.5) * 0.7;
  team.strength = clampValue(team.strength + cycleChange + seasonalNoise, 52, 98);
  team.trend.remaining -= 1;
}

function constrainedTeamOrder(series) {
  const ordered = [...series.teams].sort((first, second) => first.previousRank - second.previousRank);
  const scores = new Map(ordered.map((team) => [team.id, team.strength + (Math.random() - 0.5) * 4]));
  let changed = true;
  let passes = 0;
  while (changed && passes < ordered.length * ordered.length) {
    changed = false;
    passes += 1;
    for (let index = 0; index < ordered.length - 1; index += 1) {
      const first = ordered[index];
      const second = ordered[index + 1];
      const firstNewRank = index + 2;
      const secondNewRank = index + 1;
      const canSwap = Math.abs(firstNewRank - first.previousRank) <= 2 && Math.abs(secondNewRank - second.previousRank) <= 2;
      if (canSwap && scores.get(second.id) > scores.get(first.id) + 0.25) {
        ordered[index] = second;
        ordered[index + 1] = first;
        changed = true;
      }
    }
  }
  ordered.forEach((team, index) => { team.rank = index + 1; });
  return ordered;
}

function simulateSeriesStandings(series, evolveTeams = false) {
  if (evolveTeams) series.teams.forEach(evolveTeamStrength);
  const orderedTeams = constrainedTeamOrder(series);
  const totalTeams = orderedTeams.length;
  orderedTeams.forEach((team) => {
    team.points = Math.max(0, Math.round((totalTeams - team.rank + 1) * 58 + team.strength * 1.45 + Math.random() * 18));
    team.previousRank = team.rank;
    const teamDrivers = series.drivers.filter((driver) => driver.teamId === team.id).sort((first, second) => second.rating - first.rating);
    const ratingTotal = teamDrivers.reduce((total, driver) => total + Math.max(1, driver.rating - 45), 0) || 1;
    teamDrivers.forEach((driver) => {
      const share = Math.max(1, driver.rating - 45) / ratingTotal;
      driver.points = Math.max(0, Math.round(team.points * share + (Math.random() - 0.5) * 10));
    });
  });
  const orderedDrivers = [...series.drivers].sort((first, second) => second.points - first.points || second.rating - first.rating);
  orderedDrivers.forEach((driver, index) => {
    driver.rank = index + 1;
    const bottomQuarter = index >= Math.floor(orderedDrivers.length * 0.75);
    driver.poorSeasons = bottomQuarter ? (driver.poorSeasons ?? 0) + 1 : Math.max(0, (driver.poorSeasons ?? 0) - 1);
  });
}

function ageAndDevelopWorldDrivers(series) {
  series.drivers.forEach((driver) => {
    driver.age += 1;
    if (driver.age <= 25 && Math.random() < 0.65) driver.rating = clampValue(driver.rating + 1, 40, 96);
    if (driver.age >= 33 && Math.random() < 0.7) driver.rating = clampValue(driver.rating - 1, 40, 96);
    if (driver.age >= 37) driver.rating = clampValue(driver.rating - 1, 40, 96);
  });
}

function driverMustLeave(series, driver) {
  if (driver.isPlayer) return false;
  if (series.id === "f1") {
    return driver.age >= driver.retirementAge || driver.age > 40 || (driver.poorSeasons >= 2 && driver.age >= 28);
  }
  return driver.age > series.maxDriverAge;
}

function removeDepartingDrivers(world, series, initial = false) {
  const departing = series.drivers.filter((driver) => driverMustLeave(series, driver));
  if (!departing.length) return;
  series.drivers = series.drivers.filter((driver) => !departing.includes(driver));
  departing.forEach((driver) => {
    gameState.worldNews.push({
      year: gameState.currentYear,
      seriesId: series.id,
      copy: series.id === "f1"
        ? `${driver.name} dejó la Fórmula 1 a los ${driver.age} años.`
        : `${driver.name} cerró su etapa en ${series.shortName}.`
    });
  });
  if (initial) gameState.worldNews = gameState.worldNews.slice(-8);
}

function takePromotionCandidate(sourceSeries) {
  const candidates = [...sourceSeries.drivers].sort((first, second) => first.rank - second.rank || second.rating - first.rating);
  const candidate = candidates[0];
  if (!candidate) return null;
  sourceSeries.drivers = sourceSeries.drivers.filter((driver) => driver !== candidate);
  return candidate;
}

function fillSeriesSeats(world, seriesId) {
  const series = world[seriesId];
  const sourceSeries = seriesId === "f1" ? world.f2 : seriesId === "f2" ? world.f3 : null;
  series.teams.forEach((team) => {
    while (series.drivers.filter((driver) => driver.teamId === team.id).length < series.seatsPerTeam) {
      let recruit = sourceSeries ? takePromotionCandidate(sourceSeries) : null;
      if (recruit) {
        const previousSeries = sourceSeries.shortName;
        recruit.teamId = team.id;
        recruit.rating = clampValue(recruit.rating + 2, 50, 95);
        recruit.points = 0;
        recruit.rank = 99;
        recruit.joinedYear = gameState.currentYear;
        recruit.generated = recruit.generated ?? false;
        recruit.source = previousSeries;
        recruit.retirementAge = seriesId === "f1" ? Math.min(40, Math.max(recruit.age + 5, 37 + Math.floor(Math.random() * 4))) : series.maxDriverAge;
        recruit.poorSeasons = 0;
        gameState.worldNews.push({ year: gameState.currentYear, seriesId, copy: `${recruit.name} ascendió desde ${previousSeries} y firmó con ${team.name}.` });
      } else {
        recruit = createFutureDriver(series, team, world);
        gameState.worldNews.push({ year: gameState.currentYear, seriesId, copy: `${recruit.name} apareció como nuevo talento y se sumó a ${team.name}.` });
      }
      series.drivers.push(recruit);
    }
  });
}

function rebalanceWorldDrivers(world, initial = false) {
  ["f1", "f2", "f3"].forEach((seriesId) => removeDepartingDrivers(world, world[seriesId], initial));
  fillSeriesSeats(world, "f1");
  fillSeriesSeats(world, "f2");
  fillSeriesSeats(world, "f3");
}

function initializeMotorsportWorld() {
  if (gameState.motorsportWorld) return;
  const world = {
    player: createPlayerChampionship(),
    f1: initializeSeedSeries("f1", MOTORSPORT_SERIES_SEEDS.f1),
    f2: initializeSeedSeries("f2", MOTORSPORT_SERIES_SEEDS.f2),
    f3: initializeSeedSeries("f3", MOTORSPORT_SERIES_SEEDS.f3)
  };
  gameState.motorsportWorld = world;
  rebalanceWorldDrivers(world, true);
  Object.values(world).forEach((series) => simulateSeriesStandings(series, false));
  gameState.worldSimulatedSeason = gameState.currentYear;
}

function syncPlayerChampionship() {
  initializeMotorsportWorld();
  let series = gameState.motorsportWorld.player;
  if (series.playerTeamId !== gameState.selectedTeam || series.name !== teamChampionships[gameState.selectedTeam]) {
    series = createPlayerChampionship();
    gameState.motorsportWorld.player = series;
    simulateSeriesStandings(series, false);
  }
  const player = series.drivers.find((driver) => driver.isPlayer);
  if (!player) return;
  player.name = nameInput.value.trim();
  player.age = gameState.age;
  player.rating = careerAverage();
  player.teamId = gameState.selectedTeam;
  if (gameState.seasonPerformance) {
    player.points = gameState.seasonPerformance.points;
    const playerTeam = series.teams.find((team) => team.id === player.teamId);
    if (playerTeam) {
      const teammatePoints = series.drivers.filter((driver) => driver.teamId === player.teamId && !driver.isPlayer).reduce((total, driver) => total + driver.points, 0);
      playerTeam.points = player.points + teammatePoints;
    }
  }
  [...series.drivers].sort((first, second) => second.points - first.points).forEach((driver, index) => { driver.rank = index + 1; });
  [...series.teams].sort((first, second) => second.points - first.points).forEach((team, index) => { team.rank = index + 1; });
}

function advanceMotorsportWorld() {
  initializeMotorsportWorld();
  if (gameState.worldSimulatedSeason === gameState.currentYear) return;
  const world = gameState.motorsportWorld;
  ["f1", "f2", "f3"].forEach((seriesId) => ageAndDevelopWorldDrivers(world[seriesId]));
  rebalanceWorldDrivers(world);
  ["f1", "f2", "f3"].forEach((seriesId) => {
    world[seriesId].season = gameState.currentYear;
    simulateSeriesStandings(world[seriesId], true);
  });
  world.player.season = gameState.currentYear;
  world.player.drivers.filter((driver) => !driver.isPlayer).forEach((driver) => {
    driver.age = Math.min(driver.age + 1, world.player.maxDriverAge);
    if (Math.random() < 0.55) driver.rating = clampValue(driver.rating + 1, 40, 90);
  });
  simulateSeriesStandings(world.player, true);
  syncPlayerChampionship();
  gameState.worldSimulatedSeason = gameState.currentYear;
  gameState.worldNews = gameState.worldNews.slice(-12);
}

function teamTrendMarkup(team) {
  const remaining = Math.max(1, team.trend.remaining);
  if (team.trend.direction > 0) return `<span class="team-trend team-trend--up">▲ ASCENSO · ${remaining} AÑOS</span>`;
  if (team.trend.direction < 0) return `<span class="team-trend team-trend--down">▼ DESCENSO · ${remaining} AÑOS</span>`;
  return `<span class="team-trend team-trend--stable">— ESTABLE</span>`;
}

function renderChampionshipWorld() {
  syncPlayerChampionship();
  const world = gameState.motorsportWorld;
  if (!world[gameState.selectedChampionshipId]) gameState.selectedChampionshipId = "player";
  const series = world[gameState.selectedChampionshipId];
  worldSeasonLabel.textContent = gameState.currentYear;
  championshipSelect.innerHTML = worldSeriesOrder.map((seriesId) => (
    `<option value="${seriesId}"${seriesId === gameState.selectedChampionshipId ? " selected" : ""}>${seriesId === "player" ? `TU CATEGORÍA · ${world[seriesId].shortName}` : world[seriesId].name}</option>`
  )).join("");
  standingsCategoryLabel.textContent = series.id === "player" ? "TU CAMPEONATO ACTUAL" : "PANORAMA INTERNACIONAL";
  standingsChampionshipName.textContent = series.name.toUpperCase();
  const latestNews = [...gameState.worldNews].reverse().find((item) => item.seriesId === series.id);
  standingsWorldNote.textContent = latestNews?.copy ?? "Los equipos sólo pueden moverse dos posiciones por temporada y sus ciclos de rendimiento duran entre tres y cuatro años.";
  driverGridCount.textContent = `${series.drivers.length} COMPETIDORES`;
  teamStandingsTitle.textContent = series.id === "f1" ? "CONSTRUCTORES" : "EQUIPOS";
  teamGridCount.textContent = `${series.teams.length} ${series.id === "f1" ? "CONSTRUCTORES" : "EQUIPOS"}`;
  const teamMap = new Map(series.teams.map((team) => [team.id, team]));
  driverStandingsBody.innerHTML = [...series.drivers].sort((first, second) => first.rank - second.rank).map((driver) => {
    const team = teamMap.get(driver.teamId);
    const newcomer = driver.joinedYear === gameState.currentYear && !driver.isPlayer ? `<small>${driver.source ? "ASCENSO" : "NUEVO"}</small>` : "";
    return `<tr${driver.isPlayer ? ' class="is-player"' : ""}><td>${driver.rank}</td><td><span class="standings-driver"><strong>${driver.name.toUpperCase()}</strong>${newcomer}</span></td><td><span class="standings-team-name" style="--team-color:${team?.color ?? "#aaa"}"><i></i><strong>${team?.name.toUpperCase() ?? "SIN EQUIPO"}</strong></span></td><td>${driver.points}</td></tr>`;
  }).join("");
  teamStandingsBody.innerHTML = [...series.teams].sort((first, second) => first.rank - second.rank).map((team) => (
    `<tr${team.id === gameState.selectedTeam && series.id === "player" ? ' class="is-player"' : ""}><td>${team.rank}</td><td><span class="standings-team-name" style="--team-color:${team.color}"><i></i><strong>${team.name.toUpperCase()}</strong></span></td><td>${teamTrendMarkup(team)}</td><td>${team.points}</td></tr>`
  )).join("");
}

function updateSeasonEventCopy() {
  cardEventKicker.textContent = `${gameState.currentYear} · PRETEMPORADA · SEMANA 1 DE 4`;
  careerEventTitle.textContent = gameState.season === 1
    ? "Tu primera jornada de pruebas"
    : `Pretemporada ${gameState.currentYear}`;
  cardEventDescription.textContent = gameState.season === 1
    ? "El equipo te entrega el kart por primera vez. Elegí una preparación para orientar tu desarrollo."
    : `Cumpliste ${gameState.age} años. Tu evolución natural fue ${naturalDevelopmentCopy(gameState.lastNaturalDevelopment)}. Ahora elegí una mejora para el nuevo año.`;
}

function careerAverage() {
  if (!gameState.stats) return 50;
  const values = Object.values(gameState.stats);
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

function buildProgramObjectives(programId, startYear = gameState.currentYear) {
  if (!programId) return null;
  const program = developmentPrograms[programId];
  return {
    annual: [
      { metric: "wins", label: "Victorias", target: program.annualTargets.wins, copy: program.annualTargets.wins ? `Ganar ${program.annualTargets.wins} carreras.` : "No es obligatorio ganar todavía." },
      { metric: "podiums", label: "Podios", target: program.annualTargets.podiums, copy: `Conseguir ${program.annualTargets.podiums} podios.` },
      { metric: "rating", label: "Media", target: program.annualTargets.rating, copy: `Cerrar el año con ${program.annualTargets.rating} de media.` }
    ],
    career: [
      { metric: "rating", label: "Nivel de élite", target: program.careerRating, copy: `Alcanzar ${program.careerRating} de media.` },
      { metric: "fame", label: "Perfil internacional", target: 70, copy: "Llegar a 70 de fama." },
      { metric: "year", label: "Ruta prometida", target: startYear + program.f1Years, copy: `Objetivo condicionado: llegar a Fórmula 1 antes de ${startYear + program.f1Years}.` }
    ]
  };
}

function currentObjectiveValue(metric) {
  const provisional = gameState.seasonPerformance ?? {
    wins: gameState.eventSummary?.victory ? 1 : 0,
    podiums: gameState.eventSummary?.finishPosition <= 3 ? 1 : 0,
    points: 0
  };
  if (metric === "rating") return careerAverage();
  if (metric === "fame") return gameState.fame;
  if (metric === "year") return gameState.currentYear;
  return provisional[metric] ?? 0;
}

function objectiveMarkup(objective, careerObjective = false) {
  const value = currentObjectiveValue(objective.metric);
  const complete = objective.metric === "year" ? false : value >= objective.target;
  const valueCopy = objective.metric === "year"
    ? `${objective.target}`
    : `${value}/${objective.target}`;
  return `
    <article class="objective-item${complete ? " is-complete" : ""}">
      <i aria-hidden="true"></i>
      <div><strong>${objective.label.toUpperCase()}</strong><small>${objective.copy}</small></div>
      <b>${careerObjective && objective.metric === "year" ? "META " : ""}${valueCopy}</b>
    </article>
  `;
}

function renderProgramDialog() {
  if (!gameState.programId) {
    programOverview.innerHTML = `
      <div class="program-overview__top">
        <div><span>PILOTO INDEPENDIENTE</span><h3>VOS DECIDÍS CADA PASO</h3><p>No tenés financiación ni una ruta prometida, pero conservás libertad total para negociar equipos y categorías cuando termina cada contrato.</p></div>
        <div class="program-overview__support"><span>APOYO ANUAL</span><strong>${formatMoney(0)}</strong><small>CONTROL DE CARRERA: NINGUNO</small></div>
      </div>`;
    programSeasonStatus.textContent = "SIN PROGRAMA";
    programSeasonObjectives.innerHTML = `<article class="objective-item"><i></i><div><strong>SIN OBJETIVOS EXTERNOS</strong><small>Tu único límite es conservar capital y conseguir un nuevo contrato.</small></div><b>LIBRE</b></article>`;
    programCareerStatus.textContent = "SIN COMPROMISO";
    programCareerObjectives.innerHTML = `<article class="objective-item"><i></i><div><strong>CONSTRUÍ TU PROPIA RUTA</strong><small>Las ofertas llegarán en función de tu media, fama y resultados.</small></div><b>ABIERTA</b></article>`;
    return;
  }

  const program = developmentPrograms[gameState.programId];
  const objectives = gameState.programObjectives ?? buildProgramObjectives(gameState.programId, gameState.programJoinedYear);
  gameState.programObjectives = objectives;
  const annualComplete = objectives.annual.filter((objective) => currentObjectiveValue(objective.metric) >= objective.target).length;
  programOverview.innerHTML = `
    <div class="program-overview__top">
      <div><span>${program.type} · DESDE ${gameState.programJoinedYear}</span><h3>${program.name.toUpperCase()}</h3><p>${program.description}</p></div>
      <div class="program-overview__support"><span>APOYO ANUAL</span><strong>${Math.round(program.fundingRate * 100)}% + ${formatMoney(program.seasonGrant)}</strong><small>RUTA F1 CONDICIONADA: ${program.f1Years} AÑOS</small></div>
    </div>`;
  programSeasonStatus.textContent = `${annualComplete}/${objectives.annual.length} CUMPLIDOS`;
  programSeasonObjectives.innerHTML = objectives.annual.map((objective) => objectiveMarkup(objective)).join("");
  programCareerStatus.textContent = `${program.type} · ${gameState.programFailedYears}/2 AVISOS`;
  programCareerObjectives.innerHTML = objectives.career.map((objective) => objectiveMarkup(objective, true)).join("");
}

function simulateSeasonPerformance(summary) {
  if (gameState.seasonPerformance) return gameState.seasonPerformance;
  const races = { karting: 8, formula: 10, touring: 12, rally: 9, endurance: 7, rallyraid: 8 }[teamDiscipline(gameState.selectedTeam)] ?? 8;
  const scoreStrength = Math.max(0, summary.score - 5);
  const wins = summary.victory ? Math.max(1, Math.min(3, Math.round(scoreStrength / 1.5))) : summary.score >= 8.2 ? 1 : 0;
  const podiums = Math.max(wins, Math.min(6, Math.round(scoreStrength + (summary.finishPosition <= 3 ? 1 : 0))));
  const points = Math.max(0, Math.round((13 - summary.finishPosition) * 3 + summary.score * 2 - (summary.incident ? 7 : 0)));
  const titles = wins >= 3 && podiums >= 5 && summary.score >= 8.5 ? 1 : 0;
  const averageFinish = clampValue(Number((summary.finishPosition * 0.4 + (12 - summary.score) * 0.6 + (summary.incident ? 1.2 : 0)).toFixed(1)), 1, 20);
  const championshipPosition = titles
    ? 1
    : clampValue(Math.max(2, Math.round(averageFinish - wins * 0.25 + (races - podiums) * 0.08)), 2, 20);
  gameState.seasonPerformance = { races, wins, podiums, points, titles, score: summary.score, averageFinish, championshipPosition };
  return gameState.seasonPerformance;
}

function settleSeasonContract(performance) {
  if (gameState.contractSettledSeason === gameState.season) return 0;
  const contract = gameState.contract;
  const payout = contract.salary
    + performance.wins * contract.winBonus
    + performance.podiums * contract.podiumBonus
    + performance.points * contract.pointBonus;
  gameState.budget += payout;
  gameState.earned += payout;
  gameState.careerResults.wins += performance.wins;
  gameState.careerResults.races += performance.races;
  gameState.careerResults.podiums += performance.podiums;
  gameState.careerResults.points += performance.points;
  gameState.careerResults.titles += performance.titles;
  gameState.contractSettledSeason = gameState.season;
  gameState.lastContractPayout = payout;
  return payout;
}

function recordCompletedSeason(performance) {
  if (gameState.careerHistory.some((entry) => entry.season === gameState.season)) return;
  const team = teams[gameState.selectedTeam];
  gameState.careerHistory.push({
    season: gameState.season,
    year: gameState.currentYear,
    age: gameState.age,
    teamId: gameState.selectedTeam,
    teamName: team.name,
    championship: teamChampionships[gameState.selectedTeam],
    position: performance.championshipPosition,
    averageFinish: performance.averageFinish,
    races: performance.races,
    wins: performance.wins,
    podiums: performance.podiums,
    points: performance.points,
    titles: performance.titles,
    rating: careerAverage(),
    earned: gameState.lastContractPayout,
    prestige: gameState.seasonPrestigeResult ? { ...gameState.seasonPrestigeResult } : null,
    crownMilestones: gameState.lastCrownMilestones.map((milestone) => ({ ...milestone })),
    superLicencePoints: gameState.lastSuperLicenceAward?.points ?? 0
  });
}

function reviewDevelopmentProgram(performance) {
  if (!gameState.programId || !gameState.programObjectives) return;
  const passed = gameState.programObjectives.annual.filter((objective) => {
    const value = objective.metric === "rating" ? careerAverage() : performance[objective.metric] ?? 0;
    return value >= objective.target;
  }).length;
  const total = gameState.programObjectives.annual.length;
  const successful = passed >= Math.ceil(total * 0.67);
  gameState.programFailedYears = successful ? Math.max(0, gameState.programFailedYears - 1) : gameState.programFailedYears + 1;
  gameState.lastProgramReview = { programId: gameState.programId, passed, total, successful };
  if (gameState.programFailedYears >= 2) {
    gameState.programId = null;
    gameState.programJoinedYear = null;
    gameState.programObjectives = null;
    gameState.programFailedYears = 0;
  }
}

function buildMarketContractOffer(teamId, index) {
  const team = teams[teamId];
  const average = careerAverage();
  const marketAge = gameState.age + 1;
  const professional = marketAge >= 15 || average >= 68;
  const profiles = ["FIJO", "PRIMAS ALTAS", "EQUILIBRADO"];
  const profile = profiles[index % profiles.length];
  const baseYears = profile === "FIJO" ? 3 : profile === "PRIMAS ALTAS" ? 1 : 2;
  const years = marketAge >= 45 ? 1 : marketAge >= SECOND_CAREER_AGE ? Math.min(2, baseYears) : baseYears;
  const agePenalty = marketAge < VETERAN_MARKET_AGE
    ? 0
    : Math.min(0.65, (marketAge - (VETERAN_MARKET_AGE - 1)) * 0.055);
  const veteranValueFactor = 1 - agePenalty;
  const baseBonus = Math.max(6000, Math.round((team.pace * 130 + average * 90) / 1000) * 1000);
  let salary = 0;
  let annualCost = Math.max(25000, Math.round(team.cost * clampValue(1.06 - average / 190 - gameState.fame / 260, 0.48, 0.92) / 1000) * 1000);
  if (professional) {
    annualCost = 0;
    const baseSalary = Math.max(35000, Math.round(((average - 55) * 6500 + team.pace * 900) / 5000) * 5000);
    salary = Math.max(15000, Math.round(baseSalary * (profile === "FIJO" ? 1.25 : profile === "PRIMAS ALTAS" ? 0.62 : 0.92) * veteranValueFactor / 1000) * 1000);
  }
  return {
    id: `${teamId}-${gameState.currentYear + 1}-${index}`,
    teamId,
    years,
    remaining: years,
    startYear: gameState.currentYear + 1,
    annualCost,
    salary,
    winBonus: Math.round(baseBonus * (profile === "PRIMAS ALTAS" ? 2 : profile === "FIJO" ? 0.65 : 1.2) * veteranValueFactor / 1000) * 1000,
    podiumBonus: Math.round(baseBonus * (profile === "PRIMAS ALTAS" ? 0.75 : 0.45) * veteranValueFactor / 1000) * 1000,
    pointBonus: Math.max(40, Math.round((profile === "PRIMAS ALTAS" ? 350 : profile === "FIJO" ? 100 : 220) * veteranValueFactor / 10) * 10),
    agePenalty,
    route: team.route ?? null,
    profile: team.veteranOnly
      ? `SEGUNDA CARRERA · ${team.route}`
      : team.discipline
        ? `RUTA ${disciplineLabels[team.discipline]} · ${team.route}`
      : professional
        ? `${marketAge >= VETERAN_MARKET_AGE ? "MERCADO VETERANO · " : ""}${profile} · CONTRATO PROFESIONAL`
        : `${profile} · CONTRATO DE KARTING`
  };
}

const disciplineLabels = {
  karting: "KARTING",
  formula: "MONOPLAZAS",
  touring: "TURISMOS",
  rally: "RALLY",
  endurance: "RESISTENCIA",
  rallyraid: "RALLY-RAID"
};

const SUPER_LICENCE_TARGET = 40;
const superLicencePointsTables = {
  f2: [40, 40, 40, 30, 20, 10, 8, 6, 4, 3],
  f3: [30, 25, 20, 15, 12, 9, 7, 5, 3, 2],
  freca: [25, 20, 15, 10, 7, 5, 3, 2, 1, 0],
  f4: [12, 10, 7, 5, 3, 2, 1, 0, 0, 0],
  wecLmgt3: [12, 10, 7, 5, 3, 2, 1, 0, 0, 0]
};

const superLicenceSeriesByTeam = {
  auroraFormula: "f4",
  pampaFormula: "f4",
  novaRegional: "freca",
  apexF3: "f3",
  grandPrixF2: "f2",
  endurancePro: "wecLmgt3",
  vectorEndurance: "wecLmgt3"
};

const eligibleSingleSeaterSeries = new Set(["f4", "freca", "f3", "f2"]);

function superLicenceAwardFor(teamId, position) {
  const seriesId = superLicenceSeriesByTeam[teamId];
  const table = superLicencePointsTables[seriesId];
  return table?.[position - 1] ?? 0;
}

function validSuperLicenceHistory(referenceYear = gameState.currentYear) {
  return gameState.superLicenceHistory.filter((entry) => entry.year >= referenceYear - 2 && entry.year <= referenceYear);
}

function currentSuperLicencePoints(referenceYear = gameState.currentYear) {
  return validSuperLicenceHistory(referenceYear).reduce((total, entry) => total + entry.points, 0);
}

function completedEligibleSingleSeaterSeasons() {
  return gameState.superLicenceHistory.filter((entry) => entry.singleSeaterEligible).length;
}

function formulaOneEligibility(age = gameState.age + 1) {
  const points = currentSuperLicencePoints(gameState.currentYear);
  const singleSeaterSeasons = completedEligibleSingleSeaterSeasons();
  return {
    points,
    singleSeaterSeasons,
    age,
    pointsReady: points >= SUPER_LICENCE_TARGET,
    experienceReady: singleSeaterSeasons >= 2,
    ageReady: age >= 18,
    eligible: points >= SUPER_LICENCE_TARGET && singleSeaterSeasons >= 2 && age >= 18
  };
}

function recordSuperLicenceSeason(performance) {
  if (gameState.superLicenceHistory.some((entry) => entry.season === gameState.season)) {
    gameState.lastSuperLicenceAward = gameState.superLicenceHistory.find((entry) => entry.season === gameState.season) ?? null;
    return gameState.lastSuperLicenceAward;
  }
  const seriesId = superLicenceSeriesByTeam[gameState.selectedTeam] ?? null;
  const entry = {
    season: gameState.season,
    year: gameState.currentYear,
    teamId: gameState.selectedTeam,
    seriesId,
    position: performance.championshipPosition,
    points: superLicenceAwardFor(gameState.selectedTeam, performance.championshipPosition),
    singleSeaterEligible: eligibleSingleSeaterSeries.has(seriesId)
  };
  gameState.superLicenceHistory.push(entry);
  gameState.lastSuperLicenceAward = entry;
  return entry;
}

function teamDiscipline(teamOrId) {
  const team = typeof teamOrId === "string" ? teams[teamOrId] : teamOrId;
  return team?.discipline ?? "karting";
}

function teamAvailableAtAge(team, age) {
  const f1Eligible = team.route !== "FÓRMULA 1" || formulaOneEligibility(age).eligible;
  return f1Eligible
    && age >= (team.minAge ?? 8)
    && age <= (team.maxAge ?? MOTORSPORT_RETIREMENT_AGE)
    && careerAverage() >= (team.minRating ?? 0)
    && gameState.fame >= (team.minFame ?? 0);
}

function buildMarketTeamIds() {
  const country = countrySelect.value;
  const marketAge = gameState.age + 1;
  let standardCandidates = Object.entries(teams).filter(([teamId, team]) => team.eligibleCountries.includes(country) && !team.veteranOnly && teamAvailableAtAge(team, marketAge) && teamId !== gameState.selectedTeam);
  const veteranCandidates = Object.entries(teams).filter(([teamId, team]) => team.eligibleCountries.includes(country) && team.veteranOnly && teamId !== gameState.selectedTeam);
  if (gameState.programId && developmentPrograms[gameState.programId].type === "CONTROL ALTO") {
    const directed = standardCandidates.filter(([, team]) => team.offerTier !== "budget");
    if (directed.length >= 2) standardCandidates = directed;
  }
  if (marketAge >= VETERAN_MARKET_AGE) {
    const paceCeiling = 84 - Math.min(20, (marketAge - VETERAN_MARKET_AGE) * 2);
    const ageLimited = standardCandidates.filter(([, team]) => team.pace <= paceCeiling);
    if (ageLimited.length >= 2) standardCandidates = ageLimited;
  }
  const standardIds = shuffled(standardCandidates).map(([teamId]) => teamId);
  const currentIsVeteran = teams[gameState.selectedTeam].veteranOnly;
  const disciplines = ["touring", "endurance", "rallyraid"];
  const disciplineOrder = currentIsVeteran
    ? [...shuffled(disciplines.filter((discipline) => discipline !== teams[gameState.selectedTeam].discipline)), teams[gameState.selectedTeam].discipline]
    : shuffled(disciplines);
  const veteranIds = disciplineOrder.flatMap((discipline) => {
    const disciplineCandidates = veteranCandidates.filter(([, team]) => team.discipline === discipline);
    return shuffled(disciplineCandidates).slice(0, 1).map(([teamId]) => teamId);
  });
  if (marketAge >= ELITE_EXIT_AGE) {
    return [...new Set([...(currentIsVeteran ? [gameState.selectedTeam] : []), ...veteranIds])].slice(0, 3);
  }
  if (marketAge >= 45) {
    return [...new Set([gameState.selectedTeam, ...veteranIds])].slice(0, 3);
  }
  if (marketAge >= SECOND_CAREER_AGE) {
    return [...new Set([gameState.selectedTeam, ...standardIds.slice(0, 1), ...veteranIds.slice(0, 1)])].slice(0, 3);
  }
  if (marketAge >= 12) {
    const currentDiscipline = teamDiscipline(gameState.selectedTeam);
    const formulaIds = standardIds.filter((teamId) => teamDiscipline(teamId) === "formula");
    const alternativeIds = standardIds.filter((teamId) => !["karting", "formula", currentDiscipline].includes(teamDiscipline(teamId)));
    const samePathIds = standardIds.filter((teamId) => teamDiscipline(teamId) === currentDiscipline);
    const feederUnderperformance = ["novaRegional", "apexF3", "grandPrixF2"].includes(gameState.selectedTeam)
      && (gameState.seasonPerformance?.championshipPosition >= 8 || gameState.seasonPerformance?.score < 6.3);
    if (feederUnderperformance && alternativeIds.length >= 2) {
      const variedAlternatives = alternativeIds.filter((teamId, index, list) => list.findIndex((otherId) => teamDiscipline(otherId) === teamDiscipline(teamId)) === index);
      return [...new Set([gameState.selectedTeam, ...variedAlternatives, ...alternativeIds])].slice(0, 3);
    }
    const mixed = [
      gameState.selectedTeam,
      ...(currentDiscipline === "formula" ? samePathIds : formulaIds).slice(0, 1),
      ...alternativeIds.slice(0, 1),
      ...standardIds
    ];
    return [...new Set(mixed)].slice(0, 3);
  }
  return [gameState.selectedTeam, ...standardIds.filter((teamId) => teamDiscipline(teamId) === "karting").slice(0, 2)];
}

function buildMarketProgramIds() {
  if (gameState.age + 1 >= VETERAN_MARKET_AGE) return ["independent"];
  const eligible = Object.keys(developmentPrograms).filter((programId) => (
    programId !== gameState.programId
    && !(gameState.lastProgramReview?.programId === programId && gameState.lastProgramReview?.successful === false)
    && developmentPrograms[programId].minFame <= gameState.fame
    && programCountryFit[programId].includes(countrySelect.value)
  ));
  const result = ["independent"];
  if (gameState.programId) result.push(gameState.programId);
  result.push(...shuffled(eligible).slice(0, Math.max(0, 3 - result.length)));
  return result;
}

function contractPrimaryAmount(contract) {
  return contract.salary > 0 ? contract.salary : contract.annualCost;
}

function renderMarketOffers() {
  marketOffersGrid.innerHTML = gameState.marketOffers.map((offer) => {
    const team = teams[offer.teamId];
    const primaryIsCost = offer.salary === 0;
    const agePenaltyCopy = offer.agePenalty > 0 ? `<span class="market-offer__age is-declining">VALOR CONTRACTUAL −${Math.round(offer.agePenalty * 100)}% POR EDAD</span>` : "";
    return `
      <label class="market-offer">
        <input type="radio" name="marketContract" value="${offer.id}" />
        <span class="market-offer__card${team.veteranOnly ? " market-offer__card--late" : ""}">
          <span class="market-offer__topline"><span>${team.route ?? team.tier}</span><b>${offer.years} ${offer.years === 1 ? "AÑO" : "AÑOS"}</b></span>
          <h4>${team.name.toUpperCase()}</h4>
          <p>${offer.profile}. ${team.summary}</p>
          <span class="contract-primary${primaryIsCost ? " is-cost" : ""}"><span>${primaryIsCost ? "COSTO DEL ASIENTO" : "SUELDO GARANTIZADO"}</span><strong>${formatMoney(contractPrimaryAmount(offer))}</strong></span>
          <span class="contract-bonuses">
            <span><small>VICTORIA</small><b>${formatMoney(offer.winBonus)}</b></span>
            <span><small>PODIO</small><b>${formatMoney(offer.podiumBonus)}</b></span>
            <span><small>PUNTO</small><b>${formatMoney(offer.pointBonus)}</b></span>
          </span>
          ${agePenaltyCopy}
          <span class="market-offer__footer"><span>RITMO ${team.pace} · APOYO ${team.support}</span><b>${offer.teamId === gameState.selectedTeam ? "RENOVACIÓN" : team.veteranOnly || teamDiscipline(team) !== teamDiscipline(gameState.selectedTeam) ? "CAMBIO DE DISCIPLINA" : "NUEVO EQUIPO"}</b></span>
        </span>
      </label>`;
  }).join("");

  programOffersGrid.innerHTML = gameState.marketProgramOffers.map((programId) => {
    if (programId === "independent") {
      return `<label class="program-offer"><input type="radio" name="marketProgram" value="independent"${gameState.programId ? "" : " checked"} /><span class="program-offer__card"><span>RUTA PROPIA</span><h4>SEGUIR INDEPENDIENTE</h4><p>Sin objetivos impuestos ni control externo. Todo el asiento sale de tu capital.</p><span class="program-offer__terms"><span><small>FINANCIACIÓN</small><b>0%</b></span><span><small>CONTROL</small><b>NINGUNO</b></span></span></span></label>`;
    }
    const program = developmentPrograms[programId];
    return `<label class="program-offer"><input type="radio" name="marketProgram" value="${programId}"${programId === gameState.programId ? " checked" : ""} /><span class="program-offer__card"><span>${programId === gameState.programId ? "PROGRAMA ACTUAL" : "OFERTA DE DESARROLLO"}</span><h4>${program.name.toUpperCase()}</h4><p>${program.description}</p><span class="program-offer__terms"><span><small>FINANCIACIÓN</small><b>${Math.round(program.fundingRate * 100)}% + ${formatMoney(program.seasonGrant)}</b></span><span><small>CONTROL</small><b>${program.type.replace("CONTROL ", "")}</b></span></span></span></label>`;
  }).join("");
}

function selectedMarketTerms() {
  const contractId = marketForm.querySelector('input[name="marketContract"]:checked')?.value;
  const programValue = marketForm.querySelector('input[name="marketProgram"]:checked')?.value ?? "independent";
  return {
    contract: gameState.marketOffers.find((offer) => offer.id === contractId) ?? null,
    programId: programValue === "independent" ? null : programValue
  };
}

function updateMarketSelection() {
  const { contract, programId } = selectedMarketTerms();
  gameState.selectedMarketOffer = contract?.id ?? null;
  gameState.selectedMarketProgram = programId;
  if (!contract) {
    confirmMarketButton.disabled = true;
    marketSelectionSummary.textContent = "ELEGÍ UN CONTRATO PARA CONTINUAR.";
    return;
  }
  const program = programId ? developmentPrograms[programId] : null;
  const fundedCost = Math.round(contract.annualCost * (1 - (program?.fundingRate ?? 0)) / 1000) * 1000;
  const available = gameState.budget + (program?.seasonGrant ?? 0);
  const affordable = contract.salary > 0 || fundedCost <= available;
  confirmMarketButton.disabled = !affordable;
  const financialCopy = contract.salary > 0
    ? `Sueldo ${formatMoney(contract.salary)} más primas.`
    : `Costo neto del asiento ${formatMoney(fundedCost)}${program ? ` después del apoyo de ${program.name}` : ""}.`;
  marketSelectionSummary.textContent = affordable
    ? `${teams[contract.teamId].name.toUpperCase()} · ${contract.years} ${contract.years === 1 ? "TEMPORADA" : "TEMPORADAS"}. ${financialCopy}`
    : `NO ALCANZA EL CAPITAL: DISPONÉS DE ${formatMoney(available)} Y EL ASIENTO EXIGE ${formatMoney(fundedCost)}.`;
}

function showTransferMarket() {
  const marketAge = gameState.age + 1;
  gameState.marketOffers = buildMarketTeamIds().map((teamId, index) => buildMarketContractOffer(teamId, index));
  gameState.marketProgramOffers = buildMarketProgramIds();
  gameState.selectedMarketOffer = null;
  gameState.selectedMarketProgram = null;
  marketYear.textContent = gameState.currentYear + 1;
  expiredContractTeam.textContent = teams[gameState.selectedTeam].name.toUpperCase();
  const performance = gameState.seasonPerformance;
  expiredContractCopy.textContent = `${gameState.contract.years} ${gameState.contract.years === 1 ? "temporada" : "temporadas"} · ${performance.wins} victorias · ${performance.podiums} podios · ${performance.points} puntos · ${formatMoney(gameState.lastContractPayout)} cobrados`;
  marketProgramsSection.hidden = marketAge >= VETERAN_MARKET_AGE;
  if (marketAge >= ELITE_EXIT_AGE) {
    marketIntroCopy.textContent = "La etapa de monoplazas de élite terminó. Ya no quedan renovaciones: elegí una segunda carrera en turismos, resistencia o rally-raid.";
    marketTermsNote.textContent = "SALIDA OBLIGATORIA DE LA ÉLITE · CONTRATOS DE 1 AÑO";
  } else if (marketAge >= 45) {
    marketIntroCopy.textContent = "Tu experiencia conserva valor, pero las estructuras principales reducen duración, sueldo y primas. Las nuevas disciplinas empiezan a dominar el mercado.";
    marketTermsNote.textContent = "TRAMO FINAL · MENOS SUELDO Y CONTRATOS MÁS CORTOS";
  } else if (marketAge >= VETERAN_MARKET_AGE) {
    marketIntroCopy.textContent = "Entraste al mercado veterano. Cada año pesa sobre el valor contractual y las estructuras de punta empiezan a cerrar sus puertas.";
    marketTermsNote.textContent = "DETERIORO CONTRACTUAL PROGRESIVO DESDE LOS 35";
  } else {
    const eligibility = formulaOneEligibility(marketAge);
    marketIntroCopy.textContent = marketAge >= 12
      ? `Tu carrera ya puede abrirse: compará monoplazas, turismos, rally y resistencia además de renovar. Fórmula 1 exige 40 puntos de superlicencia; hoy tenés ${eligibility.points}.`
      : "Compará la duración, el costo o sueldo garantizado y las primas. No podés cambiar de equipo mientras tu contrato esté vigente.";
    marketTermsNote.textContent = marketAge >= 12 ? "ELEGÍ UNA DISCIPLINA · TODOS LOS IMPORTES SON POR TEMPORADA" : "TODOS LOS IMPORTES SON POR TEMPORADA";
  }
  renderMarketOffers();
  updateMarketSelection();
  transferDialog.showModal();
}

function applyUpcomingSeasonFinances(contract, programId) {
  const program = programId ? developmentPrograms[programId] : null;
  const grant = program?.seasonGrant ?? 0;
  const netCost = Math.round(contract.annualCost * (1 - (program?.fundingRate ?? 0)) / 1000) * 1000;
  gameState.budget = Math.max(0, gameState.budget + grant - netCost);
}

function signMarketContract() {
  const { contract, programId } = selectedMarketTerms();
  if (!contract || confirmMarketButton.disabled) return;
  const teamChanged = contract.teamId !== gameState.selectedTeam;
  gameState.selectedTeam = contract.teamId;
  gameState.contract = { ...contract };
  gameState.programId = programId;
  if (programId) {
    if (gameState.programJoinedYear === null || gameState.lastProgramReview?.programId !== programId) {
      gameState.programJoinedYear = gameState.currentYear + 1;
      gameState.programFailedYears = 0;
    }
    gameState.programObjectives = buildProgramObjectives(programId, gameState.programJoinedYear);
  } else {
    gameState.programJoinedYear = null;
    gameState.programObjectives = null;
    gameState.programFailedYears = 0;
  }
  if (teamChanged) {
    const regionalRoster = buildRegionalRoster(contract.teamId);
    gameState.teammateName = regionalRoster.teammate;
  }
  applyUpcomingSeasonFinances(contract, programId);
  transferDialog.close();
  populateCareerScreen();
  prepareNextSeason();
}

function showPlayerRetirement() {
  retirementSeasons.textContent = gameState.season;
  retirementRaces.textContent = gameState.careerResults.races;
  retirementWins.textContent = gameState.careerResults.wins;
  retirementTitles.textContent = gameState.careerResults.titles;
  retirementCapital.textContent = formatMoney(gameState.budget);
  retirementCopy.textContent = `Con ${gameState.age} años llegó el retiro definitivo del automovilismo. Ya no aparecen nuevos contratos, pero tu trayectoria queda cerrada con todos sus resultados.`;
  retirementDialog.showModal();
}

function shouldRetireFromMotorsport() {
  return gameState.age >= MOTORSPORT_RETIREMENT_AGE;
}

function mustLeaveEliteAtSeasonEnd() {
  return gameState.age >= ELITE_EXIT_AGE - 1 && !teams[gameState.selectedTeam].veteranOnly;
}

function currentPressProfile() {
  if (gameState.programId && programPressProfiles[gameState.programId]) {
    return { ...programPressProfiles[gameState.programId], owner: developmentPrograms[gameState.programId].name };
  }
  if (teamPressProfiles[gameState.selectedTeam]) {
    return { ...teamPressProfiles[gameState.selectedTeam], owner: teams[gameState.selectedTeam].name };
  }
  const team = teams[gameState.selectedTeam];
  if (team.veteranOnly && team.discipline === "endurance") return { label: "COLECTIVA", preferred: ["humble", "formal"], avoided: "swagger", owner: team.name };
  if (team.veteranOnly) return { label: "EXPERIMENTADA", preferred: ["personality", "formal"], avoided: "swagger", owner: team.name };
  if (team.offerTier === "top") return { label: "EXIGENTE", preferred: ["formal", "personality"], avoided: "humble", owner: team.name };
  if (team.offerTier === "budget") return { label: "CERCANA", preferred: ["humble", "personality"], avoided: "swagger", owner: team.name };
  return { label: "EQUILIBRADA", preferred: ["formal", "humble"], avoided: "swagger", owner: team.name };
}

function pressSeasonMood(performance) {
  if (performance.championshipPosition === 1 || performance.wins >= 2 || performance.score >= 8) return "strong";
  if (performance.championshipPosition >= 10 || performance.score < 5.7) return "poor";
  return "steady";
}

function shouldSchedulePressConference(performance, roll = Math.random()) {
  if (performance.championshipPosition === 1) return true;
  const mood = pressSeasonMood(performance);
  const chance = mood === "strong" ? 0.76 : mood === "poor" ? 0.72 : 0.16;
  return roll < chance;
}

function pressPromiseForPerformance(performance) {
  const mood = pressSeasonMood(performance);
  if (performance.championshipPosition === 1) {
    return { target: "title", label: "VOLVER A SER CAMPEÓN", seasonMade: gameState.season };
  }
  if (mood === "poor") return { target: "podium", label: "SUBIR AL PODIO", seasonMade: gameState.season };
  return { target: "win", label: "GANAR UNA CARRERA", seasonMade: gameState.season };
}

function resolvePressPromise(performance) {
  gameState.lastPressPromiseResolution = null;
  const promise = gameState.pressPromise;
  if (!promise || promise.seasonMade >= gameState.season) return null;
  const successful = promise.target === "title"
    ? performance.championshipPosition === 1
    : promise.target === "podium"
      ? performance.podiums >= 1
      : performance.wins >= 1;
  const fameDelta = successful ? 4 : -4;
  gameState.fame = clampValue(gameState.fame + fameDelta, 0, 100);
  gameState.lastPressPromiseResolution = {
    successful,
    fameDelta,
    label: promise.label,
    seasonResolved: gameState.season
  };
  gameState.pressPromise = null;
  return gameState.lastPressPromiseResolution;
}

function pressAnswerChance(tone, profile, performance) {
  let chance = 0.38 + Math.min(0.25, gameState.fame * 0.0025);
  if (profile.preferred.includes(tone)) chance += 0.2;
  if (profile.avoided === tone) chance -= 0.14;
  if (tone === "formal") chance += 0.05;
  const mood = pressSeasonMood(performance);
  if (mood === "strong" && tone === "swagger") chance += 0.1;
  if (mood === "poor" && tone === "humble") chance += 0.12;
  if (mood === "poor" && tone === "swagger") chance -= 0.12;
  if (tone === "personality") chance += Math.min(0.08, Math.max(0, gameState.characterTraits.connection) * 0.01);
  return clampValue(chance, 0.18, 0.92);
}

function renderPressQuestion() {
  const conference = gameState.pressConference;
  const question = conference.questions[conference.index];
  pressQuestionCount.textContent = `PREGUNTA ${conference.index + 1} DE ${conference.questions.length}`;
  pressProgressBar.style.width = `${((conference.index + 1) / conference.questions.length) * 100}%`;
  pressQuestion.textContent = question.question;
  pressAnswerGrid.innerHTML = Object.entries(question.answers).map(([tone, answer]) => `
    <button type="button" data-press-tone="${tone}">
      <span>${PRESS_TONES[tone].label}</span>
      <strong>${answer}</strong>
      <small>${PRESS_TONES[tone].description}</small>
    </button>`).join("");
}

function renderPressTranscript() {
  const answers = gameState.pressConference.answers;
  pressTranscriptList.innerHTML = answers.length
    ? answers.map((answer, index) => `<div class="press-transcript__line ${answer.successful ? "is-success" : "is-miss"}"><span>${index + 1}</span><b>${PRESS_TONES[answer.tone].label}</b><em>${answer.successful ? "BIEN RECIBIDA" : "CAUSÓ RUIDO"}</em></div>`).join("")
    : "<p>Todavía no respondiste.</p>";
}

function finishPressConference() {
  const conference = gameState.pressConference;
  const successes = conference.answers.filter((answer) => answer.successful).length;
  const fameDelta = gameState.fame - conference.startingFame;
  const titles = ["LA SALA TE GANÓ", "DEJASTE DUDAS", "SALISTE BIEN PARADO", "DOMINASTE LA SALA"];
  pressQuestionStage.hidden = true;
  pressResult.hidden = false;
  pressResultTitle.textContent = titles[successes];
  const promiseCopy = gameState.pressPromise?.seasonMade === gameState.season
    ? ` Además, prometiste ${gameState.pressPromise.label.toLowerCase()}: la próxima temporada va a confirmar o castigar esa frase.`
    : " No dejaste una promesa deportiva que pueda volverse en tu contra el próximo año.";
  pressResultCopy.textContent = `La prensa recibió bien ${successes} de ${conference.questions.length} respuestas.${promiseCopy}`;
  pressFameChange.textContent = `${fameDelta > 0 ? "+" : ""}${fameDelta}`;
  pressFameChange.className = fameDelta > 0 ? "is-positive" : fameDelta < 0 ? "is-negative" : "";
  pressFame.textContent = gameState.fame;
}

function answerPressQuestion(tone) {
  const conference = gameState.pressConference;
  if (!conference || !PRESS_TONES[tone]) return;
  const question = conference.questions[conference.index];
  const chance = pressAnswerChance(tone, conference.profile, conference.performance);
  const successful = Math.random() < chance;
  const fameDelta = successful ? (tone === "swagger" ? 2 : 1) : tone === "swagger" ? -2 : tone === "personality" ? -1 : 0;
  gameState.fame = clampValue(gameState.fame + fameDelta, 0, 100);
  if (question.future && tone === "swagger") gameState.pressPromise = pressPromiseForPerformance(conference.performance);
  conference.answers.push({ questionId: question.id, tone, successful, chance, fameDelta });
  conference.index += 1;
  renderPressTranscript();
  pressFame.textContent = gameState.fame;
  if (conference.index >= conference.questions.length) finishPressConference();
  else renderPressQuestion();
}

function showPressConference(performance) {
  const profile = currentPressProfile();
  const mood = pressSeasonMood(performance);
  gameState.pressConference = {
    profile,
    performance,
    questions: pressQuestionSets[mood],
    index: 0,
    answers: [],
    startingFame: gameState.fame
  };
  pressFame.textContent = gameState.fame;
  pressTeamProfile.textContent = `${profile.owner.toUpperCase()} · PERFIL ${profile.label}`;
  pressContextTitle.textContent = mood === "strong" ? "Todos quieren una frase" : mood === "poor" ? "La sala viene a buscar respuestas" : "El año dejó preguntas";
  const preferredLabels = profile.preferred.map((tone) => PRESS_TONES[tone].label).join(" Y ");
  const fameMargin = Math.round(Math.min(25, gameState.fame * 0.25));
  pressContextCopy.textContent = `${profile.owner} responde mejor al tono ${preferredLabels}. Tu fama actual aporta hasta ${fameMargin} puntos de margen para que una respuesta caiga bien.`;
  pressQuestionStage.hidden = false;
  pressResult.hidden = true;
  renderPressTranscript();
  renderPressQuestion();
  pressDialog.showModal();
}

function finalizeSeasonAndContinue() {
  const performance = simulateSeasonPerformance(buildEventSummary());
  resolvePressPromise(performance);
  settleSeasonContract(performance);
  recordSuperLicenceSeason(performance);
  evaluateChampionshipCrown(performance);
  recordCompletedSeason(performance);
  reviewDevelopmentProgram(performance);
  gameState.contract.remaining -= 1;
  updateCareerStats();
  const mustLeaveElite = mustLeaveEliteAtSeasonEnd();
  if (mustLeaveElite) gameState.contract.remaining = 0;
  gameState.pendingSeasonEndAction = shouldRetireFromMotorsport()
    ? "retire"
    : gameState.contract.remaining <= 0 || mustLeaveElite
      ? "market"
      : "next-season";
  gameState.pendingPressConference = shouldSchedulePressConference(performance);
  renderChampionshipWorld();
  showSeasonResults(performance);
}

function pickSeasonSummaryLine(lines) {
  return lines[(gameState.season - 1) % lines.length];
}

function buildSeasonNarrative(performance) {
  if (performance.championshipPosition === 1) {
    return {
      headline: pickSeasonSummaryLine(["El año en que todo encajó", "Campeón cuando más importaba", "Una temporada para recordar"]),
      learningTitle: "GANAR TAMBIÉN ES APRENDER A REPETIRLO",
      learningCopy: "El título confirma que el talento alcanza para llegar. La próxima temporada va a medir si también podés sostenerlo bajo presión."
    };
  }
  if (performance.wins > 0) {
    return {
      headline: pickSeasonSummaryLine(["Ya sabés lo que cuesta ganar", "La temporada de la primera bandera", "Una victoria cambia el horizonte"]),
      learningTitle: "YA ENCONTRASTE EL CAMINO",
      learningCopy: `Ganaste ${performance.wins === 1 ? "una carrera" : `${performance.wins} carreras`}. El próximo paso es convertir esos días brillantes en rendimiento durante todo el campeonato.`
    };
  }
  if (performance.podiums > 0) {
    return {
      headline: pickSeasonSummaryLine(["Golpeaste la puerta", "Cada vez más cerca", "El podio ya no parece lejano"]),
      learningTitle: "ESTAR CERCA TAMBIÉN ENSEÑA",
      learningCopy: `Subiste ${performance.podiums === 1 ? "una vez" : `${performance.podiums} veces`} al podio sin ganar. Ya conocés el ritmo de los mejores; ahora falta cerrar la oportunidad.`
    };
  }
  if (performance.championshipPosition <= 5) {
    return {
      headline: pickSeasonSummaryLine(["A un paso del salto", "Un año sin trofeos, pero con señales", "La tabla no cuenta toda la historia"]),
      learningTitle: "NO TODO PROGRESO SE VE EN UNA VITRINA",
      learningCopy: "No ganaste ni subiste al podio, pero peleaste cerca de la punta. Aprender a sostener ese ritmo es lo que abre la primera oportunidad real."
    };
  }
  if (performance.score >= 6) {
    return {
      headline: pickSeasonSummaryLine(["Un año para aprender el oficio", "Todavía no hay trofeos", "Kilómetros que valen más adelante"]),
      learningTitle: "NO GANASTE, PERO LA TEMPORADA NO FUE VACÍA",
      learningCopy: "Sumaste experiencia, terminaste carreras y descubriste dónde perdés tiempo. En esta etapa, entender el límite vale tanto como una copa."
    };
  }
  return {
    headline: pickSeasonSummaryLine(["El año que puso todo a prueba", "Empezar también es resistir", "Una temporada cuesta arriba"]),
    learningTitle: "TERMINAR TAMBIÉN ES PARTE DE APRENDER",
    learningCopy: "No llegaron las victorias ni los podios. La lección fue más básica y más importante: cuidar el material, completar vueltas y volver mejor preparado."
  };
}

function showSeasonResults(performance) {
  const team = teams[gameState.selectedTeam];
  const champion = performance.championshipPosition === 1;
  const narrative = buildSeasonNarrative(performance);
  const rating = clampValue(Number((performance.score + (champion ? 0.4 : performance.wins ? 0.2 : 0)).toFixed(1)), 1, 10);
  seasonResultsMeta.textContent = `${gameState.currentYear} · TEMPORADA ${gameState.season}`;
  const prestigeResult = gameState.seasonPrestigeResult;
  const crownMilestones = gameState.lastCrownMilestones;
  const latestCrownMilestone = crownMilestones.at(-1);
  seasonResultsTitle.textContent = latestCrownMilestone?.title ?? (prestigeResult?.won ? `Ganaste ${prestigeResult.name}` : narrative.headline);
  seasonResultsLead.textContent = `${driverSurname()} completó ${performance.races} carreras con ${team.name} en ${teamChampionships[gameState.selectedTeam]}. ${champion ? "El campeonato terminó en tus manos." : `El año terminó en la posición ${performance.championshipPosition}.`}`;
  seasonResultsPosition.textContent = `P${performance.championshipPosition}`;
  seasonResultsRating.textContent = formatSingleDecimal(rating);
  seasonResultsRatingBox.dataset.tone = rating >= 8 ? "great" : rating >= 6 ? "steady" : "hard";
  seasonResultsLearningTitle.textContent = narrative.learningTitle;
  seasonResultsLearningCopy.textContent = narrative.learningCopy;
  seasonResultsRaces.textContent = performance.races;
  seasonResultsWins.textContent = performance.wins;
  seasonResultsPodiums.textContent = performance.podiums;
  seasonResultsPoints.textContent = performance.points;
  seasonResultsPayout.textContent = gameState.lastContractPayout > 0 ? `+${formatMoney(gameState.lastContractPayout)}` : formatMoney(0);
  const programReview = gameState.lastProgramReview;
  const programCopy = programReview
    ? `${programReview.successful ? "Cumpliste" : "No alcanzaste"} ${programReview.passed} de ${programReview.total} objetivos del programa.`
    : "Corriste como piloto independiente, sin objetivos impuestos por una estructura.";
  const promiseResolution = gameState.lastPressPromiseResolution;
  const prestigeFact = prestigeResult
    ? `<article class="season-prestige-fact"><span>${prestigeResult.kind}</span><strong>${prestigeResult.won ? "VICTORIA HISTÓRICA" : "INVITACIÓN COMPLETADA"}</strong><p>${prestigeResult.won ? `${driverSurname()} ganó ${prestigeResult.name}. Sumaste ${prestigeResult.fameReward} de fama y ${formatMoney(prestigeResult.valueReward)} de valor.` : `Participaste en ${prestigeResult.name}; la victoria quedó pendiente.`}</p></article>`
    : "";
  const crownFacts = crownMilestones.map((milestone) => crownMilestoneMarkup(milestone)).join("");
  const superLicenceAward = gameState.lastSuperLicenceAward;
  const superLicenceFact = superLicenceAward?.points
    ? `<article class="season-superlicence-fact"><span>SUPERLICENCIA FIA</span><strong>+${superLicenceAward.points} PUNTOS</strong><p>Tu P${superLicenceAward.position} en ${teamChampionships[gameState.selectedTeam]} deja el total válido en ${currentSuperLicencePoints()}/40.</p></article>`
    : superLicenceAward?.seriesId
      ? `<article><span>SUPERLICENCIA FIA</span><strong>SIN PUNTOS ESTA TEMPORADA</strong><p>La posición P${superLicenceAward.position} quedó fuera de la zona que otorga puntos.</p></article>`
      : "";
  const promiseFact = promiseResolution
    ? `<article><span>PROMESA PÚBLICA</span><strong>${promiseResolution.successful ? "PALABRA CUMPLIDA" : "LA FRASE VOLVIÓ EN TU CONTRA"}</strong><p>Habías prometido ${promiseResolution.label.toLowerCase()}. ${promiseResolution.successful ? `La cumpliste y ganaste ${promiseResolution.fameDelta} de fama.` : `No la cumpliste y perdiste ${Math.abs(promiseResolution.fameDelta)} de fama.`}</p></article>`
    : "";
  seasonResultsStory.innerHTML = `
    ${crownFacts}
    ${prestigeFact}
    ${superLicenceFact}
    <article><span>CAMPEONATO</span><strong>${champion ? "CAMPEÓN" : `P${performance.championshipPosition} DE LA TEMPORADA`}</strong><p>Posición media ${formatSingleDecimal(performance.averageFinish)} en ${performance.races} carreras.</p></article>
    <article><span>RESULTADO DEPORTIVO</span><strong>${performance.wins ? `${performance.wins} ${performance.wins === 1 ? "VICTORIA" : "VICTORIAS"}` : "SIN VICTORIAS"}</strong><p>${performance.podiums ? `${performance.podiums} ${performance.podiums === 1 ? "podio" : "podios"} y ${performance.points} puntos.` : `No hubo podios; cerraste el año con ${performance.points} puntos.`}</p></article>
    ${promiseFact}
    <article><span>PROGRAMA DE DESARROLLO</span><strong>${programReview?.successful ? "OBJETIVOS CUMPLIDOS" : programReview ? "REVISIÓN PENDIENTE" : "RUTA INDEPENDIENTE"}</strong><p>${programCopy}</p></article>`;
  const actionCopy = {
    retire: "No habrá otra pretemporada: llegó el momento de cerrar la carrera profesional.",
    market: "Tu contrato terminó. El próximo paso será comparar ofertas para la temporada siguiente.",
    "next-season": `Tu contrato continúa por ${gameState.contract.remaining} ${gameState.contract.remaining === 1 ? "temporada" : "temporadas"}. Después de este balance empieza la pretemporada ${gameState.currentYear + 1}.`
  }[gameState.pendingSeasonEndAction];
  seasonResultsNextStep.textContent = gameState.pendingPressConference
    ? `${actionCopy} Antes tendrás que enfrentar la rueda de prensa.`
    : actionCopy;
  seasonResultsContinueButton.querySelector("span").textContent = gameState.pendingPressConference
    ? "IR A LA RUEDA DE PRENSA"
    : gameState.pendingSeasonEndAction === "market"
    ? "IR AL MERCADO DE PILOTOS"
    : gameState.pendingSeasonEndAction === "retire"
      ? "CERRAR MI CARRERA"
      : "EMPEZAR LA PRÓXIMA PRETEMPORADA";
  seasonResultsDialog.showModal();
}

function continueAfterSeasonResults() {
  seasonResultsDialog.close();
  if (gameState.pendingPressConference) {
    showPressConference(gameState.seasonPerformance);
    return;
  }
  continuePostSeasonAction();
}

function continuePostSeasonAction() {
  if (gameState.pendingSeasonEndAction === "retire") {
    showPlayerRetirement();
    return;
  }
  if (gameState.pendingSeasonEndAction === "market") {
    showTransferMarket();
    return;
  }
  applyUpcomingSeasonFinances(gameState.contract, gameState.programId);
  prepareNextSeason();
}

function continueAfterPressConference() {
  pressDialog.close();
  gameState.pendingPressConference = false;
  continuePostSeasonAction();
}

function prepareNextSeason() {
  const completedSeason = gameState.season;
  const completedSeasonForm = gameState.form;
  const physioWasActive = gameState.physioActiveSeason === completedSeason;
  expireSeasonalCardPenalties(completedSeason);
  gameState.currentYear += 1;
  gameState.age += 1;
  gameState.seasonStartStats = { ...gameState.stats };
  applyNaturalDevelopment(gameState.age, { form: completedSeasonForm, physioActive: physioWasActive });
  gameState.ownedItems.delete("physio");
  gameState.physioActiveSeason = null;
  advanceMotorsportWorld();
  gameState.decisionMade = false;
  gameState.decisionChoice = null;
  gameState.decisionOutcome = null;
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
  gameState.currentEventCards = [];
  gameState.currentEventRisks = {};
  gameState.eventStage = "cards";
  gameState.startStrategy = null;
  gameState.reactionState = "idle";
  gameState.reactionTimeMs = null;
  gameState.reactionFalseStart = false;
  gameState.reactionReadyAt = null;
  gameState.currentSkillGame = null;
  gameState.skillResult = null;
  gameState.seasonInteractionPlan = [];
  gameState.seasonInteractionIndex = -1;
  gameState.seasonInteractionResults = [];
  gameState.currentPrestigeEvent = null;
  gameState.seasonPrestigeResult = null;
  gameState.lastCrownMilestones = [];
  gameState.lastSuperLicenceAward = null;
  gameState.brakingState = null;
  gameState.enduroState = null;
  gameState.simonState = null;
  gameState.memoryState = null;
  gameState.challengeState = null;
  gameState.eventSummary = null;
  gameState.seasonPerformance = null;
  gameState.contractSettledSeason = null;
  gameState.pendingSeasonEndAction = null;
  gameState.pendingPressConference = false;
  gameState.pressConference = null;
  gameState.trainingDraft = blankStatChanges();
  decisionGrid.innerHTML = "";
  decisionButtons = [];
  resetCareerEventFlow();
  updateSeasonEventCopy();
  renderDecisionCards();
  careerSubtitle.textContent = `${teams[gameState.selectedTeam].name.toUpperCase()} · ${gameState.currentYear} · ${gameState.age} AÑOS`;
  updateCareerStats();
  renderChampionshipWorld();
  cardEventStage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getCareerCard(cardId) {
  return careerCards.find((card) => card.id === cardId);
}

function cardPointValue(card) {
  const permanent = Object.values(card.effects).reduce((total, value) => total + value, 0);
  const permanentPenalty = Object.values(card.permanentPenalties ?? {}).reduce((total, value) => total + value, 0);
  const temporary = Object.values(card.temporaryEffects).reduce((total, value) => total + value, 0);
  return permanent + permanentPenalty + temporary;
}

function formatCardEffects(effects) {
  return Object.entries(effects)
    .map(([stat, value]) => `${value > 0 ? "+" : ""}${value} ${statLabels[stat]}`)
    .join(" · ");
}

function cardPrimaryStat(card) {
  const [primaryStat] = Object.entries(card.effects)
    .sort(([, firstValue], [, secondValue]) => secondValue - firstValue)[0];
  return statLabels[primaryStat];
}

function projectedConsistency(card) {
  return clampValue(
    gameState.stats.consistency
      + gameState.form
      + (card.effects.consistency ?? 0)
      + (card.permanentPenalties?.consistency ?? 0)
      + (card.temporaryEffects.consistency ?? 0),
    1,
    99
  );
}

function crashProbability(card) {
  const inverseConsistency = 100 - projectedConsistency(card);
  const baseProbability = inverseConsistency * 0.25;
  return clampValue(baseProbability + (card.seasonRiskBonus ?? 0), 0.5, 45);
}

function riskLabel(probability) {
  if (probability < 6) return "RIESGO BAJO";
  if (probability < 13) return "RIESGO MEDIO";
  if (probability < 20) return "RIESGO ALTO";
  return "RIESGO EXTREMO";
}

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function drawCareerCards(count = 3) {
  let availableCards = shuffled(careerCards.filter((card) => (
    !gameState.usedCardIds.has(card.id)
    && (card.rarity !== "legendary" || !gameState.legendaryCardSeen)
  )));

  if (availableCards.length < count) {
    gameState.usedCardIds = new Set(
      [...gameState.usedCardIds].filter((cardId) => getCareerCard(cardId)?.rarity === "legendary")
    );
    availableCards = shuffled(careerCards.filter((card) => card.rarity !== "legendary" || !gameState.legendaryCardSeen));
  }

  const drawnCards = [];

  for (const card of availableCards) {
    if (drawnCards.length === count) break;
    if (card.rarity === "legendary" && drawnCards.some((drawn) => drawn.rarity === "legendary")) continue;
    drawnCards.push(card);
    gameState.usedCardIds.add(card.id);
    if (card.rarity === "legendary") gameState.legendaryCardSeen = true;
  }

  return drawnCards;
}

function renderDecisionCards() {
  if (!gameState.currentEventCards.length) gameState.currentEventCards = drawCareerCards(3);
  const effectiveConsistency = clampValue(gameState.stats.consistency + gameState.form, 1, 99);
  const baseCrashRisk = clampValue((100 - effectiveConsistency) * 0.25, 0.5, 30);
  decisionRiskRule.textContent = `CONSISTENCIA EFECTIVA ${effectiveConsistency}: ${Math.round(baseCrashRisk)}% DE RIESGO BASE`;

  decisionGrid.innerHTML = gameState.currentEventCards.map((card, index) => {
    const probability = gameState.currentEventRisks[card.id] ?? crashProbability(card);
    gameState.currentEventRisks[card.id] = probability;
    const temporaryPenalty = Object.keys(card.temporaryEffects).length
      ? `<span class="decision-card__impact decision-card__impact--temporary"><small>ESTA TEMPORADA</small><b>${formatCardEffects(card.temporaryEffects)}</b></span>`
      : "";
    const permanentPenalty = Object.keys(card.permanentPenalties ?? {}).length
      ? `<span class="decision-card__impact decision-card__impact--permanent"><small>COSTO PERMANENTE</small><b>${formatCardEffects(card.permanentPenalties)}</b></span>`
      : "";
    const riskChange = card.seasonRiskBonus > 0
      ? `<em class="is-higher">+${card.seasonRiskBonus}% DE ACCIDENTE · ESTA TEMPORADA</em>`
      : card.seasonRiskBonus < 0
        ? `<em class="is-lower">${card.seasonRiskBonus}% DE ACCIDENTE · ESTA TEMPORADA</em>`
        : `<em>SIN MODIFICADOR TEMPORAL</em>`;
    const selected = gameState.decisionChoice === card.id;

    return `
      <button class="decision-card decision-card--${card.rarity}${selected ? " is-selected" : ""}" type="button" data-card-id="${card.id}"${gameState.decisionMade ? " disabled" : ""}>
        <span class="decision-card__number">${String(index + 1).padStart(2, "0")}</span>
        <span class="decision-card__rarity">${CARD_RARITIES[card.rarity].label}</span>
        <strong>${card.title.toUpperCase()}</strong>
        <p>${card.copy}</p>
        <span class="decision-card__impact decision-card__impact--gain"><small>MEJORA PERMANENTE</small><b>${formatCardEffects(card.effects)}</b></span>
        <span class="decision-card__costs">${permanentPenalty}${temporaryPenalty}</span>
        <span class="decision-card__risk"><span><small>${riskLabel(probability)}</small><b>${Math.round(probability)}%</b></span>${riskChange}</span>
        <span class="decision-card__watermark" aria-hidden="true">${cardPrimaryStat(card)}</span>
      </button>
    `;
  }).join("");

  decisionButtons = [...decisionGrid.querySelectorAll("button")];
  decisionButtons.forEach((button) => {
    button.addEventListener("click", () => selectDecisionCard(button.dataset.cardId, button));
  });
}

function applyCardEffects(card) {
  Object.entries(card.effects).forEach(([stat, bonus]) => {
    gameState.stats[stat] = clampValue(gameState.stats[stat] + bonus, 1, 99);
  });

  Object.entries(card.permanentPenalties ?? {}).forEach(([stat, penalty]) => {
    gameState.stats[stat] = clampValue(gameState.stats[stat] + penalty, 1, 99);
  });

  Object.entries(card.temporaryEffects).forEach(([stat, modifier]) => {
    gameState.stats[stat] = clampValue(gameState.stats[stat] + modifier, 1, 99);
    gameState.temporaryModifiers.push({
      cardId: card.id,
      stat,
      modifier,
      expiresAfterSeason: gameState.season
    });
  });
  gameState.seasonCrashRiskBonus = card.seasonRiskBonus ?? 0;
}

function expireSeasonalCardPenalties(completedSeason = gameState.season) {
  const expiredModifiers = gameState.temporaryModifiers.filter((modifier) => modifier.expiresAfterSeason <= completedSeason);
  expiredModifiers.forEach(({ stat, modifier }) => {
    gameState.stats[stat] = clampValue(gameState.stats[stat] - modifier, 1, 99);
  });
  gameState.temporaryModifiers = gameState.temporaryModifiers.filter((modifier) => modifier.expiresAfterSeason > completedSeason);
  gameState.season = completedSeason + 1;
  gameState.form = 0;
  gameState.seasonCrashRiskBonus = 0;
  gameState.reinforcementPoints = 7;
}

function selectDecisionCard(cardId, selectedButton) {
  if (gameState.decisionMade) return;
  const card = getCareerCard(cardId);
  gameState.decisionChoice = cardId;
  decisionButtons.forEach((button) => {
    button.classList.toggle("is-selected", button === selectedButton);
  });
  continueDecisionButton.disabled = false;
  decisionSelectionStatus.textContent = `${card.title.toUpperCase()} · LISTA PARA CONFIRMAR`;
}

const traitLabels = {
  professionalism: "PROFESIONALISMO",
  loyalty: "LEALTAD",
  ambition: "AMBICIÓN",
  connection: "CONEXIÓN CON LA GENTE"
};

const storyDecisions = [
  {
    id: "fan-zone",
    title: "Los chicos siguen esperando",
    copy: "Terminó la actividad de pista y todavía queda una fila de familias junto al box. El equipo ya quiere cerrar.",
    options: [
      { id: "stay", title: "QUEDARTE CON ELLOS", copy: "Firmás, escuchás y llegás más cansado al análisis.", effects: { fame: 3, form: -1, traits: { connection: 2 } } },
      { id: "brief", title: "HACER UNA FILA RÁPIDA", copy: "Acordás diez minutos y después volvés con el ingeniero.", effects: { fame: 1, traits: { professionalism: 1, connection: 1 } } },
      { id: "leave", title: "PRIORIZAR EL DEBRIEF", copy: "Te vas directo a trabajar los datos de la próxima fecha.", effects: { pace: 1, fame: -1, traits: { professionalism: 2 } } }
    ]
  },
  {
    id: "sponsor-appearance",
    title: "El patrocinador pide una aparición",
    copy: "La marca que ayuda con el asiento organizó una actividad antes de la carrera. El horario invade tu descanso.",
    options: [
      { id: "full", title: "CUMPLIR TODO EL EVENTO", copy: "La relación comercial queda fortalecida, aunque perdés energía.", effects: { budget: 12000, fame: 2, form: -1, traits: { professionalism: 1 } } },
      { id: "short", title: "NEGOCIAR MEDIA HORA", copy: "Dás la cara y protegés parte de tu preparación.", effects: { budget: 6000, fame: 1, traits: { professionalism: 1, ambition: 1 } } },
      { id: "skip", title: "CANCELAR Y ENTRENAR", copy: "Llegás fresco, pero la marca no olvida el desplante.", effects: { fitness: 1, fame: -2, traits: { ambition: 1 } } }
    ]
  },
  {
    id: "repair-fund",
    title: "Faltan piezas para la próxima fecha",
    copy: "El equipo propone que aportes capital para asegurar repuestos. Si no entran, el kart correrá con material usado.",
    options: [
      { id: "pay", title: "APORTAR USD 12.000", copy: "Compran el material y el box valora el compromiso.", effects: { budget: -12000, consistency: 1, traits: { loyalty: 2 } } },
      { id: "split", title: "PAGAR LA MITAD", copy: "El equipo completa el resto y ajusta el plan técnico.", effects: { budget: -6000, form: 1, traits: { loyalty: 1, ambition: 1 } } },
      { id: "refuse", title: "NO PONER MÁS DINERO", copy: "Protegés tu carrera financiera, pero el vínculo se enfría.", effects: { fame: -1, traits: { ambition: 2, loyalty: -1 } } }
    ]
  },
  {
    id: "teammate-data",
    title: "Tu compañero pide la telemetría",
    copy: "Encontraste una línea muy rápida. Compartirla puede mejorar al equipo, pero también darle una ventaja directa.",
    options: [
      { id: "share", title: "COMPARTIR TODO", copy: "El equipo progresa y tu compañero te devuelve información.", effects: { pace: 1, traits: { loyalty: 2 } } },
      { id: "exchange", title: "INTERCAMBIAR DATOS", copy: "Negociás como un profesional y ambos ganan algo.", effects: { consistency: 1, traits: { professionalism: 1, ambition: 1 } } },
      { id: "keep", title: "GUARDAR TU VENTAJA", copy: "Tu vuelta sigue siendo tuya, pero el box toma nota.", effects: { speed: 1, traits: { ambition: 2, loyalty: -1 } } }
    ]
  },
  {
    id: "unsafe-setup",
    title: "No confiás en el ajuste del kart",
    copy: "El mecánico cree que el tren delantero va a funcionar. Vos sentís que puede volverse inestable en carrera.",
    options: [
      { id: "insist", title: "PEDIR QUE LO CAMBIEN", copy: "Defendés tu lectura aunque retrase el trabajo del box.", effects: { consistency: 1, form: 1, traits: { professionalism: 1 } } },
      { id: "trust", title: "CONFIAR EN EL EQUIPO", copy: "Aceptás el plan y fortalecés la relación técnica.", effects: { pace: 1, traits: { loyalty: 2 } } },
      { id: "limit", title: "PROBARLO SIN FORZAR", copy: "Juntás evidencia antes de decidir y reducís el riesgo.", effects: { aggression: -1, consistency: 2, traits: { professionalism: 2 } } }
    ]
  },
  {
    id: "local-media",
    title: "La radio local quiere una frase fuerte",
    copy: "Te piden que prometas una victoria. Puede atraer atención o convertir una mala carrera en presión pública.",
    options: [
      { id: "promise", title: "PROMETER QUE VAS A GANAR", copy: "La nota explota y todos miran tu próxima carrera.", effects: { fame: 3, form: -1, traits: { ambition: 2 } } },
      { id: "measured", title: "HABLAR DE PROGRESO", copy: "No generás un titular enorme, pero sonás sólido.", effects: { fame: 1, traits: { professionalism: 2 } } },
      { id: "team", title: "DESTACAR AL EQUIPO", copy: "Compartís el mérito antes de que llegue el resultado.", effects: { fame: 1, traits: { loyalty: 2, connection: 1 } } }
    ]
  },
  {
    id: "team-call",
    title: "El box te pide conservar la posición",
    copy: "Tu compañero está delante y el equipo teme que una pelea deje a los dos afuera. Todavía ves un hueco.",
    options: [
      { id: "obey", title: "MANTENER POSICIÓN", copy: "Asegurás el resultado colectivo y evitás daños.", effects: { consistency: 1, traits: { loyalty: 2, professionalism: 1 } } },
      { id: "ask", title: "PEDIR UNA VUELTA PARA ATACAR", copy: "Negociás libertad con un límite claro.", effects: { aggression: 1, traits: { professionalism: 1, ambition: 1 } } },
      { id: "attack", title: "ATACAR SIN PERMISO", copy: "Buscás el resultado propio y asumís toda la consecuencia.", effects: { speed: 2, consistency: -1, traits: { ambition: 2, loyalty: -2 } } }
    ]
  },
  {
    id: "community-kart",
    title: "El club necesita reparar un kart escuela",
    copy: "La comisión te pide ayuda para que otros chicos puedan probar. Tu presupuesto sigue siendo limitado.",
    options: [
      { id: "fund", title: "APORTAR USD 8.000", copy: "El kart vuelve a pista y tu nombre empieza a circular.", effects: { budget: -8000, fame: 3, traits: { connection: 2 } } },
      { id: "clinic", title: "DAR UNA CLÍNICA GRATUITA", copy: "Aportás tiempo y conocimiento sin tocar tanto el capital.", effects: { form: -1, fame: 2, traits: { connection: 2, professionalism: 1 } } },
      { id: "decline", title: "CONCENTRARTE EN TU CARRERA", copy: "No desviás recursos, pero perdés una oportunidad de vínculo.", effects: { fitness: 1, traits: { ambition: 2 } } }
    ]
  },
  {
    id: "engineer-board",
    title: "La pizarra con el ingeniero",
    copy: "Detectaste en los datos que el rival deja libre la salida de la curva lenta. El ingeniero ya tiene otro plan preparado.",
    options: [
      { id: "propose", title: "PROPONER TU VARIANTE", copy: "Defendés lo que viste y pedís probarlo antes de descartarlo.", effects: { pace: 1, traits: { ambition: 1, professionalism: 1 } } },
      { id: "test", title: "PEDIR UNA VUELTA DE PRUEBA", copy: "Convertís la discusión en datos y dejás que el cronómetro decida.", effects: { consistency: 1, traits: { professionalism: 2 } } },
      { id: "execute", title: "ESCUCHAR Y EJECUTAR", copy: "Aceptás la lectura del box y concentrás toda la energía en conducir.", effects: { form: 1, traits: { loyalty: 2 } } }
    ]
  },
  {
    id: "home-kart-club",
    title: "La visita al kartódromo donde empezaste",
    copy: "El club organiza una jornada para chicos y quiere que vuelvas. Coincide con una sesión importante de preparación.",
    options: [
      { id: "attend", title: "IR Y QUEDARTE CON TODOS", copy: "Volvés al origen y dedicás la tarde completa a la comunidad.", effects: { fame: 3, form: -1, traits: { connection: 2 } } },
      { id: "short-visit", title: "HACER UNA VISITA CORTA", copy: "Saludás, das unas vueltas y llegás a tiempo al simulador.", effects: { fame: 1, traits: { connection: 1, professionalism: 1 } } },
      { id: "video", title: "MANDAR UN MENSAJE EN VIDEO", copy: "Protegés la preparación, aunque la distancia se nota.", effects: { pace: 1, traits: { ambition: 1 } } }
    ]
  }
];

function storyEffectSummary(effects) {
  const items = [];
  ["speed", "pace", "fitness", "aggression", "consistency"].forEach((stat) => {
    if (effects[stat]) items.push(`${effects[stat] > 0 ? "+" : ""}${effects[stat]} ${statLabels[stat]}`);
  });
  if (effects.budget) items.push(`${effects.budget > 0 ? "+" : "−"}${formatMoney(Math.abs(effects.budget))}`);
  if (effects.fame) items.push(`${effects.fame > 0 ? "+" : ""}${effects.fame} FAMA`);
  if (effects.form) items.push(`${effects.form > 0 ? "+" : ""}${effects.form} FORMA`);
  Object.entries(effects.traits ?? {}).forEach(([trait, value]) => items.push(`${value > 0 ? "+" : ""}${value} ${traitLabels[trait]}`));
  return items.join(" · ");
}

function renderStoryDecision() {
  const previousId = gameState.storyDecisionId;
  const candidates = storyDecisions.filter((decision) => decision.id !== previousId);
  const decision = randomItem(candidates.length ? candidates : storyDecisions);
  gameState.storyDecisionId = decision.id;
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
  storyDecisionTitle.textContent = decision.title;
  storyDecisionCopy.textContent = decision.copy;
  storyDecisionOptions.innerHTML = decision.options.map((option, index) => {
    const cannotAfford = (option.effects.budget ?? 0) < 0 && gameState.budget < Math.abs(option.effects.budget);
    return `<label class="story-option${cannotAfford ? " is-unavailable" : ""}"><input type="radio" name="storyDecision" value="${option.id}"${cannotAfford ? " disabled" : ""}><span><small>OPCIÓN ${index + 1}</small><strong>${option.title}</strong><p>${option.copy}</p><b>${cannotAfford ? "CAPITAL INSUFICIENTE" : storyEffectSummary(option.effects)}</b></span></label>`;
  }).join("");
  confirmStoryDecisionButton.disabled = true;
  storyDecisionStatus.textContent = "ELEGÍ CÓMO RESPONDER";
  storyDecisionResult.hidden = true;
}

function selectStoryDecision(optionId) {
  gameState.storyDecisionChoice = optionId;
  const decision = storyDecisions.find((item) => item.id === gameState.storyDecisionId);
  const option = decision.options.find((item) => item.id === optionId);
  confirmStoryDecisionButton.disabled = false;
  storyDecisionStatus.textContent = `${option.title} · LISTO PARA CONFIRMAR`;
}

function applyStoryEffects(effects) {
  ["speed", "pace", "fitness", "aggression", "consistency"].forEach((stat) => {
    if (effects[stat]) gameState.stats[stat] = clampValue(gameState.stats[stat] + effects[stat], 1, 99);
  });
  if (effects.budget) gameState.budget = Math.max(0, gameState.budget + effects.budget);
  if (effects.fame) gameState.fame = clampValue(gameState.fame + effects.fame, 0, 100);
  if (effects.form) gameState.form = clampValue(gameState.form + effects.form, -5, 5);
  Object.entries(effects.traits ?? {}).forEach(([trait, value]) => {
    gameState.characterTraits[trait] = (gameState.characterTraits[trait] ?? 0) + value;
  });
}

function confirmStoryDecision() {
  if (!gameState.storyDecisionChoice || gameState.storyDecisionOutcome) return;
  const decision = storyDecisions.find((item) => item.id === gameState.storyDecisionId);
  const option = decision.options.find((item) => item.id === gameState.storyDecisionChoice);
  applyStoryEffects(option.effects);
  gameState.storyDecisionOutcome = { decisionTitle: decision.title, optionTitle: option.title, copy: option.copy, effects: option.effects };
  storyDecisionOptions.querySelectorAll("input").forEach((input) => { input.disabled = true; });
  confirmStoryDecisionButton.disabled = true;
  storyDecisionResultTitle.textContent = option.title;
  storyDecisionResultCopy.textContent = `${option.copy} ${storyEffectSummary(option.effects)}.`;
  storyDecisionResult.hidden = false;
  updateCareerStats();
  storyDecisionResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function confirmDecisionCard() {
  if (!gameState.decisionChoice || gameState.decisionMade) return;
  const card = getCareerCard(gameState.decisionChoice);
  const probability = gameState.currentEventRisks[card.id] ?? crashProbability(card);
  applyCardEffects(card);

  const crashed = Math.random() * 100 < probability;
  let damageCost = 0;
  let resultCopy = `${card.copy} Las mejoras positivas quedan en tu piloto.`;
  if (Object.keys(card.permanentPenalties ?? {}).length) {
    resultCopy += ` El costo ${formatCardEffects(card.permanentPenalties)} también es permanente y no se recuperará al cambiar de temporada.`;
  }
  if (Object.keys(card.temporaryEffects).length) {
    resultCopy += " La penalización se recuperará automáticamente al terminar la temporada.";
  }
  if (card.seasonRiskBonus > 0) {
    resultCopy += ` Durante esta temporada tendrás ${card.seasonRiskBonus}% más de probabilidad de accidente.`;
  } else if (card.seasonRiskBonus < 0) {
    resultCopy += ` Durante esta temporada tendrás ${Math.abs(card.seasonRiskBonus)}% menos de probabilidad de accidente.`;
  }

  if (crashed) {
    damageCost = Math.round((9000 + probability * 450) / 1000) * 1000;
    gameState.budget = Math.max(0, gameState.budget - damageCost);
    gameState.form = clampValue(gameState.form - 2, -5, 5);
    resultCopy += ` La prueba terminó con un accidente, tu forma bajó 2 puntos y reparar el kart costó ${formatMoney(damageCost)}.`;
  } else {
    gameState.form = clampValue(gameState.form + 1, -5, 5);
    resultCopy += " Terminaste la prueba sin daños y tu forma subió 1 punto.";
  }

  gameState.decisionMade = true;
  gameState.decisionOutcome = { crashed, damageCost, probability, resultCopy };
  gameState.value += card.rarity === "legendary" ? 75000 : card.rarity === "rare" ? 40000 : 25000;
  gameState.fame = Math.min(100, gameState.fame + (card.rarity === "legendary" ? 4 : card.rarity === "rare" ? 2 : 1));
  decisionButtons.forEach((button) => {
    button.disabled = true;
    button.classList.toggle("is-selected", button.dataset.cardId === card.id);
  });
  decisionResultTitle.textContent = `Elegiste ${card.title}`;
  decisionResultCopy.textContent = resultCopy;
  updateCareerStats();
  beginEventTransition();
}

function runSeasonTransition({ title, copy, duration = 1500, onComplete = () => {} }) {
  seasonTransitionTitle.textContent = title;
  seasonTransitionCopy.textContent = copy;
  raceLoading.hidden = false;
  const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 350 : duration;
  const transitionTimer = window.setTimeout(() => {
    raceLoading.hidden = true;
    onComplete();
  }, transitionDuration);
  reactionTimers.push(transitionTimer);
}

function beginEventTransition() {
  gameState.eventStage = "transition";
  cardEventStage.hidden = true;
  gameState.currentPrestigeEvent = selectPrestigeEventForSeason();
  gameState.seasonInteractionPlan = addPrestigeInteraction(buildSeasonInteractionPlan(gameState.season), gameState.currentPrestigeEvent);
  gameState.seasonInteractionIndex = -1;
  gameState.seasonInteractionResults = [];
  advanceSeasonInteraction();
}

const skillGameDefinitions = {
  reaction: { title: "Clavá la largada", lead: "Elegí cuánto arriesgar y reaccioná cuando se apaguen las cinco luces." },
  braking: { title: "Clavá la frenada", lead: "Detené el marcador dentro de la zona óptima. Cuanto más cerca del centro, más limpia será la maniobra." },
  enduro: { title: "Tráfico en pista", lead: "Pasá doce karts antes de que se termine el tiempo. Elegí el carril libre y evitá los golpes." },
  simon: { title: "Las señales del ingeniero", lead: "Memorizá y repetí la secuencia de cuatro señales. Cada ronda agrega una orden nueva." },
  memory: { title: "Memoria de box", lead: "Encontrá las parejas de piezas y referencias antes de llegar a doce intentos." },
  shifting: { title: "Cambios al corte", lead: "Encadená tres cambios dentro de la ventana verde sin castigar el motor.", panel: "challenge" },
  pitstop: { title: "Parada bajo presión", lead: "Seguí el orden de las cuatro ruedas y completá la parada sin equivocarte.", panel: "challenge" },
  racingline: { title: "La trazada ideal", lead: "Leé cada curva y elegí la línea que conserva más velocidad.", panel: "challenge" },
  tires: { title: "Cuidar para atacar", lead: "Gestioná cinco vueltas y mantené los neumáticos dentro de su temperatura de trabajo.", panel: "challenge" },
  slipstream: { title: "Salir del rebufo", lead: "Cargá el ataque y soltalo dentro de la ventana útil antes de tocar al rival.", panel: "challenge" },
  balance: { title: "Salvar el kart", lead: "Corregí el volante hacia el lado indicado antes de que el kart termine de cruzarse.", panel: "challenge" },
  telemetry: { title: "La anomalía en los datos", lead: "Encontrá la lectura distinta antes de que el ingeniero cierre el diagnóstico.", panel: "challenge" }
};

const prestigeEventTemplates = {
  monaco: { id: "monaco", name: "Gran Premio de Mónaco", kind: "TRIPLE CORONA", disciplines: ["formula"], minRating: 78, minFame: 32, games: ["braking", "racingline"], copy: "Muros cerca, margen mínimo y una carrera que cambia la reputación de cualquier piloto." },
  british: { id: "british", name: "Gran Premio de Inglaterra", kind: "GRAN PREMIO HISTÓRICO", disciplines: ["formula"], minRating: 72, minFame: 22, games: ["reaction", "tires"], copy: "Silverstone premia la velocidad sostenida y castiga cualquier error de ritmo." },
  montecarlo: { id: "montecarlo", name: "Rallye Monte-Carlo", kind: "CLÁSICO DEL RALLY", disciplines: ["rally"], minRating: 72, minFame: 20, games: ["balance", "telemetry"], copy: "Asfalto, hielo y decisiones de neumáticos convierten cada tramo en una prueba distinta." },
  lemans: { id: "lemans", name: "24 Horas de Le Mans", kind: "TRIPLE CORONA", disciplines: ["endurance"], minRating: 75, minFame: 28, games: ["enduro", "tires"], copy: "Tráfico, relevos y una noche completa separan una buena carrera de una victoria histórica." },
  macau: { id: "macau", name: "Guia Race de Macao", kind: "CLÁSICO DE TURISMOS", disciplines: ["touring"], minRating: 73, minFame: 24, games: ["braking", "enduro"], copy: "Un circuito urbano estrecho donde adelantar exige precisión y paciencia." },
  dakar: { id: "dakar", name: "Rally Dakar", kind: "RALLY-RAID MAYOR", disciplines: ["rallyraid"], minRating: 74, minFame: 26, games: ["telemetry", "memory"], copy: "La navegación y la resistencia importan tanto como la velocidad pura." },
  indy500: { id: "indy500", name: "500 Millas de Indianápolis", kind: "INVITACIÓN · TRIPLE CORONA", disciplines: ["formula", "touring", "endurance", "rally", "rallyraid"], minRating: 82, minFame: 60, games: ["reaction", "slipstream"], invitation: true, copy: "Tu trayectoria abrió una invitación excepcional. La participación se decide obligatoriamente en pista." }
};

const crownSystems = {
  events: {
    base: ["monaco", "indy500", "lemans"],
    extras: ["montecarlo", "dakar"]
  },
  championships: {
    base: ["f1", "indycar", "wec"],
    extras: ["wrc", "dakar"]
  }
};

const championshipCrownIdByTeam = {
  vertexGrandPrix: "f1",
  pacificIndy: "indycar",
  endurancePro: "wec",
  vectorEndurance: "wec",
  titanWrc: "wrc",
  atacamaRaid: "dakar",
  saharaRaid: "dakar"
};

const crownSourceLabels = {
  monaco: "Gran Premio de Mónaco",
  indy500: "500 Millas de Indianápolis",
  lemans: "24 Horas de Le Mans",
  montecarlo: "Rallye Monte-Carlo",
  dakar: "Rally Dakar",
  f1: "Fórmula 1",
  indycar: "IndyCar",
  wec: "WEC",
  wrc: "WRC"
};

function crownLevelFromWins(systemId, wonIds) {
  const system = crownSystems[systemId];
  if (!system.base.every((id) => wonIds.has(id))) return 0;
  return 3 + system.extras.filter((id) => wonIds.has(id)).length;
}

function crownMilestoneNarrative(systemId, level, wonIds) {
  if (systemId === "events") {
    if (level === 3) {
      return {
        kicker: "TRIPLE CORONA DEL AUTOMOVILISMO",
        title: "ALCANZASTE LA TRIPLE CORONA",
        copy: "Ganaste Mónaco, las 500 Millas de Indianápolis y las 24 Horas de Le Mans. Igualaste la hazaña de Graham Hill y alcanzaste la máxima coronación clásica del automovilismo."
      };
    }
    const latestExtra = crownSystems.events.extras.filter((id) => wonIds.has(id)).at(-1);
    if (level === 4) {
      return {
        kicker: "CUARTA CORONA",
        title: "SOS EL PRIMERO EN CONSEGUIR UNA CUARTA CORONA",
        copy: `A la Triple Corona le sumaste ${crownSourceLabels[latestExtra]}. Nadie en la historia del automovilismo reunió estas cuatro grandes victorias.`
      };
    }
    return {
      kicker: "QUINTA CORONA",
      title: "ALCANZASTE LA QUINTA CORONA",
      copy: "Mónaco, Indianápolis, Le Mans, Montecarlo y Dakar ya llevan tu nombre. Nadie en la historia del automovilismo está siquiera cerca de vos."
    };
  }

  if (level === 3) {
    return {
      kicker: "GRAN TRIPLE CORONA",
      title: "ALCANZASTE LA GRAN TRIPLE CORONA",
      copy: "Ganaste los campeonatos de Fórmula 1, IndyCar y WEC dentro de la misma carrera. No existe un precedente para una trayectoria así."
    };
  }
  const latestExtra = crownSystems.championships.extras.filter((id) => wonIds.has(id)).at(-1);
  if (level === 4) {
    const extraAchievement = latestExtra === "dakar" ? "el Rally Dakar" : `el campeonato de ${crownSourceLabels[latestExtra]}`;
    return {
      kicker: "GRAN CUARTA CORONA",
      title: "ALCANZASTE LA GRAN CUARTA CORONA",
      copy: `A los títulos de Fórmula 1, IndyCar y WEC les sumaste ${extraAchievement}. Sos el primero en construir una colección semejante.`
    };
  }
  return {
    kicker: "GRAN QUINTA CORONA",
    title: "ALCANZASTE LA GRAN QUINTA CORONA",
    copy: "Sos campeón de Fórmula 1, IndyCar, WEC, WRC y Dakar. Nadie en la historia del automovilismo está siquiera cerca de vos."
  };
}

function recordCrownMilestone(systemId, wonIds, sourceId) {
  const level = crownLevelFromWins(systemId, wonIds);
  const previousLevel = Math.max(0, ...gameState.crownMilestones.filter((item) => item.systemId === systemId).map((item) => item.level));
  if (level < 3 || level <= previousLevel) return null;
  const narrative = crownMilestoneNarrative(systemId, level, wonIds);
  const milestone = {
    systemId,
    level,
    sourceId,
    year: gameState.currentYear,
    season: gameState.season,
    ...narrative
  };
  gameState.crownMilestones.push(milestone);
  gameState.lastCrownMilestones.push(milestone);
  gameState.fame = clampValue(gameState.fame + (level === 3 ? 8 : 5), 0, 100);
  return milestone;
}

function evaluateEventCrown(sourceId) {
  const wonIds = new Set(gameState.prestigeHistory.filter((item) => item.won).map((item) => item.eventId));
  return recordCrownMilestone("events", wonIds, sourceId);
}

function evaluateChampionshipCrown(performance) {
  if (!performance.titles && performance.championshipPosition !== 1) return null;
  const currentCrownId = championshipCrownIdByTeam[gameState.selectedTeam];
  if (!currentCrownId) return null;
  const wonIds = new Set(gameState.careerHistory
    .filter((season) => season.titles || season.position === 1)
    .map((season) => championshipCrownIdByTeam[season.teamId])
    .filter(Boolean));
  wonIds.add(currentCrownId);
  return recordCrownMilestone("championships", wonIds, currentCrownId);
}

function crownMilestoneMarkup(milestone, className = "season-crown-fact") {
  return `<article class="${className}"><span>${milestone.kicker}</span><strong>${milestone.title}</strong><p>${milestone.copy}</p></article>`;
}

const homeRaceNames = {
  Argentina: "Gran Premio de casa de Argentina",
  Brasil: "Gran Premio de casa de Brasil",
  Inglaterra: "Gran Premio de casa de Inglaterra",
  España: "Gran Premio de casa de España",
  Francia: "Carrera de casa de Francia",
  Italia: "Gran Premio de casa de Italia",
  Alemania: "Carrera de casa de Alemania",
  "Países Bajos": "Gran Premio de casa de Países Bajos",
  Bélgica: "Gran Premio de casa de Bélgica",
  Portugal: "Carrera de casa de Portugal"
};

function establishedDriver() {
  return gameState.age >= 20 && careerAverage() >= 78 && gameState.fame >= 35;
}

function prestigeEventCandidates() {
  const discipline = teamDiscipline(gameState.selectedTeam);
  const rating = careerAverage();
  const candidates = Object.values(prestigeEventTemplates).filter((event) => (
    event.disciplines.includes(discipline)
    && rating >= event.minRating
    && gameState.fame >= event.minFame
    && (!event.invitation || establishedDriver())
  ));
  if (gameState.age >= 16 && discipline !== "karting" && rating >= 65) {
    candidates.push({
      id: `home-${countrySelect.value}`,
      name: homeRaceNames[countrySelect.value] ?? "Carrera de casa",
      kind: "CARRERA DE CASA",
      games: discipline === "rally" ? ["balance", "telemetry"] : discipline === "endurance" ? ["enduro", "tires"] : ["reaction", "braking"],
      copy: "Tu público y tu entorno convierten esta fecha en algo más importante que una carrera normal.",
      home: true
    });
  }
  const team = teams[gameState.selectedTeam];
  if (gameState.age >= 18 && discipline !== "karting" && rating >= 70 && team.eligibleCountries[0] !== countrySelect.value) {
    candidates.push({
      id: `manufacturer-home-${gameState.selectedTeam}`,
      name: `Carrera de casa de ${team.name}`,
      kind: "CARRERA DE LA MARCA",
      games: discipline === "rally" ? ["racingline", "telemetry"] : ["tires", "braking"],
      copy: "La estructura corre ante su gente y espera que su piloto represente a la marca en una fecha señalada.",
      manufacturerHome: true
    });
  }
  return candidates;
}

function selectPrestigeEventForSeason(roll = Math.random()) {
  const candidates = prestigeEventCandidates();
  if (!candidates.length || roll > 0.62) return null;
  const indy = candidates.find((event) => event.id === "indy500");
  if (indy && roll < 0.22) return { ...indy };
  return { ...candidates[Math.floor(roll * candidates.length) % candidates.length] };
}

function addPrestigeInteraction(plan, event) {
  if (!event) return plan;
  const updated = plan.map((item) => ({ ...item }));
  const special = { type: "special", eventId: event.id };
  if (updated.length < 3) updated.push(special);
  else {
    const replaceIndex = updated.findLastIndex((item) => item.type === "skill");
    updated[replaceIndex >= 0 ? replaceIndex : updated.length - 1] = special;
  }
  return updated;
}

function interactionCountForSeason(season, roll = Math.random()) {
  if (season <= 2) return 1;
  if (season <= 5) return 2;
  return roll < 0.5 ? 2 : 3;
}

function buildSeasonInteractionPlan(season, roll = Math.random()) {
  const count = interactionCountForSeason(season, roll);
  if (count === 1) return [{ type: season % 2 === 1 ? "skill" : "story" }];
  const plan = [{ type: "story" }, { type: "skill" }];
  if (count === 3) plan.push({ type: roll < 0.75 ? "skill" : "story" });
  return shuffled(plan);
}

function interactionStepCopy() {
  const total = gameState.seasonInteractionPlan.length;
  return `MOMENTO ${gameState.seasonInteractionIndex + 1} DE ${total}`;
}

function nextInteractionLabel() {
  return gameState.seasonInteractionIndex < gameState.seasonInteractionPlan.length - 1
    ? "CONTINUAR TEMPORADA"
    : "VER INFORME DE JORNADA";
}

function chooseSkillGame(preferredGameIds = null) {
  const allGameIds = Object.keys(skillGameDefinitions);
  let gameIds = allGameIds.filter((gameId) => !gameState.usedSkillGameIds.has(gameId) && gameId !== gameState.lastSkillGame);
  if (!gameIds.length) {
    gameState.usedSkillGameIds.clear();
    gameIds = allGameIds.filter((gameId) => gameId !== gameState.lastSkillGame);
  }
  const preferred = preferredGameIds?.filter((gameId) => gameIds.includes(gameId)) ?? [];
  if (preferred.length) gameIds = preferred;
  gameState.currentSkillGame = randomItem(gameIds);
  gameState.lastSkillGame = gameState.currentSkillGame;
  gameState.usedSkillGameIds.add(gameState.currentSkillGame);
  return gameState.currentSkillGame;
}

function activateSkillGame(preferredGameIds = null, prestigeEvent = null) {
  const gameId = chooseSkillGame(preferredGameIds);
  const definition = skillGameDefinitions[gameId];
  skillEventTitle.textContent = prestigeEvent ? prestigeEvent.name : definition.title;
  skillEventLead.textContent = prestigeEvent ? `${prestigeEvent.copy} Desafío: ${definition.lead}` : definition.lead;
  prestigeEventBanner.hidden = !prestigeEvent;
  if (prestigeEvent) {
    prestigeEventName.textContent = prestigeEvent.name;
    prestigeEventCopy.textContent = `${prestigeEvent.kind}. Ganar esta prueba quedará destacado en tu historial.`;
  }
  const activePanel = definition.panel === "challenge" ? challengeGamePanel : document.querySelector(`#${gameId}-game-panel`);
  skillGamePanels.forEach((panel) => { panel.hidden = panel !== activePanel; });
  gameState.skillResult = null;
  if (gameId === "braking") resetBrakingGame();
  if (gameId === "enduro") resetEnduroGame();
  if (gameId === "simon") resetSimonGame();
  if (gameId === "memory") resetMemoryGame();
  if (definition.panel === "challenge") resetChallengeGame(gameId);
}

function advanceSeasonInteraction() {
  storyDecisionStage.hidden = true;
  skillEventStage.hidden = true;
  gameState.seasonInteractionIndex += 1;
  if (gameState.seasonInteractionIndex >= gameState.seasonInteractionPlan.length) {
    showEventSummary();
    return;
  }
  const interaction = gameState.seasonInteractionPlan[gameState.seasonInteractionIndex];
  const isTrackInteraction = interaction.type === "skill" || interaction.type === "special";
  gameState.eventStage = "transition";
  runSeasonTransition({
    title: isTrackInteraction ? interaction.type === "special" ? "LLEGÓ UNA FECHA ESPECIAL" : "PREPARANDO LA PRUEBA" : "AVANZANDO LA TEMPORADA",
    copy: isTrackInteraction ? "AJUSTANDO EL AUTO · ABRIENDO LA PISTA" : "ATENDIENDO COMPROMISOS · LLEGANDO A LA PRÓXIMA FECHA",
    onComplete: () => {
      const total = gameState.seasonInteractionPlan.length;
      seasonStageLabel.textContent = interactionStepCopy();
      seasonProgressFill.style.width = `${28 + ((gameState.seasonInteractionIndex + 1) / (total + 1)) * 55}%`;
      if (interaction.type === "story") {
        prestigeEventBanner.hidden = true;
        renderStoryDecision();
        storyDecisionStage.hidden = false;
        gameState.eventStage = "story";
        continueToSkillButton.textContent = nextInteractionLabel();
        storyDecisionStage.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const prestigeEvent = interaction.type === "special" ? gameState.currentPrestigeEvent : null;
      activateSkillGame(prestigeEvent?.games ?? null, prestigeEvent);
      skillEventStage.hidden = false;
      gameState.eventStage = "skill";
      skillEventKicker.textContent = `${interactionStepCopy()} · ${prestigeEvent ? "EVENTO ESPECIAL" : "PRUEBA DE HABILIDAD"}`;
      skillEventStage.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function continueAfterStoryDecision() {
  const outcome = gameState.storyDecisionOutcome;
  if (!outcome || outcome.recorded) return;
  outcome.recorded = true;
  gameState.seasonInteractionResults.push({ type: "story", outcome: { ...outcome } });
  advanceSeasonInteraction();
}

function continueAfterSkillGame() {
  if (!gameState.skillResult || gameState.skillResult.recorded) return;
  gameState.skillResult.recorded = true;
  gameState.seasonInteractionResults.push({ type: "skill", result: { ...gameState.skillResult } });
  advanceSeasonInteraction();
}

function setStartStrategy(strategy) {
  if (gameState.reactionState !== "idle") return;
  gameState.startStrategy = strategy;
  reactionButton.disabled = false;
  reactionStatus.textContent = strategy === "attack"
    ? "PLAN AGRESIVO: MÁS PREMIO, MÁS RIESGO"
    : "PLAN SEGURO: PRIORIZÁS TERMINAR LA MANIOBRA";
}

function startReactionSequence() {
  if (!gameState.startStrategy || gameState.reactionState !== "idle") return;
  clearReactionSequence();
  gameState.reactionState = "lighting";
  startStrategyOptions.forEach((option) => { option.disabled = true; });
  reactionButton.disabled = false;
  reactionButton.className = "reaction-button is-waiting";
  reactionButton.textContent = "ESPERÁ LAS LUCES";
  reactionTime.textContent = "---.---";
  reactionStatus.textContent = "SI SALÍS ANTES, ES FALSA LARGADA";
  reactionResult.hidden = true;
  startLights.forEach((light) => light.classList.remove("is-on"));

  startLights.forEach((light, index) => {
    const lightTimer = window.setTimeout(() => light.classList.add("is-on"), index * 280);
    reactionTimers.push(lightTimer);
  });

  const lightsOutDelay = startLights.length * 280 + 650 + Math.random() * 1200;
  const lightsOutTimer = window.setTimeout(() => {
    startLights.forEach((light) => light.classList.remove("is-on"));
    gameState.reactionState = "go";
    gameState.reactionReadyAt = performance.now();
    reactionButton.className = "reaction-button is-go";
    reactionButton.textContent = "¡SALÍ!";
    reactionStatus.textContent = "LAS LUCES SE APAGARON";
  }, lightsOutDelay);
  reactionTimers.push(lightsOutTimer);
}

function reactionPerformanceLabel(milliseconds) {
  if (milliseconds <= 200) return "REFLEJO EXCEPCIONAL";
  if (milliseconds <= 300) return "MUY BUENA LARGADA";
  if (milliseconds <= 450) return "REACCIÓN COMPETITIVA";
  if (milliseconds <= 650) return "SALIDA LENTA";
  return "PERDISTE TIEMPO EN LA LARGADA";
}

function currentSeasonInteraction() {
  return gameState.seasonInteractionPlan[gameState.seasonInteractionIndex] ?? null;
}

function decorateSkillResult(result) {
  if (currentSeasonInteraction()?.type !== "special" || !gameState.currentPrestigeEvent) return result;
  const event = gameState.currentPrestigeEvent;
  const won = result.score >= 7.5 && result.positions >= 0 && !result.incident;
  const fameReward = won ? 6 : 1;
  const valueReward = won ? (["monaco", "lemans", "indy500"].includes(event.id) ? 150000 : 100000) : 0;
  gameState.fame = clampValue(gameState.fame + fameReward, 0, 100);
  gameState.value += valueReward;
  const prestigeResult = {
    eventId: event.id,
    name: event.name,
    kind: event.kind,
    won,
    gameId: result.type,
    score: result.score,
    year: gameState.currentYear,
    teamId: gameState.selectedTeam,
    fameReward,
    valueReward
  };
  gameState.seasonPrestigeResult = prestigeResult;
  gameState.prestigeHistory.push(prestigeResult);
  if (won) prestigeResult.crownMilestone = evaluateEventCrown(event.id);
  return {
    ...result,
    prestige: prestigeResult,
    label: won ? `Victoria en ${event.name}` : `${event.name}: objetivo incompleto`,
    copy: `${result.copy} ${won ? `Ganaste ${event.name}, sumaste ${fameReward} de fama y ${formatMoney(valueReward)} de valor.` : `La participación sumó ${fameReward} de fama, pero la victoria quedó pendiente.`}`
  };
}

function finishReactionTest(falseStart = false) {
  if (!["lighting", "go"].includes(gameState.reactionState)) return;
  clearReactionSequence();
  startLights.forEach((light) => light.classList.remove("is-on"));
  gameState.reactionFalseStart = falseStart;
  gameState.reactionTimeMs = falseStart ? null : Math.round(performance.now() - gameState.reactionReadyAt);
  gameState.reactionState = "complete";
  reactionButton.disabled = true;
  reactionButton.className = "reaction-button is-complete";
  reactionButton.textContent = "PRUEBA COMPLETADA";

  if (falseStart) {
    reactionTime.textContent = "FALSA";
    reactionStatus.textContent = "TE ADELANTASTE AL APAGADO";
    reactionResultTitle.textContent = "La ansiedad te ganó";
    reactionResultCopy.textContent = "Moviste el kart antes de que se apagaran las luces. La reacción fue rápida, pero la largada queda penalizada.";
  } else {
    reactionTime.textContent = `${(gameState.reactionTimeMs / 1000).toFixed(3)} s`;
    reactionStatus.textContent = reactionPerformanceLabel(gameState.reactionTimeMs);
    reactionResultTitle.textContent = reactionPerformanceLabel(gameState.reactionTimeMs);
    reactionResultCopy.textContent = `Reaccionaste en ${(gameState.reactionTimeMs / 1000).toFixed(3)} segundos con una estrategia ${gameState.startStrategy === "attack" ? "agresiva" : "segura"}.`;
  }

  const positions = falseStart ? -3 : reactionPositionsGained();
  const score = falseStart ? 2.5 : clampValue(10 - gameState.reactionTimeMs / 95 + (gameState.startStrategy === "attack" ? 0.4 : 0), 3, 10);
  gameState.skillResult = decorateSkillResult({
    type: "reaction",
    score,
    positions,
    incident: falseStart,
    label: falseStart ? "Falsa largada" : `Reacción de ${(gameState.reactionTimeMs / 1000).toFixed(3)} s`,
    copy: reactionResultCopy.textContent
  });
  reactionResultTitle.textContent = gameState.skillResult.label;
  reactionResultCopy.textContent = gameState.skillResult.copy;

  showSummaryButton.textContent = nextInteractionLabel();
  reactionResult.hidden = false;
  reactionResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function handleReactionButton() {
  if (gameState.reactionState === "idle") {
    startReactionSequence();
    return;
  }
  if (gameState.reactionState === "lighting") {
    finishReactionTest(true);
    return;
  }
  if (gameState.reactionState === "go") finishReactionTest(false);
}

function skillResultMarkup(title, copy) {
  return `<span>PRUEBA COMPLETADA</span><strong>${title}</strong><p>${copy}</p><button class="event-continue-button" type="button" data-continue-season>${nextInteractionLabel()}</button>`;
}

function finishSkillGame(result, container) {
  clearReactionSequence();
  gameState.skillResult = decorateSkillResult(result);
  container.innerHTML = skillResultMarkup(gameState.skillResult.label, gameState.skillResult.copy);
  container.hidden = false;
  container.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function brakingTargetWidth(consistency = gameState.stats.consistency, form = gameState.form) {
  return clampValue(12 + consistency * 0.16 + form * 1.1, 12, 30);
}

function brakingOutcome(cursor, targetStart, targetWidth, speed = gameState.stats.speed) {
  const targetEnd = targetStart + targetWidth;
  const targetCenter = targetStart + targetWidth / 2;
  const centerDistance = Math.abs(cursor - targetCenter);
  const inside = cursor >= targetStart && cursor <= targetEnd;
  const near = centerDistance <= targetWidth / 2 + 6;
  const accuracy = inside ? clampValue(1 - centerDistance / (targetWidth / 2), 0, 1) : 0;
  const speedPotential = clampValue((speed - 50) / 22, -0.8, 1.8);
  const score = inside
    ? clampValue(7.2 + accuracy * 2.6 + speedPotential * 0.15, 3, 10)
    : near
      ? clampValue(5.2 + speedPotential * 0.1, 3, 7)
      : clampValue(2.8 + speedPotential * 0.08, 2, 5);
  const positions = inside
    ? clampValue(Math.round(1 + accuracy * 2 + Math.max(0, speedPotential)), 1, 4)
    : near ? 0 : -1;
  const label = inside
    ? accuracy >= 0.78 ? "Frenada perfecta" : "Punto de frenada"
    : near ? "Pasaste rozando" : "Bloqueaste los neumáticos";
  return { inside, near, accuracy, score, positions, label, centerDistance };
}

function positionBrakingElements() {
  const state = gameState.brakingState;
  brakingTarget.style.left = `${state.targetStart}%`;
  brakingTarget.style.width = `${state.targetWidth}%`;
  brakingCursor.style.left = `${state.cursor}%`;
}

function resetBrakingGame() {
  const targetWidth = brakingTargetWidth();
  const targetStart = 18 + Math.random() * (64 - targetWidth);
  gameState.brakingState = {
    running: false,
    completed: false,
    cursor: 2,
    direction: 1,
    targetStart,
    targetWidth
  };
  brakingZoneReadout.textContent = `${Math.round(targetWidth)}%`;
  brakingStatus.textContent = "Iniciá la medición y preparate para frenar.";
  brakingButton.disabled = false;
  brakingButton.className = "reaction-button braking-button";
  brakingButton.textContent = "INICIAR MEDICIÓN";
  brakingResult.hidden = true;
  positionBrakingElements();
}

function startBrakingGame() {
  const state = gameState.brakingState;
  if (!state || state.running || state.completed) return;
  state.running = true;
  brakingButton.className = "reaction-button braking-button is-braking";
  brakingButton.textContent = "FRENAR";
  brakingStatus.textContent = "FRENÁ CUANDO EL MARCADOR ESTÉ SOBRE LA ZONA VERDE";
  const intervalDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 90 : 16;
  const step = (0.72 + gameState.stats.speed * 0.0045) * (intervalDelay / 16);
  const timerId = window.setInterval(() => {
    state.cursor += step * state.direction;
    if (state.cursor >= 98) {
      state.cursor = 98;
      state.direction = -1;
    } else if (state.cursor <= 2) {
      state.cursor = 2;
      state.direction = 1;
    }
    brakingCursor.style.left = `${state.cursor}%`;
  }, intervalDelay);
  reactionTimers.push(timerId);
}

function finishBrakingGame() {
  const state = gameState.brakingState;
  if (!state?.running) return;
  state.running = false;
  state.completed = true;
  const outcome = brakingOutcome(state.cursor, state.targetStart, state.targetWidth);
  brakingButton.disabled = true;
  brakingButton.className = "reaction-button braking-button is-complete";
  brakingButton.textContent = "FRENADA REGISTRADA";
  brakingStatus.textContent = outcome.inside ? "DENTRO DE LA ZONA ÓPTIMA" : outcome.near ? "QUEDASTE AL BORDE" : "FUERA DE LA ZONA ÓPTIMA";
  const distanceCopy = outcome.inside
    ? `Frenaste dentro de la ventana ideal, a ${outcome.centerDistance.toFixed(1)} puntos del centro.`
    : `Frenaste a ${outcome.centerDistance.toFixed(1)} puntos del centro de la ventana ideal.`;
  finishSkillGame({
    type: "braking",
    score: outcome.score,
    positions: outcome.positions,
    incident: false,
    label: outcome.label,
    copy: `${distanceCopy} La consistencia y la forma definieron una zona óptima de ${Math.round(state.targetWidth)}%.`
  }, brakingResult);
}

function handleBrakingButton() {
  if (!gameState.brakingState?.running) startBrakingGame();
  else finishBrakingGame();
}

function positionEnduroVehicles() {
  const state = gameState.enduroState;
  enduroPlayer.style.left = `${state.playerLane * 33.333 + 16.667}%`;
  enduroRival.style.left = `${state.rivalLane * 33.333 + 16.667}%`;
}

function resetEnduroGame() {
  gameState.enduroState = { running: false, time: 20, overtakes: 0, collisions: 0, playerLane: 1, rivalLane: Math.floor(Math.random() * 3) };
  enduroTime.textContent = "20";
  enduroScore.textContent = "0/12";
  enduroStatus.textContent = "Cambiá de carril para pasar el kart que aparece adelante.";
  enduroResult.hidden = true;
  enduroStartButton.disabled = false;
  enduroStartButton.textContent = "INICIAR ENDURANCE";
  enduroControls.forEach((button) => { button.disabled = true; });
  positionEnduroVehicles();
}

function finishEnduroGame() {
  const state = gameState.enduroState;
  if (!state?.running) return;
  state.running = false;
  enduroControls.forEach((button) => { button.disabled = true; });
  enduroStartButton.disabled = true;
  const successRatio = state.overtakes / 12;
  const score = clampValue(3.5 + successRatio * 6 - state.collisions * 0.75, 2, 10);
  const positions = clampValue(Math.round(state.overtakes / 3) - state.collisions, -2, 4);
  const label = state.overtakes >= 12 ? "Tráfico superado" : state.overtakes >= 8 ? "Buen avance" : "Faltó ritmo en tráfico";
  finishSkillGame({ type: "enduro", score, positions, incident: state.collisions > 1, label, copy: `Completaste ${state.overtakes} adelantamientos y tuviste ${state.collisions} ${state.collisions === 1 ? "contacto" : "contactos"}.` }, enduroResult);
}

function startEnduroGame() {
  const state = gameState.enduroState;
  if (!state || state.running) return;
  state.running = true;
  enduroStartButton.disabled = true;
  enduroStartButton.textContent = "PRUEBA EN CURSO";
  enduroControls.forEach((button) => { button.disabled = false; });
  const timerId = window.setInterval(() => {
    state.time -= 1;
    enduroTime.textContent = state.time;
    if (state.time <= 0 || state.overtakes >= 12) {
      window.clearInterval(timerId);
      finishEnduroGame();
    }
  }, 1000);
  reactionTimers.push(timerId);
}

function chooseEnduroLane(lane) {
  const state = gameState.enduroState;
  if (!state?.running) return;
  state.playerLane = lane;
  if (lane === state.rivalLane) {
    state.collisions += 1;
    state.time = Math.max(0, state.time - 2);
    enduroRoad.classList.add("is-collision");
    enduroStatus.textContent = "TOQUE: PERDISTE DOS SEGUNDOS";
    const timerId = window.setTimeout(() => enduroRoad.classList.remove("is-collision"), 260);
    reactionTimers.push(timerId);
  } else {
    state.overtakes += 1;
    enduroStatus.textContent = "ADELANTAMIENTO LIMPIO";
  }
  state.rivalLane = Math.floor(Math.random() * 3);
  enduroScore.textContent = `${state.overtakes}/12`;
  positionEnduroVehicles();
  if (state.overtakes >= 12) finishEnduroGame();
}

function resetSimonGame() {
  gameState.simonState = { running: false, accepting: false, sequence: [], inputIndex: 0, round: 0, mistakes: 0 };
  simonPads.forEach((pad) => { pad.disabled = true; pad.classList.remove("is-active"); });
  simonStatus.textContent = "Memorizá la secuencia de señales del ingeniero.";
  simonStartButton.disabled = false;
  simonStartButton.textContent = "MOSTRAR SECUENCIA";
  simonResult.hidden = true;
}

function lightSimonPad(index, delay) {
  const showTimer = window.setTimeout(() => simonPads[index].classList.add("is-active"), delay);
  const hideTimer = window.setTimeout(() => simonPads[index].classList.remove("is-active"), delay + 320);
  reactionTimers.push(showTimer, hideTimer);
}

function showSimonSequence() {
  const state = gameState.simonState;
  state.accepting = false;
  simonPads.forEach((pad) => { pad.disabled = true; });
  simonStatus.textContent = `RONDA ${state.round + 1}: MIRÁ LAS SEÑALES`;
  state.sequence.forEach((padIndex, index) => lightSimonPad(padIndex, 250 + index * 520));
  const readyTimer = window.setTimeout(() => {
    state.accepting = true;
    state.inputIndex = 0;
    simonPads.forEach((pad) => { pad.disabled = false; });
    simonStatus.textContent = "AHORA REPETÍ LA SECUENCIA";
  }, 350 + state.sequence.length * 520);
  reactionTimers.push(readyTimer);
}

function startSimonGame() {
  const state = gameState.simonState;
  if (!state || state.running) return;
  state.running = true;
  state.sequence = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)];
  simonStartButton.disabled = true;
  simonStartButton.textContent = "SECUENCIA EN CURSO";
  showSimonSequence();
}

function finishSimonGame(completed) {
  const state = gameState.simonState;
  state.running = false;
  state.accepting = false;
  simonPads.forEach((pad) => { pad.disabled = true; });
  const score = clampValue(4 + state.round * 1.5 - state.mistakes, 2, 10);
  const positions = clampValue(state.round - state.mistakes, -2, 4);
  finishSkillGame({ type: "simon", score, positions, incident: false, label: completed ? "Radio perfecta" : "Se cortó la secuencia", copy: `Completaste ${state.round} de 4 rondas con ${state.mistakes} ${state.mistakes === 1 ? "error" : "errores"}.` }, simonResult);
}

function pressSimonPad(index) {
  const state = gameState.simonState;
  if (!state?.accepting) return;
  const pad = simonPads[index];
  pad.classList.add("is-active");
  const timerId = window.setTimeout(() => pad.classList.remove("is-active"), 180);
  reactionTimers.push(timerId);
  if (index !== state.sequence[state.inputIndex]) {
    state.mistakes += 1;
    finishSimonGame(false);
    return;
  }
  state.inputIndex += 1;
  if (state.inputIndex < state.sequence.length) return;
  state.round += 1;
  if (state.round >= 4) {
    finishSimonGame(true);
    return;
  }
  state.sequence.push(Math.floor(Math.random() * 4));
  const nextTimer = window.setTimeout(showSimonSequence, 650);
  reactionTimers.push(nextTimer);
}

const memorySymbols = ["NEUMÁTICO", "CASCO", "RADIO", "VOLANTE", "BANDERA", "GUANTE"];

function resetMemoryGame() {
  gameState.memoryState = { running: false, first: null, lock: false, pairs: 0, attempts: 0 };
  memoryGrid.innerHTML = "";
  memoryPairs.textContent = "0/6";
  memoryAttempts.textContent = "0";
  memoryStatus.textContent = "Encontrá las seis parejas antes de agotar los intentos.";
  memoryStartButton.disabled = false;
  memoryStartButton.textContent = "MEZCLAR Y EMPEZAR";
  memoryResult.hidden = true;
}

function finishMemoryGame(completed) {
  const state = gameState.memoryState;
  state.running = false;
  memoryGrid.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  const score = clampValue(4 + state.pairs * 0.9 - Math.max(0, state.attempts - 8) * 0.25, 2, 10);
  const positions = clampValue(Math.round(state.pairs / 2) - Math.max(0, state.attempts - 10), -2, 4);
  finishSkillGame({ type: "memory", score, positions, incident: false, label: completed ? "Box memorizado" : "Se agotaron los intentos", copy: `Encontraste ${state.pairs} parejas en ${state.attempts} intentos.` }, memoryResult);
}

function startMemoryGame() {
  const state = gameState.memoryState;
  if (!state || state.running) return;
  state.running = true;
  const cards = shuffled(memorySymbols.flatMap((symbol, pairIndex) => [
    { id: `${pairIndex}-a`, pair: pairIndex, symbol },
    { id: `${pairIndex}-b`, pair: pairIndex, symbol }
  ]));
  memoryGrid.innerHTML = cards.map((card) => `<button type="button" data-memory-id="${card.id}" data-memory-pair="${card.pair}" aria-label="Carta oculta"><span>${card.symbol}</span><b>?</b></button>`).join("");
  memoryStartButton.disabled = true;
  memoryStartButton.textContent = "MEMOTEST EN CURSO";
}

function flipMemoryCard(button) {
  const state = gameState.memoryState;
  if (!state?.running || state.lock || button.classList.contains("is-matched") || button === state.first) return;
  button.classList.add("is-visible");
  button.setAttribute("aria-label", button.querySelector("span").textContent);
  if (!state.first) {
    state.first = button;
    return;
  }
  state.attempts += 1;
  memoryAttempts.textContent = state.attempts;
  if (state.first.dataset.memoryPair === button.dataset.memoryPair) {
    state.first.classList.add("is-matched");
    button.classList.add("is-matched");
    state.first = null;
    state.pairs += 1;
    memoryPairs.textContent = `${state.pairs}/6`;
    memoryStatus.textContent = "PAREJA ENCONTRADA";
    if (state.pairs >= 6) finishMemoryGame(true);
  } else {
    state.lock = true;
    memoryStatus.textContent = "NO COINCIDEN";
    const first = state.first;
    const timerId = window.setTimeout(() => {
      first.classList.remove("is-visible");
      button.classList.remove("is-visible");
      first.setAttribute("aria-label", "Carta oculta");
      button.setAttribute("aria-label", "Carta oculta");
      state.first = null;
      state.lock = false;
      if (state.attempts >= 12) finishMemoryGame(false);
    }, 650);
    reactionTimers.push(timerId);
  }
}

const challengeGameConfigs = {
  shifting: { category: "CAJA DE CAMBIOS", accent: "#f2b632", counter: "0/3 CAMBIOS", status: "Clavá tres cambios dentro de la franja verde.", start: "ENCENDER EL MOTOR" },
  pitstop: { category: "TRABAJO EN BOXES", accent: "#36a2d8", counter: "4 RUEDAS", status: "Memorizá el orden indicado y tocá las ruedas sin equivocarte.", start: "MOSTRAR ORDEN" },
  racingline: { category: "LECTURA DE PISTA", accent: "#9b72e8", counter: "0/3 CURVAS", status: "Cada curva pide una solución distinta. Elegí la trazada correcta.", start: "ABRIR LA VUELTA" },
  tires: { category: "GESTIÓN DE NEUMÁTICOS", accent: "#42c66a", counter: "VUELTA 0/5", status: "Mantené la temperatura entre 88 y 104 grados durante cinco vueltas.", start: "EMPEZAR STINT" },
  slipstream: { category: "ATAQUE EN REBUFO", accent: "#e10600", counter: "UN INTENTO", status: "Cargá el ataque y soltalo dentro de la ventana verde.", start: "CARGAR ATAQUE" },
  balance: { category: "CONTROL DEL KART", accent: "#e56b3f", counter: "0/8 CORRECCIONES", status: "Corregí el volante hacia el lado que marca la pantalla.", start: "SOLTAR EL KART" },
  telemetry: { category: "ANÁLISIS DE DATOS", accent: "#49b7d9", counter: "0/3 PANELES", status: "Encontrá la lectura que no coincide con las demás.", start: "ABRIR TELEMETRÍA" }
};

const racingLineScenarios = [
  { title: "HORQUILLA LENTA", copy: "Necesitás tracción para la recta siguiente.", answer: "late", options: [["early", "ÁPICE TEMPRANO"], ["late", "ÁPICE TARDÍO"], ["outside", "TODO POR AFUERA"]] },
  { title: "CURVÓN RÁPIDO", copy: "El auto está estable y la salida es ancha.", answer: "classic", options: [["inside", "PEGARTE ADENTRO"], ["classic", "AFUERA · ADENTRO · AFUERA"], ["brake", "FRENAR EN EL ÁPICE"]] },
  { title: "PISTA MOJADA", copy: "La línea engomada tiene menos adherencia.", answer: "wet", options: [["dry", "LÍNEA NORMAL"], ["wet", "ABRIR LA TRAZADA"], ["attack", "ATACAR EL PIANO"]] },
  { title: "DOBLE CURVA", copy: "La segunda salida define toda la secuencia.", answer: "sacrifice", options: [["first", "PRIORIZAR LA PRIMERA"], ["sacrifice", "SACRIFICAR LA PRIMERA"], ["middle", "QUEDARTE EN EL MEDIO"]] }
];

function resetChallengeGame(gameId) {
  const config = challengeGameConfigs[gameId];
  gameState.challengeState = { gameId, running: false, completed: false };
  challengeGamePanel.style.setProperty("--challenge-accent", config.accent);
  challengeCategory.textContent = config.category;
  challengeCounter.textContent = config.counter;
  challengeStatus.textContent = config.status;
  challengeStartButton.hidden = false;
  challengeStartButton.disabled = false;
  challengeStartButton.className = "reaction-button challenge-start";
  challengeStartButton.textContent = config.start;
  challengeResult.hidden = true;
  challengeArena.innerHTML = `<div class="challenge-readout"><span>${config.category}</span><strong>LISTO</strong><small>${config.status}</small></div>`;
}

function challengeMeterMarkup(targetStart, targetWidth, cursor = 2, leftLabel = "MUY PRONTO", rightLabel = "MUY TARDE") {
  return `<div class="challenge-meter-wrap"><div class="challenge-meter"><span class="challenge-meter__zone" style="left:${targetStart}%;width:${targetWidth}%"></span><i class="challenge-meter__cursor" data-challenge-cursor style="left:${cursor}%"></i></div><div class="challenge-meter-labels"><span>${leftLabel}</span><span>ZONA ÓPTIMA</span><span>${rightLabel}</span></div></div>`;
}

function startChallengeTimingRound() {
  const state = gameState.challengeState;
  clearReactionSequence();
  state.running = true;
  state.cursor = 2;
  state.direction = 1;
  state.targetWidth = state.gameId === "shifting" ? clampValue(14 + gameState.stats.consistency * 0.1, 15, 24) : clampValue(13 + gameState.stats.pace * 0.11, 15, 25);
  state.targetStart = Math.min(96 - state.targetWidth, state.gameId === "shifting" ? 62 + Math.random() * 12 : 70 + Math.random() * 7);
  challengeArena.innerHTML = challengeMeterMarkup(state.targetStart, state.targetWidth, state.cursor, state.gameId === "shifting" ? "BAJAS RPM" : "SIN IMPULSO", state.gameId === "shifting" ? "CORTE" : "CONTACTO");
  challengeStartButton.className = "reaction-button challenge-start is-running";
  challengeStartButton.textContent = state.gameId === "shifting" ? "CAMBIAR" : "SOLTAR ATAQUE";
  challengeStatus.textContent = state.gameId === "shifting" ? "CAMBIÁ DENTRO DE LA ZONA VERDE" : "SOLTÁ EL REBUFO DENTRO DE LA ZONA VERDE";
  const cursor = challengeArena.querySelector("[data-challenge-cursor]");
  const intervalDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 80 : 16;
  const step = (0.9 + gameState.stats.speed * 0.005) * (intervalDelay / 16);
  const timerId = window.setInterval(() => {
    state.cursor += step * state.direction;
    if (state.cursor >= 98) { state.cursor = 98; state.direction = -1; }
    if (state.cursor <= 2) { state.cursor = 2; state.direction = 1; }
    cursor.style.left = `${state.cursor}%`;
  }, intervalDelay);
  reactionTimers.push(timerId);
}

function finishChallengeGame(score, positions, label, copy, incident = false) {
  const state = gameState.challengeState;
  state.running = false;
  state.completed = true;
  challengeStartButton.hidden = true;
  challengeArena.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  finishSkillGame({ type: state.gameId, score: clampValue(score, 2, 10), positions: clampValue(positions, -2, 4), incident, label, copy }, challengeResult);
}

function stopChallengeTimingRound() {
  const state = gameState.challengeState;
  if (!state?.running) return;
  clearReactionSequence();
  state.running = false;
  const center = state.targetStart + state.targetWidth / 2;
  const distance = Math.abs(state.cursor - center);
  const inside = state.cursor >= state.targetStart && state.cursor <= state.targetStart + state.targetWidth;
  const accuracy = inside ? clampValue(1 - distance / (state.targetWidth / 2), 0, 1) : 0;
  if (state.gameId === "slipstream") {
    const score = inside ? 7 + accuracy * 3 : distance < 18 ? 5 : 2.8;
    finishChallengeGame(score, inside ? 1 + Math.round(accuracy * 2) : distance < 18 ? 0 : -1, inside ? "Ataque bien lanzado" : "Perdiste el rebufo", inside ? "Saliste del rebufo con espacio para completar la maniobra." : "Soltaste el ataque fuera de la ventana y no pudiste completar el adelantamiento.");
    return;
  }
  state.round += 1;
  state.totalAccuracy += accuracy;
  state.misses += inside ? 0 : 1;
  challengeCounter.textContent = `${state.round}/3 CAMBIOS`;
  if (state.round >= 3) {
    const average = state.totalAccuracy / 3;
    finishChallengeGame(5.2 + average * 4.8 - state.misses * 0.7, Math.round(average * 4) - state.misses, state.misses ? "Caja castigada" : "Cambios limpios", `Completaste los tres cambios con ${state.misses} ${state.misses === 1 ? "error" : "errores"}.`);
    return;
  }
  challengeStatus.textContent = inside ? "CAMBIO LIMPIO · PREPARÁ EL SIGUIENTE" : "FUERA DE RÉGIMEN · TODAVÍA QUEDAN CAMBIOS";
  const nextTimer = window.setTimeout(startChallengeTimingRound, 650);
  reactionTimers.push(nextTimer);
}

function renderPitstopChallenge() {
  const state = gameState.challengeState;
  challengeCounter.textContent = `${state.index}/4 RUEDAS`;
  challengeArena.innerHTML = `<div><div class="challenge-sequence">${state.order.map((wheel, index) => `<b class="${index < state.index ? "is-done" : ""}">${index + 1}. ${wheel}</b>`).join("")}</div><div class="challenge-grid challenge-grid--four">${["DI", "DD", "TI", "TD"].map((wheel) => `<button class="challenge-choice" type="button" data-challenge-action="pitstop" data-value="${wheel}">${wheel}</button>`).join("")}</div></div>`;
}

function renderRacingLineChallenge() {
  const state = gameState.challengeState;
  const scenario = state.scenarios[state.round];
  challengeCounter.textContent = `${state.round}/3 CURVAS`;
  challengeArena.innerHTML = `<div><div class="challenge-readout"><span>CURVA ${state.round + 1}</span><strong>${scenario.title}</strong><small>${scenario.copy}</small></div><div class="challenge-grid challenge-grid--three">${scenario.options.map(([value, label]) => `<button class="challenge-choice" type="button" data-challenge-action="racingline" data-value="${value}">${label}</button>`).join("")}</div></div>`;
}

function renderTireChallenge() {
  const state = gameState.challengeState;
  challengeCounter.textContent = `VUELTA ${state.round}/5`;
  challengeArena.innerHTML = `<div><div class="challenge-readout"><span>TEMPERATURA ACTUAL</span><strong class="challenge-temperature">${Math.round(state.temperature)}°</strong><small>Ventana ideal: 88°–104°</small></div><div class="challenge-grid challenge-grid--three"><button class="challenge-choice" type="button" data-challenge-action="tires" data-value="-4">CONSERVAR</button><button class="challenge-choice" type="button" data-challenge-action="tires" data-value="1">MANTENER</button><button class="challenge-choice" type="button" data-challenge-action="tires" data-value="6">ATACAR</button></div></div>`;
}

function renderBalanceChallenge() {
  const state = gameState.challengeState;
  const direction = state.sequence[state.index];
  challengeCounter.textContent = `${state.index}/8 CORRECCIONES`;
  challengeArena.innerHTML = `<div><div class="challenge-readout"><span>EL KART SE CRUZA</span><strong>${direction === "left" ? "IZQUIERDA" : "DERECHA"}</strong><small>Corregí hacia el lado indicado</small></div><div class="challenge-grid"><button class="challenge-choice" type="button" data-challenge-action="balance" data-value="left">IZQUIERDA</button><button class="challenge-choice" type="button" data-challenge-action="balance" data-value="right">DERECHA</button></div></div>`;
}

function renderTelemetryChallenge() {
  const state = gameState.challengeState;
  const base = 84 + Math.floor(Math.random() * 8);
  const anomalyIndex = Math.floor(Math.random() * 12);
  state.anomalyIndex = anomalyIndex;
  challengeCounter.textContent = `${state.round}/3 PANELES`;
  challengeArena.innerHTML = `<div><div class="challenge-readout"><span>PANEL ${state.round + 1}</span><strong>BUSCÁ EL DATO DISTINTO</strong><small>Una lectura se aleja del patrón normal.</small></div><div class="challenge-grid challenge-grid--four">${Array.from({ length: 12 }, (_, index) => `<button class="challenge-choice telemetry-cell" type="button" data-challenge-action="telemetry" data-value="${index}">${index === anomalyIndex ? base + 9 : base + (index % 3 === 0 ? 1 : 0)}</button>`).join("")}</div></div>`;
}

function startChallengeGame() {
  const state = gameState.challengeState;
  if (!state || state.running || state.completed) return;
  if (state.gameId === "shifting") {
    Object.assign(state, { round: 0, totalAccuracy: 0, misses: 0 });
    startChallengeTimingRound();
    return;
  }
  if (state.gameId === "slipstream") {
    startChallengeTimingRound();
    return;
  }
  state.running = true;
  challengeStartButton.hidden = true;
  if (state.gameId === "pitstop") {
    Object.assign(state, { order: shuffled(["DI", "DD", "TI", "TD"]), index: 0, mistakes: 0, startedAt: performance.now() });
    renderPitstopChallenge();
  } else if (state.gameId === "racingline") {
    Object.assign(state, { scenarios: shuffled(racingLineScenarios).slice(0, 3), round: 0, correct: 0 });
    renderRacingLineChallenge();
  } else if (state.gameId === "tires") {
    Object.assign(state, { round: 0, temperature: 94, idealLaps: 0 });
    renderTireChallenge();
  } else if (state.gameId === "balance") {
    Object.assign(state, { sequence: Array.from({ length: 8 }, () => Math.random() < 0.5 ? "left" : "right"), index: 0, mistakes: 0 });
    renderBalanceChallenge();
  } else if (state.gameId === "telemetry") {
    Object.assign(state, { round: 0, correct: 0 });
    renderTelemetryChallenge();
  }
}

function handleChallengeAction(action, value) {
  const state = gameState.challengeState;
  if (!state?.running || state.completed) return;
  if (action === "pitstop") {
    if (value === state.order[state.index]) state.index += 1;
    else state.mistakes += 1;
    if (state.index >= 4) {
      const seconds = Math.max(0.1, (performance.now() - state.startedAt) / 1000);
      finishChallengeGame(9.5 - state.mistakes * 1.4 - Math.max(0, seconds - 5) * 0.25, 3 - state.mistakes, state.mistakes ? "Parada con demoras" : "Parada limpia", `Cambiaste las cuatro ruedas en ${seconds.toFixed(1)} segundos con ${state.mistakes} ${state.mistakes === 1 ? "error" : "errores"}.`);
    } else renderPitstopChallenge();
    return;
  }
  if (action === "racingline") {
    const scenario = state.scenarios[state.round];
    if (value === scenario.answer) state.correct += 1;
    state.round += 1;
    if (state.round >= 3) finishChallengeGame(4 + state.correct * 2, state.correct - 1, state.correct === 3 ? "Lectura perfecta" : "Trazada irregular", `Resolviste correctamente ${state.correct} de 3 curvas.`);
    else renderRacingLineChallenge();
    return;
  }
  if (action === "tires") {
    state.temperature += Number(value) + (Math.random() * 2 - 1);
    state.round += 1;
    if (state.temperature >= 88 && state.temperature <= 104) state.idealLaps += 1;
    if (state.round >= 5) finishChallengeGame(3.5 + state.idealLaps * 1.3, state.idealLaps - 2, state.idealLaps >= 4 ? "Gomas en ventana" : "Stint fuera de temperatura", `Mantuviste los neumáticos en la ventana ideal durante ${state.idealLaps} de 5 vueltas.`);
    else renderTireChallenge();
    return;
  }
  if (action === "balance") {
    if (value !== state.sequence[state.index]) state.mistakes += 1;
    state.index += 1;
    if (state.index >= 8) finishChallengeGame(9.5 - state.mistakes * 1.4, 3 - state.mistakes, state.mistakes <= 1 ? "Kart controlado" : "Corrección tardía", `Completaste ocho correcciones con ${state.mistakes} ${state.mistakes === 1 ? "error" : "errores"}.`, state.mistakes >= 4);
    else renderBalanceChallenge();
    return;
  }
  if (action === "telemetry") {
    if (Number(value) === state.anomalyIndex) state.correct += 1;
    state.round += 1;
    if (state.round >= 3) finishChallengeGame(4 + state.correct * 2, state.correct - 1, state.correct === 3 ? "Diagnóstico preciso" : "Datos incompletos", `Detectaste ${state.correct} de 3 anomalías de telemetría.`);
    else renderTelemetryChallenge();
  }
}

function handleChallengeStart() {
  const state = gameState.challengeState;
  if (state?.running && ["shifting", "slipstream"].includes(state.gameId)) stopChallengeTimingRound();
  else startChallengeGame();
}

function reactionPositionsGained() {
  if (gameState.reactionFalseStart) return -3;
  const milliseconds = gameState.reactionTimeMs;
  const reactionGain = milliseconds <= 200 ? 4 : milliseconds <= 300 ? 3 : milliseconds <= 450 ? 2 : milliseconds <= 650 ? 1 : 0;
  return reactionGain + (gameState.startStrategy === "attack" ? 1 : 0);
}

const externalTrackFactors = [
  { label: "La pista perdió grip con una ráfaga de viento en la primera curva.", score: -0.5, positions: -1 },
  { label: "El mecánico encontró una presión de neumáticos especialmente buena.", score: 0.5, positions: 1 },
  { label: "Un kart lento cerró el hueco justo cuando llegabas a la curva.", score: -0.35, positions: -1 },
  { label: "Una neutralización anuló parte de la ventaja de la largada.", score: 0, positions: 0 },
  { label: "El carril exterior tuvo más adherencia de la esperada.", score: 0.35, positions: 1 }
];

function buildEventSummary() {
  if (gameState.eventSummary) return gameState.eventSummary;
  const card = getCareerCard(gameState.decisionChoice);
  const team = teams[gameState.selectedTeam];
  const completedSkills = gameState.seasonInteractionResults.filter((item) => item.type === "skill").map((item) => item.result);
  const skill = completedSkills.length ? {
    type: completedSkills.length === 1 ? completedSkills[0].type : "combined",
    score: completedSkills.reduce((total, item) => total + item.score, 0) / completedSkills.length,
    positions: clampValue(completedSkills.reduce((total, item) => total + item.positions, 0), -4, 6),
    incident: completedSkills.some((item) => item.incident),
    label: completedSkills.length === 1 ? completedSkills[0].label : `${completedSkills.length} pruebas completadas`,
    copy: completedSkills.map((item) => `${item.label}: ${item.copy}`).join(" ")
  } : { type: "none", score: 5, positions: 0, incident: false, label: "Sin prueba de pista", copy: "Esta temporada tuvo un único momento fuera de pista." };
  const externalFactor = randomItem(externalTrackFactors);
  const averageStat = Object.values(gameState.stats).reduce((total, value) => total + value, 0) / 5;
  const startPosition = clampValue(Math.round(13 - (team.pace - 50) / 4 - (gameState.stats.speed - 50) / 6), 2, 12);
  const gained = skill.positions;
  const finishPosition = clampValue(startPosition - gained - externalFactor.positions, 1, 12);
  const incidentChance = (completedSkills.some((item) => item.type === "reaction") && gameState.startStrategy === "attack" ? 0.14 : 0.04)
    + (100 - gameState.stats.consistency) * 0.001
    + gameState.seasonCrashRiskBonus / 100;
  const incident = skill.incident || Math.random() < incidentChance;
  const victory = finishPosition === 1 && !incident;
  const incidentCost = incident ? Math.round((6000 + Math.random() * 7000) / 1000) * 1000 : 0;
  if (incidentCost) gameState.budget = Math.max(0, gameState.budget - incidentCost);

  const skillBonus = clampValue((skill.score - 5) * 0.24, -1, 1.5);
  const rarityBonus = card.rarity === "legendary" ? 0.8 : card.rarity === "rare" ? 0.5 : 0.3;
  const incidentPenalty = incident ? 1.4 : 0;
  const earlierCrashPenalty = gameState.decisionOutcome.crashed ? 1.2 : 0;
  const score = clampValue(
    averageStat / 12 + skillBonus + rarityBonus + Math.max(-0.5, gained * 0.18) + externalFactor.score - incidentPenalty - earlierCrashPenalty,
    1,
    10
  );

  if (skill.incident) gameState.form = clampValue(gameState.form - 1, -5, 5);
  else if (skill.score >= 8) {
    gameState.form = clampValue(gameState.form + 1, -5, 5);
    gameState.fame = Math.min(100, gameState.fame + 1);
  }
  if (incident) gameState.form = clampValue(gameState.form - 1, -5, 5);
  if (victory) {
    gameState.form = clampValue(gameState.form + 1, -5, 5);
    gameState.fame = Math.min(100, gameState.fame + 2);
    gameState.value += 25000;
  }

  const headline = victory
    ? "La primera victoria se festeja con champán"
    : skill.incident
    ? "Te ganó la ansiedad"
    : score >= 8
      ? "El box empezó a hablar de vos"
      : score >= 6
        ? "Una jornada que deja buenas señales"
        : "Todavía hay tiempo que encontrar";
  const totalCost = gameState.decisionOutcome.damageCost + incidentCost;
  const summary = { card, skill, skillCount: completedSkills.length, externalFactor, startPosition, finishPosition, gained, incident, incidentCost, totalCost, score, headline, victory };
  gameState.eventSummary = summary;
  updateCareerStats();
  return summary;
}

function showEventSummary() {
  const summary = buildEventSummary();
  const storyOutcomes = gameState.seasonInteractionResults.filter((item) => item.type === "story").map((item) => item.outcome);
  const characterCopy = storyOutcomes.length
    ? storyOutcomes.map((outcome) => `${outcome.optionTitle}: ${outcome.copy}`).join(" ")
    : "No hubo una decisión extraordinaria fuera de pista esta temporada.";
  skillEventStage.hidden = true;
  eventSummaryStage.hidden = false;
  const prestigeResult = gameState.seasonPrestigeResult;
  const eventCrownMilestone = prestigeResult?.crownMilestone;
  motorsportCelebration.hidden = !(summary.victory || prestigeResult?.won);
  gameState.eventStage = "summary";
  eventSummarySeason.textContent = `${gameState.currentYear} · PRETEMPORADA ${gameState.season}`;
  seasonStageLabel.textContent = "INFORME DE TEMPORADA";
  seasonProgressFill.style.width = "88%";
  eventSummaryTitle.textContent = eventCrownMilestone?.title ?? (prestigeResult?.won ? `${prestigeResult.name}: una victoria para la historia` : summary.headline);
  eventSummaryLead.textContent = eventCrownMilestone?.copy ?? (summary.victory
    ? `${driverSurname()} ganó la prueba y sube por primera vez a lo más alto. La celebración es del equipo; la nota sigue considerando todo el fin de semana.`
    : `${driverSurname()} cerró la jornada desde el puesto ${summary.finishPosition}. La nota combina los momentos de la temporada y lo que ocurrió fuera de tu control.`);
  eventSummaryScore.textContent = summary.score.toFixed(1);
  eventSummaryMoney.classList.toggle("is-negative", summary.totalCost > 0);
  eventSummaryMoney.classList.toggle("is-clean", summary.totalCost === 0);
  eventSummaryMoneyCopy.textContent = summary.totalCost
    ? `USD -${new Intl.NumberFormat("es-AR").format(summary.totalCost)} EN REPARACIONES`
    : "SIN GASTOS EXTRAORDINARIOS";

  const skillCopy = `${summary.skill.label}: ${summary.skill.copy} El efecto de pista fue ${summary.gained >= 0 ? `ganar ${summary.gained}` : `perder ${Math.abs(summary.gained)}`} ${Math.abs(summary.gained) === 1 ? "posición" : "posiciones"}.`;
  const damageNotes = [];
  if (gameState.decisionOutcome.crashed) {
    damageNotes.push(`La primera prueba terminó con un golpe de ${formatMoney(gameState.decisionOutcome.damageCost)}.`);
  }
  if (summary.incident) {
    damageNotes.push(`En la largada hubo un toque menor de ${formatMoney(summary.incidentCost)}.`);
  }
  const incidentCopy = damageNotes.length
    ? damageNotes.join(" ")
    : "Completaste los momentos decisivos sin daños adicionales.";
  eventSummaryFacts.innerHTML = `
    ${eventCrownMilestone ? `<article class="is-crown"><i></i><div><span>${eventCrownMilestone.kicker}</span><p><strong>${eventCrownMilestone.title}</strong> · ${eventCrownMilestone.copy}</p></div></article>` : ""}
    ${prestigeResult ? `<article class="${prestigeResult.won ? "is-victory" : "is-external"}"><i></i><div><span>${prestigeResult.kind}</span><p>${prestigeResult.won ? `Ganaste ${prestigeResult.name}. La victoria queda registrada entre los grandes hitos de tu carrera.` : `Competiste en ${prestigeResult.name}, pero la victoria quedó pendiente.`}</p></div></article>` : ""}
    ${summary.victory ? `<article class="is-victory"><i></i><div><span>VICTORIA</span><p>Ganaste la prueba, sumaste 2 puntos de fama y USD 25.000 a tu valor de mercado.</p></div></article>` : ""}
    <article><i></i><div><span>TU DECISIÓN</span><p>${summary.card.title}: ${formatCardEffects(summary.card.effects)} de mejora permanente.${Object.keys(summary.card.permanentPenalties ?? {}).length ? ` Costo permanente: ${formatCardEffects(summary.card.permanentPenalties)}.` : ""}${Object.keys(summary.card.temporaryEffects).length ? ` Efecto temporal: ${formatCardEffects(summary.card.temporaryEffects)}.` : ""}</p></div></article>
    ${summary.skillCount ? `<article><i></i><div><span>TUS PRUEBAS</span><p>${skillCopy}</p></div></article>` : ""}
    <article><i></i><div><span>TU CARÁCTER</span><p>${characterCopy}</p></div></article>
    <article class="is-external"><i></i><div><span>FUERA DE TU CONTROL</span><p>${summary.externalFactor.label}</p></div></article>
    <article class="${summary.incident || gameState.decisionOutcome.crashed ? "is-negative" : "is-positive"}"><i></i><div><span>RESULTADO DEL KART</span><p>${incidentCopy}</p></div></article>
  `;
  eventSummaryStage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function completePreseasonEvent() {
  summaryContinueButton.disabled = true;
  summaryContinueButton.textContent = "CALCULANDO RESULTADOS...";
  runSeasonTransition({
    title: `CERRANDO TEMPORADA ${gameState.currentYear}`,
    copy: "CORRIENDO FECHAS · CALCULANDO PRIMAS · REVISANDO CONTRATOS",
    onComplete: () => {
      finalizeSeasonAndContinue();
    }
  });
}

function updateCareerStats() {
  const effectiveStats = Object.fromEntries(
    Object.entries(gameState.stats).map(([stat, value]) => [stat, clampValue(value + gameState.form, 1, 99)])
  );

  Object.entries(effectiveStats).forEach(([stat, value]) => {
    const displayedValue = visibleStat(value);
    statElements[stat].textContent = displayedValue;
    statElements[stat].title = `Base ${visibleStat(gameState.stats[stat])} · Forma ${gameState.form >= 0 ? "+" : ""}${gameState.form}`;
    const seasonStartValue = gameState.seasonStartStats?.[stat] ?? gameState.stats[stat];
    const seasonalDelta = visibleStat(gameState.stats[stat]) - visibleStat(seasonStartValue);
    const trendElement = statTrendElements[stat];
    trendElement.textContent = seasonalDelta > 0 ? `▲ +${seasonalDelta}` : seasonalDelta < 0 ? `▼ ${seasonalDelta}` : "—";
    trendElement.className = seasonalDelta > 0 ? "is-up" : seasonalDelta < 0 ? "is-down" : "is-flat";
    trendElement.title = `Variación permanente en ${gameState.currentYear}: ${seasonalDelta > 0 ? "+" : ""}${seasonalDelta}. La Forma temporal no se incluye.`;
  });

  const values = Object.values(effectiveStats);
  careerRating.textContent = Math.round(values.reduce((total, value) => total + value, 0) / values.length);
  careerBudget.textContent = formatMoney(gameState.budget);
  careerValue.textContent = formatMoney(gameState.value);
  careerEarned.textContent = formatMoney(gameState.earned);
  careerWins.textContent = gameState.careerResults.wins;
  careerRaces.textContent = gameState.careerResults.races;
  careerTitles.textContent = gameState.careerResults.titles;
  if (gameState.contract) {
    const remaining = gameState.contract.remaining;
    const expiryYear = gameState.currentYear + Math.max(0, remaining - 1);
    const fundingRate = gameState.programId ? developmentPrograms[gameState.programId].fundingRate : 0;
    const netAnnualCost = Math.round(gameState.contract.annualCost * (1 - fundingRate) / 1000) * 1000;
    careerContractLabel.textContent = `${remaining} ${remaining === 1 ? "TEMPORADA" : "TEMPORADAS"} · VENCE EN ${expiryYear}`;
    careerContractTerms.textContent = gameState.contract.salary > 0
      ? `SUELDO ${formatMoney(gameState.contract.salary)} · PRIMA POR VICTORIA ${formatMoney(gameState.contract.winBonus)}`
      : `COSTO NETO ${formatMoney(netAnnualCost)} POR TEMPORADA · PRIMA POR VICTORIA ${formatMoney(gameState.contract.winBonus)}`;
  }
  if (gameState.programId) {
    const program = developmentPrograms[gameState.programId];
    careerProgramLabel.textContent = program.name.toUpperCase();
    careerProgramSupport.textContent = `${Math.round(program.fundingRate * 100)}% DEL ASIENTO + ${formatMoney(program.seasonGrant)} · ${program.type}`;
  } else {
    careerProgramLabel.textContent = "INDEPENDIENTE";
    careerProgramSupport.textContent = "FINANCIACIÓN PROPIA · LIBERTAD TOTAL";
  }
  const eligibility = formulaOneEligibility(gameState.age);
  superlicencePoints.textContent = eligibility.points;
  superlicenceProgress.style.width = `${clampValue(eligibility.points / SUPER_LICENCE_TARGET * 100, 0, 100)}%`;
  superlicenceStatus.classList.toggle("is-eligible", eligibility.eligible);
  if (eligibility.eligible) {
    superlicenceCopy.textContent = "ELEGIBLE PARA FÓRMULA 1 · REQUISITOS DEPORTIVOS CUMPLIDOS";
  } else {
    const missing = [];
    if (!eligibility.pointsReady) missing.push(`FALTAN ${SUPER_LICENCE_TARGET - eligibility.points} PUNTOS`);
    if (!eligibility.experienceReady) missing.push(`${eligibility.singleSeaterSeasons}/2 TEMPORADAS DE MONOPLAZAS`);
    if (!eligibility.ageReady) missing.push(`EDAD MÍNIMA: 18`);
    superlicenceCopy.textContent = `${missing.join(" · ")} · VENTANA DE 3 AÑOS`;
  }
  fameLabel.textContent = `${gameState.fame}/100`;
  fameProgress.style.width = `${gameState.fame}%`;
  const formState = gameState.form > 0 ? "POSITIVA" : gameState.form < 0 ? "NEGATIVA" : "NEUTRA";
  formLabel.textContent = `${formState} · ${gameState.form > 0 ? "+" : ""}${gameState.form}`;
  formLabel.className = gameState.form > 0 ? "is-positive" : gameState.form < 0 ? "is-negative" : "is-neutral";
  const phase = careerPhase();
  careerPhaseLabel.textContent = phase.label;
  careerPhaseCopy.textContent = phase.copy;
  careerPeakLabel.textContent = `25–${careerDeclineAge() - 1} AÑOS`;
  careerCareLabel.textContent = gameState.physioActiveSeason === gameState.season
    ? `KINESIOLOGÍA ACTIVA · ${careerCareProgressCopy().toUpperCase()}`
    : `KINESIOLOGÍA · ${careerCareProgressCopy().toUpperCase()}`;
}

function populateCareerScreen() {
  const team = teams[gameState.selectedTeam];
  if (!gameState.stats) {
    gameState.stats = buildInitialStats();
    gameState.seasonStartStats = { ...gameState.stats };
  }
  renderDecisionCards();
  updateSeasonEventCopy();

  careerDriverName.textContent = driverSurname();
  careerDriverCode.textContent = codeInput.value;
  careerNumber.textContent = numberInput.value;
  careerFlag.src = currentFlag();
  careerSubtitle.textContent = `${team.name.toUpperCase()} · ${gameState.currentYear} · ${gameState.age} AÑOS`;
  careerChampionship.textContent = teamChampionships[gameState.selectedTeam].toUpperCase();
  careerTeamLogo.hidden = !team.logo;
  careerTeamWordmark.hidden = Boolean(team.logo);
  if (team.logo) {
    careerTeamLogo.src = team.logo;
    careerTeamLogo.alt = `Logo de ${team.name}`;
  } else {
    careerTeamWordmark.textContent = team.wordmark;
  }
  teammateName.textContent = gameState.teammateName.toUpperCase();
  rivalName.textContent = gameState.rivalName.toUpperCase();
  updateCareerStats();
  renderChampionshipWorld();
}

createDriverButton.addEventListener("click", () => goTo("identidad"));
identityBackButton.addEventListener("click", () => goTo(""));
teamBackButton.addEventListener("click", () => goTo("identidad"));
cardBackButton.addEventListener("click", () => goTo("equipos"));
window.addEventListener("hashchange", route);

countryTrigger.addEventListener("click", () => {
  setCountryMenu(countryMenu.hidden);
});

countryTrigger.addEventListener("keydown", (event) => {
  if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
    event.preventDefault();
    setCountryMenu(true);
  }
});

countryOptions.forEach((option, index) => {
  option.setAttribute("aria-selected", "false");

  option.addEventListener("click", () => {
    setCountry(option.dataset.value);
    setCountryMenu(false);
    countryTrigger.focus();
  });

  option.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setCountryMenu(false);
      countryTrigger.focus();
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      countryOptions[(index + direction + countryOptions.length) % countryOptions.length].focus();
    }
  });
});

document.addEventListener("click", (event) => {
  if (!countryPicker.contains(event.target)) setCountryMenu(false);
});

randomizeButton.addEventListener("click", () => {
  const randomCountry = randomItem(countries);
  setCountry(randomCountry);
  nameInput.value = randomRegionalName(countryNameRegions[randomCountry]);
  codeManuallyEdited = false;
  syncSuggestedDriverCode();
  numberInput.value = Math.floor(Math.random() * 99) + 1;
  updateIdentityPreview();
});

[countrySelect, numberInput].forEach((field) => {
  field.addEventListener("input", updateIdentityPreview);
  field.addEventListener("change", updateIdentityPreview);
});

nameInput.addEventListener("input", () => {
  syncSuggestedDriverCode();
  updateIdentityPreview();
});

codeInput.addEventListener("input", () => {
  codeInput.value = normalizeDriverCode(codeInput.value);
  codeManuallyEdited = true;
  updateIdentityPreview();
});

codeInput.addEventListener("blur", () => {
  if (!codeInput.value) {
    codeManuallyEdited = false;
    syncSuggestedDriverCode();
    updateIdentityPreview();
  }
});

identityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = Number(numberInput.value);

  if (!nameInput.value.trim() || !countrySelect.value || !numberInput.value) {
    errorMessage.textContent = "Completá tu nombre, país de nacimiento y dorsal para continuar.";
    return;
  }

  if (codeInput.value.length !== 3) {
    errorMessage.textContent = "La abreviación tiene que tener exactamente tres letras.";
    codeInput.setAttribute("aria-invalid", "true");
    codeInput.focus();
    return;
  }

  if (number < 1 || number > 99) {
    errorMessage.textContent = "El dorsal tiene que estar entre 1 y 99.";
    numberInput.focus();
    return;
  }

  goTo("equipos");
});

confirmTeamButton.addEventListener("click", () => {
  if (!gameState.selectedTeam) return;
  goTo("cartas");
});

styleOptions.forEach((option) => {
  option.addEventListener("change", () => {
    confirmCardButton.disabled = false;
    cardSelectionNote.textContent = option.value === "Atacante"
      ? "Atacante prioriza velocidad y agresividad desde el inicio."
      : "Calculador prioriza ritmo de carrera y consistencia.";
  });
});

confirmCardButton.addEventListener("click", () => {
  if (!styleOptions.some((option) => option.checked)) return;
  gameState.stats = null;
  goTo("carrera");
});

openStoreButton.addEventListener("click", () => {
  storeStatus.textContent = "Elegí con cuidado: el staff se paga por temporada y el capital también define tu futuro.";
  refreshStore();
  storeDialog.showModal();
});

openTrainingButton.addEventListener("click", () => {
  resetTrainingDraft();
  trainingDialog.showModal();
});

openProgramButton.addEventListener("click", () => {
  renderProgramDialog();
  programDialog.showModal();
});

openCareerButton.addEventListener("click", () => {
  populateHistoryDialog();
  careerDialog.showModal();
});

storeDialog.addEventListener("click", (event) => {
  const purchaseButton = event.target.closest("[data-buy-item]");
  if (purchaseButton) buyStoreItem(purchaseButton.dataset.buyItem);
  if (event.target === storeDialog) storeDialog.close();
});

careerDialog.addEventListener("click", (event) => {
  if (event.target === careerDialog) careerDialog.close();
});

programDialog.addEventListener("click", (event) => {
  if (event.target === programDialog) programDialog.close();
});

marketForm.addEventListener("change", updateMarketSelection);
marketForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signMarketContract();
});
transferDialog.addEventListener("cancel", (event) => event.preventDefault());
retirementDialog.addEventListener("cancel", (event) => event.preventDefault());
retirementFinishButton.addEventListener("click", () => {
  retirementDialog.close();
  goTo("");
});

championshipSelect.addEventListener("change", () => {
  gameState.selectedChampionshipId = championshipSelect.value;
  renderChampionshipWorld();
});

trainingList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-training-action]");
  if (!actionButton) return;
  const row = actionButton.closest("[data-training-stat]");
  adjustTrainingDraft(row.dataset.trainingStat, actionButton.dataset.trainingAction);
});

applyTrainingButton.addEventListener("click", applyTraining);

continueDecisionButton.addEventListener("click", confirmDecisionCard);

storyDecisionOptions.addEventListener("change", (event) => {
  if (event.target.name === "storyDecision") selectStoryDecision(event.target.value);
});
confirmStoryDecisionButton.addEventListener("click", confirmStoryDecision);
continueToSkillButton.addEventListener("click", continueAfterStoryDecision);

startStrategyOptions.forEach((option) => {
  option.addEventListener("change", () => setStartStrategy(option.value));
});

reactionButton.addEventListener("click", handleReactionButton);
showSummaryButton.addEventListener("click", continueAfterSkillGame);
brakingButton.addEventListener("click", handleBrakingButton);
enduroStartButton.addEventListener("click", startEnduroGame);
enduroControls.forEach((button) => button.addEventListener("click", () => chooseEnduroLane(Number(button.dataset.enduroLane))));
simonStartButton.addEventListener("click", startSimonGame);
simonPads.forEach((pad) => pad.addEventListener("click", () => pressSimonPad(Number(pad.dataset.simonPad))));
memoryStartButton.addEventListener("click", startMemoryGame);
memoryGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-memory-id]");
  if (card) flipMemoryCard(card);
});
challengeStartButton.addEventListener("click", handleChallengeStart);
challengeArena.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-challenge-action]");
  if (actionButton) handleChallengeAction(actionButton.dataset.challengeAction, actionButton.dataset.value);
});
skillEventStage.addEventListener("click", (event) => {
  if (event.target.closest("[data-continue-season]")) continueAfterSkillGame();
});
summaryContinueButton.addEventListener("click", completePreseasonEvent);
seasonResultsContinueButton.addEventListener("click", continueAfterSeasonResults);
seasonResultsDialog.addEventListener("cancel", (event) => event.preventDefault());
pressAnswerGrid.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-press-tone]");
  if (answerButton) answerPressQuestion(answerButton.dataset.pressTone);
});
pressContinueButton.addEventListener("click", continueAfterPressConference);
pressDialog.addEventListener("cancel", (event) => event.preventDefault());

trainingDialog.addEventListener("click", (event) => {
  if (event.target === trainingDialog) trainingDialog.close();
});

trainingDialog.addEventListener("close", () => {
  gameState.trainingDraft = { speed: 0, pace: 0, fitness: 0, aggression: 0, consistency: 0 };
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(`#${button.dataset.closeDialog}`).close();
  });
});

setCountry("", false);
updateIdentityPreview();
renderStore();
route();
