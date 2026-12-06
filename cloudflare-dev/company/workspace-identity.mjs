import {applyTheme,defaults} from './theme-colors.mjs';
// Company identity is published configuration, never a draft or a permission source.
export function workspaceIdentity({root,api,header}){
 let operator=null,current=null,nextRefresh=0,request=0,pending=null;
 root.classList.add('operator-workspace');
 function reset(){applyTheme(root,defaults);header.querySelector('[data-company-logo]')?.remove();current=null;}
 function present(data,op){applyTheme(root,data.applied.colors);let logo=header.querySelector('[data-company-logo]');if(!data.applied.logoMediaId){logo?.remove();return;}if(!logo){logo=document.createElement('img');logo.dataset.companyLogo='true';logo.className='workspace-company-logo';logo.alt='Logotipo de la empresa';header.querySelector('h1').before(logo);}logo.src=(data.canEdit?'/standard-api/api/operator-public-media/'+encodeURIComponent(data.applied.logoMediaId)+'?operatorId='+encodeURIComponent(op):'/standard-api/api/miniapps/'+encodeURIComponent(op)+'/media/'+encodeURIComponent(data.applied.logoMediaId));}
 async function sync(op,{force=false}={}){if(operator!==op){operator=op;request++;pending=null;nextRefresh=0;reset();}if(!force&&pending)return pending;if(!force&&Date.now()<nextRefresh)return;const n=++request;pending=(async()=>{try{const data=await api('/api/company-identity?operatorId='+encodeURIComponent(op));if(n!==request||operator!==op)return;current=data;present(data,op);nextRefresh=Date.now()+60000;}catch(e){if(n!==request)return;if(e.status===401||e.status===403){reset();nextRefresh=Date.now()+15000;}else nextRefresh=Date.now()+10000;}finally{if(n===request)pending=null;}})();return pending;}
 return{sync,get current(){return current;}};
}
