// Optional envelope preserves older clients without inventing readings or preparation.
// Both current operator interfaces explicitly collect a reading or a reason.
export function executionInput(body,action,integer,failure){
 if(body.execution===undefined)return{km:null,note:null,prepared:false};
 const e=body.execution;if(!e||typeof e!=='object'||Array.isArray(e))throw failure('Registro de ejecución no válido');
 if(action==='start'&&e.prepared!==true)throw failure('Confirma el vehículo y su preparación antes de iniciar');
 const km=e.odometerKm===null||e.odometerKm===undefined?null:integer(e.odometerKm,0,10000000,'Kilometraje');
 const note=typeof e.unavailableReason==='string'?e.unavailableReason.trim():'';
 if(km===null&&(note.length<5||note.length>240))throw failure('Registra el kilometraje o explica por qué no se puede leer (5–240 caracteres)');
 if(km!==null&&note)throw failure('Elige una lectura o un motivo de indisponibilidad');
 return{km,note:note||null,prepared:action==='start'};
}
export function odometerStatement(db,stmt,vehicle,km,guard='1',args=[]){
 return stmt(db,`INSERT INTO premium_vehicle_profiles(vehicle_id,odometer_km) SELECT ?,? WHERE ${guard} ON CONFLICT(vehicle_id) DO UPDATE SET odometer_km=excluded.odometer_km,updated_at=CURRENT_TIMESTAMP`,[vehicle,km,...args]);
}
export function executionError(error,failure){
 const message=String(error.message);
 if(message.includes('organization_permission_changed'))return failure('Tu acceso cambió antes de guardar. Actualiza tu sesión.',403);
 if(message.includes('execution_vehicle_changed'))return failure('El vehículo de este servicio cambió. Revisa la salida antes de iniciar.',409);
 if(message.includes('odometer_decrease'))return failure('El kilometraje no puede ser menor al último registro de la unidad. Revisa la lectura.',409);
 return error;
}
