import { OpggHttpApiAxiosHelper as bg } from '@shared/http-api-axios-helper/opgg'
import U from 'axios'
import * as u from 'electron'
import {
  NATIVE_SUPPORT as jt,
  getLeagueClientWindowPlacement as Vt,
  isProcessForeground as Lt
} from '../../native'

// The Windows packaging script also embeds this function in the upstream 1.5.1 bundle.
export function akariBenchLabels151(client) {
  const api = new bg(U.create({timeout: 6000}))
  const cache = new Map()
  let win, last='', pending=false, retry=0, stopped=false
  function hide() {
    if (win && !win.isDestroyed()) win.hide()
  }
  async function refresh() {
    const session=client.data.champSelect.session
    const flow=client.data.gameflow.session
    const q=flow?.gameData?.queue?.id
    const mode=flow?.map?.gameMode
    const kiwi=q===2400 || mode==='KIWI'
    const ids=session?.benchChampions?.slice(0,10).map(c=>c.championId)
    if (!session?.benchEnabled || !ids?.length || (!kiwi && q!==450 && mode!=='ARAM')) return hide()
    const pid=client.state.auth?.pid
    if (!pid || (jt.isProcessForeground.available && !Lt(pid))) return hide()
    const r=Vt()
    if(!r || r.width<600 || r.left < -30000) return hide()
    const box=u.screen.screenToDipRect(null,{x:r.left,y:r.top,width:r.width,height:r.height})
    const pitch=box.width*.0458
    const bounds={x:Math.round(box.x+box.width*.276),y:Math.round(box.y+box.width*.0244),width:Math.round(10*pitch),height:Math.ceil(pitch*.33)}
    let entry=cache.get(kiwi)
    if(!entry || Date.now()-entry.time>1800000){
      hide()
      if(pending || Date.now()<retry) return
      pending=true
      try{
        const res=await (kiwi?api.getAramMayhemTiers():api.getChampions('global','aram',{tier:'all'}))
        const map=new Map()
        for(const row of res.data.data){
          const t=kiwi?row.tier:row.average_stats?.tier_data?.tier
          if(Number.isInteger(t) && t>=0 && t<=9)map.set(kiwi?row.champion_id:row.id,t)
        }
        if(!map.size)throw Error('Empty tiers')
        cache.set(kiwi,{map,time:Date.now()})
      }catch{retry=Date.now()+5000}finally{pending=false}
      return
    }
    if (!win || win.isDestroyed()){
      win=new u.BrowserWindow({...bounds,show:false,transparent:true,frame:false,focusable:false,skipTaskbar:true,alwaysOnTop:true,hasShadow:false,resizable:false,webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false}})
      win.setIgnoreMouseEvents(true)
      last=''
    }
    const labels=ids.map(id=>entry.map.get(id)??'?')
    const key=JSON.stringify([labels,bounds.width])
    if(last!==key){
      hide()
      const colors=['#ff7070','#ffcf51','#d69bff','#70dfff','#8beeb3','#ced9e1']
      const html='<style>body{margin:0;display:grid;grid-template-columns:repeat(10,10%)}b{width:fit-content;padding:0 .5vw;border-radius:.45vw;background:#07101bef;font:bold 2.12vw/1.37 Segoe UI,sans-serif}</style>'+labels.map(t=>'<b style="color:'+(colors[t]||'white')+'">'+(t==='?'?'?':'T'+t)+'</b>').join('')
      if(pending)return
      pending=true
      try{await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));last=key}finally{pending=false}
      return
    }
    if(!win.isVisible() || JSON.stringify(win.getBounds())!==JSON.stringify(bounds))win.setBounds(bounds)
    if(!win.isVisible())win.showInactive()
  }
  const timer=setInterval(()=>{if(!stopped)refresh().catch(hide)},220)
  u.app.once('before-quit',()=>{stopped=true;clearInterval(timer);if(win&&!win.isDestroyed())win.destroy()})
}
