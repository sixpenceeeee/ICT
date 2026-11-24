const E=[90,81,95,55,37,49,53,112,6,3,30];
const D=a=>String.fromCharCode(...a.map((c,i)=>c^((i*7+45)&127)));
const H=D(E),h=location.hostname;
const B=h===H||h.endsWith("."+H)||h==="localhost"||h==="127.0.0.1"?"":"https://"+H;
if(!globalThis.crypto||!crypto.subtle)throw new Error("需要在 https 页面中打开");
const [blob,info]=await Promise.all([
fetch("/assets/Page-DoPPtRAm.enc").then(r=>{if(!r.ok)throw new Error("lab "+r.status);return r.arrayBuffer()}),
fetch(B+"/api/v1/lab-key/Page-DoPPtRAm",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("key "+r.status);return r.json()})]);
const raw=new Uint8Array(blob);
const key=await crypto.subtle.importKey("raw",Uint8Array.from(atob(info.key),c=>c.charCodeAt(0)),"AES-GCM",false,["decrypt"]);
const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:raw.subarray(0,12)},key,raw.subarray(12));
const code=new TextDecoder().decode(plain).replaceAll("@@WLB@@",location.origin);
const mod=await import(/* @vite-ignore */URL.createObjectURL(new Blob([code],{type:"text/javascript"})));
export default mod.default;
