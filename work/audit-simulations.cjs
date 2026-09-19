const fs = require('node:fs');
const vm = require('node:vm');
// Reuse only the existing DOM fixture, not its scripted outcomes/assertions.
const fixture = fs.readFileSync('work/runtime-smoke.js', 'utf8').split('const result = vm.runInContext')[0];
function createContext(seed) {
  const context = new Function('require', fixture + '\nreturn context;')(require);
  context.Math = Object.create(Math);
  context.Math.random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  return context;
}
const results = [];
for (const difficulty of ['easy', 'normal', 'hard']) {
  for (const profile of ['novice', 'steady', 'expert']) {
   for (const startingTier of ['budget', 'mid', 'top']) {
    for (let seed = 1; seed <= 10; seed++) {
      const context = createContext(seed);
      context.auditConfig = {difficulty, profile, startingTier};
      results.push(vm.runInContext(`(() => {
        nameInput.value = 'Audit Driver'; codeInput.value = 'AUD'; numberInput.value = '27'; countrySelect.value = 'Alemania';
        gameState.startingCapital = difficultyCapital[auditConfig.difficulty];
        gameState.difficulty = auditConfig.difficulty;
        const startingTeam = buildTeamOffers('Alemania').find(id=>teams[id].offerTier===auditConfig.startingTier);
        selectStartingTeam(startingTeam); styleOptions[1].checked = true; populateCareerScreen();
        const rows = [];
        let ending = 'limit';
        for (let year = 0; year < 48; year++) {
          const card = [...gameState.currentEventCards].sort((a,b) => crashProbability(a) - crashProbability(b))[0];
          if (!card) throw new Error('No playable cards');
          gameState.decisionChoice = card.id;
          confirmDecisionCard();
          let steps = 0;
          while (gameState.eventStage !== 'summary') {
            if (++steps > 4) throw new Error('Season flow stalled: ' + gameState.eventStage);
            if (gameState.eventStage === 'story') {
              const decision = storyDecisions.find(d => d.id === gameState.storyDecisionId);
              const option = [...decision.options].sort((a,b) => (b.effects.money ?? 0) - (a.effects.money ?? 0))[0];
              gameState.storyDecisionChoice = option.id;
              confirmStoryDecision(); continueAfterStoryDecision();
            } else if (gameState.eventStage === 'skill') {
              const score = {novice:4, steady:7, expert:9.5}[auditConfig.profile];
              const positions = {novice:-2, steady:2, expert:5}[auditConfig.profile];
              gameState.skillResult = decorateSkillResult({type:gameState.currentSkillGame, score, positions, incident:false, label:'Simulation', copy:'Synthetic skill performance'});
              continueAfterSkillGame();
            } else throw new Error('Unexpected stage: ' + gameState.eventStage);
          }
          // Accept available original sponsor terms, within the game's two-slot limit.
          for (const offer of [...gameState.sponsorOffers]) {
            if (gameState.activeSponsors.length >= 2) break;
            gameState.selectedSponsorOfferId = offer.id;
            acceptOriginalSponsorOffer();
          }
          finalizeSeasonAndContinue();
          const p = gameState.seasonPerformance;
          const series = gameState.motorsportWorld.player;
          const player = series.drivers.find(d=>d.isPlayer);
          if (series.teams.some(team=>team.discipline!==teamDiscipline(gameState.selectedTeam))) throw new Error('Mixed disciplines in player grid');
          if (gameState.age>=16 && teamDiscipline(gameState.selectedTeam)==='karting' && /Mini|Micro|Cadet|Mirim|U10/.test(series.name)) throw new Error('Adult in a child karting class');
          if (series.drivers.some(d=>d.wins * series.pointsTable[0] > d.points)) throw new Error('Wins exceed available points: '+JSON.stringify({age:gameState.age,team:gameState.selectedTeam,performance:p,drivers:series.drivers.filter(d=>d.wins * series.pointsTable[0] > d.points)}));
          if (p.points !== player.points || p.championshipPosition !== player.rank) throw new Error('Report/table mismatch');
          if (!(p.wins <= p.podiums && p.podiums <= p.races)) throw new Error('Impossible season results');
          if (!Number.isFinite(gameState.budget) || gameState.budget < 0) throw new Error('Invalid budget');
          if (gameState.careerHistory.length !== gameState.season) throw new Error('Missing season history');
          if (Object.values(gameState.stats).some(n=>!Number.isFinite(n) || n<1 || n>99)) throw new Error('Invalid stat');
          rows.push({age:gameState.age, team:gameState.selectedTeam, budget:gameState.budget, score:p.score, points:p.points, rank:p.championshipPosition, wins:p.wins, gridWins:series.drivers.reduce((n,d)=>n+(d.wins??0),0), races:series.raceCount});
          if (gameState.pendingSeasonEndAction === 'retire') { ending='retired'; break; }
          if (gameState.pendingPressConference) {
            showPressConference(p);
            for(let question=0; question<3; question++) answerPressQuestion('formal');
          }
          if (gameState.pendingSeasonEndAction === 'market') {
            const offers = buildMarketTeamIds().map((id,index)=>buildMarketContractOffer(id,index));
            const programs = buildMarketProgramIds();
            const candidates = offers.flatMap(offer => programs.map(program => ({offer,program,quote:marketFinancingQuote(offer,program)}))).filter(c=>c.quote.affordable);
            if (!candidates.length) { ending='bankrupt'; break; }
            candidates.sort((a,b)=>formulaCareerLevel(b.offer.teamId)-formulaCareerLevel(a.offer.teamId) || a.quote.netCost-b.quote.netCost);
            const choice = candidates[0];
            gameState.selectedTeam = choice.offer.teamId;
            gameState.contract = {...choice.offer};
            gameState.programId = choice.program === 'independent' ? null : choice.program;
            gameState.programJoinedYear = gameState.programId ? gameState.currentYear+1 : null;
            gameState.programObjectives = gameState.programId ? buildProgramObjectives(gameState.programId,gameState.programJoinedYear) : null;
            gameState.programFailedYears = 0;
            gameState.teammateName = buildRegionalRoster(choice.offer.teamId).teammate;
          }
          prepareNextSeason();
        }
        return {...auditConfig, ending, years:rows.length, f1Age:rows.find(r=>r.team==='vertexGrandPrix')?.age??null, rows};
      })()`, context));
    }
   }
  }
}
const summary = [];
for(const difficulty of ['easy','normal','hard']) for(const profile of ['novice','steady','expert']) for(const startingTier of ['budget','mid','top']) {
  const runs=results.filter(r=>r.difficulty===difficulty && r.profile===profile && r.startingTier===startingTier);
  summary.push({difficulty,profile,startingTier,runs:runs.length,retired:runs.filter(r=>r.ending==='retired').length,bankrupt:runs.filter(r=>r.ending==='bankrupt').length,minYears:Math.min(...runs.map(r=>r.years)),maxYears:Math.max(...runs.map(r=>r.years)),f1:runs.filter(r=>r.f1Age!==null).length});
}
const seasons = results.flatMap(r=>r.rows);
const output = {summary,totalSeasons:seasons.length,inconsistentGridWins:seasons.filter(r=>r.gridWins!==r.races).length,results};
fs.writeFileSync('work/audit-simulations.json',JSON.stringify(output,null,2));
console.log(JSON.stringify({summary,totalSeasons:output.totalSeasons,inconsistentGridWins:output.inconsistentGridWins},null,2));
