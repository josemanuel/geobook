import {execFileSync} from 'node:child_process';import {cpSync,mkdirSync,existsSync,readdirSync} from 'node:fs';import {join} from 'node:path';
const root=process.cwd(),tmp=join(root,'.vendor-install');
execFileSync('npm',['install','--prefix',tmp,'--no-save','--ignore-scripts','leaflet@1.9.4','pmtiles@3.2.1'],{stdio:'inherit'});
const leaflet=join(tmp,'node_modules/leaflet/dist');const pm=join(tmp,'node_modules/pmtiles/dist');
for(const f of ['leaflet.js','leaflet.css'])cpSync(join(leaflet,f),join(root,'vendor/leaflet',f));cpSync(join(leaflet,'images'),join(root,'vendor/leaflet/images'),{recursive:true});
const files=readdirSync(pm);const target=files.find(f=>f==='pmtiles.js')||files.find(f=>f.endsWith('.js')&&!f.endsWith('.min.js'));if(!target)throw Error('No se encontró el módulo PMTiles en '+pm);cpSync(join(pm,target),join(root,'vendor/pmtiles/pmtiles.js'));
console.log('Dependencias copiadas. Comprueba que pmtiles.js exporta PMTiles y FileSource.');
