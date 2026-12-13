import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Aperture, AudioLines, Captions, Check, ChevronDown, Clapperboard, Download,
  FileText, Film, FolderOpen, LayoutDashboard, Mic, MonitorPlay, Play, Plus,
  Radio, Settings, Sparkles, Square, Upload, Video, Volume2, WandSparkles,
  Webcam, X
} from "lucide-react";
import "./style.css";

const starter = `નમસ્કાર મિત્રો! OfficerLab માં આપનું સ્વાગત છે.
આજે આપણે ભારતીય બંધારણના મૂળભૂત અધિકારો વિશે સમજવાના છીએ.
મૂળભૂત અધિકારો નાગરિકોના સર્વાંગી વિકાસ અને લોકશાહી વ્યવસ્થાનું રક્ષણ કરે છે.
ભારતીય બંધારણના ભાગ 3 માં કલમ 12 થી 35 સુધી મૂળભૂત અધિકારોની જોગવાઈ કરવામાં આવી છે.
ચાલો, હવે દરેક અધિકારને ઉદાહરણ સાથે સમજીએ.`;

const initialScenes = [
  { id: 1, title: "Opening Hook", kind: "Title card", duration: "00:08", text: "ભારતીય બંધારણ\nમૂળભૂત અધિકારો", accent: "gold" },
  { id: 2, title: "Concept Overview", kind: "Explainer", duration: "00:18", text: "Fundamental Rights\nPart III | Articles 12–35", accent: "blue" },
  { id: 3, title: "Key Takeaway", kind: "Highlight", duration: "00:12", text: "નાગરિકોના અધિકારો\nઅને લોકશાહીનું રક્ષણ", accent: "purple" }
];

function App() {
  const [active, setActive] = useState("studio");
  const [project, setProject] = useState("Fundamental Rights | GPSC");
  const [script, setScript] = useState(starter);
  const [scenes, setScenes] = useState(initialScenes);
  const [selected, setSelected] = useState(1);
  const [theme, setTheme] = useState("midnight");
  const [status, setStatus] = useState("Ready to create");
  const [cameraOn, setCameraOn] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioRecording, setAudioRecording] = useState(false);
  const [voiceUrl, setVoiceUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaName, setMediaName] = useState("");
  const [captions, setCaptions] = useState(true);
  const [quality, setQuality] = useState("1080p");
  const [showSettings, setShowSettings] = useState(false);
  const [busy, setBusy] = useState(false);
  const [brand, setBrand] = useState({brandName:"OFFICERLAB",tagline:"THE BUREAUCRAT BLUEPRINT",instructor:"Your Instructor",role:"GPSC • GSSSB Educator",accent:"#d9a84f",intro:true,outro:true,soundLevel:0.58});
  const videoRef = useRef(null);
  const cameraStream = useRef(null);
  const recorder = useRef(null);
  const chunks = useRef([]);
  const audioRecorder = useRef(null);
  const audioChunks = useRef([]);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const fileRef = useRef(null);
  const selectedScene = scenes.find(s => s.id === selected) || scenes[0];
  const wordCount = useMemo(() => script.trim() ? script.trim().split(/\s+/).length : 0, [script]);

  useEffect(() => {
    drawPreview();
    return () => cancelAnimationFrame(animationRef.current);
  }, [selectedScene, theme, mediaUrl, captions, brand]);

  function drawPreview() {
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,startedAt=performance.now();
    const rounded=(x,y,width,height,r)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,width,height,r);else ctx.rect(x,y,width,height);};
    const render=(t)=>{
      const elapsed=((t-startedAt)/1000)%8;
      const grad=ctx.createLinearGradient(0,0,w,h);
      grad.addColorStop(0,theme==="paper"?"#e9e4d8":"#111b32");grad.addColorStop(1,theme==="paper"?"#c9c1b1":"#080b13");
      ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);ctx.fillStyle="rgba(218,170,83,.12)";
      for(let i=0;i<12;i++)ctx.fillRect((i*117+t*.018)%w,0,1,h);
      ctx.fillStyle=brand.accent;rounded(62,58,48,48,13);ctx.fill();
      ctx.fillStyle="#101827";ctx.font="800 20px Arial";ctx.textAlign="center";ctx.fillText("OL",86,88);ctx.textAlign="left";
      ctx.fillStyle=theme==="paper"?"#182238":"#f6f3ec";ctx.font="700 18px Arial";ctx.fillText(brand.brandName||"OFFICERLAB",126,78);
      ctx.fillStyle=theme==="paper"?"#4c5260":"#b5c1d3";ctx.font="11px Arial";ctx.fillText(brand.tagline||"THE BUREAUCRAT BLUEPRINT",126,97);
      const lines=(selectedScene?.text||"Your cinematic scene").split("\n");
      ctx.fillStyle=brand.accent;ctx.fillRect(68,155,6,78);
      ctx.fillStyle=theme==="paper"?"#182238":"#f6f3ec";ctx.font="700 47px Arial";lines.forEach((line,i)=>ctx.fillText(line,94,260+i*62));
      ctx.fillStyle=brand.accent;ctx.fillRect(94,405,92,4);
      ctx.fillStyle=theme==="paper"?"#4c5260":"#aeb8c9";ctx.font="18px Arial";ctx.fillText("Gujarati learning • GPSC / GSSSB",94,450);
      if(brand.intro&&elapsed>=.35&&elapsed<3.55){
        const fade=Math.max(0,Math.min(1,(elapsed-.35)/.35,(3.55-elapsed)/.45));ctx.save();ctx.globalAlpha=fade;
        const x=66,y=530,bw=610,bh=105;
        ctx.fillStyle="rgba(5,12,25,.88)";rounded(x,y,bw,bh,17);ctx.fill();
        ctx.strokeStyle="rgba(255,255,255,.22)";ctx.lineWidth=1;rounded(x,y,bw,bh,17);ctx.stroke();
        ctx.fillStyle=brand.accent;rounded(x,y,7,bh,4);ctx.fill();rounded(x+22,y+23,58,58,15);ctx.fill();
        ctx.fillStyle="#111827";ctx.font="800 22px Arial";ctx.textAlign="center";ctx.fillText("OL",x+51,y+60);ctx.textAlign="left";
        ctx.fillStyle="#fff";ctx.font="700 25px Arial";ctx.fillText(brand.instructor||"Your Instructor",x+98,y+45);
        ctx.fillStyle="#c4cfdf";ctx.font="16px Arial";ctx.fillText(brand.role||"GPSC • GSSSB Educator",x+98,y+73);
        ctx.fillStyle=brand.accent;ctx.font="700 11px Arial";ctx.fillText(brand.brandName||"OFFICERLAB",x+bw-115,y+31);ctx.restore();
      }
      if(captions){ctx.fillStyle="rgba(0,0,0,.58)";rounded(40,h-74,w-80,42,10);ctx.fill();ctx.fillStyle="#fff";ctx.font="18px Arial";ctx.textAlign="center";ctx.fillText(lines[0]||"Narration caption preview",w/2,h-47);ctx.textAlign="left";}
      ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="12px Arial";ctx.fillText("PREVIEW • SAMPLE MOTION GRAPHIC",94,h-22);
      if(brand.outro&&elapsed>=6.25){
        const fade=Math.min(.96,(elapsed-6.25)/.35*.96);ctx.fillStyle="rgba(5,11,23,"+fade+")";ctx.fillRect(0,0,w,h);
        if(elapsed>=6.5){ctx.save();ctx.globalAlpha=Math.min(1,(elapsed-6.5)/.35);
          ctx.fillStyle=brand.accent;rounded(w/2-35,190,70,70,20);ctx.fill();
          ctx.fillStyle="#111827";ctx.font="800 30px Arial";ctx.textAlign="center";ctx.fillText("OL",w/2,235);
          ctx.fillStyle="#fff";ctx.font="800 34px Arial";ctx.fillText(brand.brandName||"OFFICERLAB",w/2,325);
          ctx.fillStyle=brand.accent;ctx.font="600 16px Arial";ctx.fillText(brand.tagline||"THE BUREAUCRAT BLUEPRINT",w/2,359);
          ctx.fillStyle="#d6dfed";ctx.font="20px Arial";ctx.fillText("THANK YOU  •  KEEP LEARNING",w/2,445);
          ctx.fillStyle="#aab8cc";ctx.font="15px Arial";ctx.fillText(brand.instructor||"Your Instructor",w/2,490);
          ctx.textAlign="left";ctx.restore();
        }
      }
      animationRef.current=requestAnimationFrame(render);
    };
    cancelAnimationFrame(animationRef.current);animationRef.current=requestAnimationFrame(render);
  }

  function updateBrand(field,value){setBrand(current=>({...current,[field]:value}));}

  function scheduleBrandSting(ctx,destination,level,startAt){
    const master=ctx.createGain(),vol=Math.max(0,Math.min(1,level))*.72;master.gain.setValueAtTime(vol,startAt);master.connect(destination);
    const notes=[
      {f:261.63,t:.02,d:2.1,g:.045,w:"sine"},{f:329.63,t:.02,d:2.1,g:.035,w:"sine"},{f:392,t:.02,d:2.1,g:.03,w:"sine"},
      {f:523.25,t:.12,d:.42,g:.16,w:"triangle"},{f:659.25,t:.48,d:.42,g:.15,w:"triangle"},{f:783.99,t:.84,d:.55,g:.16,w:"triangle"},
      {f:1046.5,t:1.28,d:.95,g:.13,w:"sine"},{f:1567.98,t:1.48,d:.78,g:.035,w:"sine"}
    ];
    notes.forEach(n=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=n.w;osc.frequency.setValueAtTime(n.f,startAt+n.t);
      gain.gain.setValueAtTime(.0001,startAt+n.t);gain.gain.linearRampToValueAtTime(n.g,startAt+n.t+.035);
      gain.gain.setValueAtTime(n.g,startAt+n.t+Math.max(.05,n.d-.18));gain.gain.exponentialRampToValueAtTime(.0001,startAt+n.t+n.d);
      osc.connect(gain);gain.connect(master);osc.start(startAt+n.t);osc.stop(startAt+n.t+n.d+.03);});
    master.gain.setValueAtTime(vol,startAt+1.65);master.gain.linearRampToValueAtTime(.0001,startAt+2.35);
  }

  async function playBrandSting(){
    try{const AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(!AudioContextClass){setStatus("Audio preview is not supported in this browser");return;}
      const ctx=new AudioContextClass();await ctx.resume();scheduleBrandSting(ctx,ctx.destination,brand.soundLevel,ctx.currentTime+.08);
      setStatus("Playing OfficerLab signature sound");window.setTimeout(()=>ctx.close().catch(()=>{}),3000);
    }catch(e){setStatus("Audio preview failed: "+e.message);}
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      cameraStream.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); }
      setCameraOn(true); setStatus("Camera and microphone connected");
    } catch (e) { setStatus("Camera permission unavailable: " + e.message); }
  }
  function stopCamera() {
    cameraStream.current?.getTracks().forEach(t => t.stop());
    cameraStream.current = null; setCameraOn(false);
    if (videoRef.current) videoRef.current.srcObject = null;
  }
  function startVideoRecording() {
    if (!cameraStream.current) { setStatus("Connect the camera first"); return; }
    try {
      chunks.current = [];
      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? "video/webm;codecs=vp9,opus" : "video/webm";
      const mr = new MediaRecorder(cameraStream.current, { mimeType: mime });
      recorder.current = mr;
      mr.ondataavailable = e => { if (e.data.size) chunks.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunks.current, { type: mime });
        setVideoUrl(URL.createObjectURL(blob)); setStatus("Presenter recording ready");
      };
      mr.start(); setRecording(true); setStatus("Recording presenter footage…");
    } catch(e) { setStatus("Recording failed: " + e.message); }
  }
  function stopVideoRecording() { recorder.current?.stop(); setRecording(false); }
  async function startAudioRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks.current = [];
      const mr = new MediaRecorder(stream); audioRecorder.current = mr;
      mr.ondataavailable = e => { if (e.data.size) audioChunks.current.push(e.data); };
      mr.onstop = () => {
        setVoiceUrl(URL.createObjectURL(new Blob(audioChunks.current, { type: "audio/webm" })));
        stream.getTracks().forEach(t => t.stop()); setStatus("Voice recording ready");
      };
      mr.start(); setAudioRecording(true); setStatus("Recording narration…");
    } catch(e) { setStatus("Microphone permission unavailable: " + e.message); }
  }
  function stopAudioRecording() { audioRecorder.current?.stop(); setAudioRecording(false); }
  function addScene() {
    const id = Math.max(0, ...scenes.map(s => s.id)) + 1;
    const scene = { id, title: `Scene ${id}`, kind: "Explainer", duration: "00:10", text: "નવી દૃશ્ય રચના\nAdd your key message", accent: "blue" };
    setScenes([...scenes, scene]); setSelected(id);
  }
  function updateScene(field, value) {
    setScenes(scenes.map(s => s.id === selected ? { ...s, [field]: value } : s));
  }
  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
  }
  function exportCaptions() {
    const lines = script.split(/[.!?।\n]+/).map(x => x.trim()).filter(Boolean);
    let time = 0;
    const stamp = n => { const ms = Math.floor(n*1000), hh=String(Math.floor(ms/3600000)).padStart(2,"0"), mm=String(Math.floor(ms/60000)%60).padStart(2,"0"), ss=String(Math.floor(ms/1000)%60).padStart(2,"0"), m=String(ms%1000).padStart(3,"0"); return `${hh}:${mm}:${ss},${m}`; };
    const srt = lines.map((line,i) => { const start=time; time += Math.max(3, line.split(/\s+/).length*.42); return `${i+1}\n${stamp(start)} --> ${stamp(time)}\n${line}\n`; }).join("\n");
    downloadBlob(new Blob([srt], {type:"text/plain;charset=utf-8"}), "officerlab-captions.srt");
  }
  async function exportPreview(){
    const canvas=canvasRef.current;if(!canvas.captureStream||!window.MediaRecorder){setStatus("Video export is not supported in this browser");return;}
    setBusy(true);setStatus("Rendering branded preview with signature audio…");
    let audioContext=null,videoStream=null,combinedStream=null;
    try{
      drawPreview();videoStream=canvas.captureStream(30);
      const AudioContextClass=window.AudioContext||window.webkitAudioContext;
      if(AudioContextClass&&(brand.intro||brand.outro)){
        audioContext=new AudioContextClass();await audioContext.resume();const audioDestination=audioContext.createMediaStreamDestination();
        if(brand.intro)scheduleBrandSting(audioContext,audioDestination,brand.soundLevel,audioContext.currentTime+.12);
        if(brand.outro)scheduleBrandSting(audioContext,audioDestination,brand.soundLevel*.72,audioContext.currentTime+5.55);
        combinedStream=new MediaStream([...videoStream.getVideoTracks(),...audioDestination.stream.getAudioTracks()]);
      }else combinedStream=videoStream;
      const mime=MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")?"video/webm;codecs=vp9,opus":"video/webm";
      const mr=new MediaRecorder(combinedStream,{mimeType:mime,videoBitsPerSecond:5000000}),parts=[];
      mr.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
      mr.onstop=()=>{
        downloadBlob(new Blob(parts,{type:mime}),"officerlab-branded-preview.webm");
        videoStream?.getTracks().forEach(track=>track.stop());combinedStream?.getTracks().forEach(track=>track.stop());
        audioContext?.close().catch(()=>{});setBusy(false);setStatus("Branded WebM preview exported with intro/outro sound");
      };
      mr.start();window.setTimeout(()=>{if(mr.state!=="inactive")mr.stop();},8000);
    }catch(e){videoStream?.getTracks().forEach(track=>track.stop());combinedStream?.getTracks().forEach(track=>track.stop());audioContext?.close().catch(()=>{});setBusy(false);setStatus("Export failed: "+e.message);}
  }
  function uploadMedia(e) {
    const f = e.target.files?.[0]; if (!f) return;
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    setMediaUrl(URL.createObjectURL(f)); setMediaName(f.name); setStatus(`Imported ${f.name}`);
  }
  function saveProject() {
    const data = { project, script, scenes, theme, captions, quality, brand, createdAt: new Date().toISOString() };
    downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}), "officerlab-project.json");
    setStatus("Project file saved");
  }

  const nav = [
    ["studio","Studio",LayoutDashboard], ["script","Script & Story",FileText],
    ["voice","Voice Studio",Mic], ["presenter","Presenter",Webcam],
    ["assets","Media Library",FolderOpen], ["export","Export",Film]
  ];

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Aperture size={21}/></div><div><b>OFFICERLAB</b><small>CINEMATIC STUDIO</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="project-pill"><span className="live-dot"/><span>{project}</span><ChevronDown size={14}/></div>
      <nav>{nav.map(([id,label,Icon]) => <button key={id} className={active===id?"nav-item active":"nav-item"} onClick={()=>setActive(id)}><Icon size={17}/>{label}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="status-card"><span className="live-dot"/><div><b>Local studio</b><small>{status}</small></div></div>
        <button className="nav-item" onClick={()=>setShowSettings(true)}><Settings size={17}/>Settings</button>
        <div className="profile"><div className="avatar">OL</div><div><b>OfficerLab Creator</b><small>Education workspace</small></div></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="breadcrumb">Projects <span>/</span> <b>{project}</b></div>
        <div className="top-actions"><span className="autosave"><Check size={14}/> Saved locally</span><button className="btn subtle" onClick={saveProject}><Download size={15}/> Save project</button><button className="btn primary" onClick={()=>setActive("export")}><Film size={15}/> Export video</button></div>
      </header>

      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">CREATIVE WORKSPACE / 01</div><h1>{nav.find(n=>n[0]===active)?.[1] || "Studio"}</h1><p>Build cinematic educational videos in Gujarati and English.</p></div><div className="heading-right"><span className="status-chip"><span className="live-dot"/> {status}</span></div></div>

        {active==="studio" && <>
          <div className="studio-grid">
            <section className="panel preview-panel">
              <div className="panel-head"><div><span className="eyebrow">LIVE CANVAS</span><h3>Scene preview</h3></div><div className="head-actions"><span className="format-tag">16:9 • {quality}</span><button className="icon-btn" title="Upload background" onClick={()=>fileRef.current?.click()}><Upload size={16}/></button></div></div>
              <div className="canvas-wrap"><canvas ref={canvasRef} width="1280" height="720"/><div className="canvas-overlay"><span><Radio size={12}/> PREVIEW</span><span>00:00 / 00:38</span></div></div>
              <div className="transport"><button className="play-btn" onClick={drawPreview}><Play size={16} fill="currentColor"/></button><div className="transport-line"><div/></div><span className="timecode">00:00:00</span><button className="icon-btn" onClick={()=>setCaptions(!captions)}><Captions size={17}/></button></div>
            </section>
            <section className="panel scene-panel">
              <div className="panel-head"><div><span className="eyebrow">SEQUENCE</span><h3>Scenes <span className="count">{scenes.length}</span></h3></div><button className="icon-btn gold" onClick={addScene}><Plus size={17}/></button></div>
              <div className="scene-list">{scenes.map((s,i)=><button key={s.id} className={`scene-row ${selected===s.id?"selected":""}`} onClick={()=>setSelected(s.id)}><span className={`scene-thumb ${s.accent}`}>{String(i+1).padStart(2,"0")}</span><span className="scene-info"><b>{s.title}</b><small>{s.kind}</small></span><span className="scene-time">{s.duration}</span></button>)}</div>
              <button className="add-scene" onClick={addScene}><Plus size={15}/> Add scene</button>
              <div className="scene-editor"><div className="eyebrow">SELECTED SCENE</div><label>Scene title<input value={selectedScene?.title||""} onChange={e=>updateScene("title",e.target.value)}/></label><label>On-screen text<textarea rows="2" value={selectedScene?.text||""} onChange={e=>updateScene("text",e.target.value)}/></label></div>
            </section>
          </div>
          <div className="lower-grid">
            <section className="panel timeline-panel"><div className="panel-head"><div><span className="eyebrow">EDITING</span><h3>Timeline</h3></div><span className="format-tag">00:38 total</span></div><div className="timeline-ruler"><span>00:00</span><span>00:10</span><span>00:20</span><span>00:30</span><span>00:40</span></div><div className="track"><span className="track-label">VIDEO</span><div className="track-items">{scenes.map((s,i)=><div key={s.id} onClick={()=>setSelected(s.id)} className={`clip clip-${i%3}`} style={{width:`${Math.max(14,100/scenes.length)}%`}}>{s.title}</div>)}</div></div><div className="track"><span className="track-label">VOICE</span><div className="audio-clip">{voiceUrl?<><AudioLines size={15}/> Recorded narration</>:<><AudioLines size={15}/> Add narration in Voice Studio</>}</div></div><div className="track"><span className="track-label">CAPTIONS</span><div className="caption-clip">Gujarati / English subtitles</div></div></section>
            <section className="panel quick-panel"><div className="panel-head"><div><span className="eyebrow">QUICK ACTIONS</span><h3>Production tools</h3></div><Sparkles size={18} className="gold-text"/></div><button className="action-row" onClick={()=>setActive("script")}><FileText/><span><b>Write your script</b><small>Prepare narration and scene beats</small></span><ChevronDown size={15}/></button><button className="action-row" onClick={()=>setActive("voice")}><Mic/><span><b>Record voiceover</b><small>Capture clean narration</small></span><ChevronDown size={15}/></button><button className="action-row" onClick={()=>setActive("presenter")}><Webcam/><span><b>Record presenter</b><small>Camera and microphone capture</small></span><ChevronDown size={15}/></button></section>
           </div>
           <section className="panel pad-panel brand-kit">
             <div className="panel-head"><div><span className="eyebrow">OFFICERLAB BRAND KIT</span><h3>Instructor identity & signature sound</h3></div><span className="format-tag">NAVY • GOLD</span></div>
             <div className="brand-kit-grid">
               <div className="brand-kit-fields">
                 <label className="field-label">Instructor name<input value={brand.instructor} onChange={e=>updateBrand("instructor",e.target.value)} placeholder="Your instructor name"/></label>
                 <label className="field-label">Instructor designation<input value={brand.role} onChange={e=>updateBrand("role",e.target.value)} placeholder="GPSC • GSSSB Educator"/></label>
                 <label className="field-label">Brand name<input value={brand.brandName} onChange={e=>updateBrand("brandName",e.target.value)} placeholder="OFFICERLAB"/></label>
                 <label className="field-label">Brand tagline<input value={brand.tagline} onChange={e=>updateBrand("tagline",e.target.value)} placeholder="THE BUREAUCRAT BLUEPRINT"/></label>
                 <label className="field-label brand-color-field">Accent colour<input type="color" value={brand.accent} onChange={e=>updateBrand("accent",e.target.value)}/></label>
                 <label className="brand-check"><input type="checkbox" checked={brand.intro} onChange={e=>updateBrand("intro",e.target.checked)}/> Intro lower-third</label>
                 <label className="brand-check"><input type="checkbox" checked={brand.outro} onChange={e=>updateBrand("outro",e.target.checked)}/> Branded outro</label>
                 <label className="field-label brand-volume">Signature sound level <span>{Math.round(brand.soundLevel*100)}%</span><input type="range" min="0" max="1" step="0.01" value={brand.soundLevel} onChange={e=>updateBrand("soundLevel",Number(e.target.value))}/></label>
               </div>
               <div className="brand-kit-preview">
                 <div className="brand-preview-logo"><span style={{background:brand.accent}}>OL</span><div><b>{brand.brandName||"OFFICERLAB"}</b><small>{brand.tagline||"THE BUREAUCRAT BLUEPRINT"}</small></div></div>
                 <div className="brand-preview-lower"><span style={{background:brand.accent}}>OL</span><div><b>{brand.instructor||"Your Instructor"}</b><small>{brand.role||"GPSC • GSSSB Educator"}</small></div></div>
                 <p className="muted">This identity appears in the branded intro lower-third and closing card.</p>
                 <button className="btn primary full" onClick={playBrandSting}><Volume2 size={16}/> Preview OfficerLab signature sound</button>
                 <small className="brand-audio-note">Original, softly layered cinematic chime • no external music needed</small>
               </div>
             </div>
           </section>
        </>}

        {active==="script" && <div className="two-col"><section className="panel pad-panel"><div className="panel-head"><div><span className="eyebrow">SCRIPT EDITOR</span><h3>Gujarati narration</h3></div><span className="format-tag">{wordCount} words</span></div><label className="field-label">Project title<input value={project} onChange={e=>setProject(e.target.value)}/></label><textarea className="script-area" value={script} onChange={e=>setScript(e.target.value)} placeholder="Write your Gujarati narration here…"/><div className="editor-foot"><span>Gujarati + English technical terms supported</span><button className="btn primary" onClick={()=>setStatus("Script saved to project")}>Save script</button></div></section><section className="panel pad-panel"><div className="eyebrow">SCRIPT ASSISTANT</div><h3>Production checklist</h3><div className="checklist"><p><Check/> One clear learning objective per scene</p><p><Check/> Explain technical terms in context</p><p><Check/> Keep on-screen text concise</p><p><Check/> Verify facts against official sources</p></div><div className="note-box"><Sparkles size={18}/><div><b>AI integration ready</b><p>Connect your preferred LLM API to generate scripts, scene beats and visual prompts. API keys should be stored server-side, never in browser code.</p></div></div><button className="btn subtle full" onClick={()=>setActive("studio")}>Back to studio</button></section></div>}

        {active==="voice" && <div className="two-col"><section className="panel pad-panel"><div className="eyebrow">VOICE RECORDING</div><h3>Record your narration</h3><p className="muted">Record a clean voiceover directly from your microphone. Allow browser microphone access when prompted.</p><div className="record-orb"><div className={audioRecording?"pulse":""}><Mic size={30}/></div></div><div className="center">{audioRecording?<button className="btn danger" onClick={stopAudioRecording}><Square size={15}/> Stop recording</button>:<button className="btn primary" onClick={startAudioRecording}><Mic size={15}/> Start recording</button>}</div>{voiceUrl&&<div className="recorded"><Check size={16}/> Voice recording ready<a href={voiceUrl} download="officerlab-voice.webm">Download audio</a></div>}</section><section className="panel pad-panel"><div className="eyebrow">VOICE WORKFLOW</div><h3>Voiceover options</h3><div className="option-card"><Mic/><div><b>Own voice recording</b><small>Available now in this browser</small></div><span className="tag-ready">Ready</span></div><div className="option-card"><Volume2/><div><b>AI text-to-speech</b><small>Connect a TTS provider through a secure backend</small></div><span className="tag-planned">Integration</span></div><div className="option-card"><AudioLines/><div><b>Voice timing and sync</b><small>Precise word-level timing is part of the rendering-worker integration</small></div><span className="tag-planned">Next phase</span></div></section></div>}

        {active==="presenter" && <div className="two-col"><section className="panel pad-panel"><div className="panel-head"><div><div className="eyebrow">PRESENTER CAMERA</div><h3>Face-camera recording</h3></div><span className={cameraOn?"tag-ready":"tag-planned"}>{cameraOn?"Connected":"Not connected"}</span></div><div className="camera-box">{cameraOn?<video ref={videoRef} muted playsInline/>:<div className="camera-placeholder"><Webcam size={40}/><b>Camera preview</b><small>Connect your camera to begin</small></div>}{recording&&<span className="recording-label"><i/> REC</span>}</div><div className="camera-actions">{!cameraOn?<button className="btn primary" onClick={startCamera}><Webcam size={15}/> Connect camera</button>:<button className="btn subtle" onClick={stopCamera}>Disconnect</button>}{cameraOn&&!recording?<button className="btn danger" onClick={startVideoRecording}><Radio size={15}/> Record</button>:cameraOn&&<button className="btn danger" onClick={stopVideoRecording}><Square size={15}/> Stop</button>}</div>{videoUrl&&<div className="recorded"><Check size={16}/> Presenter clip ready<a href={videoUrl} download="officerlab-presenter.webm">Download clip</a></div>}</section><section className="panel pad-panel"><div className="eyebrow">COMPOSITION</div><h3>Presenter + graphics</h3><p className="muted">The planned composite workflow places your presenter footage alongside the animated explainer canvas.</p><div className="composition-preview"><div className="comp-slide">GRAPHICS<br/><small>Explainer visual</small></div><div className="comp-presenter"><Webcam size={25}/><small>Presenter</small></div></div><div className="note-box"><Sparkles size={18}/><div><b>Current capability</b><p>Camera capture is functional. Automatic picture-in-picture compositing and final MP4 muxing require the next rendering integration.</p></div></div></section></div>}

        {active==="assets" && <section className="panel pad-panel"><div className="panel-head"><div><div className="eyebrow">MEDIA LIBRARY</div><h3>Project assets</h3></div><button className="btn primary" onClick={()=>fileRef.current?.click()}><Upload size={15}/> Import media</button></div><input ref={fileRef} type="file" accept="image/*,video/*,audio/*" hidden onChange={uploadMedia}/>{mediaUrl?<div className="asset-card"><div className="asset-icon"><FolderOpen/></div><div><b>{mediaName}</b><small>Imported project asset</small></div><button className="icon-btn" onClick={()=>{URL.revokeObjectURL(mediaUrl);setMediaUrl("");setMediaName("");}}><X size={16}/></button></div>:<div className="dropzone" onClick={()=>fileRef.current?.click()}><Upload size={27}/><b>Drop your media here</b><span>or click to browse • Images, video and audio</span></div>}<div className="note-box"><FileText size={18}/><div><b>Rights and credits</b><p>Track the source and licence of every third-party photo, map and music asset before publishing. The Cinematic Skill's Wikimedia Commons workflow can be integrated for credited public-domain and openly licensed images.</p></div></div></section>}

        {active==="export" && <div className="two-col"><section className="panel pad-panel"><div className="eyebrow">DELIVERY</div><h3>Export your video</h3><p className="muted">Export a short animated canvas preview now, or save the project for the full rendering pipeline.</p><label className="field-label">Resolution<select value={quality} onChange={e=>setQuality(e.target.value)}><option>1080p</option><option>720p</option><option>4K</option></select></label><div className="toggle-row"><div><b>Gujarati captions</b><small>Include captions in preview and export SRT separately</small></div><input type="checkbox" checked={captions} onChange={e=>setCaptions(e.target.checked)}/></div><button className="btn primary full" disabled={busy} onClick={exportPreview}><Download size={16}/>{busy?"Rendering…":"Export 8-second preview (WebM)"}</button><button className="btn subtle full" onClick={exportCaptions}><Captions size={16}/> Download subtitle file (.srt)</button><button className="btn subtle full" onClick={saveProject}><FileText size={16}/> Download editable project (.json)</button></section><section className="panel pad-panel"><div className="eyebrow">EXPORT STATUS</div><h3>Production readiness</h3><div className="readiness"><div><span>Script</span><b className="good">Ready</b></div><div><span>Scene graphics preview</span><b className="good">Ready</b></div><div><span>Voice capture</span><b className={voiceUrl?"good":"pending"}>{voiceUrl?"Recorded":"Optional"}</b></div><div><span>Presenter capture</span><b className={videoUrl?"good":"pending"}>{videoUrl?"Recorded":"Optional"}</b></div><div><span>Full cinematic render</span><b className="pending">Worker integration</b></div><div><span>Final MP4 + audio mux</span><b className="pending">Worker integration</b></div></div><div className="note-box"><Film size={18}/><div><b>About this build</b><p>The current browser export is a WebM motion-graphics preview, not the full Skia cinematic render. See README for the Vercel + Python worker deployment architecture.</p></div></div></section></div>}
      </div>
    </main>
    {showSettings&&<div className="modal-backdrop" onClick={()=>setShowSettings(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="panel-head"><h3>Studio settings</h3><button className="icon-btn" onClick={()=>setShowSettings(false)}><X/></button></div><label className="field-label">Visual theme<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="midnight">Midnight cinematic</option><option value="paper">Warm paper</option></select></label><p className="muted">Your project and recordings remain in this browser unless you download or export them.</p><button className="btn primary full" onClick={()=>setShowSettings(false)}>Done</button></div></div>}
    <input ref={fileRef} type="file" accept="image/*,video/*,audio/*" hidden onChange={uploadMedia}/>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
