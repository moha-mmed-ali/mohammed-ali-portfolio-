(function(){
var U="https://fzonpddkldcrvohfpwmz.supabase.co",K="sb_publishable_oNb4GyWjms2PYbFJ882llw_ze4a0Nhz",done=false,res;
var prev=false;try{prev=new URLSearchParams(location.search).get("preview")==="1"}catch(e){}
var key=prev?"site_draft":"site",ck=prev?"mo_site_prev":"mo_site";
var bad=false;try{bad=sessionStorage.getItem("mo_bad")==="1"}catch(e){}
window.__live=new Promise(function(r){res=r});
function cache(){try{var c=JSON.parse(localStorage.getItem(ck));if(c&&typeof c==="object"&&!window.__site)window.__site=c}catch(e){}}
function fin(){if(done)return;done=true;res()}
window.addEventListener("error",function(){
 if(!window.__site)return;
 if(prev){if(!document.getElementById("mo-err")){var d=document.createElement("div");d.id="mo-err";d.style.cssText="position:fixed;top:0;left:0;right:0;z-index:99999;background:#b3261e;color:#fff;padding:12px;font:14px system-ui;text-align:center";d.textContent="المعاينة فيها خطأ في البيانات. ارجع للوحة التحكم وصحّح آخر تعديل.";document.body.appendChild(d)}return}
 try{if(sessionStorage.getItem("mo_bad")!=="1"){sessionStorage.setItem("mo_bad","1");location.reload()}}catch(e){}
});
if(bad){fin()}else{
 setTimeout(function(){cache();fin()},1500);
 try{fetch(U+"/rest/v1/site_content?select=value&key=eq."+key,{headers:{apikey:K}}).then(function(r){return r.ok?r.json():[]}).then(function(rows){
  if(rows&&rows[0]&&rows[0].value&&typeof rows[0].value==="object"){if(!done)window.__site=rows[0].value;try{localStorage.setItem(ck,JSON.stringify(rows[0].value))}catch(e){}}else if(!done)cache();
  fin()}).catch(function(){cache();fin()})}catch(e){cache();fin()}
}
})();
