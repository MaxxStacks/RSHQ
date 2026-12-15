'use client'
import {useRef,useState} from 'react'
import type {HomeCopy} from '@/content/home.en'
import {createPortal} from 'react-dom'
const platforms: [string,number,number,number,number,number,number,string?][]=[
    ['Google',753,141,149,73,0,16,'M896 196 Q910 199 935 221'],
    ['Google Maps',685,230,150,69,0,13,'M830 275 Q859 276 896 293'],
    ['AI Overviews',660,313,154,67,0,10,'M810 362 Q849 366 888 375'],
    ['ChatGPT',1430,90,176,82,20,0,'M1434 153 Q1393 162 1356 194'],
    ['Gemini',1472,159,174,83,20,0,'M1475 214 Q1433 220 1391 242'],
    ['Perplexity',1501,243,154,78,16,0,'M1504 303 Q1480 309 1461 317'],
    ['Copilot',1480,324,163,73,12,0,'M1483 378 Q1442 382 1405 390'],
    ['Claude',1459,401,169,69,7,0,'M1462 446 Q1422 448 1377 452'],
    ['Websites',793,539,111,98,5,0],
    ['Citations',932,530,117,107,4,0],
    ['Your Business',1089,491,166,146,0,0],
    ['Schema',1294,525,124,112,0,3],
    ['Entities',1445,533,114,104,0,4]
]
export function Signals({copy}:{copy:HomeCopy['hero']}){
 const [active,set]=useState(-1)
 const [lit,light]=useState(-1)
 const ref=useRef<HTMLDialogElement>(null)
 const entries=[...Object.values(copy.platforms),...Object.values(copy.entities)]
 return <>
 <svg className="signal-paths" viewBox="0 0 1672 941" aria-hidden="true">
   <defs>
     <linearGradient id="signal-metal" x1="0" x2="0" y1="0" y2="1">
       <stop stopColor="#f95559"/><stop offset=".22" stopColor="#80000c"/>
       <stop offset=".55" stopColor="#260308"/><stop offset="1" stopColor="#ba0012"/>
     </linearGradient>
   </defs>
   {platforms.map(([name,,,,,,,d],i)=>d&&
     <g key={name} className={lit===i?'lit':''}>
       <path d={d} stroke="#130508" strokeWidth="8"/>
       <path d={d} stroke="url(#signal-metal)" strokeWidth="6"/>
       <path d={d} className="filament" strokeWidth="1.6"/>
       <path d={d} className="glint" pathLength="100" strokeWidth="2"/>
     </g>)}
 </svg>
 {platforms.map(([name,x,y,w,h,l,r,path],i)=>{
 const br=path?h-l:h,bl=path?h-r:h
 return <button key={name} aria-label={entries[i].name} aria-haspopup="dialog"
 className={'signal-label '+(path?(l?'signal-right':'signal-left'):'signal-base')}
 onMouseEnter={()=>light(i)} onMouseLeave={()=>light(-1)} onFocus={()=>light(i)} onBlur={()=>light(-1)}
 onClick={()=>{set(i);requestAnimationFrame(()=>ref.current?.showModal())}}
 style={{left:x,top:y,width:w,height:h,'--offset':`-${x}px -${y}px`,'--shape':`polygon(0 ${l+6}px,6px ${l}px,${w-6}px ${r}px,100% ${r+6}px,100% ${br-5}px,${w-5}px ${br}px,5px ${bl}px,0 ${bl-5}px)`} as React.CSSProperties}/>
 })}
 {active>=0&&createPortal(<dialog className="channel-details" ref={ref} onClose={()=>set(-1)} aria-labelledby="channel-title" onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
 <form method="dialog"><button aria-label="Close / Fermer">×</button></form><h2 id="channel-title">{entries[active].name}</h2><p>{entries[active].tip}</p><small>{copy.disclaimer}</small></dialog>,document.body)}
 </>
}
