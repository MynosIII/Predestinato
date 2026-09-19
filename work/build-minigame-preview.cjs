const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8').replace('<head>','<head><base href="/">');
const fixture=`<script>
// Development-only practice fixture, isolated from career progress.
nameInput.value='Audit Driver';codeInput.value='AUD';numberInput.value='27';setCountry('Alemania',false);selectStartingTeam('lowlands');gameState.uiTourCompleted=true;
populateCareerScreen();showOnly(careerScreen);
const chooser=document.createElement('nav');chooser.setAttribute('aria-label','Audit game selector');chooser.style.cssText='padding:16px;display:flex;flex-wrap:wrap;gap:8px;background:#17171e';
document.body.prepend(chooser);
for(const [id,def] of Object.entries({...skillGameDefinitions,...CRUCIAL_GAME_DEFINITIONS})){
 const button=document.createElement('button');button.textContent=def.title;button.style.cssText='padding:10px;color:white;background:#333;border:1px solid #888';
 button.onclick=()=>{
  clearReactionSequence();CrucialGames.stop();gameState.usedSkillGameIds.clear();gameState.lastSkillGame=null;gameState.currentPrestigeEvent=null;gameState.seasonInteractionPlan=[{type:'skill'}];gameState.seasonInteractionIndex=0;gameState.seasonInteractionResults=[];
  document.querySelectorAll('.event-stage').forEach(el=>el.hidden=true);skillEventStage.hidden=false;
  if(id==='reaction'){gameState.reactionState='idle';gameState.startStrategy=null;startStrategyOptions.forEach(x=>{x.disabled=false;x.checked=false;});reactionButton.disabled=true;reactionButton.textContent='INICIAR PRUEBA';reactionResult.hidden=true;}
  activateSkillGame([id]);skillEventStage.scrollIntoView({block:'start'});
 };chooser.append(button);
}
</script>`;
fs.writeFileSync('work/minigame-preview.html',html.replace('</body>',fixture+'</body>'));
console.log('Practice fixture: http://127.0.0.1:4173/work/minigame-preview.html');
