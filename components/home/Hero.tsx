import Link from '@/components/ui/LocaleLink'
import * as I from '@/components/icons'
import {stripServices} from '@/content/nav'
import type {HomeCopy} from '@/content/home.en'
import {Signals} from './Signals'
import {Motion} from './Motion'
import './cinema.css'
const icons={IcoSEO:I.IcoSEO,IcoGEO:I.IcoGEO,IcoAEO:I.IcoAEO,IcoAIO:I.IcoAIO,IcoSchema:I.IcoSchema,IcoCitation:I.IcoCitation}
export function Hero({copy,prefix=''}:{copy:HomeCopy['hero'];prefix?:string}){
 return <section className="cinema" aria-labelledby="hero-title"><div className="frame"><div className="stage">
 <div className="scene"><img src="/art/atrium.webp" alt="" width="1672" height="941" fetchPriority="high"/><Motion/><Signals copy={copy}/></div>
 <div className="copy">
 <div className="trail">{copy.eyebrow.map((s,i)=><span key={s}>{i>0&&<i> / </i>}{s}</span>)}</div>
 <h1 id="hero-title">{copy.lines.map(s=><span key={s}>{s}</span>)}</h1>
 <p>{copy.support}</p>
 <div className="actions"><Link href={prefix+'/services'}>{copy.primary}<span>→</span></Link><a className="watch" href="#how-it-works"><b>▷</b><span>{copy.secondary}</span></a></div>
 </div>
 <nav className="disciplines" aria-label="Services">{stripServices.map((s,i)=>{const Icon=icons[s.icon];return <Link key={s.code} href={s.href}><Icon/><div><b>{s.code}</b><small>{copy.strip[i].sub}</small></div></Link>})}</nav>
 </div></div></section>
}
