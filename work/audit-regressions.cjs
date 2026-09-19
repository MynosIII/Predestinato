const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const fixture = fs.readFileSync('work/runtime-smoke.js','utf8').split('const result = vm.runInContext')[0]
  .replaceAll('addEventListener() {}', 'addEventListener(type, handler) { (this.listeners ??= {})[type] = handler; }');
const context = new Function('require',fixture+'\nreturn context;')(require);
let hash = '';
Object.defineProperty(context.window.location, 'hash', {get:()=>hash,set:value=>{hash=value && !value.startsWith('#') ? '#'+value : value;}});
context.Math = Object.create(Math);
let seed = 3741;
context.Math.random = () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
const run = source => vm.runInContext(source,context);
run(`nameInput.value='Audit Driver'; codeInput.value='AUD'; numberInput.value='27'; countrySelect.value='Alemania'; selectStartingTeam('solgat'); populateCareerScreen();`);
assert.equal(run(`numberInput.value='3.5'; identityIsComplete()`), false);
assert.equal(run(`identityForm.listeners.submit({preventDefault(){}}); errorMessage.textContent.includes('entero')`),true);
assert.equal(run(`numberInput.value='27'; identityIsComplete()`),true);
assert.equal(run(`gameState.budget=12345; window.location.hash='#equipos'; route(); window.location.hash==='#carrera' && gameState.budget===12345`),true);
assert.equal(run(`let unloadPrevented=false; window.listeners.beforeunload({preventDefault(){unloadPrevented=true}}); unloadPrevented`),true);
run(`gameState.decisionChoice=gameState.currentEventCards[0].id; gameState.decisionOutcome={crashed:false,damageCost:0};`);
const formScores = run(`(() => {
  const originalRandom=Math.random; Math.random=()=>0.9;
  gameState.form=-5; const low=buildEventSummary().score;
  gameState.eventSummary=null; gameState.form=5; const high=buildEventSummary().score;
  Math.random=originalRandom; return {low,high};
})()`);
assert.ok(formScores.high > formScores.low,'Form must affect actual performance');
assert.ok(run(`(() => {
  gameState.trainingDraft={speed:7,pace:0,fitness:0,aggression:0,consistency:0};
  applyTraining(); renderTraining();
  return Number(trainingValues.speed.textContent)===visibleStat(gameState.stats.speed)
    && trainingList.querySelector('[data-training-stat="speed"]').querySelector('span').textContent==='VELOCIDAD · 7 PT';
})()`),'Training must show its allocation and not preview an already applied gain twice');
run(`finalizeSeasonAndContinue();`);
const before = run(`JSON.stringify({budget:gameState.budget,results:gameState.careerResults,history:gameState.careerHistory,contract:gameState.contract,matchups:gameState.matchupScores})`);
run(`finalizeSeasonAndContinue();`);
assert.equal(run(`JSON.stringify({budget:gameState.budget,results:gameState.careerResults,history:gameState.careerHistory,contract:gameState.contract,matchups:gameState.matchupScores})`),before,'Finalization must be idempotent');
const coherent = run(`(() => {
  for(let trial=0; trial<200; trial++) {
    gameState.seasonPerformance=null;
    simulatePlayerSeriesStandings(gameState.motorsportWorld.player);
    gameState.seasonPerformance={races:8,wins:trial%4,podiums:4,points:60+trial%90,titles:trial%7===0?1:0,score:8,championshipPosition:4};
    syncPlayerChampionship();
    const series=gameState.motorsportWorld.player;
    const first=JSON.stringify(series.drivers.map(d=>[d.id,d.wins,d.points,d.rank]));
    syncPlayerChampionship();
    if (first!==JSON.stringify(series.drivers.map(d=>[d.id,d.wins,d.points,d.rank]))) return false;
    if (series.drivers.reduce((sum,d)=>sum+d.wins,0)!==series.raceCount) return false;
  }
  return true;
})()`);
assert.ok(coherent,'Standings must conserve victories and remain stable when rendered again');
assert.equal(run(`gameState.careerEnded=true; window.location.hash=''; route(); introScreen.hidden`),false);
console.log(JSON.stringify({passed:true,checks:['integer identity validation','setup route protection','reload warning','Form affects performance','training allocation and applied-value display','idempotent season closure','200 standings consistency/re-render cases','return home after retirement'],formScores},null,2));
