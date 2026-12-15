import {test} from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.BASE || 'http://localhost:3100';

test('dashboard redirects signed-out visitors and does not cache private responses',async()=>{
 const response=await fetch(base+'/dashboard?tab=leads',{redirect:'manual'});
 assert.equal(response.status,307);
 assert.equal(new URL(response.headers.get('location'),base).pathname,'/client-access');
 assert.match(response.headers.get('cache-control'),/no-store/);
});

test('the public dashboard contains only labeled sample data',async()=>{
 const response=await fetch(base+'/client-access/preview');
 assert.equal(response.status,200);
 const html=await response.text();
 assert.match(html,/Illustrative data/);
 assert.doesNotMatch(html,/name="action"/);
});

test('portal form submissions require a same-origin request',async()=>{
 const r=await fetch(base+'/api/portal',{method:'POST',headers:{origin:'https://example.invalid'},body:new URLSearchParams({action:'message'})});
 assert.equal(r.status,403);
});
