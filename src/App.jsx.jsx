import { useState, useEffect, useCallback, useRef } from "react";

// ══ BRAND ════════════════════════════════════════════════════════════════════
const SK={navy:"#1F335E",orange:"#F3995D",blue:"#2751AB",teal:"#1E9EA6",mid:"#4968AB",gray:"#444",tealL:"#28C4CC"};
const LOGO_B64="data:image/png;base64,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";
const MUSIC_CHAOS='/assets/chaos-theme.mp3';
const MUSIC_SELASKI='/assets/selaski-theme.mp3';

// ══ GAME DATA ════════════════════════════════════════════════════════════════
const STAGES=["origin","pre-embark","transit","nationalization","warehouse","done"];
const STAGE={
  origin:         {label:"Origen",       icon:"🏭",col:SK.orange,days:4, docs:["booking","invoice"]},
  "pre-embark":   {label:"Pre-Embarque", icon:"⚓",col:SK.blue,  days:3, docs:["bl","packing"]},
  transit:        {label:"Tránsito",     icon:"🌊",col:SK.mid,   days:18,docs:[]},
  nationalization:{label:"Aduana",       icon:"🏛️",col:"#e03e3e",days:5, docs:["cert"]},
  warehouse:      {label:"En Bodega",    icon:"📦",col:SK.teal,  days:2, docs:[]},
  done:           {label:"Completado",   icon:"✅",col:SK.gray,  days:0, docs:[]},
};
const DOCS={
  booking:{name:"Booking",       short:"BKG",e:"📋",col:SK.blue,  bg:"#dce8ff"},
  invoice:{name:"Invoice",       short:"INV",e:"💰",col:SK.teal,  bg:"#d4f5f6"},
  bl:     {name:"Bill of Lading",short:"B/L",e:"🚢",col:SK.mid,   bg:"#e0e8ff"},
  packing:{name:"Packing List",  short:"P/L",e:"📦",col:SK.orange,bg:"#fff0e6"},
  cert:   {name:"Cert. Origen",  short:"CO", e:"🏅",col:"#e03e3e",bg:"#fde8e8"},
};
const MSGS_T=[
  {av:"😤",name:"Don Roberto",text:"¿Dónde están mis productos?! Los necesito YA.",      urg:true, fx:"patience",val:-20,t:8},
  {av:"👮",name:"Marcela AGA",text:"Necesito el Certificado de Origen URGENTE.",         urg:true, fx:"chaos",   val:15, t:10},
  {av:"🚢",name:"MSK Global", text:"Vessel omitted. ETD postponed +3 days.",             urg:true, fx:"delay",   val:3,  t:12},
  {av:"🏭",name:"Chen Wei",   text:"Invoice ready! Quantity different... is OK? 😅",     urg:true, fx:"chaos",   val:10, t:10},
  {av:"😅",name:"Rodrigo",    text:"No te preocupes, yo lo manejo 😊",                  urg:false,fx:"none",    val:0,  t:15},
  {av:"🚢",name:"MSK Global", text:"Demurrage charges applied: $800 USD.",              urg:true, fx:"money",   val:-800,t:8},
  {av:"😤",name:"Don Roberto",text:"Si no llega esta semana cancelo el PEDIDO.",         urg:true, fx:"patience",val:-30,t:6},
  {av:"👮",name:"Marcela AGA",text:"Canal ROJO. Documentación completa ahora.",          urg:true, fx:"chaos",   val:20, t:8},
  {av:"😅",name:"Rodrigo",    text:"Booking confirmado con MAERSK ✅ ¡Excelente!",       urg:false,fx:"score",   val:200,t:20},
  {av:"🏭",name:"Chen Wei",   text:"Factory holiday. Production delayed 5 days. Sorry!", urg:true, fx:"chaos",   val:15, t:10},
  {av:"😤",name:"Don Roberto",text:"¡Tercera vez! ¿ETA real cuándo?",                    urg:true, fx:"patience",val:-15,t:8},
  {av:"😅",name:"Rodrigo",    text:"Error en el BL... nombre del consignatario.",        urg:true, fx:"chaos",   val:12, t:10},
  {av:"🏦",name:"Banco",      text:"Carta de crédito vence en 48h. ¿Embarque salió?",   urg:true, fx:"chaos",   val:18, t:7},
  {av:"🚛",name:"Transporte", text:"Camión en aduana 6 horas. ¿Qué hacemos?",           urg:true, fx:"patience",val:-25,t:7},
  {av:"👮",name:"SAG",        text:"Inspección fitosanitaria rechazada. Reexportar.",    urg:true, fx:"chaos",   val:22, t:8},
];
const ORIGINS=[["China","🇨🇳"],["India","🇮🇳"],["Brasil","🇧🇷"],["Vietnam","🇻🇳"],["Alemania","🇩🇪"],["USA","🇺🇸"],["Turquía","🇹🇷"],["México","🇲🇽"]];
const PRODS=["Electrónicos","Textiles","Maquinaria","Químicos","Alimentos","Autopartes","Medicamentos","Componentes"];
const INCOS=["FOB","CIF","DAP","EXW","DDP"];
const CARRS=["MAERSK","MSC","CMA CGM","HAPAG","COSCO","Evergreen"];
let _uid=100; const uid=()=>++_uid;
const PU={link:300,alerta:250,wa:400};

// ══ VACATION FRAMES ══════════════════════════════════════════════════════════
const VF_CHAOS=[
  {title:"Día 1 de vacaciones",sub:"Por fin... merecido descanso 🌴",char:"😊",bg:"#0a4a6a",pop:[]},
  {title:"El teléfono suena...",sub:'"Solo un minutito de nada" 📱',char:"😐",bg:"#0a4a6a",pop:["1 mensaje nuevo"]},
  {title:"¡CANAL ROJO!",sub:"Aduana rechazó el BL de SH-001 🚨",char:"😰",bg:"#6a1a1a",pop:["URGENTE","Demurrage","BL rechazado"]},
  {title:"¡INVASIÓN TOTAL!",sub:"Don Roberto llama por sexta vez...",char:"😱",bg:"#5a0808",pop:["5 URGENTE ⚠️","ETA cambió","$800 DEM","Rodrigo","D.Roberto"]},
  {title:"Tu familia...",sub:'"¿Vienes a cenar? Llevamos 3h esperando"',char:"🤦",bg:"#4a0808",pop:["Container detenido","ETD +3 días"]},
  {title:'"Vacaciones" terminadas',sub:"3 cafés, 47 mails, 0 descanso real 😮‍💨",char:"☕",bg:"#1a1a2a",pop:[]},
];
const VF_SK=[
  {title:"Vacaciones con Selaski",sub:"El sistema opera solo. Tú descansas 🌴",char:"😌",bg:"#0a3a4a",kpi:[]},
  {title:"Dashboard: Todo verde",sub:"4 embarques en tránsito. Sin incidencias ✅",char:"📊",bg:"#0a4a3a",kpi:["4 embarques ok","ETAs al día"]},
  {title:"Sin incendios",sub:"Selaski coordinó a Marcela, Chen Wei y MSK 🔔",char:"😎",bg:"#0a5a2a",kpi:["Docs completos","0 demurrage"]},
  {title:"La familia feliz",sub:'"¡Papá está de verdad aquí con nosotros!" 🥳',char:"👨‍👩‍👧",bg:"#0a5a3a",kpi:[]},
  {title:"Control total",sub:"Una mirada rápida... todo perfecto ✨",char:"😌",bg:"#0a4a4a",kpi:["Todo en orden","A disfrutar 🏖️"]},
  {title:"Así se opera con Selaski",sub:"Regresa descansado y listo para crecer 🚀",char:"🏆",bg:"#1a3a5a",kpi:[]},
];

// ══ VACATION CINEMATIC ═══════════════════════════════════════════════════════
function VacationCinematic({sk,onDone}){
  const[frame,setFrame]=useState(0);
  const FRAMES=sk?VF_SK:VF_CHAOS; const TOTAL=FRAMES.length;
  useEffect(()=>{
    if(frame>=TOTAL-1){const t=setTimeout(onDone,2500);return()=>clearTimeout(t);}
    const t=setTimeout(()=>setFrame(f=>f+1),2500);return()=>clearTimeout(t);
  },[frame,TOTAL,onDone]);
  const f=FRAMES[frame]; const pct=((frame+1)/TOTAL)*100;
  const animCss=`@keyframes cShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}@keyframes cFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes popIn{from{transform:scale(0.6);opacity:0}to{transform:scale(1);opacity:1}}.cShake{animation:cShake 0.3s infinite}.cFloat{animation:cFloat 2.2s ease-in-out infinite}`;
  return(
    <div style={{position:"fixed",inset:0,zIndex:1000,background:f.bg,transition:"background 0.9s",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:'"Segoe UI",system-ui,sans-serif',color:"white",overflow:"hidden",padding:"20px 16px",boxSizing:"border-box"}}>
      <style>{animCss}</style>
      <div style={{position:"absolute",top:18,fontSize:10,opacity:0.4,letterSpacing:2,textTransform:"uppercase"}}>{sk?"✅ Con Selaski":"⚠️ Modo Caos"}</div>
      <div className={!sk&&frame>=2?"cShake":"cFloat"} style={{fontSize:64,marginBottom:16,filter:(!sk&&frame>=2)?`drop-shadow(0 0 22px ${frame>=3?"#ef4444":"#f59e0b"})`:"none"}}>
        {f.char}
      </div>
      <h2 style={{fontSize:"clamp(16px,4vw,24px)",fontWeight:900,margin:"0 0 8px",textAlign:"center",width:"100%",maxWidth:420,padding:"0 8px",boxSizing:"border-box",wordBreak:"break-word"}}>
        {f.title}
      </h2>
      <p style={{fontSize:12,opacity:0.72,marginBottom:18,textAlign:"center",padding:"0 16px",lineHeight:1.55,maxWidth:420}}>{f.sub}</p>
      {!sk&&f.pop?.length>0&&(
        <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginBottom:14,maxWidth:360,padding:"0 16px"}}>
          {f.pop.map((p,i)=><div key={i} style={{background:"#ef4444",color:"white",padding:"4px 10px",borderRadius:8,fontSize:10,fontWeight:700,boxShadow:"0 0 12px #ef4444aa",animation:`popIn 0.3s ease ${i*0.1}s both`}}>{p}</div>)}
        </div>
      )}
      {sk&&f.kpi?.length>0&&(
        <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginBottom:14}}>
          {f.kpi.map((k,i)=><div key={i} style={{background:SK.teal,color:"white",padding:"4px 12px",borderRadius:8,fontSize:10,fontWeight:700,animation:`popIn 0.3s ease ${i*0.15}s both`}}>{k}</div>)}
        </div>
      )}
      <div style={{width:200,height:4,background:"rgba(255,255,255,0.15)",borderRadius:2,marginBottom:12}}>
        <div style={{width:`${pct}%`,height:"100%",background:sk?SK.teal:"#ef4444",borderRadius:2,transition:"width 2.4s linear"}}/>
      </div>
      <button onClick={onDone} style={{position:"absolute",bottom:16,right:16,padding:"5px 13px",borderRadius:8,border:"1px solid rgba(255,255,255,0.3)",background:"transparent",color:"rgba(255,255,255,0.5)",cursor:"pointer",fontSize:10}}>Saltar →</button>
    </div>
  );
}

// ══ MID FINALE (Day 50) ══════════════════════════════════════════════════════
function MidFinale({sk,score,done,money,onContinue,onEnd}){
  const[c,setC]=useState(0);
  useEffect(()=>{let v=0;const t=setInterval(()=>{v=Math.min(100,v+4);setC(v);if(v>=100)clearInterval(t);},40);return()=>clearInterval(t);},[]);
  return(
    <div style={{position:"fixed",inset:0,zIndex:900,background:sk?`linear-gradient(160deg,${SK.navy},#053a5a)`:`linear-gradient(160deg,${SK.navy},#3a1a0a)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:'"Segoe UI",system-ui,sans-serif',color:"white",padding:"24px 16px",textAlign:"center",boxSizing:"border-box",overflowY:"auto"}}>
      <div style={{fontSize:56}}>{sk?"🏅":"😤"}</div>
      <div style={{width:"100%",maxWidth:520,margin:"0 auto"}}>
        <h1 style={{fontSize:"clamp(18px,4vw,32px)",fontWeight:900,margin:"8px 0 4px",color:sk?SK.tealL:SK.orange,lineHeight:1.2,wordBreak:"break-word",padding:"0 8px"}}>
          {sk?"¡Primera temporada completada!":"¡Sobreviviste el primer semestre!"}
        </h1>
        <p style={{fontSize:12,opacity:0.6,marginBottom:20}}>{sk?"Operación coordinada — ¿Seguimos?":"A punta de Excel y café — ¿Continúas?"}</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,width:"100%",marginBottom:20}}>
          {[{e:"⭐",v:score.toLocaleString(),l:"puntos"},{e:"✅",v:done,l:"completados"},{e:"💰",v:`$${money.toLocaleString()}`,l:"USD"}].map((s,i)=>{
            const show=c>=(i+1)*25;
            return(<div key={i} style={{background:"rgba(255,255,255,0.08)",borderRadius:12,padding:"12px 8px",opacity:show?1:0,transition:`opacity 0.5s ease ${i*0.1}s`}}>
              <div style={{fontSize:22}}>{s.e}</div>
              <div style={{fontSize:16,fontWeight:900,color:sk?SK.tealL:SK.orange}}>{s.v}</div>
              <div style={{fontSize:8,opacity:0.5}}>{s.l}</div>
            </div>);
          })}
        </div>
        <div style={{background:`${sk?SK.teal:"#ef4444"}15`,border:`1px solid ${sk?SK.teal:"#ef4444"}40`,borderRadius:12,padding:"12px 16px",fontSize:11,lineHeight:1.65,marginBottom:20,textAlign:"left"}}>
          {sk?"🚀 New Game+: más embarques, más velocidad, nuevos stakeholders. ¿Eres capaz de llegar al día 100?"
             :"💀 New Game+: el caos se intensifica. Más containers, más incendios, más Don Robertos. Buena suerte."}
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
          <button onClick={onEnd} style={{padding:"10px 20px",borderRadius:10,border:"2px solid rgba(255,255,255,0.25)",background:"transparent",color:"white",cursor:"pointer",fontSize:12,fontWeight:600,minWidth:120}}>Terminar aquí</button>
          <button onClick={onContinue} style={{padding:"11px 20px",borderRadius:10,border:"none",background:`linear-gradient(90deg,${SK.blue},${SK.mid})`,color:"white",cursor:"pointer",fontSize:12,fontWeight:800,minWidth:180}}>
            🚀 Continuar — New Game+ (Día 51→100)
          </button>
        </div>
      </div>
    </div>
  );
}

// ══ EPIC FINALE (Day 100) ════════════════════════════════════════════════════
function EpicFinale({sk,score,money,done,onRestart,onMenu}){
  const[c,setC]=useState(0);
  useEffect(()=>{let v=0;const t=setInterval(()=>{v=Math.min(100,v+2.5);setC(v);if(v>=100)clearInterval(t);},40);return()=>clearInterval(t);},[]);
  // ROI calculation: represents operational savings vs chaos baseline
  const roi = sk ? Math.round(((done * 45 + score / 80) / 100) + 180) : null;
  const stats=sk?[
    {e:"📦",l:"Embarques completados",v:done},
    {e:"💰",l:"USD generados",v:`$${money.toLocaleString()}`},
    {e:"⭐",l:"Puntuación épica",v:score.toLocaleString()},
    {e:"🌿",l:"Días de vacaciones reales",v:14},
    {e:"📈",l:"Crecimiento operacional",v:"+340%"},
    {e:"🏆",l:"Clasificación",v:"Clase Mundial"},
  ]:[
    {e:"☕",l:"Cafés consumidos",v:Math.floor(done*14+580)},
    {e:"📧",l:"Mails enviados",v:(Math.floor(done*52+1800)).toLocaleString()},
    {e:"🔥",l:"Incendios apagados",v:Math.floor(done*6+88)},
    {e:"⏰",l:"Horas buscando docs en Excel",v:Math.floor(done*11+210)},
    {e:"😤",l:"Llamadas de Don Roberto",v:Math.floor(done*20+140)},
    {e:"📦",l:"Containers retrasados",v:Math.floor(done*3+22)},
  ];
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",fontFamily:'"Segoe UI",system-ui,sans-serif',background:sk?`linear-gradient(160deg,${SK.navy},#042a4a,${SK.navy})`:`linear-gradient(160deg,#120505,${SK.navy})`,color:"white",padding:"32px 16px 24px",textAlign:"center",overflowY:"auto",boxSizing:"border-box"}}>
      <div style={{fontSize:sk?72:56}}>{sk?"🏆":"💀"}</div>
      <div style={{width:"100%",maxWidth:520,margin:"0 auto"}}>
        <h1 style={{fontSize:"clamp(18px,4vw,34px)",fontWeight:900,margin:"8px 0 4px",color:sk?SK.tealL:SK.orange,letterSpacing:"-0.5px",lineHeight:1.2,wordBreak:"break-word",padding:"0 8px"}}>
          {sk?"¡Operación de clase mundial!":"100 días. Sobreviviste. Apenas."}
          {sk?<span style={{display:"block",fontSize:"clamp(14px,3vw,22px)",marginTop:4}}>🌍</span>:<span style={{display:"block",fontSize:"clamp(14px,3vw,22px)",marginTop:4}}>😮‍💨</span>}
        </h1>
        <p style={{fontSize:12,opacity:0.55,marginBottom:18,padding:"0 8px",lineHeight:1.6}}>{sk?"Construiste una torre de control logística. Selaski hizo posible lo imposible.":"A punta de héroes, Excel y cafeína. La operación funcionó. ¿Pero a qué costo?"}</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,width:"100%",marginBottom:sk?12:18}}>
          {stats.map((s,i)=>{const show=c>=(i+1)*14;return(
            <div key={i} style={{background:"rgba(255,255,255,0.07)",borderRadius:12,padding:"12px 10px",border:"1px solid rgba(255,255,255,0.09)",opacity:show?1:0,transform:show?"translateY(0)":"translateY(12px)",transition:`all 0.5s ease ${i*0.08}s`}}>
              <div style={{fontSize:24,marginBottom:4}}>{s.e}</div>
              <div style={{fontSize:17,fontWeight:900,color:sk?SK.tealL:SK.orange}}>{s.v}</div>
              <div style={{fontSize:8,opacity:0.52}}>{s.l}</div>
            </div>);
          })}
        </div>
        {sk&&roi&&(
          <div style={{background:`linear-gradient(135deg,rgba(243,153,93,0.15),rgba(30,158,166,0.15))`,border:`1px solid ${SK.orange}60`,borderRadius:14,padding:"14px 16px",marginBottom:14,opacity:c>=95?1:0,transform:c>=95?"translateY(0)":"translateY(10px)",transition:"all 0.6s ease 0.8s"}}>
            <div style={{fontSize:11,color:SK.orange,fontWeight:700,marginBottom:6,letterSpacing:1}}>📊 ROI OPERACIONAL CON SELASKI</div>
            <div style={{fontSize:38,fontWeight:900,color:SK.orange,lineHeight:1}}>{roi}%</div>
            <div style={{fontSize:9,opacity:0.65,marginTop:6,lineHeight:1.5}}>
              Ahorro operativo · Reducción de errores · Reducción de latencias · Optimización de gobernanza
            </div>
          </div>
        )}
        <div style={{background:`${sk?SK.teal:"#ef4444"}18`,border:`1px solid ${sk?SK.teal:"#ef4444"}50`,borderRadius:12,padding:"12px 16px",fontSize:11,lineHeight:1.7,marginBottom:12,textAlign:"left"}}>
          {sk
            ?"Visibilidad total, cero demurrage, stakeholders sincronizados. Esto es exactamente lo que Selaski hace por tu empresa, todos los días del año."
            :"Terminaste agotado, apagando incendios, sin escalar estratégicamente. Con Selaski transformas tu operación en un sistema gobernable, trazable y escalable."}
        </div>
        {sk&&<div style={{fontSize:9,opacity:0.3,marginBottom:8}}>🔓 Endless Mode desbloqueado</div>}
        <div style={{fontSize:12,opacity:0.45,marginBottom:14}}>Puntuación: <span style={{color:SK.orange,fontWeight:800,fontSize:16}}>{score.toLocaleString()}</span> pts</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center",marginBottom:12}}>
          <button onClick={onMenu} style={{padding:"11px 22px",borderRadius:10,border:"2px solid rgba(255,255,255,0.25)",background:"transparent",color:"white",cursor:"pointer",fontSize:12,fontWeight:600,minWidth:100}}>← Menú</button>
          <button onClick={onRestart} style={{padding:"11px 22px",borderRadius:10,border:"none",background:`linear-gradient(90deg,${SK.blue},${SK.mid})`,color:"white",cursor:"pointer",fontSize:12,fontWeight:700,minWidth:140}}>{sk?"🔄 New Game+":"🔄 Intentar con Selaski"}</button>
        </div>
        {sk&&<div style={{fontSize:9,opacity:0.2}}>selaski.com — Transforma tu cadena de suministro</div>}
      </div>
    </div>
  );
}

// ══ MUTE BUTTON ══════════════════════════════════════════════════════════════
function MuteBtn({muted,onToggle,dark=true}){
  const[hov,setHov]=useState(false);
  return(
    <button onClick={onToggle} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      title={muted?"Activar música":"Silenciar música"}
      style={{width:32,height:32,borderRadius:8,border:`1px solid ${dark?"rgba(255,255,255,0.2)":"rgba(31,51,94,0.2)"}`,background:hov?(dark?"rgba(255,255,255,0.15)":"rgba(31,51,94,0.1)"):"transparent",color:dark?"rgba(255,255,255,0.8)":SK.navy,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s",flexShrink:0,transform:hov?"scale(1.1)":"scale(1)"}}>
      {muted?"🔇":"🔊"}
    </button>
  );
}


// ══ MAIN GAME ════════════════════════════════════════════════════════════════
export default function FreightFury(){
  // ── Screens & Modes ─────────────────────────────────────────────────────
  const[screen,setScreen]=useState("menu");
  const[sk,setSk]=useState(false);
  const[ngPlus,setNgPlus]=useState(false);
  const[transit,setTransit]=useState(false);

  // ── Core stats ──────────────────────────────────────────────────────────
  const[day,setDay]=useState(1);
  const[score,setScore]=useState(0);
  const[money,setMoney]=useState(50000);
  const[stress,setStress]=useState(25);
  const[chaos,setChaos]=useState(60);
  const[done,setDone]=useState(0);

  // ── Game entities ────────────────────────────────────────────────────────
  const[ships,setShips]=useState([]);
  const[docs,setDocs]=useState([]);
  const[msgs,setMsgs]=useState([]);
  const[notifs,setNotifs]=useState([]);

  // ── Drag & Drop ──────────────────────────────────────────────────────────
  const[dragId,setDragId]=useState(null);
  const[dragOverSlot,setDragOverSlot]=useState(null);
  const[shakeSlot,setShakeSlot]=useState(null);

  // ── Power-ups ────────────────────────────────────────────────────────────
  const[alertTick,setAlertTick]=useState(0);
  const[waSel,setWaSel]=useState(null);
  const[waMsg,setWaMsg]=useState(null);
  // Tracking Automático power-up
  const[trackingActive,setTrackingActive]=useState(false);
  const[trackingTicks,setTrackingTicks]=useState(0);

  // ── Cinematics ───────────────────────────────────────────────────────────
  const[showVacation,setShowVacation]=useState(false);
  const[vacShown,setVacShown]=useState(false);
  const[showMidFinale,setShowMidFinale]=useState(false);
  const[midShown,setMidShown]=useState(false);
  const[showEpicFinale,setShowEpicFinale]=useState(false);

  // ── Music (FIX: singleton ref + immediate ref update to prevent stale closure) ──
  const[muted,setMuted]=useState(()=>{try{return localStorage.getItem('ff_muted')==='true';}catch{return false;}});
  const audioRef=useRef(null);
  const mRef=useRef(muted);        // always current, updated immediately
  const fadeRef=useRef(null);       // fade interval ref to prevent leaks
  const currentTypeRef=useRef(null); // track what's playing

  useEffect(()=>{mRef.current=muted;},[muted]);

  // Stop music cleanly, cancel any fade in progress
  const stopMusic=useCallback(()=>{
    if(fadeRef.current){clearInterval(fadeRef.current);fadeRef.current=null;}
    if(audioRef.current){
      try{audioRef.current.pause();audioRef.current.src="";}catch(e){}
      audioRef.current=null;
    }
    currentTypeRef.current=null;
  },[]);

  // Play music — force=true bypasses muted check (used by toggleMute after updating mRef)
  const playMusic=useCallback((type,force=false)=>{
    if(!force && mRef.current)return;
    // Already playing the right track — do nothing
    if(currentTypeRef.current===type && audioRef.current && !audioRef.current.paused)return;
    stopMusic();
    try{
      const src=type==='selaski'?MUSIC_SELASKI:MUSIC_CHAOS;
      const a=new Audio(src);
      a.loop=true; a.volume=0;
      audioRef.current=a;
      currentTypeRef.current=type;
      const p=a.play();
      if(p&&typeof p.catch==='function')p.catch(()=>{});
      let vol=0;
      fadeRef.current=setInterval(()=>{
        if(!audioRef.current){clearInterval(fadeRef.current);fadeRef.current=null;return;}
        vol=Math.min(0.52,vol+0.04);
        try{audioRef.current.volume=vol;}catch(e){}
        if(vol>=0.52){clearInterval(fadeRef.current);fadeRef.current=null;}
      },80);
    }catch(e){currentTypeRef.current=null;}
  },[stopMusic]);

  // FIX: Update mRef IMMEDIATELY before calling play/stop, so playMusic doesn't see stale muted=true
  const toggleMute=useCallback(()=>{
    const next=!mRef.current;
    mRef.current=next;            // update ref NOW before any async
    setMuted(next);
    try{localStorage.setItem('ff_muted',String(next));}catch{}
    if(next){
      stopMusic();
    }else{
      playMusic(skRef.current?'selaski':'chaos',true); // force=true since mRef already updated
    }
  },[stopMusic,playMusic]);

  const trackingRef=useRef(false);
  useEffect(()=>{trackingRef.current=trackingActive;},[trackingActive]);

  // ── Refs ─────────────────────────────────────────────────────────────────
  const skRef=useRef(sk),alertR=useRef(alertTick),shipsR=useRef(ships),neededR=useRef(new Set()),pausedR=useRef(false),ngRef=useRef(ngPlus);
  useEffect(()=>{skRef.current=sk;},[sk]);
  useEffect(()=>{alertR.current=alertTick;},[alertTick]);
  useEffect(()=>{shipsR.current=ships;},[ships]);
  useEffect(()=>{ngRef.current=ngPlus;},[ngPlus]);
  useEffect(()=>{pausedR.current=showVacation||showMidFinale||showEpicFinale;},[showVacation,showMidFinale,showEpicFinale]);
  useEffect(()=>{
    const s=new Set();
    ships.forEach(sh=>{if(sh.stage==="done")return;STAGE[sh.stage].docs.forEach(d=>{if(!sh.docsOk[d])s.add(d);});});
    neededR.current=s;
  },[ships]);

  // ── Music triggers ────────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen==='game')playMusic(sk?'selaski':'chaos');
    else if(screen==='menu')playMusic('chaos');
    else stopMusic();
  },[screen]); // eslint-disable-line

  useEffect(()=>{
    if(screen!=='game')return;
    playMusic(sk?'selaski':'chaos');
  },[sk]); // eslint-disable-line

  useEffect(()=>{return()=>stopMusic();},[stopMusic]);

  // ── Helpers ───────────────────────────────────────────────────────────────
  const notify=useCallback((text,type="info")=>{
    const id=uid();
    setNotifs(p=>[...p.slice(-4),{id,text,type}]);
    setTimeout(()=>setNotifs(p=>p.filter(n=>n.id!==id)),3500);
  },[]);

  const makeShip=useCallback((id)=>{
    const[country,flag]=ORIGINS[Math.floor(Math.random()*ORIGINS.length)];
    return{id:`SH-${String(id).padStart(3,"0")}`,country,flag,
      product:PRODS[Math.floor(Math.random()*PRODS.length)],
      incoterm:INCOS[Math.floor(Math.random()*INCOS.length)],
      carrier:CARRS[Math.floor(Math.random()*CARRS.length)],
      stage:"origin",sd:0,docsOk:{booking:false,invoice:false,bl:false,packing:false,cert:false},
      patience:100,value:Math.floor(Math.random()*70000)+15000,dem:false,demD:0,linkActive:false};
  },[]);

  const startGame=useCallback((ng=false)=>{
    _uid=100;setDay(ng?51:1);setScore(sc=>ng?sc:0);setMoney(m=>ng?m:50000);
    setStress(sk?10:30);setChaos(sk?15:65);
    setShips([makeShip(1),makeShip(2),makeShip(3)]);
    setDocs([]);setMsgs([]);setNotifs([]);
    setDragId(null);setDragOverSlot(null);setShakeSlot(null);
    setAlertTick(0);setWaSel(null);setWaMsg(null);
    setTrackingActive(false);setTrackingTicks(0);
    setNgPlus(ng);
    if(!ng){setDone(0);setVacShown(false);setMidShown(false);}
    setShowVacation(false);setShowMidFinale(false);setShowEpicFinale(false);
    setScreen("game");
  },[sk,makeShip]);

  // ── Cinematic triggers ────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game"||pausedR.current)return;
    if(!vacShown&&day>=25){setShowVacation(true);setVacShown(true);}
    if(!midShown&&day>=50&&!ngPlus){setShowMidFinale(true);setMidShown(true);}
    if(ngPlus&&day>=100&&!showEpicFinale){setShowEpicFinale(true);}
  },[day,screen,vacShown,midShown,ngPlus,showEpicFinale]);

  // ── Difficulty params ─────────────────────────────────────────────────────
  const tickSpeed=ngPlus?1700:2500;
  const maxActive=ngPlus?4:3;
  const maxDocs=ngPlus?6:5;
  const demStart=ngPlus?6:8;
  const demCost=ngPlus?(sk?300:650):(sk?150:400);   // Selaski pays less demurrage
  const stressRate=ngPlus?(sk?0.45:3.2):(sk?0.28:2);
  const chaosRate=ngPlus?(sk?-0.25:1.3):(sk?-0.4:0.9);
  const msgCap=ngPlus?(sk?4:8):(sk?3:6);
  // Selaski earns more per shipment (12% vs 8%)
  const completionPct=sk?0.13:0.08;
  const scoreBonus=sk?650:500;

  // ── Main tick ─────────────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game")return;
    const t=setInterval(()=>{
      if(pausedR.current)return;
      const s=skRef.current;
      setDay(d=>d+1);

      // Random Tracking Automático spawn (SK only, ~8% chance per tick if not active)
      if(s&&Math.random()<0.08){
        setTrackingActive(ta=>{
          if(!ta){setTrackingTicks(8);return true;}
          return ta;
        });
      }

      // Doc queue management
      setDocs(prev=>{
        const needed=Array.from(neededR.current);
        let orphanCount=0;
        const purged=prev.filter(d=>{
          const isNeeded=needed.includes(d.key);
          if(!isNeeded){orphanCount++;return orphanCount<=1;}
          return true;
        });
        if(purged.length>=maxDocs||Math.random()>0.6)return purged;
        let k;
        if(needed.length>0){
          const counts={};purged.forEach(d=>{counts[d.key]=(counts[d.key]||0)+1;});
          const eligible=needed.filter(n=>(counts[n]||0)<2);
          k=eligible.length>0?eligible[Math.floor(Math.random()*eligible.length)]:needed[Math.floor(Math.random()*needed.length)];
        }else{
          if(purged.length>=2)return purged;
          k=Object.keys(DOCS)[Math.floor(Math.random()*5)];
        }
        const rot=(Math.random()-0.5)*5;
        return[...purged,{id:uid(),key:k,rot,...DOCS[k]}];
      });

      setShips(prev=>{
        let nd=0;
        const next=prev.map(ship=>{
          if(ship.stage==="done")return ship;
          const info=STAGE[ship.stage];
          const hasAll=info.docs.every(d=>ship.docsOk[d]);
          const sd=ship.sd+1;
          if(hasAll&&sd>=info.days){
            const ns=STAGES[STAGES.indexOf(ship.stage)+1];
            if(ns==="done"){
              nd++;
              const payout=Math.floor(ship.value*completionPct);
              // Tracking multiplier: 1.5x if active
              let finalPayout=payout;
              setTrackingActive(ta=>{if(ta)finalPayout=Math.floor(payout*1.5);return ta;});
              setScore(sc=>sc+Math.floor(ship.value/100)+scoreBonus);
              setMoney(m=>m+finalPayout);
              notify(`🎉 ${ship.id} entregado! +$${finalPayout.toLocaleString()}`,"success");
            }
            return{...ship,stage:ns,sd:0,linkActive:false};
          }
          const hasLink=s&&ship.linkActive;
          let patience=ship.patience;
          if(sd>info.days*1.5)patience=Math.max(0,ship.patience-(hasLink?0:(s?1.5:7)));
          let dem=ship.dem,demD=ship.demD;
          if(ship.stage==="nationalization"&&sd>demStart){dem=true;demD=sd-demStart;setMoney(m=>m-demCost);}
          return{...ship,sd,patience,dem,demD};
        });
        if(nd>0){setDone(d=>d+nd);const ac=next.filter(x=>x.stage!=="done");if(ac.length<maxActive)return[...ac,makeShip(uid())];return next;}
        return next;
      });
      if(s&&alertR.current>0){setChaos(c=>Math.max(0,c-1.5));setAlertTick(a=>a-1);}
      setStress(v=>Math.min(100,v+stressRate));
      setChaos(v=>Math.min(100,Math.max(0,v+chaosRate)));
    },tickSpeed);
    return()=>clearInterval(t);
  },[screen,makeShip,notify,tickSpeed,maxActive,maxDocs,demStart,demCost,stressRate,chaosRate,completionPct,scoreBonus]);

  // Tracking ticks countdown
  useEffect(()=>{
    if(!trackingActive)return;
    const t=setInterval(()=>{
      setTrackingTicks(tt=>{
        if(tt<=1){
          setTrackingActive(false);
          notify("📡 Tracking Automático finalizado","info");
          return 0;
        }
        return tt-1;
      });
    },2500);
    return()=>clearInterval(t);
  },[trackingActive,notify]);

  // ── Msg countdown ────────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game")return;
    const t=setInterval(()=>{
      if(pausedR.current)return;
      setMsgs(prev=>{
        const up=prev.map(m=>({...m,tLeft:Math.max(0,m.tLeft-0.5)}));
        up.filter(m=>m.tLeft===0).forEach(m=>{
          if(m.urg){
            if(m.fx==="patience")setShips(ss=>ss.map(s=>({...s,patience:Math.max(0,s.patience-12)})));
            if(m.fx==="chaos")setChaos(c=>Math.min(100,c+m.val));
            if(m.fx==="money")setMoney(mo=>mo+m.val);
            setStress(v=>Math.min(100,v+8));notify(`⚠️ ${m.name} ignorado`,"error");
          }
        });
        return up.filter(m=>m.tLeft>0);
      });
    },500);
    return()=>clearInterval(t);
  },[screen,notify]);

  // ── Msg spawner ──────────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game")return;
    const t=setInterval(()=>{
      if(pausedR.current)return;
      const s=skRef.current,al=alertR.current,ng=ngRef.current;
      const spawnChance=ng?0.35:0.42;
      if(Math.random()>spawnChance){
        const pool=ng?MSGS_T:MSGS_T.slice(0,12);
        const tmpl=pool[Math.floor(Math.random()*pool.length)];
        const bonus=(s&&al>0)?tmpl.t*1.8:tmpl.t;
        const tMod=ng?tmpl.t*0.8:tmpl.t;
        setMsgs(p=>p.length<msgCap?[...p,{...tmpl,id:uid(),tLeft:s&&al>0?bonus:tMod}]:p);
      }
    },4000);
    return()=>clearInterval(t);
  },[screen,msgCap]);

  // ── Game over ───────────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game"||showVacation||showMidFinale||showEpicFinale)return;
    if(ships.some(s=>s.patience<=0&&s.stage!=="done")||stress>=100||money<-8000)setScreen("gameover");
  },[stress,money,ships,screen,showVacation,showMidFinale,showEpicFinale]);

  // ── Drag & Drop ──────────────────────────────────────────────────────────
  const handleSlotDrop=useCallback((slotKey,shipId)=>{
    if(!dragId)return;
    const dropped=docs.find(d=>d.id===dragId);
    if(!dropped){setDragId(null);return;}
    if(dropped.key!==slotKey){
      notify(`❌ Aquí va ${DOCS[slotKey].name}, no ${dropped.name}`,"error");
      setShakeSlot({shipId,docKey:slotKey});setTimeout(()=>setShakeSlot(null),600);
      return;
    }
    const ship=shipsR.current.find(s=>s.id===shipId);
    if(ship?.docsOk[slotKey]){notify("Ya está completo ✓","warning");setDragId(null);return;}
    setShips(prev=>prev.map(s=>{
      if(s.id!==shipId)return s;
      notify(`✅ ${dropped.name} → ${s.id} (+200pts)`,"success");
      setScore(sc=>sc+200);setChaos(c=>Math.max(0,c-(skRef.current?9:3)));setStress(v=>Math.max(0,v-3));
      return{...s,docsOk:{...s.docsOk,[slotKey]:true}};
    }));
    setDocs(p=>p.filter(d=>d.id!==dragId));setDragId(null);
  },[dragId,docs,notify]);

  // ── Msg respond ───────────────────────────────────────────────────────────
  const respondMsg=useCallback((msg)=>{
    setMsgs(p=>p.filter(m=>m.id!==msg.id));
    if(!msg.urg&&msg.fx==="score"){setScore(s=>s+msg.val);notify(`+${msg.val} pts 🎯`,"success");}
    else{setScore(s=>s+75);notify("✅ Respondido (+75pts)","success");}
    setChaos(c=>Math.max(0,c-3));setStress(v=>Math.max(0,v-4));
  },[notify]);

  // ── Power-up handlers ─────────────────────────────────────────────────────
  const activateLink=useCallback(()=>{
    if(!waSel){notify("Selecciona un embarque","warning");return;}
    if(score<PU.link){notify("⚠️ Puntos insuficientes","error");return;}
    setShips(prev=>prev.map(s=>s.id===waSel?{...s,linkActive:true}:s));
    setScore(sc=>sc-PU.link);notify(`🔗 Link de Acceso activo para ${waSel}`,"success");
  },[waSel,score,notify]);

  const activateAlerta=useCallback(()=>{
    if(score<PU.alerta){notify("⚠️ Puntos insuficientes","error");return;}
    setScore(sc=>sc-PU.alerta);setAlertTick(60);
    setMsgs(prev=>prev.map(m=>({...m,tLeft:m.tLeft*1.8})));
    notify("🔔 Alerta ON — +80% tiempo en mensajes","success");
  },[score,notify]);

  const activateWa=useCallback(()=>{
    if(!waSel){notify("Selecciona un embarque","warning");return;}
    if(score<PU.wa){notify("⚠️ Puntos insuficientes","error");return;}
    const ship=shipsR.current.find(s=>s.id===waSel);if(!ship)return;
    setScore(sc=>sc-PU.wa);
    const info=STAGE[ship.stage];const miss=info.docs.filter(d=>!ship.docsOk[d]);
    setWaMsg(miss.length===0?`✅ ${ship.id}: ${info.label}. Sin pendientes. Paciencia: ${Math.round(ship.patience)}%`:`📋 ${ship.id}: ${info.label}. Faltan: ${miss.map(d=>DOCS[d].name).join(", ")}. Paciencia: ${Math.round(ship.patience)}%`);
    notify("💬 Selaski WhatsApp respondió","success");setTimeout(()=>setWaMsg(null),7000);
  },[waSel,score,notify]);

  const toggleSk=()=>{
    setTransit(true);
    setTimeout(()=>{
      setSk(m=>{const next=!m;setChaos(c=>next?Math.max(0,c-40):Math.min(100,c+28));setStress(v=>next?Math.max(0,v-22):Math.min(100,v+12));notify(next?"🟢 Selaski activado":"🔴 Modo Caos activado",next?"success":"error");return next;});
      setTransit(false);
    },600);
  };

  // ── Go to menu (FIX: also reset overlay flags) ───────────────────────────
  const goMenu=useCallback(()=>{
    stopMusic();
    setShowEpicFinale(false);
    setShowMidFinale(false);
    setShowVacation(false);
    setScreen("menu");
  },[stopMusic]);

  // ── Colors ───────────────────────────────────────────────────────────────
  const chCol=chaos>70?"#ef4444":chaos>40?SK.orange:SK.teal;
  const stCol=stress>70?"#ef4444":stress>40?SK.orange:SK.teal;
  const bg=sk?"#EEF4FF":"#0D1117",card=sk?"#FFFFFF":"#161B22",brd=sk?"#C8D8F4":"#30363D";
  const txt=sk?SK.navy:"#E6EDF3",sub=sk?SK.mid:"#8B949E";
  const active=ships.filter(s=>s.stage!=="done");
  const docNeededBy=k=>active.filter(s=>STAGE[s.stage].docs.includes(k)&&!s.docsOk[k]);

  const css=`
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}
    @keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
    @keyframes waUp{from{opacity:0;transform:translateY(12px)translateX(-50%)}to{opacity:1;transform:translateY(0)translateX(-50%)}}
    @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
    @keyframes logoFloat{0%,100%{transform:translateY(0);filter:drop-shadow(0 0 18px rgba(243,153,93,0.55))}50%{transform:translateY(-5px);filter:drop-shadow(0 0 28px rgba(243,153,93,0.8))}}
    @keyframes trackingPulse{0%,100%{box-shadow:0 0 20px rgba(243,153,93,0.4)}50%{box-shadow:0 0 40px rgba(243,153,93,0.8)}}
    @keyframes goldGlow{0%,100%{opacity:0.15}50%{opacity:0.3}}
    ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.2);border-radius:3px}
    .pulse{animation:pulse 1s infinite}.slidein{animation:slideIn 0.3s ease}.fadein{animation:fadeIn 0.35s ease}
    .waup{animation:waUp 0.4s ease}.shake-it{animation:shake 0.4s ease}
    .logo-float{animation:logoFloat 3s ease-in-out infinite}
    [draggable=true]{cursor:grab}[draggable=true]:active{cursor:grabbing}
    button:active{transform:scale(0.97)}
  `;

  // ── Overlays (FIX: use goMenu which resets flags, preventing stuck screens) ─
  if(showEpicFinale) return <EpicFinale sk={sk} score={score} money={money} done={done} onRestart={()=>startGame(false)} onMenu={goMenu}/>;
  if(showMidFinale) return <MidFinale sk={sk} score={score} done={done} money={money} onContinue={()=>{setShowMidFinale(false);startGame(true);}} onEnd={goMenu}/>;


  // ── MENU ─────────────────────────────────────────────────────────────────
  if(screen==="menu") return(
    <div style={{minHeight:"100vh",fontFamily:'"Segoe UI",system-ui,sans-serif',background:`linear-gradient(160deg,${SK.navy} 0%,#0d2150 55%,${SK.navy} 100%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"white",padding:"24px 16px",textAlign:"center",position:"relative",boxSizing:"border-box",overflowX:"hidden"}}>
      <style>{css}</style>
      <div style={{position:"absolute",top:14,right:14,zIndex:10}}><MuteBtn muted={muted} onToggle={toggleMute}/></div>
      <img src={LOGO_B64} alt="Selaski" className="logo-float" style={{height:48,marginBottom:10,objectFit:"contain",maxWidth:"80vw"}}/>
      {/* FIX: Title no longer uses gradient+transparent (causes overflow). Use solid color instead. */}
      <h1 style={{fontSize:"clamp(28px,6vw,54px)",fontWeight:900,margin:"0 0 6px",letterSpacing:"-1.5px",color:"white",textShadow:`2px 2px 0 ${SK.blue}`,padding:"0 8px",width:"100%",maxWidth:600,lineHeight:1.1,wordBreak:"keep-all"}}>
        FREIGHT <span style={{color:SK.orange}}>FURY</span>
      </h1>
      <p style={{fontSize:12,opacity:0.55,maxWidth:360,lineHeight:1.7,margin:"0 0 20px",padding:"0 8px"}}>El comercio exterior es caos. Gestiona importaciones FCL,<br/>coordina stakeholders y evita el demurrage a toda costa.</p>
      <div style={{background:"rgba(255,255,255,0.05)",borderRadius:16,padding:17,maxWidth:400,width:"100%",marginBottom:18,textAlign:"left",border:"1px solid rgba(255,255,255,0.1)",boxSizing:"border-box"}}>
        <div style={{fontWeight:700,marginBottom:9,fontSize:12,color:SK.tealL}}>🎮 Cómo jugar</div>
        {[["🖱️","Arrastra documentos al slot correcto de cada embarque"],["📱","Responde mensajes urgentes antes de que expiren"],["⚠️","Mantén el estrés bajo y la paciencia del cliente alta"],["🟢","Con Selaski: Link, Alerta y WhatsApp desbloquean poder extra"]].map(([e,t])=>(
          <div key={e} style={{display:"flex",gap:10,marginBottom:6,fontSize:11,opacity:0.82}}><span style={{width:22,flexShrink:0}}>{e}</span><span>{t}</span></div>
        ))}
      </div>
      <div style={{display:"flex",gap:10,marginBottom:18,flexWrap:"wrap",justifyContent:"center"}}>
        {[{l:"🔴 Modo Caos",v:false,c:"#ef4444"},{l:"🟢 Con Selaski",v:true,c:SK.teal}].map(o=>(
          <button key={o.l} onClick={()=>setSk(o.v)} style={{padding:"10px 18px",borderRadius:10,border:`2px solid ${sk===o.v?o.c:"rgba(255,255,255,0.18)"}`,background:sk===o.v?`${o.c}22`:"transparent",color:"white",fontSize:12,fontWeight:700,cursor:"pointer",transition:"all 0.2s"}}>{o.l}</button>
        ))}
      </div>
      <button onClick={()=>startGame(false)} style={{padding:"14px 40px",borderRadius:14,border:"none",background:`linear-gradient(90deg,${SK.blue},${SK.mid})`,color:"white",fontSize:16,fontWeight:800,cursor:"pointer",boxShadow:`0 4px 28px ${SK.blue}88`,transition:"transform 0.15s",maxWidth:"90vw"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>🚀 ¡Iniciar Operaciones!</button>
      <div style={{marginTop:14,fontSize:10,opacity:0.2}}>selaski.com — Plataforma SaaS de Comercio Exterior</div>
    </div>
  );

  // ── GAME OVER ────────────────────────────────────────────────────────────
  if(screen==="gameover"){
    const reason=stress>=100?"💀 El estrés operacional fue fatal":money<-8000?"💸 Quiebra por demurrage acumulado":"😤 Don Roberto canceló todos los contratos";
    return(
      <div style={{minHeight:"100vh",fontFamily:'"Segoe UI",system-ui,sans-serif',background:`linear-gradient(160deg,${SK.navy},#4a0a0a)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"white",padding:"24px 16px",textAlign:"center",position:"relative",boxSizing:"border-box",overflowX:"hidden"}}>
        <style>{css}</style>
        <div style={{position:"absolute",top:14,right:14,zIndex:10}}><MuteBtn muted={muted} onToggle={toggleMute}/></div>
        <div style={{fontSize:72}}>💀</div>
        <h1 style={{fontSize:"clamp(28px,6vw,46px)",fontWeight:900,margin:"8px 0 4px",letterSpacing:"-1.5px"}}>GAME OVER</h1>
        <p style={{opacity:0.6,marginBottom:20,fontSize:12,padding:"0 8px"}}>{reason}</p>
        <div style={{background:"rgba(255,255,255,0.07)",borderRadius:20,padding:"20px 16px",maxWidth:340,width:"100%",marginBottom:14,boxSizing:"border-box"}}>
          <div style={{fontSize:9,opacity:0.5,letterSpacing:2,marginBottom:3}}>PUNTUACIÓN FINAL</div>
          <div style={{fontSize:48,fontWeight:900,color:SK.orange,lineHeight:1}}>{score.toLocaleString()}</div>
          <div style={{display:"flex",gap:16,justifyContent:"center",marginTop:14,flexWrap:"wrap"}}>
            {[{e:"📅",v:`Día ${day}`,l:"alcanzado"},{e:"✅",v:`${done}`,l:"completados"},{e:"💰",v:`$${money.toLocaleString()}`,l:"final",c:money<0?"#fca5a5":"#86efac"}].map(x=>(
              <div key={x.e} style={{textAlign:"center"}}><div style={{fontSize:18}}>{x.e}</div><div style={{fontWeight:700,color:x.c||"white",fontSize:13}}>{x.v}</div><div style={{fontSize:9,opacity:0.5}}>{x.l}</div></div>
            ))}
          </div>
        </div>
        <div style={{background:`${SK.teal}15`,border:`1px solid ${SK.teal}50`,borderRadius:12,padding:"10px 16px",maxWidth:320,fontSize:11,color:SK.tealL,marginBottom:18,lineHeight:1.6}}>💡 Con Selaski: alertas, Link de Acceso y WhatsApp para dominar cada operación.</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
          <button onClick={goMenu} style={{padding:"11px 20px",borderRadius:10,border:"2px solid rgba(255,255,255,0.25)",background:"transparent",color:"white",cursor:"pointer",fontSize:12,fontWeight:600,minWidth:100}}>← Menú</button>
          <button onClick={()=>startGame(false)} style={{padding:"11px 22px",borderRadius:10,border:"none",background:`linear-gradient(90deg,${SK.blue},${SK.mid})`,color:"white",cursor:"pointer",fontSize:12,fontWeight:700,minWidth:120}}>🔄 Reintentar</button>
        </div>
      </div>
    );
  }

  // ── GAME ─────────────────────────────────────────────────────────────────
  return(
    <div style={{height:"100vh",display:"flex",flexDirection:"column",overflow:"hidden",background:bg,fontFamily:'"Segoe UI",system-ui,sans-serif',color:txt,filter:transit?"blur(5px) brightness(0.3)":"none",transition:"filter 0.6s, background 0.8s",position:"relative"}}>
      <style>{css}</style>

      {/* Tracking Automático golden overlay */}
      {trackingActive&&(
        <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:50,background:"linear-gradient(135deg,rgba(243,153,93,0.08),rgba(255,200,50,0.05))",animation:"goldGlow 1.5s ease-in-out infinite"}}>
          <div style={{position:"absolute",top:44,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(90deg,#F3995D,#ffd700)",color:"white",padding:"5px 18px",borderRadius:20,fontSize:11,fontWeight:800,boxShadow:"0 0 20px rgba(243,153,93,0.6)",whiteSpace:"nowrap"}}>
            📡 TRACKING AUTOMÁTICO — x1.5 USD ({trackingTicks} ticks)
          </div>
        </div>
      )}

      {showVacation&&<VacationCinematic sk={sk} onDone={()=>setShowVacation(false)}/>}
      {waMsg&&<div className="waup" style={{position:"fixed",bottom:18,left:"50%",transform:"translateX(-50%)",background:"#25D366",color:"white",borderRadius:14,padding:"10px 18px",fontSize:11,fontWeight:600,zIndex:998,maxWidth:"90vw",boxShadow:"0 8px 24px rgba(37,211,102,0.4)",textAlign:"center",whiteSpace:"nowrap"}}>💬 {waMsg}</div>}

      <div style={{position:"fixed",top:66,right:12,zIndex:999,display:"flex",flexDirection:"column",gap:5,pointerEvents:"none",maxWidth:260}}>
        {notifs.map(n=>(
          <div key={n.id} className="slidein" style={{background:n.type==="success"?"#dcfce7":n.type==="error"?"#fee2e2":n.type==="warning"?"#fef3c7":"#dbeafe",color:n.type==="success"?"#166534":n.type==="error"?"#991b1b":n.type==="warning"?"#92400e":"#1e40af",padding:"7px 13px",borderRadius:8,fontSize:11,fontWeight:700,boxShadow:"0 4px 14px rgba(0,0,0,0.2)"}}>{n.text}</div>
        ))}
      </div>

      {/* HUD */}
      <div style={{background:sk?SK.navy:"#010409",padding:"6px 12px",display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",boxShadow:"0 2px 20px rgba(0,0,0,0.5)",flexShrink:0,zIndex:10,position:"relative",borderBottom:trackingActive?"2px solid #F3995D":"none",transition:"border 0.3s"}}>
        <img src={LOGO_B64} alt="Selaski" style={{height:20,objectFit:"contain",flexShrink:0,filter:sk?"none":"drop-shadow(0 0 2px rgba(255,255,255,0.9))"}}/>
        {[{v:`📅 Día ${day}${ngPlus?" NG+":""}`},{v:`💰 $${money.toLocaleString()}`,c:money<0?"#fca5a5":"#86efac"},{v:`⭐ ${score.toLocaleString()}`,c:SK.orange},{v:`✅ ${done}`,c:SK.tealL}].map(({v,c})=>(
          <div key={v} style={{background:"rgba(255,255,255,0.12)",borderRadius:7,padding:"3px 9px",color:c||"white",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>{v}</div>
        ))}
        {trackingActive&&<div style={{background:"rgba(243,153,93,0.25)",border:"1px solid #F3995D",color:"#F3995D",borderRadius:7,padding:"3px 9px",fontSize:9,fontWeight:800,whiteSpace:"nowrap",animation:"pulse 1s infinite"}}>📡 TRACKING x1.5</div>}
        {ngPlus&&<div style={{background:"#ef444422",border:"1px solid #ef444460",color:"#fca5a5",borderRadius:7,padding:"3px 9px",fontSize:9,fontWeight:800,whiteSpace:"nowrap"}}>⚡ NG+</div>}
        <div style={{display:"flex",gap:7,flex:1,minWidth:120}}>
          {[{l:"CAOS",val:chaos,col:chCol},{l:"ESTRÉS",val:stress,col:stCol}].map(m=>(
            <div key={m.l} style={{flex:1}}>
              <div style={{fontSize:8,color:"rgba(255,255,255,0.5)",marginBottom:2}}>{m.l} {Math.round(m.val)}%</div>
              <div style={{height:5,background:"rgba(255,255,255,0.12)",borderRadius:3,overflow:"hidden"}}><div style={{width:`${m.val}%`,height:"100%",background:m.col,transition:"width 0.5s",borderRadius:3}}/></div>
            </div>
          ))}
        </div>
        <button onClick={toggleSk} style={{padding:"5px 12px",borderRadius:20,border:"none",cursor:"pointer",background:sk?SK.teal:"#ef4444",color:"white",fontSize:10,fontWeight:800,boxShadow:sk?`0 0 12px ${SK.teal}88`:"0 0 12px #ef444488",transition:"all 0.3s",whiteSpace:"nowrap",flexShrink:0}}>{sk?"🟢 SELASKI ON":"🔴 CAOS MODE"}</button>
        <MuteBtn muted={muted} onToggle={toggleMute} dark/>
        <button onClick={goMenu} style={{padding:"4px 9px",borderRadius:7,border:"1px solid rgba(255,255,255,0.2)",background:"transparent",color:"rgba(255,255,255,0.6)",cursor:"pointer",fontSize:10,flexShrink:0}}>✕</button>
      </div>

      {/* MAIN */}
      <div style={{display:"flex",gap:8,padding:8,flex:1,overflow:"hidden",minHeight:0}}>

        {/* LEFT — Doc queue */}
        <div style={{width:148,flexShrink:0,background:card,borderRadius:12,padding:9,border:`1px solid ${brd}`,display:"flex",flexDirection:"column",gap:6,overflowY:"auto",transform:(!sk&&chaos>55)?`rotate(${Math.sin(0.5)*0.3}deg)`:"none",transition:"transform 0.5s, background 0.8s"}}>
          <div style={{fontSize:10,fontWeight:700,color:sub,paddingBottom:5,borderBottom:`1px solid ${brd}`}}>
            📥 COLA DE DOCS
            <div style={{fontSize:8,color:sk?SK.teal:SK.orange,fontWeight:600,marginTop:2}}>{sk?"Arrastra al slot correcto":"Suelta en el embarque"}</div>
          </div>
          {docs.length===0&&<div style={{fontSize:10,opacity:0.28,textAlign:"center",padding:"14px 0"}}>Sin documentos...</div>}
          {docs.map(doc=>{
            const nb=docNeededBy(doc.key);const isNeeded=nb.length>0;const isDrag=dragId===doc.id;
            return(
              <div key={doc.id} className="fadein" style={{position:"relative"}}>
                <div draggable={isNeeded} onDragStart={()=>isNeeded&&setDragId(doc.id)} onDragEnd={()=>{setDragId(null);setDragOverSlot(null);}}
                  style={{padding:"8px 9px",paddingRight:isNeeded?9:24,borderRadius:10,border:`2px solid ${isDrag?doc.col:isNeeded?`${doc.col}65`:`${doc.col}18`}`,background:isDrag?`${doc.col}22`:(sk?doc.bg:"rgba(255,255,255,0.04)"),transform:isDrag?"scale(1.08) rotate(3deg)":(!sk?`rotate(${doc.rot}deg)`:"none"),opacity:isNeeded?1:0.32,transition:"all 0.15s",userSelect:"none",cursor:isNeeded?"grab":"default"}}>
                  <div style={{fontSize:22}}>{doc.e}</div>
                  <div style={{fontSize:9,fontWeight:700,color:sk?doc.col:"rgba(255,255,255,0.78)",marginTop:2}}>{doc.name}</div>
                  {isNeeded&&(<div style={{display:"flex",gap:3,flexWrap:"wrap",marginTop:4}}>{nb.map(s=><span key={s.id} style={{fontSize:8,padding:"1px 4px",borderRadius:3,background:`${STAGE[s.stage].col}28`,color:STAGE[s.stage].col,fontWeight:700}}>{s.id}</span>)}</div>)}
                  {!isNeeded&&<div style={{fontSize:8,color:"#ef4444",opacity:0.65,marginTop:2}}>Sin uso</div>}
                </div>
                {!isNeeded&&(
                  <button onClick={()=>setDocs(p=>p.filter(d=>d.id!==doc.id))} title="Descartar" style={{position:"absolute",top:4,right:4,width:17,height:17,borderRadius:"50%",border:"none",background:"#ef4444",color:"white",fontSize:9,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900}}>×</button>
                )}
              </div>
            );
          })}
        </div>

        {/* CENTER */}
        <div style={{flex:1,display:"flex",flexDirection:"column",gap:8,minWidth:0,overflow:"hidden"}}>
          {sk&&(
            <div style={{background:card,borderRadius:10,padding:"7px 12px",border:`1px solid ${trackingActive?"#F3995D":brd}`,flexShrink:0,display:"flex",gap:7,alignItems:"center",flexWrap:"wrap",transition:"border 0.3s"}}>
              <div style={{fontSize:9,fontWeight:700,color:sub,whiteSpace:"nowrap"}}>⚡ POWER-UPS</div>
              <select value={waSel||""} onChange={e=>setWaSel(e.target.value||null)} style={{padding:"3px 7px",borderRadius:7,border:`1px solid ${brd}`,background:card,color:txt,fontSize:9,cursor:"pointer"}}>
                <option value="">Selecciona embarque</option>
                {active.map(s=><option key={s.id} value={s.id}>{s.id} — {s.product}</option>)}
              </select>
              {[
                {fn:activateLink,icon:"🔗",label:`Link (-${PU.link})`,cost:PU.link,needSel:true,col:SK.teal},
                {fn:activateAlerta,icon:"🔔",label:alertTick>0?`Alerta (${Math.ceil(alertTick/2)}s)`:`Alerta (-${PU.alerta})`,cost:PU.alerta,needSel:false,col:SK.blue},
                {fn:activateWa,icon:"💬",label:`WA (-${PU.wa})`,cost:PU.wa,needSel:true,col:"#25D366"},
              ].map(({fn,icon,label,cost,needSel,col})=>{
                const canUse=score>=cost&&(!needSel||waSel);
                return(<button key={icon} onClick={fn} style={{display:"flex",alignItems:"center",gap:4,padding:"4px 9px",borderRadius:8,border:`1px solid ${col}50`,background:canUse?`${col}12`:"rgba(128,128,128,0.04)",color:canUse?col:sub,cursor:canUse?"pointer":"not-allowed",fontSize:10,fontWeight:700}}>{icon} {label}</button>);
              })}
              {/* Tracking Automático indicator */}
              {trackingActive&&(
                <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:6,padding:"4px 12px",borderRadius:8,background:"linear-gradient(90deg,rgba(243,153,93,0.2),rgba(255,200,50,0.15))",border:"1px solid #F3995D",animation:"trackingPulse 1.5s ease-in-out infinite"}}>
                  <span style={{fontSize:11}}>📡</span>
                  <span style={{fontSize:9,fontWeight:800,color:"#F3995D"}}>TRACKING x1.5 USD</span>
                </div>
              )}
            </div>
          )}

          <div style={{fontSize:10,color:sub,fontWeight:600,flexShrink:0}}>
            🚢 EMBARQUES ACTIVOS &nbsp;
            <span style={{fontSize:9,opacity:0.6}}>← Arrastra un documento al slot que lo necesita</span>
            {ngPlus&&<span style={{marginLeft:8,fontSize:9,color:"#fca5a5",fontWeight:700}}>⚡ New Game+ — Dificultad aumentada</span>}
          </div>

          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignContent:"flex-start",overflowY:"auto",flex:1}}>
            {active.map(s=>{
              const info=STAGE[s.stage];const pct=Math.min(100,(s.sd/info.days)*100);
              const pCol=s.patience>60?SK.teal:s.patience>30?SK.orange:"#ef4444";
              const reqDocs=info.docs;
              const prevOk=Object.entries(s.docsOk).filter(([k,v])=>v&&!reqDocs.includes(k)).map(([k])=>k);
              return(
                <div key={s.id} className="fadein" onClick={()=>sk&&setWaSel(waSel===s.id?null:s.id)} style={{flex:"1 1 230px",maxWidth:310,background:card,borderRadius:14,border:`2px solid ${waSel===s.id?SK.orange:s.patience<30?"#ef4444":brd}`,padding:11,cursor:sk?"pointer":"default",position:"relative",overflow:"hidden",transform:(!sk&&chaos>60)?`rotate(${(s.id.charCodeAt(3)%5-2)*0.16}deg)`:"none",transition:"all 0.2s"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:info.col}}/>
                  {s.linkActive&&<div style={{position:"absolute",top:7,left:9,background:`${SK.teal}20`,color:SK.teal,fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:20,border:`1px solid ${SK.teal}40`}}>🔗 Link</div>}
                  {waSel===s.id&&sk&&!s.linkActive&&<div style={{position:"absolute",top:7,left:9,background:`${SK.orange}20`,color:SK.orange,fontSize:8,padding:"2px 6px",borderRadius:20}}>🎯</div>}
                  {s.dem&&<div className="pulse" style={{position:"absolute",top:7,right:9,background:"#ef4444",color:"white",fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:20}}>💸 DEM {s.demD}d</div>}
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7,paddingTop:(s.linkActive||waSel===s.id)?14:4}}>
                    <div>
                      <div style={{fontWeight:800,fontSize:12}}>{s.id}</div>
                      <div style={{fontSize:9,color:sub}}>{s.flag} {s.country} → CL · {s.incoterm}</div>
                      <div style={{fontSize:9,color:sub}}>{s.product} · {s.carrier}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:20,background:`${info.col}20`,color:info.col}}>{info.icon} {info.label}</div>
                      <div style={{fontSize:10,color:SK.teal,fontWeight:700,marginTop:2}}>${s.value.toLocaleString()}</div>
                    </div>
                  </div>
                  {reqDocs.length>0&&(
                    <div style={{marginBottom:7}}>
                      <div style={{fontSize:8,color:sub,fontWeight:700,marginBottom:4,letterSpacing:0.4,textTransform:"uppercase"}}>📋 Documentos necesarios</div>
                      <div style={{display:"flex",flexDirection:"column",gap:4}}>
                        {reqDocs.map(docKey=>{
                          const doc=DOCS[docKey];const filled=s.docsOk[docKey];
                          const hovering=dragOverSlot?.shipId===s.id&&dragOverSlot?.docKey===docKey;
                          const shaking=shakeSlot?.shipId===s.id&&shakeSlot?.docKey===docKey;
                          const draggedDoc=docs.find(d=>d.id===dragId);
                          const isCorrect=draggedDoc?.key===docKey;
                          const urgent=!filled&&s.patience<50;
                          return(
                            <div key={docKey} className={shaking?"shake-it":""}
                              onDragOver={e=>{e.preventDefault();e.stopPropagation();setDragOverSlot({shipId:s.id,docKey});}}
                              onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget))setDragOverSlot(null);}}
                              onDrop={e=>{e.preventDefault();e.stopPropagation();handleSlotDrop(docKey,s.id);setDragOverSlot(null);}}
                              style={{display:"flex",alignItems:"center",gap:7,padding:"5px 9px",borderRadius:9,border:`2px solid ${filled?`${doc.col}55`:hovering&&isCorrect?SK.teal:hovering&&!isCorrect?"#ef4444":urgent?`${doc.col}75`:`${doc.col}32`}`,background:filled?`${doc.col}10`:hovering&&isCorrect?`${SK.teal}15`:hovering&&!isCorrect?"#ef444412":"transparent",boxShadow:hovering&&isCorrect?`0 0 12px ${SK.teal}50`:hovering&&!isCorrect?"0 0 10px #ef444445":"none",animation:urgent&&!filled?"pulse 1.5s infinite":"none",transition:"all 0.15s"}}>
                              <span style={{fontSize:16}}>{filled?"✅":doc.e}</span>
                              <div style={{flex:1}}>
                                <div style={{fontSize:9,fontWeight:700,color:filled?doc.col:hovering?SK.teal:txt}}>{doc.name}</div>
                                <div style={{fontSize:7,opacity:0.55}}>{filled?"Completado ✓":hovering&&isCorrect?"⬇️ ¡Suelta aquí!":hovering&&!isCorrect?`Necesitas: ${doc.short}`:urgent?"⚠️ Urgente":"Pendiente"}</div>
                              </div>
                              {filled&&<span style={{fontSize:10,color:doc.col,fontWeight:700}}>✓</span>}
                              {!filled&&urgent&&<span className="pulse" style={{fontSize:10,color:"#ef4444",fontWeight:800}}>!</span>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {prevOk.length>0&&(
                    <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:6}}>
                      {prevOk.map(k=><div key={k} style={{fontSize:8,padding:"2px 5px",borderRadius:5,background:`${DOCS[k].col}12`,color:DOCS[k].col}}>{DOCS[k].e} {DOCS[k].short} ✓</div>)}
                    </div>
                  )}
                  <div style={{marginBottom:6}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                      <span style={{fontSize:8,color:sub}}>Progreso etapa</span>
                      <span style={{fontSize:8,color:sub}}>{s.sd}/{info.days}d</span>
                    </div>
                    <div style={{height:4,background:"rgba(128,128,128,0.15)",borderRadius:3,overflow:"hidden"}}>
                      <div style={{width:`${pct}%`,height:"100%",background:info.col,borderRadius:3,transition:"width 0.5s"}}/>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    <span style={{fontSize:8,color:sub,whiteSpace:"nowrap"}}>😤 Cliente</span>
                    <div style={{flex:1,height:4,background:"rgba(128,128,128,0.15)",borderRadius:2,overflow:"hidden"}}>
                      <div style={{width:`${s.patience}%`,height:"100%",background:pCol,borderRadius:2,transition:"width 0.5s"}}/>
                    </div>
                    <span style={{fontSize:8,color:pCol,fontWeight:700}}>{Math.round(s.patience)}%</span>
                  </div>
                  {s.patience<30&&<div className="pulse" style={{marginTop:4,fontSize:9,color:"#ef4444",fontWeight:700,textAlign:"center"}}>⚠️ Cliente a punto de cancelar</div>}
                </div>
              );
            })}
            {active.length===0&&<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",opacity:0.22,fontSize:12}}>Preparando nuevos embarques...</div>}
          </div>
          {done>0&&<div style={{display:"flex",alignItems:"center",gap:7,padding:"5px 12px",background:`${SK.teal}18`,borderRadius:8,border:`1px solid ${SK.teal}40`,fontSize:11,color:SK.teal,fontWeight:600,flexShrink:0}}>🎉 {done} embarque{done!==1?"s":""} completado{done!==1?"s":""}  {"⭐".repeat(Math.min(5,done))}</div>}
        </div>

        {/* RIGHT — Messages */}
        <div style={{width:205,flexShrink:0,background:card,borderRadius:12,padding:9,border:`1px solid ${brd}`,display:"flex",flexDirection:"column",gap:6,overflowY:"auto",transition:"background 0.8s"}}>
          <div style={{fontSize:10,fontWeight:700,color:sub,paddingBottom:5,borderBottom:`1px solid ${brd}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span>📱 MENSAJES</span>
            {!sk&&msgs.length>0&&<span className="pulse" style={{fontSize:9,color:"#ef4444",fontWeight:800}}>{msgs.length} pend.</span>}
            {sk&&alertTick>0&&<span style={{fontSize:8,color:SK.blue,fontWeight:700}}>🔔 {Math.ceil(alertTick/2)}s</span>}
          </div>
          {sk&&(<div style={{padding:"5px 8px",borderRadius:8,background:`${SK.navy}10`,border:`1px solid ${SK.navy}22`,fontSize:8,color:sub,lineHeight:1.65}}>
            <span style={{fontWeight:700,color:SK.mid}}>⚡ PU: </span>🔔 {alertTick>0?`${Math.ceil(alertTick/2)}s`:"—"} · 🔗 {ships.filter(s=>s.linkActive).length} · 💬 arriba
          </div>)}
          {msgs.length===0&&<div style={{fontSize:10,opacity:0.26,textAlign:"center",padding:"12px 0"}}>Sin mensajes...</div>}
          {(sk?[...msgs].sort((a,b)=>b.urg-a.urg):msgs).map(m=>{
            const tPct=(m.tLeft/m.t)*100;const tCol=tPct>60?SK.teal:tPct>30?SK.orange:"#ef4444";
            return(
              <div key={m.id} className="fadein" style={{background:m.urg?(sk?"#fef2f2":"rgba(239,68,68,0.07)"):(sk?"#f0fff8":"rgba(30,158,166,0.07)"),borderRadius:10,padding:"8px 9px",border:`1px solid ${m.urg?"#ef444328":`${SK.teal}28`}`,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",bottom:0,left:0,width:`${tPct}%`,height:2,background:tCol,transition:"width 0.5s"}}/>
                <div style={{display:"flex",gap:5,marginBottom:4,alignItems:"center"}}>
                  <span style={{fontSize:15}}>{m.av}</span>
                  <div style={{flex:1}}><div style={{fontSize:9,fontWeight:700,opacity:0.9}}>{m.name}</div>{m.urg&&<div style={{fontSize:7,color:"#ef4444",fontWeight:800}}>⚠️ URGENTE</div>}</div>
                  <div style={{fontSize:8,color:tCol,fontWeight:700}}>⏱{Math.ceil(m.tLeft)}s</div>
                </div>
                <div style={{fontSize:10,lineHeight:1.45,opacity:0.82,marginBottom:6}}>{m.text}</div>
                <button onClick={()=>respondMsg(m)} style={{width:"100%",padding:"4px",borderRadius:7,border:"none",background:m.urg?"#ef4444":SK.teal,color:"white",cursor:"pointer",fontSize:10,fontWeight:700}}>{m.urg?"⚡ Responder":"✓ OK"}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
