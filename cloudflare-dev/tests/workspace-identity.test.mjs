import test from 'node:test';import assert from 'node:assert/strict';
import {foreground,luminance,defaults} from '../company/theme-colors.mjs';
import {workspaceIdentity} from '../company/workspace-identity.mjs';
test('Free company colors retain readable foregrounds, including the middle-gray contrast gap',()=>{
 for(const color of ['#777777','#767676','#ffffff','#000000','#092b46','#00ccaa','#502145','#ffba45',...Array.from({length:256},(_,n)=>'#'+n.toString(16).padStart(2,'0').repeat(3))]){const a=luminance(color),b=luminance(foreground(color)),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert.ok(ratio>=4.5,color+' contrast '+ratio);}
});
test('Workspace identity clears tenant branding immediately and rejects stale responses and lost access',async()=>{
 const values=new Map(),root={dataset:{},classList:{add(){}},style:{setProperty:(key,value)=>values.set(key,value)}},header={querySelector:()=>null};let release,calls=0;
 const identity=workspaceIdentity({root,header,api:async path=>{calls++;if(path.endsWith('one'))return new Promise(resolve=>release=resolve);if(path.endsWith('denied'))throw Object.assign(Error('Sin acceso'),{status:403});return{applied:{title:'Empresa dos',colors:{...defaults,accent:'#00ccaa'},logoMediaId:null},canEdit:false};}});
 const slow=identity.sync('one');await identity.sync('two');release({applied:{title:'Empresa uno',colors:{...defaults,accent:'#ff0000'},logoMediaId:null}});await slow;assert.equal(identity.current.applied.title,'Empresa dos');assert.equal(values.get('--company-accent'),'#00ccaa');await identity.sync('two');assert.equal(calls,2);await identity.sync('denied');assert.equal(identity.current,null);assert.equal(values.get('--company-accent'),defaults.accent);
});
