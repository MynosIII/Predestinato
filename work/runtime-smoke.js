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
    this.offsetHeight = 190;
    this.queryElements = new Map();
  }
  addEventListener() {}
  removeEventListener() {}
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
  getBoundingClientRect() { return { left: 100, top: 120, right: 600, bottom: 220, width: 500, height: 100 }; }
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
  body: new StubElement(),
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
    innerWidth: 1440,
    innerHeight: 900,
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
vm.runInContext(fs.readFileSync("sponsors.js", "utf8"), context, { filename: "sponsors.js" });
vm.runInContext(fs.readFileSync("world.js", "utf8"), context, { filename: "world.js" });
vm.runInContext(fs.readFileSync("crucial-games.js", "utf8"), context, { filename: "crucial-games.js" });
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
  gameState.usedCardIds.clear();
  gameState.legendaryCardSeen = false;
  const ageEightCards = drawCareerCards(3, () => 0);
  const ageEightCardsAreAppropriate = ageEightCards.every((card) => card.minAge <= 8 && card.rarity !== "legendary");
  gameState.usedCardIds.clear();
  gameState.age = 20;
  gameState.fame = 40;
  gameState.stats = { speed: 82, pace: 82, fitness: 82, aggression: 82, consistency: 82 };
  gameState.careerResults.wins = 3;
  const maximumLegendaryChance = legendaryCardChance();
  const forcedLegendaryHand = drawCareerCards(3, () => 0);
  const forcedLegendaryAppearsOnce = forcedLegendaryHand.filter((card) => card.rarity === "legendary").length === 1
    && drawCareerCards(3, () => 0).every((card) => card.rarity !== "legendary");
  const normalFocusIsSemantic = normalCards.slice(0, 50).every((card, index) => {
    const expected = CARD_STATS[Math.floor(index / 10)];
    return (card.effects[expected] ?? 0) === Math.max(...Object.values(card.effects));
  });
  const rareFocusIsSemantic = rareCards.slice(0, 15).every((card, index) => {
    const expected = ["speed", "pace", "fitness"][Math.floor(index / 5)];
    return (card.effects[expected] ?? 0) === Math.max(...Object.values(card.effects));
  });
  gameState.age = 10;
  gameState.fame = 2;
  gameState.stats = buildInitialStats();
  gameState.careerResults.wins = 0;
  gameState.usedCardIds.clear();
  gameState.legendaryCardSeen = false;
  gameState.activeSponsors = [];
  gameState.careerHistory = [];
  const ageTenDecisionIds = eligibleStoryDecisions().map((decision) => decision.id);
  const ageTenPublicEventsAreBlocked = !["fan-zone", "sponsor-appearance", "local-media", "community-kart", "home-kart-club", "team-call"].some((id) => ageTenDecisionIds.includes(id));
  const sponsorAppearance = storyDecisions.find((decision) => decision.id === "sponsor-appearance");
  const sponsorAppearanceOptions = Object.fromEntries(sponsorAppearance.options.map((option) => [option.id, option.effects]));
  const sponsorAppearanceIsBalanced = sponsorAppearanceOptions.full.form === -2
    && sponsorAppearanceOptions.short.form === 1
    && sponsorAppearanceOptions.skip.pace === 1
    && sponsorAppearanceOptions.skip.fitness === 1
    && sponsorAppearanceOptions.skip.form === 2
    && sponsorAppearanceOptions.skip.fame === -2;
  const ageTenHasEnoughDecisions = ageTenDecisionIds.length >= 5;
  const ageTenVictoryHasNoFame = victoryFameReward(10) === 0;
  const ageTenPressIsBlocked = !shouldSchedulePressConference({ championshipPosition: 1, wins: 3, podiums: 6, score: 9 }, 0);
  gameState.age = 8;
  const initialWorldCounts = Object.fromEntries(worldSeriesOrder.slice(1).map((seriesId) => [seriesId, gameState.motorsportWorld[seriesId].drivers.length]));
  const initialKartingSeries = gameState.motorsportWorld.player;
  const initialKartingPlayer = initialKartingSeries.drivers.find((driver) => driver.isPlayer);
  const kartingPeersMatchPlayerAge = initialKartingSeries.drivers.every((driver) => driver.age === initialKartingPlayer.age);
  const kartingPeerRatingGap = Math.max(...initialKartingSeries.drivers.filter((driver) => !driver.isPlayer).map((driver) => Math.abs(driver.rating - initialKartingPlayer.rating)));
  const kartingDriverPointsStayUnderCap = Math.max(...initialKartingSeries.drivers.map((driver) => driver.points)) <= initialKartingSeries.raceCount * initialKartingSeries.pointsTable[0];
  const kartingTeamPointsStayUnderCap = Math.max(...initialKartingSeries.teams.map((team) => team.points)) <= initialKartingSeries.raceCount * (initialKartingSeries.pointsTable[0] + initialKartingSeries.pointsTable[1]);
  const kartingRaceWinsAreCoherent = initialKartingSeries.drivers.reduce((total, driver) => total + driver.wins, 0) === initialKartingSeries.raceCount;
  const legacyKartingSeries = createPlayerChampionship();
  legacyKartingSeries.formatVersion = 1;
  legacyKartingSeries.drivers[0].points = 41;
  legacyKartingSeries.drivers[1].points = 484;
  const legacyKartingDetected = playerChampionshipNeedsMigration(legacyKartingSeries);
  const legacyKartingMigrated = migratePlayerChampionship(legacyKartingSeries)
    && Math.max(...legacyKartingSeries.drivers.map((driver) => driver.points)) <= 160;
  gameState.seasonPerformance = simulateSeasonPerformance({ victory: false, finishPosition: 4, score: 7.4, incident: false });
  syncPlayerChampionship();
  const competitiveKartingRank = initialKartingSeries.drivers.find((driver) => driver.isPlayer).rank;
  const competitiveKartingIsNotLast = competitiveKartingRank < initialKartingSeries.drivers.length;
  gameState.seasonPerformance = null;
  simulateSeriesStandings(initialKartingSeries, false);
  const f1Series = gameState.motorsportWorld.f1;
  f1Series.teams.find((team) => team.name === "Ferrari").color = "#00FF00";
  f1Series.teams.find((team) => team.name === "Mercedes").color = "#FF0000";
  f1Series.teams.find((team) => team.name === "Williams").color = "#FF77AA";
  f1Series.teams.find((team) => team.name === "Aston Martin").color = "#FFFF00";
  syncSeriesTeamColors(f1Series);
  const f1TeamColors = Object.fromEntries(f1Series.teams.map((team) => [team.name, team.color]));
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
  const marketChanges = simulateDriverMarket(gameState.motorsportWorld.f1, 4);
  gameState.currentYear = 2026;
  const startContract = { ...gameState.contract };
  gameState.fame = 12;
  gameState.season = 1;
  gameState.seasonPerformance = null;
  const strongFirstYear = simulateSeasonPerformance({ victory: true, finishPosition: 1, score: 8.8, incident: false });
  gameState.season = 2;
  gameState.seasonPerformance = null;
  const strongSecondYear = simulateSeasonPerformance({ victory: true, finishPosition: 1, score: 8.2, incident: false });
  gameState.season = 1;
  gameState.seasonPerformance = null;
  gameState.eventSummary = { victory: true, finishPosition: 1, score: 9.7, incident: false };
  const performance = simulateSeasonPerformance(gameState.eventSummary);
  syncPlayerChampionship();
  const payout = settleSeasonContract(performance);
  const contractSettlement = { ...gameState.lastContractSettlement };
  recordCompletedSeason(performance);
  recordCompletedSeason(performance);
  populateHistoryDialog();
  const historyEntry = { ...gameState.careerHistory[0] };
  const completedHistoryCount = gameState.careerHistory.length;
  const careerHistoryMarkup = careerTimeline.innerHTML;
  gameState.contract.remaining = 1;
  gameState.age = 18;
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
    continueLabel: seasonResultsContinueButton.querySelector("span").textContent,
    balance: seasonResultsPayout.textContent,
    financeBreakdown: seasonResultsFinanceBreakdown.textContent,
    negativeBalance: seasonResultsPayout.textContent.startsWith("−")
  };
  const winlessSeasonNarrative = buildSeasonNarrative({ championshipPosition: 12, wins: 0, podiums: 0, score: 5.2 });
  const seasonRatingRewardsChampionship = seasonOverallRating({ championshipPosition: 3, wins: 1, podiums: 3, score: 6.8 }) > seasonOverallRating({ championshipPosition: 12, wins: 1, podiums: 3, score: 6.8 });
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
  gameState.age = 18;
  const strongSeasonSchedulesPress = shouldSchedulePressConference({ championshipPosition: 3, wins: 2, podiums: 4, score: 8.4 }, 0.5);
  const poorSeasonSchedulesPress = shouldSchedulePressConference({ championshipPosition: 14, wins: 0, podiums: 0, score: 4.8 }, 0.5);
  const steadySeasonSkipsPress = !shouldSchedulePressConference({ championshipPosition: 7, wins: 0, podiums: 1, score: 6.8 }, 0.5);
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
  const traitsAreHiddenFromDecisions = storyEffectSummary({ traits: { loyalty: 3, ambition: -2, professionalism: 1 } }) === "";
  const decisionsOnlyUseSupportedEffects = invalidStoryDecisionEffectKeys().length === 0;
  const cardsOnlyUseRacingStats = careerCards.every((card) => Object.keys({ ...card.effects, ...card.permanentPenalties, ...card.temporaryEffects }).every((stat) => CARD_STATS.includes(stat)));
  gameState.season = 30;
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.decisionChoice = careerCards[0].id;
  gameState.decisionMade = false;
  gameState.cardSelectionSeason = 30;
  const statsBeforeDuplicateCard = { ...gameState.stats };
  confirmDecisionCard();
  const duplicateSeasonCardIsBlocked = JSON.stringify(gameState.stats) === JSON.stringify(statsBeforeDuplicateCard) && !gameState.decisionMade;
  gameState.cardSelectionSeason = null;
  gameState.decisionChoice = null;
  gameState.age = 10;
  gameState.fame = 2;
  gameState.form = 0;
  gameState.budget = 100000;
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  renderStoryDecision();
  const hiddenDecision = storyDecisions.find((decision) => decision.id === gameState.storyDecisionId);
  const hiddenDecisionOption = hiddenDecision.options[0];
  const hiddenEffectCopy = storyEffectSummary(hiddenDecisionOption.effects);
  const hiddenEffectStart = { ...gameState.stats, budget: gameState.budget, fame: gameState.fame, form: gameState.form };
  selectStoryDecision(hiddenDecisionOption.id);
  confirmStoryDecision();
  const decisionEffectsRemainHidden = !storyDecisionOptions.textContent.includes(hiddenEffectCopy)
    && !storyDecisionResultCopy.textContent.includes(hiddenEffectCopy);
  const hiddenDecisionEffectsStillApply = Object.entries(hiddenDecisionOption.effects).every(([key, value]) => {
    if (CARD_STATS.includes(key)) return gameState.stats[key] === hiddenEffectStart[key] + value;
    if (key === "budget") return gameState.budget === Math.max(0, hiddenEffectStart.budget + value);
    if (key === "fame") return gameState.fame === clampValue(hiddenEffectStart.fame + value, 0, 100);
    if (key === "form") return gameState.form === clampValue(hiddenEffectStart.form + value, -5, 5);
    return false;
  });
  gameState.storyDecisionChoice = null;
  gameState.storyDecisionOutcome = null;
  gameState.season = 1;
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.reinforcementPoints = 7;
  gameState.trainingPlan = { ...DEFAULT_TRAINING_PLAN };
  gameState.trainingAppliedSeason = null;
  const defaultTrainingWasApplied = ensureSeasonTrainingApplied();
  const defaultTrainingAppliedOnce = defaultTrainingWasApplied
    && !ensureSeasonTrainingApplied()
    && Object.values(gameState.stats).every((value) => value === 50.2);
  const customTrainingPlan = { speed: 3, pace: 2, fitness: 1, aggression: 1, consistency: 0 };
  gameState.season = 2;
  gameState.reinforcementPoints = 7;
  gameState.trainingAppliedSeason = null;
  applyTrainingPlan(customTrainingPlan);
  gameState.season = 3;
  gameState.reinforcementPoints = 7;
  const statsBeforeRepeatedTraining = { ...gameState.stats };
  const savedTrainingRepeated = ensureSeasonTrainingApplied()
    && Object.entries(customTrainingPlan).every(([stat, points]) => gameState.stats[stat] === normalizeInternalStat(statsBeforeRepeatedTraining[stat] + points * TRAINING_POINT_VALUE));
  gameState.season = 1;
  gameState.stats = { speed: 50, pace: 50, fitness: 50, aggression: 50, consistency: 50 };
  gameState.reinforcementPoints = 7;
  gameState.trainingAppliedSeason = null;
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
  const earlyKartingStart = projectedEventStartPosition(teams.solgat, { speed: 55, pace: 52, fitness: 50, aggression: 52, consistency: 53 }, "karting", 8);
  const perfectEarlyGain = skillPositionGain({ score: 9.6, positions: 4, incident: false }, "karting", 8);
  const ordinaryEarlyGain = skillPositionGain({ score: 8.4, positions: 2, incident: false }, "karting", 8);
  const perfectFirstSeasonCanWin = clampValue(earlyKartingStart - perfectEarlyGain - 1, 1, 12) === 1 && ordinaryEarlyGain === 2;
  const lateInteractionPlan = buildSeasonInteractionPlan(6, 0.8);
  gameState.usedSkillGameIds.clear();
  gameState.lastSkillGame = null;
  const firstSkillCycle = Array.from({ length: 12 }, () => chooseSkillGame());
  const skillAfterCycle = chooseSkillGame();
  const noImmediateSkillRepeat = skillAfterCycle !== firstSkillCycle.at(-1);
  const challengePlaythroughs = {};
  resetChallengeGame("racingline"); startChallengeGame();
  while (!gameState.challengeState.completed) handleChallengeAction("racingline", gameState.challengeState.scenarios[gameState.challengeState.round].answer);
  challengePlaythroughs.racingline = gameState.skillResult.type;
  resetChallengeGame("tires"); startChallengeGame();
  gameState.challengeState.heldMs = 6000;
  clearReactionSequence();
  const tireOutcome = tireControlOutcome(gameState.challengeState.heldMs);
  finishChallengeGame(tireOutcome.score, tireOutcome.positions, tireOutcome.label, tireOutcome.copy);
  challengePlaythroughs.tires = gameState.skillResult.type;
  const tireOutcomeSamples = {
    cold: tireControlOutcome(1500),
    controlled: tireControlOutcome(4000),
    ideal: tireControlOutcome(6000)
  };
  const tireTemperatureDropPerSecond = 100 - coolTireTemperature(100, 1000);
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
  const reactionPositionSamples = {
    exceptional: reactionPositionsForMilliseconds(180),
    neutral: reactionPositionsForMilliseconds(250),
    slow: reactionPositionsForMilliseconds(490),
    verySlow: reactionPositionsForMilliseconds(900),
    last: reactionPositionsForMilliseconds(1100)
  };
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
  const savedMarketBudget = gameState.budget;
  const cheapOptionSample = withCheapestMarketOption(["auroraFormula", "atlanticGtAcademy"], ["auroraFormula", "atlanticGtAcademy", "alpineRallyJunior"]);
  const cheapMarketOptionIsGuaranteed = cheapOptionSample.includes("alpineRallyJunior");
  const paidMarketOffer = buildMarketContractOffer("alpineRallyJunior", 0);
  gameState.budget = paidMarketOffer.annualCost;
  const exactBudgetKeepsCareerAlive = marketHasAffordableOffer([paidMarketOffer], ["independent"]);
  gameState.budget = -1000000;
  const brokeMarketTriggersGameOver = !marketHasAffordableOffer([paidMarketOffer], ["independent", "redbull"]);
  gameState.budget = 0;
  const academyCanPreventGameOver = marketHasAffordableOffer([paidMarketOffer], ["redbull"]);
  gameState.budget = savedMarketBudget;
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
  gameState.selectedTeam = "vertexGrandPrix";
  gameState.age = 25;
  gameState.seasonPerformance = { championshipPosition: 16, score: 5.0 };
  gameState.stats = { speed: 92, pace: 91, fitness: 88, aggression: 82, consistency: 86 };
  gameState.fame = 70;
  const poorF1OfferIds = buildMarketTeamIds();
  const poorF1OfferDisciplines = poorF1OfferIds.map((teamId) => teamDiscipline(teamId));
  gameState.selectedTeam = "solgat";
  gameState.season = 3;
  gameState.seasonPerformance = null;
  const seasonThreeDevelopmentWin = simulateSeasonPerformance({ victory: false, finishPosition: 7, score: 6.2, incident: false }).wins >= 1;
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
  const crucialGameIds = Object.keys(CRUCIAL_GAME_DEFINITIONS);
  const crucialVehicles = {
    kart: crucialVehicleProfileFor({ discipline: "karting" }).id,
    f1: crucialVehicleProfileFor({ discipline: "formula", route: "FÓRMULA 1" }).id,
    indy: crucialVehicleProfileFor({ discipline: "formula", eventId: "indy500" }).id,
    prototype: crucialVehicleProfileFor({ discipline: "endurance" }).id
  };
  const crucialTracks = {
    monaco: crucialTrackProfileFor({ eventId: "monaco", discipline: "formula" }),
    indy: crucialTrackProfileFor({ eventId: "indy500", discipline: "formula" })
  };
  const emptyFourLineBoard = Array.from({ length: 7 }, () => Array(6).fill(0));
  const fourLineCenterOpening = crucialFourLineBestMove(emptyFourLineBoard, 4);
  const fourLineWinningBoard = Array.from({ length: 7 }, () => Array(6).fill(0));
  fourLineWinningBoard[0][0] = 2;
  fourLineWinningBoard[1][0] = 2;
  fourLineWinningBoard[2][0] = 2;
  const fourLineWinningMove = crucialFourLineBestMove(fourLineWinningBoard, 4);
  const fourLineBlockingBoard = Array.from({ length: 7 }, () => Array(6).fill(0));
  fourLineBlockingBoard[0][0] = 1;
  fourLineBlockingBoard[1][0] = 1;
  fourLineBlockingBoard[2][0] = 1;
  const fourLineBlockingMove = crucialFourLineBestMove(fourLineBlockingBoard, 4);
  const fourLineDifficulty = {
    rookie: crucialFourLineDepth({ season: 1, rating: 52, route: "KARTING" }),
    established: crucialFourLineDepth({ season: 7, rating: 76, route: "FÓRMULA REGIONAL" }),
    elite: crucialFourLineDepth({ season: 10, rating: 90, route: "FÓRMULA 1" })
  };
  const allPrestigeGamesExist = Object.values(prestigeEventTemplates).every((event) => event.games.every((gameId) => skillGameDefinitions[gameId] || CRUCIAL_GAME_DEFINITIONS[gameId]));
  const savedCareerHistory = gameState.careerHistory;
  gameState.selectedTeam = "vertexGrandPrix";
  gameState.careerHistory = [{ teamId: "grandPrixF2", position: 1 }];
  const firstF1Event = selectPrestigeEventForSeason(0.99);
  gameState.careerHistory = [{ teamId: "vertexGrandPrix", position: 2 }];
  const titleDeciderEvent = selectPrestigeEventForSeason(0.1);
  const rareTitleEnduro = selectPrestigeEventForSeason(0.02);
  gameState.careerHistory = savedCareerHistory;
  gameState.selectedTeam = "auroraFormula";
  const strongCrucialEnduro = crucialEnduroOutcome(12, 0, 4);
  const damagedCrucialEnduro = crucialEnduroOutcome(3, 3, 0);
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
  const allSponsorsHaveDescriptions = SPONSOR_CATALOGUE.every((sponsor) => sponsor.description && sponsor.market && sponsor.monogram);
  gameState.activeSponsors = [];
  gameState.sponsorHistory = [];
  gameState.sponsorOffers = [];
  gameState.stats = { speed: 54, pace: 53, fitness: 52, aggression: 51, consistency: 55 };
  gameState.fame = 4;
  gameState.age = 9;
  const sponsorOffersBeforeAgeTen = refreshSponsorOffers(() => 0.5, true).length;
  gameState.age = 10;
  const firstSponsorOffers = refreshSponsorOffers(() => 0.5, true);
  const firstSponsorsAreLocal = firstSponsorOffers.length === 1 && firstSponsorOffers.every((offer) => sponsorById(offer.sponsorId).tier === "local");
  const firstSponsorCopy = firstSponsorOffers.map((offer) => sponsorById(offer.sponsorId).description);
  gameState.activeSponsors = [];
  gameState.sponsorHistory = [];
  gameState.sponsorOffers = [];
  gameState.age = 14;
  gameState.fame = 4;
  gameState.programId = null;
  const independentSponsorIds = eligibleSponsorPool().map((sponsor) => sponsor.id);
  gameState.programId = "campos";
  const programSponsorIds = eligibleSponsorPool().map((sponsor) => sponsor.id);
  const programUnlocksBetterSponsors = !independentSponsorIds.includes("ruta9-logistica") && programSponsorIds.includes("ruta9-logistica");
  const programImprovesNegotiation = sponsorNegotiationScore() > (() => {
    gameState.programId = null;
    const score = sponsorNegotiationScore();
    gameState.programId = "campos";
    return score;
  })();
  const savedProgramTestState = {
    season: gameState.season,
    contract: gameState.contract,
    contractSettledSeason: gameState.contractSettledSeason,
    budget: gameState.budget,
    earned: gameState.earned,
    lastContractSettlement: gameState.lastContractSettlement,
    careerResults: { ...gameState.careerResults },
    programObjectives: gameState.programObjectives
  };
  gameState.season = 90;
  gameState.contractSettledSeason = null;
  gameState.contract = { annualCost: 0, salary: 0, winBonus: 0, podiumBonus: 0, pointBonus: 0 };
  gameState.programObjectives = { annual: [{ metric: "wins", target: 1 }, { metric: "podiums", target: 2 }, { metric: "rating", target: 50 }], career: [] };
  gameState.budget = 0;
  gameState.earned = 0;
  const programPayout = settleSeasonContract({ races: 8, wins: 1, podiums: 2, points: 60, titles: 0, championshipPosition: 3, score: 8, incident: false });
  const programPaysGrantAndPerformanceBonus = programPayout === developmentPrograms.campos.seasonGrant + developmentPrograms.campos.performanceGrant
    && gameState.lastContractSettlement.programPerformanceGrant === developmentPrograms.campos.performanceGrant;
  gameState.season = savedProgramTestState.season;
  gameState.contract = savedProgramTestState.contract;
  gameState.contractSettledSeason = savedProgramTestState.contractSettledSeason;
  gameState.budget = savedProgramTestState.budget;
  gameState.earned = savedProgramTestState.earned;
  gameState.lastContractSettlement = savedProgramTestState.lastContractSettlement;
  gameState.careerResults = savedProgramTestState.careerResults;
  gameState.programId = null;
  gameState.programObjectives = savedProgramTestState.programObjectives;
  const negotiableSponsor = sponsorById("volt-rush");
  gameState.age = 16;
  gameState.fame = 24;
  const negotiableOffer = buildSponsorOffer(negotiableSponsor, () => 0.5);
  const lowFixedTerms = sponsorTermsFor(negotiableOffer, 30, 3);
  const shortLowFixedTerms = sponsorTermsFor(negotiableOffer, 30, 1);
  const highFixedTerms = sponsorTermsFor(negotiableOffer, 80, 3);
  const slidersAreInterconnected = highFixedTerms.basePerRace > lowFixedTerms.basePerRace
    && highFixedTerms.bonus < lowFixedTerms.bonus
    && highFixedTerms.duration < lowFixedTerms.duration
    && highFixedTerms.objectiveId !== shortLowFixedTerms.objectiveId;
  gameState.sponsorOffers = [negotiableOffer];
  openSponsorNegotiation(negotiableOffer.id);
  negotiableOffer.hiddenBudget = 1;
  sponsorBaseSlider.value = 80;
  sponsorDurationSlider.value = 1;
  renderSponsorNegotiationPreview();
  submitSponsorCounteroffer(() => 0);
  submitSponsorCounteroffer(() => 0);
  submitSponsorCounteroffer(() => 0);
  const sponsorWithdrawsAfterThreeFailures = negotiableOffer.status === "withdrawn" && negotiableOffer.attempts === 3;
  const cleanSponsor = sponsorById("taller-puente");
  const cleanOffer = buildSponsorOffer(cleanSponsor, () => 0.5);
  const cleanTerms = cleanOffer.originalTerms;
  const sponsorPerformance = { races: 8, wins: 1, podiums: 2, championshipPosition: 5, score: 7.4, incident: false };
  gameState.season = 20;
  gameState.sponsorSettledSeason = null;
  gameState.lastSponsorSettlement = null;
  gameState.activeSponsors = [{ sponsorId: cleanSponsor.id, remaining: 1, ...cleanTerms }];
  gameState.budget = 100000;
  gameState.earned = 0;
  const cleanSponsorPayment = settleSponsors(sponsorPerformance, () => 0.99);
  const sponsorIncomeReachedEconomy = cleanSponsorPayment > 0 && gameState.budget === 100000 + cleanSponsorPayment && gameState.earned === cleanSponsorPayment;
  const multiSeasonSponsorOffer = cleanTerms.duration > 1;
  const cleanSponsorAutoRenewed = gameState.lastSponsorSettlement.settlements[0].renewed
    && gameState.activeSponsors.length === 1
    && gameState.activeSponsors[0].remaining === 1;
  gameState.season = 21;
  gameState.sponsorSettledSeason = null;
  gameState.activeSponsors = [{ sponsorId: cleanSponsor.id, remaining: 1, ...cleanTerms }];
  const damagedSponsorPayment = settleSponsors({ ...sponsorPerformance, incident: true }, () => 0.99);
  const damageRetentionApplied = gameState.lastSponsorSettlement.settlements[0].imagePenalty > 0 && damagedSponsorPayment < cleanSponsorPayment;
  const damagedSponsorWasNotRenewed = !gameState.lastSponsorSettlement.settlements[0].renewed && gameState.activeSponsors.length === 0;
  const shadowSponsor = sponsorById("novacoin-circuit");
  gameState.age = 20;
  gameState.fame = 55;
  const shadowOffer = buildSponsorOffer(shadowSponsor, () => 0.5);
  const shadowOfferMarkup = sponsorOfferCard(shadowOffer).toUpperCase();
  gameState.season = 22;
  gameState.sponsorSettledSeason = null;
  gameState.activeSponsors = [{ sponsorId: shadowSponsor.id, remaining: 2, ...shadowOffer.originalTerms }];
  const shadowPayment = settleSponsors(sponsorPerformance, () => 0);
  const hiddenFraudCanFail = gameState.lastSponsorSettlement.settlements[0].failedPayment
    && gameState.activeSponsors.length === 0
    && shadowPayment < gameState.lastSponsorSettlement.settlements[0].baseGross;
  const hiddenRiskIsNotDisclosed = !shadowOfferMarkup.includes("ESTAFA") && !shadowOfferMarkup.includes("PROBABILIDAD") && !shadowOfferMarkup.includes("FRAUD");
  gameState.activeSponsors = [{ sponsorId: "taller-puente" }, { sponsorId: "panaderia-curva" }];
  const thirdSponsorIsBlocked = !signSponsorContract(shadowOffer, shadowOffer.originalTerms, "original");

  function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function progressionPerformance(profile, random) {
    if (profile === "excellent") {
      const position = 1 + Math.floor(random() * 3);
      return { races: 10, wins: position === 1 ? 3 : 2, podiums: 6, points: 120, titles: position === 1 ? 1 : 0, score: 8.8 + random() * 1.1, averageFinish: position + 0.8, championshipPosition: position, incident: false };
    }
    if (profile === "standard") {
      const position = 4 + Math.floor(random() * 2);
      return { races: 10, wins: random() < 0.58 ? 1 : 0, podiums: 2 + Math.floor(random() * 3), points: 70, titles: 0, score: 6.6 + random() * 1.2, averageFinish: position + 0.9, championshipPosition: position, incident: false };
    }
    const position = 10 + Math.floor(random() * 7);
    return { races: 10, wins: 0, podiums: 0, points: 18, titles: 0, score: 4.3 + random() * 1.4, averageFinish: position + 1.2, championshipPosition: position, incident: random() < 0.22 };
  }

  function simulateFormulaCareer(profile, seed) {
    const random = seededRandom(seed);
    selectStartingTeam("solgat");
    gameState.stats = buildInitialStats();
    gameState.seasonStartStats = { ...gameState.stats };
    gameState.fame = 2;
    gameState.careerHistory = [];
    gameState.superLicenceHistory = [];
    gameState.lastSuperLicenceAward = null;
    const route = [];
    while (gameState.age <= 25) {
      route.push({ age: gameState.age, teamId: gameState.selectedTeam, level: formulaCareerLevel() });
      if (gameState.selectedTeam === "vertexGrandPrix") return { debutAge: gameState.age, route };
      const performance = progressionPerformance(profile, random);
      gameState.seasonPerformance = performance;
      recordSuperLicenceSeason(performance);
      gameState.careerHistory.push({ season: gameState.season, year: gameState.currentYear, age: gameState.age, teamId: gameState.selectedTeam, position: performance.championshipPosition });
      const growth = profile === "excellent" ? 1.2 : profile === "standard" ? 0.86 : 0.35;
      Object.keys(gameState.stats).forEach((stat) => { gameState.stats[stat] = clampValue(gameState.stats[stat] + growth, 1, 99); });
      if (gameState.age >= 12) gameState.fame = clampValue(gameState.fame + (profile === "excellent" ? 2 : profile === "standard" && gameState.age >= 14 ? 1.25 : 0.1), 0, 100);
      gameState.contract.remaining -= 1;
      if (gameState.contract.remaining <= 0) {
        const offerIds = buildMarketTeamIds(random);
        const chosenTeamId = profile === "poor"
          ? gameState.selectedTeam
          : [...offerIds].sort((first, second) => formulaCareerLevel(second) - formulaCareerLevel(first))[0];
        const offerIndex = Math.max(0, offerIds.indexOf(chosenTeamId));
        gameState.selectedTeam = chosenTeamId;
        gameState.contract = buildMarketContractOffer(chosenTeamId, offerIndex);
      }
      gameState.age += 1;
      gameState.currentYear += 1;
      gameState.season += 1;
      gameState.seasonPerformance = null;
      gameState.lastSuperLicenceAward = null;
    }
    return { debutAge: null, route };
  }

  function summarizeProgression(profile) {
    const simulations = Array.from({ length: 60 }, (_, index) => simulateFormulaCareer(profile, 1000 + index * 37));
    const arrivals = simulations.map((simulation) => simulation.debutAge).filter(Number.isFinite).sort((first, second) => first - second);
    return {
      runs: simulations.length,
      arrivals: arrivals.length,
      min: arrivals[0] ?? null,
      median: arrivals.length ? arrivals[Math.floor(arrivals.length / 2)] : null,
      max: arrivals.at(-1) ?? null,
      misses: simulations.length - arrivals.length,
      sampleRoute: simulations[0].route
    };
  }

  const progressionSimulation = {
    excellent: summarizeProgression("excellent"),
    standard: summarizeProgression("standard"),
    poor: summarizeProgression("poor")
  };
  careerScreen.hidden = false;
  gameState.uiTourCompleted = false;
  startUiTour();
  const tourStartsOnFirstEntry = uiTourActive && !uiTour.hidden && uiTourCount.textContent === "1 / 11";
  while (uiTourActive) advanceUiTour();
  startUiTour();
  const tourDoesNotRepeat = !uiTourActive && gameState.uiTourCompleted;
  return {
    startYears: startContract.years,
    startAnnualCost: startContract.annualCost,
    payout,
    contractSettlement,
    performance,
    strongFirstYear,
    strongSecondYear,
    ageEightCardsAreAppropriate,
    maximumLegendaryChance,
    forcedLegendaryAppearsOnce,
    normalFocusIsSemantic,
    rareFocusIsSemantic,
    ageTenDecisionIds,
    ageTenPublicEventsAreBlocked,
    ageTenHasEnoughDecisions,
    ageTenVictoryHasNoFame,
    ageTenPressIsBlocked,
    kartingPeersMatchPlayerAge,
    kartingPeerRatingGap,
    kartingDriverPointsStayUnderCap,
    kartingTeamPointsStayUnderCap,
    kartingRaceWinsAreCoherent,
    legacyKartingDetected,
    legacyKartingMigrated,
    competitiveKartingRank,
    competitiveKartingIsNotLast,
    historyCount: completedHistoryCount,
    historyEntry,
    careerHistoryMarkup,
    trainedInternalSpeed,
    trainedVisibleSpeed,
    defaultTrainingAppliedOnce,
    savedTrainingRepeated,
    offerCount: offers.length,
    durations: offers.map((offer) => offer.years),
    programCount: programs.length,
    hasRealProgramOffer: programs.some((id) => id !== "independent"),
    objectives: buildProgramObjectives("mercedes", 2027).annual.length,
    storyDecisionCount: storyDecisions.length,
    storyOptionsAreTernary: storyDecisions.every((decision) => decision.options.length === 3),
    sponsorAppearanceIsBalanced,
    storeArtComplete: storeItems.every((item) => Boolean(storeArt[item.id])),
    tourStepCount: uiTourSteps.length,
    tourStartsOnFirstEntry,
    tourDoesNotRepeat,
    skillGameIds: [...Object.keys(skillGameDefinitions), "crucial-aim", "crucial-grid", "crucial-stroop"],
    crucialGameIds,
    crucialVehicles,
    crucialTracks,
    fourLineCenterOpening,
    fourLineWinningMove,
    fourLineBlockingMove,
    fourLineDifficulty,
    allPrestigeGamesExist,
    firstF1Event,
    titleDeciderEvent,
    rareTitleEnduro,
    strongCrucialEnduro,
    damagedCrucialEnduro,
    challengeGameCount: Object.keys(challengeGameConfigs).length,
    interactionCounts,
    perfectFirstSeasonCanWin,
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
    seasonRatingRewardsChampionship,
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
    strongSeasonSchedulesPress,
    poorSeasonSchedulesPress,
    steadySeasonSkipsPress,
    cardCounts: Object.fromEntries(Object.keys(CARD_RARITIES).map((rarity) => [rarity, careerCards.filter((card) => card.rarity === rarity).length])),
    duplicateCardBuilds: careerCards.length - new Set(careerCards.map(cardBuildSignature)).size,
    duplicateCardTitles: careerCards.length - new Set(careerCards.map((card) => card.title)).size,
    riskModifierCards: careerCards.filter((card) => card.seasonRiskBonus !== 0).length,
    duplicateSeasonCardIsBlocked,
    decisionEffectsRemainHidden,
    hiddenDecisionEffectsStillApply,
    permanentPenaltyCards: careerCards.filter((card) => Object.keys(card.permanentPenalties ?? {}).length).length,
    temporaryPenaltyCards: careerCards.filter((card) => Object.keys(card.temporaryEffects).length).length,
    invalidCardValues: careerCards.filter((card) => cardPointValue(card) !== CARD_RARITIES[card.rarity].points).map((card) => card.title),
    permanentBeforeExpiry,
    permanentAfterExpiry,
    temporaryBeforeExpiry,
    temporaryAfterExpiry,
    traitsAreHiddenFromDecisions,
    decisionsOnlyUseSupportedEffects,
    cardsOnlyUseRacingStats,
    initialWorldCounts,
    f1TeamColors,
    maximumTeamMovement,
    worldHasOverageF1Driver,
    worldSeatCountsRemainValid,
    generatedWorldDrivers,
    initialRetirementNews,
    marketChanges,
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
    cheapMarketOptionIsGuaranteed,
    exactBudgetKeepsCareerAlive,
    brokeMarketTriggersGameOver,
    academyCanPreventGameOver,
    officialPointSamples,
    rollingPointsExcludeOldSeason,
    f1LockedWithoutPoints,
    fullF1Eligibility,
    f1UnlockedWithRequirements,
    poorFeederOfferIds,
    poorFeederOfferDisciplines,
    poorF1OfferIds,
    poorF1OfferDisciplines,
    seasonThreeDevelopmentWin,
    tireOutcomeSamples,
    tireTemperatureDropPerSecond,
    reactionPositionSamples,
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
    mandatoryRetirementAt55,
    allSponsorsHaveDescriptions,
    sponsorOffersBeforeAgeTen,
    firstSponsorsAreLocal,
    firstSponsorCopy,
    programUnlocksBetterSponsors,
    programImprovesNegotiation,
    programPaysGrantAndPerformanceBonus,
    slidersAreInterconnected,
    sponsorWithdrawsAfterThreeFailures,
    sponsorIncomeReachedEconomy,
    cleanSponsorPayment,
    multiSeasonSponsorOffer,
    cleanSponsorAutoRenewed,
    damageRetentionApplied,
    damagedSponsorPayment,
    damagedSponsorWasNotRenewed,
    hiddenFraudCanFail,
    hiddenRiskIsNotDisclosed,
    thirdSponsorIsBlocked,
    progressionSimulation
  };
})()`, context);

if (result.offerCount !== 3) throw new Error(`Expected 3 contract offers, got ${result.offerCount}`);
if (!result.hasRealProgramOffer) throw new Error("Expected at least one development programme offer");
if (result.objectives !== 3) throw new Error("Expected three annual programme objectives");
if (result.storyDecisionCount < 8 || !result.storyOptionsAreTernary) throw new Error("Narrative decisions are missing or incomplete");
if (result.skillGameIds.length !== 12 || result.challengeGameCount !== 5) throw new Error("The minigame catalogue does not contain twelve playable games after removing the pit-stop and steering challenges");
if (result.crucialGameIds.length !== 7 || !result.allPrestigeGamesExist) throw new Error("The seven crucial minigames are incomplete or reference an unknown game");
if (result.fourLineCenterOpening !== 3 || result.fourLineWinningMove !== 3 || result.fourLineBlockingMove !== 3) throw new Error("Four Line AI does not prefer the center, complete a win, or block the player");
if (JSON.stringify(result.fourLineDifficulty) !== JSON.stringify({ rookie: 3, established: 4, elite: 5 })) throw new Error("Four Line AI difficulty does not scale with the career stage");
if (JSON.stringify(result.crucialVehicles) !== JSON.stringify({ kart: "kart", f1: "f1", indy: "indy", prototype: "prototype" })) throw new Error("Crucial minigames do not switch vehicle silhouettes with the category");
if (result.crucialTracks.monaco.id !== "monaco" || result.crucialTracks.monaco.path.length < 1000 || result.crucialTracks.indy.id !== "oval" || !result.crucialTracks.indy.label.includes("ÓVALO")) throw new Error("Monaco or Indianapolis does not use its event-specific circuit map");
if (result.firstF1Event?.id !== "f1-debut" || result.firstF1Event.games[0] !== "crucial-enduro") throw new Error("The first Formula 1 race is not forced into the full Enduro crucial moment");
if (!result.titleDeciderEvent?.id.startsWith("title-decider-") || result.titleDeciderEvent.games[0] !== "crucial-fourline" || result.rareTitleEnduro.games[0] !== "crucial-enduro") throw new Error("Championship deciders do not alternate between strategy and rare Enduro moments");
if (result.strongCrucialEnduro.score < 9 || result.strongCrucialEnduro.incident || !result.damagedCrucialEnduro.incident || result.damagedCrucialEnduro.positions >= 0) throw new Error("The full Enduro outcome does not reward clean completion or punish repeated contact");
if (Object.keys(result.challengePlaythroughs).length !== 5 || Object.entries(result.challengePlaythroughs).some(([expected, actual]) => expected !== actual)) throw new Error("One or more of the five native challenge games cannot reach a valid result");
if (new Set(result.firstSkillCycle).size !== 12 || !result.noImmediateSkillRepeat) throw new Error("A minigame repeated before the complete twelve-game cycle was exhausted");
if (result.interactionCounts.season1 !== 1 || result.interactionCounts.season2 !== 2 || result.interactionCounts.season3 !== 2 || result.interactionCounts.season6Low !== 2 || result.interactionCounts.season6High !== 3) throw new Error("Season interaction pacing is outside the intended 1-2-3 progression");
if (!result.perfectFirstSeasonCanWin) throw new Error("A nearly perfect first karting season still cannot produce a victory");
if (result.lateInteractionPlan.length !== 3 || !result.lateInteractionPlan.some((item) => item.type === "skill") || !result.lateInteractionPlan.some((item) => item.type === "story")) throw new Error("Late-season plans do not mix skill games and decisions");
if (result.wideBrakingZone <= result.narrowBrakingZone) throw new Error("Consistency and form do not expand the braking target");
if (!result.perfectBrakingOutcome.inside || result.perfectBrakingOutcome.score < 9 || result.perfectBrakingOutcome.positions < 3) throw new Error("A centered braking input is not rewarded");
if (result.missedBrakingOutcome.inside || result.missedBrakingOutcome.score >= result.perfectBrakingOutcome.score || result.missedBrakingOutcome.positions !== -1) throw new Error("A missed braking input is not penalized");
if (!result.seasonResultsOpenedBeforeMarket || result.pendingSeasonEndAction !== "market") throw new Error("The market opened before the completed-season summary");
if (!result.renderedSeasonSummary.meta.includes("TEMPORADA") || !result.renderedSeasonSummary.rating || !result.renderedSeasonSummary.learningTitle || !result.renderedSeasonSummary.facts.includes("RESULTADO DEPORTIVO")) throw new Error("The season summary omitted its narrative hierarchy or core facts");
if (!result.renderedSeasonSummary.facts.includes("COMPAÑERO DE EQUIPO") || !result.renderedSeasonSummary.facts.includes("ARCHIRRIVAL")) throw new Error("The season summary omitted the teammate or archrival championship result");
if (!result.seasonRatingRewardsChampionship) throw new Error("The season rating does not prioritize the final championship result");
if (result.renderedSeasonSummary.continueLabel !== "IR A LA RUEDA DE PRENSA") throw new Error("The season summary does not announce the press conference as the next step");
if (!result.winlessSeasonNarrative.learningTitle.includes("TERMINAR") || !result.winlessSeasonNarrative.learningCopy.includes("No llegaron las victorias ni los podios")) throw new Error("A winless season does not receive an explicit learning message");
if (!result.pressScheduledForChampion || !result.pressOpenedAfterSummary || !result.pressFinished) throw new Error("The press conference did not run after an exceptional season summary");
if (!result.pressPromiseCreated?.target || result.pressPromiseCreated.seasonMade !== 1) throw new Error("A swagger answer did not create a next-season public promise");
if (!result.redBullPressPreferences.includes("swagger") || !result.redBullPressPreferences.includes("formal")) throw new Error("Red Bull's press identity is incorrect");
if (!result.mercedesPressPreferences.includes("formal") || !result.mercedesPressPreferences.includes("personality")) throw new Error("Mercedes' press identity is incorrect");
if (result.highFamePressChance <= result.lowFamePressChance) throw new Error("Fame does not improve the probability of a well-received answer");
if (result.failedPressPromise.fameDelta !== -4 || result.fulfilledPressPromise.fameDelta !== 4) throw new Error("Public promises do not reward or punish later performance");
if (!result.strongSeasonSchedulesPress || !result.poorSeasonSchedulesPress || !result.steadySeasonSkipsPress) throw new Error("Press conference scheduling does not favor exceptional or disappointing seasons");
if (result.contractSettlement.performanceBonuses <= 0) throw new Error("Expected performance bonuses to pay out");
if (result.contractSettlement.seatCost !== result.startAnnualCost || result.payout !== result.contractSettlement.grossIncome - result.contractSettlement.seatCost) throw new Error("The annual seat cost was not included exactly once in the season settlement");
if (!result.renderedSeasonSummary.financeBreakdown.includes("primas") || !result.renderedSeasonSummary.financeBreakdown.includes("asiento") || result.renderedSeasonSummary.negativeBalance !== (result.payout < 0)) throw new Error("The season summary does not expose the financial breakdown or negative balance state");
if (result.performance.races !== 8) throw new Error("Expected eight simulated races");
if (!result.ageEightCardsAreAppropriate) throw new Error("A card with an adult training context appeared at age eight");
if (result.maximumLegendaryChance > 0.003 || !result.forcedLegendaryAppearsOnce) throw new Error("Golden cards are too frequent or can appear more than once per career");
if (!result.normalFocusIsSemantic || !result.rareFocusIsSemantic) throw new Error("A card title does not match the statistic it primarily improves");
if (!result.ageTenPublicEventsAreBlocked || !result.ageTenHasEnoughDecisions) throw new Error("The age-ten decision pool contains public/fan events or lacks enough child-appropriate alternatives");
if (!result.ageTenVictoryHasNoFame || !result.ageTenPressIsBlocked) throw new Error("Public fame or a press conference became important too early in the career");
if (!result.sponsorAppearanceIsBalanced) throw new Error("The sponsor appearance decision has a dominant commercial route or an under-rewarded training route");
if (!result.kartingPeersMatchPlayerAge || result.kartingPeerRatingGap > 8) throw new Error("The starting karting grid is not made of same-age, similarly rated peers");
if (result.strongFirstYear.titles !== 0 || result.strongSecondYear.titles !== 1) throw new Error("The title curve does not require a near-perfect rookie year and reward a strong second season");
if (!result.kartingDriverPointsStayUnderCap || !result.kartingTeamPointsStayUnderCap) throw new Error("Karting standings exceeded the points available across eight races");
if (!result.kartingRaceWinsAreCoherent) throw new Error("Karting simulation awarded an impossible number of race victories");
if (!result.legacyKartingDetected || !result.legacyKartingMigrated) throw new Error("A legacy karting table with 484 points was not detected and rebuilt");
if (!result.competitiveKartingIsNotLast) throw new Error(`A competitive karting season still finished last (P${result.competitiveKartingRank})`);
if (result.historyCount !== 1 || result.historyEntry.teamId !== "solgat" || !result.historyEntry.position || !result.historyEntry.averageFinish) throw new Error("Completed season was not recorded once with its team and classification");
if (!result.careerHistoryMarkup.includes("SOLGAT MOTORSPORT") || !result.careerHistoryMarkup.includes("POS. MEDIA") || result.careerHistoryMarkup.includes("PRIMERA DECISIÓN")) throw new Error("Career history still contains non-season events or omits result statistics");
if (result.trainedInternalSpeed !== 51.4 || result.trainedVisibleSpeed !== 51) throw new Error("Seven reinforcement points no longer equal 1.4 hidden stat points");
if (!result.defaultTrainingAppliedOnce) throw new Error("The untouched first-season training plan did not apply one point to every stat exactly once");
if (!result.savedTrainingRepeated) throw new Error("A confirmed training plan did not persist into the following season");
if (result.cardCounts.normal !== 70 || result.cardCounts.rare !== 20 || result.cardCounts.legendary !== 10) throw new Error("Card rarity counts changed");
if (result.duplicateCardBuilds) throw new Error(`Found ${result.duplicateCardBuilds} duplicated card builds after normalizing stat order`);
if (result.duplicateCardTitles) throw new Error(`Found ${result.duplicateCardTitles} duplicated card titles`);
if (!result.riskModifierCards) throw new Error("No card exposes a seasonal accident-risk modifier");
if (!result.duplicateSeasonCardIsBlocked) throw new Error("A second card can still be applied during the same season");
if (!result.decisionEffectsRemainHidden || !result.hiddenDecisionEffectsStillApply) throw new Error("Narrative decision effects are visible to the player or no longer affect the career");
if (!result.permanentPenaltyCards || !result.temporaryPenaltyCards) throw new Error("Expected both permanent and temporary penalty cards");
if (result.invalidCardValues.length) throw new Error(`Invalid net card values: ${result.invalidCardValues.join(", ")}`);
if (!result.cardsOnlyUseRacingStats || !result.traitsAreHiddenFromDecisions || !result.decisionsOnlyUseSupportedEffects) throw new Error("Cards or decisions still use non-racing personality traits");
if (result.permanentAfterExpiry.speed !== 55 || result.permanentAfterExpiry.consistency !== 48) throw new Error("Permanent card cost was incorrectly reverted");
if (result.temporaryBeforeExpiry.consistency !== 49 || result.temporaryAfterExpiry.consistency !== 50) throw new Error("Temporary card cost did not expire correctly");
if (result.initialWorldCounts.f1 !== 22 || result.initialWorldCounts.f2 !== 22 || result.initialWorldCounts.f3 !== 30 || result.initialWorldCounts.wec !== 24 || result.initialWorldCounts.indycar !== 16 || result.initialWorldCounts.wrc !== 8 || result.initialWorldCounts.formulae !== 20) throw new Error("World driver grids do not preserve their seat counts");
if (result.f1TeamColors.Ferrari !== "#E8002D" || result.f1TeamColors.Mercedes !== "#00A19C" || result.f1TeamColors.McLaren !== "#FF8000" || result.f1TeamColors["Aston Martin"] !== "#229971" || result.f1TeamColors.Williams !== "#1868DB") throw new Error("The Formula 1 standings do not use recognizable team colors");
if (result.marketChanges.length > 4) throw new Error("More than four drivers changed teams in one market window");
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
if (!result.cheapMarketOptionIsGuaranteed) throw new Error("The market did not inject the cheapest eligible paid seat into the three offers");
if (!result.exactBudgetKeepsCareerAlive || !result.brokeMarketTriggersGameOver || !result.academyCanPreventGameOver) throw new Error("The market affordability or financial game-over threshold is inconsistent");
if (JSON.stringify(Object.values(result.officialPointSamples)) !== JSON.stringify([30, 5, 20, 12, 7])) throw new Error("The FIA-aligned sample super licence awards changed");
if (!result.rollingPointsExcludeOldSeason) throw new Error("Super licence points outside the rolling three-year window were counted");
if (!result.f1LockedWithoutPoints || !result.fullF1Eligibility.eligible || !result.f1UnlockedWithRequirements) throw new Error("Formula 1 eligibility does not enforce the super licence requirements");
if (result.poorFeederOfferIds.length !== 3 || result.poorFeederOfferIds[0] !== "apexF3") throw new Error("A poor feeder season did not preserve a renewal plus two alternatives");
if (result.poorFeederOfferDisciplines.slice(1).some((discipline) => ["formula", "karting"].includes(discipline)) || new Set(result.poorFeederOfferDisciplines.slice(1)).size !== 2) throw new Error("A poor feeder season did not open two distinct non-formula routes");
if (result.poorF1OfferIds.length !== 3 || result.poorF1OfferIds[0] !== "vertexGrandPrix" || result.poorF1OfferDisciplines.slice(1).includes("formula")) throw new Error("A poor Formula 1 season did not offer a renewal plus two alternative disciplines");
if (!result.seasonThreeDevelopmentWin) throw new Error("A competitive season from year three can still remain artificially winless");
if (result.tireOutcomeSamples.ideal.positions <= result.tireOutcomeSamples.controlled.positions || result.tireOutcomeSamples.controlled.positions <= result.tireOutcomeSamples.cold.positions) throw new Error("The tire-temperature control does not reward time held in the ideal window");
if (result.tireTemperatureDropPerSecond < 10) throw new Error("The tire-temperature marker is still moving too slowly");
if (JSON.stringify(result.reactionPositionSamples) !== JSON.stringify({ exceptional: 3, neutral: 0, slow: -3, verySlow: -12, last: -20 })) throw new Error("Reaction-time position changes no longer follow the requested calibration");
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
if (!result.allSponsorsHaveDescriptions) throw new Error("A sponsor is missing its business description, market, or monogram");
if (!result.storeArtComplete) throw new Error("A store item is missing its PNG artwork mapping");
if (result.tourStepCount !== 11) throw new Error(`Expected an 11-step first-run UI tour, got ${result.tourStepCount}`);
if (!result.tourStartsOnFirstEntry || !result.tourDoesNotRepeat) throw new Error("The UI tour does not run exactly once per career");
if (result.sponsorOffersBeforeAgeTen !== 0 || !result.firstSponsorsAreLocal || !result.firstSponsorCopy.every(Boolean)) throw new Error("Early sponsor progression does not begin with one described neighborhood business at age ten");
if (!result.programUnlocksBetterSponsors || !result.programImprovesNegotiation || !result.programPaysGrantAndPerformanceBonus) throw new Error("Development programmes do not provide money and commercial access to better sponsors");
if (!result.slidersAreInterconnected) throw new Error("Sponsor negotiation sliders do not trade fixed pay against bonus, duration, and objective difficulty");
if (!result.sponsorWithdrawsAfterThreeFailures) throw new Error("A sponsor did not withdraw after three rejected counteroffers");
if (!result.sponsorIncomeReachedEconomy || !result.cleanSponsorPayment) throw new Error("Sponsor settlement did not reach both capital and career earnings");
if (!result.multiSeasonSponsorOffer || !result.cleanSponsorAutoRenewed || !result.damagedSponsorWasNotRenewed) throw new Error("Sponsor contracts do not support multi-season terms and performance-based automatic renewal");
if (!result.damageRetentionApplied || result.damagedSponsorPayment >= result.cleanSponsorPayment) throw new Error("Crash damage did not trigger the sponsor image-retention clause");
if (!result.hiddenFraudCanFail || !result.hiddenRiskIsNotDisclosed) throw new Error("Suspicious sponsors do not preserve their hidden payment risk correctly");
if (!result.thirdSponsorIsBlocked) throw new Error("The two-contract sponsor limit can be bypassed");
if (result.progressionSimulation.excellent.arrivals !== result.progressionSimulation.excellent.runs || result.progressionSimulation.excellent.min < 17 || result.progressionSimulation.excellent.max > 19) throw new Error("An excellent career no longer reaches Formula 1 between ages 17 and 19");
if (result.progressionSimulation.standard.arrivals !== result.progressionSimulation.standard.runs || result.progressionSimulation.standard.min < 19 || result.progressionSimulation.standard.median > 23 || result.progressionSimulation.standard.max > 24) throw new Error("A standard career no longer reaches Formula 1 between ages 19 and 24");
if (result.progressionSimulation.poor.arrivals !== 0) throw new Error("A poor career reached Formula 1 without earning the necessary progression");
if (![1, 2, 3, 4, 5].every((level) => result.progressionSimulation.excellent.sampleRoute.some((season) => season.level === level))) throw new Error("The excellent career skipped a required single-seater level before Formula 1");

const indexMarkup = fs.readFileSync("index.html", "utf8");
const mainHudMarkup = indexMarkup.match(/<div class="career-hud">([\s\S]*?)<div class="career-event"/)?.[1] ?? "";
const championshipMarkup = indexMarkup.match(/<dialog class="game-dialog championship-dialog"([\s\S]*?)<dialog class="game-dialog career-dialog"/)?.[1] ?? "";
const careerDialogMarkup = indexMarkup.match(/<dialog class="game-dialog career-dialog"([\s\S]*?)<dialog class="game-dialog program-dialog"/)?.[1] ?? "";
const mainActionLabels = [...mainHudMarkup.matchAll(/<span>(SPONSORS|TIENDA|ENTRENAMIENTO|CAMPEONATOS)<\/span>/g)].map((match) => match[1]);
if (!mainHudMarkup.includes("career-economy") || !mainHudMarkup.includes("career-value") || !mainHudMarkup.includes("career-earned") || !mainHudMarkup.includes("career-budget")) throw new Error("The main HUD does not show market value, career earnings, and capital");
if (mainHudMarkup.includes("career-matchups") || mainHudMarkup.includes("motorsport-world")) throw new Error("The main HUD still contains matchup or championship detail");
if (JSON.stringify(mainActionLabels) !== JSON.stringify(["SPONSORS", "TIENDA", "ENTRENAMIENTO", "CAMPEONATOS"])) throw new Error("The main HUD does not expose the four expected direct entry points");
if (!mainHudMarkup.includes('id="open-career-profile-button"') || mainHudMarkup.includes("open-management-button") || mainHudMarkup.includes("open-career-button")) throw new Error("The pilot name does not replace the removed Management and My Career buttons");
if (!championshipMarkup.includes("motorsport-world") || !careerDialogMarkup.includes("career-matchups") || !careerDialogMarkup.includes("open-program-button")) throw new Error("Championships, matchups, or objectives are not grouped in their intended subinterfaces");
const appSource = fs.readFileSync("app.js", "utf8");
const stylesSource = fs.readFileSync("styles.css", "utf8");
if (!indexMarkup.includes('id="ui-tour"') || !appSource.includes("gameState.uiTourCompleted") || !stylesSource.includes(".ui-tour__spotlight")) throw new Error("The first-run UI tour is incomplete");
if (!appSource.includes('openCareerProfileButton.addEventListener("click"') || indexMarkup.includes('id="management-dialog"')) throw new Error("The pilot profile is not opened from the name or the obsolete management dialog remains");
if (!indexMarkup.includes('id="career-end-title"') || !appSource.includes('careerEndTitle.textContent = "Te quedaste sin plata"') || !appSource.includes("showFinancialGameOver(cheapestOffer)")) throw new Error("The financial game-over ending is missing");
if (["staff-sprite.png", "consumables-sprite.png", "lifestyle-sprite.png"].some((file) => !fs.existsSync(`assets/store/${file}`))) throw new Error("A generated store sprite is missing");
if (!fs.existsSync("assets/memory/motorsport-memory-sprite.png")) throw new Error("The generated memory-game artwork is missing");
const memoryPieceBlock = appSource.match(/const memoryPieces = \[([\s\S]*?)\];/)?.[1] ?? "";
if ((memoryPieceBlock.match(/\{ key:/g) ?? []).length !== 6 || (memoryPieceBlock.match(/position:/g) ?? []).length !== 6) throw new Error("The memory game does not expose six illustrated pairs");
if (appSource.includes("<b>?</b>") || appSource.includes("${card.symbol}")) throw new Error("The memory cards returned to visible text or question-mark content");
if (!stylesSource.includes('url("assets/memory/motorsport-memory-sprite.png")') || !stylesSource.includes(".memory-card-back::after")) throw new Error("The memory-card faces or text-free backs are not styled");
if (!indexMarkup.includes('ERRORES <b id="memory-attempts">0/5</b>') || !appSource.includes("state.mistakes >= 5") || appSource.includes("state.attempts >= 12")) throw new Error("The memory game does not end on the fifth failed match");
if (indexMarkup.includes("SEMANA 1 DE 4") || appSource.includes("SEMANA 1 DE 4") || appSource.includes("Tu evolución natural fue") || indexMarkup.includes("decision-risk-rule") || appSource.includes("RIESGO BASE DE ACCIDENTE")) throw new Error("The career UI still exposes the week, natural-development calculation, or base crash-risk percentage");
if (appSource.includes("`RUTA ${disciplineLabels[team.discipline]}") || !appSource.includes('route: "FÓRMULA 4 EUROPA"') || !appSource.includes('route: "GT4 RESISTENCIA EUROPEA"')) throw new Error("The driver market still exposes internal route labels or uses the old category names");
if (appSource.includes("Elegí con cuidado: el staff se paga por temporada y el capital también define tu futuro.")) throw new Error("The removed store warning returned");
if (!appSource.includes("TENÉS TRES OFERTAS. LEÉ CADA PROPUESTA Y ELEGÍ DÓNDE EMPEZAR.")) throw new Error("The starting-team screen is missing its neutral offer prompt");
if (["MARCA O EQUIPO REAL", "EQUIPO FICTICIO", "MERCADO PARA", "capital proyectado", "El asiento se liquida"].some((copy) => appSource.includes(copy))) throw new Error("The starting-team screen still reveals internal labels or projected finances");
if (indexMarkup.includes("enduro-game-panel") || appSource.includes("Tráfico en pista") || result.firstSkillCycle.includes("enduro") || !result.firstSkillCycle.includes("crucial-aim")) throw new Error("The simplified traffic game was not replaced by the Predestinato Extra Aim Trainer");
if (appSource.includes("pitstop") || appSource.includes("Parada bajo presión") || !result.firstSkillCycle.includes("crucial-grid")) throw new Error("The confusing pit-stop game was not fully removed and replaced by Grid Clicker");
if (appSource.includes("Salvar el kart") || appSource.includes("CONTROL DEL KART") || !result.firstSkillCycle.includes("crucial-stroop")) throw new Error("The trivial steering game was not fully removed and replaced by the Predestinato Extra Stroop game");

console.log(JSON.stringify(result, null, 2));
