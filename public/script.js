// Artloom front-end
const T={
en:{tag:"Handmade crafts, straight from local artisans",browse:"Browse crafts",join:"For artisans",admin:"Admin",
search:"Search by name or product",allCrafts:"All crafts",allRegions:"All regions",none:"No artisans match these filters. Try a different craft or region.",
by:"Products",enq:"Send enquiry",name:"Your name",contact:"Your phone or email",msg:"Message",type:"Request type",qEnq:"Just an enquiry",qOrd:"I want to order",
send:"Send to artisan",sent:"Sent. The artisan will contact you directly.",close:"Close",craft:"Craft",region:"Region",phone:"Phone",bio:"About you",
prodName:"Main product",price:"Price (₹)",photo:"Product photo",reg:"Register as artisan",regDone:"Registered. Your profile will appear after admin verification.",
pin:"Admin PIN",login:"Open admin panel",wrong:"Wrong PIN.",pending:"Pending",verified:"Verified",verify:"Verify",remove:"Remove",enqs:"Enquiries received",
noEnq:"No enquiries yet.",pendList:"Artisan profiles",demo:"Demo PIN: 1234. Replace with real login in the full version.",need:"Please fill the required fields.",contactArt:"Contact"},
kn:{tag:"ಸ್ಥಳೀಯ ಕುಶಲಕರ್ಮಿಗಳಿಂದ ನೇರವಾಗಿ ಕೈಯಿಂದ ಮಾಡಿದ ಕರಕುಶಲ ವಸ್ತುಗಳು",browse:"ಕರಕುಶಲ ನೋಡಿ",join:"ಕುಶಲಕರ್ಮಿಗಳಿಗಾಗಿ",admin:"ನಿರ್ವಾಹಕ",
search:"ಹೆಸರು ಅಥವಾ ಉತ್ಪನ್ನದಿಂದ ಹುಡುಕಿ",allCrafts:"ಎಲ್ಲಾ ಕರಕುಶಲಗಳು",allRegions:"ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು",none:"ಯಾವುದೇ ಕುಶಲಕರ್ಮಿ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಕರಕುಶಲ ಅಥವಾ ಪ್ರದೇಶ ಆರಿಸಿ.",
by:"ಉತ್ಪನ್ನಗಳು",enq:"ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",name:"ನಿಮ್ಮ ಹೆಸರು",contact:"ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ ಇಮೇಲ್",msg:"ಸಂದೇಶ",type:"ವಿನಂತಿಯ ಪ್ರಕಾರ",qEnq:"ಕೇವಲ ವಿಚಾರಣೆ",qOrd:"ನಾನು ಆರ್ಡರ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ",
send:"ಕುಶಲಕರ್ಮಿಗೆ ಕಳುಹಿಸಿ",sent:"ಕಳುಹಿಸಲಾಗಿದೆ. ಕುಶಲಕರ್ಮಿ ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.",close:"ಮುಚ್ಚಿ",craft:"ಕರಕುಶಲ",region:"ಪ್ರದೇಶ",phone:"ಫೋನ್",bio:"ನಿಮ್ಮ ಬಗ್ಗೆ",
prodName:"ಮುಖ್ಯ ಉತ್ಪನ್ನ",price:"ಬೆಲೆ (₹)",photo:"ಉತ್ಪನ್ನದ ಫೋಟೋ",reg:"ಕುಶಲಕರ್ಮಿಯಾಗಿ ನೋಂದಾಯಿಸಿ",regDone:"ನೋಂದಣಿ ಆಗಿದೆ. ನಿರ್ವಾಹಕರ ಪರಿಶೀಲನೆಯ ನಂತರ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಕಾಣಿಸುತ್ತದೆ.",
pin:"ನಿರ್ವಾಹಕ ಪಿನ್",login:"ನಿರ್ವಾಹಕ ಪ್ಯಾನಲ್ ತೆರೆಯಿರಿ",wrong:"ತಪ್ಪಾದ ಪಿನ್.",pending:"ಬಾಕಿ",verified:"ಪರಿಶೀಲಿತ",verify:"ಪರಿಶೀಲಿಸಿ",remove:"ತೆಗೆದುಹಾಕಿ",enqs:"ಬಂದ ವಿಚಾರಣೆಗಳು",
noEnq:"ಇನ್ನೂ ಯಾವುದೇ ವಿಚಾರಣೆ ಇಲ್ಲ.",pendList:"ಕುಶಲಕರ್ಮಿ ಪ್ರೊಫೈಲ್‌ಗಳು",demo:"ಡೆಮೊ ಪಿನ್: 1234. ಪೂರ್ಣ ಆವೃತ್ತಿಯಲ್ಲಿ ನಿಜವಾದ ಲಾಗಿನ್ ಬಳಸಿ.",need:"ದಯವಿಟ್ಟು ಅಗತ್ಯ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",contactArt:"ಸಂಪರ್ಕ"},
hi:{tag:"स्थानीय कारीगरों से सीधे हस्तनिर्मित शिल्प",browse:"शिल्प देखें",join:"कारीगरों के लिए",admin:"एडमिन",
search:"नाम या उत्पाद से खोजें",allCrafts:"सभी शिल्प",allRegions:"सभी क्षेत्र",none:"कोई कारीगर नहीं मिला। दूसरा शिल्प या क्षेत्र चुनें।",
by:"उत्पाद",enq:"पूछताछ भेजें",name:"आपका नाम",contact:"आपका फ़ोन या ईमेल",msg:"संदेश",type:"अनुरोध का प्रकार",qEnq:"सिर्फ़ पूछताछ",qOrd:"मैं ऑर्डर करना चाहता हूँ",
send:"कारीगर को भेजें",sent:"भेज दिया गया। कारीगर आपसे सीधे संपर्क करेंगे।",close:"बंद करें",craft:"शिल्प",region:"क्षेत्र",phone:"फ़ोन",bio:"अपने बारे में",
prodName:"मुख्य उत्पाद",price:"कीमत (₹)",photo:"उत्पाद की फ़ोटो",reg:"कारीगर के रूप में पंजीकरण करें",regDone:"पंजीकरण हो गया। एडमिन की जाँच के बाद आपकी प्रोफ़ाइल दिखेगी।",
pin:"एडमिन पिन",login:"एडमिन पैनल खोलें",wrong:"गलत पिन।",pending:"प्रतीक्षित",verified:"सत्यापित",verify:"सत्यापित करें",remove:"हटाएँ",enqs:"प्राप्त पूछताछ",
noEnq:"अभी कोई पूछताछ नहीं।",pendList:"कारीगर प्रोफ़ाइल",demo:"डेमो पिन: 1234। पूरे संस्करण में असली लॉगिन लगाएँ।",need:"कृपया ज़रूरी जानकारी भरें।",contactArt:"संपर्क"}
};

// ---------- Helpers ----------
const $=id=>document.getElementById(id);
let lang="en";
try{lang=localStorage.getItem("ac_lang")||"en"}catch(e){}
const t=k=>(T[lang]&&T[lang][k])||T.en[k]||k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),3000)}

// ---------- State ----------
let tab="browse", pin=null, F={q:"",craft:"",region:""};
let list=[], adminList=[], adminEnq=[];

// ---------- API (talks to server.js, which stores data in db.json) ----------
async function api(path,opt={}){
 const h={"Content-Type":"application/json"};
 if(pin)h["x-admin-pin"]=pin;
 const r=await fetch("/api"+path,{...opt,headers:h});
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(d.error||"Something went wrong");
 return d;
}
async function go(k){
 tab=k;
 try{
  if(k==="browse")list=await api("/artisans");
  if(k==="admin"&&pin){[adminList,adminEnq]=await Promise.all([api("/admin/artisans"),api("/admin/enquiries")])}
 }catch(e){toast(e.message)}
 render();
}

// ---------- Views ----------
function ph(a){return `<div class="ph" style="background-color:${esc(a.color)}${a.photo?`;background-image:url(${a.photo})`:""}">${a.photo?"":esc(a.emoji||"🧶")}</div>`}
function chrome(){
 $("tag").textContent=t("tag");$("langSel").value=lang;document.documentElement.lang=lang;
 $("tabs").innerHTML=["browse","join","admin"].map(k=>`<button role="tab" data-t="${k}" aria-selected="${tab===k}">${t(k)}</button>`).join("");
}
function render(){chrome();$("main").innerHTML=tab==="browse"?browse():tab==="join"?join():adminView();bind()}
function opts(arr,all,sel){return `<option value="">${all}</option>`+arr.map(x=>`<option ${x===sel?"selected":""}>${esc(x)}</option>`).join("")}
function browse(){
 const crafts=[...new Set(list.map(a=>a.craft))],regions=[...new Set(list.map(a=>a.region))],q=F.q.toLowerCase();
 const res=list.filter(a=>(!F.craft||a.craft===F.craft)&&(!F.region||a.region===F.region)&&
  (!q||(a.name+a.craft+a.products.map(p=>p.n).join(" ")).toLowerCase().includes(q)));
 return `<div class="filters"><input id="fq" type="search" placeholder="${t("search")}" value="${esc(F.q)}" aria-label="${t("search")}">
 <select id="fc" aria-label="${t("craft")}">${opts(crafts,t("allCrafts"),F.craft)}</select>
 <select id="fr" aria-label="${t("region")}">${opts(regions,t("allRegions"),F.region)}</select></div>
 ${res.length?`<div class="grid">${res.map(a=>`<button class="card" data-open="${a.id}">${ph(a)}<div class="b"><h3>${esc(a.name)}</h3><span class="tag">${esc(a.craft)} · ${esc(a.region)}</span></div></button>`).join("")}</div>`:`<p class="empty">${t("none")}</p>`}`;
}
function join(){return `<div class="panel"><h2>${t("reg")}</h2>
 <label>${t("name")} *</label><input id="rn">
 <label>${t("craft")} *</label><input id="rc" placeholder="e.g. Weaving">
 <label>${t("region")} *</label><input id="rr">
 <label>${t("phone")} *</label><input id="rp" type="tel">
 <label>${t("bio")}</label><textarea id="rb" rows="3"></textarea>
 <label>${t("prodName")}</label><input id="rpn"><label>${t("price")}</label><input id="rpp" type="number" min="0">
 <label>${t("photo")}</label><input id="rph" type="file" accept="image/*">
 <p><button class="btn" id="regBtn">${t("reg")}</button></p></div>`}
function adminView(){
 if(!pin)return `<div class="panel"><h2>${t("admin")}</h2><label>${t("pin")}</label><input id="pin" type="password" inputmode="numeric"><p><button class="btn" id="pinBtn">${t("login")}</button></p></div>`;
 return `<div class="panel"><h2>${t("pendList")}</h2>${adminList.map(a=>`<div class="row"><div><strong>${esc(a.name)}</strong> <span class="tag">${esc(a.craft)} · ${esc(a.region)}</span><span class="badge ${a.verified?"":"pend"}">${a.verified?t("verified"):t("pending")}</span></div><div>${a.verified?"":`<button class="btn" data-ver="${a.id}">${t("verify")}</button> `}<button class="btn bad" data-del="${a.id}">${t("remove")}</button></div></div>`).join("")}</div>
 <div class="panel"><h2>${t("enqs")}</h2>${adminEnq.length?adminEnq.map(e=>`<div class="row"><div><strong>${esc(e.from)}</strong> → ${esc(e.to)} <span class="badge">${esc(e.type)}</span><br>${esc(e.msg)}<br><span class="tag">${esc(e.contact)}</span></div></div>`).join(""):`<p class="empty">${t("noEnq")}</p>`}</div>`;
}
function openProfile(id){
 const a=list.find(x=>x.id==id);if(!a)return;
 $("dlgBody").innerHTML=`${ph(a)}<h2 style="margin-top:12px">${esc(a.name)}</h2><p class="tag">${esc(a.craft)} · ${esc(a.region)} · ${t("contactArt")}: ${esc(a.phone)}</p><p>${esc(a.bio)}</p>
 <h3>${t("by")}</h3>${a.products.map(p=>`<div class="prod"><span>${esc(p.n)}</span><strong>₹${esc(p.p)}</strong></div>`).join("")}
 <h3 style="margin-top:16px">${t("enq")}</h3>
 <label>${t("name")}</label><input id="en"><label>${t("contact")}</label><input id="ec">
 <label>${t("type")}</label><select id="et"><option value="enquiry">${t("qEnq")}</option><option value="order">${t("qOrd")}</option></select>
 <label>${t("msg")}</label><textarea id="em" rows="3"></textarea>
 <p><button class="btn" id="sendEnq">${t("send")}</button> <button class="btn alt" id="closeDlg">${t("close")}</button></p>`;
 $("dlg").showModal();
 $("closeDlg").onclick=()=>$("dlg").close();
 $("sendEnq").onclick=async()=>{
  const from=$("en").value.trim(),contact=$("ec").value.trim(),msg=$("em").value.trim();
  if(!from||!contact||!msg)return toast(t("need"));
  try{await api("/enquiries",{method:"POST",body:JSON.stringify({artisanId:a.id,from,contact,msg,type:$("et").value})});$("dlg").close();toast(t("sent"))}
  catch(e){toast(e.message)}
 };
}
// shrink photo before upload so the database stays small
function shrink(file){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,500/im.width),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);r(c.toDataURL("image/jpeg",.7))};im.onerror=()=>r(null);im.src=fr.result};fr.onerror=()=>r(null);fr.readAsDataURL(file)})}

function bind(){
 if($("fq")){
  $("fq").oninput=e=>{F.q=e.target.value;const p=e.target.selectionStart;render();$("fq").focus();$("fq").setSelectionRange(p,p)};
  $("fc").onchange=e=>{F.craft=e.target.value;render()};
  $("fr").onchange=e=>{F.region=e.target.value;render()};
 }
 document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openProfile(b.dataset.open));
 document.querySelectorAll("[data-ver]").forEach(b=>b.onclick=async()=>{try{await api(`/admin/artisans/${b.dataset.ver}/verify`,{method:"PATCH"});go("admin")}catch(e){toast(e.message)}});
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{try{await api(`/admin/artisans/${b.dataset.del}`,{method:"DELETE"});go("admin")}catch(e){toast(e.message)}});
 if($("pinBtn"))$("pinBtn").onclick=async()=>{
  pin=$("pin").value;
  try{await api("/admin/login",{method:"POST",body:JSON.stringify({pin})});go("admin")}
  catch(e){pin=null;toast(t("wrong"))}
 };
 if($("regBtn"))$("regBtn").onclick=async()=>{
  const body={name:$("rn").value.trim(),craft:$("rc").value.trim(),region:$("rr").value.trim(),phone:$("rp").value.trim(),
   bio:$("rb").value.trim(),productName:$("rpn").value.trim(),price:$("rpp").value};
  if(!body.name||!body.craft||!body.region||!body.phone)return toast(t("need"));
  const f=$("rph").files[0];if(f)body.photo=await shrink(f);
  try{await api("/artisans",{method:"POST",body:JSON.stringify(body)});toast(t("regDone"));go("browse")}
  catch(e){toast(e.message)}
 };
}
$("tabs").onclick=e=>{const k=e.target.dataset.t;if(k)go(k)};
$("langSel").onchange=e=>{lang=e.target.value;try{localStorage.setItem("ac_lang",lang)}catch(x){}render()};
go("browse");