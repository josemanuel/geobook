export function startGPS(onPosition,onError){if(!('geolocation' in navigator)){onError({code:0,message:'Geolocalización no disponible'});return null;}return navigator.geolocation.watchPosition(onPosition,onError,{enableHighAccuracy:true,maximumAge:1000,timeout:20000});}
export function formatHeading(n){if(n==null||!Number.isFinite(n))return '—';return `${Math.round(n)}°`;}
export function formatSpeed(n){if(n==null||!Number.isFinite(n))return '—';return `${(n*3.6).toFixed(1)} km/h`;}
export function formatAccuracy(n){return Number.isFinite(n)?`±${Math.round(n)} m`:'—';}
