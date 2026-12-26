export async function makeRasterLayer(file){
 const mod=await import('../vendor/pmtiles/pmtiles.js');
 const {PMTiles,FileSource}=mod;
 if(!PMTiles||!FileSource)throw Error('La biblioteca PMTiles instalada no exporta PMTiles y FileSource; revisa vendor/pmtiles/pmtiles.js.');
 const archive=new PMTiles(new FileSource(file));const header=await archive.getHeader();const meta=await archive.getMetadata();
 const format=String(meta?.format||'').toLowerCase();
 if(format && !['png','jpg','jpeg','webp'].includes(format))throw Error('Este PMTiles contiene teselas vectoriales. La fase A admite archivos raster PNG/JPEG/WebP.');
 const layer=L.GridLayer.extend({createTile(coords,done){const img=document.createElement('img');img.alt='';img.width=256;img.height=256;img.style.width='256px';img.style.height='256px';img.decoding='async';let url=null;let finished=false;const finish=(err)=>{if(finished)return;finished=true;done(err||null,img)};
 archive.getZxy(coords.z,coords.x,coords.y).then(tile=>{if(!tile){finish(null);return;}const type=format==='jpg'||format==='jpeg'?'image/jpeg':format==='webp'?'image/webp':'image/png';url=URL.createObjectURL(new Blob([tile.data],{type}));img.onload=()=>{URL.revokeObjectURL(url);finish(null)};img.onerror=()=>{URL.revokeObjectURL(url);finish(Error('Tesela inválida'))};img.src=url;}).catch(finish);return img;}});
 return {layer:new layer({minZoom:header.minZoom,maxNativeZoom:header.maxZoom,maxZoom:Math.max(header.maxZoom,19),tileSize:256,noWrap:true}),header,meta};
}
