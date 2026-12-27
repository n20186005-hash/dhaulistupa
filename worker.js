const forecast = "https://worldweather.wmo.int/en/city.html?cityId=525";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'dhaulistupa.com' && url.protocol === 'http:') {url.protocol='https:';return Response.redirect(url.href,308);}
    const head=request.method==='HEAD';
    const finish=response=>head?new Response(null,{status:response.status,headers:response.headers}):response;
    if (url.pathname === '/api/weather') {
      if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
      return finish(Response.json({ forecast }, { status: 410, headers: { 'cache-control': 'no-store' } }));
    }
    const explicitError=/^\/404(?:\.html|\/)?$/.test(url.pathname);
    const response=explicitError?new Response(null,{status:404}):await env.ASSETS.fetch(request);
    if(response.status!==404)return finish(response);
    const page=await env.ASSETS.fetch(new Request(new URL('/404',url),{method:'GET'}));
    const headers=new Headers(page.headers);headers.delete('location');headers.set('x-robots-tag','noindex');headers.set('cache-control','no-store');
    return new Response(head?null:page.body,{status:404,headers});
  },
};
