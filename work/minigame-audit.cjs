// Deterministic input simulations of the production handlers. No injected scores.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
function clock() {
  let now = 0, serial = 0; const tasks = new Map();
  const add = (fn, delay, repeat = false) => { const id = ++serial; tasks.set(id, {fn, at:now+delay, delay, repeat}); return id; };
  return {now:()=>now, add, clear:id=>tasks.delete(id), advance(ms) {
    const end=now+ms; let guard=0;
    while (true) { const next=[...tasks].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at||a[0]-b[0])[0]; if(!next)break;
      if(++guard>100000)throw Error('Timer loop'); const [id,t]=next; now=t.at;
      if(t.repeat)t.at+=t.delay;else tasks.delete(id); t.fn(now);
    } now=end;
  }};
}
let seed=1;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function installClock(context,c){Object.assign(context.window,{setTimeout:(f,d)=>c.add(f,d),clearTimeout:c.clear,setInterval:(f,d)=>c.add(f,d,true),clearInterval:c.clear,requestAnimationFrame:f=>c.add(f,16),cancelAnimationFrame:c.clear,matchMedia:()=>({matches:false})});context.performance={now:c.now};context.Math=Object.create(Math);context.Math.random=random;}
const preamble=fs.readFileSync('work/runtime-smoke.js','utf8').split('const result = vm.runInContext')[0];
const context=new Function('require',preamble+'\nreturn context;')(require);
const c=clock();installClock(context,c);
const run=s=>vm.runInContext(s,context);
// Existing smoke fixture has no collection nodes. Supply pads and lights for these tests.
run(`simonPads.push(...Array.from({length:4},()=>document.createElement('button'))); startLights.push(...Array.from({length:5},()=>document.createElement('i'))); gameState.stats={speed:50,pace:50,consistency:50,fitness:50,aggression:50};gameState.form=0;`);
const results={method:'Production handlers with fake clock; assumed input latencies, not human-subject measurements',standard:{},crucial:{},regressions:{}};
run(`gameState.reactionState='idle';gameState.startStrategy='safe';startReactionSequence()`);while(run('gameState.reactionState')!=='go')c.advance(1);c.advance(200);run('finishReactionTest(false)');results.standard.reaction=run('gameState.skillResult');
run('resetBrakingGame();startBrakingGame()');while(!run('gameState.brakingState.cursor >= gameState.brakingState.targetStart+gameState.brakingState.targetWidth/2'))c.advance(16);run('finishBrakingGame()');results.standard.braking=run('gameState.skillResult');
for(const id of ['shifting','slipstream']){
  run(`resetChallengeGame('${id}');startChallengeGame()`);
  for(let i=0;i<(id==='shifting'?3:1);i++){
    while(!run('gameState.challengeState.cursor >= gameState.challengeState.targetStart+gameState.challengeState.targetWidth/2'))c.advance(16);
    run('stopChallengeTimingRound()');
    if(i===0&&id==='shifting'){
      run('handleChallengeStart()');results.regressions.shiftingIgnoresExtraClick=run('gameState.challengeState.round===1 && !gameState.challengeState.running');
      // Baseline bug resets state: restart cleanly to still verify a winning path.
      if(!results.regressions.shiftingIgnoresExtraClick){run(`resetChallengeGame('shifting');startChallengeGame();gameState.challengeState.cursor=gameState.challengeState.targetStart+gameState.challengeState.targetWidth/2;stopChallengeTimingRound()`);}
    }
    if(i<2&&id==='shifting')c.advance(650);
  } results.standard[id]=run('gameState.skillResult');
}
run('resetSimonGame();startSimonGame()');
for(let round=0;round<4;round++){
  while(!run('gameState.simonState.accepting'))c.advance(50);
  const seq=run('[...gameState.simonState.sequence]'); // Script recalls the sequence that was displayed.
  for(const pad of seq){c.advance(350);run(`pressSimonPad(${pad})`);}
  if(round===0){results.regressions.simonLocksBetweenRounds=run('!gameState.simonState.accepting');}
  if(round<3)c.advance(650);
}results.standard.simon=run('gameState.skillResult');
for(const id of ['racingline','telemetry']){
  run(`resetChallengeGame('${id}');startChallengeGame()`);
  for(let i=0;i<3;i++){c.advance(2000);run(id==='racingline'?`handleChallengeAction('racingline',gameState.challengeState.scenarios[gameState.challengeState.round].answer)`:`handleChallengeAction('telemetry',String(gameState.challengeState.anomalyIndex))`);}
  results.standard[id]=run('gameState.skillResult');
}
// Tire control only observes the rounded temperature displayed to the user.
results.standard.tires=[];
for(const latency of [150,250,350,500]){
 let wins=0,minHeld=Infinity,maxHeld=0;
 for(let attempt=0;attempt<100;attempt++){
  run(`resetChallengeGame('tires');startChallengeGame()`);let pending=null;
  while(!run('gameState.challengeState.completed')){
    if(pending!==null&&c.now()>=pending){run(`handleChallengeAction('tires','heat')`);pending=null;}
    if(pending===null&&run('Math.round(gameState.challengeState.temperature)<=92'))pending=c.now()+latency;
    c.advance(10);
  }
  const held=run('gameState.challengeState.heldMs');minHeld=Math.min(minHeld,held);maxHeld=Math.max(maxHeld,held);if(held>=6000)wins++;
 }results.standard.tires.push({latencyMs:latency,rounds:100,fullGoalWins:wins,minHeld,maxHeld});
}
// Concentration: perfect recall of revealed cards, no knowledge of hidden pairs.
let memoryWins=0;const memoryAttempts=[];
for(let trial=0;trial<10000;trial++){
 const deck=Array.from({length:12},(_,i)=>Math.floor(i/2));for(let i=11;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
 const seen=new Map(),matched=new Set();let mistakes=0,pairs=0,attempts=0;
 while(mistakes<5&&pairs<6){
  let a,b; const known=[...seen.keys()].filter(i=>!matched.has(i));
  outer:for(const x of known)for(const y of known)if(x!==y&&seen.get(x)===seen.get(y)){a=x;b=y;break outer;}
  if(a===undefined){a=deck.findIndex((_,i)=>!matched.has(i)&&!seen.has(i));if(a<0)a=known[0];seen.set(a,deck[a]);b=known.find(i=>i!==a&&seen.get(i)===deck[a]);if(b===undefined)b=deck.findIndex((_,i)=>i!==a&&!matched.has(i)&&!seen.has(i));if(b<0)b=known.find(i=>i!==a);}
  seen.set(b,deck[b]);attempts++;if(deck[a]===deck[b]){matched.add(a);matched.add(b);pairs++;}else mistakes++;
 }
 if(pairs===6)memoryWins++;memoryAttempts.push(attempts);
}
results.standard.memory={policy:'Perfect recall of revealed cards, unknown cards scanned left-to-right',deals:10000,wins:memoryWins};

// Small DOM substitute for exercising the seven crucial-game closures, including their timers.
class Element{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.listeners={};this.style={setProperty(k,v){this[k]=v;}};this.textContent='';this.disabled=false;this.hidden=false;this.classes=new Set();this.classList={add:(...x)=>x.forEach(v=>this.classes.add(v)),remove:(...x)=>x.forEach(v=>this.classes.delete(v)),contains:x=>this.classes.has(x),toggle:(x,on)=>{if(on??!this.classes.has(x))this.classes.add(x);else this.classes.delete(x);}};}
 set className(v){this.classes=new Set(v.split(/\s+/));}get className(){return [...this.classes].join(' ');}
 set innerHTML(html){this.html=html;this.children=[];const stack=[this];for(const token of html.matchAll(/<\/?[a-z][^>]*>|[^<]+/gi)){const t=token[0];if(t.startsWith('</')){if(stack.length>1)stack.pop();}else if(t.startsWith('<')){const tag=t.match(/^<(\w+)/)[1];const el=new Element(tag);for(const a of t.matchAll(/([\w-]+)(?:="([^"]*)")?/g)){if(a[1]!==tag)el.setAttribute(a[1],a[2]??'');}stack.at(-1).append(el);if(!['input','img','br','hr'].includes(tag))stack.push(el);}else stack.at(-1).textContent+=t;}}
 get innerHTML(){return this.html??'';}
 setAttribute(k,v){this.attrs[k]=v;if(['width','height'].includes(k))this[k]=Number(v);if(k==='class')this.className=v;if(k==='disabled')this.disabled=true;if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=v;if(k==='style')for(const p of v.split(';')){const [a,b]=p.split(':');if(a)this.style[a.trim()]=b?.trim();}}
 getAttribute(k){return this.attrs[k];}removeAttribute(k){delete this.attrs[k];}
 append(el){el.parent=this;this.children.push(el);}remove(){this.parent.children=this.parent.children.filter(x=>x!==this);}
 matches(s){if(s.startsWith('.'))return this.classes.has(s.slice(1));if(s.startsWith('[')){const m=s.match(/^\[([^=\]]+)(?:="?([^"\]]+)"?)?\]$/);return m&&m[1] in this.attrs&&(m[2]===undefined||this.attrs[m[1]]===m[2]);}return s===this.tag;}
 querySelectorAll(s){return this.children.flatMap(x=>[...(x.matches(s)?[x]:[]),...x.querySelectorAll(s)]);}querySelector(s){return this.querySelectorAll(s)[0]??null;}closest(s){return this.matches(s)?this:this.parent?.closest(s);}
 addEventListener(k,f){(this.listeners[k]??=[]).push(f);}removeEventListener(k,f){this.listeners[k]=(this.listeners[k]??[]).filter(x=>x!==f);}
 click(){if(this.disabled)return;this.dispatch('click',{target:this});}dispatch(k,event){let stopped=false;const e={preventDefault(){},stopPropagation(){stopped=true;},...event};for(const f of [...(this.listeners[k]??[])])f(e);if(!stopped)this.parent?.dispatch(k,e);}
 focus(){}scrollIntoView(){}getContext(){return canvasContext;}
}
let drawn=[];const canvasContext=new Proxy({createLinearGradient(){return {addColorStop(){}};},translate(x,y){drawn.push({x,y});},clearRect(){drawn=[];}},{get:(o,k)=>o[k]??(()=>{})});
const cc=clock(),wc=new Element();const cx={window:wc,document:{createElement:t=>new Element(t)},console};installClock(cx,cc);vm.createContext(cx);vm.runInContext(fs.readFileSync('crucial-games.js','utf8'),cx);
cx.window.requestAnimationFrame=f=>cc.add(now=>{drawn=[];f(now);},16);
const crun=s=>vm.runInContext(s,cx);cx.root=new Element();cx.complete=r=>{cx.result=r;};
function mount(id,options={}){cx.result=null;cx.options=options;crun(`CrucialGames.mount(root,'${id}',options,complete)`);cx.root.querySelector('button').click();return cx.root.querySelector('[data-crucial-play]');}
for(const id of ['aim','grid','stroop','dodge','falling','enduro']){
 const trials=[];
 for(const latency of [250,500]){let wins=0;let example;
 for(let attempt=0;attempt<30;attempt++){
  const play=mount('crucial-'+id);let loops=0;
  while(!cx.result&&loops++<200){
   if(id==='aim'){const target=play.querySelector('.crucial-target');cc.advance(latency);if(!cx.result&&target===play.querySelector('.crucial-target'))target.click();}
   if(id==='grid'){const target=play.querySelector('[data-grid]').children.find(x=>x.classList.contains('is-active'));cc.advance(latency);if(!cx.result)target.click();}
   if(id==='stroop'){const hex=play.querySelector('[data-word]').style.color;const expected=['#ff3b30','#3498db','#4cd964','#f5c542','#a66cff','#ff8a2a'].indexOf(hex);cc.advance(latency);if(!cx.result)play.querySelector(`[data-color="${expected}"]`).click();}
   if(['dodge','falling'].includes(id)){
    const obstacle=play.querySelector('[data-obstacles]').children[0];const lane=Math.round((parseFloat(obstacle.style.left)-16.667)/33.333);const choice=obstacle.classList.contains('is-useful')?lane:(lane+1)%3;
    cc.advance(latency);if(!cx.result)play.querySelector(`[data-lane="${choice}"]`).click();while(!cx.result&&play.querySelector('[data-obstacles]').children[0]===obstacle)cc.advance(10);
   }
   if(id==='enduro'){
    const cars=drawn.filter(p=>p.y>=240&&p.y<425).sort((a,b)=>b.y-a.y);const car=cars[0];
    if(car){const lane=car.x<190?0:car.x>230?2:1;play.querySelector(`[data-lane="${(lane+1)%3}"]`).click();}cc.advance(latency);
   }
  }assert(cx.result,`${id} terminated`);example=cx.result;if(example.completed&&example.score>=7.5&&example.positions>=0&&!example.incident)wins++;
 }trials.push({latencyMs:latency,rounds:30,wins,example});}results.crucial[id]=trials;
}
// Search-based player demonstrates legal winning paths, not beginner win rates.
results.crucial.fourline=[];
for(const depth of [3,4,5]){
 let witness=null;
 for(let opening=0;opening<7&&!witness;opening++){
  cx.depth=depth;cx.opening=opening;
  const duel=crun(`(()=>{const b=Array.from({length:7},()=>Array(6).fill(0)),moves=[];for(let turn=0;turn<42;turn++){const p=turn%2?2:1;const col=turn===0?opening:crucialFourLineBestMove(b,p===1?5:depth,p,p===1?2:1);if(col<0)return{winner:0,moves};b[col][crucialFourLineAvailableRow(b,col)]=p;moves.push(col+1);if(crucialFourLineWinner(b,p))return{winner:p,moves};}return{winner:0,moves};})()`);
  if(duel.winner===1)witness=duel;
 }
 if(witness){
  const play=mount('crucial-fourline',depth===5?{route:'FÓRMULA 1'}:depth===4?{season:5}:{season:1});
  for(let move=0;move<witness.moves.length;move+=2){play.querySelector(`[data-column="${witness.moves[move]-1}"]`).click();cc.advance(450);}
  assert.equal(cx.result?.label,'Ganaste la batalla estratégica','winning witness must work through real board events');
 }
 results.crucial.fourline.push({opponentDepth:depth,winningWitness:witness});
}
// Exercise actual memory handlers with a scripted player that only remembers exposed labels.
const memoryElement=run('memoryGrid');Object.assign(memoryElement,new Element());delete memoryElement.innerHTML;Object.setPrototypeOf(memoryElement,Element.prototype);
run('resetMemoryGame();startMemoryGame()');let memorySeen=new Map();
while(run('gameState.memoryState.running')){
 const cards=memoryElement.children,unmatched=cards.filter(x=>!x.classList.contains('is-matched'));let first,second;
 for(const a of unmatched)for(const b of unmatched)if(a!==b&&memorySeen.has(a)&&memorySeen.get(a)===memorySeen.get(b)){first=a;second=b;}
 if(!first)first=unmatched.find(x=>!memorySeen.has(x));assert(first,'available memory card');context.card=first;run('flipMemoryCard(card)');memorySeen.set(first,first.getAttribute('aria-label'));
 if(!second)second=unmatched.find(x=>x!==first&&memorySeen.get(x)===memorySeen.get(first))??unmatched.find(x=>x!==first&&!memorySeen.has(x));
 assert(second);context.card=second;run('flipMemoryCard(card)');memorySeen.set(second,second.getAttribute('aria-label'));c.advance(700);
}
results.standard.memory.handlerResult=run('gameState.skillResult');assert.equal(results.standard.memory.handlerResult.label,'Box memorizado');
results.regressions.timeoutTerminates={};
for(const id of ['aim','grid','stroop']){mount('crucial-'+id);cc.advance(10000);results.regressions.timeoutTerminates[id]=!!cx.result;assert(cx.result,`${id} timeout`);}
run(`gameState.currentPrestigeEvent=prestigeEventTemplates.montecarlo;gameState.seasonInteractionPlan=[{type:'special'}];gameState.seasonInteractionIndex=0;`);
results.regressions.incompletePrestigeCannotWin=run(`!decorateSkillResult({type:'crucial-stroop',score:9,positions:3,incident:false,completed:false,label:'Incomplete',copy:''}).prestige.won`);
results.regressions.completedPrestigeCanWin=run(`decorateSkillResult({type:'crucial-stroop',score:9.8,positions:4,incident:false,completed:true,label:'Complete',copy:''}).prestige.won`);
fs.writeFileSync('work/minigame-audit.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
if(process.argv.includes('--verify')){
 assert(Object.values(results.regressions).every(Boolean),'inter-round input guards');
 for(const id of ['reaction','braking','shifting','slipstream','simon','racingline','telemetry'])assert(results.standard[id].score>=7.5,id);
 for(const id of ['aim','grid','stroop','dodge','falling','enduro'])assert(results.crucial[id][0].wins>0,id);
 assert(results.crucial.fourline.every(x=>x.winningWitness),'fourline winning paths');
}
