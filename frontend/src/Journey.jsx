import React, { useEffect, useRef, useState } from 'react';
import { data, t, lang, Icon, number } from './shared';
function Parcel({x=0,y=0,scale=1}){return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="m0 36 85-40 90 40-86 44Z" fill="url(#box-top)"/><path d="M0 36v102l89 44V80Z" fill="url(#box-front)"/><path d="m89 80 86-44v102l-86 44Z" fill="#d88338"/><path d="m64 6 26-12 24 12-88 43v30L0 66V49Z" fill="#ffd7a5" opacity=".9"/><path d="m89 80 27-14v102l-27 14Z" fill="#f9c387"/><rect x="18" y="82" width="44" height="36" rx="4" fill="#fff5df" transform="skewY(26)"/><path d="M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5" stroke="#b96c2e" strokeWidth="3" fill="none" transform="skewY(26)"/></g>}
function Headphones(){return <g><path d="M-74 13v-35a74 74 0 0 1 148 0v35" stroke="#fb9e4c" strokeWidth="23" fill="none"/><path d="M-74 0v-22a74 74 0 0 1 148 0V0" stroke="#ffd1a0" strokeWidth="5" fill="none"/><rect x="-97" y="0" width="44" height="80" rx="19" fill="url(#orange)"/><rect x="53" y="0" width="44" height="80" rx="19" fill="url(#orange)"/><rect x="-57" y="7" width="15" height="68" rx="7" fill="#33333a"/><rect x="42" y="7" width="15" height="68" rx="7" fill="#33333a"/></g>}
function Art({step,progress}){
 const travel=(progress*4)%1;
 return <svg className="journey-art" viewBox="0 0 900 490" fill="none" aria-hidden="true" style={{'--travel':travel}}>
 <defs><linearGradient id="orange" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffd3a2"/><stop offset=".45" stopColor="#ff9b45"/><stop offset="1" stopColor="#d9661f"/></linearGradient><linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30303a"/><stop offset="1" stopColor="#111117"/></linearGradient><linearGradient id="box-top"><stop stopColor="#ffcf94"/><stop offset="1" stopColor="#edaa61"/></linearGradient><linearGradient id="box-front" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#efb271"/><stop offset="1" stopColor="#d9883a"/></linearGradient><radialGradient id="ground"><stop stopColor="#ff8c3930"/><stop offset="1" stopColor="#ff8c3900"/></radialGradient><filter id="shadow"><feDropShadow dx="0" dy="16" stdDeviation="16" floodOpacity=".25"/></filter></defs>
 <ellipse cx="450" cy="416" rx="355" ry="60" fill="url(#ground)"/><path d="M80 420h740" stroke="#ffffff0a"/>
 <g className={`story-scene ${step===0?'scene-active':''}`}>
  <circle cx="465" cy="230" r="174" stroke="#ffac5d10"/><circle cx="465" cy="230" r="204" stroke="#ffac5d08"/>
  <g filter="url(#shadow)"><path d="M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z" fill="#45454d"/><path d="M225 123h440v247H225Z" fill="url(#screen)"/><path d="M170 385h550l-33 25H206Z" fill="#66656b"/><path d="M385 385h120l-10 8H394Z" fill="#29292e"/></g>
  <rect x="245" y="142" width="93" height="9" rx="4" fill="#eeeeef"/><rect x="570" y="142" width="70" height="7" rx="3" fill="#595961"/>
  <rect x="245" y="173" width="220" height="176" rx="16" fill="#fce9d8"/><g transform="translate(355 248) scale(.66)"><Headphones/></g>
  <rect x="492" y="187" width="125" height="10" rx="5" fill="#eeeef0"/><rect x="492" y="211" width="103" height="6" rx="3" fill="#73737d"/><rect x="492" y="225" width="120" height="6" rx="3" fill="#55555e"/>
  <rect x="492" y="258" width="68" height="13" rx="4" fill="#ffb56b"/><rect x="492" y="295" width="145" height="37" rx="18" fill="url(#orange)"/><path d="M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2" stroke="#3e2110" strokeWidth="1.8"/>
  <path className="illustrated-cursor" d="m607 315 6 33 9-12 14-3Z" fill="#fff" stroke="#111" strokeWidth="2"/>
  <g className="floating-chip" transform="translate(680 219)"><rect width="92" height="92" rx="27" fill="#24242d" stroke="#4e4438"/><path d="M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5" stroke="#ffb374" strokeWidth="3"/><circle cx="75" cy="12" r="15" fill="#ffad61"/><path d="m69 12 4 4 7-8" stroke="#352014" strokeWidth="2"/></g>
  <circle cx="180" cy="238" r="7" fill="#ffad61"/><circle cx="735" cy="128" r="4" fill="#fff" opacity=".5"/>
 </g>
 <g className={`story-scene ${step===1?'scene-active':''}`}>
  <path d="M165 392h560" stroke="#52505a" strokeWidth="8" strokeLinecap="round"/><path d="M220 400v45M670 400v45" stroke="#35343d" strokeWidth="10"/>
  <g className="packing-parcel" filter="url(#shadow)"><Parcel x={327} y={150} scale={1.35}/></g>
  <path className="packing-hand" d="m213 136 87 14 60 48-21 29-70-33-68-5" stroke="#edb78c" strokeWidth="30" strokeLinecap="round"/>
  <path d="m690 174-65-5-60 34" stroke="#e4aa80" strokeWidth="30" strokeLinecap="round"/><path d="m712 170-27 60-47-14 28-60Z" fill="#ffb369"/>
  <path d="M412 120h85" stroke="#ffd4a7" strokeWidth="20" strokeLinecap="round"/>
  <circle cx="620" cy="114" r="34" fill="#24242e" stroke="#65503a"/><path d="m605 114 11 11 20-24" stroke="#ffb474" strokeWidth="4" strokeLinecap="round"/>
  <path d="M214 302h65M219 319h43" stroke="#62616b" strokeWidth="5" strokeLinecap="round"/>
 </g>
 <g className={`story-scene ${step===2?'scene-active':''}`}>
  <path d="M120 386h660" stroke="#44414b" strokeWidth="4"/><path className="road-dashes" d="M120 427h110m70 0h100m70 0h100m70 0h110" stroke="#8c7565" strokeWidth="4" strokeLinecap="round"/>
  <path d="M170 355V188m0 8-45 70h90Z" fill="#25252e" stroke="#36353f" strokeWidth="5"/><path d="M748 351V155m0 8-50 96h100Z" fill="#25252e" stroke="#36353f" strokeWidth="5"/>
  <g className="delivery-van" filter="url(#shadow)"><path d="M255 176q0-20 20-20h260v206H255Z" fill="url(#orange)"/><path d="M535 213h74l65 71v78H535Z" fill="#f6a252"/><path d="M554 229h47l44 52h-91Z" fill="#252832"/><path d="M255 327h419v35H255Z" fill="#cf6a2a"/><rect x="570" y="300" width="27" height="7" rx="3" fill="#7b431f"/><rect x="658" y="303" width="16" height="14" rx="4" fill="#ffe6bd"/><circle cx="332" cy="361" r="37" fill="#15151c"/><circle cx="332" cy="361" r="20" fill="#6b6970"/><circle cx="332" cy="361" r="9" fill="#b2a9a1"/><circle cx="605" cy="361" r="37" fill="#15151c"/><circle cx="605" cy="361" r="20" fill="#6b6970"/><circle cx="605" cy="361" r="9" fill="#b2a9a1"/><g transform="translate(363 212) scale(.42)"><Parcel/></g><path d="M286 290h59M286 306h42" stroke="#ffe1bc" strokeWidth="7" strokeLinecap="round"/></g>
  <path className="speed-lines" d="M190 237h43M164 266h68M197 297h36" stroke="#f5b475" strokeWidth="4" strokeLinecap="round"/>
  <circle cx="668" cy="113" r="21" stroke="#ffb16a" strokeWidth="2"/><path d="M668 100v13l8 5" stroke="#ffb16a" strokeWidth="2" strokeLinecap="round"/>
 </g>
 <g className={`story-scene ${step===3?'scene-active':''}`}>
  <path d="m425 169 149-111 151 111v245H425Z" fill="#24242e"/><path d="m397 174 177-135 180 135" stroke="#46434d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="557" y="220" width="103" height="194" rx="9" fill="#ffd2a1"/><rect x="575" y="240" width="68" height="143" rx="4" fill="#e8ab70"/><circle cx="636" cy="313" r="4" fill="#654121"/>
  <rect x="457" y="207" width="62" height="75" rx="7" fill="#ffb86a"/><path d="M488 208v74m-30-38h61" stroke="#3e3740" strokeWidth="6"/><path d="M420 414h324" stroke="#6e5b50" strokeWidth="9" strokeLinecap="round"/>
  <ellipse cx="381" cy="423" rx="93" ry="14" fill="#0004"/>
  <g className="happy-person"><path d="m351 331-9 79m53-79 13 79" stroke="#707586" strokeWidth="24" strokeLinecap="round"/><path d="M333 413h25m43 0h27" stroke="#ded2c2" strokeWidth="12" strokeLinecap="round"/>
  <path d="M338 245q38-28 75 0l9 90h-94Z" fill="url(#orange)"/><rect x="364" y="220" width="22" height="29" rx="9" fill="#e8ad82"/>
  <ellipse cx="375" cy="195" rx="34" ry="43" fill="#efbc95"/><path d="M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z" fill="#49382f"/>
  <path d="m359 195 6-2m19 0 6 2" stroke="#4a3027" strokeWidth="3" strokeLinecap="round"/><path d="M365 210q12 13 23-2" stroke="#884528" strokeWidth="3" strokeLinecap="round"/>
  <path className="happy-arm" d="m339 258-35 31-28-44" stroke="#e9b187" strokeWidth="16" strokeLinecap="round"/>
  <path d="m412 256 25 38-27 22" stroke="#e9b187" strokeWidth="16" strokeLinecap="round"/>
  <g transform="translate(351 266) scale(.43)"><Parcel/></g></g>
  <g className="confetti"><path d="m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13" stroke="#ffc16e" strokeWidth="5" strokeLinecap="round"/><path d="M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z" fill="#ed9f7e"/></g>
  <path d="M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37" stroke="#8e947d" strokeWidth="7" strokeLinecap="round"/><path d="m695 396 9 24h34l8-24Z" fill="#b97749"/>
 </g>
 </svg>;
}
export default function Journey(){
 const [progress,setProgress]=useState(0),[playing,setPlaying]=useState(false);
 const frame=useRef(null);
 const step=Math.min(3,Math.floor(progress*4));
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setProgress(p=>Math.min(1,p+.006)),40);return()=>clearInterval(timer)},[playing]);
 useEffect(()=>{if(progress>=1)setPlaying(false)},[progress]);
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 function move(event){if(event.pointerType!=='mouse'&&event.pointerType!=='pen')return;const rect=event.currentTarget.getBoundingClientRect();const next=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));setPlaying(false);cancelAnimationFrame(frame.current);frame.current=requestAnimationFrame(()=>setProgress(next))}
 return <main id="main" className="journey-main"><div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="shell"><div className="journey-heading"><div><span className="eyebrow"><i/>{t.eyebrow}</span><h1>{t.title[0]}<br/><span>{t.title[1]}</span></h1></div><div className="journey-intro"><p>{t.intro}</p><a className="primary-button" href={data.shopUrl}>{t.enter}<Icon kind="arrow"/></a></div></div>
 <section className="journey-console" aria-label={t.journey}><div className="console-top"><span className="console-brand">CHARSU<span> / </span>STUDIO</span><span className="scene-counter">{number.format(step+1).padStart(2,'0')}<span> / 04</span></span></div><div className="story-viewport" onPointerMove={move} data-step={step}>
 <div className="scene-halo" style={{left:`${25+progress*50}%`}}/><Art step={step} progress={progress}/><div className="scene-caption" aria-live="polite"><span>{t.step} {number.format(step+1)}</span><h2>{t.steps[step]}</h2><p>{t.details[step]}</p></div><div className="mouse-hint"><span className="cursor-symbol">↔</span><span>{t.move}</span></div></div>
 <div className="journey-controls"><button className="play-button" aria-label={playing?t.pause:t.play} onClick={()=>{if(progress>=1)setProgress(0);setPlaying(!playing)}}><Icon kind={playing?'pause':'play'} size={16}/></button><label className="journey-range"><span className="sr-only">{t.touch}</span><input type="range" min="0" max="100" step="1" value={Math.round(progress*100)} aria-label={t.journey} aria-valuetext={t.steps[step]} onChange={e=>{setPlaying(false);setProgress(Number(e.target.value)/100)}} style={{'--progress':`${progress*100}%`}}/></label><span className="progress-label">{number.format(Math.round(progress*100))}%</span></div>
 <div className="journey-steps">{t.steps.map((label,index)=><button key={label} className={step===index?'is-current':''} aria-current={step===index?'step':undefined} onClick={()=>{setPlaying(false);setProgress(index===3?1:index/4+.05)}}><span className="step-icon"><Icon kind={['bag','box','truck','home'][index]} size={20}/></span><span><small>0{index+1}</small>{label}</span><span className="step-dot"/></button>)}</div></section>
 <div className="journey-bottom"><p>{t.simulation}</p><a href={data.shopUrl}>{t.scroll}<Icon kind="diagonal" size={16}/></a></div></div></main>;
}
