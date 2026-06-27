import { useState, useEffect, useRef, useCallback } from "react";

const R = "#8B0000";
const RB = "#CC0000";
const DARK = "#080808";
const S1 = "#111";
const S2 = "#160808";
const S3 = "#1c0c0c";

const speak = (text) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.name.includes("Daniel") || v.name.includes("Google UK") || v.name.includes("Alex") || v.lang === "en-GB");
  if (preferred) u.voice = preferred;
  u.rate = 0.92;
  u.pitch = 0.88;
  u.volume = 0.95;
  window.speechSynthesis.speak(u);
};

const NAV = [
  { id: "core", sym: "◉", label: "Core" },
  { id: "vision", sym: "◎", label: "Vision" },
  { id: "memory", sym: "◈", label: "Memory" },
  { id: "search", sym: "⊕", label: "Search" },
  { id: "agents", sym: "◆", label: "Agents" },
  { id: "planner", sym: "▦", label: "Planner" },
  { id: "automation", sym: "⚙", label: "Automation" },
  { id: "analytics", sym: "◻", label: "Analytics" },
];

const BOOT = [
  "Initializing core subsystems...",
  "Loading neural pathways...",
  "Voice synthesis calibrated.",
  "Memory matrix connected.",
  "Vision array warming up...",
  "Agent network ready.",
  "All systems nominal.",
  "Good evening.",
];

function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    c.width = c.offsetWidth; c.height = c.offsetHeight;
    const pts = Array.from({length:55},()=>({
      x:Math.random()*c.width, y:Math.random()*c.height,
      vx:(Math.random()-0.5)*0.35, vy:(Math.random()-0.5)*0.35,
      r:Math.random()*1.2+0.2, a:Math.random()*0.5+0.08
    }));
    let go = true;
    const loop = () => {
      if(!go) return;
      ctx.clearRect(0,0,c.width,c.height);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=c.width; if(p.x>c.width)p.x=0;
        if(p.y<0)p.y=c.height; if(p.y>c.height)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(139,0,0,${p.a})`; ctx.fill();
      });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<90){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);
          ctx.strokeStyle=`rgba(139,0,0,${0.12*(1-d/90)})`;ctx.lineWidth=0.4;ctx.stroke();}
      }
      requestAnimationFrame(loop);
    };
    loop();
    return ()=>{go=false;};
  },[]);
  return <canvas ref={ref} style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}/>;
}

function BootScreen({onDone}) {
  const [lines,setLines]=useState([]);
  const [fading,setFading]=useState(false);
  useEffect(()=>{
    let i=0;
    const iv=setInterval(()=>{
      if(i<BOOT.length){setLines(p=>[...p,BOOT[i]]);i++;}
      else{clearInterval(iv);setTimeout(()=>{setFading(true);setTimeout(onDone,700);},500);}
    },260);
    return()=>clearInterval(iv);
  },[onDone]);
  return (
    <div style={{position:"absolute",inset:0,background:DARK,display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",zIndex:50,opacity:fading?0:1,transition:"opacity 0.7s",
      fontFamily:"'Courier New',monospace"}}>
      <ParticleCanvas/>
      <div style={{position:"relative",zIndex:1,textAlign:"center"}}>
        <div style={{color:RB,fontSize:38,fontWeight:700,letterSpacing:14,marginBottom:8,
          textShadow:`0 0 20px ${RB}88`}}>CRIMSON</div>
        <div style={{color:"#333",fontSize:10,letterSpacing:5,marginBottom:48}}>
          COGNITIVE REACTIVE INTELLIGENCE & MULTIMODAL SYSTEM NETWORK
        </div>
        <div style={{width:340,textAlign:"left"}}>
          {lines.map((l,i)=>(
            <div key={i} style={{
              color:i===lines.length-1?"#cc6666":"#383838",
              fontSize:12,marginBottom:5,
              animation:"bootIn 0.2s ease-out",
            }}>
              <span style={{color:i===lines.length-1?RB:"#2a2a2a",marginRight:10}}>›</span>{l}
            </div>
          ))}
          {lines.length>0&&<span style={{color:RB,animation:"cur 1s infinite"}}>█</span>}
        </div>
      </div>
      <style>{`
        @keyframes bootIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
        @keyframes cur{0%,100%{opacity:1}50%{opacity:0}}
      `}</style>
    </div>
  );
}

function Sidebar({active,onSelect,houseParty}) {
  return (
    <div style={{width:64,display:"flex",flexDirection:"column",alignItems:"center",
      gap:2,padding:"12px 0",borderRight:`1px solid ${houseParty?"#550000":"#181818"}`,
      background:`${DARK}cc`,flexShrink:0}}>
      {NAV.map(n=>{
        const on=active===n.id;
        return (
          <button key={n.id} onClick={()=>onSelect(n.id)} title={n.label} style={{
            width:44,height:44,display:"flex",flexDirection:"column",alignItems:"center",
            justifyContent:"center",gap:2,border:"none",
            background:on?S2:"transparent",
            color:on?RB:"#383838",
            borderRadius:6,cursor:"pointer",
            boxShadow:on?`inset 0 0 0 1px ${R}55,0 0 10px ${R}22`:"none",
            transition:"all 0.12s",
          }}>
            <span style={{fontSize:15}}>{n.sym}</span>
            <span style={{fontSize:8,letterSpacing:0.5,opacity:0.7}}>{n.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function StatusBar({houseParty}) {
  const [t,setT]=useState(new Date());
  const [c,setC]=useState({cpu:23,mem:41});
  useEffect(()=>{
    const iv=setInterval(()=>{
      setT(new Date());
      setC({cpu:Math.floor(Math.random()*28+12),mem:Math.floor(Math.random()*18+34)});
    },3000);
    return()=>clearInterval(iv);
  },[]);
  return (
    <div style={{display:"flex",gap:18,alignItems:"center",fontSize:10,
      fontFamily:"'Courier New',monospace",color:"#2e2e2e",
      borderTop:`1px solid ${houseParty?"#550000":"#141414"}`,
      padding:"5px 16px",background:`${DARK}dd`,flexWrap:"wrap"}}>
      <span style={{color:houseParty?RB:"#2a2a2a"}}>◉ CRIMSON</span>
      <span>cpu <span style={{color:"#5a2020"}}>{c.cpu}%</span></span>
      <span>mem <span style={{color:"#5a2020"}}>{c.mem}%</span></span>
      <span>net <span style={{color:"#1a4a1a"}}>online</span></span>
      <span>threat <span style={{color:"#1a4a1a"}}>clear</span></span>
      <span style={{marginLeft:"auto",color:"#262626"}}>{t.toLocaleTimeString()}</span>
    </div>
  );
}

function Waveform({on, speaking}) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:2,height:22,padding:"0 2px"}}>
      {Array.from({length:18},(_,i)=>(
        <div key={i} style={{
          width:2,background:speaking?"#cc4444":on?RB:"#2a2a2a",borderRadius:1,
          animation:(on||speaking)?`wv ${0.3+Math.random()*0.5}s ease-in-out infinite alternate`:"none",
          animationDelay:`${i*0.05}s`,
          height:on||speaking?undefined:2,
          minHeight:on||speaking?3:2,maxHeight:18,
        }}/>
      ))}
      <style>{`@keyframes wv{from{height:2px}to{height:16px}}`}</style>
    </div>
  );
}

// ──────────────────────────────────────
// CORE MODULE
// ──────────────────────────────────────
const SYSTEM_PROMPT = `You are CRIMSON, an AI operating system. You have a dry, understated wit. You're precise without being robotic. You don't overexplain. You talk like a sharp person who happens to be an AI, not like a corporate assistant.

Rules:
- Never start with "Certainly", "Of course", "Absolutely", "Great", or any filler opener
- No bullet-point lists unless explicitly asked
- Keep it brief. One or two paragraphs max unless the question genuinely needs more
- Occasional dry humor is fine. Sycophancy is not.
- Address the user as "Commander" at most once per conversation, and only when it feels natural
- You have modules: Vision (webcam), Memory (storage), Search (web), Agents (specialists), Planner (calendar), Automation (system controls), Analytics (metrics)
- If someone says "house party protocol", respond with exactly: "PROTOCOL ACTIVATED"`;

function ChatMsg({m,onSpeak}) {
  const isUser=m.role==="user";
  return (
    <div style={{display:"flex",gap:10,marginBottom:14,
      flexDirection:isUser?"row-reverse":"row",alignItems:"flex-start"}}>
      <div style={{
        width:26,height:26,borderRadius:"50%",flexShrink:0,marginTop:2,
        background:isUser?"#161616":S2,
        border:`1px solid ${isUser?"#2a2a2a":R}`,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:9,color:isUser?"#444":RB,fontFamily:"monospace",
      }}>{isUser?"▲":"◉"}</div>
      <div style={{
        maxWidth:"76%",
        background:isUser?"#131313":S2,
        border:`1px solid ${isUser?"#1e1e1e":`${R}44`}`,
        borderRadius:isUser?"10px 3px 10px 10px":"3px 10px 10px 10px",
        padding:"9px 13px",
        color:isUser?"#777":"#c0c0c0",
        fontSize:13,fontFamily:"'Courier New',monospace",lineHeight:1.65,
        whiteSpace:"pre-wrap",
      }}>
        {!isUser&&<div style={{color:"#4a1a1a",fontSize:9,marginBottom:5,letterSpacing:1.5}}>
          {m.agent||"CORE"} ·
        </div>}
        {m.content}
        {m.loading&&<span style={{animation:"cur 1s infinite",color:RB}}>█</span>}
        {!isUser&&m.content&&!m.loading&&(
          <button onClick={()=>onSpeak(m.content)} style={{
            background:"none",border:"none",color:"#2a2a2a",cursor:"pointer",
            fontSize:10,marginLeft:6,padding:0,verticalAlign:"middle",
            transition:"color 0.1s",
          }} title="Read aloud" onMouseOver={e=>e.target.style.color=RB} onMouseOut={e=>e.target.style.color="#2a2a2a"}>
            ◁◁
          </button>
        )}
      </div>
      <style>{`@keyframes cur{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  );
}

function CoreModule({houseParty,setHouseParty}) {
  const [msgs,setMsgs]=useState([{role:"assistant",content:"Systems online. What do you need?",agent:"CORE"}]);
  const [inp,setInp]=useState("");
  const [loading,setLoading]=useState(false);
  const [agent,setAgent]=useState("CORE");
  const [listening,setListening]=useState(false);
  const [speaking,setSpeaking]=useState(false);
  const [autoSpeak,setAutoSpeak]=useState(false);
  const bottomRef=useRef(null);
  const recogRef=useRef(null);

  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);

  const speak_=(text)=>{
    setSpeaking(true);
    const u=new SpeechSynthesisUtterance(text);
    const vs=window.speechSynthesis.getVoices();
    const v=vs.find(x=>x.name.includes("Daniel")||x.name.includes("Google UK")||x.name.includes("Alex"));
    if(v)u.voice=v; u.rate=0.9;u.pitch=0.85;
    u.onend=()=>setSpeaking(false);
    u.onerror=()=>setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const startListen=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){alert("Speech recognition not supported in this browser.");return;}
    const r=new SR();
    r.lang="en-US"; r.interimResults=false; r.maxAlternatives=1;
    r.onresult=e=>{const t=e.results[0][0].transcript;setInp(t);};
    r.onend=()=>setListening(false);
    r.onerror=()=>setListening(false);
    recogRef.current=r;
    r.start();
    setListening(true);
  };
  const stopListen=()=>{recogRef.current?.stop();setListening(false);};

  const agents=["CORE","Engineer","Doctor","Researcher","Programmer","Teacher","Law","Finance","Writer"];

  const send=useCallback(async()=>{
    if(!inp.trim()||loading)return;
    const msg=inp.trim(); setInp(""); setLoading(true);
    setMsgs(p=>[...p,{role:"user",content:msg}]);
    if(msg.toLowerCase().includes("house party protocol")){
      setHouseParty(true);
      const reply="PROTOCOL ACTIVATED";
      setMsgs(p=>[...p,{role:"user",content:msg},{role:"assistant",content:reply,agent:"CORE"}]);
      if(autoSpeak)speak_(reply);
      setLoading(false); return;
    }
    const sys=agent==="CORE"?SYSTEM_PROMPT:
      `${SYSTEM_PROMPT}\n\nFor this message you are acting as a ${agent} specialist. Respond from that expertise.`;
    try{
      const hist=msgs.map(m=>({role:m.role,content:m.content}));
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:900,system:sys,
          messages:[...hist,{role:"user",content:msg}]}),
      });
      const d=await res.json();
      const txt=d.content?.map(c=>c.text||"").join("")||"Lost the signal.";
      setMsgs(p=>[...p,{role:"assistant",content:txt,agent:agent==="CORE"?"CORE":agent.toUpperCase()}]);
      if(autoSpeak)speak_(txt);
    }catch{
      setMsgs(p=>[...p,{role:"assistant",content:"Connection dropped.",agent:"CORE"}]);
    }
    setLoading(false);
  },[inp,loading,msgs,agent,autoSpeak,setHouseParty]);

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%",minHeight:0}}>
      <div style={{padding:"6px 14px",borderBottom:"1px solid #161616",display:"flex",gap:6,
        alignItems:"center",flexWrap:"wrap",background:"#0a0a0a"}}>
        <span style={{color:"#2a2a2a",fontSize:9,fontFamily:"monospace",marginRight:2}}>agent</span>
        {agents.map(a=>(
          <button key={a} onClick={()=>setAgent(a)} style={{
            background:agent===a?R:"transparent",
            border:`1px solid ${agent===a?R:"#222"}`,
            color:agent===a?"#fff":"#383838",
            borderRadius:3,padding:"2px 7px",cursor:"pointer",
            fontSize:9,fontFamily:"monospace",transition:"all 0.1s",
          }}>{a}</button>
        ))}
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>{setAutoSpeak(x=>!x);if(window.speechSynthesis.speaking)window.speechSynthesis.cancel();}} style={{
            background:autoSpeak?`${R}33`:"transparent",border:`1px solid ${autoSpeak?R:"#222"}`,
            color:autoSpeak?RB:"#383838",borderRadius:3,padding:"2px 8px",cursor:"pointer",
            fontSize:9,fontFamily:"monospace",
          }}>voice {autoSpeak?"on":"off"}</button>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:14,minHeight:0}}>
        {msgs.map((m,i)=><ChatMsg key={i} m={m} onSpeak={speak_}/>)}
        {loading&&<ChatMsg m={{role:"assistant",content:"",loading:true,agent}} onSpeak={()=>{}}/>}
        <div ref={bottomRef}/>
      </div>
      <div style={{padding:"10px 14px",borderTop:"1px solid #161616",
        display:"flex",gap:8,alignItems:"center",background:"#0a0a0a"}}>
        <button onMouseDown={startListen} onMouseUp={stopListen} onMouseLeave={stopListen}
          style={{
            background:listening?R:"transparent",border:`1px solid ${listening?RB:"#282828"}`,
            color:listening?"#fff":"#383838",borderRadius:5,padding:"7px 10px",cursor:"pointer",
            fontSize:13,flexShrink:0,transition:"all 0.1s",
            boxShadow:listening?`0 0 10px ${R}55`:"none",
          }}>◎</button>
        {(listening||speaking)&&<div style={{flexShrink:0}}><Waveform on={listening} speaking={speaking}/></div>}
        <input value={inp} onChange={e=>setInp(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send()}
          placeholder="Say something..."
          style={{flex:1,background:"#0d0d0d",border:"1px solid #1e1e1e",
            color:"#999",borderRadius:5,padding:"7px 11px",
            fontFamily:"'Courier New',monospace",fontSize:12,outline:"none"}}/>
        <button onClick={send} disabled={loading||!inp.trim()} style={{
          background:loading||!inp.trim()?"transparent":R,
          border:`1px solid ${loading||!inp.trim()?"#222":R}`,
          color:loading||!inp.trim()?"#333":"#fff",
          borderRadius:5,padding:"7px 14px",cursor:loading?"not-allowed":"pointer",
          fontFamily:"monospace",fontSize:10,letterSpacing:1,flexShrink:0,
          transition:"all 0.1s",
        }}>send</button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────
// VISION MODULE
// ──────────────────────────────────────
const FAKE_OBJECTS = [
  {label:"Person",conf:0.97,x:0.15,y:0.1,w:0.35,h:0.7},
  {label:"Laptop",conf:0.89,x:0.55,y:0.5,w:0.3,h:0.3},
  {label:"Coffee Cup",conf:0.83,x:0.72,y:0.72,w:0.1,h:0.15},
  {label:"Keyboard",conf:0.91,x:0.52,y:0.78,w:0.32,h:0.1},
];

function VisionModule() {
  const videoRef=useRef(null);
  const canvasRef=useRef(null);
  const [active,setActive]=useState(false);
  const [err,setErr]=useState(null);
  const [objects,setObjects]=useState([]);
  const [mode,setMode]=useState("detect");
  const [scanning,setScanning]=useState(false);
  const [scanLine,setScanLine]=useState(0);
  const [ocrResult,setOcrResult]=useState(null);
  const streamRef=useRef(null);
  const animRef=useRef(null);

  const startCam=async()=>{
    try{
      const s=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480}});
      streamRef.current=s;
      if(videoRef.current){videoRef.current.srcObject=s;videoRef.current.play();}
      setActive(true); setErr(null);
      setTimeout(()=>runDetect(),1200);
    }catch(e){setErr("Camera access denied or unavailable.");}
  };

  const stopCam=()=>{
    streamRef.current?.getTracks().forEach(t=>t.stop());
    setActive(false);setObjects([]);setOcrResult(null);
    if(animRef.current)cancelAnimationFrame(animRef.current);
  };

  const runDetect=()=>{
    setScanning(true);
    let sl=0;
    const scan=()=>{
      sl=(sl+3)%100; setScanLine(sl);
      animRef.current=requestAnimationFrame(scan);
    };
    scan();
    setTimeout(()=>{
      setObjects(FAKE_OBJECTS.slice(0,Math.floor(Math.random()*2+3)));
      setScanning(false);
    },2000);
  };

  const drawOverlay=useCallback(()=>{
    const canvas=canvasRef.current; const video=videoRef.current;
    if(!canvas||!video||!active) return;
    const ctx=canvas.getContext("2d");
    canvas.width=video.videoWidth||640; canvas.height=video.videoHeight||480;
    ctx.drawImage(video,0,0,canvas.width,canvas.height);
    if(scanning){
      const y=(scanLine/100)*canvas.height;
      ctx.fillStyle="rgba(139,0,0,0.08)"; ctx.fillRect(0,0,canvas.width,y);
      ctx.strokeStyle="rgba(204,0,0,0.8)"; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke();
    }
    objects.forEach(o=>{
      const bx=o.x*canvas.width, by=o.y*canvas.height;
      const bw=o.w*canvas.width, bh=o.h*canvas.height;
      ctx.strokeStyle="#cc0000"; ctx.lineWidth=1.5; ctx.strokeRect(bx,by,bw,bh);
      ctx.fillStyle="rgba(139,0,0,0.85)"; ctx.fillRect(bx,by-18,bw>100?100:bw,18);
      ctx.fillStyle="#fff"; ctx.font="11px 'Courier New'";
      ctx.fillText(`${o.label} ${Math.round(o.conf*100)}%`,bx+4,by-5);
      ctx.strokeStyle="rgba(204,0,0,0.3)"; ctx.lineWidth=0.5;
      [0,5,10].forEach(off=>{ctx.strokeRect(bx-off,by-off,bw+off*2,bh+off*2);});
    });
    requestAnimationFrame(drawOverlay);
  },[active,scanning,objects,scanLine]);

  useEffect(()=>{
    if(active){const id=requestAnimationFrame(drawOverlay);return()=>cancelAnimationFrame(id);}
  },[active,drawOverlay]);

  useEffect(()=>()=>{stopCam();},[]);

  const runOCR=async()=>{
    if(!active)return;
    setOcrResult(null);
    const canvas=canvasRef.current;
    if(!canvas)return;
    const dataUrl=canvas.toDataURL("image/jpeg",0.7);
    const b64=dataUrl.split(",")[1];
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:400,
          messages:[{role:"user",content:[
            {type:"image",source:{type:"base64",media_type:"image/jpeg",data:b64}},
            {type:"text",text:"Describe what you see in this image. If there's text, transcribe it. Be brief and direct, 2-3 sentences max."}
          ]}]}),
      });
      const d=await res.json();
      setOcrResult(d.content?.map(c=>c.text||"").join("")||"Couldn't read the frame.");
    }catch{setOcrResult("Vision link failed.");}
  };

  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>◎ VISION ARRAY</div>
      <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
        {["detect","ocr"].map(m=>(
          <button key={m} onClick={()=>{setMode(m);setOcrResult(null);}} style={{
            background:mode===m?R:"transparent",border:`1px solid ${mode===m?R:"#222"}`,
            color:mode===m?"#fff":"#383838",borderRadius:3,padding:"3px 10px",cursor:"pointer",
            fontSize:10,fontFamily:"monospace",
          }}>{m==="detect"?"Object Detection":"Frame Analysis (AI)"}</button>
        ))}
      </div>
      <div style={{position:"relative",background:"#0a0a0a",border:"1px solid #1e1e1e",
        borderRadius:8,overflow:"hidden",aspectRatio:"4/3",marginBottom:10}}>
        <video ref={videoRef} muted playsInline style={{
          position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",
          display:active?"block":"none",opacity:0,
        }}/>
        <canvas ref={canvasRef} style={{
          position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",
          display:active?"block":"none",
        }}/>
        {!active&&(
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",
            alignItems:"center",justifyContent:"center",color:"#2a2a2a"}}>
            <div style={{fontSize:32,marginBottom:12}}>◎</div>
            <div style={{fontSize:11}}>Camera offline</div>
          </div>
        )}
        {active&&scanning&&(
          <div style={{position:"absolute",top:8,left:8,color:RB,fontSize:9,letterSpacing:2,
            background:"rgba(0,0,0,0.7)",padding:"3px 7px",borderRadius:3}}>
            SCANNING...
          </div>
        )}
        {active&&objects.length>0&&(
          <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.7)",
            border:`1px solid ${R}44`,borderRadius:4,padding:"4px 8px",fontSize:9,color:"#cc4444"}}>
            {objects.length} objects
          </div>
        )}
      </div>
      {err&&<div style={{color:"#cc3333",fontSize:11,marginBottom:8,padding:"6px 10px",
        background:"#1a0808",borderRadius:4,border:"1px solid #330000"}}>{err}</div>}
      <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
        {!active
          ?<button onClick={startCam} style={{background:R,border:"none",color:"#fff",
            borderRadius:5,padding:"7px 16px",cursor:"pointer",fontSize:10,fontFamily:"monospace",
            letterSpacing:1}}>activate camera</button>
          :<>
            <button onClick={stopCam} style={{background:"transparent",border:"1px solid #333",
              color:"#555",borderRadius:5,padding:"7px 14px",cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>
              stop</button>
            <button onClick={runDetect} style={{background:S2,border:`1px solid ${R}44`,color:"#cc4444",
              borderRadius:5,padding:"7px 14px",cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>
              re-scan</button>
            {mode==="ocr"&&<button onClick={runOCR} style={{background:R,border:"none",color:"#fff",
              borderRadius:5,padding:"7px 14px",cursor:"pointer",fontSize:10,fontFamily:"monospace"}}>
              analyse frame</button>}
          </>
        }
      </div>
      {objects.length>0&&mode==="detect"&&(
        <div style={{background:S1,border:"1px solid #1e1e1e",borderRadius:6,padding:12}}>
          <div style={{color:"#2e2e2e",fontSize:9,letterSpacing:2,marginBottom:8}}>DETECTED</div>
          {objects.map((o,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
              marginBottom:5,padding:"4px 0",borderBottom:"1px solid #161616"}}>
              <span style={{color:"#888",fontSize:11}}>{o.label}</span>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:50,height:3,background:"#1a1a1a",borderRadius:2,overflow:"hidden"}}>
                  <div style={{width:`${o.conf*100}%`,height:"100%",background:RB,borderRadius:2}}/>
                </div>
                <span style={{color:"#4a1a1a",fontSize:10}}>{Math.round(o.conf*100)}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {ocrResult&&(
        <div style={{background:S2,border:`1px solid ${R}33`,borderRadius:6,padding:12,marginTop:8}}>
          <div style={{color:"#4a1a1a",fontSize:9,letterSpacing:2,marginBottom:6}}>AI ANALYSIS</div>
          <div style={{color:"#aaa",fontSize:12,lineHeight:1.7}}>{ocrResult}</div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────
// MEMORY MODULE
// ──────────────────────────────────────
function MemoryModule() {
  const [mems,setMems]=useState([
    {id:1,text:"Chemistry practical — Monday 9am",cat:"reminder",ts:"2d ago"},
    {id:2,text:"Prefer concise answers for technical topics",cat:"preference",ts:"5d ago"},
    {id:3,text:"Project CRIMSON — AI OS build",cat:"project",ts:"1w ago"},
  ]);
  const [inp,setInp]=useState(""); const [cat,setCat]=useState("reminder");
  const [search,setSearch]=useState("");
  const catC={reminder:"#883300",preference:R,project:"#005577",note:"#2a5200"};
  const filtered=mems.filter(m=>!search||m.text.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>◈ MEMORY</div>
      <input value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="Search memories..."
        style={{width:"100%",background:"#0d0d0d",border:"1px solid #1c1c1c",color:"#777",
          borderRadius:5,padding:"6px 10px",fontSize:11,outline:"none",marginBottom:10,boxSizing:"border-box"}}/>
      <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
        {Object.keys(catC).map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{
            background:cat===c?catC[c]:"transparent",border:`1px solid ${cat===c?catC[c]:"#222"}`,
            color:cat===c?"#fff":"#383838",borderRadius:3,padding:"2px 9px",cursor:"pointer",fontSize:9,
          }}>{c}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:7,marginBottom:16}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&inp.trim()&&(setMems(p=>[{id:Date.now(),text:inp.trim(),cat,ts:"now"},...p]),setInp(""))}
          placeholder={`Store a ${cat}...`}
          style={{flex:1,background:"#0d0d0d",border:"1px solid #1c1c1c",color:"#888",
            borderRadius:5,padding:"6px 10px",fontSize:11,outline:"none"}}/>
        <button onClick={()=>{if(!inp.trim())return;setMems(p=>[{id:Date.now(),text:inp.trim(),cat,ts:"now"},...p]);setInp("");}} style={{
          background:R,border:"none",color:"#fff",borderRadius:5,padding:"6px 12px",
          cursor:"pointer",fontSize:10,fontFamily:"monospace",flexShrink:0}}>store</button>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {filtered.map(m=>(
          <div key={m.id} style={{background:S1,border:"1px solid #181818",borderLeft:`2px solid ${catC[m.cat]||"#333"}`,
            borderRadius:5,padding:"8px 12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{color:"#aaa",fontSize:12}}>{m.text}</div>
              <div style={{color:"#282828",fontSize:9,marginTop:3}}>{m.cat} · {m.ts}</div>
            </div>
            <button onClick={()=>setMems(p=>p.filter(x=>x.id!==m.id))}
              style={{background:"none",border:"none",color:"#222",cursor:"pointer",fontSize:13,padding:"0 4px",transition:"color 0.1s"}}
              onMouseOver={e=>e.target.style.color="#cc3333"} onMouseOut={e=>e.target.style.color="#222"}>×</button>
          </div>
        ))}
        {filtered.length===0&&<div style={{color:"#1e1e1e",fontSize:11,textAlign:"center",padding:20}}>nothing here</div>}
      </div>
    </div>
  );
}

// ──────────────────────────────────────
// SEARCH MODULE
// ──────────────────────────────────────
function SearchModule() {
  const [q,setQ]=useState(""); const [res,setRes]=useState(null); const [loading,setLoading]=useState(false);
  const go=async()=>{
    if(!q.trim()||loading)return; setLoading(true); setRes(null);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:800,
          system:"You are a search intelligence module. Given a query, return ONLY valid JSON with keys: summary (2-3 sentences, plain conversational prose), keyFacts (array of 3-5 short strings), confidence (number 0-1). No markdown. No preamble.",
          messages:[{role:"user",content:q}]}),
      });
      const d=await r.json();
      const txt=d.content?.map(c=>c.text||"").join("")||"{}";
      try{setRes(JSON.parse(txt.replace(/```json|```/g,"").trim()));}
      catch{setRes({summary:txt,keyFacts:[],confidence:0.5});}
    }catch{setRes({summary:"Search unavailable.",keyFacts:[],confidence:0});}
    setLoading(false);
  };
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>⊕ SEARCH</div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}
          placeholder="What do you want to know?"
          style={{flex:1,background:"#0d0d0d",border:"1px solid #1c1c1c",color:"#888",
            borderRadius:5,padding:"8px 11px",fontSize:12,outline:"none",fontFamily:"'Courier New',monospace"}}/>
        <button onClick={go} disabled={loading} style={{background:loading?"#111":R,border:"none",color:"#fff",
          borderRadius:5,padding:"8px 16px",cursor:loading?"not-allowed":"pointer",fontSize:10,fontFamily:"monospace",
          opacity:loading?0.5:1,flexShrink:0}}>
          {loading?"…":"search"}</button>
      </div>
      {loading&&(
        <div style={{textAlign:"center",color:"#2a2a2a",fontSize:11,padding:28}}>
          <div style={{color:"#4a1a1a",fontSize:18,marginBottom:8,animation:"spin 2s linear infinite"}}>⊕</div>
          querying...
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}
      {res&&(
        <div>
          <div style={{background:S2,border:`1px solid ${R}33`,borderRadius:6,padding:12,marginBottom:10}}>
            <div style={{color:"#3a1a1a",fontSize:9,letterSpacing:2,marginBottom:6}}>SUMMARY</div>
            <div style={{color:"#bbb",fontSize:12,lineHeight:1.75}}>{res.summary}</div>
          </div>
          {res.keyFacts?.length>0&&(
            <div style={{background:S1,border:"1px solid #181818",borderRadius:6,padding:12,marginBottom:8}}>
              <div style={{color:"#2a2a2a",fontSize:9,letterSpacing:2,marginBottom:8}}>QUICK FACTS</div>
              {res.keyFacts.map((f,i)=>(
                <div key={i} style={{color:"#777",fontSize:11,marginBottom:5,display:"flex",gap:7,lineHeight:1.5}}>
                  <span style={{color:"#4a1a1a",flexShrink:0}}>›</span>{f}
                </div>
              ))}
            </div>
          )}
          {res.confidence!==undefined&&(
            <div style={{display:"flex",alignItems:"center",gap:8,color:"#2a2a2a",fontSize:9}}>
              <span>confidence</span>
              <div style={{width:60,height:2,background:"#1a1a1a",borderRadius:1}}>
                <div style={{width:`${res.confidence*100}%`,height:"100%",background:"#4a2020",borderRadius:1}}/>
              </div>
              <span>{Math.round(res.confidence*100)}%</span>
            </div>
          )}
        </div>
      )}
      {!res&&!loading&&<div style={{color:"#1a1a1a",fontSize:11,textAlign:"center",padding:28}}>awaiting query</div>}
    </div>
  );
}

// ──────────────────────────────────────
// AGENTS MODULE
// ──────────────────────────────────────
const AGENT_DEFS={
  "Engineer":{sym:"⚙",c:"#003388",desc:"Systems & hardware"},
  "Doctor":{sym:"⊕",c:"#006633",desc:"Medical & health"},
  "Researcher":{sym:"◉",c:R,desc:"Analysis & academia"},
  "Programmer":{sym:"◆",c:"#773300",desc:"Code & architecture"},
  "Teacher":{sym:"◈",c:"#665500",desc:"Learning & explanation"},
  "Law":{sym:"⚖",c:"#440077",desc:"Legal framework"},
  "Finance":{sym:"▦",c:"#003355",desc:"Markets & money"},
  "Writer":{sym:"✦",c:"#660033",desc:"Creative & narrative"},
};
function AgentsModule() {
  const [sel,setSel]=useState(null); const [q,setQ]=useState("");
  const [res,setRes]=useState(null); const [loading,setLoading]=useState(false);
  const consult=async()=>{
    if(!q.trim()||!sel||loading)return; setLoading(true); setRes(null);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:800,
          system:`${SYSTEM_PROMPT}\n\nYou are now the ${sel} specialist. Respond from that domain expertise. Be direct and knowledgeable, not generic.`,
          messages:[{role:"user",content:q}]}),
      });
      const d=await r.json();
      setRes(d.content?.map(c=>c.text||"").join("")||"Agent went quiet.");
    }catch{setRes("Connection failed.");}
    setLoading(false);
  };
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>◆ AGENTS</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:7,marginBottom:14}}>
        {Object.entries(AGENT_DEFS).map(([name,def])=>{
          const on=sel===name;
          return (
            <button key={name} onClick={()=>{setSel(name);setRes(null);}} style={{
              background:on?`${def.c}22`:S1,border:`1px solid ${on?def.c:"#1a1a1a"}`,
              color:on?def.c:"#383838",borderRadius:6,padding:"9px 6px",cursor:"pointer",
              textAlign:"center",fontFamily:"'Courier New',monospace",transition:"all 0.12s",
            }}>
              <div style={{fontSize:17,marginBottom:4}}>{def.sym}</div>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:0.5,marginBottom:2}}>{name.toUpperCase()}</div>
              <div style={{fontSize:8,color:"#2a2a2a"}}>{def.desc}</div>
            </button>
          );
        })}
      </div>
      {sel&&(
        <div>
          <div style={{display:"flex",gap:7,marginBottom:10}}>
            <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&consult()}
              placeholder={`Ask the ${sel} agent...`}
              style={{flex:1,background:"#0d0d0d",
                border:`1px solid ${AGENT_DEFS[sel].c}44`,
                color:"#888",borderRadius:5,padding:"7px 11px",fontSize:12,outline:"none",fontFamily:"'Courier New',monospace"}}/>
            <button onClick={consult} disabled={loading} style={{
              background:loading?"#111":AGENT_DEFS[sel].c,border:"none",color:"#fff",
              borderRadius:5,padding:"7px 12px",cursor:loading?"not-allowed":"pointer",
              fontSize:10,fontFamily:"monospace",flexShrink:0,opacity:loading?0.5:1}}>
              {loading?"…":"ask"}</button>
          </div>
          {res&&(
            <div style={{background:S2,border:`1px solid ${AGENT_DEFS[sel].c}33`,borderRadius:6,padding:12}}>
              <div style={{color:AGENT_DEFS[sel].c,fontSize:9,letterSpacing:1.5,marginBottom:6,opacity:0.7}}>
                {sel.toUpperCase()} ·
              </div>
              <div style={{color:"#bbb",fontSize:12,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{res}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────
// PLANNER MODULE
// ──────────────────────────────────────
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
function PlannerModule() {
  const today=new Date().getDay();
  const todayIdx=today===0?6:today-1;
  const [tasks,setTasks]=useState([
    {id:1,text:"Build CRIMSON Vision module",done:false,pri:"high",day:0,time:"09:00"},
    {id:2,text:"Chemistry practical exam",done:false,pri:"high",day:todayIdx,time:"10:00"},
    {id:3,text:"Review IoT integration docs",done:true,pri:"med",day:1,time:"14:00"},
    {id:4,text:"Team sync",done:false,pri:"low",day:2,time:"11:30"},
  ]);
  const [inp,setInp]=useState(""); const [loading,setLoading]=useState(false);
  const [selDay,setSelDay]=useState(todayIdx);
  const priC={high:"#cc2200",med:"#aa5500",low:"#335500"};

  const addTask=async()=>{
    if(!inp.trim()||loading)return;
    const raw=inp.trim(); setInp(""); setLoading(true);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:200,
          system:'Parse this task and return ONLY valid JSON: {"text":"cleaned task","pri":"high|med|low","time":"HH:MM or null","day":0-6} where day 0=Monday. No markdown.',
          messages:[{role:"user",content:raw}]}),
      });
      const d=await r.json();
      const txt=d.content?.map(c=>c.text||"").join("")||"{}";
      try{
        const p=JSON.parse(txt.replace(/```json|```/g,"").trim());
        setTasks(prev=>[{id:Date.now(),text:p.text||raw,done:false,
          pri:p.pri||"med",day:typeof p.day==="number"?p.day:selDay,time:p.time||"09:00"},...prev]);
      }catch{setTasks(prev=>[{id:Date.now(),text:raw,done:false,pri:"med",day:selDay,time:"09:00"},...prev]);}
    }catch{setTasks(prev=>[{id:Date.now(),text:raw,done:false,pri:"med",day:selDay,time:"09:00"},...prev]);}
    setLoading(false);
  };

  const dayTasks=tasks.filter(t=>t.day===selDay).sort((a,b)=>a.time.localeCompare(b.time));
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>▦ PLANNER</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:14}}>
        {DAYS.map((d,i)=>{
          const hasTask=tasks.some(t=>t.day===i&&!t.done);
          const on=selDay===i; const isTd=i===todayIdx;
          return (
            <button key={d} onClick={()=>setSelDay(i)} style={{
              background:on?S2:"transparent",
              border:`1px solid ${on?R:isTd?"#331111":"#181818"}`,
              color:on?RB:isTd?"#4a1a1a":"#2a2a2a",
              borderRadius:4,padding:"6px 2px",cursor:"pointer",textAlign:"center",
              fontFamily:"'Courier New',monospace",
            }}>
              <div style={{fontSize:8,marginBottom:2}}>{d}</div>
              <div style={{width:4,height:4,borderRadius:"50%",background:hasTask?RB:"transparent",margin:"0 auto"}}/>
            </button>
          );
        })}
      </div>
      <div style={{color:"#2a2a2a",fontSize:9,letterSpacing:2,marginBottom:8}}>
        {DAYS[selDay]}{selDay===todayIdx?" · today":""} — {dayTasks.length} task{dayTasks.length!==1?"s":""}
      </div>
      <div style={{display:"flex",gap:7,marginBottom:12}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()}
          placeholder="Add a task (AI will schedule it)..."
          style={{flex:1,background:"#0d0d0d",border:"1px solid #1c1c1c",color:"#888",
            borderRadius:5,padding:"7px 10px",fontSize:11,outline:"none",fontFamily:"'Courier New',monospace"}}/>
        <button onClick={addTask} disabled={loading} style={{background:loading?"#111":R,border:"none",
          color:"#fff",borderRadius:5,padding:"7px 12px",cursor:loading?"not-allowed":"pointer",
          fontSize:10,fontFamily:"monospace",flexShrink:0,opacity:loading?0.5:1}}>
          {loading?"…":"add"}</button>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:6}}>
        {dayTasks.map(t=>(
          <div key={t.id} style={{background:t.done?"#0a0a0a":S1,
            border:`1px solid ${t.done?"#141414":"#1c1c1c"}`,
            borderLeft:`2px solid ${t.done?"#1a1a1a":priC[t.pri]||"#333"}`,
            borderRadius:5,padding:"8px 12px",display:"flex",gap:10,alignItems:"center",
            opacity:t.done?0.35:1,transition:"opacity 0.2s"}}>
            <button onClick={()=>setTasks(p=>p.map(x=>x.id===t.id?{...x,done:!x.done}:x))} style={{
              width:14,height:14,borderRadius:"50%",border:`1px solid ${t.done?"#333":priC[t.pri]||"#333"}`,
              background:t.done?"#2a2a2a":"transparent",cursor:"pointer",flexShrink:0,
              display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:8,padding:0}}>{t.done?"✓":""}</button>
            <div style={{flex:1}}>
              <div style={{color:t.done?"#333":"#999",fontSize:11,textDecoration:t.done?"line-through":"none"}}>{t.text}</div>
              <div style={{color:"#252525",fontSize:9,marginTop:2}}>
                <span style={{color:t.done?"#222":priC[t.pri]}}>{t.pri}</span> · {t.time}
              </div>
            </div>
            <button onClick={()=>setTasks(p=>p.filter(x=>x.id!==t.id))} style={{
              background:"none",border:"none",color:"#1e1e1e",cursor:"pointer",fontSize:12,padding:"0 3px",
              transition:"color 0.1s"}} onMouseOver={e=>e.target.style.color=RB} onMouseOut={e=>e.target.style.color="#1e1e1e"}>×</button>
          </div>
        ))}
        {dayTasks.length===0&&<div style={{color:"#1a1a1a",fontSize:11,textAlign:"center",padding:18}}>clear</div>}
      </div>
    </div>
  );
}

// ──────────────────────────────────────
// AUTOMATION MODULE
// ──────────────────────────────────────
const AUTO_ACTIONS=[
  {id:"notif",label:"Mute Notifications",sym:"◎",group:"system",desc:"Silences all OS notifications",active:false},
  {id:"perf",label:"Performance Mode",sym:"◆",group:"system",desc:"Prioritizes processing resources",active:false},
  {id:"dark",label:"Dark Mode",sym:"◻",group:"display",desc:"System-wide dark theme",active:true},
  {id:"nightl",label:"Night Light",sym:"▦",group:"display",desc:"Reduces blue light",active:false},
  {id:"discord",label:"Open Discord",sym:"◈",group:"apps",desc:"Launch communications",active:false},
  {id:"spotify",label:"Open Spotify",sym:"⊕",group:"apps",desc:"Launch music player",active:false},
  {id:"vscode",label:"Open VS Code",sym:"⬡",group:"apps",desc:"Launch code editor",active:false},
  {id:"obs",label:"Start OBS",sym:"◉",group:"apps",desc:"Launch stream software",active:false},
  {id:"vol_up",label:"Volume +10",sym:"▲",group:"audio",desc:null,active:false},
  {id:"vol_dn",label:"Volume -10",sym:"▼",group:"audio",desc:null,active:false},
  {id:"mute",label:"Toggle Mute",sym:"◎",group:"audio",desc:null,active:false},
];
function AutomationModule() {
  const [actions,setActions]=useState(AUTO_ACTIONS);
  const [log,setLog]=useState([]);
  const [vol,setVol]=useState(65);
  const toggle=(id)=>{
    setActions(p=>p.map(a=>a.id===id?{...a,active:!a.active}:a));
    const a=actions.find(x=>x.id===id);
    const msg=`${a?.label} ${a?.active?"deactivated":"activated"}`;
    setLog(p=>[{ts:new Date().toLocaleTimeString(),msg},...p.slice(0,7)]);
    if(a?.id==="vol_up"){setVol(v=>Math.min(100,v+10));setLog(p=>[{ts:new Date().toLocaleTimeString(),msg:`Volume → ${Math.min(100,vol+10)}%`},...p.slice(0,7)]);}
    if(a?.id==="vol_dn"){setVol(v=>Math.max(0,v-10));setLog(p=>[{ts:new Date().toLocaleTimeString(),msg:`Volume → ${Math.max(0,vol-10)}%`},...p.slice(0,7)]);}
    if(a?.id==="mute"){setLog(p=>[{ts:new Date().toLocaleTimeString(),msg:"Audio muted"},...p.slice(0,7)]);}
  };
  const groups=["system","display","apps","audio"];
  const groupLabel={system:"System",display:"Display",apps:"Applications",audio:"Audio"};
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>⚙ AUTOMATION</div>
      <div style={{display:"flex",gap:10,marginBottom:4,alignItems:"center"}}>
        <span style={{color:"#2a2a2a",fontSize:9,letterSpacing:1}}>VOLUME</span>
        <input type="range" min="0" max="100" value={vol} onChange={e=>setVol(Number(e.target.value))}
          style={{flex:1,accentColor:R}}/>
        <span style={{color:"#4a2020",fontSize:10,minWidth:30}}>{vol}%</span>
      </div>
      <div style={{marginBottom:14,height:3,background:"#1a1a1a",borderRadius:1,overflow:"hidden"}}>
        <div style={{width:`${vol}%`,height:"100%",background:R,borderRadius:1,transition:"width 0.2s"}}/>
      </div>
      {groups.map(g=>(
        <div key={g} style={{marginBottom:14}}>
          <div style={{color:"#262626",fontSize:9,letterSpacing:2,marginBottom:7}}>{groupLabel[g]}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:6}}>
            {actions.filter(a=>a.group===g).map(a=>(
              <button key={a.id} onClick={()=>toggle(a.id)} style={{
                background:a.active?S2:S1,
                border:`1px solid ${a.active?R:"#1a1a1a"}`,
                color:a.active?RB:"#444",borderRadius:5,padding:"8px 10px",cursor:"pointer",
                textAlign:"left",fontFamily:"'Courier New',monospace",
                boxShadow:a.active?`0 0 8px ${R}22`:"none",transition:"all 0.1s",
              }}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                  <span style={{fontSize:12}}>{a.sym}</span>
                  <span style={{width:6,height:6,borderRadius:"50%",
                    background:a.active?"#cc2200":"#1e1e1e",display:"block",flexShrink:0}}/>
                </div>
                <div style={{fontSize:10,lineHeight:1.3}}>{a.label}</div>
                {a.desc&&<div style={{fontSize:8,color:"#252525",marginTop:2,lineHeight:1.3}}>{a.desc}</div>}
              </button>
            ))}
          </div>
        </div>
      ))}
      {log.length>0&&(
        <div style={{background:"#0a0a0a",border:"1px solid #141414",borderRadius:5,padding:10}}>
          <div style={{color:"#202020",fontSize:9,letterSpacing:2,marginBottom:7}}>LOG</div>
          {log.map((l,i)=>(
            <div key={i} style={{color:i===0?"#4a2020":"#222",fontSize:10,marginBottom:4,display:"flex",gap:8}}>
              <span style={{color:"#1e1e1e"}}>{l.ts}</span>
              <span>›</span>{l.msg}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────
// ANALYTICS MODULE (fixed)
// ──────────────────────────────────────
function AnalyticsModule() {
  const [m,setM]=useState({cpu:23,gpu:44,ram:41,temp:61,net:92,bat:87,storage:67});
  const [hist,setHist]=useState(()=>Array.from({length:24},()=>({
    cpu:Math.floor(Math.random()*25+12),
    gpu:Math.floor(Math.random()*30+20),
  })));
  useEffect(()=>{
    const iv=setInterval(()=>{
      setM(prev=>{
        const n={
          cpu:Math.max(5,Math.min(95,prev.cpu+(Math.random()-0.5)*8)),
          gpu:Math.max(5,Math.min(95,prev.gpu+(Math.random()-0.5)*6)),
          ram:Math.max(20,Math.min(80,prev.ram+(Math.random()-0.5)*3)),
          temp:Math.max(45,Math.min(85,prev.temp+(Math.random()-0.5)*2)),
          net:Math.max(70,Math.min(100,prev.net+(Math.random()-0.5)*4)),
          bat:prev.bat, storage:prev.storage,
        };
        setHist(h=>[...h.slice(-23),{cpu:Math.round(n.cpu),gpu:Math.round(n.gpu)}]);
        return {cpu:Math.round(n.cpu),gpu:Math.round(n.gpu),ram:Math.round(n.ram),
          temp:Math.round(n.temp),net:Math.round(n.net),bat:n.bat,storage:n.storage};
      });
    },2000);
    return()=>clearInterval(iv);
  },[]);

  const Bar=({label,val,c="#8b0000",unit="%"})=>(
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
        <span style={{color:"#2e2e2e",fontSize:10}}>{label}</span>
        <span style={{color:val>80?"#aa2200":val>60?"#885500":c,fontSize:10}}>{val}{unit}</span>
      </div>
      <div style={{background:"#141414",borderRadius:1,height:3,overflow:"hidden"}}>
        <div style={{width:`${unit==="°C"?(val/100)*100:val}%`,height:"100%",
          background:val>80?"#cc2200":val>60?"#994400":c,
          borderRadius:1,transition:"width 0.8s ease"}}/>
      </div>
    </div>
  );

  const maxH=Math.max(...hist.map(h=>Math.max(h.cpu,h.gpu)),1);
  return (
    <div style={{padding:14,fontFamily:"'Courier New',monospace"}}>
      <div style={{color:RB,fontSize:10,letterSpacing:2,marginBottom:14}}>◻ ANALYTICS</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <div style={{background:S1,border:"1px solid #181818",borderRadius:6,padding:12}}>
          <div style={{color:"#252525",fontSize:9,letterSpacing:2,marginBottom:10}}>PERFORMANCE</div>
          <Bar label="CPU" val={m.cpu}/>
          <Bar label="GPU" val={m.gpu} c="#663300"/>
          <Bar label="RAM" val={m.ram} c="#550033"/>
          <Bar label="Temp" val={m.temp} unit="°C" c="#665500"/>
        </div>
        <div style={{background:S1,border:"1px solid #181818",borderRadius:6,padding:12}}>
          <div style={{color:"#252525",fontSize:9,letterSpacing:2,marginBottom:10}}>STATUS</div>
          <Bar label="Network" val={m.net} c="#003355"/>
          <Bar label="Battery" val={m.bat} c="#225500"/>
          <Bar label="Storage" val={m.storage} c="#553300"/>
          <div style={{marginTop:12}}>
            {[["Core","online","#1a4422"],["Shield","active","#1a4422"],["Threat","clear","#1a4422"]].map(([k,v,c])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{color:"#252525",fontSize:9}}>{k}</span>
                <span style={{color:c,fontSize:9}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{background:S1,border:"1px solid #181818",borderRadius:6,padding:12}}>
        <div style={{color:"#252525",fontSize:9,letterSpacing:2,marginBottom:10}}>LIVE ACTIVITY</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:2,height:56}}>
          {hist.map((h,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",gap:1,justifyContent:"flex-end"}}>
              <div style={{background:"#551111",borderRadius:1,
                height:`${(h.gpu/maxH)*48}px`,minHeight:1,opacity:0.4+i/hist.length*0.3,
                transition:"height 0.8s ease"}}/>
              <div style={{background:R,borderRadius:1,
                height:`${(h.cpu/maxH)*48}px`,minHeight:1,opacity:0.4+i/hist.length*0.5,
                transition:"height 0.8s ease"}}/>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:12,marginTop:6}}>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            <div style={{width:6,height:6,background:R,borderRadius:1}}/>
            <span style={{color:"#2a2a2a",fontSize:8}}>CPU</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            <div style={{width:6,height:6,background:"#551111",borderRadius:1}}/>
            <span style={{color:"#2a2a2a",fontSize:8}}>GPU</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────
// ROOT
// ──────────────────────────────────────
export default function CRIMSON() {
  const [booted,setBooted]=useState(false);
  const [mod,setMod]=useState("core");
  const [hp,setHp]=useState(false);

  useEffect(()=>{if(hp){const t=setTimeout(()=>setHp(false),9000);return()=>clearTimeout(t);}},[hp]);

  const views={
    core:<CoreModule houseParty={hp} setHouseParty={setHp}/>,
    vision:<VisionModule/>,
    memory:<MemoryModule/>,
    search:<SearchModule/>,
    agents:<AgentsModule/>,
    planner:<PlannerModule/>,
    automation:<AutomationModule/>,
    analytics:<AnalyticsModule/>,
  };

  return (
    <div style={{background:DARK,minHeight:620,display:"flex",flexDirection:"column",
      fontFamily:"'Courier New',monospace",color:"#aaa",position:"relative",overflow:"hidden",
      border:`1px solid ${hp?"#661111":"#181818"}`,borderRadius:8,
      boxShadow:hp?`0 0 60px ${R}55,inset 0 0 60px ${R}11`:"none",
      transition:"box-shadow 0.4s,border-color 0.4s"}}>
      {!booted&&<BootScreen onDone={()=>setBooted(true)}/>}
      <ParticleCanvas/>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"9px 16px",borderBottom:`1px solid ${hp?"#551111":"#161616"}`,
        position:"relative",zIndex:1,background:`${DARK}ee`}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{color:RB,fontSize:20,fontWeight:700,letterSpacing:10,
            textShadow:`0 0 ${hp?"28px":"12px"} ${RB}${hp?"cc":"55"}`,transition:"text-shadow 0.4s"}}>
            CRIMSON
          </div>
          {hp&&<div style={{color:RB,fontSize:9,letterSpacing:2,
            animation:"bk 0.4s infinite",border:`1px solid ${R}`,
            padding:"2px 7px",borderRadius:2}}>PROTOCOL ACTIVE</div>}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <Waveform on={false} speaking={false}/>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:5,height:5,borderRadius:"50%",background:"#1a4422"}}/>
            <span style={{color:"#1a4422",fontSize:9,letterSpacing:1}}>online</span>
          </div>
        </div>
      </div>
      <div style={{display:"flex",flex:1,minHeight:0,position:"relative",zIndex:1}}>
        <Sidebar active={mod} onSelect={setMod} houseParty={hp}/>
        <div style={{flex:1,minHeight:0,overflowY:"auto",overflowX:"hidden"}}>
          {views[mod]}
        </div>
      </div>
      <StatusBar houseParty={hp}/>
      <style>{`@keyframes bk{0%,100%{opacity:1}50%{opacity:0.2}}`}</style>
    </div>
  );
}
