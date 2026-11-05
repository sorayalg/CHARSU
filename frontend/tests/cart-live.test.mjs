import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../../static/js/cart-live.js', import.meta.url), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));
const response = (quantity, subtotal, status=200, message='Added') => ({
 ok:status===200, status, headers:{get:()=> 'application/json'},
 json:async()=>({ok:status===200,message,cart:{quantity,subtotal,currency:'USD'}}),
});

function setup() {
 const handlers = new Map();
 const calls = [];
 const notifications = [];
 const count = {textContent:'0',hidden:true};
 const subtotal = {dataset:{amount:'0.00'},textContent:'$0.00'};
 const summary = {dataset:{quantity:'0'},setAttribute(name,value){this[name]=value;}};
 class Form {
  constructor(name='notebook') {
   this.action = `/cart/add/${name}/`;
   this.fields = {quantity:'1',csrfmiddlewaretoken:'csrf-token'};
   this.attributes = {};
   this.buttons = [{disabled:false}];
   this.marked = true;
  }
  matches(selector) { return selector==='[data-cart-add]' && this.marked; }
  getAttribute(name) { return this.attributes[name]; }
  setAttribute(name,value) { this.attributes[name]=value; }
  removeAttribute(name) { delete this.attributes[name]; }
  querySelectorAll() { return this.buttons; }
  closest() { return null; }
 }
 class Payload { constructor(form){this.fields={...form.fields};} }
 class CustomEvent { constructor(type,options){this.type=type;this.detail=options.detail;} }
 const elements = {'[data-cart-summary]':[summary], '[data-cart-subtotal]':[subtotal], '[data-cart-count]':[count]};
 const document = {
  documentElement:{lang:'en',dataset:{}},
  baseURI:'http://localhost/shop/',
  querySelector:selector=>elements[selector]?.[0],
  querySelectorAll:selector=>elements[selector] || [],
  addEventListener(type,handler){handlers.set(type,handler);},
  dispatchEvent(event){
   if(event.type==='site:notify') notifications.push(event.detail);
   handlers.get(event.type)?.(event);
  },
 };
 const fetch = (url,options) => new Promise((resolve,reject)=>calls.push({url,options,resolve,reject}));
 runInNewContext(source, {window:{fetch,FormData:Payload,location:{origin:'http://localhost'}},fetch,FormData:Payload,HTMLFormElement:Form,document,CustomEvent,Intl,URL});
 function submit(form) {
  let prevented=false;
  document.dispatchEvent({type:'submit',target:form,preventDefault(){prevented=true;}});
  assert.equal(prevented,true,'submission stays on the current page');
 }
 return {Form,submit,calls,count,subtotal,summary,notifications};
}

test('serializes different product submissions and updates totals from each server response', async()=>{
 const app=setup();
 const first=new app.Form();
 const second=new app.Form('pen');
 app.submit(first);
 app.submit(first); // A repeated click while this form is pending is ignored.
 app.submit(second);
 await flush();
 assert.equal(app.calls.length,1);
 assert.equal(first.buttons[0].disabled,true);
 assert.equal(second.buttons[0].disabled,true);
 assert.equal(app.calls[0].options.body.fields.csrfmiddlewaretoken,'csrf-token');
 assert.equal(app.calls[0].options.headers.Accept,'application/json');
 app.calls[0].resolve(response(1,'12.50'));
 await flush();
 assert.equal(app.calls.length,2);
 assert.equal(app.count.textContent,'1');
 assert.equal(app.subtotal.textContent,'$12.50');
 assert.equal(first.buttons[0].disabled,false);
 app.calls[1].resolve(response(2,'12.60'));
 await flush();
 assert.equal(app.count.textContent,'2');
 assert.equal(app.count.hidden,false);
 assert.equal(app.subtotal.textContent,'$12.60');
 assert.equal(second.buttons[0].disabled,false);
 assert.equal(app.notifications.length,2);
});

test('old cached product cards without the new marker still add without navigating', async()=>{
 const app=setup();
 const form=new app.Form();
 form.marked=false;
 app.submit(form);
 await flush();
 assert.equal(app.calls.length,1);
 app.calls[0].resolve(response(1,'12.50'));
 await flush();
 assert.equal(app.count.textContent,'1');
 assert.equal(app.subtotal.textContent,'$12.50');
});

test('a stock rejection keeps authoritative totals and restores the add button', async()=>{
 const app=setup();
 const form=new app.Form();
 app.submit(form);
 await flush();
 app.calls[0].resolve(response(3,'37.50',409,'Not enough stock'));
 await flush();
 assert.equal(app.count.textContent,'3');
 assert.equal(app.subtotal.textContent,'$37.50');
 assert.equal(app.notifications[0].level,'error');
 assert.equal(app.notifications[0].message,'Not enough stock');
 assert.equal(form.buttons[0].disabled,false);
 assert.equal(form.getAttribute('aria-busy'),undefined);
});

test('a network failure does not retry the mutation or block later additions', async()=>{
 const app=setup();
 const first=new app.Form();
 const second=new app.Form('pen');
 app.submit(first);
 app.submit(second);
 await flush();
 app.calls[0].reject(new TypeError('Network failed'));
 await flush();
 assert.equal(app.calls.length,2);
 assert.equal(app.count.textContent,'0');
 assert.equal(app.notifications[0].level,'error');
 assert.match(app.notifications[0].message,/Check your cart/);
 app.calls[1].resolve(response(1,'0.10'));
 await flush();
 assert.equal(app.subtotal.textContent,'$0.10');
 assert.equal(app.calls.length,2);
 assert.equal(first.buttons[0].disabled,false);
 assert.equal(second.buttons[0].disabled,false);
});

test('an expired CSRF session shows a useful message without changing cart totals', async()=>{
 const app=setup();
 const form=new app.Form();
 app.submit(form);
 await flush();
 app.calls[0].resolve({status:403});
 await flush();
 assert.equal(app.count.textContent,'0');
 assert.match(app.notifications[0].message,/session has expired/);
 assert.equal(form.buttons[0].disabled,false);
});

test('cart-page increase and decrease routes are intercepted without a page submission', async()=>{
 const app=setup();
 for (const [index,operation] of ['increase','decrease','remove'].entries()) {
  const form=new app.Form();
  form.marked=false;
  form.action=`/cart/${operation}/notebook/`;
  app.submit(form);
  await flush();
  assert.equal(app.calls.length,index+1);
  assert.equal(app.calls[index].options.headers.Accept,'application/json');
  app.calls[index].resolve(response(operation==='remove'?0:2,operation==='remove'?'0.00':'25.00'));
  await flush();
  assert.equal(form.buttons[0].disabled,false);
  assert.equal(app.notifications[index].title,'Cart updated');
 }
 assert.equal(app.count.hidden,true);
 assert.equal(app.subtotal.textContent,'$0.00');
});
