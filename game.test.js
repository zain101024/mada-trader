'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const script=fs.readFileSync(__dirname+'/game.js','utf8');
function load(data=new Map()){
  const fields=new Map();
  const element=id=>{
    if(!fields.has(id))fields.set(id,{innerHTML:'',style:{},value:'',dataset:{},classList:{add(){},remove(){}},
      querySelectorAll:()=>[],insertAdjacentHTML(where,x){this.innerHTML=x+this.innerHTML;},
      showModal(){this.open=true;}, close(){this.open=false;},animate(){},scrollTo(){}});
    return fields.get(id);
  };
  const document={getElementById:element,querySelector:element,querySelectorAll:()=>[],body:null};
  const context=vm.createContext({document,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},
    btoa,atob,setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},clearInterval(){},scrollTo(){},window:{scrollTo(){}},matchMedia:()=>({matches:true})});
  const run=source=>vm.runInContext(source,context,{timeout:5000});
  run(script);
  return run;
}
test('No remote requests or embedded account sessions',()=>{
  assert.doesNotMatch(script,/\bfetch\(|new WebSocket|session:|\bXMLHttpRequest\b/);
});
test('Render every menu and market without missing local artwork',()=>{
  const run=load();
  assert.equal(run('cities.length'),10);
  for(let i=0;i<run('names.length');i++){
    run('go('+i+')');
    assert.doesNotMatch(run("$('main').innerHTML"),/src="undefined"|url\(undefined\)/);
  }
  assert.equal(run('covers.every(Boolean)'),true);
});
test('Working consumes energy, earns money and persists the new balance',()=>{
  const data=new Map(),run=load(data),cash=run('s.m');
  run('workShift()');
  assert.ok(run('s.m')>cash);assert.equal(run('s.e'),3);
  assert.equal(load(data)('s.m'),run('s.m'));
  run('endDay()');assert.equal(run('s.d'),2);assert.equal(run('s.e'),4);
});
test('Bank transfers conserve liquid assets',()=>{
  const run=load();run('bank(1000)');
  assert.equal(run('s.m+s.b'),6000);assert.equal(run('s.b'),1000);
  run('bank(-1500)');assert.equal(run('s.b'),1000);
});
