const fs = require("node:fs");
const vm = require("node:vm");

class StubElement {
  constructor() {
    this.hidden = false;
    this.disabled = false;
    this.checked = false;
    this.value = "";
    this.textContent = "";
    this.innerHTML = "";
    this.dataset = {};
    this.style = { setProperty() {} };
    this.options = [];
    this.selectedOptions = [];
    this.classList = { add() {}, remove() {}, toggle() {} };
    this.attributes = new Map();
    this.children = [];
    this.opened = false;
    this.queryElements = new Map();
  }
  addEventListener() {}
  append(child) { this.children.push(child); }
  replaceChildren(...children) { this.children = children; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  removeAttribute(name) { this.attributes.delete(name); }
  querySelector(selector) {
    if (!this.queryElements.has(selector)) this.queryElements.set(selector, new StubElement());
    return this.queryElements.get(selector);
  }
  querySelectorAll() { return []; }
  closest() { return null; }
  focus() {}
  scrollIntoView() {}
  showModal() { this.opened = true; }
  close() { this.opened = false; }
}

const elements = new Map();
const bySelector = (selector) => {
  if (!elements.has(selector)) elements.set(selector, new StubElement());
  return elements.get(selector);
};

const countryValues = ["", "Argentina", "Brasil", "Inglaterra", "España", "Francia", "Italia", "Alemania", "Países Bajos", "Bélgica", "Portugal"];
const country = bySelector("#country");
country.options = countryValues.map((value) => ({ value }));
country.value = "Alemania";
country.selectedOptions = [{ dataset: { flag: "assets/flags/de.png" } }];

const countryMenu = bySelector("#country-menu");
countryMenu.querySelectorAll = () => countryValues.slice(1).map((value) => {
  const option = new StubElement();
  option.dataset.value = value;
  return option;
});

const styleOptions = [new StubElement(), new StubElement()];
styleOptions[0].value = "Atacante";
styleOptions[0].checked = true;
styleOptions[1].value = "Calculador";
const difficultyOptions = [new StubElement(), new StubElement(), new StubElement()];
difficultyOptions[1].value = "normal";
difficultyOptions[1].checked = true;

const document = {
  querySelector(selector) {
    if (selector === 'input[name="driverStyle"]:checked') return styleOptions.find((item) => item.checked) ?? null;
    return bySelector(selector);
  },
  querySelectorAll(selector) {
    if (selector === 'input[name="driverStyle"]') return styleOptions;
    if (selector === 'input[name="difficulty"]') return difficultyOptions;
    return [];
  },
  createElement() { return new StubElement(); },
  createTextNode(text) { return { textContent: text }; },
  addEventListener() {}
};

const context = {
  console,
  document,
  Intl,
  Math,
  performance: { now: () => 1000 },
  Event: class Event {},
  window: {
    location: { hash: "" },
    addEventListener() {},
    scrollTo() {},
    setTimeout(callback) { callback(); return 1; },
    clearTimeout() {},
    setInterval() { return 2; },
    clearInterval() {},
    matchMedia() { return { matches: true }; }
  }
};
context.globalThis = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync("cards.js", "utf8"), context, { filename: "cards.js" });
vm.runInContext(fs.readFileSync("world.js", "utf8"), context, { filename: "world.js" });
vm.runInContext(fs.readFileSync("app.js", "utf8"), context, { filename: "app.js" });

const result = vm.runInContext(`(() => {
  nameInput.value = "Jonas Müller";
  codeInput.value = "MUL";
  numberInput.value = "27";
  countrySelect.value = "Alemania";
  selectStartingTeam("solgat");
  gameState.stats = buildInitialStats();
  gameState.seasonStartStats = { ...gameState.stats };
  initializeMotorsportWorld();
  const initialWorldCounts = Object.fromEntries(["f1", "f2", "f3"].map((seriesId) => [seriesId, gameState.motorsportWorld[seriesId].drivers.length]));
  const initialF1Ranks = Object.fromEntries(gameState.motorsportWorld.f1.teams.map((team) => [team.id, team.rank]));
  const initialRetirementNews = gameState.worldNews.filter((item) => item.seriesId === "f1").map((item) => item.copy);
  gameState.currentYear = 2027;
  advanceMotorsportWorld();
  let maximumTeamMovement = Math.max(...gameState.motorsportWorld.f1.teams.map((team) => Math.abs(team.rank - initialF1Ranks[team.id])));
  let worldHasOverageF1Driver = gameState.motorsportWorld.f1.drivers.some((driver) => driver.age > 40);
  let worldSeatCountsRemainValid = true;
  for (let year = 2028; year <= 2038; year += 1) {
    const previousRanks = Object.fromEntries(gameState.motorsportWorld.f1.teams.map((team) => [team.id, team.rank]));
    gameState.currentYear = year;
    advanceMotorsportWorld();
    maximumTeamMovement = Math.max(maximumTeamMovement, ...gameState.motorsportWorld.f1.teams.map((team) => Math.abs(team.rank - previousRanks[team.id])));
    worldHasOverageF1Driver ||= gameState.motorsportWorld.f1.drivers.some((driver) => driver.age > 40);
    worldSeatCountsRemainValid &&= gameState.motorsportWorld.f1.drivers.length === 22 && gameState.motorsportWorld.f2.drivers.length === 22 && gameState.motorsportWorld.f3.drivers.length === 30;
  }
  const generatedWorldDrivers = Object.values(gameState.motorsportWorld).flatMap((series) => series.drivers).filter((driver) => driver.generated).length;
  gameState.currentYear = 2026;
  const startContract = { ...gameState.contract };
  gameState.fame = 12;
  gameState.eventSummary = { victory: true, finishPosition: 1, score: 8.8, incident: false };
  const performance = simulateSeasonPerformance(gameState.eventSummary);
  const payout = settleSeasonContract(performance);
  recordCompletedSeason(performance);
  recordCompletedSeason(performance);
  populateHistoryDialog();
  const historyEntry = { ...gameState.careerHistory[0] };
  const completedHistoryCount = gameState.careerHistory.length;
  const careerHistoryMarkup = careerTimeline.innerHTML;
  gameState.contract.remaining = 1;
  finalizeSeasonAndContinue();
  const seasonResultsOpenedBeforeMarket = seasonResultsDialog.opened && !transferDialog.opened;
  const pendingSeasonEndAction = gameState.pendingSeasonEndAction;
  const renderedSeasonSummary = {
    meta: seasonResultsMeta.textContent,
    title: seasonResultsTitle.textContent,
    rating: seasonResultsRating.textContent,
    learningTitle: seasonResultsLearningTitle.textContent,
    learningCopy: seasonResultsLearningCopy.textContent,
    facts: seasonResultsStory.innerHTML,
    continueLabel: seasonResultsContinueButton.querySelector("span").textContent
  };
  const winlessSeasonNarrative = buildSeasonNarrative({ championshipPosition: 12, wins: 0, podiums: 0, score: 5.2 });
  const pressScheduledForChampion = gameState.pendingPressConference;
  continueAfterSeasonResults();
  const pressOpenedAfterSummary = pressDialog.opened && !seasonResultsDialog.opened;
  answerPressQuestion("formal");
  answerPressQuestion("humble");
  answerPressQuestion("swagger");
  const pressFinished = !pressResult.hidden && gameState.pressConference.answers.length === 3;
  const pressPromiseCreated = { ...gameState.pressPromise };
  pressDialog.close();
  gameState.pendingPressConference = false;
  gameState.programId = "redbull";
  const redBullPressPreferences = [...currentPressProfile().preferred];
  gameState.programId = "mercedes";
  const mercedesPressPreferences = [...currentPressProfile().preferred];
  gameState.programId = null;
  gameState.fame = 0;
  const lowFamePressChance = pressAnswerChance("formal", currentPressProfile(), performance);
  gameState.fame = 100;
  const highFamePressChance = pressAnswerChance("formal", currentPressProfile(), performance);
  gameState.fame = 20;
  gameState.season = 2;
  gameState.pressPromise = { target: "win", label: "GANAR UNA CARRERA", seasonMade: 1 };
  const failedPressPromise = resolvePressPromise({ wins: 0, podiums: 0, championshipPosition: 9 });
  gameState.pressPromise = { target: "podium", label: "SUBIR AL PODIO", seasonMade: 1 };
  const fulfilledPressPromise = resolvePressPromise({ wins: 0, podiums: 1, championshipPosition: 7 });
  seasonResultsDialog.close();
  gameState.contract.remaining = 0;
  const teamIds = buildMarketTeamIds();
  const offers = teamIds.map((teamId, index) => buildMarketContractOffer(teamId, index));
  const programs = buildMarketProgramIds();
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.season = 1;
  gameState.temporaryModifiers = [];
  applyCardEffects(getCareerCard("normal-buscar-el-limite"));
  const permanentBeforeExpiry = { ...gameState.stats };
  expireSeasonalCardPenalties(1);
  const permanentAfterExpiry = { ...gameState.stats };
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.season = 1;
  gameState.temporaryModifiers = [];
  applyCardEffects(getCareerCard("normal-frenada-al-borde"));
  const temporaryBeforeExpiry = { ...gameState.stats };
  expireSeasonalCardPenalties(1);
  const temporaryAfterExpiry = { ...gameState.stats };
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.reinforcementPoints = 7;
  gameState.trainingDraft = { speed: 7, pace: 0, fitness: 0, aggression: 0, consistency: 0 };
  gameState.decisionMade = true;
  applyTraining();
  const trainedInternalSpeed = gameState.stats.speed;
  const trainedVisibleSpeed = visibleStat(gameState.stats.speed);
  const narrowBrakingZone = brakingTargetWidth(35, -3);
  const wideBrakingZone = brakingTargetWidth(80, 3);
  const perfectBrakingOutcome = brakingOutcome(50, 40, 20, 70);
  const missedBrakingOutcome = brakingOutcome(8, 40, 20, 70);
  const interactionCounts = {
    season1: interactionCountForSeason(1, 0.9),
    season2: interactionCountForSeason(2, 0.9),
    season3: interactionCountForSeason(3, 0.9),
    season6Low: interactionCountForSeason(6, 0.2),
    season6High: interactionCountForSeason(6, 0.8)
  };
  const lateInteractionPlan = buildSeasonInteractionPlan(6, 0.8);
  gameState.usedSkillGameIds.clear();
  gameState.lastSkillGame = null;
  const firstSkillCycle = Array.from({ length: 12 }, () => chooseSkillGame());
  const skillAfterCycle = chooseSkillGame();
  const noImmediateSkillRepeat = skillAfterCycle !== firstSkillCycle.at(-1);
  const challengePlaythroughs = {};
  resetChallengeGame("pitstop"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("pitstop", gameState.challengeState.order[gameState.challengeState.index]);
  challengePlaythroughs.pitstop = gameState.skillResult.type;
  resetChallengeGame("racingline"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("racingline", gameState.challengeState.scenarios[gameState.challengeState.round].answer);
  challengePlaythroughs.racingline = gameState.skillResult.type;
  resetChallengeGame("tires"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("tires", "1");
  challengePlaythroughs.tires = gameState.skillResult.type;
  resetChallengeGame("balance"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("balance", gameState.challengeState.sequence[gameState.challengeState.index]);
  challengePlaythroughs.balance = gameState.skillResult.type;
  resetChallengeGame("telemetry"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("telemetry", String(gameState.challengeState.anomalyIndex));
  challengePlaythroughs.telemetry = gameState.skillResult.type;
  resetChallengeGame("slipstream"); startChallengeGame();
  gameState.challengeState.cursor = gameState.challengeState.targetStart + gameState.challengeState.targetWidth / 2;
  stopChallengeTimingRound();
  challengePlaythroughs.slipstream = gameState.skillResult.type;
  resetChallengeGame("shifting"); startChallengeGame();
  while (!gameState.challengeState.completed) {
    gameState.challengeState.cursor = gameState.challengeState.targetStart + gameState.challengeState.targetWidth / 2;
    stopChallengeTimingRound();
  }
  challengePlaythroughs.shifting = gameState.skillResult.type;
  gameState.careerCareScore = 0;
  gameState.form = 0;
  const totalDevelopment = (age, options = {}) => Object.values(buildAgeDevelopment(age, options)).reduce((total, delta) => total + delta, 0);
  const naturalCurve = Object.fromEntries([10, 16, 23, 25, 30, 34, 36, 39].map((age) => [age, totalDevelopment(age, { form: 0 })]));
  const consistencyIsAgeProof = Array.from({ length: 100 }, () => [34, 36, 39, 40]
    .every((age) => buildAgeDevelopment(age, { form: 0 }).consistency >= 0)).every(Boolean);
  const baseDeclineAge = careerDeclineAge(0);
  const positiveFormDeclineAge = careerDeclineAge(3);
  const negativeFormDeclineAge = careerDeclineAge(-3);
  gameState.careerCareScore = 1.5;
  const earlyCareProgressCopy = careerCareProgressCopy();
  gameState.careerCareScore = 12;
  const protectedDeclineAge = careerDeclineAge(0);
  const protectedPeakEndAge = careerPeakEndAge();
  const activePhysioSoftensSomeDeclines = Array.from({ length: 100 }, () => totalDevelopment(36, { form: 0, physioActive: true })).some((total) => total > -2);
  const startingMarketHasVeteranTeam = buildTeamOffers("Alemania").some((teamId) => teams[teamId].veteranOnly);
  const startingOffersAreKarting = buildTeamOffers("Alemania").every((teamId) => !teams[teamId].minAge && teamDiscipline(teamId) === "karting");
  countrySelect.value = "Alemania";
  gameState.selectedTeam = "solgat";
  gameState.age = 11;
  gameState.stats = { speed: 66, pace: 66, fitness: 66, aggression: 66, consistency: 66 };
  gameState.fame = 18;
  const earlyRouteTeamIds = buildMarketTeamIds();
  const earlyRouteDisciplines = [...new Set(earlyRouteTeamIds.map((teamId) => teamDiscipline(teamId)))];
  const officialPointSamples = {
    f2P4: superLicenceAwardFor("grandPrixF2", 4),
    f3P8: superLicenceAwardFor("apexF3", 8),
    frecaP2: superLicenceAwardFor("novaRegional", 2),
    f4P1: superLicenceAwardFor("auroraFormula", 1),
    wecP3: superLicenceAwardFor("endurancePro", 3)
  };
  gameState.currentYear = 2029;
  gameState.age = 21;
  gameState.stats = { speed: 90, pace: 90, fitness: 90, aggression: 90, consistency: 90 };
  gameState.fame = 80;
  gameState.superLicenceHistory = [
    { season: 4, year: 2026, points: 30, singleSeaterEligible: true },
    { season: 5, year: 2027, points: 12, singleSeaterEligible: true },
    { season: 6, year: 2028, points: 0, singleSeaterEligible: true }
  ];
  const rollingPointsExcludeOldSeason = currentSuperLicencePoints() === 12;
  const f1LockedWithoutPoints = !teamAvailableAtAge(teams.vertexGrandPrix, 22);
  gameState.superLicenceHistory = [
    { season: 6, year: 2028, points: 30, singleSeaterEligible: true },
    { season: 7, year: 2029, points: 12, singleSeaterEligible: true }
  ];
  const fullF1Eligibility = formulaOneEligibility(22);
  const f1UnlockedWithRequirements = teamAvailableAtAge(teams.vertexGrandPrix, 22);
  gameState.selectedTeam = "apexF3";
  gameState.age = 18;
  gameState.seasonPerformance = { championshipPosition: 12, score: 5.1 };
  gameState.fame = 28;
  gameState.stats = { speed: 74, pace: 72, fitness: 70, aggression: 69, consistency: 71 };
  const poorFeederOfferIds = buildMarketTeamIds();
  const poorFeederOfferDisciplines = poorFeederOfferIds.map((teamId) => teamDiscipline(teamId));
  gameState.selectedTeam = "auroraFormula";
  gameState.age = 25;
  gameState.stats = { speed: 86, pace: 86, fitness: 86, aggression: 86, consistency: 86 };
  gameState.fame = 72;
  gameState.careerResults.titles = 1;
  const indyInvitation = selectPrestigeEventForSeason(0.1);
  const prestigePlan = addPrestigeInteraction([{ type: "story" }, { type: "skill" }, { type: "story" }], indyInvitation);
  gameState.currentPrestigeEvent = indyInvitation;
  gameState.seasonInteractionPlan = prestigePlan;
  gameState.seasonInteractionIndex = prestigePlan.findIndex((item) => item.type === "special");
  const fameBeforePrestigeWin = gameState.fame;
  const decoratedPrestigeWin = decorateSkillResult({ type: "slipstream", score: 9, positions: 2, incident: false, label: "Ataque limpio", copy: "Completaste el adelantamiento." });
  const prestigeRewardApplied = gameState.fame > fameBeforePrestigeWin && gameState.seasonPrestigeResult?.won;
  gameState.crownMilestones = [];
  gameState.lastCrownMilestones = [];
  gameState.prestigeHistory = ["monaco", "indy500", "lemans"].map((eventId) => ({ eventId, won: true }));
  const eventTripleCrown = evaluateEventCrown("lemans");
  gameState.prestigeHistory.push({ eventId: "dakar", won: true });
  const eventFourthCrown = evaluateEventCrown("dakar");
  gameState.prestigeHistory.push({ eventId: "montecarlo", won: true });
  const eventFifthCrown = evaluateEventCrown("montecarlo");
  const duplicateEventCrown = evaluateEventCrown("montecarlo");
  gameState.lastCrownMilestones = [];
  gameState.careerHistory = [
    { teamId: "vertexGrandPrix", titles: 1, position: 1 },
    { teamId: "pacificIndy", titles: 1, position: 1 }
  ];
  gameState.selectedTeam = "endurancePro";
  const grandTripleCrown = evaluateChampionshipCrown({ titles: 1, championshipPosition: 1 });
  gameState.careerHistory.push({ teamId: "endurancePro", titles: 1, position: 1 });
  gameState.selectedTeam = "titanWrc";
  const grandFourthCrown = evaluateChampionshipCrown({ titles: 1, championshipPosition: 1 });
  gameState.careerHistory.push({ teamId: "titanWrc", titles: 1, position: 1 });
  gameState.selectedTeam = "atacamaRaid";
  const grandFifthCrown = evaluateChampionshipCrown({ titles: 1, championshipPosition: 1 });
  gameState.selectedTeam = "solgat";
  gameState.programId = null;
  gameState.age = 34;
  const age35Offer = buildMarketContractOffer("solgat", 0);
  const age35Programs = buildMarketProgramIds();
  gameState.age = 39;
  const age40TeamIds = buildMarketTeamIds();
  gameState.age = 44;
  const age45Offer = buildMarketContractOffer("solgat", 0);
  const age45TeamIds = buildMarketTeamIds();
  gameState.age = 49;
  const age50TeamIds = buildMarketTeamIds();
  const age50Disciplines = new Set(age50TeamIds.map((teamId) => teams[teamId].discipline));
  const forcedEliteExitAt49 = mustLeaveEliteAtSeasonEnd();
  gameState.selectedTeam = "nordsternTcr";
  const veteranCanContinueAt49 = !mustLeaveEliteAtSeasonEnd();
  gameState.age = 55;
  const mandatoryRetirementAt55 = shouldRetireFromMotorsport();
  return {
    startYears: startContract.years,
    payout,
    performance,
    historyCount: completedHistoryCount,
    historyEntry,
    careerHistoryMarkup,
    trainedInternalSpeed,
    trainedVisibleSpeed,
    offerCount: offers.length,
    durations: offers.map((offer) => offer.years),
    programCount: programs.length,
    hasRealProgramOffer: programs.some((id) => id !== "independent"),
    objectives: buildProgramObjectives("mercedes", 2027).annual.length,
    storyDecisionCount: storyDecisions.length,
    storyOptionsAreTernary: storyDecisions.every((decision) => decision.options.length === 3),
    skillGameIds: Object.keys(skillGameDefinitions),
    challengeGameCount: Object.keys(challengeGameConfigs).length,
    interactionCounts,
    lateInteractionPlan,
    firstSkillCycle,
    noImmediateSkillRepeat,
    challengePlaythroughs,
    narrowBrakingZone,
    wideBrakingZone,
    perfectBrakingOutcome,
    missedBrakingOutcome,
    seasonResultsOpenedBeforeMarket,
    pendingSeasonEndAction,
    renderedSeasonSummary,
    winlessSeasonNarrative,
    pressScheduledForChampion,
    pressOpenedAfterSummary,
    pressFinished,
    pressPromiseCreated,
    redBullPressPreferences,
    mercedesPressPreferences,
    lowFamePressChance,
    highFamePressChance,
    failedPressPromise,
    fulfilledPressPromise,
    strongSeasonSchedulesPress: shouldSchedulePressConference({ championshipPosition: 3, wins: 2, podiums: 4, score: 8.4 }, 0.5),
    poorSeasonSchedulesPress: shouldSchedulePressConference({ championshipPosition: 14, wins: 0, podiums: 0, score: 4.8 }, 0.5),
    steadySeasonSkipsPress: !shouldSchedulePressConference({ championshipPosition: 7, wins: 0, podiums: 1, score: 6.8 }, 0.5),
    cardCounts: Object.fromEntries(Object.keys(CARD_RARITIES).map((rarity) => [rarity, careerCards.filter((card) => card.rarity === rarity).length])),
    duplicateCardBuilds: careerCards.length - new Set(careerCards.map(cardBuildSignature)).size,
    duplicateCardTitles: careerCards.length - new Set(careerCards.map((card) => card.title)).size,
    riskModifierCards: careerCards.filter((card) => card.seasonRiskBonus !== 0).length,
    permanentPenaltyCards: careerCards.filter((card) => Object.keys(card.permanentPenalties ?? {}).length).length,
    temporaryPenaltyCards: careerCards.filter((card) => Object.keys(card.temporaryEffects).length).length,
    invalidCardValues: careerCards.filter((card) => cardPointValue(card) !== CARD_RARITIES[card.rarity].points).map((card) => card.title),
    permanentBeforeExpiry,
    permanentAfterExpiry,
    temporaryBeforeExpiry,
    temporaryAfterExpiry,
    initialWorldCounts,
    maximumTeamMovement,
    worldHasOverageF1Driver,
    worldSeatCountsRemainValid,
    generatedWorldDrivers,
    initialRetirementNews,
    naturalCurve,
    consistencyIsAgeProof,
    baseDeclineAge,
    positiveFormDeclineAge,
    negativeFormDeclineAge,
    earlyCareProgressCopy,
    protectedDeclineAge,
    protectedPeakEndAge,
    activePhysioSoftensSomeDeclines,
    startingMarketHasVeteranTeam,
    startingOffersAreKarting,
    earlyRouteTeamIds,
    earlyRouteDisciplines,
    officialPointSamples,
    rollingPointsExcludeOldSeason,
    f1LockedWithoutPoints,
    fullF1Eligibility,
    f1UnlockedWithRequirements,
    poorFeederOfferIds,
    poorFeederOfferDisciplines,
    indyInvitation,
    prestigePlan,
    decoratedPrestigeWin,
    prestigeRewardApplied,
    eventTripleCrown,
    eventFourthCrown,
    eventFifthCrown,
    duplicateEventCrown,
    grandTripleCrown,
    grandFourthCrown,
    grandFifthCrown,
    age35Offer,
    age35Programs,
    age40TeamIds,
    age40VeteranCount: age40TeamIds.filter((teamId) => teams[teamId].veteranOnly).length,
    age40StandardCount: age40TeamIds.filter((teamId) => !teams[teamId].veteranOnly).length,
    age45Offer,
    age45TeamIds,
    age45VeteranCount: age45TeamIds.filter((teamId) => teams[teamId].veteranOnly).length,
    age50TeamIds,
    age50AllVeteran: age50TeamIds.every((teamId) => teams[teamId].veteranOnly),
    age50DisciplineCount: age50Disciplines.size,
    forcedEliteExitAt49,
    veteranCanContinueAt49,
    mandatoryRetirementAt55
  };
})()`, context);

if (result.offerCount !== 3) throw new Error(`Expected 3 contract offers, got ${result.offerCount}`);
if (!result.hasRealProgramOffer) throw new Error("Expected at least one development programme offer");
if (result.objectives !== 3) throw new Error("Expected three annual programme objectives");
if (result.storyDecisionCount < 8 || !result.storyOptionsAreTernary) throw new Error("Narrative decisions are missing or incomplete");
if (result.skillGameIds.length !== 12 || result.challengeGameCount !== 7) throw new Error("The minigame catalogue does not contain twelve playable games");
if (Object.keys(result.challengePlaythroughs).length !== 7 || Object.entries(result.challengePlaythroughs).some(([expected, actual]) => expected !== actual)) throw new Error("One or more of the seven new minigames cannot reach a valid result");
if (new Set(result.firstSkillCycle).size !== 12 || !result.noImmediateSkillRepeat) throw new Error("A minigame repeated before the complete twelve-game cycle was exhausted");
if (result.interactionCounts.season1 !== 1 || result.interactionCounts.season2 !== 1 || result.interactionCounts.season3 !== 2 || result.interactionCounts.season6Low !== 2 || result.interactionCounts.season6High !== 3) throw new Error("Season interaction pacing is outside the intended 1-2-3 progression");
if (result.lateInteractionPlan.length !== 3 || !result.lateInteractionPlan.some((item) => item.type === "skill") || !result.lateInteractionPlan.some((item) => item.type === "story")) throw new Error("Late-season plans do not mix skill games and decisions");
if (result.wideBrakingZone <= result.narrowBrakingZone) throw new Error("Consistency and form do not expand the braking target");
if (!result.perfectBrakingOutcome.inside || result.perfectBrakingOutcome.score < 9 || result.perfectBrakingOutcome.positions < 3) throw new Error("A centered braking input is not rewarded");
if (result.missedBrakingOutcome.inside || result.missedBrakingOutcome.score >= result.perfectBrakingOutcome.score || result.missedBrakingOutcome.positions !== -1) throw new Error("A missed braking input is not penalized");
if (!result.seasonResultsOpenedBeforeMarket || result.pendingSeasonEndAction !== "market") throw new Error("The market opened before the completed-season summary");
if (!result.renderedSeasonSummary.meta.includes("TEMPORADA") || !result.renderedSeasonSummary.rating || !result.renderedSeasonSummary.learningTitle || !result.renderedSeasonSummary.facts.includes("RESULTADO DEPORTIVO")) throw new Error("The season summary omitted its narrative hierarchy or core facts");
if (result.renderedSeasonSummary.continueLabel !== "IR A LA RUEDA DE PRENSA") throw new Error("The season summary does not announce the press conference as the next step");
if (!result.winlessSeasonNarrative.learningTitle.includes("TERMINAR") || !result.winlessSeasonNarrative.learningCopy.includes("No llegaron las victorias ni los podios")) throw new Error("A winless season does not receive an explicit learning message");
if (!result.pressScheduledForChampion || !result.pressOpenedAfterSummary || !result.pressFinished) throw new Error("The press conference did not run after an exceptional season summary");
if (!result.pressPromiseCreated?.target || result.pressPromiseCreated.seasonMade !== 1) throw new Error("A swagger answer did not create a next-season public promise");
if (!result.redBullPressPreferences.includes("swagger") || !result.redBullPressPreferences.includes("formal")) throw new Error("Red Bull's press identity is incorrect");
if (!result.mercedesPressPreferences.includes("formal") || !result.mercedesPressPreferences.includes("personality")) throw new Error("Mercedes' press identity is incorrect");
if (result.highFamePressChance <= result.lowFamePressChance) throw new Error("Fame does not improve the probability of a well-received answer");
if (result.failedPressPromise.fameDelta !== -4 || result.fulfilledPressPromise.fameDelta !== 4) throw new Error("Public promises do not reward or punish later performance");
if (!result.strongSeasonSchedulesPress || !result.poorSeasonSchedulesPress || !result.steadySeasonSkipsPress) throw new Error("Press conference scheduling does not favor exceptional or disappointing seasons");
if (result.payout <= 0) throw new Error("Expected performance bonuses to pay out");
if (result.performance.races !== 8) throw new Error("Expected eight simulated races");
if (result.historyCount !== 1 || result.historyEntry.teamId !== "solgat" || !result.historyEntry.position || !result.historyEntry.averageFinish) throw new Error("Completed season was not recorded once with its team and classification");
if (!result.careerHistoryMarkup.includes("SOLGAT MOTORSPORT") || !result.careerHistoryMarkup.includes("POS. MEDIA") || result.careerHistoryMarkup.includes("PRIMERA DECISIÓN")) throw new Error("Career history still contains non-season events or omits result statistics");
if (result.trainedInternalSpeed !== 51.4 || result.trainedVisibleSpeed !== 51) throw new Error("Seven reinforcement points no longer equal 1.4 hidden stat points");
if (result.cardCounts.normal !== 70 || result.cardCounts.rare !== 20 || result.cardCounts.legendary !== 10) throw new Error("Card rarity counts changed");
if (result.duplicateCardBuilds) throw new Error(`Found ${result.duplicateCardBuilds} duplicated card builds after normalizing stat order`);
if (result.duplicateCardTitles) throw new Error(`Found ${result.duplicateCardTitles} duplicated card titles`);
if (!result.riskModifierCards) throw new Error("No card exposes a seasonal accident-risk modifier");
if (!result.permanentPenaltyCards || !result.temporaryPenaltyCards) throw new Error("Expected both permanent and temporary penalty cards");
if (result.invalidCardValues.length) throw new Error(`Invalid net card values: ${result.invalidCardValues.join(", ")}`);
if (result.permanentAfterExpiry.speed !== 55 || result.permanentAfterExpiry.consistency !== 48) throw new Error("Permanent card cost was incorrectly reverted");
if (result.temporaryBeforeExpiry.consistency !== 49 || result.temporaryAfterExpiry.consistency !== 50) throw new Error("Temporary card cost did not expire correctly");
if (result.initialWorldCounts.f1 !== 22 || result.initialWorldCounts.f2 !== 22 || result.initialWorldCounts.f3 !== 30) throw new Error("World driver grids do not preserve their seat counts");
if (result.maximumTeamMovement > 2) throw new Error(`A team moved ${result.maximumTeamMovement} positions in one season`);
if (result.worldHasOverageF1Driver) throw new Error("An over-40 driver remained in Formula 1");
if (!result.worldSeatCountsRemainValid) throw new Error("A future season left a category with empty seats");
if (!result.generatedWorldDrivers) throw new Error("No fictional replacement drivers were generated");
if (!result.initialRetirementNews.some((copy) => copy.includes("Lewis Hamilton")) || !result.initialRetirementNews.some((copy) => copy.includes("Fernando Alonso"))) throw new Error("Initial over-age F1 retirements were not processed");
if (result.naturalCurve[10] !== 1 || result.naturalCurve[16] !== 3 || result.naturalCurve[23] !== 2) throw new Error("Early-career development no longer follows the intended slow-fast-slow curve");
if (result.naturalCurve[25] < 1 || result.naturalCurve[25] > 2 || result.naturalCurve[30] < 0 || result.naturalCurve[30] > 1) throw new Error("Peak-age plateau is outside its expected range");
if (result.naturalCurve[34] !== -1 || result.naturalCurve[36] !== -2 || result.naturalCurve[39] !== -3) throw new Error("Late-career decline no longer ramps gradually");
if (!result.consistencyIsAgeProof) throw new Error("Consistency declined because of age");
if (result.baseDeclineAge !== 34 || result.positiveFormDeclineAge !== 35 || result.negativeFormDeclineAge !== 33) throw new Error("Form does not shift the decline window correctly");
if (!result.earlyCareProgressCopy.includes("1,5/4")) throw new Error("Early physio progress is not visible to the player");
if (result.protectedDeclineAge !== 37 || result.protectedPeakEndAge !== 36) throw new Error("Career care does not extend the peak by the maximum three years");
if (!result.activePhysioSoftensSomeDeclines) throw new Error("An active physio never softened fitness decline");
if (result.startingMarketHasVeteranTeam) throw new Error("A late-career team appeared in the starting karting market");
if (!result.startingOffersAreKarting) throw new Error("A non-karting route appeared before the initial karting contract");
if (!result.earlyRouteDisciplines.includes("formula") || !result.earlyRouteDisciplines.some((discipline) => ["touring", "rally", "endurance"].includes(discipline))) throw new Error("The early market does not offer both formula and an alternative motorsport route");
if (JSON.stringify(Object.values(result.officialPointSamples)) !== JSON.stringify([30, 5, 20, 12, 7])) throw new Error("The FIA-aligned sample super licence awards changed");
if (!result.rollingPointsExcludeOldSeason) throw new Error("Super licence points outside the rolling three-year window were counted");
if (!result.f1LockedWithoutPoints || !result.fullF1Eligibility.eligible || !result.f1UnlockedWithRequirements) throw new Error("Formula 1 eligibility does not enforce the super licence requirements");
if (result.poorFeederOfferIds.length !== 3 || result.poorFeederOfferIds[0] !== "apexF3") throw new Error("A poor feeder season did not preserve a renewal plus two alternatives");
if (result.poorFeederOfferDisciplines.slice(1).some((discipline) => ["formula", "karting"].includes(discipline)) || new Set(result.poorFeederOfferDisciplines.slice(1)).size !== 2) throw new Error("A poor feeder season did not open two distinct non-formula routes");
if (result.indyInvitation?.id !== "indy500" || result.prestigePlan.length > 3 || !result.prestigePlan.some((item) => item.type === "special")) throw new Error("Established drivers do not receive a mandatory Indianapolis 500 minigame within the season cap");
if (!result.decoratedPrestigeWin.prestige?.won || !result.prestigeRewardApplied) throw new Error("A prestigious victory is not recorded or rewarded");
if (result.eventTripleCrown?.level !== 3 || !result.eventTripleCrown.copy.includes("Graham Hill") || result.eventFourthCrown?.level !== 4 || result.eventFifthCrown?.level !== 5 || result.duplicateEventCrown !== null) throw new Error("The event Crown does not progress uniquely from three to five victories");
if (result.grandTripleCrown?.level !== 3 || result.grandTripleCrown.copy.includes("Graham Hill") || result.grandFourthCrown?.level !== 4 || result.grandFifthCrown?.level !== 5) throw new Error("The championship Crown does not progress independently from three to five titles");
if (result.age35Offer.agePenalty <= 0 || result.age35Programs.length !== 1 || result.age35Programs[0] !== "independent") throw new Error("The veteran market did not begin for the age-35 season");
if (!result.age40VeteranCount || !result.age40StandardCount) throw new Error("The age-40 market did not mix elite and second-career routes");
if (result.age45Offer.salary >= result.age35Offer.salary || result.age45Offer.agePenalty <= result.age35Offer.agePenalty || result.age45Offer.years !== 1) throw new Error("Age-45 offers are not worse and shorter than age-35 offers");
if (result.age45VeteranCount < 2) throw new Error("Second-career routes do not dominate the age-45 market");
if (!result.age50AllVeteran || result.age50DisciplineCount !== 3) throw new Error("The age-50 market did not force three distinct second-career disciplines");
if (!result.forcedEliteExitAt49 || !result.veteranCanContinueAt49) throw new Error("The mandatory elite exit is applied to the wrong career path");
if (!result.mandatoryRetirementAt55) throw new Error("Definitive retirement is not mandatory at age 55");

console.log(JSON.stringify(result, null, 2));
