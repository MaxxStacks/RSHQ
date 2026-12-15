const images: Record<string,string> = {
 seo:'seo', geo:'geo', aeo:'aeo', aio:'aio', schema:'schema', 'schema-checker':'schema',
 'local-seo':'local', 'technical-seo':'schema', 'citation-management':'cit', 'competitive-intelligence':'comp',
 'digital-authority':'auth', 'visibility-audit':'platform', 'ai-visibility-monitoring':'platform',
 'rv-dealerships':'ind-01', automotive:'ind-02', 'home-services':'ind-03', healthcare:'ind-04',
 legal:'ind-05', manufacturing:'ind-06', industries:'local', services:'eco', plans:'auth',
 contact:'cta', about:'cta', tools:'platform', insights:'cit', solutions:'aio'
}
export function sceneFor(href:string){
 const slug=href.split(/[?#]/)[0].split('/').filter(Boolean).pop() || ''
 return '/art/'+(images[slug] || (href.includes('insights')?'cit':'eco'))+'.webp'
}
