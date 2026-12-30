const fs=require('fs'),assert=require('assert'),vm=require('vm')
const b=fs.readFileSync('Akari-Tier/resources/app.asar'),j=JSON.parse(b.toString('utf8',16,16+b.readUInt32LE(12))),f=j.files.out.files.main.files['main.js'],start=8+b.readUInt32LE(4)+Number(f.offset),src=b.toString('utf8',start,start+f.size)
assert(src.includes('akariBenchLabels151(this._leagueClient)'))
let html,visible=false,run,front=true
const session={benchEnabled:true,benchChampions:[{championId:86},{championId:4}]},queue={id:450}
const client={state:{auth:{pid:12}},data:{champSelect:{session},gameflow:{session:{gameData:{queue}}}}}
const ctx={client,bg:class{getChampions(){return {data:{data:[86,4].map((id,i)=>({id,average_stats:{tier_data:{tier:i+2}}}))}}} getAramMayhemTiers(){return {data:{data:[{champion_id:4,tier:1}]}}}},U:{create(){}},jt:{isProcessForeground:{available:true}},Lt:()=>front,Vt:()=>({left:0,top:0,width:1600,height:900}),u:{screen:{screenToDipRect:(_,r)=>r},app:{once(){}},BrowserWindow:class{setIgnoreMouseEvents(){}isDestroyed(){return false}hide(){visible=false}isVisible(){return visible}showInactive(){visible=true}getBounds(){}setBounds(){}loadURL(url){html=decodeURIComponent(url)}}},setInterval:cb=>run=cb}
vm.runInNewContext(src.slice(src.lastIndexOf('function akariBenchLabels151'))+';akariBenchLabels151(client)',ctx)
async function tick(){for(let i=0;i<4;i++){run();await new Promise(r=>setImmediate(r))}}
;(async()=>{await tick();assert(visible);let tags=()=>html.match(/T\d/g);let first=tags();assert.equal(first.length,2);session.benchChampions.reverse();await tick();assert.deepEqual(tags(),first.reverse());queue.id=2400;await tick();assert(visible);assert.equal(tags()[0],'T1');front=false;await tick();assert(!visible);front=true;queue.id=420;await tick();assert(!visible);console.log('PASS')})()
