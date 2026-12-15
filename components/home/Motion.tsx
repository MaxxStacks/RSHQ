'use client'
import {useEffect, useRef} from 'react'


export function Motion({fr}: {fr?: boolean} = {}) {
  const anchor=useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    const scene=anchor.current?.parentElement
    const plate=scene?.querySelector('img')
    if(!scene || !plate) return

    const frame=scene.closest<HTMLElement>('.frame')
    if(!frame||CSS.supports('transform','scale(calc(100vw / 1672px))'))return
    function fit(){
      const width=window.innerWidth
      frame?.style.setProperty('--old-scale',String(width/1672))
      frame?.style.setProperty('--old-mobile',String(Math.min(.49,width/1040)))
      frame?.style.setProperty('--old-text',String(Math.min(.5,.9*width/704)))
    }
    fit()
    window.addEventListener('resize',fit)
    return ()=>{window.removeEventListener('resize',fit)}
  },[fr])
  return <span hidden ref={anchor} />
}
