const rad=Math.PI/180;
export function distanceMeters(a,b){const dLat=(b.latitude-a.latitude)*rad,dLon=(b.longitude-a.longitude)*rad;const q=Math.sin(dLat/2)**2+Math.cos(a.latitude*rad)*Math.cos(b.latitude*rad)*Math.sin(dLon/2)**2;return 6371000*2*Math.atan2(Math.sqrt(q),Math.sqrt(Math.max(0,1-q)));}
export class ProximityMonitor{
 constructor(pois,onEnter){this.pois=pois.filter(p=>p.enabled);this.onEnter=onEnter;this.states=new Map();}
 update(coords,now=Date.now()){
  if(!Number.isFinite(coords.latitude)||!Number.isFinite(coords.longitude))return;
  for(const p of this.pois){const d=distanceMeters(coords,p),state=this.states.get(p.id)||{inside:false,lastAlert:-Infinity};
   const accuracy=coords.accuracy;
   // No avisar si el error GPS es superior al radio del POI ni si supera 100 m.
   if(!Number.isFinite(accuracy)||accuracy>Math.min(p.alertRadius,100))continue;
   if(state.inside){if(d>p.alertRadius+Math.max(20,accuracy))state.inside=false;}
   else if(d<=p.alertRadius){state.inside=true;if(now-state.lastAlert>=p.alert.cooldownSeconds*1000){state.lastAlert=now;this.onEnter(p,Math.round(d));}}
   this.states.set(p.id,state);
  }
 }
}
