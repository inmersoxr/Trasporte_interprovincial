import {can} from './access.mjs';
import {navIcon} from './navigation-icons.mjs';

export function workspaceFamilies(access){
 return [['home','Inicio'],['operation','Operación'],['fleet','Flota'],['people','Equipo'],['company','Gestión']].filter(([id])=>id==='home'||id==='company'||id==='operation'&&can(access,'trips.read')||id==='fleet'&&can(access,'fleet.read')||id==='people'&&(can(access,'drivers.write')||can(access,'team.manage')||can(access,'employees.read')));
}

export function businessFamily(page,section){
 if(page==='operations'&&section!=='sales')return'fleet';
 if(page==='team'&&section!=='payroll')return'people';
 return'company';
}

// Same company workspace, existing destinations; no additional role or app.
export function businessWorkspaceNavigation({operatorId,access,root}){
 const nav=document.createElement('nav');nav.id='workspaceNavigation';nav.setAttribute('aria-label','Espacio de operadora');
 for(const [id,label]of workspaceFamilies(access)){const a=document.createElement('a');a.dataset.family=id;a.href='/pilot/?'+new URLSearchParams({operator:operatorId,panel:id});a.innerHTML=navIcon(({operation:'live',people:'employees',company:'finance'})[id]||id)+'<span>'+label+'</span>';nav.append(a);}root.append(nav);
 return family=>{for(const a of nav.children)a.setAttribute('aria-current',a.dataset.family===family?'page':'false');};
}
