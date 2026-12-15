const aliases:Record<string,string> = {menu:'cit',hero:'atrium'}
export function mediaSrc(id:string, _width?:number){
  const key=id.toLowerCase().replace(/-01(-p)?$|-01-[dm]$/,'')
  const name=id.startsWith('IND-')?id.toLowerCase():aliases[key]||key
  return '/art/'+name+'.webp'
}
export function Media({id,alt,priority,className}:{
 id:string; mobileId?:string;alt:string;sizes?:string;priority?:boolean;className?:string;mobileQuery?:string;skipQuery?:string
}){
 return <picture className={className}><img src={mediaSrc(id)} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/></picture>
}
