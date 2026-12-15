'use client'
import {useRef} from 'react'
export function DemoPanel({children,title,fr}:{children:React.ReactNode;title:string;fr:boolean}){
 const dialog=useRef<HTMLDialogElement>(null)
 return <><button className="launch-demo" onClick={()=>dialog.current?.showModal()}><span>▷</span>{fr?'Voir la démo':'View demo'}</button>
 <dialog className="service-example" ref={dialog} aria-label={title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <form method="dialog"><b>{title}</b><button aria-label={fr?'Fermer':'Close'}>×</button></form>{children}</dialog></>
}
