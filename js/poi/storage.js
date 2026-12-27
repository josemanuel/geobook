const NAME='geobook-db',VERSION=1;
export function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open(NAME,VERSION);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('userPois')){const s=d.createObjectStore('userPois',{keyPath:'id'});s.createIndex('origin','origin');s.createIndex('updatedAt','updatedAt')}if(!d.objectStoreNames.contains('poiPreferences'))d.createObjectStore('poiPreferences',{keyPath:'poiId'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Base de datos bloqueada por otra pestaña'))})}
async function transact(store,mode,fn){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction(store,mode),s=t.objectStore(store);let result;t.oncomplete=()=>{d.close();resolve(result)};t.onerror=()=>{d.close();reject(t.error)};t.onabort=()=>{d.close();reject(t.error||Error('Operación cancelada'))};try{const r=fn(s);r.onsuccess=()=>{result=r.result};r.onerror=()=>{}}catch(e){t.abort();reject(e)}})}
export const getUserPois=()=>transact('userPois','readonly',s=>s.getAll());
export const putUserPOI=p=>transact('userPois','readwrite',s=>s.put(p));
export const deleteUserPOI=id=>transact('userPois','readwrite',s=>s.delete(id));
export const getPreferences=()=>transact('poiPreferences','readonly',s=>s.getAll());
export const putPreference=p=>transact('poiPreferences','readwrite',s=>s.put(p));
