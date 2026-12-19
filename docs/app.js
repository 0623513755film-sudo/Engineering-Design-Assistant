(() => {
const owner="0623513755film-sudo", repo="Engineering-Design-Assistant";
const api="https://api.github.com/repos/"+owner+"/"+repo;
const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();
const size=n=>{if(!n)return "";let u=["B","KB","MB","GB"],i=0;while(n>=1024&&i<u.length-1){n/=1024;i++}return n.toFixed(i>=2?1:0)+" "+u[i]};
const date=s=>s?new Date(s).toLocaleDateString("th-TH",{year:"numeric",month:"short",day:"numeric"}):"";
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function init(){
try{
const res=await fetch(api+"/releases?per_page=10",{headers:{"Accept":"application/vnd.github+json"}});
if(!res.ok)throw new Error("GitHub API ไม่สามารถอ่าน Release ได้ ("+res.status+")");
const releases=await res.json();
if(!Array.isArray(releases)||!releases.length)throw new Error("ยังไม่มี Release ที่เผยแพร่");
const latest=releases.find(r=>!r.draft&&!r.prerelease)||releases[0];
const assets=latest.assets||[];
const asset=assets.find(a=>a.name==="Engineering.Design.Assistant.Setup.exe")||assets.find(a=>/\.exe$/i.test(a.name));
$("version").textContent=latest.tag_name||latest.name||"Latest";
$("size").textContent=asset?size(asset.size):"";
$("release-link").href=latest.html_url;
if(asset){
$("download-button").href=asset.browser_download_url;
$("download-button").textContent="ดาวน์โหลดตัวติดตั้ง (.exe) ↓";
$("status").textContent="เวอร์ชัน "+(latest.tag_name||latest.name)+" • "+date(latest.published_at)+" • "+size(asset.size);
}else{
$("download-button").href=latest.html_url;
$("download-button").textContent="เปิดหน้า Release เพื่อดาวน์โหลด ↗";
$("status").textContent="ไม่พบไฟล์ .exe ใน Release ล่าสุด";
}
$("release-list").innerHTML=releases.map(r=>'<article class="release-item"><div><b>'+esc(r.tag_name||r.name)+'</b><p>'+esc(date(r.published_at))+(r.body?" • "+esc(r.body.slice(0,220)):"")+'</p></div><a href="'+esc(r.html_url)+'" target="_blank" rel="noopener">รายละเอียด Release ↗</a></article>').join("");
}catch(e){
$("version").textContent="ตรวจสอบเวอร์ชันไม่สำเร็จ";
$("status").textContent=e.message;
$("release-list").innerHTML='<p class="loading">'+esc(e.message)+'</p>';
$("release-link").href="https://github.com/"+owner+"/"+repo+"/releases";
}
}
init();
})();