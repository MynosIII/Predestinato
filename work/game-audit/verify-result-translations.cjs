const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{},location:{search:'?lang=en'},URLSearchParams,localStorage:{getItem(){return null}},document:{readyState:'loading',title:'Test',addEventListener(){}}});
for(const file of ['game-translations.js','career-translations.js','career-translations-teams.js','career-translations-ui.js','career-translations-story.js','career-translations-results.js','career-translations-cards.js','career-translations-sponsors.js','game-language.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
const outputs=[];
function visit(o){if(!o||typeof o!=='object')return;for(const [key,v]of Object.entries(o)){if(['label','copy'].includes(key)&&typeof v==='string')outputs.push({es:v,en:context.window.GameI18n.t(v)});else if(typeof v==='object')visit(v);}}
visit(JSON.parse(fs.readFileSync('work/minigame-audit.json','utf8')));
const unique=[...new Map(outputs.map(o=>[o.es,o])).values()];
console.log(unique);for(const row of unique)assert.notEqual(row.en,row.es,'Untranslated result: '+row.es);
assert.equal(context.window.GameI18n.t('INGLATERRA'),'ENGLAND');
assert.equal(context.window.GameI18n.t('Trabajo combinado de velocidad y ritmo.'),'Combined training for speed and pace.');
fs.writeFileSync('work/game-audit/result-translations.json',JSON.stringify(unique,null,2));
console.log('PASS:',unique.length,'unique simulated result texts translated');
