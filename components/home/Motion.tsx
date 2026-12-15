'use client'
import {useEffect, useRef} from 'react'
import './motion.css'

export function Motion({fr}: {fr?: boolean} = {}) {
  const anchor=useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    const scene=anchor.current?.parentElement
    const plate=scene?.querySelector('img')
    if(!scene || !plate) return
    const stop=mount(scene,plate,fr ?? /^\/fr(?:\/|$)/.test(location.pathname))
    const frame=scene.closest<HTMLElement>('.frame')
    if(!frame||CSS.supports('transform','scale(calc(100vw / 1672px))'))return stop
    function fit(){
      const width=window.innerWidth
      frame?.style.setProperty('--old-scale',String(width/1672))
      frame?.style.setProperty('--old-mobile',String(Math.min(.49,width/1040)))
      frame?.style.setProperty('--old-text',String(Math.min(.5,.9*width/704)))
    }
    fit()
    window.addEventListener('resize',fit)
    return ()=>{stop();window.removeEventListener('resize',fit)}
  },[fr])
  return <span hidden ref={anchor} />
}

function mount(scene:HTMLElement, plate:HTMLImageElement, fr:boolean){
  let disposed=false
  let context: WebGLRenderingContext | null=null
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const surface = document.createElement('canvas')
  surface.className = 'earth-light'
  surface.setAttribute('aria-hidden','true')
  surface.width = 620
  surface.height = 735
  // The illumination pass draws only the exposed hemisphere and specular floor.
  const vertex = `
    attribute vec2 pos;
    void main(){gl_Position=vec4(pos,0.,1.);}
  `
  const fragment = `
    precision highp float;
    uniform float t;
    uniform sampler2D plate;
    uniform sampler2D matte;
    const vec2 size=vec2(620.,735.);
    const vec2 center=vec2(305.,294.);
    const float radius=270.;
    void main(){
      vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
      vec2 uv=p/size;
      vec3 base=texture2D(plate,uv).rgb;
      float beat=sin(1.23*t);
      if(p.y>620.){
        float fade=smoothstep(620.,650.,p.y)*(1.-smoothstep(675.,735.,p.y));
        float reflection=fade*(base.r-base.g)*(.14*beat+.08*sin(t*1.1+p.x*.035));
        gl_FragColor=vec4(base+vec3(1.,.32,.22)*reflection,1.);
        return;
      }
      vec2 xy=(p-center)/radius;
      float r2=dot(xy,xy);
      if(r2>=1.||p.y>445.) discard;
      vec3 n=vec3(xy,sqrt(1.-r2));
      // Rotate each front-facing sphere intersection back into camera texture space.
      vec3 axis=normalize(vec3(-.18,1.,.12));
      float a=.089*sin(.245*t);
      vec3 src=n*cos(a)+cross(axis,n)*sin(a)+axis*dot(axis,n)*(1.-cos(a));
      vec2 q=(src.xy*radius+center)/size;
      float visible=min(texture2D(matte,uv).r,texture2D(matte,q).r);
      visible*=smoothstep(.24,.51,min(n.z,src.z));
      vec3 rock=texture2D(plate,q).rgb;
      vec3 h=normalize(vec3(.8*sin(.48*t),-.57,1.));
      float spec=pow(max(dot(n,h),0.),40.)*.23;
      // Keep the pulse attached to red features as the surface moves.
      float red=rock.r-max(rock.g,rock.b);
      float emission=smoothstep(.06,.38,red);
      float pulse=.5+.5*sin(1.74533*t+src.x*.85+src.y*.5);
      float glow=emission*mix(-.26,.52,pulse);
      rock+=vec3(rock.r,.085,.14)*glow;
      rock+=spec*vec3(.83,.9,1.)*(.20+rock.g);
      gl_FragColor=vec4(mix(base,rock,visible),1.);
    }
  `
  function renderer(){
    const gl=surface.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'})
    if(!gl) return null
    context=gl
    const program=gl.createProgram()!
    for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
      const shader=gl.createShader(kind)!
      gl.shaderSource(shader,source)
      gl.compileShader(shader)
      gl.attachShader(program,shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return null
    gl.useProgram(program)
    const pos=gl.getAttribLocation(program,'pos')
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
    const tmp=document.createElement('canvas')
    tmp.width=620
    tmp.height=735
    const c=tmp.getContext('2d')!
    const upload=(name:string,index:number)=>{
      gl.activeTexture(gl.TEXTURE0+index)
      gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
      for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tmp)
      gl.uniform1i(gl.getUniformLocation(program,name),index)
    }
    c.drawImage(plate,-840,-60,1672,941)
    upload('plate',0)
    c.fillRect(0,0,620,735)
    // Exclude the orbital band, foreground skyline, and pedestal from both projections.
    c.fillStyle='white'
    c.filter='blur(5px)'
    c.fill(new Path2D('M0 0H620V188C495 173 150 281 0 396Z M108 411C190 338 490 231 564 259V394H461V381H389V332H290V419H177V410Z'))
    upload('matte',1)
    const time=gl.getUniformLocation(program,'t')
    return (seconds:number)=>{
      gl.uniform1f(time,seconds)
      gl.drawArrays(gl.TRIANGLES,0,3)
    }
  }
  const control=document.createElement('button')
  control.className='earth-control'
  control.type='button'
  let paused=reduce.matches, visible=true, elapsed=0, last=0, raf=0
  let draw:ReturnType<typeof renderer>=null
  function animate(now:number){
    if(now-last>=1000/30-1){
      elapsed+=last?Math.min(.1,(now-last)/1000):0
      draw?.(elapsed)
      last=now
    }
    raf=requestAnimationFrame(animate)
  }
  function refresh(){
    if(disposed) return
    cancelAnimationFrame(raf)
    last=0
    control.toggleAttribute('data-still',paused)
    control.title=fr ? (paused?'Lire l’animation du globe':'Suspendre l’animation du globe') : paused?'Play globe animation':'Pause globe animation'
    control.setAttribute('aria-label',control.title)
    if(paused||!visible||document.hidden) return
    if(!draw) {
      draw=renderer()
      if(!draw){control.remove();surface.remove();return}
      plate.after(surface)
    }
    raf=requestAnimationFrame(animate)
  }
  control.onclick=()=>{paused=!paused;refresh()}
  surface.addEventListener("webglcontextlost",e=>{e.preventDefault();cancelAnimationFrame(raf);surface.hidden=true})
  surface.addEventListener("webglcontextrestored",()=>{draw=null;surface.hidden=false;refresh()})
  const preference=()=>{paused=reduce.matches; refresh()}
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    refresh()
  })
  plate.decode().then(()=>{
    if(disposed) return
    scene.parentElement?.append(control)
    reduce.addEventListener('change',preference)
    document.addEventListener('visibilitychange',refresh)
    observer.observe(scene)
    refresh()
  }).catch(()=>control.remove())
  return ()=>{
    disposed=true
    cancelAnimationFrame(raf)
    observer.disconnect()
    document.removeEventListener('visibilitychange',refresh)
    reduce.removeEventListener('change',preference)
    control.remove()
    surface.remove()
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
