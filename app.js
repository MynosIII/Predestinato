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
const teammateName = document.querySelector("#teammate-name");
const rivalName = document.querySelector("#rival-name");
const teammateScorePlayer = document.querySelector("#teammate-score-player");
const teammateScoreOther = document.querySelector("#teammate-score-other");
const rivalScorePlayer = document.querySelector("#rival-score-player");
const rivalScoreOther = document.querySelector("#rival-score-other");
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
const uiTour = document.querySelector("#ui-tour");
const uiTourSpotlight = document.querySelector("#ui-tour-spotlight");
const uiTourPanel = document.querySelector("#ui-tour-panel");
const uiTourCount = document.querySelector("#ui-tour-count");
const uiTourTitle = document.querySelector("#ui-tour-title");
const uiTourCopy = document.querySelector("#ui-tour-copy");
const uiTourSkip = document.querySelector("#ui-tour-skip");
const uiTourBack = document.querySelector("#ui-tour-back");
const uiTourNext = document.querySelector("#ui-tour-next");

const decisionGrid = document.querySelector("#decision-grid");
let decisionButtons = [];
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
const crucialGamePanel = document.querySelector("#crucial-game-panel");
const crucialGameRoot = document.querySelector("#crucial-game-root");
const crucialGameResult = document.querySelector("#crucial-game-result");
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
const championshipDialog = document.querySelector("#championship-dialog");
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
const seasonResultsFinanceBreakdown = document.querySelector("#season-results-finance-breakdown");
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
const openChampionshipButton = document.querySelector("#open-championship-button");
const openProgramButton = document.querySelector("#open-program-button");
const openCareerProfileButton = document.querySelector("#open-career-profile-button");
const openSponsorsButton = document.querySelector("#open-sponsors-button");
const sponsorOfferBadge = document.querySelector("#sponsor-offer-badge");
const sponsorDialog = document.querySelector("#sponsor-dialog");
const sponsorBalance = document.querySelector("#sponsor-balance");
const sponsorActiveCount = document.querySelector("#sponsor-active-count");
const sponsorLastIncome = document.querySelector("#sponsor-last-income");
const sponsorNegotiationPower = document.querySelector("#sponsor-negotiation-power");
const sponsorActiveList = document.querySelector("#sponsor-active-list");
const sponsorOfferList = document.querySelector("#sponsor-offer-list");
const sponsorOffersSection = document.querySelector("#sponsor-offers-section");
const sponsorNegotiation = document.querySelector("#sponsor-negotiation");
const sponsorNegotiationBack = document.querySelector("#sponsor-negotiation-back");
const sponsorNegotiationMonogram = document.querySelector("#sponsor-negotiation-monogram");
const sponsorNegotiationMarket = document.querySelector("#sponsor-negotiation-market");
const sponsorNegotiationTitle = document.querySelector("#sponsor-negotiation-title");
const sponsorNegotiationDescription = document.querySelector("#sponsor-negotiation-description");
const sponsorBaseSlider = document.querySelector("#sponsor-base-slider");
const sponsorDurationSlider = document.querySelector("#sponsor-duration-slider");
const sponsorBaseOutput = document.querySelector("#sponsor-base-output");
const sponsorDurationOutput = document.querySelector("#sponsor-duration-output");
const sponsorAttempts = document.querySelector("#sponsor-attempts");
const sponsorPatienceFill = document.querySelector("#sponsor-patience-fill");
const sponsorPreviewBase = document.querySelector("#sponsor-preview-base");
const sponsorPreviewBonus = document.querySelector("#sponsor-preview-bonus");
const sponsorPreviewObjective = document.querySelector("#sponsor-preview-objective");
const sponsorPreviewPenalty = document.querySelector("#sponsor-preview-penalty");
const sponsorPreviewExpected = document.querySelector("#sponsor-preview-expected");
const sponsorNegotiationStatus = document.querySelector("#sponsor-negotiation-status");
const acceptOriginalSponsor = document.querySelector("#accept-original-sponsor");
const submitSponsorCounter = document.querySelector("#submit-sponsor-counter");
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
const careerEndKicker = document.querySelector("#career-end-kicker");
const careerEndTitle = document.querySelector("#career-end-title");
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
const DEFAULT_TRAINING_PLAN = Object.freeze({ speed: 1, pace: 1, fitness: 1, aggression: 1, consistency: 1 });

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
    offerTier: "top", eligibleCountries: europeanCountries, minAge: 12, maxAge: 21, discipline: "formula", route: "FÓRMULA 4 EUROPA",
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
    offerTier: "mid", eligibleCountries: countries, minAge: 14, maxAge: 32, discipline: "endurance", route: "GT4 RESISTENCIA EUROPEA",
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
    offerTier: "top", eligibleCountries: countries, minAge: 14, maxAge: 25, discipline: "formula", route: "FÓRMULA REGIONAL",
    pace: 76, reliability: 79, support: 88, logo: null, wordmark: "NOVA", real: false,
    perk: "Más carga aerodinámica y un calendario internacional.", summary: "El paso intermedio entre F4 y las categorías FIA.",
    bonuses: { speed: 3, pace: 3 }
  },
  apexF3: {
    name: "Apex Formula 3", cost: 0, tier: "FÓRMULA 3", location: "Le Castellet · Francia",
    offerTier: "top", eligibleCountries: countries, minAge: 16, maxAge: 29, discipline: "formula", route: "FIA FÓRMULA 3",
    pace: 81, reliability: 77, support: 90, logo: null, wordmark: "APEX F3", real: false,
    perk: "Visibilidad internacional y presión de academias.", summary: "La primera categoría global en el camino de monoplazas.",
    bonuses: { speed: 4, pace: 3 }
  },
  grandPrixF2: {
    name: "Grand Prix Formula 2", cost: 0, tier: "FÓRMULA 2", location: "Silverstone · Inglaterra",
    offerTier: "top", eligibleCountries: countries, minAge: 17, maxAge: 34, discipline: "formula", route: "FIA FÓRMULA 2",
    pace: 85, reliability: 76, support: 92, logo: null, wordmark: "GP2", real: false,
    perk: "El último escalón antes de la Fórmula 1.", summary: "Contratos exigentes, máxima exposición y poco margen para fallar.",
    bonuses: { speed: 4, pace: 4, fitness: 1 }
  },
  vertexGrandPrix: {
    name: "Vertex Grand Prix", cost: 0, tier: "FÓRMULA 1", location: "Milton Keynes · Inglaterra",
    offerTier: "top", eligibleCountries: countries, minAge: 18, maxAge: 42, minRating: 64, minFame: 12, discipline: "formula", route: "FÓRMULA 1",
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

function playerChampionshipName(teamId = gameState.selectedTeam, age = gameState.age) {
  const name = teamChampionships[teamId];
  if (teamDiscipline(teamId) !== "karting" || age < 10) return name;
  // Game classes keep a karting career viable without retaining childhood labels.
  const league = name.split(" · ")[0].replace("Mini-Kart", "Kart");
  const category = age < 13 ? "Mini" : age < 16 ? "Junior" : age < 35 ? "Senior" : "Master";
  return `${league} · ${category}`;
}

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
  pacificIndy: ["england", "brazil", "netherlands", "argentina"],
  continentalTouring: ["germany", "belgium", "spain"],
  summitRally: ["france", "germany", "italy"],
  titanWrc: ["france", "belgium", "spain", "germany"],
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
    name: "Red Bull Junior Programme", type: "CONTROL ALTO", fundingRate: 0.82, seasonGrant: 45000, performanceGrant: 18000, sponsorReach: 14, f1Years: 8, minFame: 8,
    description: "Financia gran parte del asiento y decide con firmeza tus próximos equipos. El camino es rápido, pero un año flojo pesa mucho.",
    annualTargets: { wins: 2, podiums: 4, rating: 60 }, careerRating: 88
  },
  mercedes: {
    name: "Mercedes Junior Programme", type: "CONTROL ALTO", fundingRate: 0.76, seasonGrant: 40000, performanceGrant: 16000, sponsorReach: 12, f1Years: 9, minFame: 7,
    description: "Plan técnico integral, preparación física y apoyo económico fuerte. Exige rendimiento sostenido y buena consistencia.",
    annualTargets: { wins: 1, podiums: 4, rating: 59 }, careerRating: 87
  },
  ferrari: {
    name: "Scuderia Ferrari Driver Academy", type: "CONTROL MEDIO", fundingRate: 0.70, seasonGrant: 35000, performanceGrant: 14000, sponsorReach: 11, f1Years: 9, minFame: 6,
    description: "Acompañamiento técnico y una ruta europea definida. Conservás margen de negociación, pero la academia orienta cada ascenso.",
    annualTargets: { wins: 1, podiums: 3, rating: 59 }, careerRating: 87
  },
  mclaren: {
    name: "McLaren Driver Development Programme", type: "CONTROL MEDIO", fundingRate: 0.64, seasonGrant: 32000, performanceGrant: 12000, sponsorReach: 10, f1Years: 9, minFame: 5,
    description: "Desarrollo flexible con salidas hacia Fórmula 1, resistencia e IndyCar. Ayuda a construir la carrera sin cerrarte un único camino.",
    annualTargets: { wins: 1, podiums: 3, rating: 58 }, careerRating: 85
  },
  williams: {
    name: "Williams Driver Academy", type: "CONTROL BAJO", fundingRate: 0.48, seasonGrant: 28000, performanceGrant: 9000, sponsorReach: 8, f1Years: 10, minFame: 4,
    description: "Aporte económico y acceso técnico con bastante libertad para buscar equipo. Menos presión anual, pero más responsabilidad propia.",
    annualTargets: { wins: 0, podiums: 2, rating: 57 }, careerRating: 84
  },
  campos: {
    name: "Campos Racing · Ruta Formativa", type: "CONTROL BAJO", fundingRate: 0.42, seasonGrant: 24000, performanceGrant: 7000, sponsorReach: 7, f1Years: 10, minFame: 3,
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
  { id: "simulator", category: "consumable", icon: "SIM", name: "Jornada de simulador", description: "Un día completo para aprender trazadas y referencias sin romper material.", duration: "MEJORA PERMANENTE · 1 POR TEMPORADA", cost: 12000, effects: { speed: 1, pace: 1 } },
  { id: "telemetry", category: "consumable", icon: "DAT", name: "Análisis de telemetría", description: "Un especialista compara tus vueltas y encuentra tiempo escondido.", duration: "MEJORA PERMANENTE · 1 POR TEMPORADA", cost: 18000, effects: { pace: 2 } },
  { id: "nutrition", category: "consumable", icon: "NUT", name: "Plan nutricional", description: "Mejor recuperación y energía estable durante el fin de semana.", duration: "DURA 1 TEMPORADA", cost: 8000, effects: { fitness: 1 } },
  { id: "tyres", category: "consumable", icon: "NEU", name: "Juego extra de neumáticos", description: "Más vueltas rápidas en pruebas y menos necesidad de cuidar goma.", duration: "DURA 1 TEMPORADA", cost: 15000, effects: { speed: 1 } },
  { id: "media", category: "consumable", icon: "MED", name: "Entrenamiento de prensa", description: "Aprendés a hablar con medios y a atraer mejores patrocinadores.", duration: "FAMA +1 PERMANENTE · 1 POR TEMPORADA", cost: 10000, fameBonus: 1 },
  { id: "reset", category: "consumable", icon: "MEN", name: "Sesión de enfoque mental", description: "Una preparación específica para llegar frío a una fecha decisiva.", duration: "DURA 1 TEMPORADA", cost: 9000, effects: { consistency: 1 } },
  { id: "watch", category: "lifestyle", icon: "REJ", name: "Reloj deportivo", description: "Un primer gusto que mejora tu ánimo y empieza a llamar la atención fuera de pista.", duration: "FORMA +1 · FAMA +1", cost: 300000, fameBonus: 1, formBonus: 1 },
  { id: "setup", category: "lifestyle", icon: "SET", name: "Simulador en casa", description: "Un espacio propio para desconectar, competir y mantenerte conectado con el ambiente.", duration: "FORMA +1 · FAMA +2", cost: 650000, fameBonus: 2, formBonus: 1 },
  { id: "car", category: "lifestyle", icon: "AUT", name: "Auto deportivo", description: "Una recompensa de piloto profesional que mejora el ánimo y multiplica tu exposición.", duration: "FORMA +2 · FAMA +4", cost: 1500000, fameBonus: 4, formBonus: 2 },
  { id: "apartment", category: "lifestyle", icon: "DEP", name: "Departamento propio", description: "Estabilidad lejos del circuito y un lugar real para recuperarte entre fechas.", duration: "FORMA +2 · FAMA +5", cost: 2200000, fameBonus: 5, formBonus: 2 },
  { id: "jet", category: "lifestyle", icon: "JET", name: "Jet privado", description: "Viajes sin desgaste cuando tu carrera ya cruza continentes y tu nombre vende entradas.", duration: "FORMA +4 · FAMA +12", cost: 12000000, fameBonus: 12, formBonus: 4 },
  { id: "yacht", category: "lifestyle", icon: "YAT", name: "Yate", description: "Una recompensa reservada para campeones que altera por completo tu perfil público.", duration: "FORMA +5 · FAMA +18", cost: 18000000, fameBonus: 18, formBonus: 5 }
];

const storeArt = {
  engineer: { sprite: "staff", position: "0% 0%" },
  physio: { sprite: "staff", position: "50% 0%" },
  psychologist: { sprite: "staff", position: "100% 0%" },
  trainer: { sprite: "staff", position: "0% 100%" },
  manager: { sprite: "staff", position: "50% 100%" },
  simulator: { sprite: "consumables", position: "0% 0%" },
  telemetry: { sprite: "consumables", position: "50% 0%" },
  nutrition: { sprite: "consumables", position: "100% 0%" },
  tyres: { sprite: "consumables", position: "0% 100%" },
  media: { sprite: "consumables", position: "50% 100%" },
  reset: { sprite: "consumables", position: "100% 100%" },
  watch: { sprite: "lifestyle", position: "0% 0%" },
  setup: { sprite: "lifestyle", position: "50% 0%" },
  car: { sprite: "lifestyle", position: "100% 0%" },
  apartment: { sprite: "lifestyle", position: "0% 100%" },
  jet: { sprite: "lifestyle", position: "50% 100%" },
  yacht: { sprite: "lifestyle", position: "100% 100%" }
};

const uiTourSteps = [
  { selector: "#open-career-profile-button", title: "Tu perfil", copy: "Tocá tu nombre para abrir contratos, objetivos, rivales e historial." },
  { selector: ".career-results", title: "Resultados", copy: "Victorias, carreras y títulos de toda tu trayectoria." },
  { selector: ".career-attributes", title: "Habilidades", copy: "Tus cinco estadísticas. Las flechas muestran sus cambios." },
  { selector: ".career-economy", title: "Economía", copy: "Valor de mercado, ingresos y capital disponible." },
  { selector: ".career-fame", title: "Fama y forma", copy: "La fama abre puertas. La forma modifica tu rendimiento actual." },
  { selector: ".season-progress", title: "Temporada", copy: "Te indica en qué momento del año estás." },
  { selector: "#open-sponsors-button", title: "Sponsors", copy: "Revisá acuerdos y nuevas propuestas comerciales." },
  { selector: "#open-store-button", title: "Tienda", copy: "Contratá staff y comprá mejoras para la temporada." },
  { selector: "#open-training-button", title: "Entrenamiento", copy: "Repartí puntos de mejora una vez por temporada." },
  { selector: "#open-championship-button", title: "Campeonatos", copy: "Consultá tu tabla y las demás categorías." },
  { selector: ".career-event", title: "La temporada", copy: "Acá aparecen cartas, decisiones y minijuegos." }
];

let uiTourIndex = 0;
let uiTourActive = false;

const gameState = {
  careerEnded: false,
  selectedTeam: null,
  teammateName: null,
  rivalName: null,
  matchupScores: { teammate: { player: 0, other: 0 }, rival: { player: 0, other: 0 } },
  lastMatchupResult: null,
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
  finalizedSeason: null,
  lastContractPayout: 0,
  lastContractSettlement: null,
  sponsorOffers: [],
  activeSponsors: [],
  sponsorHistory: [],
  selectedSponsorOfferId: null,
  sponsorNegotiation: null,
  sponsorSettledSeason: null,
  lastSponsorSettlement: null,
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
  trainingPlan: { ...DEFAULT_TRAINING_PLAN },
  trainingDraft: { ...DEFAULT_TRAINING_PLAN },
  trainingAppliedSeason: null,
  decisionMade: false,
  cardSelectionSeason: null,
  decisionChoice: null,
  decisionOutcome: null,
  storyDecisionId: null,
  usedStoryDecisionIds: new Set(),
  storyDecisionChoice: null,
  storyDecisionOutcome: null,
  currentEventCards: [],
  currentEventRisks: {},
  usedCardIds: new Set(),
  legendaryCardSeen: false,
  temporaryModifiers: [],
  seasonCrashRiskBonus: 0,
  seasonStoreValueBonus: 0,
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
  simonState: null,
  memoryState: null,
  challengeState: null,
  eventSummary: null,
  pendingSeasonEndAction: null,
  careerCareScore: 0,
  physioSeasons: 0,
  firstPhysioAge: null,
  physioActiveSeason: null,
  uiTourCompleted: false,
  ownedItems: new Set()
};

const MAX_ACTIVE_SPONSORS = 2;

function sponsorById(sponsorId) {
  return SPONSOR_CATALOGUE.find((sponsor) => sponsor.id === sponsorId);
}

function sponsorRaceEstimate() {
  const discipline = gameState.selectedTeam ? teamDiscipline(gameState.selectedTeam) : "karting";
  return { karting: 8, formula: 10, touring: 12, rally: 9, endurance: 7, rallyraid: 8 }[discipline] ?? 8;
}

function sponsorEffectiveStat(stat) {
  return clampValue((gameState.stats?.[stat] ?? 50) + gameState.form, 1, 99);
}

function randomSponsorAmount([minimum, maximum], random = Math.random) {
  return minimum + (maximum - minimum) * random();
}

function roundedSponsorMoney(value, step = 100) {
  return Math.max(step, Math.round(value / step) * step);
}

function sponsorProgramReach() {
  return gameState.programId ? developmentPrograms[gameState.programId]?.sponsorReach ?? 0 : 0;
}

function sponsorAccessScore() {
  return gameState.fame + sponsorProgramReach();
}

function sponsorNegotiationScore() {
  const managerBonus = gameState.ownedItems.has("manager") ? 12 : 0;
  const programBacking = sponsorProgramReach() * 0.65;
  return clampValue(Math.round(gameState.fame * 0.72 + careerAverage() * 0.2 + managerBonus + programBacking), 0, 100);
}

function sponsorNegotiationPowerLabel() {
  const score = sponsorNegotiationScore();
  if (score >= 75) return "MUY ALTO";
  if (score >= 52) return "ALTO";
  if (score >= 28) return "MEDIO";
  return "BAJO";
}

function sponsorObjectiveProbability(objectiveId) {
  const average = careerAverage();
  const speed = sponsorEffectiveStat("speed");
  const pace = sponsorEffectiveStat("pace");
  const consistency = sponsorEffectiveStat("consistency");
  const teamPace = teams[gameState.selectedTeam]?.pace ?? 55;
  const combined = average * 0.62 + teamPace * 0.38;
  const probabilities = {
    finish: 0.68 + consistency / 330,
    top10: (combined - 43) / 50,
    clean: (consistency - 28) / 68,
    tirecare: ((pace + consistency) / 2 - 30) / 66,
    q3: (speed * 0.65 + teamPace * 0.35 - 53) / 45,
    fastlap: (speed * 0.55 + pace * 0.45 - 58) / 42,
    podium: (combined - 60) / 40,
    victory: (combined - 70) / 34
  };
  return clampValue(probabilities[objectiveId] ?? 0.35, 0.08, 0.94);
}

function sponsorCareerScale() {
  const discipline = gameState.selectedTeam ? teamDiscipline(gameState.selectedTeam) : "karting";
  const disciplineFactor = { karting: 0.72, formula: 1.12, touring: 1, rally: 1.04, endurance: 1.08, rallyraid: 1.02 }[discipline] ?? 1;
  return disciplineFactor * (0.78 + gameState.fame / 105 + Math.max(0, gameState.age - 10) * 0.018);
}

function sponsorDefaultSecurity(archetypeId) {
  return { local: 55, bank: 70, energy: 35, technology: 50, mobility: 50, luxury: 45, hospitality: 60, speculative: 55 }[archetypeId] ?? 50;
}

function sponsorMaximumDuration(security) {
  return security >= 70 ? 2 : security >= 55 ? 3 : 4;
}

function sponsorTermsFor(offer, security = offer.originalSecurity, duration = offer.originalDuration) {
  const sponsor = sponsorById(offer.sponsorId);
  const archetype = SPONSOR_ARCHETYPES[sponsor.archetype];
  const safeSecurity = clampValue(Number(security), 30, 80);
  const safeDuration = clampValue(Number(duration), 1, sponsorMaximumDuration(safeSecurity));
  const demandIndex = safeSecurity >= 68 || safeDuration >= 3 ? 2 : safeSecurity >= 48 ? 1 : 0;
  const objectiveId = archetype.objectiveSet[demandIndex];
  const baseMultiplier = 0.62 + safeSecurity / 100 * 0.72;
  const bonusMultiplier = (1.52 - safeSecurity / 100 * 0.78) * (1 + demandIndex * 0.18);
  const basePerRace = roundedSponsorMoney(offer.rawBase * baseMultiplier, sponsor.tier === "local" ? 50 : 100);
  const bonus = roundedSponsorMoney(offer.rawBonus * bonusMultiplier, sponsor.tier === "local" ? 250 : 1000);
  const retentionRate = clampValue(archetype.retention + (safeSecurity >= 70 ? 0.08 : 0) + (safeDuration >= 3 ? 0.04 : 0), 0.05, 0.48);
  const successProbability = sponsorObjectiveProbability(objectiveId);
  const expectedValue = Math.round(basePerRace * sponsorRaceEstimate() + bonus * successProbability);
  return { security: safeSecurity, duration: safeDuration, objectiveId, basePerRace, bonus, retentionRate, successProbability, expectedValue };
}

function buildSponsorOffer(sponsor, random = Math.random) {
  const tier = SPONSOR_TIER_ECONOMY[sponsor.tier];
  const archetype = SPONSOR_ARCHETYPES[sponsor.archetype];
  const scale = sponsorCareerScale();
  const rawBase = randomSponsorAmount(tier.base, random) * scale * archetype.baseFactor;
  const rawBonus = randomSponsorAmount(tier.bonus, random) * scale * archetype.bonusFactor;
  const originalSecurity = sponsorDefaultSecurity(sponsor.archetype);
  const durationMinimum = tier.duration[0];
  const durationMaximum = Math.min(tier.duration[1], sponsorMaximumDuration(originalSecurity));
  const originalDuration = durationMinimum + Math.floor(random() * (durationMaximum - durationMinimum + 1));
  const offer = {
    id: `${sponsor.id}-${gameState.season}-${Math.floor(random() * 1000000)}`,
    sponsorId: sponsor.id,
    rawBase,
    rawBonus,
    originalSecurity,
    originalDuration,
    attempts: 0,
    patience: 100,
    status: "available"
  };
  offer.originalTerms = sponsorTermsFor(offer, originalSecurity, originalDuration);
  const reputationRoom = 1.04 + sponsorNegotiationScore() / 460;
  offer.hiddenBudget = Math.round(offer.originalTerms.expectedValue * (reputationRoom + random() * 0.08));
  return offer;
}

function eligibleSponsorPool() {
  const excluded = new Set([
    ...gameState.activeSponsors.map((contract) => contract.sponsorId),
    ...gameState.sponsorOffers.map((offer) => offer.sponsorId),
    ...gameState.sponsorHistory.slice(-4).map((entry) => entry.sponsorId)
  ]);
  const accessScore = sponsorAccessScore();
  return SPONSOR_CATALOGUE.filter((sponsor) => gameState.age >= sponsor.minAge
    && accessScore >= sponsor.minFame
    && gameState.fame <= sponsor.maxFame
    && !excluded.has(sponsor.id));
}

function refreshSponsorOffers(random = Math.random, forceContact = false) {
  gameState.sponsorOffers = [];
  gameState.selectedSponsorOfferId = null;
  gameState.sponsorNegotiation = null;
  if (gameState.age < 10 || gameState.activeSponsors.length >= MAX_ACTIVE_SPONSORS) {
    updateSponsorHud();
    return [];
  }
  const managerBonus = gameState.ownedItems.has("manager") ? 0.18 : 0;
  const programBonus = sponsorProgramReach() * 0.009;
  const contactChance = clampValue(0.34 + (gameState.age <= 11 ? 0.1 : 0) + gameState.fame * 0.004 + managerBonus + programBonus, 0.34, 0.9);
  if (!forceContact && random() > contactChance) {
    updateSponsorHud();
    return [];
  }
  const availableSlots = MAX_ACTIVE_SPONSORS - gameState.activeSponsors.length;
  const desiredCount = Math.min(availableSlots, gameState.fame >= 40 && random() < 0.45 ? 2 : 1);
  let pool = eligibleSponsorPool();
  for (let index = 0; index < desiredCount && pool.length; index += 1) {
    const shadowPool = pool.filter((sponsor) => sponsor.tier === "shadow");
    const regularPool = pool.filter((sponsor) => sponsor.tier !== "shadow");
    const useShadow = shadowPool.length && random() < 0.085;
    const candidates = useShadow ? shadowPool : regularPool.length ? regularPool : shadowPool;
    const sponsor = candidates[Math.floor(random() * candidates.length)];
    gameState.sponsorOffers.push(buildSponsorOffer(sponsor, random));
    pool = pool.filter((candidate) => candidate.id !== sponsor.id);
  }
  updateSponsorHud();
  return gameState.sponsorOffers;
}

function sponsorObjectiveMet(objectiveId, performance) {
  const incident = Boolean(performance.incident);
  const outcomes = {
    finish: !incident,
    top10: performance.championshipPosition <= 10,
    clean: !incident && sponsorEffectiveStat("consistency") >= 62,
    tirecare: !incident && (sponsorEffectiveStat("pace") + sponsorEffectiveStat("consistency")) / 2 >= 64,
    q3: sponsorEffectiveStat("speed") >= 72 && performance.score >= 6.8,
    fastlap: sponsorEffectiveStat("speed") >= 78 && performance.score >= 7.4,
    podium: performance.podiums > 0,
    victory: performance.wins > 0
  };
  return Boolean(outcomes[objectiveId]);
}

function settleSponsors(performance, random = Math.random) {
  if (gameState.sponsorSettledSeason === gameState.season) return gameState.lastSponsorSettlement?.total ?? 0;
  const settlements = [];
  let total = 0;
  const continuing = [];
  gameState.activeSponsors.forEach((contract) => {
    const sponsor = sponsorById(contract.sponsorId);
    const objectiveMet = sponsorObjectiveMet(contract.objectiveId, performance);
    const baseGross = contract.basePerRace * performance.races;
    const bonusPaid = objectiveMet ? contract.bonus : 0;
    const gross = baseGross + bonusPaid;
    const imagePenalty = performance.incident ? Math.round(gross * contract.retentionRate) : 0;
    const failedPayment = Boolean(sponsor.fraudChance && random() < sponsor.fraudChance);
    const paid = failedPayment
      ? roundedSponsorMoney(gross * (0.04 + random() * 0.1), 100)
      : Math.max(0, gross - imagePenalty);
    contract.remaining -= 1;
    const reachedContractEnd = contract.remaining <= 0;
    const stillFitsSponsor = gameState.fame <= sponsor.maxFame;
    const renewed = reachedContractEnd && (contract.autoRenew ?? true) && objectiveMet && !performance.incident && !failedPayment && stillFitsSponsor;
    if (renewed) {
      contract.remaining = 1;
      contract.renewals = (contract.renewals ?? 0) + 1;
    }
    total += paid;
    const settlement = {
      sponsorId: sponsor.id,
      name: sponsor.name,
      objectiveId: contract.objectiveId,
      objectiveMet,
      baseGross,
      bonusPaid,
      imagePenalty,
      paid,
      failedPayment,
      renewed,
      remaining: contract.remaining,
      expired: failedPayment || (reachedContractEnd && !renewed)
    };
    settlements.push(settlement);
    gameState.sponsorHistory.push({ ...settlement, season: gameState.season, year: gameState.currentYear });
    if (!settlement.expired) continuing.push(contract);
  });
  gameState.activeSponsors = continuing;
  gameState.budget += total;
  gameState.earned += total;
  gameState.sponsorSettledSeason = gameState.season;
  gameState.lastSponsorSettlement = { season: gameState.season, total, settlements };
  updateSponsorHud();
  return total;
}

function sponsorSettlementMarkup() {
  const settlement = gameState.lastSponsorSettlement;
  if (!settlement?.settlements.length) return "";
  return settlement.settlements.map((item) => {
    const objective = SPONSOR_OBJECTIVES[item.objectiveId];
    const headline = item.failedPayment
      ? "EL PAGO NO LLEGÓ"
      : item.renewed
        ? `CONTRATO RENOVADO · +${formatMoney(item.bonusPaid)}`
      : item.objectiveMet
        ? `OBJETIVO CUMPLIDO · +${formatMoney(item.bonusPaid)}`
        : "OBJETIVO NO CUMPLIDO";
    const detail = item.failedPayment
      ? `${item.name} dejó de responder y solamente se pudo cobrar ${formatMoney(item.paid)}.`
      : `${objective.label}. Base ${formatMoney(item.baseGross)}${item.imagePenalty ? ` y retención de ${formatMoney(item.imagePenalty)} por daños de imagen` : ""}.${item.renewed ? " El acuerdo continúa automáticamente una temporada más." : ""}`;
    return `<article class="season-sponsor-fact${item.failedPayment ? " is-failed" : ""}"><span>SPONSOR · ${item.name.toUpperCase()}</span><strong>${headline}</strong><p>${detail}</p></article>`;
  }).join("");
}

function updateSponsorHud() {
  if (!sponsorOfferBadge) return;
  const availableOffers = gameState.sponsorOffers.filter((offer) => offer.status === "available").length;
  sponsorOfferBadge.hidden = availableOffers === 0;
  sponsorOfferBadge.textContent = availableOffers;
  openSponsorsButton.classList.toggle("has-notification", availableOffers > 0);
}

function sponsorContractCard(contract) {
  const sponsor = sponsorById(contract.sponsorId);
  const objective = SPONSOR_OBJECTIVES[contract.objectiveId];
  return `<article class="sponsor-active-card"><span class="sponsor-monogram">${sponsor.monogram}</span><div><span>${sponsor.market}</span><h4>${sponsor.name.toUpperCase()}</h4><p>${sponsor.description}</p></div><dl><div><dt>FIJO</dt><dd>${formatMoney(contract.basePerRace)} / FECHA</dd></div><div><dt>BONO</dt><dd>${formatMoney(contract.bonus)}</dd></div><div><dt>OBJETIVO</dt><dd>${objective.short}</dd></div><div><dt>RESTANTE</dt><dd>${contract.remaining} ${contract.remaining === 1 ? "TEMPORADA" : "TEMPORADAS"} · RENOVABLE</dd></div></dl></article>`;
}

function sponsorOfferCard(offer) {
  const sponsor = sponsorById(offer.sponsorId);
  const tier = SPONSOR_TIER_ECONOMY[sponsor.tier];
  const objective = SPONSOR_OBJECTIVES[offer.originalTerms.objectiveId];
  return `<article class="sponsor-offer-card"><div class="sponsor-offer-card__brand"><span class="sponsor-monogram">${sponsor.monogram}</span><div><span>${tier.label} · ${sponsor.market}</span><h4>${sponsor.name.toUpperCase()}</h4></div></div><p>${sponsor.description}</p><div class="sponsor-offer-card__terms"><span><small>FIJO POR FECHA</small><b>${formatMoney(offer.originalTerms.basePerRace)}</b></span><span><small>BONO</small><b>${formatMoney(offer.originalTerms.bonus)}</b></span><span><small>OBJETIVO</small><b>${objective.short}</b></span><span><small>RETENCIÓN</small><b>${Math.round(offer.originalTerms.retentionRate * 100)}%</b></span></div><button type="button" data-sponsor-offer="${offer.id}">REVISAR Y NEGOCIAR</button></article>`;
}

function renderSponsorHub() {
  sponsorBalance.textContent = formatMoney(gameState.budget);
  sponsorActiveCount.textContent = `${gameState.activeSponsors.length}/${MAX_ACTIVE_SPONSORS}`;
  sponsorLastIncome.textContent = formatMoney(gameState.lastSponsorSettlement?.total ?? 0);
  sponsorNegotiationPower.textContent = sponsorNegotiationPowerLabel();
  sponsorActiveList.innerHTML = gameState.activeSponsors.length
    ? gameState.activeSponsors.map(sponsorContractCard).join("")
    : `<p class="sponsor-empty">Todavía no firmaste acuerdos comerciales.</p>`;
  const availableOffers = gameState.sponsorOffers.filter((offer) => offer.status === "available");
  sponsorOfferList.innerHTML = availableOffers.length
    ? availableOffers.map(sponsorOfferCard).join("")
    : `<p class="sponsor-empty">No tenés propuestas comerciales abiertas.</p>`;
  sponsorOffersSection.hidden = false;
  sponsorNegotiation.hidden = true;
  updateSponsorHud();
}

function currentSponsorOffer() {
  return gameState.sponsorOffers.find((offer) => offer.id === gameState.selectedSponsorOfferId) ?? null;
}

function openSponsorNegotiation(offerId) {
  const offer = gameState.sponsorOffers.find((candidate) => candidate.id === offerId && candidate.status === "available");
  if (!offer) return;
  const sponsor = sponsorById(offer.sponsorId);
  gameState.selectedSponsorOfferId = offer.id;
  gameState.sponsorNegotiation = { security: offer.originalSecurity, duration: offer.originalDuration };
  sponsorNegotiationMonogram.textContent = sponsor.monogram;
  sponsorNegotiationMarket.textContent = `${SPONSOR_TIER_ECONOMY[sponsor.tier].label} · ${sponsor.market}`;
  sponsorNegotiationTitle.textContent = sponsor.name;
  sponsorNegotiationDescription.textContent = sponsor.description;
  sponsorBaseSlider.value = offer.originalSecurity;
  sponsorDurationSlider.value = offer.originalDuration;
  sponsorNegotiationStatus.textContent = "Podés aceptar la oferta original o enviar una contraoferta.";
  sponsorOffersSection.hidden = true;
  sponsorNegotiation.hidden = false;
  renderSponsorNegotiationPreview();
}

function renderSponsorNegotiationPreview() {
  const offer = currentSponsorOffer();
  if (!offer) return;
  const security = Number(sponsorBaseSlider.value);
  const maximumDuration = sponsorMaximumDuration(security);
  sponsorDurationSlider.max = maximumDuration;
  if (Number(sponsorDurationSlider.value) > maximumDuration) sponsorDurationSlider.value = maximumDuration;
  const duration = Number(sponsorDurationSlider.value);
  gameState.sponsorNegotiation = { security, duration };
  const terms = sponsorTermsFor(offer, security, duration);
  sponsorBaseOutput.textContent = `${security}% DEL VALOR EN FIJO`;
  sponsorDurationOutput.textContent = `${duration} ${duration === 1 ? "TEMPORADA" : "TEMPORADAS"}`;
  sponsorPreviewBase.textContent = formatMoney(terms.basePerRace);
  sponsorPreviewBonus.textContent = formatMoney(terms.bonus);
  sponsorPreviewObjective.textContent = SPONSOR_OBJECTIVES[terms.objectiveId].short;
  sponsorPreviewPenalty.textContent = `${Math.round(terms.retentionRate * 100)}%`;
  sponsorPreviewExpected.textContent = formatMoney(terms.expectedValue);
  sponsorAttempts.textContent = `${offer.attempts}/3 INTENTOS`;
  sponsorPatienceFill.style.width = `${offer.patience}%`;
  acceptOriginalSponsor.disabled = gameState.activeSponsors.length >= MAX_ACTIVE_SPONSORS;
  submitSponsorCounter.disabled = offer.attempts >= 3 || offer.patience <= 0 || gameState.activeSponsors.length >= MAX_ACTIVE_SPONSORS;
}

function signSponsorContract(offer, terms, source) {
  if (!offer || gameState.activeSponsors.length >= MAX_ACTIVE_SPONSORS) return false;
  const sponsor = sponsorById(offer.sponsorId);
  gameState.activeSponsors.push({
    id: `${offer.id}-signed`,
    sponsorId: offer.sponsorId,
    startSeason: gameState.season,
    startYear: gameState.currentYear,
    remaining: terms.duration,
    duration: terms.duration,
    basePerRace: terms.basePerRace,
    bonus: terms.bonus,
    objectiveId: terms.objectiveId,
    retentionRate: terms.retentionRate,
    autoRenew: true,
    renewals: 0,
    source
  });
  offer.status = "signed";
  gameState.selectedSponsorOfferId = null;
  gameState.sponsorNegotiation = null;
  sponsorNegotiationStatus.textContent = `${sponsor.name} aceptó el acuerdo. El contrato empieza esta temporada.`;
  renderSponsorHub();
  updateCareerStats();
  return true;
}

function acceptOriginalSponsorOffer() {
  const offer = currentSponsorOffer();
  if (!offer) return;
  signSponsorContract(offer, offer.originalTerms, "original");
}

function submitSponsorCounteroffer(random = Math.random) {
  const offer = currentSponsorOffer();
  if (!offer || offer.attempts >= 3 || offer.patience <= 0) return false;
  const terms = sponsorTermsFor(offer, gameState.sponsorNegotiation.security, gameState.sponsorNegotiation.duration);
  const budgetRatio = terms.expectedValue / Math.max(1, offer.hiddenBudget);
  const excess = Math.max(0, budgetRatio - 1);
  const rejectionRisk = clampValue(0.06 + (1 - Math.exp(-4.2 * excess)), 0.06, 0.94);
  const accepted = random() > rejectionRisk;
  if (accepted) {
    signSponsorContract(offer, terms, "counteroffer");
    return true;
  }
  offer.attempts += 1;
  const originalRatio = terms.expectedValue / Math.max(1, offer.originalTerms.expectedValue);
  const patienceCost = clampValue(Math.round(14 + Math.max(0, originalRatio - 1) * 115 + (terms.duration - 1) * 5), 14, 52);
  offer.patience = Math.max(0, offer.patience - patienceCost);
  if (offer.attempts >= 3 || offer.patience <= 0) {
    offer.status = "withdrawn";
    sponsorNegotiationStatus.textContent = "La empresa retiró la oferta. Ya no se puede recuperar este acuerdo.";
    acceptOriginalSponsor.disabled = true;
    submitSponsorCounter.disabled = true;
    updateSponsorHud();
    return false;
  }
  sponsorNegotiationStatus.textContent = `La contraoferta fue rechazada. Quedan ${3 - offer.attempts} ${3 - offer.attempts === 1 ? "intento" : "intentos"}.`;
  renderSponsorNegotiationPreview();
  return false;
}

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

// The whole starting contract is paid up front; if the capital only covers one season, the deal is cut to one.
function startingYears(team) {
  const years = startingContractYears[team.offerTier];
  return years > 1 && team.cost * years > (gameState.startingCapital ?? Infinity) ? 1 : years;
}

function buildStartingContract(teamId) {
  const team = teams[teamId];
  const years = startingYears(team);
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
  teamSelectionSummary.innerHTML = "<span>SELECCIONÁ UNA OFERTA PARA CONTINUAR</span>";
}

function clearReactionSequence() {
  reactionTimers.forEach((timerId) => window.clearTimeout(timerId));
  reactionTimers = [];
}

function resetCareerEventFlow() {
  clearReactionSequence();
  CrucialGames.stop();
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
  simonResult.hidden = true;
  memoryResult.hidden = true;
  challengeResult.hidden = true;
  crucialGameResult.hidden = true;
  crucialGameResult.innerHTML = "";
  crucialGameRoot.innerHTML = "";
  challengeStartButton.hidden = false;
  challengeStartButton.disabled = false;
  challengeStartButton.className = "reaction-button challenge-start";
  challengeStartButton.textContent = "INICIAR PRUEBA";
  challengeArena.innerHTML = "";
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
  const offeredTeam = teams[teamId];
  if (!offeredTeam || offeredTeam.cost * startingYears(offeredTeam) > gameState.startingCapital) return;
  gameState.careerEnded = false;
  gameState.selectedTeam = teamId;
  const regionalRoster = buildRegionalRoster(teamId);
  gameState.teammateName = regionalRoster.teammate;
  gameState.rivalName = regionalRoster.rival;
  gameState.matchupScores = { teammate: { player: 0, other: 0 }, rival: { player: 0, other: 0 } };
  gameState.lastMatchupResult = null;
  gameState.stats = null;
  gameState.budget = gameState.startingCapital;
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
  gameState.finalizedSeason = null;
  gameState.lastContractPayout = 0;
  gameState.lastContractSettlement = null;
  gameState.sponsorOffers = [];
  gameState.activeSponsors = [];
  gameState.sponsorHistory = [];
  gameState.selectedSponsorOfferId = null;
  gameState.sponsorNegotiation = null;
  gameState.sponsorSettledSeason = null;
  gameState.lastSponsorSettlement = null;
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
  gameState.trainingPlan = { ...DEFAULT_TRAINING_PLAN };
  gameState.trainingDraft = { ...DEFAULT_TRAINING_PLAN };
  gameState.trainingAppliedSeason = null;
  gameState.decisionMade = false;
  gameState.cardSelectionSeason = null;
  gameState.decisionChoice = null;
  gameState.decisionOutcome = null;
  gameState.storyDecisionId = null;
  gameState.usedStoryDecisionIds.clear();
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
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
  gameState.simonState = null;
  gameState.memoryState = null;
  gameState.challengeState = null;
  gameState.eventSummary = null;
  gameState.pendingSeasonEndAction = null;
  gameState.careerCareScore = 0;
  gameState.physioSeasons = 0;
  gameState.firstPhysioAge = null;
  gameState.physioActiveSeason = null;
  gameState.uiTourCompleted = false;
  gameState.ownedItems.clear();
  gameState.seasonStoreValueBonus = 0;
  styleOptions.forEach((styleOption) => { styleOption.checked = false; });
  confirmCardButton.disabled = true;
  cardSelectionNote.textContent = "Esta elección es permanente para el inicio de la partida.";
  decisionGrid.innerHTML = "";
  decisionButtons = [];
  resetCareerEventFlow();
  confirmTeamButton.disabled = false;
  const team = teams[teamId];
  teamSelectionSummary.innerHTML = `<strong>${team.name.toUpperCase()}</strong>&nbsp; · &nbsp;Contrato por ${gameState.contract.years} ${gameState.contract.years === 1 ? "temporada" : "temporadas"}.${startingContractBudgetCopy(teamId)}`;
}

function startingContractBudgetCopy(teamId) {
  const team = teams[teamId];
  const years = startingYears(team);
  const total = team.cost * years;
  const left = gameState.startingCapital - total;
  const cheapestSeat = Math.min(...(gameState.offeredTeams.length ? gameState.offeredTeams : [teamId]).map((id) => teams[id].cost));
  if (left < 0) return ` <b class="is-warning">El contrato completo cuesta ${formatMoney(total)} y tu capital es de ${formatMoney(gameState.startingCapital)}: no vas a poder pagarlo entero.</b>`;
  if (left < cheapestSeat) return ` <b class="is-warning">Al terminar el contrato te quedarían ${formatMoney(left)}, menos de lo que cuesta un asiento para seguir.</b>`;
  return ` Al terminar el contrato te quedarían ${formatMoney(left)} más lo que ganes.`;
}

function renderTeamCards(teamIds = gameState.offeredTeams) {
  teamGrid.innerHTML = teamIds.map((id, index) => {
    const team = teams[id];
    const logo = team.logo
      ? `<img src="${team.logo}" alt="Logo de ${team.name}" />`
      : `<span class="team-card__wordmark">${team.wordmark}</span>`;
    const unaffordable = team.cost * startingYears(team) > gameState.startingCapital;
    const checked = gameState.selectedTeam === id && !unaffordable ? " checked" : "";

    return `
      <label class="team-option${unaffordable ? " is-unaffordable" : ""}">
        <input type="radio" name="kartTeam" value="${id}"${checked}${unaffordable ? " disabled" : ""} />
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
          <span class="team-card__contract"><small>CONTRATO</small><b>${startingYears(team)} ${startingYears(team) === 1 ? "AÑO" : "AÑOS"}</b></span>
          <span class="team-card__perk">${unaffordable ? `Fuera de presupuesto: el contrato completo cuesta ${formatMoney(team.cost * startingYears(team))}.` : team.perk}</span>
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
  numberInput.removeAttribute("aria-invalid");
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

function positionUiTour() {
  if (!uiTourActive) return;
  const target = document.querySelector(uiTourSteps[uiTourIndex].selector);
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const safeMargin = 16;
  const spotlightGap = 7;
  // The fixed language bar sits above everything; keep the panel clear of it.
  const topInset = (document.querySelector(".telemetry-language")?.getBoundingClientRect().bottom ?? 0) + safeMargin;

  uiTourSpotlight.style.left = `${Math.max(safeMargin, rect.left - spotlightGap)}px`;
  const spotlightTop = Math.max(topInset, rect.top - spotlightGap);
  uiTourSpotlight.style.top = `${spotlightTop}px`;
  uiTourSpotlight.style.width = `${Math.min(viewportWidth - safeMargin * 2, rect.width + spotlightGap * 2)}px`;
  uiTourSpotlight.style.height = `${Math.max(0, Math.min(viewportHeight - safeMargin - spotlightTop, rect.bottom + spotlightGap - spotlightTop))}px`;

  const panelWidth = Math.min(350, viewportWidth - safeMargin * 2);
  uiTourPanel.style.width = `${panelWidth}px`;
  const panelHeight = uiTourPanel.offsetHeight || 190;
  const below = rect.bottom + 18;
  const above = rect.top - panelHeight - 18;
  const panelTop = below + panelHeight <= viewportHeight - safeMargin ? below : Math.max(topInset, above);
  const centeredLeft = rect.left + rect.width / 2 - panelWidth / 2;

  uiTourPanel.style.left = `${Math.min(viewportWidth - panelWidth - safeMargin, Math.max(safeMargin, centeredLeft))}px`;
  uiTourPanel.style.top = `${Math.max(topInset, panelTop)}px`;
}

function showUiTourStep(index) {
  uiTourIndex = Math.max(0, Math.min(uiTourSteps.length - 1, index));
  const step = uiTourSteps[uiTourIndex];
  const target = document.querySelector(step.selector);
  uiTourCount.textContent = `${uiTourIndex + 1} / ${uiTourSteps.length}`;
  uiTourTitle.textContent = step.title;
  uiTourCopy.textContent = step.copy;
  uiTourBack.disabled = uiTourIndex === 0;
  uiTourNext.textContent = uiTourIndex === uiTourSteps.length - 1 ? "EMPEZAR" : "SIGUIENTE";

  if (target) target.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
  positionUiTour();
  window.setTimeout(positionUiTour, 280);
  uiTourNext.focus({ preventScroll: true });
}

function startUiTour() {
  if (gameState.uiTourCompleted || uiTourActive || careerScreen.hidden) return;
  uiTourActive = true;
  uiTour.hidden = false;
  uiTour.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-touring");
  showUiTourStep(0);
}

function finishUiTour() {
  if (!uiTourActive) return;
  uiTourActive = false;
  gameState.uiTourCompleted = true;
  uiTour.hidden = true;
  uiTour.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-touring");
}

function advanceUiTour() {
  if (uiTourIndex >= uiTourSteps.length - 1) finishUiTour();
  else showUiTourStep(uiTourIndex + 1);
}

function identityIsComplete() {
  const number = Number(numberInput.value);
  return Boolean(nameInput.value.trim() && /^[A-Z]{3}$/.test(codeInput.value) && countrySelect.value && Number.isInteger(number) && number >= 1 && number <= 99);
}

function showTeamSelection() {
  gameState.difficulty = difficultyOptions.find((option) => option.checked)?.value ?? "normal";
  gameState.startingCapital = selectedStartingCapital();
  if (gameState.offerCountry !== countrySelect.value || gameState.offeredTeams.length !== 3) {
    gameState.offeredTeams = buildTeamOffers(countrySelect.value);
    gameState.offerCountry = countrySelect.value;
    resetStartingTeamSelection();
  }

  const chosen = teams[gameState.selectedTeam];
  if (chosen && chosen.cost * startingYears(chosen) > gameState.startingCapital) resetStartingTeamSelection();
  renderTeamCards();
  teamDriverName.textContent = nameInput.value.trim().toUpperCase();
  teamDriverOrigin.textContent = `${codeInput.value} · ${countrySelect.value.toUpperCase()} · #${numberInput.value} · ${formatMoney(gameState.startingCapital)}`;
  teamMarketNote.textContent = "TENÉS TRES OFERTAS. LEÉ CADA PROPUESTA Y ELEGÍ DÓNDE EMPEZAR.";
  if (gameState.selectedTeam) {
    gameState.budget = gameState.startingCapital;
    const team = teams[gameState.selectedTeam];
    const contractYears = startingYears(team);
    teamSelectionSummary.innerHTML = `<strong>${team.name.toUpperCase()}</strong>&nbsp; · &nbsp;Contrato por ${contractYears} ${contractYears === 1 ? "temporada" : "temporadas"}.${startingContractBudgetCopy(gameState.selectedTeam)}`;
  }
  showOnly(teamScreen);
}

function showCardSelection() {
  cardTeamName.textContent = teams[gameState.selectedTeam].name.toUpperCase();
  showOnly(cardScreen);
}

function route() {
  // Setup mutates the budget, contract and stats. Never reopen it mid-career.
  if (gameState.stats && !gameState.careerEnded && window.location.hash !== "#carrera") {
    goTo("carrera");
    return;
  }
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
      if (!gameState.uiTourCompleted) window.setTimeout(startUiTour, 320);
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
  const availableRegions = (Array.isArray(regions) ? regions : [regions]).filter((region) => regionalNamePools[region]);
  if (!availableRegions.length) availableRegions.push("england");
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
  const regions = teamNameRegions[teamId] ?? countryNameRegions[countrySelect.value] ?? "england";
  const teammate = randomRegionalName(regions, [nameInput.value]);
  const rival = randomRegionalName(regions, [nameInput.value, teammate]);
  return { teammate, rival };
}

function formatMoney(amount) {
  const safeAmount = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  const absolute = new Intl.NumberFormat("es-AR").format(Math.abs(safeAmount));
  return safeAmount < 0 ? `−USD ${absolute}` : `USD ${absolute}`;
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
    const art = storeArt[item.id];
    const card = document.createElement("article");
    card.className = "store-item";
    card.dataset.category = item.category;
    card.dataset.item = item.id;
    card.innerHTML = `
      <span class="store-item__image store-item__image--${art.sprite}" role="img" aria-label="Imagen de ${item.name}" style="--store-position: ${art.position}"></span>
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

// Seat cost still owed for the current contract, this season included until it is settled.
function contractSeatObligation() {
  const contract = gameState.contract;
  if (!contract || contract.salary > 0) return 0;
  const program = gameState.programId ? developmentPrograms[gameState.programId] : null;
  const perSeason = Math.round(contract.annualCost * (1 - (program?.fundingRate ?? 0)) / 1000) * 1000;
  // remaining counts this season until finalizeSeasonAndContinue settles and decrements it.
  return Math.max(0, perSeason - (program?.seasonGrant ?? 0)) * Math.max(0, contract.remaining);
}

function storeSpendableBudget() {
  return Math.max(0, gameState.budget - contractSeatObligation());
}

function refreshStore() {
  storeBalance.textContent = formatMoney(gameState.budget);
  const reserved = contractSeatObligation();
  storeStatus.textContent = reserved ? `${formatMoney(reserved)} quedan reservados para pagar tu asiento hasta el final del contrato.` : "";

  storeItems.forEach((item) => {
    const card = storeDialog.querySelector(`[data-item="${item.id}"]`);
    const button = storeDialog.querySelector(`[data-buy-item="${item.id}"]`);
    if (!card || !button) return;

    const owned = gameState.ownedItems.has(item.id);
    card.classList.toggle("is-owned", owned);
    button.disabled = owned || item.cost > storeSpendableBudget();
    button.textContent = owned ? "COMPRADO" : formatMoney(item.cost);
  });
}

function buyStoreItem(itemId) {
  const item = storeItems.find((candidate) => candidate.id === itemId);
  if (!item || gameState.ownedItems.has(item.id) || item.cost > storeSpendableBudget()) return;

  gameState.budget -= item.cost;
  gameState.ownedItems.add(item.id);
  const seasonal = item.category === "staff" || ["nutrition", "tyres", "reset"].includes(item.id);

  if (item.effects) {
    Object.entries(item.effects).forEach(([stat, bonus]) => {
      const previousValue = gameState.stats[stat];
      gameState.stats[stat] = clampValue(gameState.stats[stat] + bonus, 1, 99);
      if (seasonal) gameState.temporaryModifiers.push({
        itemId: item.id, stat, modifier: gameState.stats[stat] - previousValue,
        expiresAfterSeason: gameState.season
      });
    });
  }
  if (item.careerCare) {
    const ageWeight = gameState.age <= 17 ? 1.5 : gameState.age <= 25 ? 1 : gameState.age <= 32 ? 0.65 : 0.35;
    gameState.careerCareScore += ageWeight;
    gameState.physioSeasons += 1;
    gameState.firstPhysioAge ??= gameState.age;
    gameState.physioActiveSeason = gameState.season;
  }
  if (item.valueBonus) {
    gameState.value += item.valueBonus;
    if (seasonal) gameState.seasonStoreValueBonus += item.valueBonus;
  }
  if (item.fameBonus) gameState.fame = Math.min(100, gameState.fame + item.fameBonus);
  if (item.formBonus) gameState.form = clampValue(gameState.form + item.formBonus, -5, 5);

  storeStatus.textContent = item.careerCare
    ? `${item.name} contratado para esta temporada. Plenitud proyectada: 25–${careerPeakEndAge()}. ${careerCareProgressCopy()}.`
    : `${item.name} ${seasonal ? "queda activo hasta el cierre de esta temporada" : "se incorporó a tu carrera"}. Se descontaron ${formatMoney(item.cost)}.`;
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
  gameState.trainingDraft = { ...gameState.trainingPlan };
  renderTraining();
}

function renderTraining() {
  const spent = trainingDraftSpent();
  const alreadyApplied = gameState.trainingAppliedSeason === gameState.season;
  const remaining = Math.max(0, 7 - spent);
  trainingPoints.textContent = alreadyApplied ? "APLICADO" : `${remaining} ${remaining === 1 ? "PUNTO" : "PUNTOS"}`;

  Object.entries(gameState.trainingDraft).forEach(([stat, allocated]) => {
    const projectedValue = gameState.stats[stat] + (alreadyApplied ? 0 : allocated * TRAINING_POINT_VALUE);
    trainingValues[stat].textContent = visibleStat(projectedValue);
    const row = trainingList.querySelector(`[data-training-stat="${stat}"]`);
    row.classList.toggle("has-points", allocated > 0);
    row.dataset.allocated = allocated;
    row.querySelector("span").textContent = `${statLabels[stat]} · ${allocated} PT`;
    row.querySelector('[data-training-action="minus"]').disabled = alreadyApplied || allocated === 0;
    row.querySelector('[data-training-action="plus"]').disabled = alreadyApplied || remaining === 0 || projectedValue >= 99;
  });

  applyTrainingButton.disabled = alreadyApplied || spent === 0;
  trainingStatus.textContent = alreadyApplied
    ? "Este plan ya se aplicó. Se repetirá la próxima temporada salvo que lo cambies."
    : spent
    ? `Asignaste ${spent} ${spent === 1 ? "punto" : "puntos"} · mejora interna total +${formatSingleDecimal(spent * TRAINING_POINT_VALUE)}. Te quedan ${remaining}.`
    : "Si no elegís otro plan, se aplicará un punto a cada habilidad.";
}

function adjustTrainingDraft(stat, direction) {
  if (gameState.trainingAppliedSeason === gameState.season) return;
  const spent = trainingDraftSpent();
  const projectedValue = gameState.stats[stat] + gameState.trainingDraft[stat] * TRAINING_POINT_VALUE;
  if (direction === "plus" && spent < 7 && projectedValue < 99) {
    gameState.trainingDraft[stat] += 1;
  }
  if (direction === "minus" && gameState.trainingDraft[stat] > 0) {
    gameState.trainingDraft[stat] -= 1;
  }
  renderTraining();
}

function applyTrainingPlan(plan, { closeDialog = false } = {}) {
  if (gameState.trainingAppliedSeason === gameState.season) return false;
  const spent = Object.values(plan).reduce((total, value) => total + value, 0);
  if (!spent || spent > 7) return false;

  Object.entries(plan).forEach(([stat, allocated]) => {
    gameState.stats[stat] = normalizeInternalStat(clampValue(gameState.stats[stat] + allocated * TRAINING_POINT_VALUE, 1, 99));
  });
  gameState.trainingPlan = { ...plan };
  gameState.trainingDraft = { ...plan };
  gameState.trainingAppliedSeason = gameState.season;
  gameState.reinforcementPoints = 0;
  updateCareerStats();
  if (!gameState.decisionMade) {
    gameState.currentEventRisks = {};
    renderDecisionCards();
  }
  if (closeDialog) trainingDialog.close();
  return true;
}

function ensureSeasonTrainingApplied() {
  return gameState.trainingAppliedSeason === gameState.season
    ? false
    : applyTrainingPlan(gameState.trainingPlan);
}

function applyTraining() {
  applyTrainingPlan(gameState.trainingDraft, { closeDialog: true });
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

const worldSeriesOrder = ["player", "f1", "f2", "f3", "wec", "indycar", "wrc", "formulae"];
const simulatedWorldSeriesIds = worldSeriesOrder.filter((seriesId) => seriesId !== "player");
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
  const teamsList = seed.teams.map(([id, name, strength, color], index) => ({
    id,
    name,
    strength,
    previousRank: index + 1,
    rank: index + 1,
    points: 0,
    color: color ?? worldTeamColors[index % worldTeamColors.length],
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
  const ageBase = series.id === "f1" ? 21 : series.id === "f2" ? 19 : series.id === "f3" ? 17 : ["wec", "indycar", "wrc", "formulae"].includes(series.id) ? 23 : Math.max(8, gameState.age);
  const age = ageBase + Math.floor(Math.random() * (["f1", "wec", "indycar", "wrc", "formulae"].includes(series.id) ? 6 : 2));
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

const PLAYER_CHAMPIONSHIP_FORMAT_VERSION = 2;

function playerChampionshipFormat(teamId = gameState.selectedTeam) {
  const discipline = teamDiscipline(teamId);
  return {
    formatVersion: PLAYER_CHAMPIONSHIP_FORMAT_VERSION,
    raceCount: { karting: 8, formula: 10, touring: 12, rally: 9, endurance: 7, rallyraid: 8 }[discipline] ?? 8,
    pointsTable: discipline === "karting"
      ? [20, 16, 13, 11, 10, 8, 6, 4, 2, 1]
      : [25, 18, 15, 12, 10, 8, 6, 4, 2, 1]
  };
}

function playerChampionshipNeedsMigration(series) {
  if (!series) return false;
  const format = playerChampionshipFormat(series.playerTeamId ?? gameState.selectedTeam);
  const driverPointsCap = format.raceCount * format.pointsTable[0];
  return series.formatVersion !== format.formatVersion
    || series.raceCount !== format.raceCount
    || JSON.stringify(series.pointsTable) !== JSON.stringify(format.pointsTable)
    || series.drivers.some((driver) => driver.points > driverPointsCap);
}

function migratePlayerChampionship(series) {
  if (!playerChampionshipNeedsMigration(series)) return false;
  Object.assign(series, playerChampionshipFormat(series.playerTeamId ?? gameState.selectedTeam));
  simulatePlayerSeriesStandings(series, false);
  return true;
}

function createPlayerChampionship() {
  const selectedChampionship = playerChampionshipName();
  const discipline = teamDiscipline(gameState.selectedTeam);
  const sameChampionship = Object.keys(teams).filter((teamId) => playerChampionshipName(teamId) === selectedChampionship);
  const currentCareerStage = teams[gameState.selectedTeam].veteranOnly ? "veteran" : "development";
  const regionalCandidates = Object.keys(teams).filter((teamId) => (
    teams[teamId].eligibleCountries.includes(countrySelect.value)
    && discipline === "karting" && teamDiscipline(teamId) === discipline
    && (teams[teamId].veteranOnly ? "veteran" : "development") === currentCareerStage
  ));
  const teamIds = [...new Set([gameState.selectedTeam, ...sameChampionship, ...regionalCandidates])]
    .slice(0, 8)
    .sort((first, second) => teams[second].pace - teams[first].pace);
  const existingNames = [nameInput.value.trim()];
  const seriesTeams = teamIds.map((teamId, index) => ({
    id: teamId,
    name: teams[teamId].name,
    discipline,
    championship: selectedChampionship,
    strength: clampValue(teams[teamId].pace + 12, 55, 94),
    previousRank: index + 1,
    rank: index + 1,
    points: 0,
    color: worldTeamColors[index % worldTeamColors.length],
    trend: initialTeamTrend(index)
  }));
  // A sparse contract catalogue is not a race grid. Fill the same category with
  // fictional competitors instead of borrowing karting teams for F1, GT or rally.
  const rivalTeams = ["Orione Racing", "Atlas Motorsport", "Horizon Competition", "Silverstone Dynamics", "Meridian Racing", "Nova Sport", "Vela Motorsport"];
  while (seriesTeams.length < 8) {
    const index = seriesTeams.length;
    seriesTeams.push({
      id: `field-${gameState.selectedTeam}-${index}`,
      name: rivalTeams[index - 1], discipline, championship: selectedChampionship,
      strength: clampValue(teams[gameState.selectedTeam].pace + 12 + (index - 4) * 1.5, 55, 94),
      previousRank: index + 1, rank: index + 1, points: 0,
      color: worldTeamColors[index % worldTeamColors.length], trend: initialTeamTrend(index)
    });
  }
  const playerRating = careerAverage();
  const playerTeamStrength = seriesTeams.find((team) => team.id === gameState.selectedTeam)?.strength ?? 60;
  const sameAgeGrid = teamDiscipline(gameState.selectedTeam) === "karting";
  const peerRating = (team, randomOffset = Math.random() * 5 - 2) => clampValue(
    Math.round(playerRating + (team.strength - playerTeamStrength) * 0.35 + randomOffset),
    42,
    88
  );
  const drivers = [];
  let rivalInserted = false;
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
      drivers.push({ id: `local-${slugify(teammate)}`, name: teammate, age: gameState.age, rating: peerRating(team, Math.random() * 4 - 2), teamId: team.id, points: 0, rank: 99, generated: true, joinedYear: gameState.currentYear, poorSeasons: 0, retirementAge: MOTORSPORT_RETIREMENT_AGE });
      return;
    }
    for (let seat = 0; seat < 2; seat += 1) {
      const name = !rivalInserted && gameState.rivalName
        ? gameState.rivalName
        : randomRegionalName(teamNameRegions[team.id] ?? countryNameRegions[countrySelect.value], existingNames);
      if (name === gameState.rivalName) rivalInserted = true;
      existingNames.push(name);
      drivers.push({ id: `local-${team.id}-${seat}-${slugify(name)}`, name, age: sameAgeGrid ? gameState.age : Math.min(MOTORSPORT_RETIREMENT_AGE, gameState.age + Math.floor(Math.random() * 3)), rating: peerRating(team), teamId: team.id, points: 0, rank: 99, generated: true, joinedYear: gameState.currentYear, poorSeasons: 0, retirementAge: MOTORSPORT_RETIREMENT_AGE });
    }
  });
  return {
    id: "player",
    name: selectedChampionship,
    shortName: "MI CAMPEONATO",
    ...playerChampionshipFormat(gameState.selectedTeam),
    seatsPerTeam: 2,
    maxDriverAge: MOTORSPORT_RETIREMENT_AGE,
    playerTeamId: gameState.selectedTeam,
    teams: seriesTeams,
    drivers,
    season: gameState.currentYear
  };
}

function simulatePlayerSeriesStandings(series, evolveTeams = false) {
  if (evolveTeams) series.teams.forEach(evolveTeamStrength);
  constrainedTeamOrder(series);
  const raceCount = series.raceCount ?? 8;
  const pointsTable = series.pointsTable ?? [20, 16, 13, 11, 10, 8, 6, 4, 2, 1];
  const teamMap = new Map(series.teams.map((team) => [team.id, team]));
  series.drivers.forEach((driver) => {
    driver.points = 0;
    driver.wins = 0;
  });

  for (let race = 0; race < raceCount; race += 1) {
    const raceOrder = series.drivers
      .map((driver) => {
        const team = teamMap.get(driver.teamId);
        const performance = driver.rating * 0.58 + (team?.strength ?? 55) * 0.42;
        return { driver, score: performance + (Math.random() - 0.5) * 18 };
      })
      .sort((first, second) => second.score - first.score);
    raceOrder.forEach(({ driver }, index) => {
      driver.points += pointsTable[index] ?? 0;
      if (index === 0) driver.wins += 1;
    });
  }

  // Keep an immutable baseline so repeated HUD renders cannot redistribute wins again.
  series.drivers.forEach((driver) => { driver.simulatedWins = driver.wins; });

  series.teams.forEach((team) => {
    team.points = series.drivers
      .filter((driver) => driver.teamId === team.id)
      .reduce((total, driver) => total + driver.points, 0);
    team.previousRank = team.rank;
  });
  [...series.teams]
    .sort((first, second) => second.points - first.points || second.strength - first.strength)
    .forEach((team, index) => { team.rank = index + 1; });
  [...series.drivers]
    .sort((first, second) => second.points - first.points || second.rating - first.rating)
    .forEach((driver, index) => {
      driver.rank = index + 1;
      const bottomQuarter = index >= Math.floor(series.drivers.length * 0.75);
      driver.poorSeasons = bottomQuarter ? (driver.poorSeasons ?? 0) + 1 : Math.max(0, (driver.poorSeasons ?? 0) - 1);
    });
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
  if (series.id === "player") {
    simulatePlayerSeriesStandings(series, evolveTeams);
    return;
  }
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
    driver.wins = index === 0 ? 3 + Math.floor(Math.random() * 3) : index < Math.max(3, Math.ceil(orderedDrivers.length * 0.18)) ? 1 + Math.floor(Math.random() * 2) : Math.random() < 0.12 ? 1 : 0;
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

function simulateDriverMarket(series, requestedMoves = Math.floor(Math.random() * 5)) {
  const movable = shuffled(series.drivers.filter((driver) => !driver.isPlayer));
  const moveCount = Math.min(requestedMoves, movable.length, 4);
  if (moveCount < 2) return [];
  const movers = movable.slice(0, moveCount);
  const oldTeams = movers.map((driver) => driver.teamId);
  const shiftedTeams = [...oldTeams.slice(1), oldTeams[0]];
  const changes = [];
  movers.forEach((driver, index) => {
    const nextTeamId = shiftedTeams[index];
    if (nextTeamId === driver.teamId) return;
    driver.teamId = nextTeamId;
    driver.joinedYear = gameState.currentYear;
    driver.source = "MERCADO";
    const nextTeam = series.teams.find((team) => team.id === nextTeamId);
    const copy = `${driver.name} cambió de equipo y firmó con ${nextTeam?.name ?? "una nueva estructura"}.`;
    changes.push(copy);
    gameState.worldNews.push({ year: gameState.currentYear, seriesId: series.id, copy });
  });
  return changes;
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
  simulatedWorldSeriesIds.forEach((seriesId) => removeDepartingDrivers(world, world[seriesId], initial));
  simulatedWorldSeriesIds.forEach((seriesId) => fillSeriesSeats(world, seriesId));
}

function initializeMotorsportWorld() {
  if (gameState.motorsportWorld) return;
  const world = { player: createPlayerChampionship() };
  simulatedWorldSeriesIds.forEach((seriesId) => { world[seriesId] = initializeSeedSeries(seriesId, MOTORSPORT_SERIES_SEEDS[seriesId]); });
  gameState.motorsportWorld = world;
  rebalanceWorldDrivers(world, true);
  Object.values(world).forEach((series) => simulateSeriesStandings(series, false));
  gameState.worldSimulatedSeason = gameState.currentYear;
}

function syncPlayerChampionship() {
  initializeMotorsportWorld();
  let series = gameState.motorsportWorld.player;
  if (series.playerTeamId !== gameState.selectedTeam || series.name !== playerChampionshipName()) {
    series = createPlayerChampionship();
    gameState.motorsportWorld.player = series;
    simulateSeriesStandings(series, false);
  }
  migratePlayerChampionship(series);
  const player = series.drivers.find((driver) => driver.isPlayer);
  if (!player) return;
  player.name = nameInput.value.trim();
  player.age = gameState.age;
  player.rating = careerAverage();
  player.teamId = gameState.selectedTeam;
  if (gameState.seasonPerformance) {
    const performance = gameState.seasonPerformance;
    const pointsCap = (series.raceCount ?? 8) * (series.pointsTable?.[0] ?? 20);
    const minimumPoints = performance.wins * (series.pointsTable?.[0] ?? 20)
      + Math.max(0, performance.podiums - performance.wins) * (series.pointsTable?.[2] ?? 13);
    const highestRivalPoints = Math.max(0, ...series.drivers.filter((driver) => !driver.isPlayer).map((driver) => driver.points));
    player.points = Math.min(pointsCap, Math.max(minimumPoints, performance.titles
      ? Math.max(performance.points, highestRivalPoints + 1)
      : Math.min(clampValue(performance.points, 0, pointsCap), Math.max(0, highestRivalPoints - 1))));
    player.wins = performance.wins;
    const rivals = series.drivers.filter((driver) => !driver.isPlayer);
    const remainingWins = Math.max(0, (series.raceCount ?? 8) - player.wins);
    const weight = (driver) => driver.simulatedWins ?? driver.wins ?? 0;
    const totalWeight = rivals.reduce((total, driver) => total + weight(driver), 0);
    const allocations = rivals.map((driver) => {
      const quota = remainingWins * (totalWeight ? weight(driver) / totalWeight : 1 / rivals.length);
      const maximumWins = Math.floor(driver.points / (series.pointsTable?.[0] ?? 20));
      return { driver, maximumWins, wins: Math.min(maximumWins, Math.floor(quota)), remainder: quota - Math.floor(quota) };
    }).sort((a, b) => b.remainder - a.remainder || b.driver.points - a.driver.points);
    let unassigned = remainingWins - allocations.reduce((total, entry) => total + entry.wins, 0);
    while (unassigned > 0) {
      const eligible = allocations.filter((entry) => entry.wins < entry.maximumWins);
      if (!eligible.length) break;
      for (const entry of eligible) {
        entry.wins += 1;
        if (--unassigned === 0) break;
      }
    }
    allocations.forEach((entry) => { entry.driver.wins = entry.wins; });
    const playerTeam = series.teams.find((team) => team.id === player.teamId);
    if (playerTeam) {
      const teammatePoints = series.drivers.filter((driver) => driver.teamId === player.teamId && !driver.isPlayer).reduce((total, driver) => total + driver.points, 0);
      playerTeam.points = player.points + teammatePoints;
    }
  }
  [...series.drivers].sort((first, second) => (
    second.points - first.points
    || Number(Boolean(second.isPlayer && gameState.seasonPerformance?.titles)) - Number(Boolean(first.isPlayer && gameState.seasonPerformance?.titles))
    || second.rating - first.rating
  )).forEach((driver, index) => { driver.rank = index + 1; });
  [...series.teams].sort((first, second) => second.points - first.points).forEach((team, index) => { team.rank = index + 1; });
  if (gameState.seasonPerformance) {
    gameState.seasonPerformance.points = player.points;
    gameState.seasonPerformance.championshipPosition = player.rank;
    gameState.seasonPerformance.titles = player.rank === 1 ? 1 : 0;
  }
}

function advanceMotorsportWorld() {
  initializeMotorsportWorld();
  if (gameState.worldSimulatedSeason === gameState.currentYear) return;
  const world = gameState.motorsportWorld;
  simulatedWorldSeriesIds.forEach((seriesId) => ageAndDevelopWorldDrivers(world[seriesId]));
  rebalanceWorldDrivers(world);
  simulatedWorldSeriesIds.forEach((seriesId) => {
    simulateDriverMarket(world[seriesId]);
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

function officialSeriesTeamColor(seriesId, team) {
  const seedTeam = MOTORSPORT_SERIES_SEEDS[seriesId]?.teams.find(([id, name]) => id === team.id || name === team.name);
  return seedTeam?.[3] ?? team.color ?? "#A0A4AA";
}

function syncSeriesTeamColors(series) {
  series.teams.forEach((team) => { team.color = officialSeriesTeamColor(series.id, team); });
}

function renderChampionshipWorld() {
  syncPlayerChampionship();
  const world = gameState.motorsportWorld;
  if (!world[gameState.selectedChampionshipId]) gameState.selectedChampionshipId = "player";
  const series = world[gameState.selectedChampionshipId];
  const pendingResults = series.id === "player" && !gameState.seasonPerformance;
  syncSeriesTeamColors(series);
  worldSeasonLabel.textContent = gameState.currentYear;
  championshipSelect.innerHTML = worldSeriesOrder.map((seriesId) => (
    `<option value="${seriesId}"${seriesId === gameState.selectedChampionshipId ? " selected" : ""}>${seriesId === "player" ? `TU CATEGORÍA · ${world[seriesId].shortName}` : world[seriesId].name}</option>`
  )).join("");
  standingsCategoryLabel.textContent = pendingResults ? "PRETEMPORADA · SIN FECHAS DISPUTADAS" : series.id === "player" ? "CLASIFICACIÓN FINAL" : "PANORAMA INTERNACIONAL";
  standingsChampionshipName.textContent = series.name.toUpperCase();
  const latestNews = [...gameState.worldNews].reverse().find((item) => item.seriesId === series.id);
  standingsWorldNote.textContent = pendingResults ? "Las clasificaciones se publican al cerrar la temporada. Esta es la parrilla de tu categoría." : latestNews?.copy ?? "Los equipos sólo pueden moverse dos posiciones por temporada y sus ciclos de rendimiento duran entre tres y cuatro años.";
  driverGridCount.textContent = `${series.drivers.length} COMPETIDORES`;
  teamStandingsTitle.textContent = series.id === "f1" ? "CONSTRUCTORES" : "EQUIPOS";
  teamGridCount.textContent = `${series.teams.length} ${series.id === "f1" ? "CONSTRUCTORES" : "EQUIPOS"}`;
  const teamMap = new Map(series.teams.map((team) => [team.id, team]));
  driverStandingsBody.innerHTML = [...series.drivers].sort((first, second) => pendingResults ? first.name.localeCompare(second.name) : first.rank - second.rank).map((driver) => {
    const team = teamMap.get(driver.teamId);
    const newcomer = driver.joinedYear === gameState.currentYear && !driver.isPlayer ? `<small>${driver.source ? "ASCENSO" : "NUEVO"}</small>` : "";
    return `<tr${driver.isPlayer ? ' class="is-player"' : ""}><td>${pendingResults ? "—" : driver.rank}</td><td><span class="standings-driver"><strong>${driver.name.toUpperCase()}</strong>${newcomer}</span></td><td><span class="standings-team-name" style="--team-color:${team?.color ?? "#aaa"}"><i></i><strong>${team?.name.toUpperCase() ?? "SIN EQUIPO"}</strong></span></td><td>${pendingResults ? 0 : driver.points}</td></tr>`;
  }).join("");
  teamStandingsBody.innerHTML = [...series.teams].sort((first, second) => pendingResults ? first.name.localeCompare(second.name) : first.rank - second.rank).map((team) => (
    `<tr${team.id === gameState.selectedTeam && series.id === "player" ? ' class="is-player"' : ""}><td>${pendingResults ? "—" : team.rank}</td><td><span class="standings-team-name" style="--team-color:${team.color}"><i></i><strong>${team.name.toUpperCase()}</strong></span></td><td>${teamTrendMarkup(team)}</td><td>${pendingResults ? 0 : team.points}</td></tr>`
  )).join("");
}

function updateSeasonEventCopy() {
  cardEventKicker.textContent = `${gameState.currentYear} · PRETEMPORADA`;
  careerEventTitle.textContent = gameState.season === 1
    ? "Tu primera jornada de pruebas"
    : `Pretemporada ${gameState.currentYear}`;
  cardEventDescription.textContent = gameState.season === 1
    ? "El equipo te entrega el kart por primera vez. Elegí una preparación para orientar tu desarrollo."
    : `Cumpliste ${gameState.age} años. Ahora elegí una mejora para el nuevo año.`;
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
      <div class="program-overview__support"><span>APOYO ANUAL</span><strong>${Math.round(program.fundingRate * 100)}% + ${formatMoney(program.seasonGrant)}</strong><small>BONO ${formatMoney(program.performanceGrant)} · RED COMERCIAL +${program.sponsorReach}</small></div>
    </div>`;
  programSeasonStatus.textContent = `${annualComplete}/${objectives.annual.length} CUMPLIDOS`;
  programSeasonObjectives.innerHTML = objectives.annual.map((objective) => objectiveMarkup(objective)).join("");
  programCareerStatus.textContent = `${program.type} · ${gameState.programFailedYears}/2 AVISOS`;
  programCareerObjectives.innerHTML = objectives.career.map((objective) => objectiveMarkup(objective, true)).join("");
}

function pointsFromSeasonResults({ races, wins, podiums, averageFinish, incident }, discipline) {
  const pointsTable = discipline === "karting"
    ? [20, 16, 13, 11, 10, 8, 6, 4, 2, 1]
    : [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
  const finishVariation = [-1, 1, 0, 2, -2, 1, 0, -1, 2, 0, 1, -2];
  const results = [];
  for (let index = 0; index < Math.min(wins, races); index += 1) results.push(1);
  for (let index = wins; index < Math.min(podiums, races); index += 1) results.push(index % 2 === 0 ? 2 : 3);
  while (results.length < races) {
    const index = results.length;
    const minimumFinish = index < podiums ? 2 : 4;
    results.push(Math.max(minimumFinish, Math.round(averageFinish + finishVariation[index % finishVariation.length])));
  }
  if (incident && results.length) results[results.length - 1] = pointsTable.length + 2;
  return results.reduce((total, finish) => total + (pointsTable[finish - 1] ?? 0), 0);
}

function simulateSeasonPerformance(summary) {
  if (gameState.seasonPerformance) return gameState.seasonPerformance;
  const discipline = teamDiscipline(gameState.selectedTeam);
  const races = { karting: 8, formula: 10, touring: 12, rally: 9, endurance: 7, rallyraid: 8 }[discipline] ?? 8;
  const scoreStrength = Math.max(0, summary.score - 5);
  const developmentWin = gameState.season >= 3 && summary.score >= 5.8 && !summary.incident;
  const wins = summary.victory ? Math.max(1, Math.min(3, Math.round(scoreStrength / 1.5))) : summary.score >= 8.2 || developmentWin ? 1 : 0;
  const podiums = Math.max(wins, Math.min(6, Math.round(scoreStrength + (summary.finishPosition <= 3 ? 1 : 0))));
  const rookieTitle = gameState.season === 1
    && summary.victory
    && !summary.incident
    && summary.score >= 9.4
    && podiums >= 5;
  const secondYearTitle = gameState.season === 2
    && !summary.incident
    && summary.score >= 8
    && wins >= 1
    && podiums >= 3;
  const establishedTitle = gameState.season >= 3
    && !summary.incident
    && wins >= 3
    && podiums >= 5
    && summary.score >= 8.5;
  const titles = rookieTitle || secondYearTitle || establishedTitle ? 1 : 0;
  const averageFinish = clampValue(Number((summary.finishPosition * 0.4 + (12 - summary.score) * 0.6 + (summary.incident ? 1.2 : 0)).toFixed(1)), 1, 20);
  const points = pointsFromSeasonResults({ races, wins, podiums, averageFinish, incident: summary.incident }, discipline);
  const championshipPosition = titles
    ? 1
    : clampValue(Math.max(2, Math.round(averageFinish - wins * 0.25 + (races - podiums) * 0.08)), 2, 20);
  gameState.seasonPerformance = { races, wins, podiums, points, titles, score: summary.score, averageFinish, championshipPosition, incident: Boolean(summary.incident) };
  return gameState.seasonPerformance;
}

function resolveSeasonMatchups(performance) {
  syncPlayerChampionship();
  const series = gameState.motorsportWorld.player;
  const player = series.drivers.find((driver) => driver.isPlayer);
  const teammate = series.drivers.find((driver) => driver.teamId === gameState.selectedTeam && !driver.isPlayer);
  const rival = series.drivers.find((driver) => driver.name === gameState.rivalName);
  if (player) player.wins = performance.wins;
  const compare = (other, key) => {
    if (!other) return null;
    const playerAhead = performance.championshipPosition < other.rank;
    const tied = performance.championshipPosition === other.rank;
    if (!tied) gameState.matchupScores[key][playerAhead ? "player" : "other"] += 1;
    return { name: other.name, position: other.rank, wins: other.wins ?? 0, playerAhead, tied };
  };
  gameState.lastMatchupResult = {
    teammate: compare(teammate, "teammate"),
    rival: compare(rival, "rival")
  };
  return gameState.lastMatchupResult;
}

function evaluateDevelopmentProgramObjectives(performance) {
  if (!gameState.programId || !gameState.programObjectives) return null;
  const passed = gameState.programObjectives.annual.filter((objective) => {
    const value = objective.metric === "rating" ? careerAverage() : performance[objective.metric] ?? 0;
    return value >= objective.target;
  }).length;
  const total = gameState.programObjectives.annual.length;
  return { passed, total, successful: passed >= Math.ceil(total * 0.67) };
}

function settleSeasonContract(performance) {
  if (gameState.contractSettledSeason === gameState.season) return 0;
  const contract = gameState.contract;
  const salary = contract.salary;
  const winBonuses = performance.wins * contract.winBonus;
  const podiumBonuses = performance.podiums * contract.podiumBonus;
  const pointBonuses = performance.points * contract.pointBonus;
  const performanceBonuses = winBonuses + podiumBonuses + pointBonuses;
  const program = gameState.programId ? developmentPrograms[gameState.programId] : null;
  const programReview = evaluateDevelopmentProgramObjectives(performance);
  const grant = program?.seasonGrant ?? 0;
  const programPerformanceGrant = programReview?.successful ? program?.performanceGrant ?? 0 : 0;
  const fundingRate = program?.fundingRate ?? 0;
  const seatCost = Math.round(contract.annualCost * (1 - fundingRate) / 1000) * 1000;
  const grossIncome = salary + performanceBonuses + grant + programPerformanceGrant;
  const payout = grossIncome - seatCost;
  // May go negative here: sponsors settle next, then finalizeSeasonAndContinue checks for an unpaid seat.
  gameState.budget += payout;
  gameState.earned += grossIncome;
  gameState.careerResults.wins += performance.wins;
  gameState.careerResults.races += performance.races;
  gameState.careerResults.podiums += performance.podiums;
  gameState.careerResults.points += performance.points;
  gameState.careerResults.titles += performance.titles;
  gameState.contractSettledSeason = gameState.season;
  gameState.lastContractPayout = payout;
  gameState.lastContractSettlement = {
    salary,
    winBonuses,
    podiumBonuses,
    pointBonuses,
    performanceBonuses,
    grant,
    programPerformanceGrant,
    fundingRate,
    seatCost,
    grossIncome,
    net: payout
  };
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
    championship: playerChampionshipName(),
    position: performance.championshipPosition,
    averageFinish: performance.averageFinish,
    races: performance.races,
    wins: performance.wins,
    podiums: performance.podiums,
    points: performance.points,
    titles: performance.titles,
    rating: careerAverage(),
    earned: (gameState.lastContractSettlement?.grossIncome ?? 0) + (gameState.lastSponsorSettlement?.total ?? 0),
    balance: gameState.lastContractPayout + (gameState.lastSponsorSettlement?.total ?? 0),
    prestige: gameState.seasonPrestigeResult ? { ...gameState.seasonPrestigeResult } : null,
    crownMilestones: gameState.lastCrownMilestones.map((milestone) => ({ ...milestone })),
    matchups: gameState.lastMatchupResult ? JSON.parse(JSON.stringify(gameState.lastMatchupResult)) : null,
    superLicencePoints: gameState.lastSuperLicenceAward?.points ?? 0
  });
}

function reviewDevelopmentProgram(performance) {
  const review = evaluateDevelopmentProgramObjectives(performance);
  if (!review) return;
  const { passed, total, successful } = review;
  const program = developmentPrograms[gameState.programId];
  gameState.programFailedYears = successful ? Math.max(0, gameState.programFailedYears - 1) : gameState.programFailedYears + 1;
  gameState.lastProgramReview = {
    programId: gameState.programId,
    passed,
    total,
    successful,
    performanceGrant: successful ? program.performanceGrant : 0,
    sponsorReach: program.sponsorReach
  };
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
  const feederFormulaContract = formulaCareerLevel(teamId) >= 1 && formulaCareerLevel(teamId) <= 4 && marketAge <= 24;
  const formationContract = feederFormulaContract || (teamDiscipline(teamId) === "karting" && marketAge < 14);
  const baseYears = feederFormulaContract && teamId === gameState.selectedTeam
    ? 1
    : formationContract
    ? profile === "PRIMAS ALTAS" ? 1 : 2
    : profile === "FIJO" ? 3 : profile === "PRIMAS ALTAS" ? 1 : 2;
  let years = marketAge >= 45 ? 1 : marketAge >= SECOND_CAREER_AGE ? Math.min(2, baseYears) : baseYears;
  const agePenalty = marketAge < VETERAN_MARKET_AGE
    ? 0
    : Math.min(0.65, (marketAge - (VETERAN_MARKET_AGE - 1)) * 0.055);
  const veteranValueFactor = 1 - agePenalty;
  const baseBonus = Math.max(6000, Math.round((team.pace * 130 + average * 90) / 1000) * 1000);
  let salary = 0;
  // A strong last season makes teams cheaper to join: results, not luck, keep a funded career alive.
  const formDiscount = Math.max(0, (gameState.seasonPerformance?.score ?? 5) - 5) * 0.07;
  let annualCost = Math.max(20000, Math.round(team.cost * clampValue(1.06 - average / 190 - gameState.fame / 260 - formDiscount, 0.4, 0.92) / 1000) * 1000);
  if (professional) {
    annualCost = 0;
    const baseSalary = Math.max(35000, Math.round(((average - 55) * 6500 + team.pace * 900) / 5000) * 5000);
    salary = Math.max(15000, Math.round(baseSalary * (profile === "FIJO" ? 1.25 : profile === "PRIMAS ALTAS" ? 0.62 : 0.92) * veteranValueFactor / 1000) * 1000);
  }
  // Seats are paid in full up front: when the player can cover one season but not the whole
  // deal, the team offers a single season instead of shutting the door.
  if (annualCost > 0 && years > 1 && annualCost * years > gameState.budget) years = 1;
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
    profile: team.discipline
      ? (team.route ?? team.tier)
      : professional
        ? `${marketAge >= VETERAN_MARKET_AGE ? "MERCADO VETERANO · " : ""}${profile} · CONTRATO PROFESIONAL`
        : `${profile} · CONTRATO DE KARTING`
  };
}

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

const formulaCareerLevels = Object.freeze({
  auroraFormula: 1,
  pampaFormula: 1,
  novaRegional: 2,
  apexF3: 3,
  grandPrixF2: 4,
  vertexGrandPrix: 5
});

function formulaCareerLevel(teamId = gameState.selectedTeam) {
  return formulaCareerLevels[teamId] ?? 0;
}

function completedSeasonsAtFormulaLevel(level) {
  return gameState.careerHistory.filter((season) => formulaCareerLevel(season.teamId) === level).length;
}

function formulaPromotionReady() {
  const performance = gameState.seasonPerformance;
  if (!performance || performance.incident) return false;
  const currentLevel = formulaCareerLevel();
  const strongSeason = performance.championshipPosition <= 3 || performance.score >= 8.2;
  const steadySeason = performance.championshipPosition <= 7 && performance.score >= 6.2;
  return strongSeason || (steadySeason && completedSeasonsAtFormulaLevel(currentLevel) >= 2);
}

function maximumFormulaOfferLevel() {
  const currentLevel = formulaCareerLevel();
  return Math.min(5, currentLevel + (formulaPromotionReady() ? 1 : 0));
}

function teamAvailableAtAge(team, age) {
  const f1Eligible = team.route !== "FÓRMULA 1" || formulaOneEligibility(age).eligible;
  return f1Eligible
    && age >= (team.minAge ?? 8)
    && age <= (team.maxAge ?? MOTORSPORT_RETIREMENT_AGE)
    && careerAverage() >= (team.minRating ?? 0)
      && gameState.fame >= (team.minFame ?? 0);
}

function withCheapestMarketOption(teamIds, candidateIds) {
  const result = [...new Set(teamIds)].slice(0, 3);
  const candidates = [...new Set(candidateIds)].filter((teamId) => teams[teamId]);
  if (!candidates.length) return result;
  const priced = candidates
    .map((teamId) => ({ teamId, annualCost: buildMarketContractOffer(teamId, 0).annualCost, baseCost: teams[teamId].cost }))
    .sort((a, b) => a.annualCost - b.annualCost || a.baseCost - b.baseCost);
  const cheapest = priced[0];
  if (!cheapest || cheapest.annualCost <= 0 || result.includes(cheapest.teamId)) return result;
  if (result.length < 3) result.push(cheapest.teamId);
  else {
    const sameDisciplineIndex = result.findIndex((teamId) => teamDiscipline(teamId) === teamDiscipline(cheapest.teamId));
    result[sameDisciplineIndex >= 0 ? sameDisciplineIndex : result.length - 1] = cheapest.teamId;
  }
  return [...new Set(result)].slice(0, 3);
}

function buildMarketTeamIds(random = Math.random) {
  const country = countrySelect.value;
  const marketAge = gameState.age + 1;
  const maxFormulaLevel = maximumFormulaOfferLevel();
  let standardCandidates = Object.entries(teams).filter(([teamId, team]) => {
    const formulaLevel = formulaCareerLevel(teamId);
    const followsFormulaLadder = !formulaLevel || formulaLevel <= maxFormulaLevel;
    return team.eligibleCountries.includes(country)
      && !team.veteranOnly
      && teamAvailableAtAge(team, marketAge)
      && teamId !== gameState.selectedTeam
      && followsFormulaLadder;
  });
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
  const standardIds = shuffled(standardCandidates, random).map(([teamId]) => teamId);
  const currentIsVeteran = teams[gameState.selectedTeam].veteranOnly;
  const disciplines = ["touring", "endurance", "rallyraid"];
  const disciplineOrder = currentIsVeteran
    ? [...shuffled(disciplines.filter((discipline) => discipline !== teams[gameState.selectedTeam].discipline), random), teams[gameState.selectedTeam].discipline]
    : shuffled(disciplines, random);
  const veteranIds = disciplineOrder.flatMap((discipline) => {
    const disciplineCandidates = veteranCandidates.filter(([, team]) => team.discipline === discipline);
    return shuffled(disciplineCandidates, random).slice(0, 1).map(([teamId]) => teamId);
  });
  const allVeteranIds = veteranCandidates.map(([teamId]) => teamId);
  if (marketAge >= ELITE_EXIT_AGE) {
    const offers = [...new Set([...(currentIsVeteran ? [gameState.selectedTeam] : []), ...veteranIds])].slice(0, 3);
    return withCheapestMarketOption(offers, [...(currentIsVeteran ? [gameState.selectedTeam] : []), ...allVeteranIds]);
  }
  if (marketAge >= 45) {
    const offers = [...new Set([gameState.selectedTeam, ...veteranIds])].slice(0, 3);
    return withCheapestMarketOption(offers, [gameState.selectedTeam, ...allVeteranIds]);
  }
  if (marketAge >= SECOND_CAREER_AGE) {
    const offers = [...new Set([gameState.selectedTeam, ...standardIds.slice(0, 1), ...veteranIds.slice(0, 1)])].slice(0, 3);
    return withCheapestMarketOption(offers, [gameState.selectedTeam, ...standardIds, ...allVeteranIds]);
  }
  if (marketAge >= 12) {
    const currentDiscipline = teamDiscipline(gameState.selectedTeam);
    const formulaIds = standardIds.filter((teamId) => teamDiscipline(teamId) === "formula");
    const currentFormulaLevel = formulaCareerLevel();
    const promotionIds = formulaIds.filter((teamId) => formulaCareerLevel(teamId) === currentFormulaLevel + 1);
    const currentLevelFormulaIds = formulaIds.filter((teamId) => formulaCareerLevel(teamId) === currentFormulaLevel);
    const alternativeIds = standardIds.filter((teamId) => !["karting", "formula", currentDiscipline].includes(teamDiscipline(teamId)));
    const samePathIds = standardIds.filter((teamId) => teamDiscipline(teamId) === currentDiscipline);
    const currentTeam = teams[gameState.selectedTeam];
    const careerUnderperformance = currentTeam.minAge
      && (gameState.seasonPerformance?.championshipPosition >= 9 || gameState.seasonPerformance?.score < 6.1);
    if (careerUnderperformance && alternativeIds.length >= 2) {
      const variedAlternatives = alternativeIds.filter((teamId, index, list) => list.findIndex((otherId) => teamDiscipline(otherId) === teamDiscipline(teamId)) === index);
      const offers = [...new Set([gameState.selectedTeam, ...variedAlternatives, ...alternativeIds])].slice(0, 3);
      return withCheapestMarketOption(offers, [gameState.selectedTeam, ...standardIds]);
    }
    const mixed = [
      gameState.selectedTeam,
      ...(promotionIds.length ? promotionIds : currentDiscipline === "formula" ? currentLevelFormulaIds : formulaIds).slice(0, 1),
      ...alternativeIds.slice(0, 1),
      ...samePathIds,
      ...standardIds
    ];
    return withCheapestMarketOption([...new Set(mixed)].slice(0, 3), [gameState.selectedTeam, ...standardIds]);
  }
  const kartingIds = standardIds.filter((teamId) => teamDiscipline(teamId) === "karting");
  return withCheapestMarketOption([gameState.selectedTeam, ...kartingIds.slice(0, 2)], [gameState.selectedTeam, ...kartingIds]);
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

function marketFinancingQuote(contract, programId = "independent") {
  const program = programId === "independent" ? null : developmentPrograms[programId];
  const years = contract.years ?? 1;
  const seasonCost = contract.salary > 0
    ? 0
    : Math.round(contract.annualCost * (1 - (program?.fundingRate ?? 0)) / 1000) * 1000;
  // The whole contract has to be covered: every season's seat, less the program's yearly grant.
  const netCost = seasonCost * years;
  const available = gameState.budget + (program?.seasonGrant ?? 0) * years;
  return {
    programId,
    programName: program?.name ?? null,
    seasonCost,
    years,
    netCost,
    available,
    affordable: contract.salary > 0 || netCost <= available
  };
}

function bestMarketFinancingQuote(contract, programIds = ["independent"]) {
  return [...new Set(programIds)].map((programId) => marketFinancingQuote(contract, programId)).sort((a, b) => (
    Number(b.affordable) - Number(a.affordable)
    || (a.netCost - a.available) - (b.netCost - b.available)
    || a.netCost - b.netCost
  ))[0];
}

function marketHasAffordableOffer(offers, programIds) {
  return offers.some((offer) => bestMarketFinancingQuote(offer, programIds).affordable);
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
    return `<label class="program-offer"><input type="radio" name="marketProgram" value="${programId}"${programId === gameState.programId ? " checked" : ""} /><span class="program-offer__card"><span>${programId === gameState.programId ? "PROGRAMA ACTUAL" : "OFERTA DE DESARROLLO"}</span><h4>${program.name.toUpperCase()}</h4><p>${program.description}</p><span class="program-offer__terms"><span><small>FINANCIACIÓN</small><b>${Math.round(program.fundingRate * 100)}% + ${formatMoney(program.seasonGrant)}</b></span><span><small>CONTROL · RED</small><b>${program.type.replace("CONTROL ", "")} · +${program.sponsorReach}</b></span></span></span></label>`;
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
  const quote = marketFinancingQuote(contract, programId ?? "independent");
  const fundedCost = quote.netCost;
  const available = quote.available;
  const affordable = quote.affordable;
  confirmMarketButton.disabled = !affordable;
  const financialCopy = contract.salary > 0
    ? `Sueldo ${formatMoney(contract.salary)} más primas.`
    : `Asiento ${formatMoney(quote.seasonCost)} por temporada${program ? ` después del apoyo de ${program.name}` : ""}; ${formatMoney(fundedCost)} en total.`;
  marketSelectionSummary.textContent = affordable
    ? `${teams[contract.teamId].name.toUpperCase()} · ${contract.years} ${contract.years === 1 ? "TEMPORADA" : "TEMPORADAS"}. ${financialCopy}`
    : `NO ALCANZA EL CAPITAL: DISPONÉS DE ${formatMoney(available)} Y ${quote.years === 1 ? "EL ASIENTO EXIGE" : `LAS ${quote.years} TEMPORADAS DE ASIENTO EXIGEN`} ${formatMoney(fundedCost)}.`;
}

function showTransferMarket() {
  const marketAge = gameState.age + 1;
  gameState.marketOffers = buildMarketTeamIds().map((teamId, index) => buildMarketContractOffer(teamId, index));
  gameState.marketProgramOffers = buildMarketProgramIds();
  gameState.selectedMarketOffer = null;
  gameState.selectedMarketProgram = null;
  if (!marketHasAffordableOffer(gameState.marketOffers, gameState.marketProgramOffers)) {
    const cheapestOffer = [...gameState.marketOffers].sort((a, b) => (
      bestMarketFinancingQuote(a, gameState.marketProgramOffers).netCost - bestMarketFinancingQuote(b, gameState.marketProgramOffers).netCost
    ))[0];
    showFinancialGameOver(cheapestOffer);
    return;
  }
  marketYear.textContent = gameState.currentYear + 1;
  expiredContractTeam.textContent = teams[gameState.selectedTeam].name.toUpperCase();
  const performance = gameState.seasonPerformance;
  expiredContractCopy.textContent = `${gameState.contract.years} ${gameState.contract.years === 1 ? "temporada" : "temporadas"} · ${performance.wins} victorias · ${performance.podiums} podios · ${performance.points} puntos · balance contractual ${formatMoney(gameState.lastContractPayout)}`;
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
  transferDialog.close();
  populateCareerScreen();
  prepareNextSeason();
}

function populateCareerEndSummary() {
  retirementSeasons.textContent = gameState.season;
  retirementRaces.textContent = gameState.careerResults.races;
  retirementWins.textContent = gameState.careerResults.wins;
  retirementTitles.textContent = gameState.careerResults.titles;
  retirementCapital.textContent = formatMoney(gameState.budget);
}

function showFinancialGameOver(cheapestOffer) {
  gameState.careerEndStatus = "broke";
  const quote = cheapestOffer ? bestMarketFinancingQuote(cheapestOffer, gameState.marketProgramOffers) : null;
  populateCareerEndSummary();
  careerEndKicker.textContent = "GAME OVER · FIN DE LA CARRERA";
  careerEndTitle.textContent = "Te quedaste sin plata";
  retirementCopy.textContent = cheapestOffer && quote
    ? `La opción más barata era ${teams[cheapestOffer.teamId].name}: ${formatMoney(quote.netCost)} por ${quote.years} ${quote.years === 1 ? "temporada" : "temporadas"}${quote.programName ? ` con el apoyo de ${quote.programName}` : ""}. Sólo disponías de ${formatMoney(quote.available)}. Sin fondos para asegurar un asiento, tu carrera termina acá.`
    : "No apareció ninguna estructura capaz de financiar la próxima temporada. Sin fondos para asegurar un asiento, tu carrera termina acá.";
  retirementDialog.showModal();
}

function showUnpaidSeatGameOver() {
  gameState.careerEndStatus = "broke";
  populateCareerEndSummary();
  careerEndKicker.textContent = "GAME OVER · FIN DE LA CARRERA";
  careerEndTitle.textContent = "Te quedaste sin plata";
  retirementCopy.textContent = `No pudiste pagar el asiento de ${teams[gameState.selectedTeam].name}: faltaron ${formatMoney(gameState.seatShortfall)}. El equipo rescindió el contrato y tu carrera termina acá.`;
  retirementDialog.showModal();
}

function showPlayerRetirement() {
  gameState.careerEndStatus = "retired";
  populateCareerEndSummary();
  careerEndKicker.textContent = "FINAL DE LA CARRERA PROFESIONAL";
  careerEndTitle.textContent = "La última vuelta";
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
  if (gameState.age < 14 || (gameState.age < 16 && gameState.fame < 8)) return false;
  const mood = pressSeasonMood(performance);
  if (gameState.age < 16) {
    const juniorChance = performance.championshipPosition === 1 ? 0.42 : mood === "strong" || mood === "poor" ? 0.24 : 0.04;
    return roll < juniorChance;
  }
  if (performance.championshipPosition === 1) return true;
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
  if (tone === "personality") chance += Math.min(0.08, Math.max(0, gameState.fame) * 0.0008);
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
  if (gameState.finalizedSeason === gameState.season) return;
  ensureSeasonTrainingApplied();
  const performance = simulateSeasonPerformance(buildEventSummary());
  syncPlayerChampionship();
  resolvePressPromise(performance);
  settleSeasonContract(performance);
  settleSponsors(performance);
  gameState.seatShortfall = Math.max(0, -gameState.budget);
  if (gameState.seatShortfall) gameState.budget = 0;
  recordSuperLicenceSeason(performance);
  evaluateChampionshipCrown(performance);
  resolveSeasonMatchups(performance);
  recordCompletedSeason(performance);
  reviewDevelopmentProgram(performance);
  gameState.contract.remaining -= 1;
  updateCareerStats();
  const mustLeaveElite = mustLeaveEliteAtSeasonEnd();
  if (mustLeaveElite) gameState.contract.remaining = 0;
  gameState.pendingSeasonEndAction = gameState.seatShortfall
    ? "bankrupt"
    : shouldRetireFromMotorsport()
    ? "retire"
    : gameState.contract.remaining <= 0 || mustLeaveElite
      ? "market"
      : "next-season";
  gameState.pendingPressConference = shouldSchedulePressConference(performance);
  gameState.finalizedSeason = gameState.season;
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

function seasonOverallRating(performance) {
  const championshipComponent = clampValue(9.5 - (performance.championshipPosition - 1) * 0.35, 2.5, 9.5);
  return clampValue(Number((championshipComponent * 0.65 + performance.score * 0.35 + performance.wins * 0.12 + performance.podiums * 0.04).toFixed(1)), 1, 10);
}

function seasonFinanceBreakdownCopy() {
  const contract = gameState.lastContractSettlement;
  const sponsorIncome = gameState.lastSponsorSettlement?.total ?? 0;
  if (!contract) return sponsorIncome ? `Sponsors +${formatMoney(sponsorIncome)}` : "Sin movimientos económicos esta temporada.";
  const incomeParts = [];
  if (contract.salary) incomeParts.push(`sueldo +${formatMoney(contract.salary)}`);
  if (contract.performanceBonuses) incomeParts.push(`primas +${formatMoney(contract.performanceBonuses)}`);
  if (sponsorIncome) incomeParts.push(`sponsors +${formatMoney(sponsorIncome)}`);
  if (contract.grant) incomeParts.push(`apoyo +${formatMoney(contract.grant)}`);
  if (contract.programPerformanceGrant) incomeParts.push(`bono programa +${formatMoney(contract.programPerformanceGrant)}`);
  if (contract.seatCost) incomeParts.push(`asiento −${formatMoney(contract.seatCost)}`);
  return incomeParts.length ? incomeParts.join(" · ") : "Sin movimientos económicos esta temporada.";
}

function showSeasonResults(performance) {
  const team = teams[gameState.selectedTeam];
  const champion = performance.championshipPosition === 1;
  const narrative = buildSeasonNarrative(performance);
  const rating = seasonOverallRating(performance);
  seasonResultsMeta.textContent = `${gameState.currentYear} · TEMPORADA ${gameState.season}`;
  const prestigeResult = gameState.seasonPrestigeResult;
  const crownMilestones = gameState.lastCrownMilestones;
  const latestCrownMilestone = crownMilestones.at(-1);
  seasonResultsTitle.textContent = latestCrownMilestone?.title ?? (prestigeResult?.won ? `Ganaste ${prestigeResult.name}` : narrative.headline);
  seasonResultsLead.textContent = `${driverSurname()} completó ${performance.races} carreras con ${team.name} (${playerChampionshipName()}). ${champion ? "El campeonato terminó en tus manos." : `El año terminó en la posición ${performance.championshipPosition}.`}`;
  seasonResultsPosition.textContent = `P${performance.championshipPosition}`;
  seasonResultsRating.textContent = formatSingleDecimal(rating);
  seasonResultsRatingBox.dataset.tone = rating >= 8 ? "great" : rating >= 6 ? "steady" : "hard";
  seasonResultsLearningTitle.textContent = narrative.learningTitle;
  seasonResultsLearningCopy.textContent = narrative.learningCopy;
  seasonResultsRaces.textContent = performance.races;
  seasonResultsWins.textContent = performance.wins;
  seasonResultsPodiums.textContent = performance.podiums;
  seasonResultsPoints.textContent = performance.points;
  const seasonIncome = gameState.lastContractPayout + (gameState.lastSponsorSettlement?.total ?? 0);
  const balanceContainer = seasonResultsPayout.parentElement;
  seasonResultsPayout.textContent = seasonIncome > 0 ? `+${formatMoney(seasonIncome)}` : formatMoney(seasonIncome);
  balanceContainer?.classList.toggle("is-negative", seasonIncome < 0);
  seasonResultsFinanceBreakdown.textContent = seasonFinanceBreakdownCopy();
  const programReview = gameState.lastProgramReview;
  const programCopy = programReview
    ? `${programReview.successful ? "Cumpliste" : "No alcanzaste"} ${programReview.passed} de ${programReview.total} objetivos del programa.${programReview.successful ? ` Cobraste ${formatMoney(programReview.performanceGrant)} y la estructura te abre una red comercial de +${programReview.sponsorReach}.` : " Esta temporada no hubo bono de rendimiento."}`
    : "Corriste como piloto independiente, sin objetivos impuestos por una estructura.";
  const promiseResolution = gameState.lastPressPromiseResolution;
  const prestigeFact = prestigeResult
    ? `<article class="season-prestige-fact"><span>${prestigeResult.kind}</span><strong>${prestigeResult.won ? "VICTORIA HISTÓRICA" : "INVITACIÓN COMPLETADA"}</strong><p>${prestigeResult.won ? `${driverSurname()} ganó ${prestigeResult.name}. Sumaste ${prestigeResult.fameReward} de fama y ${formatMoney(prestigeResult.valueReward)} de valor.` : `Participaste en ${prestigeResult.name}; la victoria quedó pendiente.`}</p></article>`
    : "";
  const crownFacts = crownMilestones.map((milestone) => crownMilestoneMarkup(milestone)).join("");
  const superLicenceAward = gameState.lastSuperLicenceAward;
  const superLicenceFact = superLicenceAward?.points
    ? `<article class="season-superlicence-fact"><span>SUPERLICENCIA FIA</span><strong>+${superLicenceAward.points} PUNTOS</strong><p>Tu P${superLicenceAward.position} en ${playerChampionshipName()} deja el total válido en ${currentSuperLicencePoints()}/40.</p></article>`
    : superLicenceAward?.seriesId
      ? `<article><span>SUPERLICENCIA FIA</span><strong>SIN PUNTOS ESTA TEMPORADA</strong><p>La posición P${superLicenceAward.position} quedó fuera de la zona que otorga puntos.</p></article>`
      : "";
  const promiseFact = promiseResolution
    ? `<article><span>PROMESA PÚBLICA</span><strong>${promiseResolution.successful ? "PALABRA CUMPLIDA" : "LA FRASE VOLVIÓ EN TU CONTRA"}</strong><p>Habías prometido ${promiseResolution.label.toLowerCase()}. ${promiseResolution.successful ? `La cumpliste y ganaste ${promiseResolution.fameDelta} de fama.` : `No la cumpliste y perdiste ${Math.abs(promiseResolution.fameDelta)} de fama.`}</p></article>`
    : "";
  const teammateResult = gameState.lastMatchupResult?.teammate;
  const rivalResult = gameState.lastMatchupResult?.rival;
  const matchupFacts = `
    ${teammateResult ? `<article><span>COMPAÑERO DE EQUIPO</span><strong>${teammateResult.name.toUpperCase()} · P${teammateResult.position}</strong><p>${teammateResult.wins} ${teammateResult.wins === 1 ? "victoria" : "victorias"}. ${teammateResult.tied ? "Terminaron igualados en el campeonato." : teammateResult.playerAhead ? "Terminaste por delante." : "Terminó por delante tuyo."}</p></article>` : ""}
    ${rivalResult ? `<article><span>ARCHIRRIVAL</span><strong>${rivalResult.name.toUpperCase()} · P${rivalResult.position}</strong><p>${rivalResult.wins} ${rivalResult.wins === 1 ? "victoria" : "victorias"}. ${rivalResult.tied ? "El duelo anual terminó empatado." : rivalResult.playerAhead ? "Le ganaste el duelo de la temporada." : "Te ganó el duelo de la temporada."}</p></article>` : ""}`;
  seasonResultsStory.innerHTML = `
    ${crownFacts}
    ${prestigeFact}
    ${superLicenceFact}
    <article><span>CAMPEONATO</span><strong>${champion ? "CAMPEÓN" : `P${performance.championshipPosition} DE LA TEMPORADA`}</strong><p>Posición media ${formatSingleDecimal(performance.averageFinish)} en ${performance.races} carreras.</p></article>
    <article><span>RESULTADO DEPORTIVO</span><strong>${performance.wins ? `${performance.wins} ${performance.wins === 1 ? "VICTORIA" : "VICTORIAS"}` : "SIN VICTORIAS"}</strong><p>${performance.podiums ? `${performance.podiums} ${performance.podiums === 1 ? "podio" : "podios"} y ${performance.points} puntos.` : `No hubo podios; cerraste el año con ${performance.points} puntos.`}</p></article>
    ${matchupFacts}
    ${promiseFact}
    ${sponsorSettlementMarkup()}
    <article><span>PROGRAMA DE DESARROLLO</span><strong>${programReview?.successful ? "OBJETIVOS CUMPLIDOS" : programReview ? "REVISIÓN PENDIENTE" : "RUTA INDEPENDIENTE"}</strong><p>${programCopy}</p></article>`;
  const actionCopy = {
    retire: "No habrá otra pretemporada: llegó el momento de cerrar la carrera profesional.",
    bankrupt: `No alcanzó la plata para pagar el asiento: faltaron ${formatMoney(gameState.seatShortfall)}. El equipo rescinde el contrato y tu carrera termina acá.`,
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
    : ["retire", "bankrupt"].includes(gameState.pendingSeasonEndAction)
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
  if (gameState.pendingSeasonEndAction === "bankrupt") {
    showUnpaidSeatGameOver();
    return;
  }
  if (gameState.pendingSeasonEndAction === "retire") {
    showPlayerRetirement();
    return;
  }
  if (gameState.pendingSeasonEndAction === "market") {
    showTransferMarket();
    return;
  }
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
  gameState.value = Math.max(0, gameState.value - gameState.seasonStoreValueBonus);
  gameState.seasonStoreValueBonus = 0;
  storeItems.filter((item) => item.category !== "lifestyle").forEach((item) => gameState.ownedItems.delete(item.id));
  gameState.currentYear += 1;
  gameState.age += 1;
  gameState.seasonStartStats = { ...gameState.stats };
  applyNaturalDevelopment(gameState.age, { form: completedSeasonForm, physioActive: physioWasActive });
  gameState.ownedItems.delete("physio");
  gameState.physioActiveSeason = null;
  gameState.seasonPerformance = null;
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
  gameState.simonState = null;
  gameState.memoryState = null;
  gameState.challengeState = null;
  gameState.eventSummary = null;
  gameState.contractSettledSeason = null;
  gameState.lastContractSettlement = null;
  gameState.sponsorSettledSeason = null;
  gameState.pendingSeasonEndAction = null;
  gameState.pendingPressConference = false;
  gameState.pressConference = null;
  gameState.trainingDraft = { ...gameState.trainingPlan };
  refreshSponsorOffers();
  decisionGrid.innerHTML = "";
  decisionButtons = [];
  resetCareerEventFlow();
  updateSeasonEventCopy();
  renderDecisionCards();
  careerSubtitle.textContent = `${teams[gameState.selectedTeam].name.toUpperCase()} · ${gameState.currentYear} · ${gameState.age} AÑOS`;
  careerChampionship.textContent = playerChampionshipName().toUpperCase();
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
  const baseProbability = inverseConsistency * 0.12;
  return clampValue(baseProbability + (card.seasonRiskBonus ?? 0), 0.5, 45);
}

function riskLabel(probability) {
  if (probability < 6) return "RIESGO BAJO";
  if (probability < 13) return "RIESGO MEDIO";
  if (probability < 20) return "RIESGO ALTO";
  return "RIESGO EXTREMO";
}

function shuffled(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function cardAvailableForCareer(card) {
  return gameState.age >= (card.minAge ?? 8);
}

function legendaryCardChance() {
  if (gameState.legendaryCardSeen || gameState.age < 12) return 0;
  const earnedMoment = gameState.careerResults.wins >= 1 || gameState.fame >= 8 || careerAverage() >= 62;
  if (!earnedMoment) return 0;
  if (gameState.age >= 20 && careerAverage() >= 78 && gameState.fame >= 35) return 0.003;
  if (gameState.age >= 18) return 0.002;
  return 0.001;
}

function rareCardChance() {
  if (gameState.age < 12) return 0.12;
  if (gameState.age < 16) return 0.16;
  return 0.2;
}

function drawCareerCards(count = 3, random = Math.random) {
  const eligibleCards = careerCards.filter(cardAvailableForCareer);
  let availableCards = eligibleCards.filter((card) => (
    !gameState.usedCardIds.has(card.id)
    && (card.rarity !== "legendary" || !gameState.legendaryCardSeen)
  ));

  const availableStandardCards = availableCards.filter((card) => card.rarity !== "legendary");
  if (availableStandardCards.length < count) {
    gameState.usedCardIds = new Set(
      [...gameState.usedCardIds].filter((cardId) => getCareerCard(cardId)?.rarity === "legendary")
    );
    availableCards = eligibleCards.filter((card) => card.rarity !== "legendary" || !gameState.legendaryCardSeen);
  }

  const drawnCards = [];
  const pools = {
    normal: availableCards.filter((card) => card.rarity === "normal"),
    rare: availableCards.filter((card) => card.rarity === "rare"),
    legendary: availableCards.filter((card) => card.rarity === "legendary")
  };
  const takeCard = (rarity) => {
    const pool = pools[rarity];
    if (!pool.length) return null;
    const index = Math.floor(random() * pool.length);
    return pool.splice(index, 1)[0];
  };

  if (pools.legendary.length && random() < legendaryCardChance()) {
    const legendary = takeCard("legendary");
    if (legendary) {
      drawnCards.push(legendary);
      gameState.legendaryCardSeen = true;
    }
  }

  let rareCount = 0;
  while (drawnCards.length < count) {
    const wantsRare = rareCount < 2 && pools.rare.length && random() < rareCardChance();
    let card = takeCard(wantsRare ? "rare" : "normal");
    if (!card) card = takeCard(wantsRare ? "normal" : "rare");
    if (!card) break;
    if (card.rarity === "rare") rareCount += 1;
    drawnCards.push(card);
  }
  drawnCards.forEach((card) => gameState.usedCardIds.add(card.id));
  return shuffled(drawnCards, random);
}

function renderDecisionCards() {
  if (!gameState.currentEventCards.length) gameState.currentEventCards = drawCareerCards(3);
  const seasonCardLocked = gameState.decisionMade || gameState.cardSelectionSeason === gameState.season;

  decisionGrid.innerHTML = gameState.currentEventCards.map((card, index) => {
    const probability = gameState.currentEventRisks[card.id] ?? crashProbability(card);
    gameState.currentEventRisks[card.id] = probability;
    const temporaryPenalty = Object.keys(card.temporaryEffects).length
      ? `<span class="decision-card__impact decision-card__impact--temporary"><small>POR 1 TEMPORADA</small><b>${formatCardEffects(card.temporaryEffects)}</b></span>`
      : "";
    const permanentPenalty = Object.keys(card.permanentPenalties ?? {}).length
      ? `<span class="decision-card__impact decision-card__impact--permanent"><small>PENALIZACIÓN FIJA</small><b>${formatCardEffects(card.permanentPenalties)}</b></span>`
      : "";
    const riskChange = card.seasonRiskBonus > 0
      ? `<em class="is-higher">+${card.seasonRiskBonus}% RIESGO ESTA TEMPORADA</em>`
      : card.seasonRiskBonus < 0
        ? `<em class="is-lower">${card.seasonRiskBonus}% RIESGO ESTA TEMPORADA</em>`
        : `<em>SIN CAMBIO TEMPORAL</em>`;
    const selected = gameState.decisionChoice === card.id;

    return `
      <button class="decision-card decision-card--${card.rarity}${selected ? " is-selected" : ""}" type="button" data-card-id="${card.id}"${seasonCardLocked ? " disabled" : ""}>
        <span class="decision-card__number">${String(index + 1).padStart(2, "0")}</span>
        <span class="decision-card__rarity">${CARD_RARITIES[card.rarity].label}</span>
        <strong>${card.title.toUpperCase()}</strong>
        <span class="decision-card__impact decision-card__impact--gain"><small>MEJORA</small><b>${formatCardEffects(card.effects)}</b></span>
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
    const previousValue = gameState.stats[stat];
    gameState.stats[stat] = clampValue(gameState.stats[stat] + modifier, 1, 99);
    gameState.temporaryModifiers.push({
      cardId: card.id,
      stat,
      modifier: gameState.stats[stat] - previousValue,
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
  if (gameState.decisionMade || gameState.cardSelectionSeason === gameState.season) return;
  const card = getCareerCard(cardId);
  gameState.decisionChoice = cardId;
  decisionButtons.forEach((button) => {
    button.classList.toggle("is-selected", button === selectedButton);
  });
  continueDecisionButton.disabled = false;
  decisionSelectionStatus.textContent = `${card.title.toUpperCase()} · LISTA PARA CONFIRMAR`;
}

const storyDecisions = [
  {
    id: "fan-zone",
    minAge: 16,
    minFame: 15,
    title: "Los chicos siguen esperando",
    copy: "Terminó la actividad de pista y todavía queda una fila de familias junto al box. El equipo ya quiere cerrar.",
    options: [
      { id: "stay", title: "QUEDARTE CON ELLOS", copy: "Firmás, escuchás y llegás más cansado al análisis.", effects: { fame: 2, form: -1 } },
      { id: "brief", title: "HACER UNA FILA RÁPIDA", copy: "Acordás diez minutos y después volvés con el ingeniero.", effects: { fame: 1 } },
      { id: "leave", title: "PRIORIZAR EL DEBRIEF", copy: "Te vas directo a trabajar los datos de la próxima fecha.", effects: { pace: 1, fame: -1 } }
    ]
  },
  {
    id: "sponsor-appearance",
    minAge: 14,
    requiresSponsor: true,
    title: "El patrocinador pide una aparición",
    copy: "La marca que ayuda con el asiento organizó una actividad antes de la carrera. El horario invade tu descanso.",
    options: [
      { id: "full", title: "CUMPLIR CON LA MARCA", copy: "Te quedás hasta el final. El patrocinador responde, pero llegás agotado al fin de semana.", effects: { budget: 12000, fame: 2, form: -2 } },
      { id: "short", title: "PACTAR UNA APARICIÓN BREVE", copy: "Cumplís una parte del compromiso y todavía reservás tiempo para descansar.", effects: { budget: 6000, fame: 1, form: 1 } },
      { id: "skip", title: "CANCELAR Y ENTRENAR", copy: "Usás toda la tarde para preparar la carrera. Llegás más fuerte y afinás tu ritmo, aunque la marca queda molesta.", effects: { pace: 1, fitness: 1, form: 2, fame: -2 } }
    ]
  },
  {
    id: "repair-fund",
    maxAge: 20,
    requiresPaidSeat: true,
    title: "Faltan piezas para la próxima fecha",
    copy: "El equipo propone que aportes capital para asegurar repuestos. Si no entran, el kart correrá con material usado.",
    options: [
      { id: "pay", title: "APORTAR USD 12.000", copy: "Compran el material y el box valora el compromiso.", effects: { budget: -12000, consistency: 1 } },
      { id: "split", title: "PAGAR LA MITAD", copy: "El equipo completa el resto y ajusta el plan técnico.", effects: { budget: -6000, form: 1 } },
      { id: "refuse", title: "NO PONER MÁS DINERO", copy: "Protegés tu carrera financiera, pero el vínculo se enfría.", effects: { fame: -1 } }
    ]
  },
  {
    id: "teammate-data",
    title: "Tu compañero pide la telemetría",
    copy: "Encontraste una línea muy rápida. Compartirla puede mejorar al equipo, pero también darle una ventaja directa.",
    options: [
      { id: "share", title: "COMPARTIR TODO", copy: "El equipo progresa y tu compañero te devuelve información.", effects: { pace: 1 } },
      { id: "exchange", title: "INTERCAMBIAR DATOS", copy: "Comparan las dos vueltas y encuentran una referencia más estable.", effects: { consistency: 1 } },
      { id: "keep", title: "GUARDAR TU VENTAJA", copy: "Tu vuelta sigue siendo tuya, pero el box toma nota.", effects: { speed: 1 } }
    ]
  },
  {
    id: "unsafe-setup",
    title: "No confiás en el ajuste del kart",
    copy: "El mecánico cree que el tren delantero va a funcionar. Vos sentís que puede volverse inestable en carrera.",
    options: [
      { id: "insist", title: "PEDIR QUE LO CAMBIEN", copy: "Defendés tu lectura aunque retrase el trabajo del box.", effects: { consistency: 1, form: 1 } },
      { id: "trust", title: "CONFIAR EN EL EQUIPO", copy: "Aceptás el plan y trabajás para adaptarte al ajuste.", effects: { pace: 1 } },
      { id: "limit", title: "PROBARLO SIN FORZAR", copy: "Juntás evidencia antes de decidir y reducís el riesgo.", effects: { aggression: -1, consistency: 2 } }
    ]
  },
  {
    id: "local-media",
    minAge: 14,
    minFame: 8,
    title: "La radio local quiere una frase fuerte",
    copy: "Te piden que prometas una victoria. Puede atraer atención o convertir una mala carrera en presión pública.",
    options: [
      { id: "promise", title: "PROMETER QUE VAS A GANAR", copy: "La nota explota y todos miran tu próxima carrera.", effects: { fame: 3, form: -1 } },
      { id: "measured", title: "HABLAR DE PROGRESO", copy: "No generás un titular enorme, pero sonás sólido.", effects: { fame: 1 } },
      { id: "team", title: "DESTACAR AL EQUIPO", copy: "Compartís el mérito antes de que llegue el resultado.", effects: { fame: 1 } }
    ]
  },
  {
    id: "team-call",
    minAge: 14,
    excludedDisciplines: ["karting"],
    title: "El box te pide conservar la posición",
    copy: "Tu compañero está delante y el equipo teme que una pelea deje a los dos afuera. Todavía ves un hueco.",
    options: [
      { id: "obey", title: "MANTENER POSICIÓN", copy: "Asegurás el resultado colectivo y evitás daños.", effects: { consistency: 1 } },
      { id: "ask", title: "PEDIR UNA VUELTA PARA ATACAR", copy: "El box te da una oportunidad antes de congelar posiciones.", effects: { aggression: 1 } },
      { id: "attack", title: "ATACAR SIN PERMISO", copy: "Buscás el resultado propio y asumís toda la consecuencia.", effects: { speed: 2, consistency: -1 } }
    ]
  },
  {
    id: "community-kart",
    minAge: 16,
    minFame: 12,
    title: "El club necesita reparar un kart escuela",
    copy: "La comisión te pide ayuda para que otros chicos puedan probar. Tu presupuesto sigue siendo limitado.",
    options: [
      { id: "fund", title: "APORTAR USD 8.000", copy: "El kart vuelve a pista y tu nombre empieza a circular.", effects: { budget: -8000, fame: 2 } },
      { id: "clinic", title: "DAR UNA CLÍNICA GRATUITA", copy: "Aportás tiempo y conocimiento sin tocar tanto el capital.", effects: { form: -1, fame: 2 } },
      { id: "decline", title: "CONCENTRARTE EN TU CARRERA", copy: "No desviás recursos y aprovechás la tarde para entrenar.", effects: { fitness: 1 } }
    ]
  },
  {
    id: "engineer-board",
    minAge: 10,
    title: "Cómo atacar la curva lenta",
    copy: "El ingeniero te muestra dos líneas posibles, pero la práctica alcanza para trabajar una sola. Tenés que elegir qué priorizar.",
    options: [
      { id: "propose", title: "TRABAJAR LA SALIDA", copy: "Buscás acelerar antes para ganar tiempo durante toda la recta.", effects: { pace: 1 } },
      { id: "test", title: "COMPARAR LAS DOS LÍNEAS", copy: "Usás la sesión para medir ambas opciones y reducir errores.", effects: { consistency: 1 } },
      { id: "execute", title: "PULIR LA FRENADA", copy: "Seguís el plan del box y salís de la práctica con más confianza.", effects: { form: 1 } }
    ]
  },
  {
    id: "home-kart-club",
    minAge: 16,
    minFame: 15,
    excludedDisciplines: ["karting"],
    requiresHistory: true,
    title: "La visita al kartódromo donde empezaste",
    copy: "El club organiza una jornada para chicos y quiere que vuelvas. Coincide con una sesión importante de preparación.",
    options: [
      { id: "attend", title: "IR Y QUEDARTE CON TODOS", copy: "Volvés al origen y dedicás la tarde completa a la comunidad.", effects: { fame: 2, form: -1 } },
      { id: "short-visit", title: "HACER UNA VISITA CORTA", copy: "Saludás, das unas vueltas y llegás a tiempo al simulador.", effects: { fame: 1 } },
      { id: "video", title: "MANDAR UN MENSAJE EN VIDEO", copy: "Protegés la preparación, aunque la distancia se nota.", effects: { pace: 1 } }
    ]
  },
  {
    id: "school-week",
    maxAge: 15,
    title: "La prueba coincide con una semana de exámenes",
    copy: "Tu familia, la escuela y el equipo tienen calendarios distintos. Hay que proteger la carrera sin abandonar el estudio.",
    options: [
      { id: "reschedule", title: "REPROGRAMAR EL SIMULADOR", copy: "Cambiás el horario, rendís y llegás con un plan más ordenado.", effects: { consistency: 1 } },
      { id: "short", title: "HACER UNA SESIÓN MÁS CORTA", copy: "Trabajás sólo las curvas importantes y reservás tiempo para estudiar.", effects: { pace: 1, form: -1 } },
      { id: "rest", title: "DESCANSAR DESPUÉS DEL EXAMEN", copy: "No sumás vueltas, pero llegás a la fecha con la cabeza despejada.", effects: { form: 1 } }
    ]
  },
  {
    id: "family-extra-race",
    maxAge: 13,
    requiresPaidSeat: true,
    title: "Apareció una fecha extra",
    copy: "El campeonato ofrece una carrera adicional. Tu familia puede estirar el presupuesto, pero cada viaje reduce el margen para reparaciones.",
    options: [
      { id: "travel", title: "CORRER Y PAGAR USD 9.000", copy: "Sumás experiencia real, aunque el capital queda más ajustado.", effects: { budget: -9000, pace: 1 } },
      { id: "test", title: "HACER UNA PRUEBA LOCAL", copy: "Gastás menos y trabajás con calma sobre el mismo material.", effects: { budget: -4000, consistency: 1 } },
      { id: "save", title: "GUARDAR EL PRESUPUESTO", copy: "No agregás kilómetros, pero asegurás repuestos para las fechas oficiales.", effects: { form: 1 } }
    ]
  },
  {
    id: "rain-practice",
    maxAge: 15,
    title: "La pista se mojó durante la práctica",
    copy: "El entrenador ofrece seguir con una sesión supervisada. Es una oportunidad para aprender, pero el margen de error es menor.",
    options: [
      { id: "learn", title: "SEGUIR CON SUPERVISIÓN", copy: "Trabajás referencias de lluvia a baja velocidad y entendés mejor el agarre.", effects: { pace: 1, form: -1 } },
      { id: "observe", title: "MIRAR DESDE EL BOX", copy: "Estudiás las líneas de los mayores sin arriesgar el material.", effects: { consistency: 1 } },
      { id: "stop", title: "GUARDAR EL KART", copy: "Priorizás el material y llegás descansado a la próxima sesión.", effects: { form: 1 } }
    ]
  }
];

function storyDecisionEligible(decision) {
  const discipline = teamDiscipline(gameState.selectedTeam);
  if (gameState.age < (decision.minAge ?? 8) || gameState.age > (decision.maxAge ?? MOTORSPORT_RETIREMENT_AGE)) return false;
  if (gameState.fame < (decision.minFame ?? 0)) return false;
  if (decision.disciplines && !decision.disciplines.includes(discipline)) return false;
  if (decision.excludedDisciplines?.includes(discipline)) return false;
  if (decision.requiresSponsor && !gameState.activeSponsors.length) return false;
  if (decision.requiresPaidSeat && !(gameState.contract?.annualCost > 0)) return false;
  if (decision.requiresHistory && !gameState.careerHistory.length) return false;
  return true;
}

function eligibleStoryDecisions() {
  return storyDecisions.filter(storyDecisionEligible);
}

function pickStoryDecision(random = Math.random) {
  const eligible = eligibleStoryDecisions();
  let candidates = eligible.filter((decision) => decision.id !== gameState.storyDecisionId && !gameState.usedStoryDecisionIds.has(decision.id));
  if (!candidates.length) {
    gameState.usedStoryDecisionIds.clear();
    candidates = eligible.filter((decision) => decision.id !== gameState.storyDecisionId);
  }
  if (!candidates.length) candidates = eligible;
  const decision = candidates[Math.floor(random() * candidates.length)] ?? storyDecisions.find((item) => item.id === "teammate-data");
  gameState.usedStoryDecisionIds.add(decision.id);
  return decision;
}

const STORY_EFFECT_KEYS = new Set(["speed", "pace", "fitness", "aggression", "consistency", "budget", "fame", "form"]);

function invalidStoryDecisionEffectKeys() {
  return storyDecisions.flatMap((decision) => decision.options.flatMap((option) => (
    Object.keys(option.effects).filter((key) => !STORY_EFFECT_KEYS.has(key)).map((key) => `${decision.id}:${option.id}:${key}`)
  )));
}

function storyEffectSummary(effects) {
  const items = [];
  ["speed", "pace", "fitness", "aggression", "consistency"].forEach((stat) => {
    if (effects[stat]) items.push(`${effects[stat] > 0 ? "+" : ""}${effects[stat]} ${statLabels[stat]}`);
  });
  if (effects.budget) items.push(`${effects.budget > 0 ? "+" : "−"}${formatMoney(Math.abs(effects.budget))}`);
  if (effects.fame) items.push(`${effects.fame > 0 ? "+" : ""}${effects.fame} FAMA`);
  if (effects.form) items.push(`${effects.form > 0 ? "+" : ""}${effects.form} FORMA`);
  return items.join(" · ");
}

function renderStoryDecision() {
  const decision = pickStoryDecision();
  gameState.storyDecisionId = decision.id;
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
  storyDecisionTitle.textContent = decision.title;
  storyDecisionCopy.textContent = decision.copy;
  storyDecisionOptions.innerHTML = decision.options.map((option, index) => {
    const cannotAfford = (option.effects.budget ?? 0) < 0 && gameState.budget < Math.abs(option.effects.budget);
    return `<label class="story-option${cannotAfford ? " is-unavailable" : ""}"><input type="radio" name="storyDecision" value="${option.id}"${cannotAfford ? " disabled" : ""}><span><small>OPCIÓN ${index + 1}</small><strong>${option.title}</strong><p>${option.copy}</p>${cannotAfford ? "<b>CAPITAL INSUFICIENTE</b>" : ""}</span></label>`;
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
  storyDecisionResultCopy.textContent = option.copy;
  storyDecisionResult.hidden = false;
  updateCareerStats();
  storyDecisionResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function confirmDecisionCard() {
  if (!gameState.decisionChoice || gameState.decisionMade || gameState.cardSelectionSeason === gameState.season) return;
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
    resultCopy += ` La prueba terminó con un accidente, tu forma bajó 2 puntos y reparar el vehículo costó ${formatMoney(damageCost)}.`;
  } else {
    gameState.form = clampValue(gameState.form + 1, -5, 5);
    resultCopy += " Terminaste la prueba sin daños y tu forma subió 1 punto.";
  }

  gameState.decisionMade = true;
  gameState.cardSelectionSeason = gameState.season;
  gameState.decisionOutcome = { crashed, damageCost, probability, resultCopy };
  gameState.value += card.rarity === "legendary" ? 75000 : card.rarity === "rare" ? 40000 : 25000;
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
  simon: { title: "Las señales del ingeniero", lead: "Mirá las señales numeradas y repetilas en orden. Son 4 rondas de 3 a 6 señales. Podés pensar sin límite; un error termina la prueba." },
  memory: { title: "Memoria de box", lead: "Encontrá las 6 parejas dando vuelta dos cartas por turno. No hay reloj; el quinto error termina la prueba." },
  shifting: { title: "Cambios al corte", lead: "Encadená tres cambios dentro de la ventana verde sin castigar el motor.", panel: "challenge" },
  racingline: { title: "La trazada ideal", lead: "Resolvé 3 curvas sin límite de tiempo. El ápice es el punto donde más te acercás al interior de la curva; uno tardío prioriza la salida. Leé cada situación y elegí la trazada.", panel: "challenge" },
  tires: { title: "Cuidar para atacar", lead: "Tenés 9 segundos para acumular 6 segundos entre 90° y 101°. Cada clic calienta las gomas; entre clics se enfrían. El tiempo en verde se acumula aunque salgas de la zona.", panel: "challenge" },
  slipstream: { title: "Salir del rebufo", lead: "Iniciá el marcador y hacé otro clic en LANZAR ATAQUE cuando esté en la zona verde. Cuanto más cerca del centro, mejor. Podés esperar otra pasada.", panel: "challenge" },
  telemetry: { title: "La anomalía en los datos", lead: "Elegí el número que más se aleja de los demás en cada uno de los 3 paneles. No hay límite de tiempo.", panel: "challenge" }
};

const prestigeEventTemplates = {
  monaco: { id: "monaco", name: "Gran Premio de Mónaco", kind: "TRIPLE CORONA", disciplines: ["formula"], minRating: 78, minFame: 32, games: ["crucial-enduro"], copy: "Muros cerca, margen mínimo y una carrera que cambia la reputación de cualquier piloto." },
  british: { id: "british", name: "Gran Premio de Inglaterra", kind: "GRAN PREMIO HISTÓRICO", disciplines: ["formula"], minRating: 72, minFame: 22, games: ["crucial-aim"], copy: "Silverstone premia la velocidad sostenida y castiga cualquier error de ritmo." },
  montecarlo: { id: "montecarlo", name: "Rallye Monte-Carlo", kind: "CLÁSICO DEL RALLY", disciplines: ["rally"], minRating: 72, minFame: 20, games: ["crucial-stroop"], copy: "Asfalto, hielo y decisiones de neumáticos convierten cada tramo en una prueba distinta." },
  lemans: { id: "lemans", name: "24 Horas de Le Mans", kind: "TRIPLE CORONA", disciplines: ["endurance"], minRating: 75, minFame: 28, games: ["crucial-enduro", "crucial-falling"], copy: "Tráfico, relevos y una noche completa separan una buena carrera de una victoria histórica." },
  macau: { id: "macau", name: "Guia Race de Macao", kind: "CLÁSICO DE TURISMOS", disciplines: ["touring"], minRating: 73, minFame: 24, games: ["crucial-dodge"], copy: "Un circuito urbano estrecho donde adelantar exige precisión y paciencia." },
  dakar: { id: "dakar", name: "Rally Dakar", kind: "RALLY-RAID MAYOR", disciplines: ["rallyraid"], minRating: 74, minFame: 26, games: ["crucial-grid"], copy: "La navegación y la resistencia importan tanto como la velocidad pura." },
  indy500: { id: "indy500", name: "500 Millas de Indianápolis", kind: "INVITACIÓN · TRIPLE CORONA", disciplines: ["formula", "touring", "endurance", "rally", "rallyraid"], minRating: 82, minFame: 60, games: ["crucial-enduro"], invitation: true, copy: "Tu trayectoria abrió una invitación excepcional. La participación se decide obligatoriamente en pista." }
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
      games: discipline === "rally" ? ["crucial-stroop", "telemetry"] : discipline === "endurance" ? ["crucial-aim", "tires"] : ["reaction", "braking"],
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
  const firstFormulaOneSeason = gameState.selectedTeam === "vertexGrandPrix"
    && !gameState.careerHistory.some((season) => season.teamId === "vertexGrandPrix");
  if (firstFormulaOneSeason) {
    return {
      id: "f1-debut",
      name: "Tu debut en Fórmula 1",
      kind: "PRIMER GRAN PREMIO",
      games: ["crucial-enduro"],
      copy: "Llegaste a la máxima categoría. El tráfico, el ritmo y cada metro de pista importan como nunca antes."
    };
  }

  const previousSeason = gameState.careerHistory.at(-1);
  const championshipContender = previousSeason?.teamId === gameState.selectedTeam
    && previousSeason.position <= 3
    && teamDiscipline(gameState.selectedTeam) !== "karting";
  if (championshipContender && roll < 0.18) {
    return {
      id: `title-decider-${gameState.currentYear}`,
      name: "La carrera que decide el campeonato",
      kind: "DEFINICIÓN DEL TÍTULO",
      games: [roll < 0.03 ? "crucial-enduro" : "crucial-fourline"],
      copy: "Todo el año desemboca en esta fecha. Una decisión limpia puede cambiar el destino del campeonato."
    };
  }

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
  if (season === 1) return 1;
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
  const allGameIds = [...Object.keys(skillGameDefinitions), "crucial-aim", "crucial-grid", "crucial-stroop"];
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

function isCrucialGameId(gameId) {
  return Boolean(CRUCIAL_GAME_DEFINITIONS[gameId]);
}

function crucialGameContext(prestigeEvent) {
  const team = teams[gameState.selectedTeam];
  return {
    eventId: prestigeEvent?.id ?? "",
    discipline: teamDiscipline(gameState.selectedTeam),
    route: team?.route ?? "",
    teamId: gameState.selectedTeam,
    season: gameState.season,
    rating: careerAverage()
  };
}

function activateSkillGame(preferredGameIds = null, prestigeEvent = null) {
  const crucialCandidates = preferredGameIds?.filter(isCrucialGameId) ?? [];
  const gameId = crucialCandidates.length ? randomItem(crucialCandidates) : chooseSkillGame(preferredGameIds);
  if (crucialCandidates.length) gameState.currentSkillGame = gameId;
  const definition = CRUCIAL_GAME_DEFINITIONS[gameId] ?? skillGameDefinitions[gameId];
  skillEventTitle.textContent = prestigeEvent ? prestigeEvent.name : definition.title;
  skillEventLead.textContent = prestigeEvent ? `${prestigeEvent.copy} Desafío: ${definition.lead}` : definition.lead;
  prestigeEventBanner.hidden = !prestigeEvent;
  if (prestigeEvent) {
    prestigeEventName.textContent = prestigeEvent.name;
    prestigeEventCopy.textContent = `${prestigeEvent.kind}. Para ganar, completá el objetivo del desafío con nota mínima de 7,5, sin perder posiciones ni sufrir un incidente.`;
  }
  const activePanel = isCrucialGameId(gameId)
    ? crucialGamePanel
    : definition.panel === "challenge" ? challengeGamePanel : document.querySelector(`#${gameId}-game-panel`);
  skillGamePanels.forEach((panel) => { panel.hidden = panel !== activePanel; });
  gameState.skillResult = null;
  if (isCrucialGameId(gameId)) {
    crucialGameResult.hidden = true;
    crucialGameResult.innerHTML = "";
    CrucialGames.mount(
      crucialGameRoot,
      gameId,
      crucialGameContext(prestigeEvent),
      (result) => finishSkillGame(result, crucialGameResult)
    );
  }
  if (gameId === "braking") resetBrakingGame();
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
      skillEventKicker.textContent = `${interactionStepCopy()} · ${isCrucialGameId(gameState.currentSkillGame) ? "MOMENTO CRUCIAL" : prestigeEvent ? "EVENTO ESPECIAL" : "PRUEBA DE HABILIDAD"}`;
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
  if (milliseconds <= 150) return "LARGADA PERFECTA";
  if (milliseconds <= 200) return "REFLEJO EXCEPCIONAL";
  if (milliseconds <= 300) return "LARGADA NEUTRA";
  if (milliseconds <= 500) return "PERDISTE POSICIONES";
  if (milliseconds <= 1000) return "SALIDA MUY LENTA";
  return "QUEDASTE AL FONDO";
}

function currentSeasonInteraction() {
  return gameState.seasonInteractionPlan[gameState.seasonInteractionIndex] ?? null;
}

function decorateSkillResult(result) {
  if (currentSeasonInteraction()?.type !== "special" || !gameState.currentPrestigeEvent) return result;
  const event = gameState.currentPrestigeEvent;
  const won = result.completed !== false && result.score >= 7.5 && result.positions >= 0 && !result.incident;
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
  const score = falseStart ? 2.5 : clampValue(10.5 - gameState.reactionTimeMs / 85 + (gameState.startStrategy === "attack" ? 0.35 : 0), 1, 10);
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
  brakingStatus.textContent = "";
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

function resetSimonGame() {
  gameState.simonState = { running: false, accepting: false, sequence: [], inputIndex: 0, round: 0, mistakes: 0 };
  simonPads.forEach((pad) => { pad.disabled = true; pad.classList.remove("is-active"); });
  simonStatus.textContent = "";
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
  state.accepting = false;
  simonPads.forEach((item) => { item.disabled = true; });
  state.round += 1;
  if (state.round >= 4) {
    finishSimonGame(true);
    return;
  }
  state.sequence.push(Math.floor(Math.random() * 4));
  const nextTimer = window.setTimeout(showSimonSequence, 650);
  reactionTimers.push(nextTimer);
}

const memoryPieces = [
  { key: "tire", label: "Neumático slick", position: "0% 0%" },
  { key: "helmet", label: "Casco de competición", position: "50% 0%" },
  { key: "radio", label: "Radio de boxes", position: "100% 0%" },
  { key: "wheel", label: "Volante de competición", position: "0% 100%" },
  { key: "flag", label: "Bandera a cuadros", position: "50% 100%" },
  { key: "glove", label: "Guante de competición", position: "100% 100%" }
];

function resetMemoryGame() {
  gameState.memoryState = { running: false, first: null, lock: false, pairs: 0, attempts: 0, mistakes: 0 };
  memoryGrid.innerHTML = "";
  memoryPairs.textContent = "0/6";
  memoryAttempts.textContent = "0/5";
  memoryStatus.textContent = "";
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
  finishSkillGame({ type: "memory", score, positions, incident: false, label: completed ? "Box memorizado" : "Se agotaron los intentos", copy: `Encontraste ${state.pairs} parejas y cometiste ${state.mistakes} errores.` }, memoryResult);
}

function startMemoryGame() {
  const state = gameState.memoryState;
  if (!state || state.running) return;
  state.running = true;
  const cards = shuffled(memoryPieces.flatMap((piece, pairIndex) => [
    { id: `${pairIndex}-a`, pair: pairIndex, piece },
    { id: `${pairIndex}-b`, pair: pairIndex, piece }
  ]));
  memoryGrid.innerHTML = cards.map((card) => `
    <button type="button" data-memory-id="${card.id}" data-memory-pair="${card.pair}" data-memory-label="${card.piece.label}" aria-label="Carta oculta">
      <span class="memory-card-art" style="--memory-position: ${card.piece.position}" aria-hidden="true"></span>
      <span class="memory-card-back" aria-hidden="true"></span>
    </button>
  `).join("");
  memoryStartButton.disabled = true;
  memoryStartButton.textContent = "MEMOTEST EN CURSO";
}

function flipMemoryCard(button) {
  const state = gameState.memoryState;
  if (!state?.running || state.lock || button.classList.contains("is-matched") || button === state.first) return;
  button.classList.add("is-visible");
  button.setAttribute("aria-label", button.dataset.memoryLabel);
  if (!state.first) {
    state.first = button;
    return;
  }
  state.attempts += 1;
  if (state.first.dataset.memoryPair === button.dataset.memoryPair) {
    state.first.classList.add("is-matched");
    button.classList.add("is-matched");
    state.first = null;
    state.pairs += 1;
    memoryPairs.textContent = `${state.pairs}/6`;
    memoryStatus.textContent = "PAREJA ENCONTRADA";
    if (state.pairs >= 6) finishMemoryGame(true);
  } else {
    state.mistakes += 1;
    memoryAttempts.textContent = `${state.mistakes}/5`;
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
      if (state.mistakes >= 5) finishMemoryGame(false);
    }, 650);
    reactionTimers.push(timerId);
  }
}

const challengeGameConfigs = {
  shifting: { category: "CAJA DE CAMBIOS", accent: "#f2b632", counter: "0/3 CAMBIOS", status: "Clavá tres cambios dentro de la franja verde.", start: "ENCENDER EL MOTOR" },
  racingline: { category: "LECTURA DE PISTA", accent: "#9b72e8", counter: "0/3 CURVAS", status: "Cada curva pide una solución distinta. Elegí la trazada correcta.", start: "ABRIR LA VUELTA" },
  tires: { category: "GESTIÓN DE NEUMÁTICOS", accent: "#42c66a", counter: "0,0/6,0 S", status: "Hacé clic para generar temperatura y sostenela entre 90° y 101°.", start: "EMPEZAR STINT" },
  slipstream: { category: "ATAQUE EN REBUFO", accent: "#e10600", counter: "UN INTENTO", status: "Hacé clic en LANZAR ATAQUE cuando el marcador esté en la ventana verde.", start: "CARGAR ATAQUE" },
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
  challengeStatus.textContent = "";
  challengeStartButton.hidden = false;
  challengeStartButton.disabled = false;
  challengeStartButton.className = "reaction-button challenge-start";
  challengeStartButton.textContent = config.start;
  challengeResult.hidden = true;
  challengeArena.innerHTML = `<div class="challenge-readout"><span>${config.category}</span><strong>LISTO</strong></div>`;
}

function challengeMeterMarkup(targetStart, targetWidth, cursor = 2, leftLabel = "MUY PRONTO", rightLabel = "MUY TARDE") {
  return `<div class="challenge-meter-wrap"><div class="challenge-meter"><span class="challenge-meter__zone" style="left:${targetStart}%;width:${targetWidth}%"></span><i class="challenge-meter__cursor" data-challenge-cursor style="left:${cursor}%"></i></div><div class="challenge-meter-labels"><span>${leftLabel}</span><span>ZONA ÓPTIMA</span><span>${rightLabel}</span></div></div>`;
}

function startChallengeTimingRound() {
  const state = gameState.challengeState;
  clearReactionSequence();
  state.running = true;
  state.waiting = false;
  challengeStartButton.disabled = false;
  state.cursor = 2;
  state.direction = 1;
  state.targetWidth = state.gameId === "shifting" ? clampValue(14 + gameState.stats.consistency * 0.1, 15, 24) : clampValue(13 + gameState.stats.pace * 0.11, 15, 25);
  state.targetStart = Math.min(96 - state.targetWidth, state.gameId === "shifting" ? 62 + Math.random() * 12 : 70 + Math.random() * 7);
  challengeArena.innerHTML = challengeMeterMarkup(state.targetStart, state.targetWidth, state.cursor, state.gameId === "shifting" ? "BAJAS RPM" : "SIN IMPULSO", state.gameId === "shifting" ? "CORTE" : "CONTACTO");
  challengeStartButton.className = "reaction-button challenge-start is-running";
  challengeStartButton.textContent = state.gameId === "shifting" ? "CAMBIAR" : "LANZAR ATAQUE";
  challengeStatus.textContent = state.gameId === "shifting" ? "CAMBIÁ DENTRO DE LA ZONA VERDE" : "HACÉ CLIC EN LANZAR ATAQUE DENTRO DE LA ZONA VERDE";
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
  state.waiting = true;
  challengeStartButton.disabled = true;
  const nextTimer = window.setTimeout(startChallengeTimingRound, 650);
  reactionTimers.push(nextTimer);
}

function renderRacingLineChallenge() {
  const state = gameState.challengeState;
  const scenario = state.scenarios[state.round];
  challengeCounter.textContent = `${state.round}/3 CURVAS`;
  challengeArena.innerHTML = `<div><div class="challenge-readout"><span>CURVA ${state.round + 1}</span><strong>${scenario.title}</strong><small>${scenario.copy}</small></div><div class="challenge-grid challenge-grid--three">${scenario.options.map(([value, label]) => `<button class="challenge-choice" type="button" data-challenge-action="racingline" data-value="${value}">${label}</button>`).join("")}</div></div>`;
}

const tireChallengeRules = Object.freeze({
  durationMs: 9000,
  holdTargetMs: 6000,
  idealMin: 90,
  idealMax: 101,
  coolingPerMs: 0.0105,
  heatMin: 10,
  heatVariation: 1.4
});

function coolTireTemperature(temperature, deltaMs) {
  return clampValue(temperature - deltaMs * tireChallengeRules.coolingPerMs, 65, 125);
}

function renderTireChallenge() {
  const state = gameState.challengeState;
  const progress = clampValue((state.temperature - 65) / 60 * 100, 0, 100);
  const heldSeconds = state.heldMs / 1000;
  challengeCounter.textContent = `${heldSeconds.toFixed(1).replace(".", ",")}/6,0 S`;
  challengeArena.innerHTML = `<div class="tire-control"><div class="challenge-readout"><span>TEMPERATURA ACTUAL</span><strong class="challenge-temperature" data-tire-temperature>${Math.round(state.temperature)}°</strong><small>Acumulá 6 segundos en verde · quedan <b data-tire-remaining>9,0</b> s</small></div><div class="tire-temperature-meter"><span aria-hidden="true"></span><i data-tire-marker style="left:${progress}%"></i></div><div class="tire-hold-progress"><i data-tire-hold style="width:${clampValue(state.heldMs / tireChallengeRules.holdTargetMs * 100, 0, 100)}%"></i></div><button class="challenge-choice tire-heat-button" type="button" data-challenge-action="tires" data-value="heat">CALENTAR NEUMÁTICOS</button><p>Cada clic suma entre 10° y 11,4°. Una vez en verde, esperá a rondar los 92° para volver a calentar.</p></div>`;
}

function tireControlOutcome(heldMs, durationMs = tireChallengeRules.durationMs) {
  const ratio = clampValue(heldMs / tireChallengeRules.holdTargetMs, 0, 1);
  return {
    score: 3.5 + ratio * 6.5,
    positions: ratio >= 0.95 ? 3 : ratio >= 0.72 ? 1 : ratio >= 0.45 ? 0 : -1,
    label: ratio >= 0.95 ? "Gomas en ventana" : ratio >= 0.72 ? "Stint controlado" : "Stint fuera de temperatura",
    copy: `Mantuviste los neumáticos en la ventana ideal durante ${(heldMs / 1000).toFixed(1)} de ${(durationMs / 1000).toFixed(1)} segundos.`
  };
}

function updateTireControlDisplay() {
  const state = gameState.challengeState;
  const temperature = challengeArena.querySelector("[data-tire-temperature]");
  const marker = challengeArena.querySelector("[data-tire-marker]");
  const hold = challengeArena.querySelector("[data-tire-hold]");
  const remaining = challengeArena.querySelector("[data-tire-remaining]");
  if (remaining) remaining.textContent = (Math.max(0, tireChallengeRules.durationMs - state.elapsedMs) / 1000).toFixed(1).replace(".", ",");
  if (temperature) temperature.textContent = `${Math.round(state.temperature)}°`;
  if (marker) marker.style.left = `${clampValue((state.temperature - 65) / 60 * 100, 0, 100)}%`;
  if (hold) hold.style.width = `${clampValue(state.heldMs / tireChallengeRules.holdTargetMs * 100, 0, 100)}%`;
  challengeCounter.textContent = `${(state.heldMs / 1000).toFixed(1).replace(".", ",")}/6,0 S`;
}

function startTireControlChallenge() {
  const state = gameState.challengeState;
  Object.assign(state, { temperature: 78, heldMs: 0, elapsedMs: 0, clicks: 0, lastTickAt: performance.now() });
  renderTireChallenge();
  const intervalDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 50;
  const timerId = window.setInterval(() => {
    const now = performance.now();
    const delta = Math.max(0, now - state.lastTickAt);
    state.lastTickAt = now;
    state.elapsedMs += delta;
    state.temperature = coolTireTemperature(state.temperature, delta);
    if (state.temperature >= tireChallengeRules.idealMin && state.temperature <= tireChallengeRules.idealMax) state.heldMs += delta;
    updateTireControlDisplay();
    if (state.elapsedMs >= tireChallengeRules.durationMs) {
      clearReactionSequence();
      const outcome = tireControlOutcome(state.heldMs);
      finishChallengeGame(outcome.score, outcome.positions, outcome.label, outcome.copy);
    }
  }, intervalDelay);
  reactionTimers.push(timerId);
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
  if (!state || state.running || state.waiting || state.completed) return;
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
  if (state.gameId === "racingline") {
    Object.assign(state, { scenarios: shuffled(racingLineScenarios).slice(0, 3), round: 0, correct: 0 });
    renderRacingLineChallenge();
  } else if (state.gameId === "tires") {
    startTireControlChallenge();
  } else if (state.gameId === "telemetry") {
    Object.assign(state, { round: 0, correct: 0 });
    renderTelemetryChallenge();
  }
}

function handleChallengeAction(action, value) {
  const state = gameState.challengeState;
  if (!state?.running || state.completed) return;
  if (action === "racingline") {
    const scenario = state.scenarios[state.round];
    if (value === scenario.answer) state.correct += 1;
    state.round += 1;
    if (state.round >= 3) finishChallengeGame(4 + state.correct * 2, state.correct - 1, state.correct === 3 ? "Lectura perfecta" : "Trazada irregular", `Resolviste correctamente ${state.correct} de 3 curvas.`);
    else renderRacingLineChallenge();
    return;
  }
  if (action === "tires") {
    state.temperature = clampValue(state.temperature + tireChallengeRules.heatMin + Math.random() * tireChallengeRules.heatVariation, 65, 125);
    state.clicks += 1;
    updateTireControlDisplay();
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

function reactionPositionsForMilliseconds(milliseconds, strategy = "balanced", falseStart = false) {
  if (falseStart) return -3;
  const reactionGain = milliseconds <= 150 ? 5
    : milliseconds <= 200 ? 3
      : milliseconds <= 300 ? 0
        : milliseconds <= 400 ? -1
          : milliseconds <= 500 ? -3
            : milliseconds <= 650 ? -5
              : milliseconds <= 850 ? -8
                : milliseconds <= 1000 ? -12
                  : -20;
  const strategyAdjustment = strategy === "attack" && milliseconds <= 500 ? 1 : 0;
  return reactionGain + strategyAdjustment;
}

function reactionPositionsGained() {
  return reactionPositionsForMilliseconds(gameState.reactionTimeMs, gameState.startStrategy, gameState.reactionFalseStart);
}

const externalTrackFactors = {
  karting: [
    { label: "La pista perdió grip con una ráfaga de viento en la primera curva.", score: -0.5, positions: -1 },
    { label: "El mecánico encontró una presión de neumáticos especialmente buena.", score: 0.5, positions: 1 },
    { label: "Un kart lento cerró el hueco justo cuando llegabas a la curva.", score: -0.35, positions: -1 },
    { label: "Una neutralización anuló parte de la ventaja de la largada.", score: 0, positions: 0 },
    { label: "El carril exterior tuvo más adherencia de la esperada.", score: 0.35, positions: 1 }
  ],
  formula: [
    { label: "Una bandera amarilla apareció cuando estabas cerrando tu mejor vuelta.", score: -0.45, positions: -1 },
    { label: "El auto quedó en una ventana aerodinámica especialmente estable.", score: 0.45, positions: 1 },
    { label: "El tráfico te hizo perder tiempo en el sector más rápido.", score: -0.35, positions: -1 },
    { label: "El auto de seguridad neutralizó las diferencias del pelotón.", score: 0, positions: 0 },
    { label: "La temperatura de pista favoreció la puesta a punto elegida.", score: 0.35, positions: 1 }
  ],
  touring: [
    { label: "El tráfico compacto te dejó sin aire limpio durante varias vueltas.", score: -0.4, positions: -1 },
    { label: "Los neumáticos llegaron a temperatura antes que los de tus rivales.", score: 0.45, positions: 1 },
    { label: "Un contacto ajeno dejó restos de fibra en la trazada.", score: -0.3, positions: -1 },
    { label: "La salida del auto de seguridad reagrupó toda la carrera.", score: 0, positions: 0 },
    { label: "La puesta a punto protegió muy bien el neumático delantero.", score: 0.35, positions: 1 }
  ],
  rally: [
    { label: "La lluvia cambió el agarre del tramo después del paso de los primeros autos.", score: -0.5, positions: -1 },
    { label: "Las notas describieron con precisión una zona especialmente rota.", score: 0.5, positions: 1 },
    { label: "Una nube de polvo redujo la visibilidad en una sección rápida.", score: -0.35, positions: -1 },
    { label: "La neutralización del tramo anuló parte de las diferencias.", score: 0, positions: 0 },
    { label: "El orden de largada te entregó una superficie más limpia de lo esperado.", score: 0.35, positions: 1 }
  ],
  endurance: [
    { label: "El tráfico de otra clase apareció justo en la zona más angosta.", score: -0.45, positions: -1 },
    { label: "Una neutralización permitió completar una parada especialmente barata.", score: 0.5, positions: 1 },
    { label: "Un doblado imprevisible cortó el ritmo durante varias curvas.", score: -0.35, positions: -1 },
    { label: "El período de auto de seguridad reagrupó a los líderes.", score: 0, positions: 0 },
    { label: "El consumo quedó por debajo de la previsión del ingeniero.", score: 0.35, positions: 1 }
  ],
  rallyraid: [
    { label: "Una zona de arena blanda obligó a corregir el rumbo.", score: -0.45, positions: -1 },
    { label: "La navegación encontró una huella más rápida entre las dunas.", score: 0.5, positions: 1 },
    { label: "El polvo de otro vehículo redujo la visibilidad durante varios kilómetros.", score: -0.35, positions: -1 },
    { label: "La etapa fue recortada y se neutralizó parte de la diferencia.", score: 0, positions: 0 },
    { label: "La presión elegida funcionó mejor sobre el terreno roto.", score: 0.35, positions: 1 }
  ]
};

function victoryFameReward(age = gameState.age) {
  if (age < 12) return 0;
  if (age < 16) return 1;
  return 2;
}

function projectedEventStartPosition(team, stats = gameState.stats, discipline = teamDiscipline(team), age = gameState.age) {
  const base = discipline === "karting" && age <= 13 ? 12 : 13;
  return clampValue(Math.round(base - (team.pace - 50) / 4 - (stats.speed - 50) / 6), 2, 12);
}

function skillPositionGain(skill, discipline = teamDiscipline(gameState.selectedTeam), age = gameState.age) {
  const earlyExecutionBonus = discipline === "karting" && age <= 13 && skill.score >= 9.2 && skill.positions >= 3 && !skill.incident ? 1 : 0;
  return clampValue(skill.positions + earlyExecutionBonus, -4, 6);
}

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
  const discipline = teamDiscipline(gameState.selectedTeam);
  const externalFactor = randomItem(externalTrackFactors[discipline] ?? externalTrackFactors.formula);
  const effectiveStats = Object.fromEntries(Object.entries(gameState.stats).map(([stat, value]) => [stat, clampValue(value + gameState.form, 1, 99)]));
  const averageStat = Object.values(effectiveStats).reduce((total, value) => total + value, 0) / 5;
  const startPosition = projectedEventStartPosition(team, effectiveStats, discipline, gameState.age);
  const gained = skillPositionGain(skill, discipline, gameState.age);
  const finishPosition = clampValue(startPosition - gained - externalFactor.positions, 1, 12);
  // Incidents come from risks the player chose (attacking start, risky cards, low consistency), not pure luck.
  const incidentChance = (completedSkills.some((item) => item.type === "reaction") && gameState.startStrategy === "attack" ? 0.14 : 0)
    + Math.max(0, 55 - effectiveStats.consistency) * 0.002
    + gameState.seasonCrashRiskBonus / 100;
  const incident = skill.incident || Math.random() < incidentChance;
  const victory = finishPosition === 1 && !incident;
  const incidentCost = incident ? 9000 : 0;
  if (incidentCost) gameState.budget = Math.max(0, gameState.budget - incidentCost);

  // Execution on track is what the player controls, so it carries real weight in the season grade.
  const skillBonus = clampValue((skill.score - 5) * 0.45, -1.5, 2.2);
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
    if (gameState.age >= 14) gameState.fame = Math.min(100, gameState.fame + 1);
  }
  if (incident) gameState.form = clampValue(gameState.form - 1, -5, 5);
  if (victory) {
    const fameReward = victoryFameReward();
    gameState.form = clampValue(gameState.form + 1, -5, 5);
    gameState.fame = Math.min(100, gameState.fame + fameReward);
    gameState.value += 25000;
  }

  const headline = victory
    ? "Una victoria para festejar con el equipo"
    : skill.incident
    ? "Te ganó la ansiedad"
    : score >= 8
      ? "El box empezó a hablar de vos"
      : score >= 6
        ? "Una jornada que deja buenas señales"
        : "Todavía hay tiempo que encontrar";
  const totalCost = gameState.decisionOutcome.damageCost + incidentCost;
  const summary = { card, skill, skillCount: completedSkills.length, externalFactor, startPosition, finishPosition, gained, incident, incidentCost, totalCost, score, headline, victory, fameReward: victory ? victoryFameReward() : 0 };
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
    ? `${driverSurname()} ganó la prueba y sube a lo más alto. La celebración es del equipo; la nota sigue considerando todo el fin de semana.`
    : `${driverSurname()} cerró la jornada desde el puesto ${summary.finishPosition}. La nota combina los momentos de la temporada y lo que ocurrió fuera de tu control.`);
  eventSummaryScore.textContent = formatSingleDecimal(summary.score);
  eventSummaryMoney.classList.toggle("is-negative", summary.totalCost > 0);
  eventSummaryMoney.classList.toggle("is-clean", summary.totalCost === 0);
  eventSummaryMoneyCopy.textContent = summary.totalCost
    ? `USD -${new Intl.NumberFormat("es-AR").format(summary.totalCost)} EN REPARACIONES`
    : "SIN GASTOS EXTRAORDINARIOS";

  const skillCopy = `${summary.skill.copy} El efecto de pista fue ${summary.gained >= 0 ? `ganar ${summary.gained}` : `perder ${Math.abs(summary.gained)}`} ${Math.abs(summary.gained) === 1 ? "posición" : "posiciones"}.`;
  const damageNotes = [];
  if (gameState.decisionOutcome.crashed) {
    damageNotes.push(`La primera prueba terminó con un golpe de ${formatMoney(gameState.decisionOutcome.damageCost)}.`);
  }
  if (summary.incident) {
    damageNotes.push(`Durante la actividad en pista hubo un incidente de ${formatMoney(summary.incidentCost)}.`);
  }
  const incidentCopy = damageNotes.length
    ? damageNotes.join(" ")
    : "Completaste los momentos decisivos sin daños adicionales.";
  eventSummaryFacts.innerHTML = `
    ${eventCrownMilestone ? `<article class="is-crown"><i></i><div><span>${eventCrownMilestone.kicker}</span><p><strong>${eventCrownMilestone.title}</strong> · ${eventCrownMilestone.copy}</p></div></article>` : ""}
    ${prestigeResult ? `<article class="${prestigeResult.won ? "is-victory" : "is-external"}"><i></i><div><span>${prestigeResult.kind}</span><p>${prestigeResult.won ? `Ganaste ${prestigeResult.name}. La victoria queda registrada entre los grandes hitos de tu carrera.` : `Competiste en ${prestigeResult.name}, pero la victoria quedó pendiente.`}</p></div></article>` : ""}
    ${summary.victory ? `<article class="is-victory"><i></i><div><span>VICTORIA</span><p>Ganaste la prueba${summary.fameReward ? `, sumaste ${summary.fameReward} ${summary.fameReward === 1 ? "punto" : "puntos"} de fama` : ""} y agregaste USD 25.000 a tu valor de mercado.</p></div></article>` : ""}
    <article><i></i><div><span>TU DECISIÓN</span><p>${summary.card.title}: ${formatCardEffects(summary.card.effects)} de mejora permanente.${Object.keys(summary.card.permanentPenalties ?? {}).length ? ` Costo permanente: ${formatCardEffects(summary.card.permanentPenalties)}.` : ""}${Object.keys(summary.card.temporaryEffects).length ? ` Efecto temporal: ${formatCardEffects(summary.card.temporaryEffects)}.` : ""}</p></div></article>
    ${summary.skillCount ? `<article><i></i><div><span>TUS PRUEBAS</span><p>${skillCopy}</p></div></article>` : ""}
    <article><i></i><div><span>TU CARÁCTER</span><p>${characterCopy}</p></div></article>
    <article class="is-external"><i></i><div><span>FUERA DE TU CONTROL</span><p>${summary.externalFactor.label}</p></div></article>
    <article class="${summary.incident || gameState.decisionOutcome.crashed ? "is-negative" : "is-positive"}"><i></i><div><span>RESULTADO DEL VEHÍCULO</span><p>${incidentCopy}</p></div></article>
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
    const temporaryDelta = gameState.temporaryModifiers.filter((modifier) => modifier.stat === stat).reduce((total, modifier) => total + modifier.modifier, 0);
    const seasonalDelta = visibleStat(gameState.stats[stat] - temporaryDelta) - visibleStat(seasonStartValue);
    const trendElement = statTrendElements[stat];
    trendElement.textContent = seasonalDelta > 0 ? `▲ +${seasonalDelta}` : seasonalDelta < 0 ? `▼ ${seasonalDelta}` : "—";
    trendElement.className = seasonalDelta > 0 ? "is-up" : seasonalDelta < 0 ? "is-down" : "is-flat";
    trendElement.title = `Variación permanente en ${gameState.currentYear}: ${seasonalDelta > 0 ? "+" : ""}${seasonalDelta}. No incluye Forma ni efectos temporales.`;
  });

  const values = Object.values(effectiveStats);
  careerRating.textContent = Math.round(values.reduce((total, value) => total + value, 0) / values.length);
  careerBudget.textContent = formatMoney(gameState.budget);
  careerValue.textContent = formatMoney(gameState.value);
  careerEarned.textContent = formatMoney(gameState.earned);
  careerWins.textContent = gameState.careerResults.wins;
  careerRaces.textContent = gameState.careerResults.races;
  careerTitles.textContent = gameState.careerResults.titles;
  teammateScorePlayer.textContent = gameState.matchupScores.teammate.player;
  teammateScoreOther.textContent = gameState.matchupScores.teammate.other;
  rivalScorePlayer.textContent = gameState.matchupScores.rival.player;
  rivalScoreOther.textContent = gameState.matchupScores.rival.other;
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
    careerProgramSupport.textContent = `${Math.round(program.fundingRate * 100)}% DEL ASIENTO + ${formatMoney(program.seasonGrant)} · RED SPONSORS +${program.sponsorReach}`;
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
  updateSponsorHud();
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
  careerChampionship.textContent = playerChampionshipName().toUpperCase();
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
window.addEventListener("beforeunload", (event) => {
  if (!gameState.stats || gameState.careerEnded) return;
  event.preventDefault();
  event.returnValue = "";
});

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

  if (!Number.isInteger(number) || number < 1 || number > 99) {
    errorMessage.textContent = "El dorsal tiene que ser un número entero entre 1 y 99.";
    numberInput.setAttribute("aria-invalid", "true");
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
  storeStatus.textContent = "";
  refreshStore();
  storeDialog.showModal();
});

openTrainingButton.addEventListener("click", () => {
  resetTrainingDraft();
  trainingDialog.showModal();
});

openProgramButton.addEventListener("click", () => {
  if (careerDialog.open) careerDialog.close();
  renderProgramDialog();
  programDialog.showModal();
});

openSponsorsButton.addEventListener("click", () => {
  renderSponsorHub();
  sponsorDialog.showModal();
});

sponsorOfferList.addEventListener("click", (event) => {
  const offerButton = event.target.closest("[data-sponsor-offer]");
  if (offerButton) openSponsorNegotiation(offerButton.dataset.sponsorOffer);
});

sponsorNegotiationBack.addEventListener("click", () => {
  gameState.selectedSponsorOfferId = null;
  gameState.sponsorNegotiation = null;
  sponsorNegotiation.hidden = true;
  sponsorOffersSection.hidden = false;
});

sponsorBaseSlider.addEventListener("input", renderSponsorNegotiationPreview);
sponsorDurationSlider.addEventListener("input", renderSponsorNegotiationPreview);
acceptOriginalSponsor.addEventListener("click", acceptOriginalSponsorOffer);
submitSponsorCounter.addEventListener("click", () => submitSponsorCounteroffer());

openCareerProfileButton.addEventListener("click", () => {
  populateHistoryDialog();
  careerDialog.showModal();
});

openChampionshipButton.addEventListener("click", () => {
  renderChampionshipWorld();
  championshipDialog.showModal();
});

storeDialog.addEventListener("click", (event) => {
  const purchaseButton = event.target.closest("[data-buy-item]");
  if (purchaseButton) buyStoreItem(purchaseButton.dataset.buyItem);
  if (event.target === storeDialog) storeDialog.close();
});

careerDialog.addEventListener("click", (event) => {
  if (event.target === careerDialog) careerDialog.close();
});

championshipDialog.addEventListener("click", (event) => {
  if (event.target === championshipDialog) championshipDialog.close();
});

programDialog.addEventListener("click", (event) => {
  if (event.target === programDialog) programDialog.close();
});

sponsorDialog.addEventListener("click", (event) => {
  if (event.target === sponsorDialog) sponsorDialog.close();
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
  gameState.careerEnded = true;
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
  gameState.trainingDraft = { ...gameState.trainingPlan };
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(`#${button.dataset.closeDialog}`).close();
  });
});

uiTourSkip.addEventListener("click", finishUiTour);
uiTourBack.addEventListener("click", () => showUiTourStep(uiTourIndex - 1));
uiTourNext.addEventListener("click", advanceUiTour);
window.addEventListener("resize", positionUiTour);
window.addEventListener("scroll", positionUiTour, true);
document.addEventListener("keydown", (event) => {
  if (!uiTourActive) return;
  if (event.key === "Tab") {
    const controls = [uiTourSkip, uiTourBack, uiTourNext].filter((button) => !button.disabled);
    const currentIndex = controls.indexOf(document.activeElement);
    const direction = event.shiftKey ? -1 : 1;
    const nextIndex = (currentIndex + direction + controls.length) % controls.length;
    event.preventDefault();
    controls[nextIndex].focus();
    return;
  }
  if (event.key === "Escape") finishUiTour();
  if (event.key === "ArrowRight") advanceUiTour();
  if (event.key === "ArrowLeft" && uiTourIndex > 0) showUiTourStep(uiTourIndex - 1);
});

setCountry("", false);
updateIdentityPreview();
renderStore();
route();

/* ---------- Sharing a career ----------
 * The game has no server, so the career is posted to Telemetry One, which keeps it, gives it its own page and
 * draws its picture. Inside the site's iframe the referrer names the site; played on its own, it posts to
 * telemetry-one.com.
 */
const SHARE_DEFAULT_HOST = "https://telemetry-one.com";
const SHARE_HOSTS = [SHARE_DEFAULT_HOST, "https://www.telemetry-one.com", "https://telemetry-1.vercel.app"];
const shareCache = new Map();

function shareHost() {
  try {
    const params = new URLSearchParams(location.search);
    const forced = params.get("shareHost");
    if (forced && /^http:\/\/localhost(:\d+)?$/.test(forced)) return forced;
    const referrer = document.referrer ? new URL(document.referrer).origin : "";
    if (window.parent !== window && (SHARE_HOSTS.includes(referrer) || /^http:\/\/localhost(:\d+)?$/.test(referrer))) return referrer;
  } catch {}
  return SHARE_DEFAULT_HOST;
}

function shareLanguage() {
  try {
    const language = new URLSearchParams(location.search).get("lang") || localStorage.getItem("telemetry-language");
    return language === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

function careerSharePayload(status) {
  const int = (value) => Math.max(0, Math.round(Number(value) || 0));
  const results = gameState.careerResults;
  return {
    v: 1,
    name: nameInput.value.trim() || "Piloto",
    code: codeInput.value.trim().slice(0, 4),
    number: Math.min(999, int(numberInput.value)),
    country: countrySelect.value || "",
    rating: Math.min(100, int(careerAverage())),
    age: Math.min(99, Math.max(5, int(gameState.age))),
    status,
    capital: Math.round(Number(gameState.budget) || 0),
    totals: {
      seasons: gameState.careerHistory.length,
      races: int(results.races),
      wins: int(results.wins),
      podiums: int(results.podiums),
      titles: int(results.titles)
    },
    history: gameState.careerHistory
      .filter((season) => Number(season.position) >= 1)
      .slice(-100)
      .map((season) => ({
        year: int(season.year),
        age: Math.min(99, Math.max(5, int(season.age))),
        team: String(season.teamName || "").slice(0, 60),
        championship: String(season.championship || "").slice(0, 70),
        pos: Math.min(200, int(season.position)),
        races: Math.min(100, int(season.races)),
        wins: Math.min(100, int(season.wins)),
        podiums: Math.min(100, int(season.podiums)),
        points: Math.min(100000, int(season.points)),
        titles: season.titles ? 1 : 0
      }))
  };
}

function saveCareerShare(status) {
  const payload = careerSharePayload(status);
  const key = JSON.stringify(payload);
  if (!shareCache.has(key)) {
    const host = shareHost();
    const lang = shareLanguage();
    const request = fetch(`${host}/api/predestinado/carreras`, { method: "POST", headers: { "Content-Type": "application/json" }, body: key })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data) => ({
        id: data.id,
        url: `${host}${lang === "en" ? "/en" : ""}/juegos/predestinato/carrera/${data.id}`,
        image: `${host}/api/predestinado/carreras/${data.id}/imagen?formato=ig${lang === "en" ? "&lang=en" : ""}`
      }))
      .catch((error) => { shareCache.delete(key); throw error; });
    shareCache.set(key, request);
  }
  return { payload, saved: shareCache.get(key) };
}

function careerShareText(payload) {
  const { wins, titles } = payload.totals;
  return shareLanguage() === "en"
    ? `${payload.name} in El Predestinado: ${titles} ${titles === 1 ? "title" : "titles"}, ${wins} ${wins === 1 ? "win" : "wins"}.`
    : `${payload.name} en El Predestinado: ${titles} ${titles === 1 ? "título" : "títulos"}, ${wins} ${wins === 1 ? "victoria" : "victorias"}.`;
}

document.querySelectorAll("[data-career-share]").forEach((box) => {
  const note = box.querySelector("small");
  const say = (es, en) => { note.textContent = shareLanguage() === "en" ? en : es; };
  box.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-share]");
    if (!button) return;
    const kind = button.dataset.share;
    const status = box.dataset.careerShare === "end" ? (gameState.careerEndStatus || "retired") : "active";
    const { payload, saved } = saveCareerShare(status);
    const text = careerShareText(payload);
    // The tab opens on the click itself (later would be a blocked popup) and goes to the address once the link exists.
    const tab = kind === "x" || kind === "whatsapp" ? window.open("", "_blank") : null;
    if (tab) tab.opener = null;
    let link;
    try {
      if (kind === "image") say("Preparando la imagen…", "Preparing the image…");
      link = await saved;
    } catch {
      if (tab) tab.close();
      say("No se pudo compartir. Probá de nuevo.", "Couldn't share. Try again.");
      return;
    }
    if (kind === "x" || kind === "whatsapp") {
      const address = kind === "x"
        ? `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link.url)}`
        : `https://wa.me/?text=${encodeURIComponent(`${text} ${link.url}`)}`;
      if (tab) tab.location.href = address;
      else window.open(address, "_blank", "noopener");
      return;
    }
    if (kind === "copy") {
      try {
        await navigator.clipboard.writeText(link.url);
        say("Link copiado.", "Link copied.");
      } catch {
        note.textContent = link.url;
      }
      return;
    }
    try {
      const response = await fetch(link.image);
      if (!response.ok) throw new Error(String(response.status));
      const blob = await response.blob();
      const file = new File([blob], `predestinado-${link.id}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text} ${link.url}` }).catch(() => undefined);
      } else {
        const href = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = href;
        anchor.download = file.name;
        document.body.append(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(href), 2000);
      }
      note.textContent = "";
    } catch {
      say("No se pudo crear la imagen. Probá de nuevo.", "Couldn't make the image. Try again.");
    }
  });
});
