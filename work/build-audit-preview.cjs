const fs = require('node:fs');
const markup = fs.readFileSync('index.html','utf8').replace('<head>', '<head><base href="/">');
const fixture = `<script>
// Isolated, synthetic career for visual QA. No production save data is read.
nameInput.value = 'Audit Driver'; codeInput.value = 'AUD'; numberInput.value = '27'; setCountry('Alemania', false);
selectStartingTeam('lowlands'); styleOptions[1].checked = true;
gameState.uiTourCompleted = true;
const fixtureKind = new URLSearchParams(location.search).get('case');
gameState.age = fixtureKind === 'karting' ? 40 : 24;
gameState.currentYear = 2026 + gameState.age - 8;
gameState.season = gameState.age - 7;
if (fixtureKind !== 'karting') {
  gameState.selectedTeam = 'vertexGrandPrix';
  gameState.contract = buildMarketContractOffer('vertexGrandPrix',0);
  gameState.teammateName = 'Nico Silva';
}
gameState.stats = {speed:82,pace:81,fitness:80,aggression:79,consistency:85};
gameState.seasonStartStats = {...gameState.stats};
populateCareerScreen(); showOnly(careerScreen);
if (fixtureKind === 'store') {
  buyStoreItem('engineer'); buyStoreItem('manager'); prepareNextSeason();
  refreshStore(); storeDialog.showModal();
} else { renderChampionshipWorld(); championshipDialog.showModal(); }
</script>`;
fs.writeFileSync('work/audit-preview.html',markup.replace('</body>',fixture+'\n</body>'));
console.log('Created /work/audit-preview.html?case=f1, karting, or store');
