const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const fixture = fs.readFileSync('work/runtime-smoke.js','utf8').split('const result = vm.runInContext')[0];
const context = new Function('require',fixture+'\nreturn context;')(require);
const results = vm.runInContext(`(() => {
  nameInput.value='Audit Driver'; codeInput.value='AUD'; numberInput.value='27'; countrySelect.value='Alemania';
  selectStartingTeam('lowlands'); populateCareerScreen();
  const preseasonIsUnscored=standingsCategoryLabel.textContent.includes('SIN FECHAS DISPUTADAS')
    && driverStandingsBody.innerHTML.split('<td>0</td>').length-1===16;
  const classes=[8,10,13,16,35,55].map(age=>({age,name:playerChampionshipName('lowlands',age)}));
  const startingOffers=countries.map(country=>({country,tiers:buildTeamOffers(country).map(id=>teams[id].offerTier)}));
  const grids=[];
  for(const teamId of Object.keys(teams)) {
    gameState.selectedTeam=teamId;
    gameState.age=Math.max(8,teams[teamId].minAge??8);
    const field=createPlayerChampionship();
    grids.push({teamId,teams:field.teams.length,drivers:field.drivers.length,coherent:field.teams.every(team=>team.discipline===teamDiscipline(teamId))});
  }
  selectStartingTeam('lowlands'); populateCareerScreen();
  gameState.stats={speed:50,pace:50,fitness:50,aggression:50,consistency:50};
  gameState.seasonStartStats={...gameState.stats};
  buyStoreItem('engineer'); buyStoreItem('manager'); buyStoreItem('nutrition'); buyStoreItem('simulator');
  const purchased={...gameState.stats};
  const temporaryTrendExcluded=statTrendElements.consistency.textContent==='—';
  const storedModifiers=gameState.temporaryModifiers.length;
  expireSeasonalCardPenalties(1);
  const expired={...gameState.stats};
  // Exercise the actual season transition separately so no test double changes the clock twice.
  selectStartingTeam('lowlands'); populateCareerScreen();
  buyStoreItem('engineer'); buyStoreItem('manager'); buyStoreItem('simulator');
  gameState.stats.pace=99;
  const valueWithManager=gameState.value;
  prepareNextSeason();
  const renewable=['engineer','manager','simulator'].every(id=>!gameState.ownedItems.has(id));
  const managerValueExpired=gameState.value===valueWithManager-25000;
  const purchaseBudget=gameState.budget;
  buyStoreItem('engineer'); const rehireWorks=gameState.budget===purchaseBudget-60000;
  // A temporary bonus applied at the cap must not remove stats that it never added.
  gameState.ownedItems.delete('trainer'); gameState.stats.fitness=99;
  buyStoreItem('trainer');
  const capModifier=gameState.temporaryModifiers.find(item=>item.itemId==='trainer').modifier;
  const professionalField=(()=>{gameState.selectedTeam='vertexGrandPrix'; return createPlayerChampionship();})();
  return {classes,startingOffers,grids,preseasonIsUnscored,purchased,expired,storedModifiers,temporaryTrendExcluded,renewable,managerValueExpired,rehireWorks,capModifier,professionalTeams:professionalField.teams.map(t=>({name:t.name,discipline:t.discipline}))};
})()`,context);
assert.ok(results.grids.every(grid=>grid.coherent&&grid.teams===8&&grid.drivers===16));
assert.ok(results.preseasonIsUnscored);
assert.ok(results.startingOffers.length===10 && results.startingOffers.every(offer=>JSON.stringify(offer.tiers)==='["top","mid","budget"]'));
assert.equal(JSON.stringify(results.classes.map(x=>x.name.split(' · ').at(-1))),JSON.stringify(['Mini Rookie','Mini','Junior','Senior','Master','Master']));
assert.equal(results.purchased.pace,53);
assert.equal(results.expired.pace,51);
assert.equal(results.expired.consistency,50);
assert.equal(results.expired.fitness,50);
assert.ok(results.storedModifiers===3&&results.temporaryTrendExcluded&&results.renewable&&results.managerValueExpired&&results.rehireWorks);
assert.equal(results.capModifier,0);
fs.writeFileSync('work/audit-rules.json',JSON.stringify({passed:true,...results},null,2));
console.log(JSON.stringify({passed:true,gridsChecked:results.grids.length,classes:results.classes,storeExpiry:true,renewal:true,cappedEffects:true},null,2));
