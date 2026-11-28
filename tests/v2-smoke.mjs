// In-memory D1 stubs: route-level tests, not a live database or payment test.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {handle} from '../src/server.js';
const key='a'.repeat(32),id='TPN-ABCD1234';
const booking={id,type:'booking',status:'confirmed',name:'PRIVATE NAME',phone:'PRIVATE PHONE',accessHash:createHash('sha256').update(key).digest('hex'),roomName:'Standard',qty:1,checkin:'2026-12-01',checkout:'2026-12-02',nights:1,total:900,deposit:{status:'paid'}};
const docs={'site/content':{name:'Hotel'},'rooms/standard':{price:900,maxGuests:2,units:10,active:true}};
const DB={prepare(sql){return {bind(...args){return {...this,args}},async first(){if(sql.includes('login_attempts'))return null;if(sql.includes('json_each'))return this.args[0]===id?{value:JSON.stringify(booking)}:null;if(sql.includes('SELECT data FROM docs'))return docs[this.args[0]]?{data:JSON.stringify(docs[this.args[0]])}:null;return null},async run(){return {success:true}},async all(){return {results:[]}}}}};
async function req(path,body,method='POST'){const r=await handle({request:new Request('https://hotel.test/api/'+path,{method,headers:{'x-requested-with':'thepnakorn','content-type':'application/json'},body:method==='GET'?undefined:JSON.stringify(body)}),env:{DB}});return {status:r.status,data:await r.json()}}
let r=await req('bookings/lookup',{id,key});assert.equal(r.status,200);assert.equal(r.data.depositStatus,'paid');assert.equal(r.data.name,undefined);assert.equal(r.data.phone,undefined);assert.equal(r.data.accessHash,undefined);
r=await req('bookings/lookup',{id,key:'b'.repeat(32)});assert.equal(r.status,404);
r=await req('bookings/lookup',{id:'TPN-NOPE',key});assert.equal(r.status,404);
r=await req('doc?path=inventory%2F101',{status:'ready'},'PUT');assert.equal(r.status,401);
r=await req('doc?path=events%2FTEST',{stage:'confirmed'},'PUT');assert.equal(r.status,401);
const d=new Date(Date.now()+86400000).toISOString().slice(0,10),e=new Date(Date.now()+172800000).toISOString().slice(0,10);
r=await req('bookings',{name:'Test',phone:'0812345678',type:'booking',roomId:'standard',checkin:d,checkout:e,qty:1,guests:3});assert.equal(r.status,400);assert.match(r.data.error,/ความจุ/);
console.log('PASS: private lookup, redaction, incorrect key, unknown booking, unauthorized room/event write, server capacity check');
