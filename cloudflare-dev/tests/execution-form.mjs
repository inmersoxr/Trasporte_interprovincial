import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
export async function confirmExecution(page,{start=false,evidence='',retry=false}={}){
 const dialog=page.getByRole('dialog',{name:start?'Preparar e iniciar viaje':'Finalizar viaje',exact:true});await dialog.waitFor();
 const input=dialog.locator('[name=km]'),km=Number(await input.getAttribute('min'))+10;await input.fill(String(km));if(start)await dialog.locator('[name=prepared]').check();
 if(evidence){const size=page.viewportSize();await mkdir(new URL('../../docs/evidence/execution-batch/',import.meta.url),{recursive:true});for(const width of [360,390,1280]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.equal(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth),true);if(width!==360)await page.screenshot({path:new URL('../../docs/evidence/execution-batch/'+evidence+'-'+width+'.png',import.meta.url).pathname});}await page.setViewportSize(size);}
 const submit=dialog.getByRole('button',{name:start?'Confirmar e iniciar':'Confirmar llegada',exact:true});
 if(retry){await page.route('**/standard-api/api/operations',route=>route.fulfill({status:503,json:{error:'Sin conexión de prueba. Reintenta con tus datos.'}}));await submit.click();await dialog.getByRole('alert').getByText('Sin conexión de prueba. Reintenta con tus datos.',{exact:true}).waitFor();assert.equal(await input.inputValue(),String(km));if(start)assert.equal(await dialog.locator('[name=prepared]').isChecked(),true);await page.unroute('**/standard-api/api/operations');}
 await submit.click();await dialog.waitFor({state:'hidden'});return km;
}
