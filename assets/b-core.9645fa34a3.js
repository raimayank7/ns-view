/* core.js */
try{(function(){"use strict";var r=window.NS=window.NS||{};r.startQuery=location.search,r.$=function(e,t){return(t||document).querySelector(e)},r.$$=function(e,t){return Array.prototype.slice.call((t||document).querySelectorAll(e))},r.esc=function(e){return String(e??"").replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},r.el=function(e,t,n){var a=document.createElement(e);return t&&Object.keys(t).forEach(function(o){t[o]!=null&&a.setAttribute(o,t[o])}),n!=null&&(a.innerHTML=n),a},r.STATES=[["01","Jammu and Kashmir"],["02","Himachal Pradesh"],["03","Punjab"],["04","Chandigarh"],["05","Uttarakhand"],["06","Haryana"],["07","Delhi"],["08","Rajasthan"],["09","Uttar Pradesh"],["10","Bihar"],["11","Sikkim"],["12","Arunachal Pradesh"],["13","Nagaland"],["14","Manipur"],["15","Mizoram"],["16","Tripura"],["17","Meghalaya"],["18","Assam"],["19","West Bengal"],["20","Jharkhand"],["21","Odisha"],["22","Chhattisgarh"],["23","Madhya Pradesh"],["24","Gujarat"],["26","Dadra and Nagar Haveli and Daman and Diu"],["27","Maharashtra"],["29","Karnataka"],["30","Goa"],["31","Lakshadweep"],["32","Kerala"],["33","Tamil Nadu"],["34","Puducherry"],["35","Andaman and Nicobar Islands"],["36","Telangana"],["37","Andhra Pradesh"],["38","Ladakh"],["97","Other Territory"],["96","Outside India (export)"]],r.stateName=function(e){var t=r.STATES.filter(function(n){return n[0]===e})[0];return t?t[1]:""},r.stateLoc=function(e){var t="st."+e,n=r.t?r.t(t):t;return n&&n!==t?n:r.stateName(e)},r.gstinCheck=function(e){if(e=String(e||"").toUpperCase().replace(/\s/g,""),!e)return{ok:!0,empty:!0};if(!/^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]Z[0-9A-Z]$/.test(e)&&!/^[0-9]{2}[A-Z0-9]{13}$/.test(e))return{ok:!1,msg:r.t("gst.len")};for(var t="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",n=0,a=0;a<14;a++){var o=t.indexOf(e[a])*(a%2?2:1);n+=Math.floor(o/36)+o%36}var i=t[(36-n%36)%36];if(i!==e[14])return{ok:!1,msg:r.t("gst.chk")};var u=e.slice(0,2);return{ok:!0,state:r.stateName(u)?u:"",pan:e.slice(2,12)}},r.gstinAsk=function(e,t,n){if(!e)return;if(!t||!t.id||String(t.gstin||"").trim()){e.hidden=!0,e.innerHTML="";return}if(e.getAttribute("data-for")===t.id&&!e.hidden)return;e.setAttribute("data-for",t.id),e.hidden=!1,e.className="gst-ask",e.innerHTML="<p><b>"+r.esc(r.t("gs.ng_h",{b:t.name||""}))+"</b> "+r.esc(r.t("gs.ng_p"))+'</p><div class="row"><label class="sr" for="gst-ask-in">GSTIN</label><input id="gst-ask-in" maxlength="15" autocomplete="off" spellcheck="false" placeholder="03ABCDE1234F1Z5"><button type="button" class="btn primary" data-gst-ask>'+r.esc(r.t("gs.ng_save"))+'</button></div><p class="gst-ask-msg" role="alert"></p>';var a=e.querySelector("input"),o=e.querySelector(".gst-ask-msg");function i(){var u=String(a.value||"").toUpperCase().replace(/\s/g,""),c=r.gstinCheck(u);if(!u||!c.ok){o.textContent=u&&c.msg||r.t("gs.ng_bad"),a.focus();return}var s=Object.assign({},t,{gstin:u});!s.state&&c.state&&(s.state=c.state),NSStore.put("biz",s).then(function(){e.hidden=!0,r.toast(r.t("gs.ng_ok",{b:t.name||""})),n&&n()},function(l){o.textContent=String(l&&l.message||l)})}e.querySelector("[data-gst-ask]").addEventListener("click",i),a.addEventListener("keydown",function(u){u.key==="Enter"&&(u.preventDefault(),i())})},r.num=function(e){var t=parseFloat(String(e??"").replace(/,/g,""));return isFinite(t)?t:0},r.r2=function(e){return typeof e!="number"&&(e=r.num(e)),Math.round((+e+Number.EPSILON)*100)/100},r.money=function(e,t){var n=r.r2(e);return(n<0?"-":"")+(t===!1?"":"₹")+Math.abs(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})},r.qty=function(e){return r.r2(e).toLocaleString("en-IN",{maximumFractionDigits:3})};var D=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],J=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function O(e){return e<20?D[e]:J[Math.floor(e/10)]+(e%10?" "+D[e%10]:"")}function ye(e){return(e>=100?D[Math.floor(e/100)]+" Hundred"+(e%100?" ":""):"")+(e%100?O(e%100):"")}function it(e){if(e===0)return"Zero";var t=[],n=Math.floor(e/1e7);e%=1e7,n&&t.push((n>999?it(n):ye(n))+" Crore");var a=Math.floor(e/1e5);e%=1e5,a&&t.push(O(a)+" Lakh");var o=Math.floor(e/1e3);return e%=1e3,o&&t.push(O(o)+" Thousand"),e&&t.push(ye(e)),t.join(" ")}r.inWords=function(e){e=r.r2(Math.abs(e));var t=Math.floor(e),n=Math.round((e-t)*100);return"Rupees "+it(t)+(n?" and "+O(n)+" Paise":"")+" Only"},r.today=function(){var e=new Date;return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,10)},r.fmtDate=function(e){if(!e)return"";var t=e.split("-");return t.length!==3?e:t[2]+"-"+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+t[1]-1]+"-"+t[0]},r.fy=function(e){var t=e?new Date(e+"T00:00:00"):new Date,n=t.getFullYear(),a=t.getMonth()>=3?n:n-1;return a+"-"+String(a+1).slice(2)},r.periodPresets=function(e){e=e||r.today();var t=+e.slice(0,4),n=+e.slice(5,7),a=r.fy(e).slice(0,4)+"-04-01",o=+a.slice(0,4),i=function(f,p){return f+"-"+String(p).padStart(2,"0")+"-"+String(new Date(f,p,0).getDate()).padStart(2,"0")},u=n===1?t-1:t,c=n===1?12:n-1,s=n>=10?10:n>=7?7:n>=4?4:1,l=s===1?t-1:t,d=s===1?10:s-3;return{today:[e,e],month:[e.slice(0,8)+"01",e],lmonth:[u+"-"+String(c).padStart(2,"0")+"-01",i(u,c)],quarter:[t+"-"+String(s).padStart(2,"0")+"-01",e],lquarter:[l+"-"+String(d).padStart(2,"0")+"-01",i(l,d+2)],fy:[a,e],lfy:[o-1+"-04-01",o+"-03-31"]}},r.period=function(){var e=null;try{e=JSON.parse(localStorage.getItem("ns-period")||"null")}catch{}var t=e&&/^\d{4}-\d{2}-\d{2}$/.test(e.to||"")?e.to:r.today(),n=e&&/^\d{4}-\d{2}-\d{2}$/.test(e.from||"")?e.from:r.fy(t).slice(0,4)+"-04-01";if(e&&e.pre&&e.pre!=="custom"){var a=r.periodPresets()[e.pre];a&&(n=a[0],t=a[1])}return{from:n,to:t,pre:e&&e.pre||""}},r.periodSet=function(e,t,n){var a=r.period();if(e=e||a.from,t=t||a.to,e>t){var o=e;e=t,t=o}if(n===void 0){var i=r.periodPresets();n=Object.keys(i).filter(function(u){return i[u][0]===e&&i[u][1]===t})[0]||"custom"}try{localStorage.setItem("ns-period",JSON.stringify({from:e,to:t,pre:n}))}catch{}try{window.dispatchEvent(new CustomEvent("ns-period",{detail:{from:e,to:t}}))}catch{}return[e,t]},r.periodPre=function(e,t){var n=r.periodPresets();return Object.keys(n).filter(function(a){return n[a][0]===e&&n[a][1]===t})[0]||"custom"},r.toast=function(e,t){var n=r.$("#ns-toast");n||(n=r.el("div",{id:"ns-toast",role:"status","aria-live":"polite"}),document.body.appendChild(n));var a=!!document.querySelector("dialog[open]")&&!!n.showPopover;try{a?(n.setAttribute("popover","manual"),n.matches(":popover-open")||n.showPopover()):n.hasAttribute("popover")&&n.removeAttribute("popover")}catch{}n.textContent=e,n.className="show"+(t?" "+t:""),clearTimeout(n._h),n._h=setTimeout(function(){n.className="",setTimeout(function(){try{!n.className&&n.matches(":popover-open")&&n.hidePopover()}catch{}},300)},3200)};function Be(e){var t=document.documentElement;e==="light"||e==="dark"?t.setAttribute("data-theme",e):t.removeAttribute("data-theme"),r.$$("[data-theme-btn]").forEach(function(n){n.setAttribute("aria-label",r.t?r.t("theme"):"Colour theme"),n.title=r.t?r.t("theme"):"Colour theme"})}r.initTheme=function(){var e;try{e=localStorage.getItem("ns-theme")}catch{}Be(e),document.addEventListener("ns-lang",function(){var t;try{t=localStorage.getItem("ns-theme")}catch{}Be(t)}),r.$$("[data-theme-btn]").forEach(function(t){t.addEventListener("click",function(){var n;try{n=localStorage.getItem("ns-theme")}catch{}var a=n?n==="dark":matchMedia("(prefers-color-scheme: dark)").matches,o=a?"light":"dark";try{localStorage.setItem("ns-theme",o)}catch{}Be(o)})})};var pn=0;r.suggest=function(e,t,n,a){var o=r.el("datalist",{id:"ns-dl-"+ ++pn});e.setAttribute("list",o.id),e.setAttribute("autocomplete","off"),e.parentNode.appendChild(o);var i=[];function u(){return Promise.resolve(t()).then(function(l){i=l||[],o.innerHTML=i.map(function(d){return'<option value="'+r.esc(n(d))+'"></option>'}).join("")})}e.addEventListener("focus",u),e.addEventListener("input",function(){var l=e.value.trim().toLowerCase();if(l){var d=i.filter(function(f){return n(f).toLowerCase()===l})[0];d&&e._picked!==d.id&&(e._picked=d.id,a(d))}});var c=String(t),s=/["']item["']/.test(c)?"item":/["']party["']/.test(c)&&e.id!=="s-name"?"party":"";return s&&(e._qa={kind:s,known:function(l){return l=String(l||"").trim().toLowerCase(),!l||i.some(function(d){return n(d).toLowerCase()===l})},done:function(l){u().then(function(){e.value=n(l),e._picked=l.id,a(l),e.dispatchEvent(new Event("change",{bubbles:!0}))})}}),u(),{refresh:u}};var hn={"dl-party":"party","dl-item":"item"};function oe(e){if(!e||e.tagName!=="INPUT")return null;if(e._qa)return e._qa;var t=hn[e.getAttribute("list")||""]||e.getAttribute("data-qa");return t?{kind:t,known:function(n){n=String(n||"").trim().toLowerCase();var a=document.getElementById(e.getAttribute("list")||"");return!n||!a||[].some.call(a.options,function(o){return o.value.toLowerCase()===n})},done:function(n){var a=document.getElementById(e.getAttribute("list")||"");a&&a.appendChild(r.el("option",{value:t==="item"?n.desc:n.name})),document.dispatchEvent(new CustomEvent("ns-qa",{detail:{kind:t,rec:n,inp:e}})),e.value=t==="item"?n.desc:n.name,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))}}:null}function st(e,t){var n=e._qaChip,a=e.value.trim();if(!a||t.known(a)){n&&(n.hidden=!0);return}n||(n=e._qaChip=r.el("div",{class:"qa-new"}),e.insertAdjacentElement("afterend",n),n.addEventListener("mousedown",function(o){o.preventDefault()}),n.addEventListener("click",function(o){o.target.closest("button")&&r.quickAdd(e)})),n.innerHTML="<span>"+r.esc(r.t(t.kind==="item"?"qa.newitem":"qa.newparty",{n:a}))+'</span> <button type="button" class="btn sm">'+r.esc(r.t(t.kind==="item"?"qa.additem":"qa.addparty"))+"</button> <kbd>F2</kbd>",n.hidden=!1}document.addEventListener("focusout",function(e){var t=oe(e.target);t&&setTimeout(function(){st(e.target,t)},150)},!0),document.addEventListener("input",function(e){var t=oe(e.target);t&&e.target._qaChip&&!e.target._qaChip.hidden&&st(e.target,t)},!0),document.addEventListener("keydown",function(e){if(!(e.key!=="F2"||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)){var t=oe(document.activeElement);t&&(e.preventDefault(),e.stopPropagation(),r.quickAdd(document.activeElement))}},!0);function mn(){var e=(document.querySelector("dialog[open][data-kind]")||{getAttribute:function(){return""}}).getAttribute("data-kind");return e?/^(mout|pbill|pret|exp|po)$/.test(e)?"supplier":"customer":/^(purchase|purchase-order|voucher|debit-note|self-invoice)\./i.test(location.host)?"supplier":"customer"}r.quickAddNew=function(e){var t=e==="item",n=r.el("input",{"data-qa":t?"item":"party"});return NSStore.list(t?"item":"party").then(function(a){var o={};(a||[]).forEach(function(i){o[String((t?i.desc:i.name)||"").trim().toLowerCase()]=1}),n._qa={kind:t?"item":"party",known:function(i){return!!o[String(i||"").trim().toLowerCase()]},done:function(){window.NSApp&&NSApp.show&&NSApp.show()}},r.quickAdd(n)})},r.quickAdd=function(e){var t=oe(e);if(t){var n=function(){return window.NSPM.quick(e,t,mn())};if(window.NSPM)return n();var a=window.NS_CFG&&NS_CFG.lazy||{};return r.loadJs(a["pmforms.js"]||"/assets/pmforms.js").then(n,function(){r.toast("Could not open the form. Check the internet connection and try again.","bad")})}},r.docNav=function(e,t){if(!(!e||!window.NSStore)){var n=function(){return NSStore.list("doc").then(function(i){return i.filter(function(u){return u&&u.id&&t.mine(u)}).sort(function(u,c){return String(u.date||"").localeCompare(String(c.date||""))||String(u.no||"").localeCompare(String(c.no||""),void 0,{numeric:!0})||(u.created||0)-(c.created||0)})})},a=e.querySelector("#dn-nav");if(!a){a=document.createElement("div"),a.id="dn-nav",a.className="dn-nav",a.setAttribute("role","group"),a.setAttribute("aria-label","Saved documents");var o=e.querySelector(".tool-top");o&&o.parentNode?o.parentNode.insertBefore(a,o.nextSibling):e.insertBefore(a,e.firstChild),a.addEventListener("click",function(i){var u=i.target.closest("[data-dnav]");if(!(!u||u.disabled)){var c=u.getAttribute("data-dnav");if(c==="list"){a._o.list();return}n().then(function(s){var l=s.map(function(f){return f.id}).indexOf(a._o.current());l<0&&(l=s.length);var d=c==="first"?0:c==="last"?s.length-1:c==="back"?l-1:l+1;d>=0&&d<s.length&&a._o.open(s[d])})}}),a.addEventListener("keydown",function(i){if(!(i.key!=="Enter"||!i.target.classList.contains("vt-find"))){i.preventDefault();var u=String(i.target.value||"").trim().toLowerCase();u&&n().then(function(c){var s=c.filter(function(l){return String(l.no||"").toLowerCase()===u})[0]||c.filter(function(l){return String(l.no||"").toLowerCase().indexOf(u)>=0}).slice(-1)[0];s?(i.target.value="",a._o.open(s)):r.toast("Nothing saved with number "+i.target.value,"bad")})}})}a._o=t,r.mkNav=t,n().then(function(i){var u=i.map(function(y){return y.id}).indexOf(t.current()),c=i.length,s=u>=0;a.hidden=!c,document.dispatchEvent(new CustomEvent("ns-mknav",{detail:{n:c,at:u}}));var l=function(y,S,m,g){return'<button type="button" class="btn sm" data-dnav="'+y+'" title="'+r.esc(m)+'" aria-label="'+r.esc(m)+'"'+(g?" disabled":"")+">"+S+"</button>"},d=a.querySelector(".vt-find"),f=d?d.value:"",p=d&&document.activeElement===d,v=function(y,S){return r.t("dnv."+y,S)};a.innerHTML=l("first","|◀",v("first"),!c||u===0)+l("back","◀",v("back"),!c||u===0)+'<span class="vt-pos soft">'+(s?v("pos",{a:u+1,n:c}):v("new",{n:c}))+"</span>"+l("next","▶",v("next"),!s||u>=c-1)+l("last","▶|",v("last"),!c||u===c-1)+'<input class="vt-find" type="search" placeholder="'+r.esc(v("find"))+'" aria-label="'+r.esc(v("findh"))+'" autocomplete="off">'+l("list",r.esc(v("list")),v("listh"));var b=a.querySelector(".vt-find");f&&(b.value=f),p&&b.focus()},function(){})}};var vn="/assets/vendor/zxing-reader-3.1.6.js",bn="/assets/vendor/zxing_reader-3.1.6.wasm",gn=["code_128","ean_13","ean_8","upc_a","upc_e","qr_code","code_39","itf","data_matrix"];r.codeReader=function(){if("BarcodeDetector"in window)return window.BarcodeDetector.getSupportedFormats().then(function(t){var n=t.filter(function(o){return gn.indexOf(o)>=0});if(!n.length)throw new Error("none");var a=new window.BarcodeDetector({formats:n});return{read:function(o){return a.detect(o).then(function(i){return i&&i[0]?i[0].rawValue:""},function(){return""})}}}).catch(function(){return e()});return e();function e(){return r.loadJs(vn).then(function(){var t=window.ZXingWASM;if(!t)throw new Error("load");t.prepareZXingModule({overrides:{locateFile:function(o,i){return/\.wasm$/.test(o)?bn:i+o}},fireImmediately:!0});var n=document.createElement("canvas"),a=n.getContext("2d",{willReadFrequently:!0});return{read:function(o){if(!o.videoWidth)return Promise.resolve("");var i=Math.min(o.videoWidth,1280),u=Math.round(o.videoHeight*i/o.videoWidth);return n.width=i,n.height=u,a.drawImage(o,0,0,i,u),t.readBarcodes(a.getImageData(0,0,i,u),{tryHarder:!0,maxNumberOfSymbols:1}).then(function(c){return c&&c[0]&&c[0].isValid?c[0].text:""},function(){return""})}}})}},r.scanCode=function(e){return new Promise(function(t){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){r.toast("This browser cannot use the camera. A USB barcode scanner works: it types into the box.","bad"),t("");return}var n=document.createElement("dialog");n.className="b2-dlg ns-scan",n.innerHTML="<h3>"+r.esc(e||"Scan a barcode or QR code")+'</h3><div class="ns-scan-v"><video playsinline muted></video><span class="ns-scan-line"></span></div><p class="soft ns-scan-msg">Starting the camera…</p><div class="row" style="display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn" data-x>Close</button></div>',document.body.appendChild(n),n.showModal();var a=n.querySelector("video"),o=n.querySelector(".ns-scan-msg"),i=null,u=!1,c=0,s=function(l){if(!u){u=!0,clearTimeout(c);try{i&&i.getTracks().forEach(function(d){d.stop()})}catch{}n.open&&n.close(),n.remove(),t(l||"")}};n.querySelector("[data-x]").addEventListener("click",function(){s("")}),n.addEventListener("cancel",function(l){l.preventDefault(),s("")}),navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280}},audio:!1}).then(function(l){return i=l,a.srcObject=l,a.play()}).then(function(){return o.textContent="Hold the code inside the box.",r.codeReader()}).then(function(l){var d=function(){u||l.read(a).then(function(f){f?(navigator.vibrate&&navigator.vibrate(60),s(f)):c=setTimeout(d,180)})};d()}).catch(function(l){o.textContent=l&&l.name==="NotAllowedError"?"Camera permission was refused. Allow the camera for this site and try again.":"The camera could not be started on this device."})})};var Oe=null;function ut(){var e=window.NS_CFG&&NS_CFG.lazy||{};return r.loadJs(e["rpcore.js"]||"/assets/rpcore.js").then(function(){return Promise.all(NSRp.LIB.map(function(t){return r.loadJs(t)}))}).then(function(){return window.NSRp})}function yn(){try{return JSON.parse(localStorage.getItem("ns-rp")||"null")||{}}catch{return{}}}r.rpCan=function(){return"usb"in navigator||"serial"in navigator||!!r.helperUp},r.rpReady=function(){var e=yn();return r.rpCan()&&!!e.dev&&e.direct!==!1},r.rpSetup=function(e){return ut().then(function(t){return t.setup(e)})},r.rpForget=function(){if(window.NSRp)NSRp.forget();else try{localStorage.removeItem("ns-rp")}catch{}},r.rpPrint=function(e,t){if(t=t||function(){},!r.rpCan())return r.toast(r.t("tpr.nobrowser"),"bad"),t(),Promise.resolve(!1);if(e&&e.nodeType){var n=document.createElement("div");n.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none;z-index:-1;width:"+(e.offsetWidth||320)+"px",n.setAttribute("aria-hidden","true"),n.innerHTML=e.innerHTML,document.body.appendChild(n),e=n}var a=e;return ut().then(function(o){var i=a&&a.nodeType?o.fromSheets(a):null;a&&a.nodeType&&a.remove();var u=function(){return i?o.printPlans(i):o.printWith(a)};return o.has()?u().then(function(){return!0}):o.setup({thenClose:!0}).then(function(c){return c?u().then(function(){return!0}):!1})}).then(function(o){return o&&r.toast(r.t("tpr.sent")),o},function(){return a&&a.nodeType&&a.parentNode&&a.remove(),r.toast(r.t("tpr.noans2"),"bad"),t(),!1})},r.rpButtons=function(e,t){Oe=t,r.$$('[data-do="print"]').forEach(function(n){var a=n.parentNode.querySelector('[data-do="rprint"]'),o=n.parentNode.querySelector('[data-do="rpset"]');a||(a=document.createElement("button"),a.type="button",a.className=n.className.replace(/\bprimary\b/,""),a.setAttribute("data-do","rprint"),a.setAttribute("data-ic","print"),a.setAttribute("data-i18n","tpr.btn"),a.textContent=r.t("tpr.btn"),a.addEventListener("click",function(){Oe&&Oe()}),o=document.createElement("button"),o.type="button",o.className=a.className,o.setAttribute("data-do","rpset"),o.setAttribute("data-i18n","tpr.set"),o.textContent=r.t("tpr.set"),o.addEventListener("click",function(){r.rpSetup()}),n.insertAdjacentElement("afterend",a),a.insertAdjacentElement("afterend",o),o.setAttribute("data-ic","gear"),window.matchMedia&&matchMedia("(max-width:600px)").matches&&n.closest(".actions")&&(o.removeAttribute("data-i18n"),o.setAttribute("data-i18n-label","tpr.set"),o.setAttribute("data-i18n-title","tpr.set"),o.setAttribute("aria-label",r.t("tpr.set")),o.title=r.t("tpr.set"),o.textContent="",o.classList.add("rp-gear"))),a.hidden=!e,o&&(o.hidden=!e)})};var wn="/assets/vendor/signature_pad-5.1.4.min.js";function Sn(e){for(var t=e.width,n=e.height,a=e.getContext("2d").getImageData(0,0,t,n).data,o=t,i=n,u=-1,c=-1,s=0;s<n;s++)for(var l=0;l<t;l++)a[(s*t+l)*4+3]>8&&(l<o&&(o=l),l>u&&(u=l),s<i&&(i=s),s>c&&(c=s));if(u<0)return"";var d=6,f=document.createElement("canvas");return o=Math.max(0,o-d),i=Math.max(0,i-d),u=Math.min(t-1,u+d),c=Math.min(n-1,c+d),f.width=u-o+1,f.height=c-i+1,f.getContext("2d").drawImage(e,o,i,f.width,f.height,0,0,f.width,f.height),f.toDataURL("image/png")}r.drawSign=function(e){return r.loadJs(wn).then(function(){return new Promise(function(t){var n=document.createElement("dialog");n.className="b2-dlg ns-sign",n.innerHTML="<h3>"+r.esc(e||"Draw your signature")+'</h3><p class="soft">Sign inside the box with your finger, a pen or the mouse.</p><div class="ns-sign-box"><canvas></canvas><span class="ns-sign-ln"></span></div><div class="row" style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn" data-k="undo">Undo</button><button type="button" class="btn" data-k="clear">Clear</button><button type="button" class="btn" data-k="x">Cancel</button><button type="button" class="btn primary" data-k="ok">Use this signature</button></div>',document.body.appendChild(n),n.showModal();var a=n.querySelector("canvas"),o=Math.max(window.devicePixelRatio||1,1),i=n.querySelector(".ns-sign-box");a.width=i.clientWidth*o,a.height=i.clientHeight*o,a.getContext("2d").scale(o,o);var u=new window.SignaturePad(a,{penColor:"#0b2a6f",minWidth:.8,maxWidth:2.6}),c=function(s){try{u.off()}catch{}n.open&&n.close(),n.remove(),t(s||"")};n.addEventListener("cancel",function(s){s.preventDefault(),c("")}),n.addEventListener("click",function(s){var l=s.target.closest("button[data-k]");if(l){var d=l.getAttribute("data-k");if(d==="x")c("");else if(d==="clear")u.clear();else if(d==="undo"){var f=u.toData();f.length&&(f.pop(),u.fromData(f))}else if(d==="ok"){if(u.isEmpty()){r.toast("Draw the signature first","bad");return}c(Sn(a))}}})})},function(){return r.toast("The signature box could not load. Upload a picture of the signature instead.","bad"),""})};function ct(){var e=document.documentElement;if(!(!e.classList.contains("embed")||e.classList.contains("appdoc"))){var t=document.querySelector("#tool.tool")||document.querySelector("section.tool")||document.querySelector(".tool"),n=t||document.querySelector(".gt")||document.querySelector('[id$="-tool"]')||document.querySelector(".hub"),a=document.querySelector("main");if(n&&a){for(var o=n;o.parentNode&&o.parentNode!==a;)o=o.parentNode;o.parentNode===a&&(o.classList.add("appdoc-keep"),e.classList.add("appdoc-cut"))}if(e.classList.add("appdoc"),!n&&a&&!a.querySelector(".hero")&&a.querySelector(":scope>article.prose, :scope>.prose")){e.classList.add("appdoc-page");return}if(!t){if(!n)return;var i=function(){var g=n.querySelector("[data-prl-sheet]");g&&(u.disconnect(),kn(n,g))},u=new MutationObserver(i);u.observe(n,{childList:!0,subtree:!0}),i(),setTimeout(function(){u.disconnect()},15e3);return}var c=t.querySelector(".grid2"),s=t.querySelector(".dc-grid");if(!(!c&&!s)){e.classList.add("appdoc-pv");var l=t.querySelector(".actions");l||(l=document.createElement("div"),l.className="actions appdoc-bar",t.appendChild(l));var d=document.createElement("button");d.type="button",d.className="btn appdoc-pvb",d.setAttribute("data-ic","eye");var f=l.querySelector('[data-do="save"]');if(f?f.parentNode.insertBefore(d,f.nextSibling):l.insertBefore(d,l.firstChild),s){var p=t.querySelector('[data-dc="print"]');if(p){var v=document.createElement("button");v.type="button",v.className="btn primary",v.setAttribute("data-ic","print"),v.textContent=p.textContent,v.addEventListener("click",function(){p.click()}),l.insertBefore(v,d.nextSibling)}var b=document.createElement("button");b.type="button",b.className="btn",b.setAttribute("data-ic","share"),b.textContent=r.t("b.share"),b.addEventListener("click",function(){var g=t.querySelector('[data-dc="share"]');g&&g.click()}),document.addEventListener("ns-lang",function(){b.textContent=r.t("b.share")}),l.appendChild(b)}var y=function(){return s?s.classList.contains("pv-on"):t.getAttribute("data-tab")==="preview"},S=function(){d.textContent=r.t(y()?"tab.edit":"tab.preview"),d.setAttribute("data-ic",y()?"edit":"eye"),d.setAttribute("aria-pressed",String(y()))},m=function(g){if(s)s.classList.toggle("pv-on",g);else{var k=t.querySelector('[data-tab-btn="'+(g?"preview":"edit")+'"]');k?k.click():t.setAttribute("data-tab",g?"preview":"edit")}S(),window.scrollTo(0,0)};!s&&t.getAttribute("data-tab")!=="edit"&&m(!1),d.addEventListener("click",function(){m(!y())}),document.addEventListener("keydown",function(g){g.key==="Escape"&&y()&&!document.querySelector("dialog[open]")&&(g.preventDefault(),g.stopImmediatePropagation(),m(!1))},!0),document.addEventListener("ns-lang",S),S()}}}function kn(e,t){var n=document.documentElement;n.classList.add("appdoc-pv");var a=document.createElement("div");a.className="actions appdoc-bar appdoc-keep",e.parentNode.insertBefore(a,e.nextSibling);var o=document.createElement("button");o.type="button",o.className="btn appdoc-pvb",a.appendChild(o);var i=document.createElement("button");i.type="button",i.className="btn primary",i.setAttribute("data-ic","print"),i.textContent=r.t("b.print"),i.addEventListener("click",function(){var l=e.querySelector("[data-prl-print]");l&&l.click()}),a.appendChild(i);var u=function(){return e.classList.contains("pv-sheet")},c=function(){o.textContent=r.t(u()?"tab.edit":"tab.preview"),o.setAttribute("data-ic",u()?"edit":"eye"),o.setAttribute("aria-pressed",String(u()))},s=function(l){e.classList.toggle("pv-sheet",l),c(),window.scrollTo(0,0)};o.addEventListener("click",function(){s(!u())}),document.addEventListener("keydown",function(l){l.key==="Escape"&&u()&&!document.querySelector("dialog[open]")&&(l.preventDefault(),l.stopImmediatePropagation(),s(!1))},!0),document.addEventListener("ns-lang",c),c()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){setTimeout(ct,0)}):setTimeout(ct,0),r.typingIn=function(e){return!!e&&(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&!/^(checkbox|radio|button|submit|reset|range|file|color|image)$/i.test(e.type))},window.addEventListener("keydown",function(e){if(!(e.key!=="Escape"||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||window.parent===window||document.querySelector("dialog[open]"))){var t=!1;try{t=!!window.parent.document}catch{}if(!t){var n=e.target;if(r.typingIn(n)){n.list&&n.value||n.blur();return}e.preventDefault();try{window.parent.postMessage({nsEsc:1},"*")}catch{}}}});var ie="nivesh-sahayak-backup";r.backupData=function(){return NSStore.exportAll().then(function(e){return{app:"Nivesh Sahayak",kind:"backup",version:1,saved:new Date().toISOString(),data:e}})},r.downloadBackup=function(){return r.backupData().then(function(e){var t=e.data&&e.data.biz||[],n=(t.length===1?r.bizShort(t[0],t):"NSBiz")+" backup "+r.today()+".nsbiz",a=new Blob([JSON.stringify(e,null,1)],{type:"application/json"}),o=r.el("a",{href:URL.createObjectURL(a),download:n});return document.body.appendChild(o),o.click(),o.remove(),setTimeout(function(){URL.revokeObjectURL(o.href)},4e3),NSStore.meta("lastBackup",Date.now())}).then(function(){r.toast(r.t("bk.saved")),qe()})},r.restoreFromFile=function(e){return e.text().then(function(t){var n=JSON.parse(t);if(!n||n.app!=="Nivesh Sahayak"||!n.data)throw new Error(r.t("bk.notours"));return n.part==="company"?r.importCompany(n.data,{file:e.name||""}):NSStore.importAll(n.data,!1,{file:e.name||""})}).then(function(t){return r.toast(t?r.t("bk.restored",{n:t}):r.t("bk.nothing")),t},function(t){throw r.toast(t instanceof SyntaxError?r.t("bk.unread"):t.message||r.t("bk.unread"),"bad"),t})};function qe(){var e=r.$("#ns-remind");e&&(e.hidden=!0)}r.checkReminder=function(){var e=NSStore.docStat?NSStore.docStat():NSStore.list("doc").then(function(t){return{n:t.length,oldest:t.length?Math.min.apply(null,t.map(function(n){return n.created||Date.now()})):0}});return Promise.all([NSStore.meta("lastBackup"),e,NSStore.meta("settings")]).then(function(t){var n=t[0]||0,a=t[1].n,o=t[2]&&t[2].remindDays!=null?+t[2].remindDays:7;if(!(!a||!o)){var i=t[1].oldest||Date.now();if(!(!n&&a<3&&Date.now()-i<864e5)){var u=(Date.now()-n)/864e5;if(!(u<o)){var c=r.$("#ns-remind");c&&(r.$("[data-remind-text]",c).textContent=n?r.t("rm.ago",{n:Math.floor(u)}):r.t("rm.none",{n:a}),c.hidden=!1)}}}}).catch(function(){})};var En="ns-folder";function lt(){return new Promise(function(e,t){var n=indexedDB.open(En,1);n.onupgradeneeded=function(){n.result.createObjectStore("h")},n.onsuccess=function(){e(n.result)},n.onerror=function(){t(n.error)}})}function we(e){return lt().then(function(t){return new Promise(function(n){var a=t.transaction("h").objectStore("h").get(e);a.onsuccess=function(){n(a.result)},a.onerror=function(){n(null)}})})}function se(e,t){return lt().then(function(n){return new Promise(function(a){var o=n.transaction("h","readwrite");t==null?o.objectStore("h").delete(e):o.objectStore("h").put(t,e),o.oncomplete=a,o.onerror=a})})}function j(){return we("dir")}function _e(e){return se("dir",e)}var Se=new URL("/",(window.NS_CFG||{}).vault||"https://my.niveshsahayak.in/vault.html",location.href),Mn=(function(){var e=(window.NS_CFG||{}).tools||[];return/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?null:"https://app.niveshsahayak.in/"})();function dt(){try{return window.top.NS_CFG&&!!window.top.NS_CFG.inapp&&window.top.location.origin===location.origin}catch{return!1}}r.folderHere=function(){return dt()||location.origin===Se.origin&&window.top===window},r.folderSupported=function(){return"showDirectoryPicker"in window&&!/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent)&&!(window.matchMedia&&matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches)};var ft=/[?&]autosave=1/.test(location.search);r.folderHome=function(){var e=Mn;if(!e){var t=document.querySelector("#ns-side a[data-ic=app]");e=t?t.href:"https://app.niveshsahayak.in/"}window.open(e+(e.indexOf("?")<0?"?":"&")+"autosave=1","_blank","noopener")};var ue="NSBiz",pt=30;function F(e,t){var n=e.name===ue?Promise.resolve(e):e.getDirectoryHandle(ue,{create:!0});return(t||[]).reduce(function(a,o){return a.then(function(i){return i.getDirectoryHandle(String(o).replace(/[\\\/:*?"<>|]+/g,"-"),{create:!0})})},n)}function ce(e){return e.name===ue?ue:e.name+" › "+ue}function Z(e,t,n){return e.getFileHandle(t,{create:!0}).then(function(a){return a.createWritable()}).then(function(a){return a.write(n).then(function(){return a.close()})})}function ht(e){var t=e.entries(),n=[],a=function(){return t.next().then(function(o){return o.done?n:(o.value[1].kind==="file"&&n.push(o.value[0]),a())})};return a()}function Yn(e,t){return F(e,["Backups"]).then(function(n){return Z(n,ie+"-"+r.today()+".json",t).then(function(){return ht(n)}).then(function(a){var o=a.filter(function(i){return i.indexOf(ie+"-")===0&&/\.json$/.test(i)}).sort().reverse().slice(pt);return Promise.all(o.map(function(i){return n.removeEntry(i).catch(function(){})}))})}).catch(function(){})}r.nsFolder={dir:F,place:ce};var An=/^(and|&|of|the|m\/s|ms)$/i;r.bizShort=function(e,t){var n=function(i){i=i||{};var u=String(i.short||i.src&&i.src.co||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(u)return u;var c=String(i.name||"").replace(/[^A-Za-z0-9 ]+/g," ").split(/\s+/).filter(function(s){return s&&!An.test(s)});return u=c.length>1?c.map(function(s){return s.charAt(0)}).join(""):(c[0]||"NSBIZ").slice(0,4),u.toUpperCase().slice(0,8)||"NSBIZ"},a=n(e),o=1;return(t||[]).some(function(i){return!i||i.id===(e&&e.id)?!0:(n(i)===a&&o++,!1)}),o>1?a+o:a};function Ln(e){var t=0,n=0;return e.forEach(function(a){t++,n=(n+(+a.updated||+a.created||+a.at||0)%1000000007+String(a.id||"").length*7)%2147483647}),t+":"+n}function T(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")}function mt(e,t,n){return t[e.biz]||n[T(e.seller&&e.seller.name)]||null}r.bizSet=function(e,t,n){var a=e.biz||[],o=a.filter(function(m){return m.id===t})[0];if(!o)return null;var i={},u={};a.forEach(function(m){i[m.id]=m,u[T(m.name)]=m});var c=n&&n.length?n.reduce(function(m,g){return m[g]=1,m},{}):null,s=(e.doc||[]).filter(function(m){var g=mt(m,i,u);return!g||g.id!==t?!1:!c||c[/^\d{4}-\d{2}-\d{2}/.test(m.date||"")?r.fy(m.date.slice(0,10)):"No date"]}),l=(e.doc||[]).filter(function(m){var g=mt(m,i,u);return g&&g.id===t}),d={},f={},p={},v={};l.forEach(function(m){[m.buyer,m.party,m.supplier].forEach(function(g){g&&g.name&&(d[T(g.name)]=1)}),m.name&&(d[T(m.name)]=1),(m.items||m.lines||[]).forEach(function(g){g&&(g.desc||g.item)&&(f[T(g.desc||g.item)]=1)}),[m.disp,m.tr,m.einv].forEach(function(g){g&&g.tname&&(p[T(g.tname)]=1),g&&g.veh&&(v[String(g.veh).toUpperCase().replace(/[\s.\-]/g,"")]=1)})});var b=(e.party||[]).filter(function(m){return m.biz?m.biz===t:!!d[T(m.name)]}),y=(e.item||[]).filter(function(m){return m.biz?m.biz===t:!!f[T(m.desc)]}),S=[];return(e.meta||[]).forEach(function(m){if(!(!m||!m.v)){var g=m.v,k=null;if(m.id==="settings")k={},Object.keys(g).forEach(function(M){M!=="byBiz"&&M!=="defBiz"&&(k[M]=g[M])}),g.byBiz&&g.byBiz[t]&&(k.byBiz={},k.byBiz[t]=g.byBiz[t]),k.defBiz=t;else if(m.id==="banks")g[t]&&(k={},k[t]=g[t]);else if(m.id==="groups"){var P={};b.concat(y).forEach(function(M){M.group&&(P[M.group]=1),M.cat&&(P[T(M.cat)]=1)}),k={},["party","item"].forEach(function(M){var C=Array.isArray(g[M])?g[M]:[],w={},N=!0;for(C.forEach(function(L){(P[L.id]||P[T(L.name)])&&(w[L.id]=1)});N;)N=!1,C.forEach(function(L){w[L.id]&&L.under&&!w[L.under]&&C.some(function(x){return x.id===L.under})&&(w[L.under]=1,N=!0)});k[M]=C.filter(function(L){return w[L.id]})})}else m.id==="dispatch"?k={tr:(g.tr||[]).filter(function(M){return p[T(M.name)]}),veh:(g.veh||[]).filter(function(M){return v[String(M.no||"").toUpperCase().replace(/[\s.\-]/g,"")]})}:m.id==="heads"&&(k=g);k&&S.push({id:m.id,v:k,updated:m.updated||Date.now()})}}),{biz:[o],party:b,item:y,doc:s,meta:S}},r.bizYears=function(e,t){var n=r.bizSet(e,t);if(!n)return[];var a={};return n.doc.forEach(function(o){a[/^\d{4}-\d{2}-\d{2}/.test(o.date||"")?r.fy(o.date.slice(0,10)):"No date"]=1}),Object.keys(a).sort()},r.shareBusiness=function(e,t){return NSStore.exportAll().then(function(n){var a=r.bizSet(n,e,t);if(!a)throw new Error("This business was not found.");var o=a.biz[0],i=r.bizShort(o,n.biz||[]),u=t&&t.length?t.slice().sort():r.bizYears(n,e).filter(function(f){return f!=="No date"}),c=i+(u.length?" "+u[0]+(u.length>1?" to "+u[u.length-1]:""):"")+".nsbiz",s=JSON.stringify({app:"Nivesh Sahayak",kind:"backup",part:"company",version:1,saved:new Date().toISOString(),business:{id:o.id,name:o.name,short:i},years:t&&t.length?u:"all",data:a}),l=new Blob([s],{type:"application/json"}),d=r.el("a",{href:URL.createObjectURL(l),download:c});return document.body.appendChild(d),d.click(),d.remove(),setTimeout(function(){URL.revokeObjectURL(d.href)},4e3),{name:c,docs:a.doc.length,parties:a.party.length,items:a.item.length}})},r.importCompany=function(e,t){var n=e.meta||[],a={};return Object.keys(e).forEach(function(o){o!=="meta"&&(a[o]=e[o])}),NSStore.importAll(a,!1,t).then(function(o){var i=e.biz&&e.biz[0]&&e.biz[0].id||"";return n.reduce(function(u,c){return u.then(function(){return NSStore.meta(c.id).then(function(s){var l=c.v||{},d=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):null;if(c.id==="settings")d=d||{},Object.keys(l).forEach(function(f){f!=="byBiz"&&f!=="defBiz"&&d[f]==null&&(d[f]=l[f])}),l.byBiz&&l.byBiz[i]&&(d.byBiz=d.byBiz||{},d.byBiz[i]||(d.byBiz[i]=l.byBiz[i])),d.defBiz||(d.defBiz=i);else if(c.id==="banks")d=d||{},Object.keys(l).forEach(function(f){var p=d[f]=Array.isArray(d[f])?d[f]:[];(l[f]||[]).forEach(function(v){p.some(function(b){return T(b.name)===T(v.name)})||p.push(v)})});else if(c.id==="groups")d=d||{},["party","item"].forEach(function(f){var p=d[f]=Array.isArray(d[f])?d[f]:[];(l[f]||[]).forEach(function(v){p.some(function(b){return b.id===v.id})||p.push(v)})});else if(c.id==="dispatch")d=d||{tr:[],veh:[]},d.tr=d.tr||[],d.veh=d.veh||[],(l.tr||[]).forEach(function(f){d.tr.some(function(p){return T(p.name)===T(f.name)})||d.tr.push(f)}),(l.veh||[]).forEach(function(f){d.veh.some(function(p){return String(p.no)===String(f.no)})||d.veh.push(f)});else if(c.id==="heads"){if(d)return;d=l}else return;return NSStore.meta(c.id,d)})})},Promise.resolve()).then(function(){return o})})};function vt(e){var t=e.biz||[],n={},a={},o={},i=function(s){return String(s||"").trim().toLowerCase().replace(/\s+/g," ")};t.forEach(function(s){n[s.id]=s,a[i(s.name)]=s}),(e.doc||[]).forEach(function(s){var l=n[s.biz]||a[i(s.seller&&s.seller.name)],d=l?r.bizShort(l,t):"Other",f=/^\d{4}-\d{2}-\d{2}/.test(s.date||"")?r.fy(s.date.slice(0,10)):"No date",p=d+"|"+f,v=o[p]||(o[p]={dir:[d],name:d+" "+f+".nsbiz",biz:l?{id:l.id,name:l.name,short:d}:null,fy:f,data:{doc:[]}});v.data.doc.push(s)});var u=Object.keys(o).map(function(s){return o[s]});t.forEach(function(s){var l=r.bizSet({biz:t,party:e.party,item:e.item,meta:e.meta,doc:e.doc},s.id);if(l){var d=r.bizShort(s,t);u.push({dir:[d],name:d+" Masters.nsbiz",biz:{id:s.id,name:s.name,short:d},cm:1,data:{biz:l.biz,party:l.party,item:l.item,meta:l.meta}})}}),u.push({dir:[],name:"NSBiz Masters.nsbiz",data:{biz:t,party:e.party||[],item:e.item||[],meta:e.meta||[],bin:e.bin||[]}}),u.push({dir:[],name:"NSBiz History.nsbiz",data:{log:e.log||[],ver:e.ver||[]}});var c={lastBackup:1,autosave:1};return u.forEach(function(s){s.path=s.dir.concat(s.name).join("/"),s.sig=Object.keys(s.data).map(function(l){var d=l==="meta"?s.data[l].filter(function(f){return!(f&&c[f.id])}):s.data[l];return l+"="+Ln(d)}).join(",")}),u}function bt(e,t){return JSON.stringify({app:"Nivesh Sahayak",kind:"backup",part:e.fy?"year":e.cm?"company":e.name.indexOf("History")>=0?"history":"masters",version:1,saved:new Date().toISOString(),business:e.biz||void 0,fy:e.fy||void 0,data:e.data},null,t?0:1)}function Nn(e,t,n){var a=vt(t);return Promise.all([we("parts"),we("partsDay")]).then(function(o){var i=o[0]||{},u={},c=r.today();a.forEach(function(d){u[d.path]=d.sig});var s=Promise.resolve(),l=0;return a.forEach(function(d){i[d.path]!==d.sig&&(s=s.then(function(){return F(e,["Data"].concat(d.dir)).then(function(f){return Z(f,d.name,bt(d,n))}).then(function(){l++})}))}),s.then(function(){return se("parts",u)}).then(function(){if(o[0]||F(e,["Data"]).then(function(f){return f.removeEntry(ie+".json")}).catch(function(){}),o[1]!==c){var d=Promise.resolve();return a.forEach(function(f){d=d.then(function(){return F(e,["Backups",c].concat(f.dir)).then(function(p){return Z(p,f.name,bt(f,!0))})})}),d.then(function(){return se("partsDay",c)}).then(function(){return F(e,["Backups"]).then(function(f){var p=f.entries(),v=[],b=function(){return p.next().then(function(y){return y.done?v:(y.value[1].kind==="directory"&&/^\d{4}-\d{2}-\d{2}$/.test(y.value[0])&&v.push(y.value[0]),b())})};return b().then(function(y){return Promise.all(y.sort().reverse().slice(pt).map(function(S){return f.removeEntry(S,{recursive:!0}).catch(function(){})}))})})})}}).then(function(){return l})})}r.backupParts=vt;var He=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],le="backup-info.json",R={last:0,t:0,run:null},xn=12e4,gt="NSBIZBK1";function Cn(e){return Array.prototype.map.call(new Uint8Array(e),function(t){return("0"+t.toString(16)).slice(-2)}).join("")}function Ie(e){return crypto.subtle.digest("SHA-256",e).then(Cn)}function je(e,t){return e.getFileHandle(t).then(function(n){return n.getFile()}).then(function(n){return n.text()}).then(JSON.parse).catch(function(){return null})}function Fe(e){return String(e).split("/").filter(Boolean)}function Re(e,t,n){return t.reduce(function(a,o){return a.then(function(i){return i.getDirectoryHandle(o,{create:!!n})})},Promise.resolve(e))}function Tn(e,t,n){var a=Fe(t);return Re(e,a.slice(0,-1),!0).then(function(o){return Z(o,a[a.length-1],n)})}function Pn(e,t){var n=Fe(t);return Re(e,n.slice(0,-1)).then(function(a){return a.getFileHandle(n[n.length-1])}).then(function(a){return a.getFile()}).then(function(a){return a.arrayBuffer()}).then(function(a){return new Uint8Array(a)})}function yt(e,t){var n=e.entries(),a=[],o=function(){return n.next().then(function(i){if(i.done)return a;var u=i.value[0],c=i.value[1];return c.kind==="file"?(a.push((t||"")+"/"+u),o()):yt(c,(t||"")+"/"+u).then(function(s){return a=a.concat(s),o()})})};return o()}function Dn(e,t){var n=Fe(t);return Re(e,n.slice(0,-1)).then(function(a){return a.removeEntry(n[n.length-1])}).catch(function(){})}function wt(e,t,n){return F(e,["Backup",t]).then(function(a){return je(a,le).then(function(o){var i=r.today(),u={},c={};return o&&!n&&o.date===i&&(o.files||[]).forEach(function(s){u[s.name]=s.stamp,c[s.name]=s}),NSStore.snapshot(u,!0).then(function(s){if(!s||s.desk||!s.files)return s&&s.desk?"desk":"none";var l=[];return s.files.reduce(function(d,f){return d.then(function(){if(f.same&&c[f.name]){l.push(c[f.name]);return}return Ie(f.bytes).then(function(p){return Tn(a,f.name,f.bytes).then(function(){l.push({name:f.name,stamp:f.stamp||"",size:f.bytes.length,sha256:p})})})})},Promise.resolve()).then(function(){var d={};return l.forEach(function(f){d[f.name]=1}),d["/"+le]=1,yt(a).then(function(f){return Promise.all(f.filter(function(p){return!d[p]}).map(function(p){return Dn(a,p)}))})}).then(function(){var d={app:"NSBiz",kind:"nsbiz-files",version:1,saved:new Date(s.at).toISOString(),at:s.at,date:i,folder:t,logins:!!s.logins,cipher:!!s.cipher,files:l};return Z(a,le,JSON.stringify(d,null,1)).then(function(){return"ok"})})})})})}function $e(e,t){if(!window.NSStore||!NSStore.snapshot)return Promise.resolve("none");var n=xn-(Date.now()-R.last);return!t&&n>0?(clearTimeout(R.t),R.t=setTimeout(function(){$e(e,!0).catch(function(){})},n),Promise.resolve("wait")):(R.run||(R.run=wt(e,He[new Date().getDay()],!1).then(function(a){return R.last=Date.now(),R.run=null,a},function(a){throw R.run=null,a})),R.run)}function St(e,t){return!e||e.kind!=="nsbiz-files"||!Array.isArray(e.files)?Promise.reject(new Error(r.t("fb.e_notns"))):t.reduce(function(n,a,o){return n.then(function(){var i=e.files[o];if(!a.bytes||a.bytes.length!==i.size)throw new Error(r.t("fb.e_damaged",{f:i.name}));return Ie(a.bytes).then(function(u){if(u!==i.sha256)throw new Error(r.t("fb.e_mismatch",{f:i.name}))})})},Promise.resolve()).then(function(){return{head:e,files:t}})}r.fileBackup={days:He,copy:function(e){return j().then(function(t){return t?t.queryPermission({mode:"readwrite"}).then(function(n){return n!=="granted"?"ask":e?wt(t,e,!0):$e(t,!0)}):"off"})},list:function(){return j().then(function(e){return e?e.queryPermission({mode:"readwrite"}).then(function(t){return t!=="granted"?null:Promise.all(He.concat(["Before restore"]).map(function(n){return F(e,["Backup"]).then(function(a){return a.getDirectoryHandle(n)}).then(function(a){return je(a,le)}).then(function(a){return a&&a.kind==="nsbiz-files"?{folder:n,date:a.date,at:a.at,logins:a.logins,n:a.files.length,size:a.files.reduce(function(o,i){return o+(i.size||0)},0)}:null}).catch(function(){return null})}))}):null}).then(function(e){return e&&e.filter(Boolean).sort(function(t,n){return n.at-t.at})})},readFolder:function(e,t){var n=t?Promise.resolve(t):j().then(function(a){return F(a,["Backup",e])});return n.then(function(a){return je(a,le).then(function(o){if(!o||o.kind!=="nsbiz-files")throw new Error(r.t("fb.e_nofolder"));return Promise.all(o.files.map(function(i){return Pn(a,i.name).then(function(u){return{name:i.name,bytes:u}},function(){return{name:i.name,bytes:null}})})).then(function(i){return St(o,i)})})})},pack:function(){return NSStore.snapshot({},!1).then(function(e){if(!e||!e.files)throw new Error(r.t("fb.e_notdata"));return Promise.all(e.files.map(function(t){return Ie(t.bytes)})).then(function(t){var n={app:"NSBiz",kind:"nsbiz-files",version:1,saved:new Date(e.at).toISOString(),at:e.at,date:r.today(),logins:!!e.logins,cipher:!!e.cipher,files:e.files.map(function(i,u){return{name:i.name,stamp:i.stamp||"",size:i.bytes.length,sha256:t[u]}})},a=new TextEncoder().encode(JSON.stringify(n)),o=new Uint8Array(4);return new DataView(o.buffer).setUint32(0,a.length,!0),new Blob([gt,o,a].concat(e.files.map(function(i){return i.bytes})),{type:"application/octet-stream"})})})},unpack:function(e){return e.arrayBuffer().then(function(t){var n=new Uint8Array(t);if(n.length<12||new TextDecoder().decode(n.subarray(0,8))!==gt)throw new Error(r.t("fb.e_notfile"));var a=new DataView(t,8,4).getUint32(0,!0),o;try{o=JSON.parse(new TextDecoder().decode(n.subarray(12,12+a)))}catch{throw new Error(r.t("fb.e_filedamaged"))}var i=12+a,u=(o.files||[]).map(function(c){var s=n.subarray(i,i+c.size);return i+=c.size,{name:c.name,bytes:s.length===c.size?s.slice():null}});return St(o,u)})},restore:function(e,t){var n=NSStore.deskBackup?NSStore.deskBackup("bkDays").catch(function(){return null}):Promise.resolve(null),a=n.then(function(o){return o?"desk":r.fileBackup.copy("Before restore")}).then(function(o){return o==="ok"||o==="desk"?o:r.addon.here()?r.fileBackup.pack().then(function(i){return i.arrayBuffer()}).then(function(i){return q("before",{pack:i},[i])}).then(function(){return"addon"}):r.fileBackup.pack().then(function(i){var u=r.el("a",{href:URL.createObjectURL(i),download:"NSBiz-before-restore-"+r.today()+".nsbiz"});return document.body.appendChild(u),u.click(),u.remove(),setTimeout(function(){URL.revokeObjectURL(u.href)},4e3),"download"})});return a.then(function(o){return NSStore.restoreFiles(e.files,t).then(function(i){return i.saved=o,i})})}};var E={ver:document.documentElement.getAttribute("data-nsbiz-addon")||"",origin:"",frame:null,wait:{},n:0,ready:null,last:0,day:0,dated:0,db:0,t:0};function zn(){return E.ready||(E.ready=new Promise(function(e,t){var n=setTimeout(function(){window.removeEventListener("message",a),E.ready=null,t(new Error("addon"))},8e3);function a(o){o.source!==window||!o.data||o.data.nsbizAddon!=="ready"||!/^(chrome|moz|ms-browser)-extension:\/\//.test(o.data.origin||"")||(window.removeEventListener("message",a),clearTimeout(n),E.origin=o.data.origin,E.frame=document.getElementById("nsbiz-addon-bridge"),E.frame?e():t(new Error("addon")))}window.addEventListener("message",a),window.postMessage({nsbizAddon:"bridge"},location.origin)})),E.ready}window.addEventListener("message",function(e){var t=e.data;if(!(!E.origin||e.origin!==E.origin||!t||!t.nsbizRes||!E.wait[t.nsbizRes])){var n=E.wait[t.nsbizRes];delete E.wait[t.nsbizRes],clearTimeout(n.t),t.err?n.rej(new Error(t.err)):n.res(t.res)}});function q(e,t,n){return zn().then(function(){return new Promise(function(a,o){var i="x"+ ++E.n+"-"+Date.now();E.wait[i]={res:a,rej:o,t:setTimeout(function(){delete E.wait[i],o(new Error("addon"))},10*6e4)},E.frame.contentWindow.postMessage({nsbizReq:i,op:e,arg:t||{}},E.origin,n||[])})})}function Bn(){return NSStore.exportAll().then(function(e){var t=window.NSBooks,n=e.doc||[],a={data:e,ledger:[],totals:{}};return t&&((e.biz||[]).forEach(function(o){var i=[];try{i=t.inBooks(n,o.name)}catch{i=[]}i.forEach(function(u){var c=[];try{c=t.postings(u)}catch{}var s=t.partyName?t.partyName(u):"";c.forEach(function(l){a.ledger.push({biz:o.name,date:u.date||"",id:u.id||"",type:u.virt||u.type||"",no:u.no||"",party:s,a:l.a,dr:l.dr||0,cr:l.cr||0})})})}),n.forEach(function(o){if(o.items&&t.itemTotals)try{a.totals[o.id]=t.itemTotals(o)}catch{}})),a})}function kt(e){var t=null;if(e)t={locked:!0};else if(window.NSHomeUI&&NSHomeUI.digest)try{t=NSHomeUI.digest()}catch{t=null}return!t||!t.locked&&!t.biz?Promise.resolve():(t.app=location.origin+location.pathname,q("digest",t).catch(function(){}))}var Et=/^ns-(gstin-recent|pl-draft-)/;function Mt(e,t){return!e||!e.prefs||!e.prefs.sync?Promise.resolve():NSStore.meta("prefs").then(function(n){if(n=n||{},t)return q("syncGet").then(function(o){var i=0;return Object.keys(o||{}).forEach(function(u){var c=o[u];Et.test(u)||!c||(!n[u]||(n[u].t||0)<(c.t||0))&&(n[u]=c,i++)}),i?NSStore.meta("prefs",n).then(function(){r.prefPull&&r.prefPull()}):null});var a={};return Object.keys(n).forEach(function(o){Et.test(o)||(a[o]=n[o])}),q("syncPut",{prefs:a})}).catch(function(){})}r.helperUp=!1,r.helper=function(e,t){var n=r.addonAny&&r.addonAny();return n?n.call("helper",Object.assign({op:e},t||{})):Promise.reject(new Error("The NSBiz Helper add-on is not in this browser"))},r.helperCheck=function(){var e=r.addonAny&&r.addonAny();return e?e.status().then(function(t){return t&&t.helper?r.helper("hello"):null}).then(function(t){var n=!!(t&&t.ok);return n!==r.helperUp&&(r.helperUp=n,r.helperInfo=t||null,document.dispatchEvent(new CustomEvent("ns-helper"))),n},function(){return!1}):Promise.resolve(!1)};var On="https://github.com/raimayank7/ns-desktop-releases/releases/download/helper-v1.0.0/NSBiz-Helper-Setup.exe";function qn(e,t){e=String(e||"0").split("."),t=String(t).split(".");for(var n=0;n<3;n++){var a=+e[n]||0,o=+t[n]||0;if(a!==o)return a>o}return!0}r.helperState=function(){var e=r.addonAny&&r.addonAny();if(!e)return Promise.resolve({addon:!1});var t={addon:!0,ver:e.version||""};return e.status().then(function(n){return t.sw=!!(n&&n.helper),t.sw?r.helper("hello").then(function(a){return t.prog=!!(a&&a.ok),t.info=a||null,t},function(a){return t.prog=!1,t.err=String(a&&a.message||a),t}):t},function(n){return t.err=String(n&&n.message||n),t}).then(function(n){var a=!!n.prog;return a!==r.helperUp&&(r.helperUp=a,r.helperInfo=n.info||null,document.dispatchEvent(new CustomEvent("ns-helper"))),n})};function At(e){var t=r.t,n=r.esc,a='<i class="md-dot on"></i>',o='<i class="md-dot"></i>',i='<i class="md-dot warn"></i>',u=r.browserName?r.browserName():"",c=r.addonStores&&r.addonStores[u],s='<p class="soft">'+n(t("hx.intro"))+"</p>";if(s+=r.mdRow("1. "+t("hx.add"),e.addon?a+n(t("hx.add_on")):o+n(t("hx.add_off")),t("hx.add_tip"),e.addon?"":c?'<a class="btn sm primary" href="'+n(c)+'" target="_blank" rel="noopener">'+n(t("hx.add_get",{b:u}))+" ↗</a>":""),!e.addon&&!c&&(s+='<p class="note">'+n(t(r.onComputer&&r.onComputer()?"hx.add_soon":"hx.add_pc",{b:u||t("oa.thisbr")}))+"</p>"),e.addon){var l=qn(e.ver,"1.0.2");s+=r.mdRow("2. "+t("hx.sw"),e.sw?a+n(t("hx.sw_on")):i+n(t("hx.sw_off")),t("hx.sw_how"),e.sw?"":l?'<button type="button" class="btn sm primary" data-hx="open">'+n(t("hx.sw_open"))+"</button>":""),e.sw||(s+='<p class="note">'+n(t("hx.sw_how"))+"</p>")}if(e.addon&&e.sw){var d=e.info||{};s+=r.mdRow("3. "+t("hx.prog"),e.prog?a+n(t("hx.prog_on"))+n(t(d.excel?"hx.prog_xl":"hx.prog_noxl"))+(d.folder?"<br>"+n(t("hx.prog_dir",{f:d.folder})):""):i+n(t("hx.prog_off")),t("hx.prog_tip"),e.prog?"":'<a class="btn sm primary" href="'+On+'" rel="nofollow" download>'+n(t("hx.prog_get"))+"</a>"),!e.prog&&e.err&&(s+='<p class="soft">'+n(t("hx.err",{e:e.err}))+"</p>"),e.prog||(s+='<p class="note">'+n(t("hx.prog_after"))+"</p>")}else e.addon&&(s+=r.mdRow("3. "+t("hx.prog"),o+n(t("hx.prog_wait")),t("hx.prog_tip"),""));var f=[];return e.addon&&f.push("hx.c1","hx.c2","hx.c3","hx.c4"),e.prog&&f.push("hx.c5","hx.c6","hx.c7","hx.c8"),s+="<h3>"+n(t("hx.can"))+"</h3>"+(f.length?'<ul class="hx-list">'+f.map(function(p){return"<li>"+n(t(p))+"</li>"}).join("")+"</ul>":'<p class="soft">'+n(t("hx.none"))+"</p>"),e.addon&&!e.prog&&(s+='<p class="soft">'+n(t("hx.later"))+"</p>"),s+='<div class="md-bar"><button type="button" class="btn sm" data-hx="again" data-ic="refresh">'+n(t("hx.again"))+"</button></div>",s}function ke(e){e&&(e.innerHTML='<p class="soft">'+r.esc(r.t("hx.checking"))+"</p>",r.helperState().then(function(t){e.innerHTML=At(t)},function(){e.innerHTML=At({addon:!1})}))}r.mdExt=(r.mdExt||[]).concat([function(e){Promise.resolve().then(function(){var t=r.$(".md-nav",e),n=r.$(".md-panes",e);if(!(!t||!n||r.$("#md-t-hx",e))){var a=r._mdTab==="hx",o=r.el("button",{type:"button",role:"tab",id:"md-t-hx","aria-controls":"md-p-hx","aria-selected":String(a),tabindex:a?"0":"-1","data-md-tab":"hx","data-ic":"tool"});o.textContent=r.t("hx.tab"),t.appendChild(o);var i=r.el("section",{class:"md-pane",role:"tabpanel",id:"md-p-hx","aria-labelledby":"md-t-hx","data-md-pane":"hx"});a||(i.hidden=!0),n.appendChild(i),a&&(r.$$("[data-md-tab]",e).forEach(function(u){u!==o&&(u.setAttribute("aria-selected","false"),u.tabIndex=-1)}),r.$$(".md-pane",e).forEach(function(u){u!==i&&(u.hidden=!0)}),ke(i)),o.addEventListener("click",function(){ke(i)})}})}]),r.openHelperStatus=function(){r._mdTab="hx";var e=window.top!==window&&window.top.NS&&window.top.NS.openHelperStatus;try{if(e&&window.top.location.origin===location.origin)return e()}catch{}r.openMyData()},document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-hx], [data-hx-status]");if(t){if(t.hasAttribute("data-hx-status")){e.preventDefault(),r.openHelperStatus();return}var n=t.getAttribute("data-hx"),a=t.closest('[data-md-pane="hx"]');if(n==="again")ke(a);else if(n==="open"){var o=r.addonAny&&r.addonAny();o&&o.call("openWindow",{part:"hlp"}).then(function(){r.toast(r.t("hx.opened"))},function(){r.toast(r.t("hx.sw_how"),"bad")})}}}),window.addEventListener("focus",function(){var e=r.$("#md-p-hx");e&&!e.hidden&&e.closest("dialog[open]")&&ke(e)});function Lt(e){for(var t="",n=0;n<e.length;n+=32768)t+=String.fromCharCode.apply(null,e.subarray(n,n+32768));return btoa(t)}function Nt(e){for(var t=atob(e),n=new Uint8Array(t.length),a=0;a<t.length;a++)n[a]=t.charCodeAt(a);return n}r.u8b64=Lt,r.b64u8=Nt,r.helperXL={fill:function(e,t,n){return r.helper("xlFill",{b64:Lt(e instanceof Uint8Array?e:new Uint8Array(e)),ext:t,spec:n}).then(function(a){return{ok:!0,written:a.written,errors:a.errors||[],bytes:Nt(a.b64||"")}},function(a){var o=String(a&&a.message||a);return{ok:!1,noexcel:/Excel is not installed/i.test(o),errors:[o]}})}},r.addonStart=function(){return setTimeout(function(){r.helperCheck()},2e3),q("hello").then(function(e){return NSStore.auth("authStatus").then(function(t){return!!(t&&t.on)},function(){return!1}).then(function(t){return Promise.all([kt(t),t?null:Mt(e,!0)])})}).catch(function(){})};function xt(e,t){var n=Date.now();return!t&&n-E.last<3e4?(clearTimeout(E.t),E.t=setTimeout(function(){de()},3e4-(n-E.last)),Promise.resolve("wait")):(E.last=n,q("hello").then(function(a){return NSStore.auth("authStatus").then(function(o){return!!(o&&o.on)},function(){return!1}).then(function(o){kt(o),o||Mt(a,!1);var i=t||n-E.day>6e5,u=t||n-E.dated>36e5,c=e||o?Promise.resolve(null):r.backupData().then(function(l){return JSON.stringify(l,null,1)}),s=i&&NSStore.snapshot?r.fileBackup.pack().then(function(l){return l.arrayBuffer()},function(){return null}):Promise.resolve(null);return Promise.all([c,s]).then(function(l){return!l[0]&&!l[1]?"none":q("backup",{json:l[0],pack:l[1],dated:u,day:i&&!e},l[1]?[l[1]]:[]).then(function(){return l[1]&&(E.day=n),l[0]&&u&&(E.dated=n),a&&a.prefs&&a.prefs.dbcopy&&!o&&(t||n-E.db>12e4)?(E.db=n,Bn().then(function(d){return q("dbcopy",{payload:d})}).catch(function(){}).then(function(){return"ok"})):"ok"})})})}).catch(function(){return"fail"}))}r.addonAny=function(){if(r.addon&&r.addon.on)return r.addon;try{var e=window.top!==window&&window.top.location.origin===location.origin&&window.top.NS&&window.top.NS.addon;return e&&e.on?e:null}catch{return null}},r.addon={on:!!E.ver,version:E.ver,call:q,here:function(){return!!E.ver&&r.folderHere()},kept:function(){return q("keptData")},status:function(){return q("status")},show:function(){return q("show")},now:function(){return de(!0)},error:function(){return H.err?String(H.err&&H.err.stack||H.err):""}},r.addonRestore=function(){return q("keptData").then(function(e){if(!e||!e.bytes)throw new Error(r.t("ax.none"));return r.fileBackup.unpack(new Blob([e.bytes])).then(function(t){var n=new Date(e.at).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});return(r.ask?r.ask(r.t("ax.ask",{when:n}),{ok:r.t("ax.restore"),danger:!0}):Promise.resolve(window.confirm(r.t("ax.ask",{when:n})))).then(function(a){return a?r.fileBackup.restore(t,"add-on copy "+n).then(function(o){return r.toast(r.t("ax.back")),document.dispatchEvent(new CustomEvent("ns-data")),o}):null})})}).catch(function(e){throw r.toast(e&&e.message&&e.message!=="addon"?e.message:r.t("ax.fail"),"bad"),e})};var H={t:0,st:"",note:null};function Ee(e){return window.NSStore?NSStore.meta("autosave",e).catch(function(){}):Promise.resolve()}function de(e){e=e===!0;var t=function(){return j().then(function(n){return!n||!r.folderSupported()?r.addon.here()?xt(!1,e).then(function(a){if(a!=="ok")return a;var o=Date.now();return NSStore.meta("lastBackup",o).then(function(){return Ee({name:r.t("ax.name"),last:o,host:location.hostname,addon:!0})}).then(function(){return"ok"})}):"off":(r.addon.here()&&xt(!0,e).catch(function(){}),n.queryPermission({mode:"readwrite"}).then(function(a){return a!=="granted"?"ask":NSStore.auth("authStatus").then(function(o){return!!(o&&o.on)},function(){return!1}).then(function(o){return o?null:(NSStore.docStat?NSStore.docStat().catch(function(){return null}):Promise.resolve(null)).then(function(i){var u=i&&i.n>5e3,c=Date.now();return!e&&u&&H.jsonAt&&c-H.jsonAt<12e4?null:(H.jsonAt=c,NSStore.exportAll().then(function(s){return Nn(n,s,u)}))})}).then(function(){return $e(n).catch(function(){})}).then(function(){var o=Date.now();return se("last",o).then(function(){return NSStore.meta("lastBackup",o)}).then(function(){return Ee({name:ce(n)+" › Data",last:o,host:location.hostname})}).then(function(){return"ok"})})}))}).catch(function(n){return H.err=n,"fail"})};return(navigator.locks&&navigator.locks.request?navigator.locks.request("ns-af-top",t):t()).then(function(n){return H.st=n,K(n==="ask"?"oa.paused":null),n==="ok"&&qe(),n==="ask"&&_n(),n==="ask"&&window.NSStore&&NSStore.meta("autosave").then(function(a){a&&a.name&&!a.paused&&Ee(Object.assign({},a,{paused:!0}))}).catch(function(){}),n})}var Ct=!1;function _n(){if(!(Ct||!r.folderHere())){Ct=!0;var e=function(t){t.target&&t.target.closest&&t.target.closest('[data-act^="folder"],[data-act="af-later"]')||(document.removeEventListener("pointerdown",e,!0),document.removeEventListener("keydown",e,!0),K.later||r.folderAllow())};document.addEventListener("pointerdown",e,!0),document.addEventListener("keydown",e,!0)}}r.browserName=function(){var e=navigator.userAgent;return/Edg(e|A|iOS)?\//.test(e)?"Edge":/OPR\/|Opera/.test(e)?"Opera":navigator.brave?"Brave":/Vivaldi\//.test(e)?"Vivaldi":/SamsungBrowser\//.test(e)?"Samsung Internet":/Firefox\/|FxiOS\//.test(e)?"Firefox":/Chrome\/|CriOS\//.test(e)?"Chrome":/Safari\//.test(e)?"Safari":""},r.onComputer=function(){return!/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent)},r.addonStores={Chrome:"https://chromewebstore.google.com/detail/cgfkgeplflfadejffmomnnhcopjkknpm",Firefox:"https://addons.mozilla.org/en-US/firefox/addon/nsbiz-helper/"},r.isInstalled=function(){return!!(window.matchMedia&&matchMedia("(display-mode: standalone), (display-mode: window-controls-overlay)").matches)||navigator.standalone===!0};function Y(e){!r.folderHere()||!(r.folderSupported()||r.addon.on)||(clearTimeout(H.t),H.t=setTimeout(function(){if(Date.now()-Tt<2e3)return Y(2500);de()},e??1500))}var Tt=0;document.addEventListener("keydown",function(){Tt=Date.now()},!0);function Pt(e){r.toast(r.t("oa.done",{name:e})),qe(),K(null)}r.folderPick=function(){return r.folderHere()?window.showDirectoryPicker({id:"ns-backup",mode:"readwrite",startIn:"documents"}).then(function(e){return _e(e).then(de).then(function(t){if(t==="ok")return Pt(ce(e)+" › Data"),e.name;throw r.toast(r.t("oa.fail"),"bad"),new Error(t)})}):(r.folderHome(),Promise.reject(new Error("elsewhere")))},r.folderAllow=function(){return r.folderHere()?j().then(function(e){return e?e.requestPermission({mode:"readwrite"}).then(function(t){return t!=="granted"?!1:de().then(function(n){return n==="ok"&&Pt(ce(e)+" › Data"),n==="ok"})}):!1}).catch(function(){return!1}):(r.folderHome(),Promise.resolve(!1))},r.folderOff=function(){return _e(null).then(function(){return se("last",null)}).then(function(){return Ee(null)}).then(function(){return window.NSStore?NSStore.autosave("afOff").catch(function(){}):null}).then(function(){r.toast(r.t("oa.offt")),K(null)})},r.folderStatus=function(){if(r.addon.here()&&window.NSStore){var e=function(){return NSStore.meta("lastBackup").then(function(t){return{supported:!0,on:!0,here:!0,addon:!0,allowed:!0,name:r.t("ax.name"),file:ie+".json",last:t||0,canFolder:r.folderSupported()}})};return r.folderSupported()?j().then(function(t){return t?null:e()}).catch(function(){return null}).then(function(t){return t||Dt()}):e().catch(function(){return{supported:!0,on:!1,here:!0}})}return Dt()};function Dt(){return r.folderSupported()?window.NSStore?r.folderHere()?Promise.all([j(),we("last")]).then(function(e){var t=e[0];return t?t.queryPermission({mode:"readwrite"}).then(function(n){return{supported:!0,on:!0,here:!0,name:ce(t)+" › Data",file:"NSBiz Masters.nsbiz",allowed:n==="granted",last:e[1]||0}}):NSStore.meta("autosave").then(function(n){return{supported:!0,on:!1,here:!0,other:n&&n.host!==location.hostname?n:null}})}).catch(function(){return{supported:!0,on:!1,here:!0}}):NSStore.meta("autosave").then(function(e){return e&&e.name?{supported:!0,on:!0,elsewhere:!0,allowed:!e.paused,name:e.name,file:"NSBiz Masters.nsbiz",last:e.last||0,host:e.host||""}:{supported:!0,on:!1}},function(){return{supported:!0,on:!1,home:!1}}):Promise.resolve({supported:!0,on:!1,home:!1}):window.NSStore?NSStore.meta("autodl").then(function(e){return{supported:!1,autodl:!!e}},function(){return{supported:!1}}):Promise.resolve({supported:!1})}function zt(e,t,n,a){return r.folderSupported()?j().then(function(o){return o?o.queryPermission({mode:"readwrite"}).then(function(i){return i!=="granted"?e==="put"?!1:null:F(o,t).then(function(u){if(e==="put")return Z(u,n,a).then(function(){return!0});var c=new RegExp(a,"i");return ht(u).then(function(s){var l=s.filter(function(d){return c.test(d)}).sort().pop();return l?u.getFileHandle(l).then(function(d){return d.getFile()}).then(function(d){return{name:l,blob:d}}):null})})}):e==="put"?!1:null}).catch(function(){return e==="put"?!1:null}):Promise.resolve(e==="put"?!1:null)}var X={n:0,wait:{}};r.folderFile=function(e,t,n,a){return r.folderHere()?zt(e,t,n,a):window.top===window?Promise.resolve(e==="put"?!1:null):new Promise(function(o){var i="f"+ ++X.n+"-"+Date.now(),u=setTimeout(function(){delete X.wait[i],o(e==="put"?!1:null)},6e3);X.wait[i]=function(c){clearTimeout(u),o(c)};try{window.top.postMessage({nsf:e,id:i,path:t,name:n,data:a},"*")}catch{clearTimeout(u),o(e==="put"?!1:null)}})},window.addEventListener("message",function(e){var t=e.data;if(!(!t||typeof t!="object")){if(t.nsfr&&X.wait[t.nsfr]){var n=X.wait[t.nsfr];delete X.wait[t.nsfr],n(t.res);return}if(!(!t.nsf||!t.id||!r.folderHere()||!e.source)){var a="";try{a=new URL(e.origin).hostname}catch{return}!/(^|\.)niveshsahayak\.in$|^localhost$|^127\.0\.0\.1$/.test(a)||!/^(put|find)$/.test(t.nsf)||!Array.isArray(t.path)||zt(t.nsf,t.path.slice(0,4),String(t.name||""),t.data).then(function(o){e.source.postMessage({nsfr:t.id,res:o},e.origin)})}}}),r.folderWrite=function(){return Y(),Promise.resolve(!0)};function K(e){var t=r.$("#ns-afbar");if(!e){t&&t.remove();return}if(!(t||!document.body||K.later||window.top!==window)){t=r.el("div",{id:"ns-afbar",class:"remind",role:"status"}),t.innerHTML='<div class="wrap"><span></span><button type="button" class="btn" data-act="folder-allow"></button><button type="button" class="btn" data-act="af-later"></button></div>',r.$("span",t).textContent=r.t(e),r.$('[data-act="folder-allow"]',t).textContent=r.t("oa.resume"),r.$('[data-act="af-later"]',t).textContent=r.t("later");var n=r.$("#main")||document.body;n.insertBefore(t,n.firstChild)}}document.addEventListener("ns-saved",function(){Y()}),document.addEventListener("ns-autosave",function(e){e.detail==="chg"&&Y()});function Bt(){if(!(window.top!==window||!window.NSStore)){if(r.addon.here()&&NSStore.ready().then(function(){r.addonStart(),Y(800)}).catch(function(){}),!r.folderSupported()){ft&&r.folderHere()&&r.openMyData&&(r._mdTab="af",r.openMyData());return}if(!r.folderHere()){location.origin!==Se.origin&&j().then(function(e){e&&_e(null)}).catch(function(){});return}NSStore.ready().then(function(){return j().then(function(e){e&&Y(200)})}).then(function(){ft&&r.openMyData&&(r._mdTab="af",r.openMyData())}).catch(function(){})}}document.readyState==="complete"?setTimeout(Bt,1500):window.addEventListener("load",function(){setTimeout(Bt,1500)});function Qe(e){r.folderSupported()||!r.folderHere()||!window.NSStore||r.addon.on||Promise.all([NSStore.meta("autodl"),NSStore.meta("lastBackup"),NSStore.list("doc"),NSStore.list("party")]).then(function(t){if(!(!t[0]||!t[2].length&&!t[3].length)&&!(!e&&Date.now()-(t[1]||0)<20*36e5))return r.downloadBackup()}).catch(function(){})}window.top===window&&(setTimeout(function(){Qe()},6e3),setInterval(function(){Qe()},36e5)),r.splitStore=function(){var e=navigator.userAgent;return/AppleWebKit/.test(e)&&!/Chrome\/|Chromium\/|Edg\//.test(e)};function Ot(){if(!(!r.splitStore()||window.top!==window||dt()||!window.NSStore||r.$("#ns-wknote"))){try{if(localStorage.getItem("ns-wk-note"))return}catch{return}var e=r.$("#ns-side a[data-ic=app]"),t=e?e.href:"https://app.niveshsahayak.in/",n=location.hostname.split(".")[0],a=location.origin===Se.origin||!/niveshsahayak\.in$/.test(location.hostname)?t:t.replace(/\/?$/,"/")+"#do/"+n+"/",o=r.el("div",{id:"ns-wknote",class:"remind",role:"note"});o.innerHTML='<div class="wrap"><span></span><a class="btn primary" data-ic="app"></a><button type="button" class="btn" data-wk-ok data-ic="check"></button></div>',r.$("span",o).textContent=r.t("wk.note");var i=r.$("a",o);i.href=a,i.textContent=r.t("wk.open"),r.$("[data-wk-ok]",o).textContent=r.t("wk.ok"),r.$("[data-wk-ok]",o).onclick=function(){try{localStorage.setItem("ns-wk-note","1")}catch{}o.remove()};var u=r.$("#main")||document.body;u.insertBefore(o,u.firstChild)}}document.readyState==="complete"?setTimeout(Ot,1200):window.addEventListener("load",function(){setTimeout(Ot,1200)});var Me=/^ns-(aato|tally-led|prl|bc-set|gstcal|gstcal-told|gstcal-note|pl-draft-.+|hsn-band|stock-(sv|lv|mv)|gstin-recent|c8|g1|g3|td|dash|qe|period|ageing|tb-style|lg-view|rep-col|rep-smby|pack|dens|tsize)$/,Ue=Storage.prototype.setItem,qt=Storage.prototype.removeItem,ee={},_t=0;function Ae(e){if(e){try{Ue.call(localStorage,"ns-prefs-t",JSON.stringify(e))}catch{}return e}try{return JSON.parse(localStorage.getItem("ns-prefs-t")||"{}")||{}}catch{return{}}}function Ht(){var e=ee;ee={},!(!Object.keys(e).length||!window.NSStore)&&NSStore.ready().then(function(t){if(t!=="vault"){Object.assign(ee,e);return}return NSStore.meta("prefs").then(function(n){return n=n||{},Object.keys(e).forEach(function(a){(!n[a]||(n[a].t||0)<=e[a].t)&&(n[a]=e[a])}),NSStore.meta("prefs",n)})}).catch(function(){})}function It(e,t){var n=Date.now(),a=Ae();a[e]=n,Ae(a),ee[e]={v:t,t:n},clearTimeout(_t),_t=setTimeout(Ht,800)}try{Storage.prototype.setItem=function(e,t){Ue.call(this,e,t),this===window.localStorage&&Me.test(e)&&It(e,String(t))},Storage.prototype.removeItem=function(e){qt.call(this,e),this===window.localStorage&&Me.test(e)&&It(e,null)}}catch{}function Ve(){window.NSStore&&NSStore.ready().then(function(e){if(e==="vault")return NSStore.meta("prefs").then(function(t){t=t||{};for(var n=Ae(),a={},o=0,i=0;i<localStorage.length;i++){var u=localStorage.key(i);Me.test(u)&&(a[u]=1)}Object.keys(t).forEach(function(c){var s=t[c];if(!(!Me.test(c)||!s||(n[c]||0)>=(s.t||0))){try{s.v==null?qt.call(localStorage,c):Ue.call(localStorage,c,s.v)}catch{return}n[c]=s.t,o++}}),Object.keys(a).forEach(function(c){t[c]&&(t[c].t||0)>=(n[c]||0)||(ee[c]={v:localStorage.getItem(c),t:n[c]||Date.now()})}),Ae(n),Object.keys(ee).length&&Ht(),o&&document.dispatchEvent(new CustomEvent("ns-prefs",{detail:o}))})}).catch(function(){})}r.prefPull=Ve,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ve):setTimeout(Ve,0);var Hn=0;r.mdRow=function(e,t,n,a){var o=r.esc,i=n?"md-tip-"+ ++Hn:"";return'<div class="md-row"><div class="md-rl"><b>'+o(e)+"</b>"+(n?'<button type="button" class="hp-q" data-md-tip aria-expanded="false" aria-controls="'+i+'" aria-label="'+o(r.t("hp.btn",{what:e}))+'" title="'+o(r.t("hp.btn",{what:e}))+'">?</button>':"")+(t?'<span class="md-st">'+t+"</span>":"")+(n?'<p class="hp-tip" id="'+i+'" hidden>'+o(n)+"</p>":"")+"</div>"+(a?'<div class="md-rb">'+a+"</div>":"")+"</div>"},r.openMyData=function(){var e=r.$("#ns-mydata");if(e){var t=r.$("[data-mydata-body]",e);e.classList.add("md-dlg"),e.open||(t.innerHTML='<p class="soft">'+r.esc(r.t("md.loading"))+"</p>",clearTimeout(r._mdSlow),r._mdSlow=setTimeout(function(){if(!(!e.open||!/md-loading|^<p class="soft">/.test(t.innerHTML)||r.$(".md-wrap",t))){t.innerHTML='<p class="note">'+r.esc(r.t("md.slow"))+'</p><div class="md-bar"><button type="button" class="btn sm primary" data-md-reload>'+r.esc(r.t("md.reload"))+"</button></div>";var n=r.$("[data-md-reload]",t);n&&n.addEventListener("click",function(){location.reload()})}},8e3),e.showModal?e.showModal():e.setAttribute("open","")),Promise.all(["biz","party","item","doc"].map(function(n){return NSStore.list(n)})).then(function(n){return Promise.all([r.folderStatus(),NSStore.meta("lastBackup")]).then(function(a){return[n,a[0],a[1]]})}).then(function(n){var a=n[0],o=n[1],i=n[2],u=NSStore.mode()==="vault",c=r.t,s=r.esc,l=function(A,V,ge){return'<button type="button" class="btn sm'+(ge?" primary":"")+'" data-act="'+A+'">'+s(c(V))+"</button>"},d=i?new Date(i).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"}):c("md.never"),f='<i class="md-dot on"></i>',p='<i class="md-dot"></i>',v='<i class="md-dot warn"></i>',b=o.supported?o.home===!1?v+s(c("oa.nohome")):o.on?(o.allowed?f+s(c("md2.on")):v+s(c("md2.ask")))+' · <bdi class="mono">'+s(o.name)+"</bdi>"+(o.elsewhere&&o.host?" · "+s(c("oa.by",{host:o.host})):""):p+s(c("md2.off")):"",y=r.folderHere(),S=y?"":" ↗",m=function(A,V,ge){return'<button type="button" class="btn sm'+(ge?" primary":"")+'" data-act="'+A+'">'+s(c(V))+S+"</button>"},g='<label class="md-chk"><input type="checkbox" data-autodl'+(o.autodl?" checked":"")+"> <b>"+s(c("oa.dl"))+'</b></label><p class="soft">'+s(c("oa.dlp"))+"</p>",k=o.supported&&o.on&&y&&!r.isInstalled()?'<p class="note">'+s(c("oa.inst2",{b:r.browserName()||c("oa.thisbr")}))+' <button type="button" class="btn sm" data-desk-install>'+s(c("desk.install"))+"</button></p>":"",P=function(A){return new Date(A).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})},M=o.addon?r.mdRow(c("ax.t"),f+s(c("md2.on"))+' · <bdi class="mono">'+s(o.name)+"</bdi>"+(o.last?"<br>"+s(c("md.last"))+" "+s(P(o.last)):""),c("ax.tip"),l("addon-show","ax.open",1)+l("addon-now","ax.now")+l("addon-restore","ax.restore"))+(o.canFolder?'<p class="soft">'+s(c("ax.folder"))+'</p><div class="md-bar">'+m("folder-pick","md.choose")+"</div>":""):"",C=!o.addon&&r.onComputer()&&r.addonStores[r.browserName()],w=C?'<p class="note">'+s(c("ax.get",{b:r.browserName()}))+' <a class="btn sm" href="'+C+'" target="_blank" rel="noopener">'+s(c("ax.getbtn",{b:r.browserName()}))+" ↗</a></p>":"",N=o.addon?M:o.supported?k+r.mdRow(c("oa.t"),b+(o.on&&o.last?"<br>"+s(c("md.last"))+" "+s(new Date(o.last).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})):""),o.on?c("oa.on",{file:o.file||ie+".json",name:o.name})+(o.allowed?"":" "+c("oa.ask")):c("oa.off"),o.home===!1?"":o.elsewhere?m("folder-pick","oa.open",1):o.on?(o.allowed?"":m("folder-allow","md.allow",1))+l("folder-off","md.turnoff"):m("folder-pick","md.choose",1))+(o.other?'<p class="note">'+s(c("oa.other",{host:o.other.host||""}))+"</p>":"")+'<p class="soft">'+s(c("oa.all"))+" "+s(c(y?"oa.here":"oa.away2"))+"</p>":"<p>"+p+s(c("ux.af.pc"))+'</p><div class="md-bar">'+l("backup","md.save",1)+"</div>"+g;N=w+N;var L='<label class="btn sm">'+s(c("md.restore"))+'<input type="file" accept=".nsbiz,.json,application/json" data-act="restore" multiple hidden></label>',x=!!(window.NSApp&&NSApp.openUrl),B=location.origin===Se.origin?"":'<a class="btn sm" href="'+(x?'#do/my/" data-close-box':'https://my.niveshsahayak.in/" target="_blank" rel="noopener"')+">"+s(c("md2.open"))+(x?"":" ↗")+"</a>",ze=[["ov","md2.ov"],["bk","md2.bk"],["af","md2.folder"],["ac","b3.ac.t"]],Q=r._mdTab&&ze.some(function(A){return A[0]===r._mdTab})?r._mdTab:"ov",W=function(A,V){return'<section class="md-pane" role="tabpanel" id="md-p-'+A+'" aria-labelledby="md-t-'+A+'" data-md-pane="'+A+'"'+(A===Q?"":" hidden")+">"+V+"</section>"};t.innerHTML='<div class="md-wrap"><div class="md-nav" role="tablist" aria-orientation="vertical">'+ze.map(function(A){return'<button type="button" role="tab" id="md-t-'+A[0]+'" aria-controls="md-p-'+A[0]+'" aria-selected="'+(A[0]===Q)+'" tabindex="'+(A[0]===Q?0:-1)+'" data-md-tab="'+A[0]+'" data-ic="'+{ov:"home",bk:"data",af:"save",ac:"send"}[A[0]]+'">'+s(c(A[1]))+"</button>"}).join("")+'</div><div class="md-panes">'+W("ov",'<table class="md-counts"><tr>'+[[a[0],"md.biz"],[a[1],"md.party"],[a[2],"md.item"],[a[3],"md.doc"]].map(function(A){return"<td><b>"+A[0].length+"</b><span>"+s(c(A[1]))+"</span></td>"}).join("")+'</tr></table><dl class="md-stat"><div><dt>'+s(c("md2.where"))+"</dt><dd>"+(u?f:v)+s(c(u?"desk.shared":"desk.local"))+'<button type="button" class="hp-q" data-md-tip aria-expanded="false" aria-controls="md-tip-w" aria-label="'+s(c("hp.btn",{what:c("md2.where")}))+'">?</button></dd></div><div><dt>'+s(c("md.last").replace(/[:：]\s*$/,""))+"</dt><dd>"+(i?f:v)+s(d)+"</dd></div>"+(o.supported?"<div><dt>"+s(c("md2.folder"))+"</dt><dd>"+b+"</dd></div>":"")+'</dl><p class="hp-tip" id="md-tip-w" hidden>'+s(c(u?"md.shared":"md.local"))+'</p><div class="md-bar">'+l("backup","md.save",1)+L+B+"</div>")+W("bk",r.mdRow(c("md2.file"),(i?f:v)+s(c("md.last"))+" "+s(d),c("md.move"),l("backup","md.save",1)+L))+W("af",N)+W("ac","")+"</div></div>",(r.mdExt||[]).forEach(function(A){try{A(t)}catch{}})}).catch(function(){t.innerHTML='<p class="note bad">'+r.esc(r.t("md.err"))+"</p>"})}};function jt(e,t){var n=e.closest(".md-wrap"),a=e.getAttribute("data-md-tab");r._mdTab=a,r.$$("[data-md-tab]",n).forEach(function(o){var i=o===e;o.setAttribute("aria-selected",i),o.tabIndex=i?0:-1}),r.$$(".md-pane",n).forEach(function(o){o.hidden=o.getAttribute("data-md-pane")!==a}),t&&e.focus()}document.addEventListener("keydown",function(e){var t=e.target.closest&&e.target.closest("[data-md-tab]");if(!(!t||!/^(Arrow(Up|Down|Left|Right)|Home|End)$/.test(e.key))){var n=r.$$("[data-md-tab]",t.parentNode),a=n.indexOf(t),o=n.length,i=e.key==="ArrowUp"||e.key===(document.documentElement.dir==="rtl"?"ArrowRight":"ArrowLeft");a=e.key==="Home"?0:e.key==="End"?o-1:i?(a-1+o)%o:(a+1)%o,e.preventDefault(),jt(n[a],!0)}}),document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-act]"),n=e.target.closest&&e.target.closest("[data-md-tab],[data-md-tip]");if(n&&n.hasAttribute("data-md-tab"))jt(n);else if(n){var a=document.getElementById(n.getAttribute("aria-controls")),o=a.hidden;a.hidden=!o,n.setAttribute("aria-expanded",o)}if(t){var i=t.getAttribute("data-act");if(i==="backup")r.downloadBackup().then(function(){document.getElementById("my-app")?document.dispatchEvent(new CustomEvent("ns-data")):r.openMyData()});else if(i==="folder-pick")r.folderPick().then(fe,function(){});else if(i==="folder-allow")r.folderAllow().then(fe);else if(i==="folder-off")r.folderOff().then(fe);else if(i==="af-later")K.later=!0,K(null);else if(i==="addon-show")r.addon.show().catch(function(){r.toast(r.t("ax.fail"),"bad")});else if(i==="addon-now")t.disabled=!0,r.addon.now().then(function(c){r.toast(r.t(c==="ok"?"ax.saved":"ax.fail"),c==="ok"?"":"bad"),fe()});else if(i==="addon-restore")r.addonRestore().then(fe,function(){});else if(i==="my-data")r._mdTab=t.getAttribute("data-tab")||"ov",r.openMyData();else if(i==="remind-later"){var u=r.$("#ns-remind");u&&(u.hidden=!0),NSStore.meta("lastBackup",Date.now()-4*864e5)}}});function fe(){r.$("#ns-mydata[open]")&&r.openMyData()}document.addEventListener("change",function(e){if(!(!e.target.matches||!e.target.matches("[data-autodl]"))){var t=e.target.checked;NSStore.meta("autodl",t?!0:null).then(function(){r.toast(r.t(t?"oa.dlon":"oa.dloff")),t&&Qe(!0)})}}),document.addEventListener("change",function(e){var t=e.target;if(t.getAttribute&&t.getAttribute("data-act")==="restore"&&t.files&&t.files[0]){var n=[].slice.call(t.files);n.slice(1).reduce(function(a,o){return a.then(function(){return r.restoreFromFile(o)})},r.restoreFromFile(n[0])).then(function(){r.onRestore&&r.onRestore(),document.getElementById("my-app")||r.openMyData()},function(){}),t.value=""}}),(function(){function e(){var o=document.querySelector("header.hd"),i=o&&o.getClientRects().length&&/sticky|fixed/.test(getComputedStyle(o).position)?o.offsetHeight:0;document.documentElement.style.setProperty("--hd-h",i+"px")}function t(){var o=document.querySelector(".tool-top");if(o){var i=parseFloat(getComputedStyle(o).top)||0,u=getComputedStyle(o).position==="sticky";u&&document.documentElement.style.setProperty("--bar-h",o.offsetHeight+"px"),o.classList.toggle("stuck",u&&window.scrollY>0&&o.getBoundingClientRect().top<=i+16)}}function n(){var o=document.querySelector("#tool .actions"),i=document.querySelector("#tool .tool-top");!o||!i||o.querySelector(".act-x")||["history","new"].forEach(function(u){var c=i.querySelector('[data-do="'+u+'"]');if(c){var s=document.createElement("button");s.type="button",s.className="btn act-x",s.setAttribute("data-noic","");var l=function(){s.innerHTML=c.innerHTML};l(),new MutationObserver(l).observe(c,{childList:!0,subtree:!0,characterData:!0}),s.addEventListener("click",function(){c.click()}),o.insertBefore(s,o.firstChild)}})}function a(){e(),t(),n()}window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",a),window.ResizeObserver&&document.addEventListener("DOMContentLoaded",function(){var o=document.querySelector("header.hd");o&&new ResizeObserver(a).observe(o)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a):a()})(),r.defaultBiz=function(e){var t=new URLSearchParams(location.search).get("biz")||((window.NS_CFG||{}).inApp?r.curBiz():""),n=t?NSStore.get("biz",t).catch(function(){}):Promise.resolve();return n.then(function(a){return a||(e&&e.defBiz?NSStore.get("biz",e.defBiz).catch(function(){}):NSStore.list("biz").then(function(o){return o&&o.length===1?o[0]:void 0},function(){}))})},r.curBiz=function(){var e="";try{e=sessionStorage.getItem("ns-app-biz")||""}catch{}if(!e)try{e=localStorage.getItem("ns-app-biz")||"",e&&sessionStorage.setItem("ns-app-biz",e)}catch{}return e},r.setCurBiz=function(e){try{e?(sessionStorage.setItem("ns-app-biz",e),localStorage.setItem("ns-app-biz",e)):(sessionStorage.removeItem("ns-app-biz"),localStorage.removeItem("ns-app-biz"))}catch{}},r.liveDraft=function(e){return!e||!e.id?Promise.resolve(e):NSStore.get("doc",e.id).then(function(t){return t?e:null},function(){return e})};var Le={defBiz:1,remindDays:1,features:1,byBiz:1,bizSplit:1,pin:1,closed:1,prefs:1};r.CFG_GLOBAL=Le,r.bizCache=[];function pe(e){return e==null?e:JSON.parse(JSON.stringify(e))}r.bizIdOf=function(e,t){if(!e)return"";if(t=t||r.bizCache||[],typeof e=="string")return e;if(e.id&&t.some(function(o){return o.id===e.id}))return e.id;var n=String(e.name||"").trim().toLowerCase(),a=n&&t.filter(function(o){return String(o.name||"").trim().toLowerCase()===n})[0];return a?a.id:""},r.cfgFor=function(e,t,n){e=e||{};var a=r.bizIdOf(t,n),o=a&&e.byBiz&&e.byBiz[a]||{},i=pe(e)||{};return Object.keys(o).forEach(function(u){Le[u]||(i[u]=pe(o[u]))}),delete i.byBiz,delete i.bizSplit,Object.defineProperty(i,"_biz",{value:a,enumerable:!1}),i},r.cfgSave=function(e,t,n){return Object.keys(n||{}).forEach(function(a){a==="byBiz"||a==="bizSplit"||a.charAt(0)==="_"||(Le[a]||!t?e[a]=pe(n[a]):(e.byBiz=e.byBiz||{},(e.byBiz[t]=e.byBiz[t]||{})[a]=pe(n[a])))}),e},r.cfgSplit=function(e,t){return!e||e.bizSplit||!t||!t.length?!1:(e.byBiz=e.byBiz||{},t.forEach(function(n){if(!(!n||!n.id)){var a=e.byBiz[n.id]=e.byBiz[n.id]||{};Object.keys(e).forEach(function(o){!Le[o]&&o.charAt(0)!=="_"&&!(o in a)&&(a[o]=pe(e[o]))})}}),e.bizSplit=1,!0)},r.loadCfg=function(){return Promise.all([NSStore.meta("settings"),NSStore.list("biz")]).then(function(e){var t=e[0]||{};return r.bizCache=e[1]||[],r.cfgSplit(t,r.bizCache)?NSStore.meta("settings",t).then(function(){return t},function(){return t}):t})},r.creditAsk=function(e,t,n,a,o){var i=window.NSBooks;return!i||!i.creditCheck||!String(t||"").trim()||!window.NSStore?Promise.resolve():Promise.all([NSStore.list("party"),NSStore.list("doc")]).then(function(u){var c=u[0].filter(function(d){return i.key(d.name)===i.key(t)})[0];if(!(!c||!(+c.climit>0||+c.cdays>0||c.cpolicy))){var s=i.creditCheck(u[1],e,c,n,a||r.today(),o);if(s.any){var l=[s.over?r.t("bw.cr_over",{name:c.name,limit:r.money(s.limit),now:r.money(Math.max(0,s.bal)),after:r.money(s.after)}):"",s.late?r.t("bw.cr_late",{name:c.name,no:s.oldest.no||"",d:s.overdueDays,a:r.money(s.oldest.left)}):""].filter(Boolean).join(" ");if(s.block)throw r.toast(l+" "+r.t("bw.cr_block",{name:c.name}),"bad"),new Error("cancel");return(r.ask?r.ask(l+" "+r.t("bw.cr_ask")):Promise.resolve(window.confirm(l))).then(function(d){if(!d)throw new Error("cancel")})}}})},r.creditAskDoc=function(e,t){var n=window.NSBooks,a=e&&e.buyer&&String(e.buyer.name||"").trim();if(!n||!a)return Promise.resolve();var o="p:"+n.key(a),i=0;try{n.postings(e).forEach(function(u){u.a===o&&(i+=u.dr-u.cr)})}catch{return Promise.resolve()}return i>.004?r.creditAsk(e.seller&&e.seller.name,a,Math.round(i*100)/100,e.date,t):Promise.resolve()},r.cfgEdit=function(e,t,n){return r.loadCfg().then(function(a){var o=r.bizIdOf(e),i=r.cfgFor(a,o);return t(i),r.cfgSave(a,o,i),NSStore.meta("settings",a,n).then(function(){return a})})},r.active=function(e){return(e||[]).filter(function(t){return!t||!t.inactive})},r.forBiz=function(e,t){var n=r.bizIdOf(t);return(e||[]).filter(function(a){return!a||!a.biz||!n||a.biz===n})},r.liveSeller=function(e,t,n){var a=String(e&&e.name||"").trim().toLowerCase();function o(i){return String(i.name||"").trim().toLowerCase()===a}return NSStore.list("biz").then(function(i){if(!i||!i.length)return null;var u=n&&(new URLSearchParams(location.search).get("biz")||((window.NS_CFG||{}).inApp?r.curBiz():"")),c=u&&i.filter(function(s){return s.id===u})[0];return c?o(c)?null:c:a&&i.some(o)?null:r.defaultBiz(t).then(function(s){return s||null})},function(){return null})};var Ke={debtors:["grp.debtors","Sundry Debtors"],creditors:["grp.creditors","Sundry Creditors"]};function Ft(e){var t=r.t?r.t(Ke[e][0]):"";return t&&t!==Ke[e][0]?t:Ke[e][1]}r.groupsOf=function(e,t){var n=(e&&e[t]||[]).filter(function(a){return a&&a.id&&String(a.name||"").trim()});return t!=="party"?n.slice():[{id:"debtors",name:Ft("debtors"),under:"",builtin:!0},{id:"creditors",name:Ft("creditors"),under:"",builtin:!0}].concat(n)};function Ne(e,t){return e.filter(function(n){return n.id===t})[0]}function Rt(e,t,n){var a=t.under?Ne(e,t.under):null,o=n?t.builtin?t.id:a&&a.builtin?a.id:a&&a.under||"debtors":a?a.id:t.id;return{id:t.id,name:t.name,top:o,under:t.under||""}}r.partyGroup=function(e,t){var n=r.groupsOf(t,"party"),a=e&&e.group&&Ne(n,e.group);return a||(a=Ne(n,e&&e.role==="supplier"?"creditors":"debtors")),Rt(n,a,!0)},r.itemGroup=function(e,t){var n=r.groupsOf(t,"item"),a=e&&e.group&&Ne(n,e.group),o=String(e&&e.cat||"").trim().toLowerCase();return!a&&o&&(a=n.filter(function(i){return String(i.name).trim().toLowerCase()===o})[0]),a?Rt(n,a,!1):{id:"",name:"",top:"",under:""}};var te=null,In=null;r.dispatch=function(e){return te&&!e?Promise.resolve(te):window.NSStore?In=NSStore.meta("dispatch").then(function(t){return te={tr:t&&t.tr||[],veh:t&&t.veh||[]},te},function(){return te||{tr:[],veh:[]}}):Promise.resolve({tr:[],veh:[]})},r.dispatchSave=function(e){return r.dispatch(!0).then(function(t){return e(t),NSStore.meta("dispatch",{tr:t.tr,veh:t.veh}).then(function(){return te=t,t})})},r.EWB_TT=[["","Auto (Regular, or Bill To - Ship To)"],["1","Regular"],["2","Bill To - Ship To"],["3","Bill From - Dispatch From"],["4","Combination of 2 and 3"]],r.ewbDay=function(e){e=String(e||"").trim();var t=e.match(/^(\d{4})-(\d{2})-(\d{2})/);return t?t[0]:(t=e.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/),t?t[3]+"-"+("0"+t[2]).slice(-2)+"-"+("0"+t[1]).slice(-2):"")},r.gstRatesFor=function(e){var t=[["2026-02-01",[0,.1,.25,1.5,3,5,12,18,40]],["2025-09-22",[0,.1,.25,1.5,3,5,12,18,28,40]],["",[0,.1,.25,3,5,12,18,28]]];return t.filter(function(n){return String(e||"")>=n[0]})[0][1]},r.noPick=function(e){var t=String(e||"").trim();if(!t)return function(){return!0};var n=[],a=[],o=!0;return t.split(/[,;]+/).forEach(function(i){if(i=i.trim(),!!i){var u=/^(\d+)\s*(?:-|to)\s*(\d+)$/i.exec(i),c=/^\d+$/.test(i);if(u){var s=+u[1],l=+u[2];if(s>l){var d=s;s=l,l=d}n.push([s,l])}else c?n.push([+i,+i]):/[A-Za-z/\\]/.test(i)?a.push(i.replace(/\s+/g,"").toUpperCase()):o=!1}}),!o||!n.length&&!a.length?null:function(i){var u=String(i||"").replace(/\s+/g,"").toUpperCase();if(a.indexOf(u)>=0)return!0;var c=/(\d+)\D*$/.exec(u);if(!c)return!1;var s=+c[1];return n.some(function(l){return s>=l[0]&&s<=l[1]})}},r.vehNo=function(e){return String(e||"").toUpperCase().replace(/[\s.\-]/g,"")};var We=[["veh",/(^|-)(veh|dpveh)$/],["tname",/(^|-)(tname|dptname)$/],["tid",/(^|-)tid$/],["driver",/(^|-)driver$/],["dphone",/(^|-)dphone$/]];function xe(e){for(var t=e&&e.id||"",n=0;n<We.length;n++)if(We[n][1].test(t))return We[n][0];return""}function jn(e){return e.closest("fieldset,details,.fg,form,dialog")||document}function U(e,t){for(var n=e.querySelectorAll("input"),a=0;a<n.length;a++)if(xe(n[a])===t)return n[a];return null}function Ce(e,t){!e||!t||String(e.value||"").trim()||(e.value=t,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))}function $t(e,t){var n="ns-dl-"+e,a=document.getElementById(n);a||(a=document.createElement("datalist"),a.id=n,document.body.appendChild(a));var o=e==="veh"?t.veh.map(function(i){return[i.no,[i.type,i.driver].filter(Boolean).join(" · ")]}):e==="tname"?t.tr.map(function(i){return[i.name,i.tid||""]}):e==="tid"?t.tr.filter(function(i){return i.tid}).map(function(i){return[i.tid,i.name]}):e==="driver"?t.veh.filter(function(i){return i.driver}).map(function(i){return[i.driver,i.no]}):[];return a.innerHTML=o.map(function(i){return'<option value="'+r.esc(i[0])+'"'+(i[1]?' label="'+r.esc(i[1])+'"':"")+">"}).join(""),n}document.addEventListener("focusin",function(e){var t=e.target,n=t&&t.tagName==="INPUT"&&xe(t);!n||n==="dphone"||r.dispatch().then(function(a){var o=$t(n,a);t.getAttribute("list")||t.setAttribute("list",o)})}),document.addEventListener("change",function(e){var t=e.target,n=t&&t.tagName==="INPUT"&&xe(t),a=String(t&&t.value||"").trim();if(!(!n||!a||!window.NSStore)){var o=jn(t);r.dispatch().then(function(i){if(n==="veh"){var u=r.vehNo(a),c=i.veh.filter(function(S){return r.vehNo(S.no)===u})[0];if(t.value!==u&&/^[A-Z]{2}\d/.test(u)&&(t.value=u,t.dispatchEvent(new Event("input",{bubbles:!0}))),c){Ce(U(o,"driver"),c.driver),Ce(U(o,"dphone"),c.dphone);return}if(!/^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{3,4}$|^(TR|BH)/.test(u))return;var s=U(o,"tname"),l=s&&i.tr.filter(function(S){return r.key0(S.name)===r.key0(s.value)})[0],d=U(o,"driver"),f=U(o,"dphone");return r.dispatchSave(function(S){S.veh.some(function(m){return r.vehNo(m.no)===u})||S.veh.push({id:"v"+Date.now().toString(36),no:u,tr:"",driver:d?d.value.trim():"",dphone:f?f.value.trim():""})})}if(n==="tname"||n==="tid"){var p=n==="tname"?i.tr.filter(function(S){return r.key0(S.name)===r.key0(a)})[0]:i.tr.filter(function(S){return String(S.tid||"").toUpperCase()===a.toUpperCase()})[0];if(p){Ce(U(o,"tname"),p.name),Ce(U(o,"tid"),p.tid);return}if(n!=="tname")return;var v=U(o,"tid"),b=U(o,"veh"),y=b?r.vehNo(b.value):"";return r.dispatchSave(function(S){var m=S.tr.filter(function(g){return r.key0(g.name)===r.key0(a)})[0];m||(m={id:"t"+Date.now().toString(36),name:a,tid:v?v.value.trim().toUpperCase():""},S.tr.push(m))})}})}}),r.key0=function(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")};var Fn=/invoice|billing|bill\s?book|accounting|gst\s?software|vyapar|khatabook|zoho|tally|busy|marg|quickbooks|refrens|swipe/i;r.sponsor=function(){var e=r.$("[data-sponsor]");if(!(!e||r._sp)){r._sp=!0;var t=/Calcutta|Kolkata/.test((Intl.DateTimeFormat().resolvedOptions()||{}).timeZone||""),n=function(){return'<p class="sp-promo"><a href="https://promo.niveshsahayak.in/" target="_blank" rel="noopener">'+r.esc(r.t("sp.promo"))+" →</a></p>"},a=function(i){var u=i.imgs&&i.imgs.length?i.imgs[Math.floor(Math.random()*i.imgs.length)]:i.img_icon||"";return'<a class="sponsor" href="'+r.esc(i.href)+'" target="_blank" rel="'+(i.own?"noopener":"sponsored noopener")+'">'+(u?'<img src="'+r.esc(u)+'" alt="" loading="lazy" width="96" height="96">':"")+"<span><small>"+r.esc(i.tag||r.t("sp.label"))+"</small><b>"+r.esc(i.title||"")+"</b>"+(i.line?"<span>"+r.esc(i.line)+"</span>":"")+(i.cta?"<em>"+r.esc(i.cta)+" →</em>":"")+"</span></a>"},o=function(i){var u=0,c=function(){e.innerHTML=(i.length?a(i[u%i.length]):"")+n()};c(),e.hidden=!1,document.addEventListener("ns-lang",c),!(e.getAttribute("data-sponsor")!=="rotate"||i.length<2)&&setInterval(function(){document.hidden||e.matches(":hover,:focus-within")||(e.classList.add("sp-out"),setTimeout(function(){u++,c(),e.classList.remove("sp-out")},250))},3e4)};fetch("https://share.groupchaton.com/promos.json",{mode:"cors"}).then(function(i){return i.json()}).then(function(i){for(var u=(i.promos||[]).filter(function(d){return!d||!d.href||(d.own||d.family)&&d.family!=="designs"||d.india&&!t?!1:!Fn.test([d.title,d.line,d.href].join(" "))}),c=u.length-1;c>0;c--){var s=Math.floor(Math.random()*(c+1)),l=u[c];u[c]=u[s],u[s]=l}o(u)}).catch(function(){o([])})}};var Ge={},Rn=[["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H"],["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk"]];r.loadJs=function(e,t){return Ge[e]||(Ge[e]=new Promise(function(n,a){var o=document.createElement("script");o.src=e,t&&(o.integrity=t,o.crossOrigin="anonymous"),o.referrerPolicy="no-referrer",o.onload=n,o.onerror=function(){delete Ge[e],a(new Error("load"))},document.head.appendChild(o)}))},r.dropHints=function(e){Array.prototype.forEach.call(e.querySelectorAll(".ph"),function(t){t.tagName==="P"?t.remove():t.style.visibility="hidden"})};var Qt={a4:[210,297],a5:[148,210],a3:[297,420],a6:[105,148],letter:[215.9,279.4],legal:[215.9,355.6],th80:[80,0],th58:[58,0]},Je={a4:["A4 (normal page)","size:A4;margin:0"],a5:["A5 (half page)","size:A5;margin:0"],a3:["A3 (large sheet)","size:297mm 420mm;margin:0"],a6:["A6 (quarter page)","size:105mm 148mm;margin:0"],letter:["Letter (US, 8.5 × 11 in)","size:215.9mm 279.4mm;margin:0"],legal:["Legal (US, 8.5 × 14 in)","size:215.9mm 355.6mm;margin:0"],th80:["Thermal roll 80 mm","size:80mm 297mm;margin:0"],th58:["Thermal roll 58 mm","size:58mm 297mm;margin:0"]};r.longTasks=[];try{new PerformanceObserver(function(e){e.getEntries().forEach(function(t){if(!(t.duration<200)){r.longTasks.push([Math.round(t.startTime),Math.round(t.duration),location.hash||"/"]),r.longTasks.length>100&&r.longTasks.shift();try{localStorage.getItem("ns-perf")==="1"&&console.warn("Slow: "+Math.round(t.duration)+" ms on "+(location.hash||"/"))}catch{}}})}).observe({type:"longtask",buffered:!0})}catch{}r.eachSeq=function(e,t,n){n=n||{},e=e||[];var a=e.length,o=null,i=!1,u=0,c=0,s=Date.now(),l=n.label||r.t("prog.work");function d(){o&&(o.querySelector(".ns-prog-t").textContent=r.t("prog.of",{l,a:u,n:a}),o.querySelector("i").style.width=(a?Math.round(u/a*100):100)+"%")}function f(){o&&(o.remove(),o=null)}return a>40&&(o=document.createElement("div"),o.className="ns-prog",o.setAttribute("role","status"),o.innerHTML='<span class="ns-prog-t"></span><span class="ns-prog-b"><i></i></span><button type="button" class="btn sm">'+r.esc(r.t("prog.cancel"))+"</button>",o.querySelector("button").addEventListener("click",function(){i=!0,this.disabled=!0}),document.body.appendChild(o),d()),new Promise(function(p,v){function b(){if(i||c>=a)return f(),i&&u<a&&r.toast(r.t("prog.stopped",{a:u,n:a})),p({done:u,cancelled:i&&u<a});var y=e[c],S=c;c++,Promise.resolve().then(function(){return t(y,S)}).then(function(){u++,Date.now()-s>40?(s=Date.now(),d(),setTimeout(b,0)):b()},function(m){f(),v(m)})}b()})},r.SHEETS=["a4","a5","a3","a6","letter","legal"],r.ROLLS=["th80","th58"],r.PAPER_ALL=r.SHEETS.concat(r.ROLLS),r.ppName=function(e){return/^(a4|a5|th80|th58)$/.test(e)?r.t("pp."+e):(Je[e]||[e])[0]},r.paperCss=function(e){return(Je[e]||Je.a4)[1]},r.paperClass=function(e){return(e==="a5"?" a5":"")+(/^(a3|a6|letter|legal)$/.test(e)?" pz-"+e:"")},r.paperRx=/^(a4|a5|a3|a6|letter|legal|th80|th58)$/,r.PAGE_H={legal:1340},r.paginate=function(e,t){t=t||{};var n=null,a=0;return Array.prototype.slice.call(e.querySelectorAll(".sh:not(.th):not(.pg):not(.rent):not(.vch)")).forEach(function(o){var i=o.cloneNode(!0);try{let k=function(){if(p=o.cloneNode(!1),p.classList.add("pg"),p.style.height=u+"px",n.appendChild(p),f.length&&t.head){var w=document.createElement("p");w.className="pg-cont",w.textContent=t.head,p.appendChild(w)}f.push(p)},P=function(w){return w.getBoundingClientRect().bottom-p.getBoundingClientRect().top},M=function(w){return P(w)<=u-v},C=function(){return!Array.prototype.some.call(p.children,function(w){return!w.classList.contains("pg-cont")})};n||(n=document.createElement("div"),n.className="pg-box",n.style.cssText="position:absolute;left:-12000px;top:0;width:900px;visibility:hidden",document.body.appendChild(n));var u=o.classList.contains("pz-legal")?r.PAGE_H.legal:1120,c=Array.prototype.slice.call(o.children),s=[],l=[];c.forEach(function(w){(w.matches(".made,.stamp")?s:l).push(w)});var d=s.filter(function(w){return w.matches(".made")})[0],f=[],p=null,v=44;k(),l.forEach(function(w){p.appendChild(w)});var b=l[l.length-1],y=!b||M(b);if(!y&&t.fit!==!1&&(["fit1","fit2"].some(function(w){return p.classList.remove("fit1","fit2"),p.classList.add(w),y=M(b),y}),y||p.classList.remove("fit1","fit2")),!y){p.textContent="";var S=l.map(function(w){return w.matches(".foot")}).indexOf(!0),m=S>0?l.slice(S):[],g=!1;l.forEach(function(w){if(!g){if(m[0]===w){if(m.forEach(function(_){p.appendChild(_)}),M(b)||(m.forEach(function(_){_.remove()}),C()||k(),m.forEach(function(_){p.appendChild(_)})),M(b)){g=!0;return}m.forEach(function(_){_.remove()})}if(p.appendChild(w),!M(w)){if(w.matches("table.lines")&&w.tBodies[0]&&w.tBodies[0].rows.length>1){for(var N=w,L=0;L<400;L++){for(var x=Array.prototype.slice.call(N.tBodies[0].rows),B=0,ze=p.getBoundingClientRect().top+u-v;B<x.length&&x[B].getBoundingClientRect().bottom<=ze;)B++;if(B===x.length&&M(N))break;if(!B){if(C())throw new Error("row");if(p.removeChild(N),k(),p.appendChild(N),N.tBodies[0].rows[0].getBoundingClientRect().bottom>p.getBoundingClientRect().top+u-v)throw new Error("row");continue}if(B===x.length&&B--,!B)throw new Error("row");var Q=N.cloneNode(!1),W=N.tBodies[0].cloneNode(!1);N.tHead&&Q.appendChild(N.tHead.cloneNode(!0)),Q.appendChild(W),x.slice(B).forEach(function(_){W.appendChild(_)}),N.tFoot&&Q.appendChild(N.tFoot),k(),Q.classList.add("pg-more"),p.appendChild(Q),N=Q}return}p.removeChild(w),C()||k(),p.appendChild(w);for(var A=w,V=0;!M(A)&&V<40;V++){var ge=A.matches(".nt")?Array.prototype.slice.call(A.querySelectorAll("p")):[],ot=A.cloneNode(!1),dn=0;if(ge.forEach(function(_){for(var fn=document.createElement("div"),G=document.createElement("p"),Zn=p.getBoundingClientRect().top+u-v-4;_.childNodes.length>1&&_.getBoundingClientRect().bottom>Zn;)G.insertBefore(_.lastChild,G.firstChild),dn++;for(;G.firstChild&&G.firstChild.nodeName==="BR";)G.removeChild(G.firstChild);fn.appendChild(G),ot.appendChild(fn)}),!dn||!M(A))throw new Error("tall");k(),p.appendChild(ot),A=ot}}}})}f.forEach(function(w,N){if(s.forEach(function(x){(x.matches(".made")||!N||x.matches(".cx-stamp"))&&w.appendChild(N?x.cloneNode(!0):x)}),f.length>1){var L=document.createElement("p");L.className="pgn",L.textContent="Page "+(N+1)+" of "+f.length,w.appendChild(L)}}),d&&r.freshIds(f),f.forEach(function(w){o.parentNode.insertBefore(w,o)}),o.remove(),a+=f.length}catch{n&&(n.textContent=""),o.parentNode&&o.parentNode.replaceChild(i,o)}}),n&&n.remove(),a};var Ut=0;r.freshIds=function(e){return Array.prototype.forEach.call(e,function(t){Array.prototype.forEach.call(t.querySelectorAll("svg"),function(n){var a=Array.prototype.slice.call(n.querySelectorAll("[id]"));if(a.length){var o={};Ut++,a.forEach(function(i){o[i.id]=i.id.replace(/_f\d+$/,"")+"_f"+Ut,i.id=o[i.id]}),Array.prototype.forEach.call(n.querySelectorAll("*"),function(i){["fill","stroke","filter","clip-path","mask","href"].forEach(function(u){var c=i.getAttribute(u),s=c&&(/^url\(["']?#([^"')]+)["']?\)$/.exec(c)||u==="href"&&/^#(.+)$/.exec(c));s&&o[s[1]]&&i.setAttribute(u,u==="href"?"#"+o[s[1]]:"url(#"+o[s[1]]+")")})})}})}),e},r.settled=function(e){var t=Array.prototype.filter.call(e?e.querySelectorAll("img"):[],function(a){return!a.complete}),n=[document.fonts&&document.fonts.ready].concat(t.map(function(a){return new Promise(function(o){a.addEventListener("load",o),a.addEventListener("error",o)})}));return Promise.race([Promise.all(n),new Promise(function(a){setTimeout(a,3e3)})])},r.rollTables=function(e){Array.prototype.forEach.call(e.querySelectorAll(".sh.roll table.lines"),function(t){var n=t.querySelectorAll("thead tr"),a=0,o=[];if(Array.prototype.forEach.call(n,function(s,l){var d=0;Array.prototype.forEach.call(s.querySelectorAll("th,td"),function(f){for(;o[d]&&o[d].rs>l;)d++;for(var p=+f.getAttribute("colspan")||1,v=+f.getAttribute("rowspan")||1,b=(f.textContent||"").replace(/\s+/g," ").trim(),y=0;y<p;y++){var S=o[d+y]=o[d+y]||{t:[],rs:0};b&&S.t.indexOf(b)<0&&S.t.push(b),S.rs=Math.max(S.rs,l+v)}d+=p}),a=Math.max(a,d)}),a<6||!n.length)return;var i=document.createElement("div");i.className="rl";function u(s){var l=document.createElement("div");return l.innerHTML=s.innerHTML.replace(/<\/?(br|small|span|b|i|em|p)(\s[^>]*)?>/gi," "),(l.textContent||"").replace(/\s+/g," ").trim()}function c(s,l){var d=0,f=[],p="";Array.prototype.forEach.call(s.querySelectorAll("td,th"),function(b){var y=+b.getAttribute("colspan")||1,S=u(b),m=((o[d]||{t:[]}).t.join(" ")||"").trim();S&&!/^(0|0\.00|−|-|—)$/.test(S)&&(!p&&!l&&!b.classList.contains("n")&&!/^\d+$/.test(S)?p=S:m!=="#"&&f.push([y>1||!m?"":m,S])),d+=y});var v=document.createElement("div");v.className="rl-row"+(l?" rl-foot":""),v.innerHTML=(p?'<b class="rl-h">'+r.esc(p)+"</b>":"")+f.map(function(b){return'<span class="rl-p"><i>'+r.esc(b[0])+"</i><em>"+r.esc(b[1])+"</em></span>"}).join(""),v.innerHTML&&i.appendChild(v)}Array.prototype.forEach.call(t.querySelectorAll("tbody tr"),function(s){c(s,!1)}),Array.prototype.forEach.call(t.querySelectorAll("tfoot tr"),function(s){c(s,!0)}),t.parentNode.replaceChild(i,t)})};function Vt(e){Array.prototype.forEach.call(e.querySelectorAll("*"),function(t){var n=getComputedStyle(t);if(!(n.webkitBackgroundClip!=="text"&&n.backgroundClip!=="text")){var a=/nsb-n/.test(t.className)?"#0C5F57":n.color&&n.color!=="rgba(0, 0, 0, 0)"?n.color:"#0C5F57";t.style.setProperty("background-image","none","important"),t.style.setProperty("-webkit-background-clip","border-box","important"),t.style.setProperty("background-clip","border-box","important"),t.style.setProperty("color",a,"important"),t.style.setProperty("-webkit-text-fill-color",a,"important"),t.style.setProperty("filter","none","important")}})}r.pdfPlain=Vt,r.makePdf=function(e,t,n){return Promise.all(Rn.map(function(a){return r.loadJs(a[0],a[1])})).then(function(){var a=document.createElement("div");a.style.cssText="position:fixed;left:-12000px;top:0;background:#fff",document.body.appendChild(a);var o=Qt[t]||Qt.a4,i=null,u=Array.prototype.map.call(e,function(c){var s=c.cloneNode(!0);return s.classList.remove("a5"),s.className=s.className.replace(/\bpz-\w+\b/g,"").trim(),r.dropHints(s),r.freshIds([s]),a.appendChild(s),Vt(s),s});return u.reduce(function(c,s,l){return c.then(function(){return n&&n.step?n.step(l,u.length):0}).then(function(){return window.html2canvas(s,{scale:2,backgroundColor:"#ffffff",logging:!1})}).then(function(d){var f=o[0],p=[d];if(o[1]){var v=Math.floor(d.width*o[1]/o[0]);if(d.height>v+4){p=[];for(var b=0;b<d.height;b+=v){var y=document.createElement("canvas");y.width=d.width,y.height=Math.min(v,d.height-b);var S=y.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,y.width,y.height),S.drawImage(d,0,b,d.width,y.height,0,0,d.width,y.height),p.push(y)}}}p.forEach(function(m,g){var k=[f,o[1]||m.height*f/m.width];if(i?i.addPage(k,"portrait"):i=new window.jspdf.jsPDF(Object.assign({unit:"mm",format:k,orientation:"portrait",compress:!0},n&&n.password?{encryption:{userPassword:String(n.password),ownerPassword:String(n.password)+"-"+Math.random().toString(36).slice(2),userPermissions:["print"]}}:{})),i.addImage(m.toDataURL("image/jpeg",.92),"JPEG",0,0,f,m.height*f/m.width),!g)try{var P=String(s.innerText||"").replace(/[^\x20-\x7E\n₹]/g," ").replace(/₹/g,"Rs ").replace(/[ \t]+/g," ").trim();i.setFontSize(6),i.text(i.splitTextToSize(P,f-10).slice(0,400),5,5,{renderingMode:"invisible"})}catch{}})})},Promise.resolve()).then(function(){return a.remove(),i.output("blob")},function(c){throw a.remove(),c})})};function Te(e,t){var n=document.createElement("a"),a=URL.createObjectURL(e);n.href=a,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(function(){URL.revokeObjectURL(a)},4e3)}r.waBar=function(e,t,n){var a=document.querySelector(".pdf-wa");a&&a.remove();var o=String(n||"").replace(/\D/g,"").slice(-10),i="https://wa.me/"+(o.length===10?"91"+o:"")+"?text="+encodeURIComponent(String(t||"")+`
`+r.t("pdf.attached",{file:e})),u=r.el("div",{class:"pdf-wa",role:"status"},"<span>"+r.esc(r.t("pdf.wamsg",{file:e}))+'</span> <a class="btn sm primary" target="_blank" rel="noopener" href="'+r.esc(i)+'">'+r.esc(r.t("pdf.waopen"))+'</a> <button type="button" class="btn sm" data-x>'+r.esc(r.t("pdf.waclose"))+"</button>");u.addEventListener("click",function(c){var s=c.target.closest("a,button");s&&setTimeout(function(){u.remove()},200)}),document.body.appendChild(u),setTimeout(function(){u.remove()},6e4)};var ne=null,Kt=0;r.addonSend=function(){var e=r.addonAny&&r.addonAny();return e?ne!==null&&Date.now()-Kt<6e4?Promise.resolve(ne):e.status().then(function(t){return ne=!!(t&&t.send),Kt=Date.now(),ne},function(){return!1}):Promise.resolve(!1)};function $n(e){return new Promise(function(t,n){var a=new FileReader;a.onload=function(){t(String(a.result).split(",")[1]||"")},a.onerror=n,a.readAsDataURL(e)})}r.addonSendTo=function(e,t,n,a){var o=r.addonAny();return o?(n?$n(n):Promise.resolve("")).then(function(i){return o.call("send",{via:e,phone:t.phone||"",email:t.email||"",subject:t.subject||"",text:t.text||"",file:i?{name:a,b64:i,type:"application/pdf"}:null})}):Promise.reject(new Error("addon"))},r.sendBar=function(e,t,n,a,o){o=o||{};var i=document.querySelector(".pdf-wa");i&&i.remove();var u=String(o.phone||"").replace(/\D/g,""),c=function(l,d){return r.esc(r.t(l,d))},s=r.el("div",{class:"pdf-wa",role:"status"},"<span>"+c("ax.sv_ready",{file:t})+"</span> "+(u.length>=10?'<button type="button" class="btn sm primary" data-sv="wa">'+c("ax.sv_wa")+"</button> ":"")+'<button type="button" class="btn sm'+(u.length>=10?"":" primary")+'" data-sv="mail">'+c("ax.sv_mail")+'</button> <button type="button" class="btn sm" data-sv="save">'+c("ax.sv_save")+'</button> <button type="button" class="btn sm" data-x>'+c("pdf.waclose")+"</button>");s.addEventListener("click",function(l){var d=l.target.closest("button");if(d){var f=d.getAttribute("data-sv");if(s.remove(),f==="save"){Te(e,t),r.toast(r.t("pdf.saved",{file:t}));return}f&&r.addonSendTo(f,{phone:o.phone,email:o.email,subject:n,text:a},e,t).then(function(){r.toast(r.t(f==="wa"?"ax.sv_waok":"ax.sv_mailok"))},function(){r.toast(r.t("ax.sv_fail"),"bad"),Te(e,t)})}}),document.body.appendChild(s),setTimeout(function(){s.remove()},12e4)};function Qn(e){try{var t=new URL(e);return t.hostname!=="wa.me"?null:{phone:t.pathname.replace(/\D/g,""),text:t.searchParams.get("text")||""}}catch{return null}}function Wt(e){var t=Qn(e);return t?(r.addonSendTo("wa",t).catch(function(){window.__nsOpen&&window.__nsOpen.call(window,e,"_blank","noopener")}),!0):!1}window.__nsOpen||(window.__nsOpen=window.open,window.open=function(e){return ne===!0&&typeof e=="string"&&/^https:\/\/wa\.me\//.test(e)&&Wt(e)?null:window.__nsOpen.apply(window,arguments)},document.addEventListener("click",function(e){if(!(ne!==!0||e.defaultPrevented||e.button)){var t=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');t&&Wt(t.href)&&e.preventDefault()}},!0),setTimeout(function(){r.addonSend()},1500),document.addEventListener("visibilitychange",function(){document.hidden||r.addonSend()})),r.sharePdf=function(e,t,n,a,o,i){var u=String(t).replace(/[\\\/:*?"<>|]+/g,"-").replace(/\s+/g," ").trim().slice(0,90)+".pdf";return r.toast(r.t("pdf.making")),r.makePdf(e,n,i).then(function(l){return r.addonSend().then(function(d){return d?r.sendBar(l,u,a,o,i):c(l)})}).catch(s);function c(l){var d=new File([l],u,{type:"application/pdf"}),f=navigator.canShare&&navigator.canShare({files:[d]});if(!f){Te(l,u),r.toast(r.t("pdf.saved",{file:u})),r.waBar(u,o,i&&i.phone);return}var p=function(){return navigator.share({files:[d],title:a,text:o})};return p().catch(function(v){if(!(v&&v.name==="AbortError")){var b=r.el("button",{type:"button",class:"btn primary pdf-again"},r.esc(r.t("pdf.tap")));b.addEventListener("click",function(){b.remove(),p().catch(function(){Te(l,u)})}),document.body.appendChild(b),setTimeout(function(){b.remove()},2e4)}})}function s(l){try{console.warn("PDF could not be made",l)}catch{}if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches)){r.toast(r.t("pdf.failp"),"bad"),setTimeout(function(){window.print()},400);return}r.toast(r.t("pdf.fail"),"bad"),navigator.share?navigator.share({title:a,text:o}).catch(function(){}):window.open("https://wa.me/?text="+encodeURIComponent(o),"_blank","noopener")}},r.motion=function(){if(!window.MutationObserver||!Element.prototype.animate||!document.body)return;var e=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)"),t=0,n=0,a=[],o=!1,i=function(d){(!d||d.isTrusted!==!1)&&(t=Date.now())};document.addEventListener("pointerdown",i,!0),document.addEventListener("click",i,!0),window.addEventListener("hashchange",i),document.addEventListener("input",function(){n=Date.now()},!0),document.addEventListener("keydown",function(d){d.key!=="Enter"&&d.key!==" "&&(n=Date.now())},!0);var u="option,datalist,script,style,svg,canvas,img,#ns-toast,.boot,dialog";function c(d){if(!d||d.nodeType!==1||d.matches(u)||d.closest("[data-still],.boot"))return!1;var f=d.offsetHeight;return f>24}function s(){o=!1;var d=a;a=[],d.forEach(function(f){d.some(function(p){return p!==f&&p.contains(f)})||f._nsMoved&&Date.now()-f._nsMoved<400||(f._nsMoved=Date.now(),f.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.2,.7,.3,1)"}))})}function l(d){a.indexOf(d)<0&&a.push(d),o||(o=!0,requestAnimationFrame(s))}new MutationObserver(function(d){if(!(e&&e.matches)&&!document.documentElement.classList.contains("ns-soft")){var f=Date.now(),p=f-t<1500&&f-n>700;d.forEach(function(v){if(v.type==="attributes"){p&&v.oldValue!==null&&!v.target.hidden&&c(v.target)&&l(v.target);return}if(!(!p||!v.addedNodes.length)){var b=v.target;if(b===document.body||b.id==="main"){Array.prototype.forEach.call(v.addedNodes,function(y){c(y)&&l(y)});return}c(b)&&l(b)}})}}).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden"],attributeOldValue:!0})};var Ze={save:"M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",print:"M7 9V4h10v5M7 17H5v-7h14v7h-2M7 14h10v6H7z",share:"M12 15V3M8 7l4-4 4 4M5 12v8h14v-8",down:"M12 4v11M7 10l5 5 5-5M5 20h14",up:"M12 16V5M7 10l5-5 5 5M5 20h14",trash:"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",plus:"M12 5v14M5 12h14",edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",copy:"M9 9h11v11H9zM5 15H4V4h11v1",x:"M6 6l12 12M18 6L6 18",back:"M19 12H5M11 6l-6 6 6 6",go:"M5 12h14M13 6l6 6-6 6",search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4",list:"M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1",gear:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1",lock:"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",send:"M4 12l16-8-6 16-3-7z",flag:"M5 21V4M5 4h11l-2 4 2 4H5",reset:"M4 12a8 8 0 1 0 3-6.2M4 4v5h5",check:"M5 12l5 5 9-10",data:"M5 6c0-1.7 3-3 7-3s7 1.3 7 3-3 3-7 3-7-1.3-7-3M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3",ext:"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",wa:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",money:"M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v4M18 10v4",clock:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2",home:"M3 11l9-7 9 7v9h-6v-6H9v6H3z",people:"M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 7",box:"M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",shop:"M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6",book:"M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",bank:"M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18",filter:"M3 5h18l-7 8v6l-4 2v-8z",chart:"M4 4v16h16M8 16v-5M12 16V8M16 16v-3",keyboard:"M3 6h18v12H3zM7 10h1M11 10h1M15 10h1M7 14h10",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",camera:"M4 7h4l2-3h4l2 3h4v13H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7",calc:"M6 3h12v18H6zM9 7h6M9 11h1M12 11h1M15 11h1M9 15h1M12 15h1M15 15h1",calendar:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",cart:"M4 5h2l2 10h10l2-7H7M9 19h.01M17 19h.01",folder:"M3 6h6l2 2h10v11H3z",repeat:"M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",layers:"M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",coins:"M12 4c4 0 7 1.1 7 2.5S16 9 12 9 5 7.9 5 6.5 8 4 12 4zM5 6.5v5C5 12.9 8 14 12 14s7-1.1 7-2.5v-5M5 11.5v5C5 17.9 8 19 12 19s7-1.1 7-2.5v-5",scale:"M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z",shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",writeoff:"M6 3h9l4 4v14H6zM14 3v5h5M8 16l8-6",cap:"M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6",star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",bed:"M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3M7 10.5a1.5 1.5 0 1 0 0 .01",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z",more:"M12 5.5h.01M12 12h.01M12 18.5h.01",sort:"M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4",phone:"M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-3",mail:"M3 6h18v12H3zM3 7l9 7 9-7",chev:"M6 9l6 6 6-6",pulse:"M3 12h4l3-7 4 14 3-7h4",bell:"M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",file:"M6 3h9l4 4v14H6zM14 3v5h5",link:"M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"},Ye=[[/whats\s?app|\bwa\b/,"wa"],[/print/,"print"],[/stop repeat/,"x"],[/see and make|repeating|renewals?\b/,"repeat"],[/write.?off/,"writeoff"],[/comments file|choose the file/,"up"],[/make the link/,"link"],[/s-backup/,"data"],[/desk\.keys|keyboard|shortcut/,"keyboard"],[/preview/,"eye"],[/scan|camera/,"camera"],[/\bpf\b|work out|calculat/,"calc"],[/filt|\bcf\b|post-dated|bounce|below zero/,"filter"],[/get name|gst portal/,"search"],[/restore|import|upload/,"up"],[/backup|download|export|excel|csv|install/,"down"],[/\bpdf\b|share/,"share"],[/delete|remove|\brm\b|bin|trash|clear|-off\b/,"trash"],[/report|tell|mistake/,"flag"],[/later/,"clock"],[/\bsend\b|reminder|remind/,"send"],[/lock|\bpin\b/,"lock"],[/reset|again|undo|refresh|reload/,"reset"],[/\bnext\b|continue/,"go"],[/setting|configur/,"gear"],[/\bsave\b|submit|\bok\b|use these|apply|done/,"save"],[/\bnew\b|\badd\b|create/,"plus"],[/edit|change|rename|series/,"edit"],[/copy|duplicate/,"copy"],[/close|cancel|dismiss/,"x"],[/\bback\b|fback/,"back"],[/search|find|lookup|fetch|check gstin/,"search"],[/history|saved|list|register/,"list"],[/setting|configur/,"gear"],[/my.?data|vault/,"data"],[/new tab|external|portal/,"ext"],[/all tools by job|group summary|rent board/,"layers"],[/feedback|loyalty/,"star"],[/staff view/,"people"],[/room diary/,"calendar"],[/\brooms?\b/,"bed"],[/\bunits\b/,"home"],[/products and variants/,"box"],[/service visits?/,"wrench"],[/all contracts|\bcontracts?\b/,"file"],[/attendance/,"calendar"],[/\besi\b/,"shield"],[/staff advance|\bsalary\b/,"money"],[/\bloans?\b|\bemi\b/,"coins"],[/trial balance|balance sheet/,"scale"],[/profit and loss/,"chart"],[/students?\b/,"cap"],[/fee set.?up/,"gear"],[/month end/,"calendar"],[/business health|health \d/,"pulse"],[/\breminders\b/,"bell"],[/paid|payment|money|receiv|cash|\bpay\b/,"money"],[/later|ageing|due/,"clock"],[/open|convert|toinv|make invoice|next|go\b/,"go"],[/doc|bill|invoice|statement|receipt|stmt/,"file"],[/\bbk\b|book/,"book"],[/b2pv|by item|by party|month|\bday\b|today|sale/,"chart"],[/financial year|\bfy\b|year/,"calendar"],[/salesm|customer|supplier|part(y|ies)|tenant|employee/,"people"],[/count|stock|godown|item/,"box"],[/bank/,"bank"],[/\bdef\b|default/,"check"],[/purchase|order/,"cart"],[/folder/,"folder"]];function Un(e){if(e.getAttribute("data-ic"))return e.getAttribute("data-ic");var t=(e.textContent||"").trim();if(!t||!/^[\p{L}\p{N}]/u.test(t))return"";var n=[].map.call(e.attributes,function(o){return/^data-/.test(o.name)?o.name.slice(5)+" "+o.value:o.name==="type"&&o.value==="submit"?"submit":""}).join(" ");n+=" "+(e.getAttribute("data-i18n")||"")+" "+(r.meaning?r.meaning(t):"")+" "+t,n=n.toLowerCase();for(var a=0;a<Ye.length;a++)if(Ye[a][0].test(n))return Ye[a][1];return""}var Xe=".btn,button.link,.sbar .linkish,[data-tab-btn]";function Gt(e){if(!(!e.matches||!e.matches(Xe)||e.classList.contains("icon-btn")||e.classList.contains("hp-q")||e.querySelector("svg,img")||e.closest("[data-noic]"))){var t=e.firstChild&&e.firstChild.nodeType===3?e.firstChild:null;t&&/^\s*\+\s*(?=[\p{L}\p{N}])/u.test(t.nodeValue)&&(t.nodeValue=t.nodeValue.replace(/^\s*\+\s*/,""),e.setAttribute("data-ic","plus"));var n=Un(e);!n||!Ze[n]||e.insertAdjacentHTML("afterbegin",Zt(n))}}var Jt=/[?&]print=1\b/.test(location.search);r.autoPrint=function(){var e=Jt;return Jt=!1,e};var he=0;r.creditLine=function(e){return he++,'<p class="ns-cl'+(e?" "+e:"")+'"><b class="nsb nsb-in nsb-wm" aria-label="NSBiz"><svg class="nsb-wm-s" viewBox="-230 0 3434 1120" width="3.434em" height="1.12em" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="nsbA'+he+'" gradientUnits="userSpaceOnUse" x1="657" y1="978" x2="895" y2="-374"><stop offset="0" stop-color="#127F74"/><stop offset="1" stop-color="#063F39"/></linearGradient><linearGradient id="nsbB'+he+'" gradientUnits="userSpaceOnUse" x1="2308" y1="2.5" x2="2504" y2="1117.5"><stop offset="0" stop-color="#E9BC52"/><stop offset="1" stop-color="#B47F23"/></linearGradient></defs><g transform="translate(0 862) scale(1 -1)" fill="url(#nsbA'+he+')"><path transform="translate(0 0)" d="M1142 -135Q1081 -173 1010 -173Q948 -173 881 -136Q812 -99 746 -31L307 423V71Q307 45 325.0 27.5Q343 10 368 10H387V0H21V10H40Q65 10 83.0 27.5Q101 45 101 71V637Q-53 801 -169 801Q-198 801 -225 791L-230 800Q-174 840 -109 840Q-66 840 -21.5 823.5Q23 807 56 786Q118 745 166 696L577 271V629Q576 655 558.0 672.5Q540 690 515 690H496V700H862V690H844Q819 690 801.0 672.5Q783 655 782 630V59L800 40Q800 40 823.5 15.0Q847 -10 855.5 -18.0Q864 -26 890.0 -49.5Q916 -73 932.0 -82.5Q948 -92 976.0 -107.5Q1004 -123 1027 -127Q1053 -133 1082.0 -133.0Q1111 -133 1138 -125Z"/><path transform="translate(881 0)" d="M647 170Q647 127 628.0 78.5Q609 30 567.0 -11.0Q525 -52 459.0 -78.0Q393 -104 315.0 -104.0Q237 -104 175 -79Q59 -33 24 82Q15 113 15 140Q15 227 68 303L77 296Q44 237 44 182Q44 114 78.0 62.0Q112 10 169.0 -19.0Q226 -48 285.5 -48.0Q345 -48 386.0 -29.0Q427 -10 446.0 22.0Q465 54 465.0 89.0Q465 124 440.0 160.5Q415 197 366 224L203 320Q79 393 79 508Q79 611 151 667Q211 714 314 714Q380 714 482 704H560L539 541H529Q529 596 486.0 630.0Q443 664 376.0 664.0Q309 664 273.0 641.0Q237 618 234 580Q231 554 248 536Q263 520 278.0 511.5Q293 503 305.0 496.0Q317 489 322 487L509 380Q572 345 607 293Q647 234 647 170Z"/></g><rect x="1608" y="126" width="1596" height="868" rx="434" fill="url(#nsbB'+he+')"/><g fill="#fff"><path transform="translate(1762.0 757) scale(0.70 -0.70)" d="M402 -16Q-9 -16 -9 321Q-9 350 -6 380L4 381Q4 195 127 103V628Q126 655 107.0 672.5Q88 690 63 690H50V700H358Q528 700 608 623Q651 581 651 522Q651 457 608 413Q589 392 565 383Q570 383 575 383Q643 383 700.0 336.0Q757 289 757.0 209.0Q757 129 700 76Q603 -16 402 -16ZM436 486V516Q433 581 410.0 613.0Q387 645 332 649V38Q422 39 472.0 86.5Q522 134 522 211Q522 296 475.0 334.0Q428 372 366 372V381Q387 381 401.5 392.5Q416 404 423 421Q436 458 436 486Z"/><path transform="translate(2290.5 757) scale(0.70 -0.70)" d="M43 10Q69 10 87.5 28.5Q106 47 107 73V628Q106 654 87.5 672.0Q69 690 43 690H30V700H389V690H376Q350 690 331.5 672.0Q313 654 312 628V73Q312 47 331.0 28.5Q350 10 376 10H389V0H30V10Z"/><path transform="translate(2583.1 757) scale(0.70 -0.70)" d="M49 719Q64 713 101.5 707.0Q139 701 154.5 701.0Q170 701 170 701H515Q557 701 586.0 706.0Q615 711 621 714V705L285 50H426Q499 50 555.0 98.5Q611 147 634 232H644L606 0H35V9L367 651H187Q127 650 93.0 615.5Q59 581 59 521V513H49Z"/></g></svg></b><span class="cl-by">by</span><img src="/icons/mark-light-48.webp" alt="" width="20" height="14"><span class="cl-ns">Nivesh Sahayak</span></p>'},r.creditCss=".ns-cl{display:flex;align-items:center;justify-content:center;gap:4px;font:11px Arial,Helvetica,sans-serif;color:#374151;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ns-cl img{height:1.6em;width:auto}.ns-cl b{display:inline-flex;align-items:center;font-size:1.45em;line-height:1;direction:ltr}.ns-cl .nsb-wm-s{display:block;width:3.434em;height:1.12em;margin-left:-.23em;overflow:visible}.ns-cl .cl-by,.ns-cl .cl-ns{font-weight:700;color:#374151}.ns-cl .cl-by{margin-inline-start:2px}@media print{.ns-fx{position:fixed;left:0;right:0;bottom:5mm;margin:0}}",r.creditDoc=function(){return r.creditLine("ns-fx")},r.creditText="NSBiz by Nivesh Sahayak",r.pageBoxes=function(e){return'@page{@top-left{content:""}@top-center{content:""}@top-right{content:""}@bottom-left{content:""}@bottom-right{content:""}@bottom-center{content:"'+(e?r.creditText:"")+'";font:8pt Arial,sans-serif;color:#555}}'},(function(){var e=null;function t(){for(var n=document.querySelectorAll(".ns-cl, .made"),a=0;a<n.length;a++)if(!n[a].closest("header, footer, nav, #ns-side, .hd, .ft, [hidden], dialog:not([open])"))return!0;return!1}window.addEventListener("beforeprint",function(){e||t()||(e=document.createElement("div"),e.setAttribute("data-ns-pcredit",""),e.className="ns-pcredit",e.innerHTML=r.creditDoc()+"<style>@media print{"+r.pageBoxes(!1)+"}</style>",document.body.appendChild(e))}),window.addEventListener("afterprint",function(){e&&(e.remove(),e=null)})})(),(function(){var e=".stsheet, [data-sheet]";function t(o){!o.isConnected||!/^(DIV|SECTION|ARTICLE)$/.test(o.tagName)||o.querySelector(".ns-cl")||o.parentNode&&o.parentNode.closest&&o.parentNode.closest(e)||o.classList.contains("no-credit")||o.insertAdjacentHTML("beforeend",r.creditLine("st-ft"))}function n(o){!o||o.nodeType!==1||(o.matches&&o.matches(e)&&t(o),o.querySelectorAll&&Array.prototype.forEach.call(o.querySelectorAll(e),t))}function a(){n(document.body),new MutationObserver(function(o){o.forEach(function(i){Array.prototype.forEach.call(i.addedNodes,n);var u=i.target;if(u&&u.nodeType===1&&u.closest){var c=u.closest(e);c&&t(c)}})}).observe(document.body,{childList:!0,subtree:!0})}document.body?a():document.addEventListener("DOMContentLoaded",a)})();function Zt(e){return'<svg class="bi'+(e==="wa"?" bi-fill":"")+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+Ze[e]+'"/></svg>'}r.icSvg=function(e){return Ze[e]?Zt(e):""};var Yt="script,style,textarea,input,select,option,title,noscript,code,pre,svg,[contenteditable],.brand,.nsb,#sheet,.sh,.stsheet,[data-sheet],#vch-print,.no-nsb";function Vn(e){if(!(!e||e.nodeType!==1||e.closest&&e.closest(Yt))){for(var t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:function(o){return o.nodeValue.indexOf("NSBiz")>=0&&!(o.parentNode&&o.parentNode.closest&&o.parentNode.closest(Yt))?1:2}}),n=[],a;a=t.nextNode();)n.push(a);n.forEach(function(o){var i=o.nodeValue.split("NSBiz"),u=document.createDocumentFragment();i.forEach(function(c,s){if(c&&u.appendChild(document.createTextNode(c)),s<i.length-1){var l=document.createElement("b");l.className="nsb nsb-in",l.setAttribute("aria-label","NSBiz"),l.innerHTML='<span class="nsb-n" aria-hidden="true">NS</span><span class="nsb-b" aria-hidden="true">Biz</span>',u.appendChild(l)}}),o.parentNode.replaceChild(u,o)})}}r.nsbMarks=function(){if(!document.body)return;var e=new Set,t=!1;function n(){t=!1,e.forEach(function(o){o.isConnected&&Vn(o.nodeType===3?o.parentNode:o)}),e.clear()}function a(o){o&&(e.add(o),t||(t=!0,setTimeout(n,20)))}a(document.body),new MutationObserver(function(o){o.forEach(function(i){i.type==="characterData"?a(i.target):[].forEach.call(i.addedNodes,function(u){a(u.nodeType===3?u.parentNode:u)})})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0})},r.dragSort=function(e,t,n){if(!(!e||e._dragSort)){e._dragSort=1;var a=function(){return[].slice.call(e.children).filter(function(c){return c.tagName==="LI"})},o=-1,i=function(){a().forEach(function(c,s){var l=!n||n(s);c.draggable=l,c.classList.toggle("ds-row",l)})};i(),new MutationObserver(i).observe(e,{childList:!0});var u=function(){a().forEach(function(c){c.classList.remove("ds-drag","ds-a","ds-b")})};e.addEventListener("dragstart",function(c){var s=c.target.closest&&c.target.closest("li");if(!(!s||s.parentNode!==e)){o=a().indexOf(s),s.classList.add("ds-drag");try{c.dataTransfer.effectAllowed="move",c.dataTransfer.setData("text/plain",String(o))}catch{}}}),e.addEventListener("dragover",function(c){if(!(o<0)){var s=c.target.closest&&c.target.closest("li");if(!(!s||s.parentNode!==e)){var l=a().indexOf(s);if(!(n&&!n(l))&&(c.preventDefault(),u(),a()[o].classList.add("ds-drag"),l!==o)){var d=s.getBoundingClientRect();s.classList.add(c.clientY<d.top+d.height/2?"ds-a":"ds-b")}}}}),e.addEventListener("drop",function(c){var s=c.target.closest&&c.target.closest("li");if(!(o<0||!s)){c.preventDefault();var l=s.getBoundingClientRect(),d=a().indexOf(s)+(c.clientY<l.top+l.height/2?0:1);o<d&&d--;var f=o;o=-1,u(),d!==f&&(!n||n(d))&&t(f,d)}}),e.addEventListener("dragend",function(){o=-1,u()})}},r.btnIcons=function(){if(!document.body)return;var e=new Set,t=!1;function n(){t=!1,e.forEach(function(o){o.isConnected&&(Gt(o),o.querySelectorAll&&[].forEach.call(o.querySelectorAll(Xe),Gt))}),e.clear()}function a(o){o.nodeType===1&&(e.add(o),t||(t=!0,setTimeout(n,16)))}a(document.body),new MutationObserver(function(o){o.forEach(function(i){i.target.nodeType===1&&i.target.matches(Xe)&&a(i.target),[].forEach.call(i.addedNodes,a)}),t&&n()}).observe(document.body,{subtree:!0,childList:!0})};var I;function $(e){return typeof e=="function"?e():e}r.focusSel=function(e){if(e){e.focus();try{e.select&&/^(text|search|number|tel|email|url|)$/.test(e.type||"")&&e.tagName==="INPUT"&&e.select()}catch{}}},r.enterNext=function(e){!e||e._enterNext||(e._enterNext=1,e.addEventListener("keydown",function(t){var n=t.target;if(!(t.defaultPrevented||t.key!=="Enter"||t.shiftKey||t.ctrlKey||t.metaKey||t.altKey||!n||!/^(INPUT|SELECT)$/.test(n.tagName)||/^(checkbox|radio|file|submit|button|color|range)$/.test(n.type))){var a=Array.prototype.slice.call(e.querySelectorAll("input,select,textarea")).filter(function(i){return!i.disabled&&!i.readOnly&&i.type!=="hidden"&&i.type!=="file"&&i.type!=="checkbox"&&i.type!=="radio"&&i.offsetParent!==null&&!i.closest("details:not([open])")&&!i.closest("[hidden]")}),o=a.indexOf(n);o<0||o>=a.length-1||(t.preventDefault(),r.focusSel(a[o+1]))}}))},r.seriesLink=function(e,t){if(!(!e||!window.NSStore)){var n=e.closest(".f")||e.parentNode;if(!(!n||n.querySelector("[data-series]"))){var a=r.el("button",{type:"button",class:"link series-link","data-series":""},r.esc(r.t("sr.btn")));n.appendChild(a),a.addEventListener("click",function(){r.loadCfg().then(function(o){var i=$(t.biz),u=r.cfgFor(o,i),c=$(t.type),s=$(t.kind)||"",l=u[c]||{},d=u.invoice||{},f=s?(l.prefixes||{})[s]:l.prefix;c==="invoice"&&f==null&&(f=d.prefix),f==null&&(f=$(t.def)||"");var p=t.digits||+d.digits||3,v=t.fy!=null?t.fy:d.fy!==!1,b=r.fy(r.today()),y=b.slice(2,4)+"-"+b.slice(5);I||(I=r.el("dialog",{id:"ns-series","aria-labelledby":"ns-series-h"}),document.body.appendChild(I)),I.innerHTML='<div class="dlg-h"><h2 id="ns-series-h">'+r.esc(r.t("sr.title",{doc:$(t.name)}))+'</h2><form method="dialog"><button class="btn sm">'+r.esc(r.t("close"))+'</button></form></div><form class="dlg-b" data-ser novalidate><p class="soft">'+r.esc(r.t("sr.p"))+'</p><div class="f"><label for="ser-pre">'+r.esc(r.t("hub.pfx"))+'</label><input id="ser-pre" dir="ltr" maxlength="8" autocapitalize="characters" value="'+r.esc(f)+'"></div><p>'+r.esc(r.t("hub.nextno"))+' <b class="mono" data-ser-pv></b></p><p class="soft">'+r.esc(r.t("sr.more"))+' <a href="'+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"http://localhost:8862/":"https://my.niveshsahayak.in/")+'#settings" target="_blank" rel="noopener">'+r.esc(r.t("mydata"))+' ›</a></p><div class="btns"><button type="submit" class="btn primary">'+r.esc(r.t("sr.save"))+"</button></div></form>";var S=r.$("[data-ser]",I),m=r.$("#ser-pre",I);function g(){return m.value.trim().toUpperCase().replace(/[^A-Z0-9\/\-]/g,"")}var k=1;function P(){var C=g();r.$("[data-ser-pv]",I).textContent=(C?C+"/":"")+(v?y+"/":"")+String(k).padStart(p,"0")}m.addEventListener("input",P),P();var M=/(\d+)\s*$/.exec(e.value||"");M&&!$(t.saved)?(k=+M[1],P()):NSStore.list("doc").then(function(C){var w=String(i&&i.name||"").trim().toLowerCase(),N=r.fy(r.today()),L=0;C.forEach(function(x){if(!(x.type!==c||r.fy(x.date)!==N||String(x.seller&&x.seller.name||"").trim().toLowerCase()!==w)){var B=/(\d+)\s*$/.exec(x.no||"");B&&(L=Math.max(L,+B[1]))}}),k=L+1,P()}).catch(function(){}),S.addEventListener("submit",function(C){C.preventDefault(),r.cfgEdit(i,function(w){var N=g(),L=w[c]=w[c]||{};s?(L.prefixes=L.prefixes||{},L.prefixes[s]=N):L.prefix=N}).then(function(w){I.close(),r.toast(r.t("sr.saved")),t.apply&&t.apply(w)}).catch(function(){r.toast(r.t("sr.fail"),"bad")})}),I.showModal?I.showModal():I.setAttribute("open",""),m.focus(),m.select()})})}}};var Kn={exp:"expinv"};r.VTYPES=[["invoice","","INV","Doc.invoice"],["cashmemo","","CM","Doc.cashmemo"],["quote","quote","QT","k.quote"],["quote","estimate","EST","k.estimate"],["proforma","","PI","Doc.proforma"],["so","","SO","Doc.so"],["challan","","DC","Doc.challan"],["po","","PO","Doc.po"],["note","credit","CN","k.credit"],["note","debit","DN","k.debit"],["note","creditp","PCN","k.creditp"],["note","debitp","PDN","k.debitp"],["self","","SI","Doc.self"],["exp","","EXP","Doc.exp"],["receipt","","RCT","Doc.receipt"],["voucher","","PV","Doc.voucher"],["rent","","RR","Doc.rent"],["salary","","SAL","Doc.salary"],["petty","","PCB","Doc.petty"],["contra","","CV","desk.v_contra"],["jv","","JV","app.d_jv"]],r.nxDocType=function(e){return Kn[e]||e},r.nxKind=function(e){return e?e.type==="note"?(e.kind||"credit")+(e.side==="purchase"?"p":""):e.type==="quote"?e.kind||"quote":"":""},r.nxOutward=function(e){if(!e)return!1;var t=e.type||"invoice";return t==="invoice"||t==="cashmemo"||t==="expinv"||t==="exp"||t==="self"?!e.counter||t==="invoice":t==="note"?e.side!=="purchase":t==="receipt"?!!(e.gstAdv||e.kind==="ref"):!1},r.nxSubs=function(e,t){return(e&&e.vsub||[]).filter(function(n){return n&&n.base===t&&!n.off})},r.nxSub=function(e,t){return t&&(e&&e.vsub||[]).filter(function(n){return n&&n.id===t})[0]||null};function Pe(e){return String(e??"").trim().replace(/[^A-Za-z0-9\/\-]/g,"")}r.seriesOf=function(e,t,n,a,o){e=e||{},o=o||{};var i=e[t]||{},u=e.invoice||{},c=(e.series||{})[n?t+"."+n:t]||{},s=typeof a=="object"?a:r.nxSub(e,a),l=n?(i.prefixes||{})[n]:i.prefix;t==="invoice"&&l==null&&(l=u.prefix),(l==null||n&&l==="")&&(l=o.def!=null?o.def:"");var d={key:s?"sub:"+s.id:n?t+"."+n:t,method:c.method||"auto",prefix:Pe(l),suffix:Pe(c.suffix),fy:c.fy!=null?c.fy!==!1:o.fy!=null?!!o.fy:(i.fy!=null?i.fy:u.fy)!==!1,width:Math.min(6,Math.max(1,+c.width||+i.digits||+o.width||+u.digits||3)),start:Math.max(1,Math.floor(+c.start||1)),restart:c.restart||"year",dup:c.dup||"block",sub:s?s.id:""};return s&&["method","fy","width","start","restart","dup"].forEach(function(f){s[f]!=null&&s[f]!==""&&(d[f]=f==="fy"?s.fy!==!1:f==="width"?Math.min(6,Math.max(1,+s.width||3)):f==="start"?Math.max(1,Math.floor(+s.start||1)):s[f])}),s&&(d.prefix=Pe(s.prefix!=null&&s.prefix!==""?s.prefix:d.prefix),d.suffix=Pe(s.suffix||""),d.start=Math.max(1,Math.floor(+s.start||1))),d};function re(e){return String(e||"").trim().toLowerCase()}function Xt(e,t){return t==="never"?"":t==="month"?String(e||"").slice(0,7):r.fy(e)}r.nxHead=function(e,t,n){var a=r.fy(t||r.today()),o=a.slice(2,4)+"-"+a.slice(5);return(e.prefix?e.prefix+"/":"")+(e.fy?o+"/":"")+(e.restart==="month"?String(t||"").slice(5,7)+"/":"")+(n||"")},r.nxNum=function(e,t){var n=String(e||"").trim();t&&n.slice(-t.length).toUpperCase()===t.toUpperCase()&&(n=n.slice(0,-t.length));var a=/(\d+)\s*$/.exec(n);return a?+a[1]:0},r.nxIn=function(e,t,n){return!e||(e.type||"invoice")!==r.nxDocType(t.type)||!!e.counter!=!!t.counter||t.skip&&e.id===t.skip||t.kind&&r.nxKind(e)!==t.kind||(e.vt||"")!==(n.sub||"")||t.seller!=null&&re(e.seller&&e.seller.name)!==re(typeof t.seller=="object"?t.seller.name:t.seller)||t.match&&!t.match(e)?!1:Xt(e.date,n.restart)===Xt(t.date,n.restart)},r.nextNo=function(e,t){t=t||{};var n=t.series||r.seriesOf(t.cfg,t.type,t.kind,t.sub,t),a=0,o=[];(e||[]).forEach(function(c){if(r.nxIn(c,t,n)){var s=r.nxNum(c.no,n.suffix);s&&(a=Math.max(a,s),o.push(c.no))}});var i=Math.max(a,n.start-1)+1,u=r.nxHead(n,t.date,t.tag);return{no:n.method==="manual"?"":u+String(i).padStart(n.width,"0")+n.suffix,head:u,width:n.width,suffix:n.suffix,nos:o,n:i,series:n,manual:n.method==="manual"}},r.noProblem=function(e,t,n){n=n||{};var a=String(t&&t.no||"").trim(),o=n.series||r.seriesOf(n.cfg,n.type||t.type,n.kind!=null?n.kind:r.nxKind(t),t.vt||"",n);if(!a)return{code:"empty",block:!0,msg:r.t("nx.empty")};var i=r.nxOutward(t);if(i&&a.length>16)return{code:"len",block:!0,msg:r.t("nx.len",{no:a})};var u=t.type||"invoice",c=re(t.seller&&t.seller.name),s=r.fy(t.date),l=(e||[]).filter(function(d){return d.id!==t.id&&(n.skip==null||d.id!==n.skip)&&(d.type||"invoice")===u&&!d.counter==!t.counter&&re(d.no)===re(a)&&r.fy(d.date)===s&&re(d.seller&&d.seller.name)===c})[0];return l?{code:"dup",other:l,block:i||o.dup!=="warn",msg:r.t(u==="invoice"?"app.qe_dup":"nx.dup",{no:a})}:""},r.noBox=function(e,t){!e||!t||(e.readOnly=t.method==="fixed",t.method==="manual"?e.setAttribute("placeholder",r.t("nx.typeno")):e.removeAttribute("placeholder"))},r.subPick=function(e,t){if(e){var n=e.closest(".f")||e.parentNode,a=r.nxSubs($(t.cfg),$(t.type)),o=n.querySelector("[data-subpick]");if(!a.length){o&&o.remove();return}o||(o=r.el("label",{class:"subpick","data-subpick":""}),n.appendChild(o));var i=$(t.get)||"";o.innerHTML="<span>"+r.esc(r.t("nx.series"))+"</span> <select>"+['<option value="">'+r.esc(r.t("nx.main"))+"</option>"].concat(a.map(function(c){return'<option value="'+r.esc(c.id)+'"'+(c.id===i?" selected":"")+">"+r.esc(c.name||c.id)+"</option>"})).join("")+"</select>";var u=o.querySelector("select");u.disabled=!!$(t.saved),u.addEventListener("change",function(){t.set(u.value)})}},r.VT_FIELDS=["copies","design","paper","notes","terms","printAfter","shareAfter","afterSave","showBank","showSign","show"],r.SHOWS=[["Your business",[["slogo","Logo",1],["sph","Phone",1],["sem","Email",1],["span","PAN",0]]],["Party",[["bph","Mobile number",1],["bem","Email",0],["bcon","Contact person",0],["bpan","PAN",0],["bal","Total balance on the day of printing",0],["prev","Balance before and after this bill",0]]],["Items",[["descr","Item descriptions",1],["dcol","Discount column when no line has a discount",1]]],["Below the items",[["words","Amount in words",1],["hsum","HSN summary",1],["bank","Bank details",1],["qr","UPI QR code",1],["notes","Notes",1],["terms","Terms",1],["simg","Picture of the signature",1]]],["Pages",[["fit","Set a slightly long bill tighter, to keep it on one page",1]]]],r.showAll=function(e){var t={};return r.SHOWS.forEach(function(n){n[1].forEach(function(a){t[a[0]]=e&&e[a[0]]!=null?+e[a[0]]?1:0:a[2]})}),t},r.showBoxes=function(e){var t=r.showAll(e);return'<div class="pshow" data-pshow>'+r.SHOWS.map(function(n){return'<div class="pshow-g" role="group" aria-label="'+r.esc(n[0])+'"><b>'+r.esc(n[0])+"</b>"+n[1].map(function(a){return'<label class="chk"><input type="checkbox" data-sh="'+a[0]+'"'+(t[a[0]]?" checked":"")+"> <span>"+r.esc(a[1])+"</span></label>"}).join("")+"</div>"}).join("")+'<p class="hint">Contact person, PAN, email and balances come from your party list and your accounts, and only print where you have saved them there. Names, addresses, GSTINs, place of supply, HSN, tax and totals always print.</p></div>'},r.showRead=function(e){var t={};return Array.prototype.forEach.call(e.querySelectorAll("[data-sh]"),function(n){t[n.getAttribute("data-sh")]=n.checked?1:0}),t},r.showPack=function(e){var t=r.showAll(e);return Object.keys(t).filter(function(n){return t[n]}).join(".")||"0"},r.showUnpack=function(e){if(!e)return null;var t=String(e).split("."),n=r.showAll();return Object.keys(n).forEach(function(a){n[a]=t.indexOf(a)>=0?1:0}),n},r.idAddr=function(e,t){var n=String(e.addr||""),a=n.toLowerCase(),o=String(e.city||"").trim(),i=String(e.pin||"").trim(),u=[o&&a.indexOf(o.toLowerCase())<0?o:"",i&&a.indexOf(i)<0?i:""].filter(Boolean).join(" - "),c=[r.esc(n).replace(/\n/g,"<br>"),r.esc(u)].filter(Boolean).join("<br>");return c?'<p class="ad">'+c+"</p>":t?'<p class="ph">'+t+"</p>":""},r.idFields=function(e){return e=e.filter(function(t){return t&&t[1]}),e.length?'<div class="fl">'+e.map(function(t){return'<p><span class="k">'+t[0]+'</span><span class="v">'+t[1]+"</span></p>"}).join("")+"</div>":""},r.mono=function(e){return e?'<b class="mono">'+r.esc(e)+"</b>":""},r.stateTxt=function(e){return e?r.esc(r.stateName(e))+" ("+r.esc(e)+")":""},r.vtCfg=function(e,t,n,a){e=e||{};var o=e.vt||{},i={};return[o[t],n&&/p$/.test(n)?o[t+"."+n.slice(0,-1)]:null,n?o[t+"."+n]:null,(r.nxSub(e,typeof a=="object"&&a?a.id:a)||{}).def].forEach(function(u){u&&r.VT_FIELDS.forEach(function(c){u[c]!=null&&u[c]!==""&&(i[c]=u[c])})}),i},r.vtApply=function(e,t,n){return!e||!t||["copies","design","paper","notes","terms"].forEach(function(a){if(!(t[a]==null||t[a]===""||n&&n.indexOf(a)<0))if(a==="copies")e.copies=Math.min(3,Math.max(1,+t.copies||1));else{if(a==="paper"&&n&&e.papers&&e.papers.indexOf(t.paper)<0)return;e[a]=t[a]}}),e},r.vtAfterSave=function(e,t,n){e&&(e.printAfter&&t?setTimeout(t,150):e.shareAfter&&n&&setTimeout(n,150))},r.bizModeOf=function(e,t){return r.bizMode(Object.assign({},e||{},{id:r.bizIdOf(e)}),t)},r.bizMode=function(e,t){e=e||{},t=t||{};var n=(t.features||{})[e.id],a=function(c){return!(n&&n.sw&&c in n.sw&&!n.sw[c])},o=a("inv"),i=e.reg||"",u=!/^(comp|unreg)$/.test(i)&&!!String(e.gstin||"").trim();return{inv:o,gst:u,comp:i==="comp",godown:o&&a("godown"),batch:o&&a("batch"),billwise:a("billwise")}},r.DESIGNS=["classic","modern","compact","band","elegant","grid","minimal","ribbon","letter","typewriter"],r.designField=function(e,t){return'<div class="f wide dpick-f"><span class="lbl" id="'+e+'-lbl">'+r.esc(r.t("l.design"))+'</span><select id="'+e+'"'+(t||"")+' hidden tabindex="-1" aria-hidden="true">'+r.DESIGNS.map(function(n){return'<option value="'+n+'">'+r.esc(r.t("ds."+n))+"</option>"}).join("")+'</select><div class="dpick" role="radiogroup" aria-labelledby="'+e+'-lbl" data-for="'+e+'">'+r.DESIGNS.map(function(n){return'<button type="button" role="radio" class="dp" data-dp="'+n+'" aria-checked="false" tabindex="-1"><i class="dp-mini dp-'+n+'" aria-hidden="true"></i><span>'+r.esc(r.t("ds."+n))+"</span></button>"}).join("")+'</div><small class="hint">'+r.esc(r.t("h.design3"))+"</small></div>"},r.designSync=function(e,t,n){r.$$(".dpick",e).forEach(function(a){var o=r.DESIGNS.indexOf(t)<0?"classic":t;n&&a.style.setProperty("--c",n),r.$$(".dp",a).forEach(function(i){var u=i.getAttribute("data-dp")===o;i.setAttribute("aria-checked",String(u)),i.tabIndex=u?0:-1})})},(function(){function e(t){var n=t.closest(".dpick"),a=n&&document.getElementById(n.getAttribute("data-for"));a&&(r.designSync(n.parentNode,t.getAttribute("data-dp")),a.value!==t.getAttribute("data-dp")&&(a.value=t.getAttribute("data-dp"),a.dispatchEvent(new Event("change",{bubbles:!0}))))}document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest(".dpick .dp");n&&e(n)}),document.addEventListener("keydown",function(t){var n=t.target.closest&&t.target.closest(".dpick .dp"),a={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!(!n||!a)){var o=r.$$(".dp",n.parentNode),i=getComputedStyle(n).direction==="rtl"&&/Left|Right/.test(t.key),u=o[(o.indexOf(n)+(i?-a:a)+o.length)%o.length];t.preventDefault(),u.focus(),e(u)}})})();var en="input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=submit]):not([type=button]):not([type=range]):not([type=color]):not([type=password]):not([data-ac]),textarea:not([data-ac]),select:not([data-ac])",Wn=/name|addr|city|town|district|pin|zip|postal|state|country|phone|mobile|tel|email|mail|upi|gst|pan|party|cust|supp|payee|buyer|seller|ship|consign|landlord|tenant|guest|patient|bank|ifsc|acc/i;function et(e){if(!(!e||e.nodeType!==1)){var t=e.matches&&e.matches(en)?[e]:[];e.querySelectorAll&&(t=t.concat([].slice.call(e.querySelectorAll(en)))),t.forEach(function(n){if(!(n.type==="search"||n.getAttribute("data-ac-done"))){n.setAttribute("data-ac-done","1");var a=n.getAttribute("autocomplete");if(!(a&&a!=="on"&&a!=="off")){var o=n.closest("label")||n.id&&document.querySelector('label[for="'+n.id+'"]'),i=(n.id||"")+" "+(n.name||"")+" "+(n.getAttribute("list")||"")+" "+(n.type||"")+" "+(n.placeholder||"")+" "+(o?(r.meaning?r.meaning(o.textContent.trim())+" ":"")+o.textContent:"");n.setAttribute("autocomplete",Wn.test(i)?"transaction-currency":"off")}}}),e.tagName==="FORM"&&!e.getAttribute("autocomplete")&&e.setAttribute("autocomplete","off"),e.querySelectorAll&&[].forEach.call(e.querySelectorAll("form:not([autocomplete])"),function(n){n.setAttribute("autocomplete","off")})}}r.noAutofill=function(){document.body&&(et(document.body),window.MutationObserver&&new MutationObserver(function(e){e.forEach(function(t){[].forEach.call(t.addedNodes,et)})}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("focusin",function(e){et(e.target)},!0))};var h={box:null,inp:null,at:0};function tn(e){var t=[e.getAttribute("list")||""].concat(e._pkLists||[]),n={},a=[];return t.forEach(function(o){var i=document.getElementById(o);i&&[].forEach.call(i.options,function(u){var c=String(u.value||"").trim();!c||n[c.toLowerCase()]||(n[c.toLowerCase()]=1,a.push({v:c,l:u.label&&u.label!==c?u.label:""}))})}),a}function Gn(e){var t=oe(e);return t?t.kind==="item"?r.t("pk.newi"):r.t("pk.newp"):""}function nn(){return!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches)}function z(e){if(h.box){var t=h.inp;if(h.box.remove(),h.box=null,h.inp=null,h.bg&&(h.bg.remove(),h.bg=null),h.cw){var n=h.cw;h.cw=null,n.onclose=null;try{n.destroy()}catch{}}h.dlg&&(h.dlg.removeEventListener("cancel",an,!0),h.dlg=null),document.removeEventListener("mousedown",ln,!0),window.removeEventListener("resize",ae),window.removeEventListener("scroll",cn,!0),window.removeEventListener("hashchange",rn),sn().forEach(function(a){a.removeEventListener("resize",ae),a.removeEventListener("scroll",ae)}),e&&t&&document.contains(t)&&(t._pkSkip=Date.now(),t.focus())}}function rn(){z(!1)}function an(e){e.target===h.dlg&&(e.preventDefault(),e.stopImmediatePropagation(),z(!0))}function ae(){h.box&&(!document.contains(h.inp)||!h.inp.getClientRects().length?z(!1):me())}function on(){try{return window.parent!==window&&window.frameElement&&window.parent.visualViewport?window.parent:null}catch{return null}}function sn(){var e=[],t=on();return window.visualViewport&&e.push(window.visualViewport),t&&e.push(t.visualViewport),e}function un(){var e=window.visualViewport,t=e?e.offsetTop:0,n=e?e.offsetTop+e.height:window.innerHeight,a=on();if(a){var o=window.frameElement.getBoundingClientRect(),i=a.visualViewport;t=Math.max(t,i.offsetTop-o.top),n=Math.min(n,i.offsetTop+i.height-o.top)}return{top:t,bottom:Math.max(n,t+160),wide:window.innerWidth}}r.seen=un,r.pkBack=function(){return h.box?(z(!0),!0):!1};function cn(e){h.box&&!h.box.contains(e.target)&&me()}function ln(e){h.box&&!h.box.contains(e.target)&&e.target!==h.inp&&e.target!==h.bg&&z(!1)}function Jn(){var e=h.box,t=e.querySelector(".pk-ul"),n=un(),a=n.bottom-n.top,o=t.scrollTop;h.wide!==n.wide&&(h.wide=n.wide,h.h=0,h.full=0),h.full=Math.max(h.full,a),e.style.height="auto",e.style.maxHeight="none",h.h=Math.max(h.h,200,Math.min(e.offsetHeight,Math.round(h.full*.8)));var i=Math.min(h.h,a-8),u=n.bottom-i;e.style.height=i+"px",e.style.top=u+"px",t.scrollTop=o;var c=e.getBoundingClientRect().top-u;Math.abs(c)>1&&(e.style.top=u-c+"px")}function me(){if(h.touch){Jn();return}var e=h.box,t=h.inp.getBoundingClientRect(),n=Math.max(t.width,300),a=window.innerHeight,o=window.innerWidth;e.style.width=Math.min(n,o-16)+"px",e.style.left=Math.max(8,Math.min(t.left,o-Math.min(n,o-16)-8))+"px";var i=a-t.bottom-8,u=Math.min(360,Math.max(i,t.top-8));e.style.maxHeight=u+"px",i>=220||i>=t.top?(e.style.top=t.bottom+2+"px",e.style.bottom=""):(e.style.top="",e.style.bottom=a-t.top+2+"px")}function tt(e){var t=h.inp;if(t){z(!1),t.value=e,t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}));var n=t.form||t.closest("form, dialog, .card, section")||document.body,a=[].filter.call(n.querySelectorAll("input,select,textarea"),function(i){return!i.disabled&&i.type!=="hidden"&&i.type!=="checkbox"&&i.offsetParent!==null&&!i.closest("details:not([open])")}),o=a.indexOf(t);if(t._pkSkip=Date.now(),h.touch){document.contains(t)&&t.focus({preventScroll:!0});return}o>=0&&a[o+1]?a[o+1].focus():t.focus()}}function nt(){var e=h.box.querySelector(".pk-q"),t=h.box.querySelector(".pk-ul"),n=e.value.trim().toLowerCase(),a=h.inp.value.trim(),o=h.all,i=h.opts.filter(function(f){return o||!n||(f.v+" "+f.l).toLowerCase().indexOf(n)>=0});o||i.sort(function(f,p){var v=f.v.toLowerCase().indexOf(n)===0?0:1,b=p.v.toLowerCase().indexOf(n)===0?0:1;return v-b}),i=i.slice(0,200);var u=Gn(h.inp),c=i.some(function(f){return f.v.toLowerCase()===n}),s=i.map(function(f,p){return'<li role="option" class="pk-o" data-v="'+r.esc(f.v)+'" id="pk-o'+p+'"><b>'+r.esc(f.v)+"</b>"+(f.l?"<small>"+r.esc(f.l)+"</small>":"")+"</li>"});if(n&&!c&&s.push('<li role="option" class="pk-o pk-typed" data-v="'+r.esc(e.value.trim())+'">'+r.esc(r.t("pk.use",{v:e.value.trim()}))+"</li>"),a&&(o||!n)&&s.push('<li role="option" class="pk-o pk-typed" data-clear="1">✕ '+r.esc(r.t("it.rm"))+": "+r.esc(a)+"</li>"),u&&s.push('<li role="option" class="pk-o pk-new" data-new="1">+ '+r.esc(u)+(n&&!c?": "+r.esc(e.value.trim()):"")+"</li>"),t.innerHTML=s.join("")||'<li class="pk-none">'+r.esc(r.t("pk.none"))+"</li>",h.at=0,o){var l=a.toLowerCase(),d=-1;[].forEach.call(t.querySelectorAll(".pk-o"),function(f,p){d<0&&l&&(f.getAttribute("data-v")||"").toLowerCase()===l&&(d=p)}),h.at=d>=0?d:h.touch?-1:0}ve()}function ve(){var e=h.box.querySelectorAll(".pk-o");!e.length||h.at===-1||(h.at=Math.max(0,Math.min(h.at,e.length-1)),[].forEach.call(e,function(t,n){t.classList.toggle("on",n===h.at),t.setAttribute("aria-selected",n===h.at?"true":"false")}),e[h.at].scrollIntoView({block:"nearest"}))}function rt(e){if(e){if(e.getAttribute("data-clear")){tt("");return}if(e.getAttribute("data-new")){var t=h.inp,n=h.box.querySelector(".pk-q").value.trim();z(!1),t.value=n,t._pkSkip=Date.now(),t.focus(),r.quickAdd(t);return}tt(e.getAttribute("data-v"))}}function De(e,t){h.box&&z(!1);var n=h.touch=nn(),a=e.closest("dialog[open]")||document.body,o=((e.labels&&e.labels[0]?e.labels[0].textContent:"")||e.getAttribute("aria-label")||"").replace(/[*?]+\s*$/,"").trim()||r.t("pk.pick");h.h=h.full=h.wide=0,h.all=t==null,n&&(h.bg=r.el("div",{class:"pk-bg","data-still":""}),a.appendChild(h.bg),h.bg.addEventListener("click",function(s){s.stopPropagation(),z(!0)}));var i=h.box=r.el("div",{class:"pk-box"+(n?" pk-sheet":""),tabindex:"-1","data-still":"",role:"dialog","aria-label":o});i.innerHTML=(n?'<div class="pk-top"><b>'+r.esc(o)+'</b><button type="button" class="pk-x" data-noic aria-label="'+r.esc(r.t("blk.close"))+'">✕</button></div>':"")+'<input class="pk-q" type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="'+r.esc(r.t("pk.find"))+'"><ul class="pk-ul" role="listbox"></ul><p class="pk-hint">'+r.esc(r.t("pk.hint"))+"</p>",a.appendChild(i),h.inp=e,h.opts=tn(e);var u=i.querySelector(".pk-q");if(u.value=t??(n?"":e.value),n||me(),nt(),n&&(me(),ve()),n&&t==null?i.focus({preventScroll:!0}):(u.focus(),t==null&&u.select()),u.addEventListener("input",function(){h.all=!1,nt()}),n&&(i.querySelector(".pk-x").addEventListener("click",function(){z(!0)}),a!==document.body&&!a.classList.contains("vs")?(h.dlg=a,a.addEventListener("cancel",an,!0)):a===document.body&&typeof CloseWatcher=="function"&&setTimeout(function(){if(h.box===i)try{h.cw=new CloseWatcher,h.cw.onclose=function(){h.cw=null,h.box===i&&z(!0)}}catch{h.cw=null}},0)),window.MutationObserver){var c=new MutationObserver(function(){if(h.inp!==e){c.disconnect();return}var s=h.at;h.opts=tn(e),nt(),h.touch&&me(),h.all||(h.at=s,ve())});[e.getAttribute("list")||""].concat(e._pkLists||[]).forEach(function(s){var l=document.getElementById(s);l&&c.observe(l,{childList:!0})})}i.addEventListener("keydown",function(s){if(!(s.target.tagName==="BUTTON"&&s.key!=="Escape")){if(s.target!==u&&s.key.length===1&&!s.ctrlKey&&!s.metaKey&&!s.altKey){u.focus();return}if(s.key==="ArrowDown")s.preventDefault(),h.at++,ve();else if(s.key==="ArrowUp")s.preventDefault(),h.at--,ve();else if(s.key==="Enter"){s.preventDefault(),s.stopPropagation();var l=i.querySelector(".pk-o.on");l?rt(l):u.value.trim()?tt(u.value.trim()):z(!0)}else if(s.key==="Escape")s.preventDefault(),s.stopPropagation(),z(!0);else if(s.key==="Tab"){var d=i.querySelector(".pk-o.on:not(.pk-new)");d&&u.value.trim()?(s.preventDefault(),rt(d)):z(!1)}}}),i.addEventListener("mousedown",function(s){s.target!==u&&s.preventDefault()}),i.addEventListener("click",function(s){var l=s.target.closest(".pk-o");l&&rt(l)}),document.addEventListener("mousedown",ln,!0),window.addEventListener("resize",ae),window.addEventListener("scroll",cn,!0),window.addEventListener("hashchange",rn),sn().forEach(function(s){s.addEventListener("resize",ae),s.addEventListener("scroll",ae)})}function at(e){return e&&e.tagName==="INPUT"&&e.getAttribute("list")&&e.type!=="search"&&!e.hasAttribute("data-nopick")&&!e.closest("[data-nopick], .pk-box")}function be(e){e&&e.querySelectorAll&&[].forEach.call(e.querySelectorAll("input:not([list])"),function(n){var a=xe(n);a&&a!=="dphone"&&(n.setAttribute("list","ns-dl-"+a),r.dispatch().then(function(o){$t(a,o)}))});var t=e&&e.querySelectorAll?[].slice.call(e.querySelectorAll("input[list]")):[];at(e)&&t.push(e),t.forEach(function(n){!at(n)||n.hasAttribute("data-pk")||(n.setAttribute("data-pk",""),n.readOnly||(n.readOnly=!0,n.setAttribute("data-pkro","")))})}r.pickSet=be,r.isTouch=nn,r.pickers=function(){if(!(!document.body||r._pk)){r._pk=1,be(document.body),document.addEventListener("focus",function(a){var o=a.target;o&&o.tagName==="INPUT"&&!o.hasAttribute("data-pk")&&at(o)&&be(o)},!0),window.MutationObserver&&new MutationObserver(function(a){a.forEach(function(o){[].forEach.call(o.addedNodes,function(i){i.nodeType===1&&be(i)}),o.type==="attributes"&&(o.oldValue&&o.oldValue!==o.target.getAttribute("list")&&(o.target._pkLists=o.target._pkLists||[]).push(o.oldValue),be(o.target))})}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["list"]});var e=function(a){return a&&a.hasAttribute&&a.hasAttribute("data-pkro")&&!a.disabled},t=function(a){return r.mkFresh&&document.documentElement.hasAttribute("data-maker")&&e(a)&&!a.closest("dialog")},n=function(a){var o=a.target;t(o)&&(o.readOnly=!1,o.removeAttribute("data-pkro"),o.setAttribute("data-pkfree",""))};document.addEventListener("pointerdown",n,!0),document.addEventListener("focusin",n,!0),document.addEventListener("click",function(a){var o=a.target;e(o)&&!h.box&&De(o)},!0),document.addEventListener("keydown",function(a){var o=a.target;if(e(o)){var i=a.key;i.length===1&&!a.ctrlKey&&!a.metaKey&&!a.altKey?(a.preventDefault(),De(o,i)):(i==="ArrowDown"||i==="F4"||i==="Enter"&&!o.value.trim()||i==="Backspace"||i==="Delete")&&(a.preventDefault(),a.stopPropagation(),De(o,i==="Backspace"?o.value.slice(0,-1):i==="Delete"?"":null))}},!0),document.addEventListener("submit",function(a){var o=a.target,i=o&&o.querySelector&&[].filter.call(o.querySelectorAll("input[data-pkro][required]"),function(u){return!u.disabled&&u.offsetParent!==null&&!u.value.trim()})[0];i&&(a.preventDefault(),a.stopImmediatePropagation(),r.toast(r.t("pk.need"),"bad"),i.focus(),De(i))},!0)}},r.updates=function(){if(!("serviceWorker"in navigator)||location.protocol!=="https:")return;var e=!0;try{e=window.top===window}catch{e=!1}if(!e)return;var t=!!navigator.serviceWorker.controller,n=!1;function a(){var i=function(){location.reload()},u=[];window.caches&&u.push(caches.keys().then(function(c){return Promise.all(c.filter(function(s){return/^ns-/.test(s)}).map(function(s){return caches.delete(s)}))})),u.push(navigator.serviceWorker.getRegistration().then(function(c){return c&&c.update()})),Promise.all(u).then(i,i),setTimeout(i,4e3)}function o(){if(!(n||!document.body)){n=!0;var i=r.el("div",{id:"ns-upd",class:"ns-upd",role:"status","aria-live":"polite"});i.innerHTML='<span class="ns-upd-m"></span><span class="ns-upd-b"><button type="button" class="btn primary" data-upd-go></button><button type="button" class="btn" data-upd-later></button></span>';var u=function(){i.querySelector(".ns-upd-m").textContent=r.t("upd.msg"),i.querySelector("[data-upd-go]").textContent=r.t("upd.go"),i.querySelector("[data-upd-later]").textContent=r.t("upd.later")};u(),document.addEventListener("ns-lang",u),i.querySelector("[data-upd-later]").onclick=function(){i.remove(),n=!1,setTimeout(function(){document.getElementById("ns-upd")||o()},3600*1e3)},i.querySelector("[data-upd-go]").onclick=function(){document.querySelector("dialog[data-dirty]")&&r.ask?r.ask(r.t("upd.unsaved"),{ok:r.t("upd.go"),danger:!0}).then(function(c){c&&a()}):a()},document.body.appendChild(i)}}navigator.serviceWorker.addEventListener("controllerchange",function(){t&&o(),t=!0}),navigator.serviceWorker.getRegistration().then(function(i){if(i){i.waiting&&t&&o();var u=function(){navigator.onLine!==!1&&i.update().catch(function(){})};setInterval(u,1800*1e3),document.addEventListener("visibilitychange",function(){document.visibilityState==="visible"&&u()})}}).catch(function(){})},r.start=function(){var e=r.initLang?r.initLang():null;r.initTheme(),r.motion(),r.noAutofill(),r.pickers(),r.btnIcons(),r.nsbMarks();var t=r.$("[data-year]");t&&(t.textContent=new Date().getFullYear()),r.sponsor(),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("/sw.js").catch(function(){}),r.updates();var n=function(){var a=function(){r.leaving||document.documentElement.classList.add("ready")},o=r.$("#app:not([data-secs])")&&!document.documentElement.classList.contains("embed"),i=o?function(){if(window.__nsAppData)return a();var s=function(){clearTimeout(l),document.removeEventListener("ns-app-data",s),a()},l=setTimeout(s,Math.max(0,5e3-performance.now()));document.addEventListener("ns-app-data",s)}:a,u=r.$(".boot");if(!window.NS_BOOT_T||!u)return i();if(!u.getAnimations)return setTimeout(i,Math.max(0,NS_BOOT_T-performance.now()));var c=u.getAnimations({subtree:!0}).filter(function(s){return s.effect&&s.effect.getComputedTiming().iterations!==1/0}).map(function(s){return s.finished});Promise.race([Promise.all(c),new Promise(function(s){setTimeout(s,3e3)})]).then(i,i)};e&&e.then?Promise.race([e,new Promise(function(a){setTimeout(a,1200)})]).then(n,n):n()},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r.start):r.start()})(),(function(){"use strict";if(window.self!==window.top){try{if(window.parent.location.origin===location.origin)return}catch{}var r=/(^|\.)niveshsahayak\.in$/;document.addEventListener("click",function(D){var J=D.target.closest&&D.target.closest("a[href]");if(!(!J||D.defaultPrevented||D.button||D.ctrlKey||D.metaKey||D.shiftKey||D.altKey||J.hasAttribute("download")||J.target==="_blank")){var O;try{O=new URL(J.href)}catch{return}if(/^https?:$/.test(O.protocol)&&!(O.origin===location.origin&&O.pathname===location.pathname&&O.search===location.search)){if(D.preventDefault(),r.test(O.hostname))try{window.parent.postMessage({nsOpen:O.href},"*");return}catch{}window.open(O.href,"_blank","noopener")}}},!0)}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* login.js */
try{(function(){"use strict";if(!window.NSStore||!NSStore.auth)return;var a=function(e){return String(e??"").replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},t=function(e,n){return window.NS&&NS.t?NS.t("lgn."+e,n):e},l=null,i=null,o=null,S=0,d=15;try{d=+(localStorage.getItem("nsbiz-idle")||15)||15}catch{}function f(){return NSStore.auth("authStatus").then(function(e){return i=e||{},l=i.me||null,i},function(){return{}})}var g=[[/^login$/,"e_login"],[/^no right/,"e_noright"],[/^back date: entries older than (\d+)/,"e_back"],[/^only the owner can bring back/,"e_restore"],[/^only the owner can use the recovery code/,"e_rconly"],[/^only the owner$/,"e_owner"],[/^logins are already on/,"e_already"],[/^name and a password/,"e_namepw"],[/^wrong name or password/,"e_wrong"],[/^wrong recovery code/,"e_rcwrong"],[/^a password of 6/,"e_pw6"],[/^give a new name/,"e_newname"],[/^there is one owner/,"e_oneowner"],[/^no such user/,"e_nouser"],[/^the owner stays the owner/,"e_staysowner"],[/^the old password is wrong/,"e_oldwrong"],[/^the owner role is fixed/,"e_ownerfixed"],[/^this browser cannot open data protected by logins/,"e_browser"]];function h(e){for(var n=String(e&&e.message||e||"").replace(/^NSAUTH: /,""),c=0;c<g.length;c++){var r=g[c][0].exec(n);if(r)return t(g[c][1],{n:r[1]||""})}return n.replace(/^./,function(s){return s.toUpperCase()})}function p(e){if(o){var n=o.querySelector("[data-lmsg]");n&&e&&(n.textContent=e);return}var c=i&&i.users||[];o=document.createElement("dialog"),o.className="b2-dlg ns-login",o.setAttribute("aria-labelledby","nsl-h"),o.innerHTML='<form method="dialog" data-lf><h2 id="nsl-h">'+a(t("title"))+'</h2><p class="soft" data-lmsg>'+a(e||t("intro"))+"</p><label>"+a(t("user"))+' <select name="u" required>'+c.map(function(u){return"<option>"+a(u.name)+"</option>"}).join("")+"</select></label><label>"+a(t("pw"))+' <input name="p" type="password" autocomplete="current-password" required minlength="1"></label><div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn primary" type="submit">'+a(t("go"))+'</button><button class="btn" type="button" data-lrec>'+a(t("forgot"))+'</button></div><div data-lrecbox hidden style="margin-top:12px"><p class="soft">'+a(t("rcp"))+"</p><label>"+a(t("rc"))+' <input name="rc" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" dir="ltr"></label><label>'+a(t("newpw"))+' <input name="np" type="password" autocomplete="new-password" minlength="6"></label><button class="btn" type="button" data-lrecgo>'+a(t("userc"))+"</button></div></form>",document.body.appendChild(o),o.addEventListener("cancel",function(u){u.preventDefault()});var r=o.querySelector("[data-lf]"),s=function(u){o.querySelector("[data-lmsg]").textContent=u};r.addEventListener("submit",function(u){u.preventDefault(),s(t("checking")),NSStore.auth("login",{name:r.u.value,pw:r.p.value}).then(function(){location.reload()},function(v){r.p.value="",r.p.focus(),s(h(v)||t("e_wrong"))})}),o.querySelector("[data-lrec]").addEventListener("click",function(){o.querySelector("[data-lrecbox]").hidden=!1}),o.querySelector("[data-lrecgo]").addEventListener("click",function(){s(t("checkrc")),NSStore.auth("recover",{name:r.u.value,code:r.rc.value,pw:r.np.value}).then(function(){location.reload()},function(u){s(h(u))})}),o.showModal(),setTimeout(function(){r.p.focus()},50)}function w(){clearTimeout(S),l&&(S=setTimeout(b,d*6e4))}function b(){NSStore.auth("logout").then(function(){return l=null,f()}).then(function(){p(t("locked",{n:d}))})}["keydown","pointerdown","wheel"].forEach(function(e){document.addEventListener(e,w,{passive:!0,capture:!0})}),document.addEventListener("ns-login",function(e){var n=String(e.detail||"");f().then(function(){/this browser/.test(n)?p(h(n)):i.on&&!l&&p()})}),NS.login={me:function(){return l},status:f,word:h,can:function(e,n){return!i||!i.on?!0:!!(l&&l.rights&&l.rights[e]&&l.rights[e][n])},logout:function(){return NSStore.auth("logout").then(function(){location.reload()})},switchUser:function(){return NSStore.auth("logout").then(function(){return l=null,f()}).then(function(){p(t("choose"))})},setIdle:function(e){d=Math.max(1,+e||15);try{localStorage.setItem("nsbiz-idle",String(d))}catch{}w()}};var m=function(){f().then(function(e){e.on&&!e.me&&p(),e.on&&e.me&&(w(),document.documentElement.classList.add("ns-logged"))})};NSStore.ready?NSStore.ready().then(m,m):m()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* safe.js */
try{(function(C){"use strict";var I=/^(gd|lastBackup$|pin|lock|logHead$)/i,z={log:1,ver:1};function w(t){return t&&t.updated||0}function A(t,n,e){var r={},i={local:{put:{},del:{}},remote:{},seen:{},clashes:[],changed:0};return[t,n].forEach(function(s){Object.keys(s||{}).forEach(function(d){r[d]=1})}),Object.keys(r).forEach(function(s){var d={},u={},f={},g=(e||{})[s]||{},k=[],N={};((t||{})[s]||[]).forEach(function(p){p&&p.id&&!(s==="meta"&&I.test(p.id))&&(d[p.id]=p,f[p.id]=1)}),((n||{})[s]||[]).forEach(function(p){p&&p.id&&!(s==="meta"&&I.test(p.id))&&(u[p.id]=p,f[p.id]=1)}),i.local.put[s]=[],i.local.del[s]=[],Object.keys(f).forEach(function(p){var h=d[p],b=u[p],y=g[p],v=null;if(h&&b)if(w(h)===w(b))v=h;else if(y!=null&&w(h)===y)v=b,i.local.put[s].push(b);else if(y!=null&&w(b)===y)v=h;else{v=w(h)>=w(b)?h:b;var X=v===h?b:h;JSON.stringify(O(h))!==JSON.stringify(O(b))&&i.clashes.push({store:s,id:p,rec:X,from:v===h?"drive":"here",at:Date.now()}),v===b&&i.local.put[s].push(b)}else if(h){if(y!=null&&w(h)<=y&&!z[s]){i.local.del[s].push(p);return}v=h}else{if(y!=null&&w(b)<=y)return;v=b,i.local.put[s].push(b)}k.push(v),N[p]=w(v)}),i.remote[s]=k,i.seen[s]=N,i.changed+=i.local.put[s].length+i.local.del[s].length}),i}function O(t){var n={};return Object.keys(t||{}).sort().forEach(function(e){e!=="updated"&&(n[e]=t[e])}),n}if(C.NSSyncMerge=A,typeof module<"u"&&module.exports){module.exports={merge:A};return}var a=C.NS=C.NS||{},T=C.NS_CFG||{};function o(t,n){return a.t?a.t(t,n):t}function c(t){return a.esc(t)}function j(t){for(var n="",e=new Uint8Array(t),r=0;r<e.length;r+=32768)n+=String.fromCharCode.apply(null,e.subarray(r,r+32768));return btoa(n)}function L(t){for(var n=atob(t),e=new Uint8Array(n.length),r=0;r<n.length;r++)e[r]=n.charCodeAt(r);return e}var P=6e5;function x(t,n,e){return crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveKey"]).then(function(r){return crypto.subtle.deriveKey({name:"PBKDF2",salt:n,iterations:e,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])})}a.lockData=function(t,n){var e=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12));return x(n,e,P).then(function(i){return crypto.subtle.encrypt({name:"AES-GCM",iv:r},i,new TextEncoder().encode(JSON.stringify(t)))}).then(function(i){return{app:"Nivesh Sahayak",kind:"backup",version:2,saved:new Date().toISOString(),locked:{alg:"AES-GCM-256",kdf:"PBKDF2-SHA-256",iter:P,salt:j(e),iv:j(r)},box:j(i)}})},a.unlockData=function(t,n){var e=t.locked||{};return x(n,L(e.salt),+e.iter||P).then(function(r){return crypto.subtle.decrypt({name:"AES-GCM",iv:L(e.iv)},r,L(t.box))}).then(function(r){return JSON.parse(new TextDecoder().decode(r))},function(){throw new Error("pw")})},a.askPassword=function(t,n){return new Promise(function(e){var r=document.createElement("dialog");r.className="pw-dlg",r.setAttribute("aria-labelledby","pw-h"),r.innerHTML='<form method="dialog" class="pw-f"><h2 id="pw-h">'+c(o(t==="set"?"b3.pw.set":"b3.pw.open"))+"</h2>"+(n?'<p class="note bad" role="alert">'+c(n)+"</p>":"")+'<p class="soft">'+c(o(t==="set"?"b3.pw.why":"b3.pw.ask"))+'</p><label for="pw-1">'+c(o("b3.pw.pw"))+'</label><input id="pw-1" type="password" autocomplete="'+(t==="set"?"new-password":"current-password")+'" minlength="'+(t==="set"?8:1)+'" required dir="ltr">'+(t==="set"?'<label for="pw-2">'+c(o("b3.pw.again"))+'</label><input id="pw-2" type="password" autocomplete="new-password" required dir="ltr">':"")+'<label class="chk"><input type="checkbox" data-pw-show> '+c(o("b3.pw.show"))+"</label>"+(t==="set"?'<p class="note">'+c(o("b3.pw.warn"))+"</p>":"")+'<p class="note bad" data-pw-err hidden></p><div class="btns"><button class="btn primary" value="ok">'+c(o(t==="set"?"b3.pw.lock":"b3.pw.unlock"))+'</button><button class="btn" value="no" formnovalidate>'+c(o("b3.cancel"))+"</button></div></form>",document.body.appendChild(r);var i=r.querySelector("#pw-1"),s=r.querySelector("#pw-2"),d=r.querySelector("[data-pw-err]");r.querySelector("[data-pw-show]").addEventListener("change",function(u){[i,s].forEach(function(f){f&&(f.type=u.target.checked?"text":"password")})}),r.querySelector("form").addEventListener("submit",function(u){if(!(u.submitter&&u.submitter.value==="no")){if(t==="set"&&i.value.length<8){u.preventDefault(),d.textContent=o("b3.pw.short"),d.hidden=!1;return}if(t==="set"&&i.value!==s.value){u.preventDefault(),d.textContent=o("b3.pw.diff"),d.hidden=!1;return}}}),r.addEventListener("close",function(){var u=r.returnValue==="ok"?i.value:null;r.remove(),e(u)}),r.showModal?r.showModal():r.setAttribute("open",""),i.focus()})};function R(t,n){var e=a.el("a",{href:URL.createObjectURL(t),download:n});document.body.appendChild(e),e.click(),e.remove(),setTimeout(function(){URL.revokeObjectURL(e.href)},4e3)}a.saveFile=R,a.downloadLockedBackup=function(){return a.askPassword("set").then(function(t){return t?(a.toast(o("b3.pw.making")),a.backupData().then(function(n){return a.lockData(n,t)}).then(function(n){return R(new Blob([JSON.stringify(n)],{type:"application/json"}),"NSBiz backup locked "+a.today()+".nsbiz"),NSStore.meta("lastBackup",Date.now())}).then(function(){var n=a.$("#ns-remind");return n&&(n.hidden=!0),a.toast(o("b3.pw.saved")),!0})):!1})};var J=a.restoreFromFile;a.restoreFromFile=function(t){return t.text().then(function(n){var e;try{e=JSON.parse(n)}catch{e=null}if(!e||e.app!=="Nivesh Sahayak"||!e.box||!e.locked)return J(t);function r(i,s){return a.askPassword("open",s).then(function(d){if(d==null){var u=new Error(o("b3.pw.stopped"));throw u.quiet=!0,u}return a.unlockData(e,d).catch(function(){if(i>=3)throw new Error(o("b3.pw.wrong3"));return r(i+1,o("b3.pw.wrong"))})})}return r(1).then(function(i){if(!i||i.app!=="Nivesh Sahayak"||!i.data)throw new Error(o("bk.notours"));return NSStore.importAll(i.data,!1,{file:e&&e.name||""})}).then(function(i){return a.toast(i?o("bk.restored",{n:i}):o("bk.nothing")),i},function(i){throw a.toast(i.message||o("bk.unread"),i.quiet?"":"bad"),i})})};var M="nivesh-sahayak-sync.json",B="https://www.googleapis.com/auth/drive.file",_="https://www.googleapis.com",G=/^(my|app)\.niveshsahayak\.in$|^(localhost|127\.0\.0\.1)$/,m=null,F=0,q=null,S=null,D=null,l=a.gdrive={enabled:function(){return!!T.gdriveClient},here:function(){return l.enabled()&&G.test(location.hostname)},state:function(){return NSStore.meta("gdSync").then(function(t){return t||{}})},signedIn:function(){return!!m&&Date.now()<F}};function K(){return window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():a.loadJs("https://accounts.google.com/gsi/client")}l.signIn=function(){return K().then(function(){return new Promise(function(t,n){q=google.accounts.oauth2.initTokenClient({client_id:T.gdriveClient,scope:B,callback:function(e){e&&e.access_token&&google.accounts.oauth2.hasGrantedAllScopes(e,B)?(m=e.access_token,F=Date.now()+((+e.expires_in||3600)-120)*1e3,t(!0)):n(new Error(o("b3.gd.denied")))},error_callback:function(e){n(new Error(e&&e.type==="popup_closed"?o("b3.gd.closed"):o("b3.gd.nosign")))}}),q.requestAccessToken({prompt:""})})},function(){throw new Error(o("b3.gd.noload"))})};function E(t,n){return n=n||{},n.headers=Object.assign({Authorization:"Bearer "+m},n.headers||{}),fetch(_+t,n).then(function(e){if(e.status===401)throw m=null,new Error(o("b3.gd.again"));return e.ok?e:e.text().then(function(r){var i=new Error(o("b3.gd.fail",{code:e.status}));throw i.code=e.status,i.body=r,i})})}function V(t){var n=t.fileId?E("/drive/v3/files/"+t.fileId+"?fields=id,trashed").then(function(e){return e.json()}).then(function(e){return e.trashed?null:e.id},function(e){if(e.code===404)return null;throw e}):Promise.resolve(null);return n.then(function(e){if(e)return e;var r=encodeURIComponent("name='"+M+"' and trashed=false");return E("/drive/v3/files?q="+r+"&spaces=drive&orderBy=createdTime&pageSize=5&fields=files(id)").then(function(i){return i.json()}).then(function(i){return i.files&&i.files[0]?i.files[0].id:null})})}function Y(t,n){if(t)return E("/upload/drive/v3/files/"+t+"?uploadType=media&fields=id",{method:"PATCH",headers:{"Content-Type":"application/json"},body:n}).then(function(){return t});var e="ns"+Math.random().toString(36).slice(2),r={name:M,mimeType:"application/json",description:"Nivesh Sahayak data, kept in step by my.niveshsahayak.in. Please do not edit or rename."},i="--"+e+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`+JSON.stringify(r)+`\r
--`+e+`\r
Content-Type: application/json\r
\r
`+n+`\r
--`+e+"--";return E("/upload/drive/v3/files?uploadType=multipart&fields=id",{method:"POST",headers:{"Content-Type":"multipart/related; boundary="+e},body:i}).then(function(s){return s.json()}).then(function(s){return s.id})}l.sync=function(){return S||(l.signedIn()?(S=Promise.all([l.state(),NSStore.exportAll()]).then(function(t){var n=t[0],e=t[1];return V(n).then(function(r){var i=r?E("/drive/v3/files/"+r+"?alt=media").then(function(s){return s.json()}):Promise.resolve(null);return i.then(function(s){if(s&&(s.app!=="Nivesh Sahayak"||s.kind!=="sync"))throw new Error(o("b3.gd.badfile"));var d=A(e,s?s.data:{},r&&r===n.fileId?n.seen:{});return Q(d).then(function(){var u=JSON.stringify({app:"Nivesh Sahayak",kind:"sync",version:1,saved:new Date().toISOString(),data:d.remote});return Y(r,u)}).then(function(u){return NSStore.meta("gdClash").then(function(f){var g=(d.clashes||[]).concat(f||[]).slice(0,50);return NSStore.meta("gdClash",g)}).then(function(){return NSStore.meta("gdSync",{on:!0,fileId:u,last:Date.now(),seen:d.seen})}).then(function(){return d})})})})}).then(function(t){return S=null,t.changed&&a.onRestore&&a.onRestore(),t},function(t){throw S=null,t}),S):Promise.reject(new Error(o("b3.gd.again"))))};function Q(t){var n=[];return Object.keys(t.local.del).forEach(function(e){t.local.del[e].forEach(function(r){n.push(function(){return NSStore.del(e,r)})})}),Object.keys(t.local.put).forEach(function(e){t.local.put[e].length&&(n.push(function(){return Promise.all(t.local.put[e].map(function(r){return NSStore.del(e,r.id)}))}),n.push(function(){var r={};return r[e]=t.local.put[e],NSStore.importAll(r,!1)}))}),n.reduce(function(e,r){return e.then(r)},Promise.resolve())}l.connect=function(){return l.signIn().then(l.sync).then(function(t){return H(),a.toast(o("b3.gd.done",{n:t.changed})),t})},l.syncNow=function(){return(l.signedIn()?Promise.resolve():l.signIn()).then(l.sync).then(function(t){return H(),a.toast(o("b3.gd.done",{n:t.changed})),t})},l.disconnect=function(){if(m&&window.google&&google.accounts)try{google.accounts.oauth2.revoke(m,function(){})}catch{}return m=null,clearInterval(D),l.state().then(function(t){return t.on=!1,NSStore.meta("gdSync",t)})};function H(){clearInterval(D),D=setInterval(function(){l.signedIn()&&l.sync().catch(function(){})},5*6e4)}document.addEventListener("visibilitychange",function(){document.visibilityState==="hidden"&&l.signedIn()&&l.sync().catch(function(){})});function U(t){return t?new Date(t).toLocaleString("en-IN"):o("md.never")}a.gdriveCard=function(t){if(l.enabled()){var n=a.el("div",{class:"card gd-card","data-gd":""});if(t.appendChild(n),!l.here()){n.innerHTML="<h3>"+c(o("b3.gd.t"))+'</h3><p class="note">'+o("b3.gd.there",{link:'<a href="https://my.niveshsahayak.in/#backup" target="_blank" rel="noopener">my.niveshsahayak.in</a>'})+"</p>";return}Promise.all([l.state(),NSStore.meta("gdClash")]).then(function(e){var r=e[0],i=e[1]||[];n.innerHTML="<h3>"+c(o("b3.gd.t"))+'</h3><p class="note">'+c(o("b3.gd.p"))+"</p>"+(r.on?"<p>"+c(o("b3.gd.last"))+" <b>"+c(U(r.last))+'</b></p><div class="btns"><button type="button" class="btn primary" data-gd-act="sync">'+c(o("b3.gd.now"))+'</button><button type="button" class="btn" data-gd-act="off">'+c(o("b3.gd.off"))+"</button></div>":'<div class="btns"><button type="button" class="btn primary" data-gd-act="on">'+c(o("b3.gd.on"))+"</button></div>")+'<p class="soft" data-gd-msg aria-live="polite"></p>'+(i.length?'<details class="gd-cl"><summary>'+c(o("b3.gd.clash",{n:i.length}))+'</summary><p class="soft">'+c(o("b3.gd.clashp"))+"</p><ul>"+i.map(function(u,f){var g=u.rec||{},k=g.no||g.name||g.desc||g.id;return"<li><span>"+c(o("b3.gd.st."+u.store)||u.store)+": <b>"+c(k)+"</b> <small>"+c(U(g.updated))+'</small></span><button type="button" class="btn sm" data-gd-use="'+f+'">'+c(o("b3.gd.use"))+'</button><button type="button" class="btn sm" data-gd-drop="'+f+'">'+c(o("b3.gd.drop"))+"</button></li>"}).join("")+"</ul></details>":"");var s=a.$("[data-gd-msg]",n);function d(u){return s.textContent=o("b3.gd.busy"),u.then(function(){a.gdriveRefresh(n)},function(f){s.textContent=f.message||String(f)})}n.addEventListener("click",function(u){var f=u.target.closest("[data-gd-act],[data-gd-use],[data-gd-drop]");if(f){var g=f.getAttribute("data-gd-act");if(g==="on")d(l.connect());else if(g==="sync")d(l.syncNow());else if(g==="off"&&a.okSync(o("b3.gd.offc")))d(l.disconnect());else if(f.hasAttribute("data-gd-use")||f.hasAttribute("data-gd-drop")){var k=+(f.getAttribute("data-gd-use")||f.getAttribute("data-gd-drop")),N=i[k],p=f.hasAttribute("data-gd-use")?NSStore.put(N.store,Object.assign({},N.rec)):Promise.resolve();d(p.then(function(){return i.splice(k,1),NSStore.meta("gdClash",i)}).then(function(){f.hasAttribute("data-gd-use")&&a.onRestore&&a.onRestore()}))}}})})}},a.gdriveRefresh=function(t){var n=t.parentNode;t.remove(),a.gdriveCard(n)},a.loadLazy=function(t){var n=T.lazy||{};return t.reduce(function(e,r){return e.then(function(){if(!n[r])throw new Error("missing "+r);return a.loadJs(n[r])})},Promise.resolve())},a.openAccountant=function(){var t=[];return window.NSBooks||t.push("books.js"),a.xlsx||t.push("xlsx.js"),a.tally||t.push("tally.js"),a.acct||t.push("acct.js"),a.loadLazy(t).then(function(){a.acct.open()},function(){a.toast(o("b3.ac.noload"),"bad")})},a.openCAShareLazy=function(){var t=[];return window.NSBooks||t.push("books.js"),window.NSCAshare||t.push("cashare.js"),window.NSCAUI||t.push("caui.js"),a.loadLazy(t).then(function(){a.openCAShare()},function(){a.toast(o("b3.ac.noload"),"bad")})};function $(t,n){var e=a.el("div",{class:"b3-extra"});e.innerHTML="<h3>"+c(o("b3.pw.t"))+'</h3><p class="note">'+c(o("b3.pw.p"))+'</p><div class="btns"><button type="button" class="btn" data-act="backup-lock">'+c(o("b3.pw.b"))+"</button></div><h3>"+c(o("b3.ac.t"))+'</h3><p class="note">'+c(o("b3.ac.p"))+'</p><div class="btns"><button type="button" class="btn" data-act="acct">'+c(o("b3.ac.b"))+'</button> <button type="button" class="btn" data-act="cashare">'+c(o("ca.mk"))+"</button></div>",n&&(e.className+=" card"),t.appendChild(e),a.gdriveCard(t)}function W(t){var n=a.$('[data-md-pane="bk"]',t),e=a.$('[data-md-pane="ac"]',t);if(!n||!e||!a.mdRow){$(t,!1);return}n.insertAdjacentHTML("beforeend",a.mdRow(o("b3.pw.t"),"",o("b3.pw.p"),'<button type="button" class="btn sm" data-act="backup-lock">'+c(o("b3.pw.b"))+"</button>")),e.insertAdjacentHTML("beforeend",a.mdRow(o("b3.ac.t"),"",o("b3.ac.p"),'<button type="button" class="btn sm primary" data-act="acct">'+c(o("b3.ac.b"))+'</button> <button type="button" class="btn sm" data-act="cashare">'+c(o("ca.mk"))+"</button>")),a.gdriveCard(a.$('[data-md-pane="af"]',t)||n)}a.mdExt=(a.mdExt||[]).concat([W]),a.hubBackupExt=(a.hubBackupExt||[]).concat([function(t){var n=a.$("[data-backup-ext]",t)||t;$(n,!0)}]),document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("[data-act]");if(n){var e=n.getAttribute("data-act");e==="backup-lock"?a.downloadLockedBackup().then(function(r){r&&a.$("#ns-mydata[open]")&&a.openMyData()}).catch(function(){a.toast(o("b3.pw.fail"),"bad")}):e==="acct"?a.openAccountant():e==="cashare"&&a.openCAShareLazy()}})})(typeof window<"u"?window:globalThis);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* help.js */
try{(function(){"use strict";var a=window.NS;if(!a)return;var o={"lg.biz":"hp.biz","lg.details":"hp.details","lg.billto":"hp.billto","lg.qto":"hp.billto","lg.custto":"hp.billto","lg.issuedto":"hp.billto","lg.vendor":"hp.vendor","lg.supplier":"hp.supplier","lg.consignee":"hp.consignee","lg.items":"hp.items","lg.notes":"hp.notes","lg.einv":"hp.einv","lg.exp":"hp.exp","s.lg.from":"hp.s.from","s.lg.pay":"hp.s.pay","s.lg.to":"hp.s.to","s.lg.lines":"hp.s.lines","s.lg.tdsrcm":"hp.s.tdsrcm","s.lg.sign":"hp.s.sign","s.lg.tenant":"hp.s.tenant","s.lg.landlord":"hp.s.landlord","s.lg.rent":"hp.s.rent","s.lg.emp":"hp.s.emp","s.lg.employer":"hp.s.employer","s.lg.att":"hp.s.att","s.lg.earn":"hp.s.earn","s.lg.ded":"hp.s.ded","s.lg.entries":"hp.s.entries","app.home":"hp.a.home","app.sales":"hp.a.sales","app.buy":"hp.a.buy","app.money":"hp.a.money","app.dues":"hp.a.dues","app.parties":"hp.a.parties","app.cash":"hp.a.cash","app.khata":"hp.a.khata","app.preg":"hp.a.preg","app.ebook":"hp.a.ebook","app.chq":"hp.a.chq","app.books":"hp.a.books","my.t.biz":"hp.m.biz","my.t.party":"hp.m.party","my.t.item":"hp.m.item","my.t.doc":"hp.m.doc","my.t.settings":"hp.m.settings","hub.backup":"hp.m.backup","b3.pw.t":"hp.lock","b3.ac.t":"hp.acct","b3.gd.t":"hp.gdrive"},b="main legend, main h2, main h3, dialog h2, dialog h3",p=null,f=0;function v(t){return t.replace(/[.*+?^$()|[\]\\]/g,"\\$&").replace(/\\?\{\w+\\?\}|\{\w+\}/g,".+")}function y(){p=Object.keys(o).map(function(t){var e=a.t(t);return e&&e!==t?[new RegExp("^"+v(e)+"$","i"),o[t]]:null}).filter(Boolean)}function x(t){var e=t.firstChild,n=e&&e.nodeType===3&&e.textContent.trim()?e.textContent:t.textContent;return n.replace(/\s+/g," ").trim()}function h(){p||y(),a.$$(b).forEach(function(t){if(!(t.hasAttribute("data-hp")||t.closest(".hp-tip,.prose,.ft,.hd,.sheet,.paper"))){for(var e=x(t),n=null,r=0;r<p.length&&!n;r++)p[r][0].test(e)&&(n=p[r][1]);if(t.setAttribute("data-hp",n||""),!!n){var g="hp-"+ ++f,i=a.el("button",{type:"button",class:"hp-q","aria-expanded":"false","aria-controls":g,"aria-label":a.t("hp.btn",{what:e}),title:a.t("hp.btn",{what:e})},"?"),s=a.el("p",{id:g,class:"hp-tip",hidden:""});s.textContent=a.t(n),t.appendChild(i),t.tagName,t.parentNode.insertBefore(s,t.nextSibling),i.addEventListener("click",function(c){c.preventDefault(),c.stopPropagation();var m=s.hidden;s.hidden=!m,i.setAttribute("aria-expanded",m?"true":"false")})}}})}var l;function d(){clearTimeout(l),l=setTimeout(h,120)}function u(){h(),new MutationObserver(function(t){for(var e=0;e<t.length;e++)if(t[e].addedNodes.length){d();return}}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("ns-lang",function(){p=null,a.$$("[data-hp]").forEach(function(t){t.removeAttribute("data-hp");var e=a.$(".hp-q",t);if(e){var n=document.getElementById(e.getAttribute("aria-controls"));n&&n.remove(),e.remove()}}),d()})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* gstcore.js */
try{(function(h){"use strict";function f(t){var n=parseFloat(String(t??"").replace(/,/g,""));return isFinite(n)?n:0}function c(t){return Math.round((+t+Number.EPSILON)*100)/100}function m(t){return/^\d{4}-\d{2}-\d{2}$/.test(String(t||""))}function y(t,n){var a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+(+n||0)),a.toISOString().slice(0,10)}var O=["taxable","nil","exempt","nongst"],x=["ok","blocked","ineligible"],p={from:"2025-09-22",old:[12,28],note:"Notification 9/2025-CT(Rate): 5/18/40 from 22 Sep 2025"};function g(t){var n=t&&t.tax,a=n&&Array.isArray(n.hist)?n.hist.filter(function(r){return r&&r.rate!==""&&r.rate!=null&&isFinite(+r.rate)}):[];return a=a.map(function(r){return{from:m(r.from)?r.from:"",rate:+r.rate}}),!a.length&&t&&t.gst!==""&&t.gst!=null&&isFinite(+t.gst)&&(a=[{from:"",rate:+t.gst}]),a.sort(function(r,e){return r.from.localeCompare(e.from)})}function S(t){var n=t&&t.tax&&t.tax.kind;return O.indexOf(n)>=0?n:"taxable"}function A(t){var n=t&&t.tax&&t.tax.itc;return x.indexOf(n)>=0?n:"ok"}function d(t,n){var a=g(t),r=String(n||""),e=null;a.forEach(function(o){(!o.from||o.from<=r)&&(e=o)}),!e&&a.length&&(e=a[0]);var i=S(t),u=e?e.rate:null;return i!=="taxable"&&(u=0),{rate:u,tk:i,itc:A(t),rcm:!!(t&&t.tax&&t.tax.rcm),from:e?e.from:""}}function Z(t,n,a,r){var e=JSON.parse(JSON.stringify(t||{})),i=g(e).filter(function(o){return o.from!==(n||"")});i.push({from:m(n)?n:"",rate:+a}),e.tax=Object.assign({},e.tax||{},{hist:i.sort(function(o,l){return o.from.localeCompare(l.from)})});var u=d(e,r||"9999-12-31");return u.rate!=null&&(e.gst=u.rate),e}function z(t,n){var a=n||p.from;return(t||[]).filter(function(r){if(!r||r.inactive||S(r)!=="taxable")return!1;var e=d(r,a).rate;return p.old.indexOf(+e)>=0&&!g(r).some(function(i){return i.from&&i.from>=p.from})}).map(function(r){return{item:r,rate:d(r,a).rate,hsn:r.hsn||""}})}function D(t,n,a){var r={},e=0;return(n||[]).forEach(function(i){i&&i.desc&&(r[String(i.desc).trim().toLowerCase()]=i)}),(t||[]).forEach(function(i){var u=i&&r[String(i.desc||"").trim().toLowerCase()];if(!(!u||!g(u).some(function(l){return l.from}))){var o=d(u,a);o.rate==null||+i.gst===o.rate&&(i.tk||"taxable")===o.tk||(i.gst=o.rate,o.tk!=="taxable"?i.tk=o.tk:delete i.tk,e++)}}),e}function M(t,n,a,r){var e=d(n,a);return e.rate!=null&&(t.gst=e.rate),e.tk!=="taxable"?t.tk=e.tk:delete t.tk,r&&e.itc!=="ok"?t.itc=e.itc:r&&delete t.itc,e}function q(t,n){var a={nil:0,exempt:0,nongst:0};return(t&&t.items||[]).forEach(function(r){var e=r.qty===""||r.qty==null?1:f(r.qty),i=f(r.rate);if(!(!r.desc&&!i)){var u=c(e*i-e*i*f(r.disc)/100),o=O.indexOf(r.tk)>0?r.tk:f(r.gst)?"":n||"nil";o&&a[o]!=null&&(a[o]=c(a[o]+u))}}),a}function P(t,n){var a=t&&t.itc||n&&typeof n.itc=="string"&&n.itc||"ok";return x.indexOf(a)>=0?a:"ok"}function U(t){if(!m(t))return"";var n=+t.slice(0,4),a=+t.slice(5,7);return(a>=4?n+1:n)+"-11-30"}function $(t,n,a){if(t&&/^\d{4}-\d{2}$/.test(t.itcPeriod||""))return t.itcPeriod;var r="";return Object.keys(n||{}).forEach(function(e){var i=e.lastIndexOf("|");if(!(i<0||e.slice(0,i)!==a)){var u=e.slice(i+1),o=n[e];o&&Array.isArray(o.ok)&&o.ok.indexOf(t.id)>=0&&(!r||u<r)&&(r=u)}}),r}function B(t,n,a){return(a||[]).every(function(r){return!!(t&&t[n+"|"+r])})}function G(t,n){for(var a=[],r=t.slice(0,7);r<=n.slice(0,7)&&a.length<24;){a.push(r);var e=+r.slice(0,4),i=+r.slice(5,7)+1;i>12&&(i=1,e++),r=e+"-"+(i<10?"0":"")+i}return a}function R(t,n){return c((t.by||[]).reduce(function(a,r){return a+((r.date||"")<=n?f(r.amt):0)},0))}function J(t,n,a){var r={rev:{igst:0,cgst:0,sgst:0},back:{igst:0,cgst:0,sgst:0},rows:[]};return(t||[]).forEach(function(e){if(!(e.side!=="pay"||!m(e.date)||!(e.total>0))){var i=n(e.id);if(!(!i||!(f(i.igst)+f(i.cgst)+f(i.sgst)>0))){var u=y(e.date,181),o=y(e.date,180);if(!(u>a.to)){var l=c(e.total-R(e,o));if(l>.004){var F=Math.min(1,l/e.total),L=["igst","cgst","sgst"];if(u>=a.from){var k={};L.forEach(function(s){k[s]=c(f(i[s])*F),r.rev[s]=c(r.rev[s]+k[s])}),r.rows.push({id:e.id,no:e.no,party:e.party,date:e.date,day181:u,unpaid:l,total:e.total,rev:k})}var v=c((e.by||[]).reduce(function(s,I){var w=I.date||"";return s+(w>=u&&w>=a.from&&w<=a.to?f(I.amt):0)},0));if(v=Math.min(v,l),v>.004){var C={};L.forEach(function(s){C[s]=c(f(i[s])*v/e.total),r.back[s]=c(r.back[s]+C[s])}),r.rows.push({id:e.id,no:e.no,party:e.party,date:e.date,day181:u,unpaid:l,total:e.total,paid:v,back:C})}}}}}}),r}function b(t,n,a){var r={igst:0,cgst:0,sgst:0,share:0};return n=f(n),a=f(a),!(n>0)||!(a>0)||(r.share=Math.min(1,n/a),["igst","cgst","sgst"].forEach(function(e){r[e]=c(Math.max(0,f(t&&t[e]))*r.share)})),r}var T=["regular","comp","unreg","sez","uin","overseas","eco"];function N(t){if(!t)return"unreg";if(T.indexOf(t.reg)>=0)return t.reg;var n=String(t.gst&&t.gst.type||"").toLowerCase(),a=String(t.gstin||"").toUpperCase();return/composition/.test(n)?"comp":/sez/.test(n)?"sez":/un body|embassy|uin|united nations/.test(n)?"uin":/non.?resident|oidar/.test(n)?"overseas":/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(a)?"regular":"unreg"}function j(t){var n=String(t||"").toUpperCase().charAt(3);return n==="P"?"ind":n==="H"?"huf":n==="C"?"co":n==="F"?"firm":/^[ABTGLJ]$/.test(n)?"other":""}var E={num:f,r2:c,TK:O,ITC:x,REG:T,GST2:p,hist:g,kindOf:S,itcOf:A,itemRate:d,addRate:Z,gst2List:z,relines:D,fillLine:M,zeroSplit:q,lineItc:P,deadline164:U,claimPeriod:$,has2b:B,monthsOf:G,rule37:J,rule42:b,paidBy:R,partyReg:N,deducteeOf:j,addDays:y};typeof module<"u"&&module.exports?module.exports=E:(h.NSGst=E,h.NS&&(h.NS.itemRate=d,h.NS.partyReg=N))})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* sharecore.js */
try{/* NSShareCore: how a snapshot reaches another person's phone with NO server (platform group P3, plat-share). Pure functions
   (node scripts/test_share.js) used by the maker (share.niveshsahayak.in, reads the shop's own data) and the viewer
   (view.niveshsahayak.in, reads only the link or file it is given and never touches any data home).

   THE FORMAT ("NS1 token"). One text token carries one snapshot:
       NS1<flag>.<body>.<crc>        e.g.  NS1z.eJyr...Q.1a2b3c4d
     flag  z = deflate-raw compressed JSON, e = compressed then encrypted with a passcode, u = plain JSON (old browsers)
     body  base64url of the bytes (for e: 16 byte salt + 12 byte IV + AES-GCM ciphertext; key = PBKDF2-SHA256, 150,000 rounds)
     crc   CRC-32 of the body text as 8 hex digits: catches a link cut short or mistyped by a chat app. It is NOT a signature:
           anyone can make a token, so the viewer always says "details from a link, confirm with the shop". Only a passcode (e)
           also stops a stranger who gets the link from reading it, and its wrong-passcode check is the AES-GCM tag.
   The token travels in one of two ways:
     link  https://view.niveshsahayak.in/#NS1z.....   (everything after # is never sent to any server, not even ours)
     file  a small text file "NS1 ..." named *.nsshare; the viewer opens it with "Open a file", or the whole link / message can be pasted
   The JSON inside ("envelope"):  { v:1, k:kind, t:made date, x:expiry date or '', b:{n name, p phone, u upi, g gstin, a address}, d:{...} }
     kinds  stmt (party statement)  cat (catalogue to order from)  rcpt (e-receipt + warranty card)  fb (feedback / review)
            loy (loyalty card)  staff (staff phone view)
   Expiry is checked by the phone's own clock against x inside the data: a courtesy so an old dues page is not paid by mistake,
   not security (the data is still in the link). Sizes: LIMIT.chat chars is safe in a chat message; up to LIMIT.cut some apps may
   shorten the link, so also send the file; above that, file only; a QR is only made up to LIMIT.qr chars. */
(function (G) {
  'use strict';
  var VERSION = 1, PREFIX = 'NS1';
  var LIMIT = { chat: 1800, cut: 6000, qr: 900 };
  var ITER = 150000;
  var KINDS = ['stmt', 'cat', 'rcpt', 'fb', 'loy', 'staff'];

  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
  function r2(n) { return Math.round((n + (n < 0 ? -1e-9 : 1e-9)) * 100) / 100; }
  function isoOk(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
  function addDays(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + (+n || 0)); return d.toISOString().slice(0, 10); }
  function addMonths(iso, n) {
    var y = +iso.slice(0, 4), m = +iso.slice(5, 7) - 1 + (+n || 0), d = +iso.slice(8, 10);
    y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(Math.min(d, last)).padStart(2, '0');
  }

  /* ---------- bytes, base64url, crc ---------- */
  var CRC = null;
  function crc32(str) {
    if (!CRC) { CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < str.length; i++) crc = CRC[(crc ^ str.charCodeAt(i)) & 0xFF] ^ (crc >>> 8);
    return ((crc ^ 0xFFFFFFFF) >>> 0).toString(16).padStart(8, '0');
  }
  function utf8(s) { return new TextEncoder().encode(s); }
  function unutf8(b) { return new TextDecoder().decode(b); }
  function b64u(bytes) { var s = ''; for (var i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), b = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return b; }
  function pipe(bytes, stream) {
    var cs = new G.Response(new G.Blob([bytes]).stream().pipeThrough(stream));
    return cs.arrayBuffer().then(function (ab) { return new Uint8Array(ab); });
  }
  function canZip() { return typeof G.CompressionStream === 'function' && typeof G.DecompressionStream === 'function' && typeof G.Response === 'function' && typeof G.Blob === 'function'; }
  function deflate(b) { return pipe(b, new G.CompressionStream('deflate-raw')); }
  function inflate(b) { return pipe(b, new G.DecompressionStream('deflate-raw')); }
  function canCrypt() { return !!(G.crypto && G.crypto.subtle && G.crypto.getRandomValues); }
  function key(pass, salt) {
    var s = G.crypto.subtle;
    return s.importKey('raw', utf8(String(pass)), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return s.deriveKey({ name: 'PBKDF2', salt: salt, iterations: ITER, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }

  /* ---------- pack / unpack ---------- */
  /* env -> token. opt.pass = passcode (needs crypto), opt.plain = skip compression */
  function pack(env, opt) {
    opt = opt || {};
    var json = JSON.stringify(env), raw = utf8(json), zip = !opt.plain && canZip();
    var step = zip ? deflate(raw) : Promise.resolve(raw);
    return step.then(function (bytes) {
      if (!opt.pass) return { flag: zip ? 'z' : 'u', bytes: bytes };
      if (!canCrypt()) throw new Error('nocrypto');
      var salt = G.crypto.getRandomValues(new Uint8Array(16)), iv = G.crypto.getRandomValues(new Uint8Array(12));
      return key(opt.pass, salt).then(function (k) { return G.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, bytes); }).then(function (ct) {
        var out = new Uint8Array(28 + ct.byteLength); out.set(salt, 0); out.set(iv, 16); out.set(new Uint8Array(ct), 28);
        return { flag: 'e', bytes: out };
      });
    }).then(function (r) { var body = b64u(r.bytes); return PREFIX + r.flag + '.' + body + '.' + crc32(body); });
  }
  var RE = /NS1([zeu])\.([A-Za-z0-9_-]+)\.([0-9a-f]{8})/;
  /* find a token inside any text: a link, a file, a pasted message */
  function find(text) { var m = RE.exec(String(text || '').replace(/\s+/g, '')); return m ? m[0] : ''; }
  function flagOf(token) { var m = RE.exec(token); return m ? (m[1] === 'e' ? 'e' : m[1]) : ''; }
  function needsPass(token) { return /NS1e\./.test(String(token || '')) ; }
  /* token -> { ok, env, expired, expiry } or { ok:false, err } with err one of format, crc, needpass, pass, version, kind, data */
  function unpack(token, opt) {
    opt = opt || {};
    var m = RE.exec(String(token || '').replace(/\s+/g, ''));
    if (!m) return Promise.resolve({ ok: false, err: 'format' });
    if (crc32(m[2]) !== m[3]) return Promise.resolve({ ok: false, err: 'crc' });
    var flag = m[1], bytes;
    try { bytes = unb64u(m[2]); } catch (e) { return Promise.resolve({ ok: false, err: 'format' }); }
    var step;
    if (flag === 'e') {
      if (!opt.pass) return Promise.resolve({ ok: false, err: 'needpass' });
      if (!canCrypt()) return Promise.resolve({ ok: false, err: 'nocrypto' });
      step = key(opt.pass, bytes.subarray(0, 16)).then(function (k) { return G.crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(16, 28) }, k, bytes.subarray(28)); })
        .then(function (ab) { return inflate(new Uint8Array(ab)); }, function () { throw new Error('pass'); });
    } else step = flag === 'z' ? inflate(bytes) : Promise.resolve(bytes);
    return step.then(function (raw) {
      var env;
      try { env = JSON.parse(unutf8(raw)); } catch (e) { return { ok: false, err: 'data' }; }
      if (!env || typeof env !== 'object' || !env.d) return { ok: false, err: 'data' };
      if (env.v !== VERSION) return { ok: false, err: 'version' };
      if (KINDS.indexOf(env.k) < 0) return { ok: false, err: 'kind' };
      var today = opt.today || new Date().toISOString().slice(0, 10);
      return { ok: true, env: env, expired: isoOk(env.x) && today > env.x, expiry: env.x || '' };
    }, function (e) { return { ok: false, err: e && e.message === 'pass' ? 'pass' : 'data' }; });
  }
  function make(kind, biz, data, opt) {
    opt = opt || {};
    var t = opt.today || new Date().toISOString().slice(0, 10), b = {};
    ['n', 'p', 'u', 'g', 'a'].forEach(function (k) { if (biz && biz[k]) b[k] = String(biz[k]); });
    return { v: VERSION, k: kind, t: t, x: opt.days ? addDays(t, +opt.days) : '', b: b, d: data };
  }
  /* sizes and what is safe: link length counts the viewer address */
  function sizes(token, base) {
    var link = (base || 'https://view.niveshsahayak.in/') + '#' + token, n = link.length;
    return { len: n, chat: n <= LIMIT.chat, cut: n > LIMIT.chat && n <= LIMIT.cut, fileOnly: n > LIMIT.cut, qr: n <= LIMIT.qr };
  }
  function linkOf(base, token) { return (base || 'https://view.niveshsahayak.in/') + '#' + token; }
  function fileText(token, title) { return 'NS1 snapshot' + (title ? ' - ' + title : '') + '\r\nOpen this file at https://view.niveshsahayak.in/ (Open a file), or paste the line below there.\r\n\r\n' + token + '\r\n'; }

  /* ---------- UPI ---------- */
  function upiOk(u) { return /^[a-z0-9._-]{2,64}@[a-z][a-z0-9.-]{1,32}$/i.test(String(u || '').trim()); }
  function upiLink(upi, name, amount, note) {
    var a = num(amount);
    return 'upi://pay?pa=' + encodeURIComponent(String(upi).trim()) + '&pn=' + encodeURIComponent(String(name || '').slice(0, 40)) + (a > 0 ? '&am=' + a.toFixed(2) : '') + '&cu=INR' + (note ? '&tn=' + encodeURIComponent(String(note).slice(0, 40)) : '');
  }

  /* ---------- party statement (kind stmt) ----------
     B = NSBooks, docs = the business's documents. opt: rows (how many latest lines, 0 = none), bills (open bills), upi (include pay data), phone, gstin */
  var LBL = { invoice: 'Invoice', cashmemo: 'Cash memo', credit: 'Credit note', debit: 'Debit note', receipt: 'Receipt', adv: 'Advance received', ref: 'Refund paid', pbill: 'Purchase bill', exp: 'Expense', voucher: 'Payment', ob: 'Opening balance', jv: 'Journal', note: 'Note' };
  function docLabel(d) { var t = d.type || 'invoice'; return LBL[t === 'note' ? d.kind : t === 'receipt' && d.kind !== 'pay' ? d.kind : t] || LBL[t] || t; }
  function statementData(B, docs, bizName, partyKey, opt) {
    opt = opt || {};
    var P = B.parties(docs, bizName)[partyKey]; if (!P) return null;
    var from = opt.from || '', to = opt.to || '', S = B.statement(docs, bizName, partyKey, from, to), nRows = opt.rows == null ? 12 : +opt.rows;
    var d = { pn: P.name, asof: opt.asof || to || new Date().toISOString().slice(0, 10), cb: r2(S.close), ob: r2(S.open) };
    if (nRows > 0) d.rows = S.rows.slice(-nRows).map(function (r) { return [r.date, docLabel(r.d), r.d.no || '', r2(r.dr), r2(r.cr), r2(r.bal)]; });
    if (nRows > 0 && S.rows.length > nRows) d.more = S.rows.length - nRows;
    if (opt.bills !== false) {
      var open = B.bills(docs, bizName, partyKey).bills.filter(function (b) { return b.side === 'recv' && b.left > 0.004; });
      d.bills = open.slice(0, 15).map(function (b) { return [b.no || docLabel(b), b.date, b.due || '', r2(b.left)]; });
      if (open.length > 15) d.moreBills = open.length - 15;
    }
    return d;
  }

  /* ---------- catalogue and orders (kind cat) ---------- */
  /* items = the shop's item records; opt.skip = {id:1}; prices come from retail rate; mrp shown only when set and different */
  function catalogueData(items, opt) {
    opt = opt || {}; var skip = opt.skip || {};
    var list = items.filter(function (it) { return it.desc && !skip[it.id] && num(it.rate) > 0; }).sort(function (a, b) { return String(a.desc).localeCompare(String(b.desc)); });
    return { note: String(opt.note || '').slice(0, 300), min: num(opt.min) || 0, gm: opt.gm === 'plus' || opt.gm === 'incl' ? opt.gm : 'none', items: list.slice(0, opt.max || 200).map(function (it) {
      var row = [String(it.desc).slice(0, 60), String(it.unit || '').slice(0, 10), r2(num(it.rate))];
      if (opt.mrp && num(it.mrp) > num(it.rate)) row.push(r2(num(it.mrp)));
      return row;
    }) };
  }
  function orderTotal(cat, qty) { var t = 0; (cat.items || []).forEach(function (r, i) { t += r2(num(qty[i]) * num(r[2])); }); return r2(t); }
  /* the clean WhatsApp text an order arrives as. Keep this layout: parseOrder reads it back. */
  function orderText(env, qty, who) {
    var cat = env.d, lines = [], n = 0, total = 0;
    (cat.items || []).forEach(function (r, i) { var q = num(qty[i]); if (q <= 0) return; var amt = r2(q * num(r[2])); total += amt; lines.push((++n) + '. ' + r[0] + ' x ' + q + (r[1] ? ' ' + r[1] : '') + ' @ ' + r[2].toFixed(2) + ' = ' + amt.toFixed(2)); });
    return 'ORDER for ' + ((env.b && env.b.n) || 'shop') + (who && who.name ? '\nName: ' + who.name : '') + (who && who.note ? '\nNote: ' + who.note : '') + (cat.gm === 'incl' ? '\nPrices: incl. GST' : cat.gm === 'plus' ? '\nPrices: plus GST' : '') + '\n' + lines.join('\n') + '\nTotal: ' + r2(total).toFixed(2) + '\n(NS order, ' + (env.t || '') + ')';
  }
  function parseOrder(text) {
    var out = { name: '', note: '', items: [], total: 0, gm: '' };
    String(text || '').split(/\r?\n/).forEach(function (ln) {
      var m;
      if ((m = /^\s*Name\s*:\s*(.+)$/i.exec(ln))) out.name = m[1].trim();
      else if ((m = /^\s*Note\s*:\s*(.+)$/i.exec(ln))) out.note = m[1].trim();
      else if ((m = /^\s*Prices\s*:\s*(incl|plus)/i.exec(ln))) out.gm = m[1].toLowerCase();
      else if ((m = /^\s*\d+[.)]\s*(.+?)\s+x\s*([\d.,]+)\s*([^\d@=\s][^@=]*?)?\s*(?:@\s*[₹]?\s*([\d.,]+))?\s*(?:=\s*[₹]?\s*([\d.,]+))?\s*$/.exec(ln))) {
        var q = num(m[2]), rate = m[4] != null ? num(m[4]) : 0, amt = m[5] != null ? num(m[5]) : r2(q * rate);
        if (!rate && q) rate = r2(amt / q);
        out.items.push({ desc: m[1].trim(), qty: q, unit: (m[3] || '').trim(), rate: rate, amount: amt });
      } else if ((m = /^\s*Total\s*:\s*[₹]?\s*([\d.,]+)/i.exec(ln))) out.total = num(m[1]);
    });
    return out;
  }
  /* a draft Sales Order record from a parsed order (seller = the business record); the owner finishes it in the Sales order maker */
  function draftOrder(po, seller, no, today, gst) {
    return {
      type: 'so', kind: 'so', no: no, date: today, status: 'sopen', copies: 1, paper: 'a4', design: 'classic', round: true, notes: po.note || '', terms: '', accent: '#0B3B5B',
      seller: Object.assign({}, seller), buyer: { name: po.name || '', addr: '', city: '', pin: '', state: '', gstin: '', phone: '' }, ship: null, withGst: gst !== false,
      items: po.items.map(function (it) { var g = gst == null ? 18 : +gst, rate = po.gm === 'incl' && g > 0 ? Math.round(it.rate / (1 + g / 100) * 10000) / 10000 : it.rate; return { desc: it.desc, hsn: '', qty: it.qty, unit: it.unit || 'Nos', rate: String(rate), disc: '', gst: g }; }), fromWhatsapp: true
    };
  }

  /* ---------- e-receipt and warranty (kind rcpt) ---------- */
  /* doc = a saved bill; war = { months: [months per line], terms, claim } */
  function receiptData(doc, totals, war) {
    war = war || {};
    var rows = (doc.items || []).map(function (it, i) {
      var m = Math.max(0, Math.min(120, Math.round(num((war.months || [])[i]))));
      return [String(it.desc || '').slice(0, 70), num(it.qty), r2(num(it.rate)), m, String(war.serial && war.serial[i] || '').slice(0, 30)];
    }).filter(function (r) { return r[0]; });
    return { no: doc.no || '', date: doc.date, buyer: (doc.buyer && doc.buyer.name) || '', total: r2(totals), paid: doc.status === 'paid', rows: rows, terms: String(war.terms || '').slice(0, 600), claim: String(war.claim || '').slice(0, 120) };
  }
  function warrantyEnd(date, months) { return isoOk(date) && months > 0 ? addMonths(date, months) : ''; }
  /* a calendar file so the phone reminds the buyer a week before warranty ends */
  function ics(title, iso, days) {
    var d = addDays(iso, -(days || 7)), ymd = function (s) { return s.replace(/-/g, ''); };
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nivesh Sahayak//Share//EN', 'BEGIN:VEVENT', 'UID:ns-' + crc32(title + iso) + '@niveshsahayak.in', 'DTSTAMP:' + ymd(d) + 'T000000Z',
      'DTSTART;VALUE=DATE:' + ymd(d), 'DTEND;VALUE=DATE:' + ymd(addDays(d, 1)), 'SUMMARY:' + String(title).replace(/[\r\n,;]/g, ' '), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }

  /* ---------- loyalty stamps (kind loy) ---------- */
  /* card = { name, phone, stamps: ['YYYY-MM-DD', ...], used: n (rewards already given) }; goal = stamps per reward */
  function loyaltyAdd(card, date, n) { card.stamps = card.stamps || []; for (var i = 0; i < (n || 1); i++) card.stamps.push(date); return card; }
  function loyaltyGive(card, goal) { if (loyaltyView(card, goal).rewards < 1) return false; card.used = (+card.used || 0) + 1; return true; }
  /* what the card shows: stamps filled on the current card of `goal` boxes, and how many rewards wait */
  function loyaltyView(card, goal) {
    var n = (card.stamps || []).length, used = +card.used || 0, done = Math.floor(n / goal), wait = Math.max(0, done - used);
    var onCard = wait > 0 ? goal : n - done * goal;
    return { total: n, goal: goal, filled: onCard, rewards: wait, toGo: wait > 0 ? 0 : goal - onCard, given: used };
  }
  function loyaltyData(card, prog) {
    return { who: String(card.name || '').slice(0, 40), prog: String(prog.title || '').slice(0, 60), goal: prog.goal, reward: String(prog.reward || '').slice(0, 60), stamps: (card.stamps || []).slice(-60), used: +card.used || 0, terms: String(prog.terms || '').slice(0, 200) };
  }

  /* ---------- feedback and review (kind fb) ---------- */
  function reviewUrlOk(u) { return /^https:\/\/(g\.page\/|g\.co\/|maps\.app\.goo\.gl\/|search\.google\.com\/local\/writereview|www\.google\.com\/maps\/|goo\.gl\/maps\/|www\.justdial\.com\/|www\.facebook\.com\/)/i.test(String(u || '').trim()); }
  function feedbackData(opt) { return { ask: String(opt.ask || '').slice(0, 120), review: reviewUrlOk(opt.review) ? String(opt.review).trim() : '', wa: String(opt.wa || '').replace(/\D/g, '').slice(-12), good: opt.good == null ? 4 : +opt.good }; }
  function feedbackText(env, stars, comment, name) { return 'Feedback for ' + ((env.b && env.b.n) || 'shop') + '\nRating: ' + stars + ' / 5' + (comment ? '\n' + comment : '') + (name ? '\n- ' + name : ''); }

  /* ---------- staff phone view (kind staff) ----------
     slip = a saved salary slip, advances = sadv records of this employee, att = { '1': 'P', ... } or null (hook for the payroll attendance) */
  function staffData(slip, B, advances, att, opt) {
    opt = opt || {};
    var s = B.salSplit(slip), out = { who: (slip.buyer && slip.buyer.name) || '', month: slip.month || '', days: String(slip.days || ''), paid: String(slip.paid || '') };
    if (opt.slip !== false) { out.earn = (slip.earn || []).filter(function (l) { return num(l.amt); }).map(function (l) { return [String(l.desc || '').slice(0, 40), r2(num(l.amt))]; });
      out.ded = (slip.ded || []).filter(function (l) { return num(l.amt); }).map(function (l) { return [String(l.desc || '').slice(0, 40), r2(num(l.amt))]; }); out.gross = s.gross; out.tded = s.ded; out.net = s.net; }
    if (opt.att !== false && att) { out.att = {}; Object.keys(att).forEach(function (k) { if (/^\d{1,2}$/.test(k)) out.att[k] = String(att[k]).slice(0, 2); }); }
    if (opt.adv !== false) {
      var bal = 0, rows = [];
      advances.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).forEach(function (a) { var v = r2(num(a.amount)) * (a.kind === 'back' ? -1 : 1); bal = r2(bal + v); rows.push([a.date, a.kind === 'back' ? 'Returned' : 'Given', r2(num(a.amount)), bal]); });
      out.advBal = bal; out.adv = rows.slice(-10);
    }
    return out;
  }

  var API = { VERSION: VERSION, LIMIT: LIMIT, KINDS: KINDS, crc32: crc32, pack: pack, unpack: unpack, find: find, make: make, sizes: sizes, linkOf: linkOf, fileText: fileText, needsPass: needsPass,
    canZip: canZip, canCrypt: canCrypt, upiOk: upiOk, upiLink: upiLink, docLabel: docLabel, statementData: statementData, catalogueData: catalogueData, orderTotal: orderTotal, orderText: orderText,
    parseOrder: parseOrder, draftOrder: draftOrder, receiptData: receiptData, warrantyEnd: warrantyEnd, ics: ics, loyaltyView: loyaltyView, loyaltyAdd: loyaltyAdd, loyaltyGive: loyaltyGive,
    loyaltyData: loyaltyData, reviewUrlOk: reviewUrlOk, feedbackData: feedbackData, feedbackText: feedbackText, staffData: staffData, addDays: addDays, addMonths: addMonths, flagOf: flagOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.NSShareCore = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* shareview.js */
try{/* NSShareView: opens an NS1 snapshot (see sharecore.js) on the other person's phone. It reads ONLY the link / file / pasted text it is
   given: no data home, no store, nothing is sent anywhere. Used by view.niveshsahayak.in (page with #share-view) and, as a preview, by the
   maker (NSShareView.render(env, element, { preview: true })). Screen words: NS.t('sv.*'); names, items and notes are the shop's own text. */
(function () {
  'use strict';
  var NS = window.NS, $ = NS.$, $$ = NS.$$, esc = NS.esc, t = function (k, v) { return NS.t(k, v); }, C = window.NSShareCore;
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
  function m(v) { return NS.money(v); }
  function d(iso) { return iso ? NS.fmtDate(iso) : ''; }
  function ltr(s) { return '<bdi dir="ltr">' + esc(s) + '</bdi>'; }
  var KEEP = null, PASS = null, last = null;   /* the token being shown and its envelope */

  function head(env) {
    var b = env.b || {};
    return '<div class="sv-head"><b class="sv-shop">' + esc(b.n || t('sv.shop')) + '</b>' + (b.a ? '<span>' + esc(b.a) + '</span>' : '') +
      (b.p ? '<span>' + ltr(b.p) + '</span>' : '') + (b.g ? '<span>GSTIN ' + ltr(b.g) + '</span>' : '') + '</div>' +
      '<p class="note sv-snap">' + esc(t('sv.snap', { d: d(env.t), x: env.x ? t('sv.until', { d: d(env.x) }) : '' })) + ' ' + esc(t('sv.confirm')) + '</p>';
  }
  function table(cols, rows, nums) {
    return '<div class="gt-scroll"><table class="gt-tbl gt-list"><thead><tr>' + cols.map(function (c, i) { return '<th' + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function waLink(phone, text) { var p = String(phone || '').replace(/\D/g, ''); if (p.length === 10) p = '91' + p; return 'https://wa.me/' + (p.length >= 11 ? p : '') + '?text=' + encodeURIComponent(text); }
  function download(name, text, type) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  /* the QR library (cdnjs, pinned version + hash) loads only when a QR is needed */
  var QRJ = null;
  function qrLib() {
    if (window.qrcode) return Promise.resolve(true);
    return QRJ || (QRJ = new Promise(function (ok) {
      var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'; s.integrity = 'sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1';
      s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer'; s.onload = function () { ok(true); }; s.onerror = function () { ok(false); }; document.head.appendChild(s);
    }));
  }
  function qr(box, text) {
    return qrLib().then(function (okk) {
      if (!okk || !window.qrcode) { box.hidden = true; return; }
      try { var q = window.qrcode(0, 'M'); q.addData(text); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { box.hidden = true; }
    });
  }

  /* ---------- the six kinds ---------- */
  function stmt(env, el, o) {
    var x = env.d, b = env.b || {}, due = x.cb > 0.004, h = head(env);
    h += '<div class="gt-card"><h2>' + esc(t('sv.st.for', { p: x.pn })) + '</h2><p class="sv-big ' + (due ? 'due' : 'clear') + '">' +
      esc(due ? t('sv.st.due', { a: m(x.cb) }) : x.cb < -0.004 ? t('sv.st.adv', { a: m(-x.cb) }) : t('sv.st.nil')) + '</p><p class="soft">' + esc(t('sv.st.asof', { d: d(x.asof) })) + '</p>';
    if (due && b.u && C.upiOk(b.u)) {
      h += '<div class="sv-pay"><a class="btn primary" data-upi href="' + esc(C.upiLink(b.u, b.n, x.cb, 'Dues')) + '">' + esc(t('sv.st.pay', { a: m(x.cb) })) + '</a>' +
        '<div class="sv-qr" data-qr aria-label="UPI QR"></div><p class="note"><b>' + esc(t('sv.st.check')) + '</b> ' + esc(t('sv.st.payee', { n: b.n || '', u: b.u })) + '</p></div>';
    }
    h += '</div>';
    if (x.bills && x.bills.length) h += '<div class="gt-card"><h3>' + esc(t('sv.st.open')) + '</h3>' + table([t('sv.bill'), t('sv.date'), t('sv.duedate'), t('sv.left')],
      x.bills.map(function (r) { return [esc(r[0]), esc(d(r[1])), esc(d(r[2])), '<b>' + m(r[3]) + '</b>']; }), [3]) + (x.moreBills ? '<p class="soft">' + esc(t('sv.more', { n: x.moreBills })) + '</p>' : '') + '</div>';
    if (x.rows && x.rows.length) h += '<div class="gt-card"><h3>' + esc(t('sv.st.lines')) + '</h3>' + table([t('sv.date'), t('sv.what'), t('sv.dr'), t('sv.cr'), t('sv.bal')],
      x.rows.map(function (r) { return [esc(d(r[0])), esc(r[1] + (r[2] ? ' ' + r[2] : '')), r[3] ? m(r[3]) : '', r[4] ? m(r[4]) : '', m(r[5])]; }), [2, 3, 4]) + (x.more ? '<p class="soft">' + esc(t('sv.more', { n: x.more })) + '</p>' : '') + '</div>';
    el.innerHTML = h;
    var q = $('[data-qr]', el); if (q) qr(q, C.upiLink(b.u, b.n, x.cb, 'Dues'));
    if (!o.preview) el.insertAdjacentHTML('beforeend', '<p class="row gt-acts"><button type="button" class="btn" data-print>' + esc(t('sv.print')) + '</button></p>');
  }

  function cat(env, el, o) {
    var x = env.d, b = env.b || {}, h = head(env), qty = [];
    h += '<div class="gt-card"><h2>' + esc(t('sv.ct.title')) + '</h2>' + (x.note ? '<p>' + esc(x.note) + '</p>' : '') + (x.gm === 'incl' || x.gm === 'plus' ? '<p class="soft">' + esc(t(x.gm === 'incl' ? 'sv.ct.incl' : 'sv.ct.plus')) + '</p>' : '') +
      '<div class="sv-items">' + (x.items || []).map(function (r, i) {
        return '<div class="sv-item"><div><b>' + esc(r[0]) + '</b><small>' + m(r[2]) + (r[1] ? ' / ' + esc(r[1]) : '') + (r[3] ? ' <s>' + m(r[3]) + '</s>' : '') + '</small></div>' +
          '<div class="sv-step"><button type="button" class="btn sm" data-q="' + i + '" data-d="-1" aria-label="' + esc(t('sv.ct.less', { n: r[0] })) + '">−</button><input type="number" inputmode="decimal" min="0" step="any" value="0" data-qi="' + i + '" aria-label="' + esc(r[0]) + '">' +
          '<button type="button" class="btn sm" data-q="' + i + '" data-d="1" aria-label="' + esc(t('sv.ct.more', { n: r[0] })) + '">+</button></div></div>';
      }).join('') + '</div>' +
      '<div class="gt-card sv-tot"><div class="row"><b>' + esc(t('sv.ct.total')) + '</b><b data-tot>' + m(0) + '</b></div>' + (x.min ? '<p class="soft" data-min>' + esc(t('sv.ct.min', { a: m(x.min) })) + '</p>' : '') +
      '<label class="gt-lbl" for="sv-nm">' + esc(t('sv.ct.name')) + '</label><input id="sv-nm" class="gt-in" autocomplete="name">' +
      '<label class="gt-lbl" for="sv-nt">' + esc(t('sv.ct.note')) + '</label><input id="sv-nt" class="gt-in" placeholder="' + esc(t('sv.ct.noteph')) + '">' +
      '<div class="row"><button type="button" class="btn primary" data-order disabled>' + esc(b.p ? t('sv.ct.send') : t('sv.ct.copy')) + '</button></div><p class="soft">' + esc(t('sv.ct.how')) + '</p></div></div>';
    el.innerHTML = h;
    function upd() {
      qty = $$('[data-qi]', el).map(function (i) { return Math.max(0, num(i.value)); });
      var tot = C.orderTotal(x, qty), any = qty.some(function (q) { return q > 0; });
      $('[data-tot]', el).textContent = m(tot);
      var mn = $('[data-min]', el); if (mn) mn.classList.toggle('bad', any && tot < x.min);
      $('[data-order]', el).disabled = !any || (x.min && tot < x.min) || !!o.preview;
    }
    el.addEventListener('click', function (e) {
      var s = e.target.closest('[data-q]');
      if (s) { var i = $('[data-qi="' + s.getAttribute('data-q') + '"]', el), v = Math.max(0, num(i.value) + +s.getAttribute('data-d')); i.value = String(Math.round(v * 1000) / 1000); upd(); return; }
      if (e.target.closest('[data-order]')) {
        var text = C.orderText(env, qty, { name: $('#sv-nm', el).value.trim(), note: $('#sv-nt', el).value.trim() });
        if (b.p) window.open(waLink(b.p, text), '_blank', 'noopener'); else copy(text);
      }
    });
    el.addEventListener('input', function (e) { if (e.target.hasAttribute('data-qi')) upd(); });
    upd();
  }
  function copy(text) { if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { NS.toast(t('sv.copied')); }, function () { NS.toast(text); }); else NS.toast(text); }

  function rcpt(env, el, o) {
    var x = env.d, h = head(env), today = new Date().toISOString().slice(0, 10), soonest = '', title = '';
    h += '<div class="gt-card"><h2>' + esc(t('sv.rc.title', { n: x.no })) + '</h2><p class="soft">' + esc(d(x.date)) + (x.buyer ? ' · ' + esc(x.buyer) : '') + '</p>' +
      table([t('sv.item'), t('sv.qty'), t('sv.rate'), t('sv.rc.war')], (x.rows || []).map(function (r) {
        var end = C.warrantyEnd(x.date, r[3]), st = '';
        if (end) { var left = Math.round((new Date(end) - new Date(today)) / 864e5); st = '<b>' + esc(d(end)) + '</b><br><small class="' + (left < 0 ? 'bad' : '') + '">' + esc(left < 0 ? t('sv.rc.over') : t('sv.rc.left', { n: left })) + '</small>';
          if (left >= 0 && (!soonest || end < soonest)) { soonest = end; title = r[0]; } }
        else st = '<small>' + esc(t('sv.rc.none')) + '</small>';
        return [esc(r[0]) + (r[4] ? '<br><small>' + esc(t('sv.rc.serial')) + ' ' + ltr(r[4]) + '</small>' : ''), esc(r[1]), m(r[2]), st];
      }), [1, 2]) + '<p class="sv-big">' + esc(t('sv.rc.total', { a: m(x.total) })) + ' <small>' + esc(x.paid ? t('sv.rc.paid') : t('sv.rc.unpaid')) + '</small></p>' +
      (x.terms ? '<h3>' + esc(t('sv.rc.terms')) + '</h3><p class="sv-terms">' + esc(x.terms) + '</p>' : '') + (x.claim ? '<p><b>' + esc(t('sv.rc.claim')) + '</b> ' + esc(x.claim) + '</p>' : '') + '</div>';
    el.innerHTML = h;
    if (o.preview) return;
    var row = '<p class="row gt-acts"><button type="button" class="btn primary" data-keep>' + esc(t('sv.rc.keep')) + '</button><button type="button" class="btn" data-print>' + esc(t('sv.print')) + '</button>' +
      (soonest ? '<button type="button" class="btn" data-ics>' + esc(t('sv.rc.ics', { d: d(soonest) })) + '</button>' : '') + '</p><p class="soft">' + esc(t('sv.rc.keepnote')) + '</p>';
    el.insertAdjacentHTML('beforeend', row);
    el.addEventListener('click', function (e) { if (e.target.closest('[data-ics]')) download('warranty-' + soonest + '.ics', C.ics(t('sv.rc.icst', { i: title }), soonest, 7), 'text/calendar'); });
  }

  function fb(env, el, o) {
    var x = env.d, b = env.b || {}, stars = 0, h = head(env);
    h += '<div class="gt-card"><h2>' + esc(x.ask || t('sv.fb.ask', { n: b.n || '' })) + '</h2><div class="sv-stars" role="radiogroup" aria-label="' + esc(t('sv.fb.rate')) + '">' +
      [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" class="sv-star" role="radio" aria-checked="false" data-s="' + i + '" aria-label="' + esc(t('sv.fb.n', { n: i })) + '">★</button>'; }).join('') + '</div>' +
      '<label class="gt-lbl" for="sv-fc">' + esc(t('sv.fb.say')) + '</label><textarea id="sv-fc" class="gt-in" rows="3"></textarea>' +
      '<label class="gt-lbl" for="sv-fn">' + esc(t('sv.ct.name')) + '</label><input id="sv-fn" class="gt-in" autocomplete="name">' +
      '<div class="row">' + (x.wa || b.p ? '<button type="button" class="btn primary" data-fbsend disabled>' + esc(t('sv.fb.send')) + '</button>' : '') +
      (x.review ? '<a class="btn" href="' + esc(x.review) + '" target="_blank" rel="noopener">' + esc(t('sv.fb.google')) + '</a>' : '') + '</div>' +
      '<p class="soft">' + esc(t('sv.fb.how')) + '</p></div>';
    el.innerHTML = h;
    el.addEventListener('click', function (e) {
      var s = e.target.closest('[data-s]');
      if (s) { stars = +s.getAttribute('data-s'); $$('[data-s]', el).forEach(function (n) { var on = +n.getAttribute('data-s') <= stars; n.classList.toggle('on', on); n.setAttribute('aria-checked', String(+n.getAttribute('data-s') === stars)); }); var sb = $('[data-fbsend]', el); if (sb && !o.preview) sb.disabled = false; return; }
      if (e.target.closest('[data-fbsend]')) window.open(waLink(x.wa || b.p, C.feedbackText(env, stars, $('#sv-fc', el).value.trim(), $('#sv-fn', el).value.trim())), '_blank', 'noopener');
    });
  }

  function loy(env, el, o) {
    var x = env.d, v = C.loyaltyView({ stamps: x.stamps || [], used: x.used }, x.goal || 10), h = head(env), box = '';
    for (var i = 0; i < v.goal; i++) box += '<span class="sv-box' + (i < v.filled ? ' on' : '') + '" aria-hidden="true">' + (i < v.filled ? '★' : i + 1) + '</span>';
    h += '<div class="gt-card"><h2>' + esc(x.prog || t('sv.ly.title')) + '</h2><p class="soft">' + esc(x.who ? t('sv.ly.for', { p: x.who }) : '') + '</p><div class="sv-card" data-card>' + box + '</div>' +
      '<p class="sv-big ' + (v.rewards ? 'clear' : '') + '" role="status">' + esc(v.rewards ? t('sv.ly.reward', { r: x.reward || t('sv.ly.gift'), n: v.rewards }) : t('sv.ly.togo', { n: v.toGo, r: x.reward || t('sv.ly.gift') })) + '</p>' +
      '<p class="soft">' + esc(t('sv.ly.count', { f: v.filled, g: v.goal, a: v.total, u: v.given })) + '</p>' + (x.terms ? '<p class="soft">' + esc(x.terms) + '</p>' : '') + '<p class="note">' + esc(t('sv.ly.note')) + '</p>' +
      (o.preview ? '' : '<p class="row gt-acts"><button type="button" class="btn primary" data-keep>' + esc(t('sv.ly.keep')) + '</button><button type="button" class="btn" data-png>' + esc(t('sv.ly.png')) + '</button></p>') + '</div>';
    el.innerHTML = h;
    var png = $('[data-png]', el); if (png) png.addEventListener('click', function () { cardPng(env, v); });
  }
  /* the card as a picture to keep or send: drawn on a canvas, nothing leaves the phone */
  function cardPng(env, v) {
    var x = env.d, c = document.createElement('canvas'), W = 900, cols = Math.min(5, v.goal), rows = Math.ceil(v.goal / cols), H = 300 + rows * 130, g;
    c.width = W; c.height = H; g = c.getContext('2d');
    g.fillStyle = '#FFF8EC'; g.fillRect(0, 0, W, H); g.fillStyle = '#0B3B5B'; g.fillRect(0, 0, W, 120);
    g.fillStyle = '#fff'; g.font = 'bold 44px sans-serif'; g.textBaseline = 'middle'; g.fillText((env.b && env.b.n || '').slice(0, 28), 40, 45); g.font = '30px sans-serif'; g.fillText((x.prog || '').slice(0, 40), 40, 90);
    g.fillStyle = '#222'; g.font = '34px sans-serif'; g.fillText((x.who || '').slice(0, 30), 40, 170);
    for (var i = 0; i < v.goal; i++) {
      var cx = 90 + (i % cols) * ((W - 140) / cols) + 40, cy = 260 + Math.floor(i / cols) * 130;
      g.beginPath(); g.arc(cx, cy, 48, 0, 7); g.fillStyle = i < v.filled ? '#E8A317' : '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#0B3B5B'; g.stroke();
      g.fillStyle = i < v.filled ? '#fff' : '#0B3B5B'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(i < v.filled ? '★' : String(i + 1), cx, cy + 2); g.textAlign = 'start';
    }
    g.fillStyle = '#555'; g.font = '26px sans-serif'; g.fillText((v.rewards ? 'Reward waiting: ' : 'Reward after ' + v.goal + ' stamps: ') + (x.reward || '').slice(0, 30), 40, H - 40);
    c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'loyalty-card.png'; document.body.appendChild(a); a.click(); a.remove(); }, 'image/png');
  }

  function staff(env, el, o) {
    var x = env.d, h = head(env), mo = x.month ? new Date(x.month + '-01T00:00:00').toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : '';
    h += '<div class="gt-card"><h2>' + esc(t('sv.sf.title', { p: x.who, m: mo })) + '</h2>';
    if (x.earn) h += '<p class="sv-big">' + esc(t('sv.sf.net', { a: m(x.net) })) + '</p><p class="soft">' + esc(t('sv.sf.days', { d: x.days || '-', p: x.paid || '-' })) + '</p>' +
      table([t('sv.sf.earn'), ''], x.earn.map(function (r) { return [esc(r[0]), m(r[1])]; }).concat([['<b>' + esc(t('sv.sf.gross')) + '</b>', '<b>' + m(x.gross) + '</b>']]), [1]) +
      (x.ded && x.ded.length ? table([t('sv.sf.ded'), ''], x.ded.map(function (r) { return [esc(r[0]), m(r[1])]; }).concat([['<b>' + esc(t('sv.sf.tded')) + '</b>', '<b>' + m(x.tded) + '</b>']]), [1]) : '');
    if (x.att) {
      var days = Object.keys(x.att).map(Number).sort(function (a, b) { return a - b; });
      h += '<h3>' + esc(t('sv.sf.att')) + '</h3><div class="sv-att">' + days.map(function (n) { var c = x.att[n]; return '<span class="a-' + esc(c.charAt(0).toLowerCase()) + '"><i>' + n + '</i>' + esc(c) + '</span>'; }).join('') + '</div>';
    }
    if (x.adv) h += '<h3>' + esc(t('sv.sf.adv')) + '</h3><p class="sv-big">' + esc(t('sv.sf.advbal', { a: m(x.advBal) })) + '</p>' +
      (x.adv.length ? table([t('sv.date'), t('sv.what'), t('sv.amt'), t('sv.bal')], x.adv.map(function (r) { return [esc(d(r[0])), esc(r[1] === 'Given' ? t('sv.sf.given') : t('sv.sf.back')), m(r[2]), m(r[3])]; }), [2, 3]) : '');
    h += '<p class="note">' + esc(t('sv.sf.private')) + '</p></div>';
    el.innerHTML = h;
    if (!o.preview) el.insertAdjacentHTML('beforeend', '<p class="row gt-acts"><button type="button" class="btn" data-print>' + esc(t('sv.print')) + '</button></p>');
  }

  var KIND = { stmt: stmt, cat: cat, rcpt: rcpt, fb: fb, loy: loy, staff: staff };
  function render(env, el, opt) {
    opt = opt || {};
    var fn = KIND[env.k]; if (!fn) return false;
    el.className = (el.className.replace(/\bsv-k-\w+/g, '') + ' sv-k-' + env.k).trim();
    fn(env, el, opt);
    if (!opt.preview) {
      var keep = $('[data-keep]', el);
      if (keep) keep.addEventListener('click', function () { if (KEEP) download('snapshot-' + env.k + '-' + (env.t || '') + '.nsshare', C.fileText(KEEP, (env.b && env.b.n) || ''), 'text/plain'); });
      var pr = $('[data-print]', el); if (pr) pr.addEventListener('click', function () { window.print(); });
      if (el.getAttribute('data-kept') !== '1') { el.setAttribute('data-kept', '1'); }
    }
    return true;
  }

  /* ---------- the viewer page ---------- */
  var root;
  function msg(kind, text, extra) { return '<div class="gt-card sv-msg ' + kind + '" role="alert"><h2>' + esc(text) + '</h2>' + (extra || '') + '</div>'; }
  function openToken(raw, pass) {
    var tok = C.find(raw);
    if (!tok) { root.querySelector('[data-out]').innerHTML = msg('bad', t('sv.e.format'), '<p>' + esc(t('sv.e.formath')) + '</p>'); return; }
    KEEP = tok; PASS = pass || null;
    C.unpack(tok, { pass: pass }).then(function (r) {
      var out = root.querySelector('[data-out]');
      if (!r.ok) {
        if (r.err === 'needpass' || r.err === 'pass') {
          out.innerHTML = msg(r.err === 'pass' ? 'bad' : '', r.err === 'pass' ? t('sv.e.pass') : t('sv.e.needpass'), '<form data-pass><label class="gt-lbl" for="sv-pw">' + esc(t('sv.passcode')) + '</label><input id="sv-pw" class="gt-in" type="password" autocomplete="off" required> <button class="btn primary">' + esc(t('sv.open')) + '</button></form><p class="soft">' + esc(t('sv.e.passh')) + '</p>');
          $('#sv-pw', out).focus();
        } else out.innerHTML = msg('bad', t('sv.e.' + (r.err === 'crc' ? 'crc' : r.err === 'version' ? 'version' : r.err === 'nocrypto' ? 'nocrypto' : 'data')), '<p>' + esc(t('sv.e.' + (r.err === 'crc' ? 'crch' : 'datah'))) + '</p>');
        return;
      }
      last = r.env;
      if (r.expired) { out.innerHTML = msg('bad', t('sv.e.expired', { d: d(r.expiry), s: (r.env.b && r.env.b.n) || t('sv.shop') }), '<p>' + esc(t('sv.e.expiredh')) + '</p>'); return; }
      out.innerHTML = ''; var box = document.createElement('div'); out.appendChild(box);
      if (!render(r.env, box)) out.innerHTML = msg('bad', t('sv.e.kind'));
      document.title = ((r.env.b && r.env.b.n) || 'Nivesh Sahayak') + ' - ' + t('sv.k.' + r.env.k);
    });
  }
  function start() {
    root = $('#share-view'); if (!root) return;
    root.innerHTML = '<div data-out></div><div class="gt-card sv-open gt-noprint"><h3>' + esc(t('sv.have')) + '</h3><label class="gt-lbl" for="sv-file">' + esc(t('sv.file')) + '</label><input id="sv-file" type="file" accept=".nsshare,.txt,text/plain">' +
      '<label class="gt-lbl" for="sv-paste">' + esc(t('sv.paste')) + '</label><textarea id="sv-paste" class="gt-in" rows="2" spellcheck="false" placeholder="https://view.niveshsahayak.in/#NS1z..."></textarea><div class="row"><button type="button" class="btn" data-go>' + esc(t('sv.open')) + '</button></div>' +
      '<p class="soft">' + esc(t('sv.privacy')) + '</p></div>';
    root.addEventListener('submit', function (e) { if (e.target.hasAttribute('data-pass')) { e.preventDefault(); openToken(KEEP, $('#sv-pw', root).value); } });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-go]')) { var v = $('#sv-paste', root).value; if (v.trim()) openToken(v); } });
    $('#sv-file', root).addEventListener('change', function (e) { var f = e.target.files[0]; if (!f || f.size > 2e6) return; var r = new FileReader(); r.onload = function () { openToken(String(r.result)); }; r.readAsText(f); });
    function fromHash() { var h = decodeURIComponent((location.hash || '').slice(1)); if (h) openToken(h); }
    window.addEventListener('hashchange', fromHash); fromHash();
    document.addEventListener('ns-lang', function () { if (last && KEEP) openToken(KEEP, PASS); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.NSShareView = { render: render, qr: qr };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* slipportalcore.js */
try{/* NSSlipPortal: the maths of the payslip portal (employees open their payslips on their phones). Pure functions, no screen, no network
   (node scripts/test_slipportal.js). Used by the App (engine/slipportal.js: HR makes the encrypted copies) and by view.niveshsahayak.in/pay/
   (engine/slipview.js: the employee's phone opens one). The Worker (workers/payslips) only ever holds the output of seal().

   WHAT IS KEPT WHERE
     company code   8 characters (no 0/O/1/I/L), names the company on the Worker.
     access key K   22 characters (128 random bits). Lives only in the link HR gives out (after the #, which browsers never send to
                    any server) and in the owner's data home. It is mixed into every key below, so the Worker, or anyone who copies
                    its database, cannot even try the 10^6 possible PINs: they would have to guess a 128-bit key as well.
     PIN            6 digits per employee. Made at random, kept in the owner's data home, printed for HR to hand out.
     per employee   lk = a lookup name (SHA-256 of K + employee ID, so the Worker never sees the employee ID),
                    salt (16 random bytes, kept on the Worker and sent to the phone before it asks for anything),
                    PBKDF2-SHA256 over (PIN + 0x00 + K, salt, ITER rounds) gives 64 bytes:
                      first 32 = the AES-256-GCM key that locks the payslips (never leaves the device),
                      last 32  = the verifier vf. The Worker keeps SHA-256(vf) only and gives the ciphertext out only to a phone that
                                 sends the right vf, and only a few wrong tries are allowed (see the Worker).
     ciphertext     iv(12) + AES-GCM(flag + data) as base64url (flag 0 = JSON, 1 = deflated JSON), with  code|lk  as the associated
                    data, so one employee's file cannot be passed off as another's.
   Plain content (what an employee sees):  { v:1, co:'company name', months:{ 'YYYY-MM': slip } },  slip = see slipOf(). */
(function (G) {
  'use strict';
  var ITER = 600000;
  var CODE_CH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   /* 31 characters: nothing that looks like another */
  var subtle = function () { return G.crypto.subtle; };

  function utf8(s) { return new TextEncoder().encode(s); }
  function unutf8(b) { return new TextDecoder().decode(b); }
  function b64u(bytes) { var s = ''; for (var i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), b = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return b; }
  function rnd(n) { return G.crypto.getRandomValues(new Uint8Array(n)); }
  /* a random integer below n with no bias */
  function below(n) { var lim = Math.floor(4294967296 / n) * n, x; do { x = new Uint32Array(1); G.crypto.getRandomValues(x); x = x[0]; } while (x >= lim); return x % n; }

  function genPin() { var s = ''; for (var i = 0; i < 6; i++) s += below(10); return s; }
  function genCode() { var s = ''; for (var i = 0; i < 8; i++) s += CODE_CH.charAt(below(CODE_CH.length)); return s; }
  function genKey() { return b64u(rnd(16)); }          /* the access key K, 22 characters */
  function genAdmin() { return b64u(rnd(32)); }        /* the HR admin secret, 43 characters */
  function genSalt() { return b64u(rnd(16)); }

  function normEid(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ''); }
  function sha256(text) { return subtle().digest('SHA-256', utf8(text)).then(function (b) { return new Uint8Array(b); }); }
  /* the name the Worker knows an employee by: it cannot be turned back into the employee ID without K */
  function lookup(K, eid) { return sha256('ns-pay-id|' + K + '|' + normEid(eid)).then(function (b) { return b64u(b.subarray(0, 16)); }); }

  /* PIN + K + salt -> { key, vf } (the slow step: 600,000 PBKDF2 rounds, about half a second on a phone) */
  function derive(pin, K, salt, iter) {
    var pw = utf8(String(pin) + '\u0000' + String(K));
    return subtle().importKey('raw', pw, 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return subtle().deriveBits({ name: 'PBKDF2', salt: unb64u(salt), iterations: iter || ITER, hash: 'SHA-256' }, k, 512);
    }).then(function (bits) {
      var all = new Uint8Array(bits);
      return subtle().importKey('raw', all.subarray(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']).then(function (key) { return { key: key, vf: b64u(all.subarray(32)) }; });
    });
  }

  function canZip() { return typeof G.CompressionStream === 'function' && typeof G.DecompressionStream === 'function' && typeof G.Response === 'function' && typeof G.Blob === 'function'; }
  function pipe(bytes, stream) { return new G.Response(new G.Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (ab) { return new Uint8Array(ab); }); }

  /* object -> ciphertext text */
  function seal(obj, d, code, lk) {
    var raw = utf8(JSON.stringify(obj)), zip = canZip();
    return (zip ? pipe(raw, new G.CompressionStream('deflate-raw')) : Promise.resolve(raw)).then(function (data) {
      var plain = new Uint8Array(data.length + 1); plain[0] = zip ? 1 : 0; plain.set(data, 1);
      var iv = rnd(12);
      return subtle().encrypt({ name: 'AES-GCM', iv: iv, additionalData: utf8(code + '|' + lk) }, d.key, plain).then(function (ct) {
        var out = new Uint8Array(12 + ct.byteLength); out.set(iv, 0); out.set(new Uint8Array(ct), 12); return b64u(out);
      });
    });
  }
  /* ciphertext text -> object, or rejects with Error('wrong') when the key, code or employee does not match */
  function open(ct, d, code, lk) {
    var bytes; try { bytes = unb64u(ct); } catch (e) { return Promise.reject(new Error('wrong')); }
    if (bytes.length < 29) return Promise.reject(new Error('wrong'));
    return subtle().decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12), additionalData: utf8(code + '|' + lk) }, d.key, bytes.subarray(12)).then(function (ab) {
      var p = new Uint8Array(ab), data = p.subarray(1);
      return p[0] === 1 ? pipe(data, new G.DecompressionStream('deflate-raw')) : data;
    }, function () { throw new Error('wrong'); }).then(function (raw) { return JSON.parse(unutf8(raw)); });
  }

  /* everything the Worker stores for one employee: { lk, salt, vf, ct }. vf is what the phone will send to prove the PIN.
     opt.salt keeps the old salt when the PIN is unchanged. */
  function item(eid, pin, K, code, content, opt) {
    opt = opt || {};
    var salt = opt.salt || genSalt();
    return lookup(K, eid).then(function (lk) {
      return derive(pin, K, salt, opt.iter).then(function (d) {
        return seal(content, d, code, lk).then(function (ct) { return { lk: lk, salt: salt, vf: d.vf, ct: ct }; });
      });
    });
  }

  /* ---------- the link ---------- */
  function link(base, code, K) { return String(base).replace(/\/+$/, '') + '/pay/#' + code + '-' + K; }
  /* a pasted link or "CODE-KEY" -> { code, K } or null */
  function parseLink(text) {
    var m = /([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8})-([A-Za-z0-9_-]{22})/.exec(String(text || '').replace(/\s+/g, ''));
    return m ? { code: m[1], K: m[2] } : null;
  }

  /* ---------- the payslip an employee sees ---------- */
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
  function r2(n) { return Math.round((n + (n < 0 ? -1e-9 : 1e-9)) * 100) / 100; }
  function last4(s) { s = String(s || '').replace(/\s+/g, ''); return s.length > 4 ? 'XXXX' + s.slice(-4) : s; }
  /* a saved salary slip (doc type 'salary') -> the small object that is locked for the employee. B = NSBooks (for salSplit).
     PAN and bank account are shown only by their last four characters. */
  function slipOf(doc, B) {
    var s = B.salSplit(doc), e = doc.emp || {};
    var rows = function (l) { return (l || []).filter(function (x) { return String(x.desc || '').trim() && num(x.amt); }).map(function (x) { return [String(x.desc).trim(), r2(num(x.amt))]; }); };
    return {
      no: doc.no || '', m: doc.month || '', n: String((doc.buyer && doc.buyer.name) || ''), id: String(e.code || ''), des: e.desig || '', dep: e.dept || '', doj: e.doj || '',
      pan: last4(e.pan), uan: e.uan || '', esi: e.esi || '', bank: e.bankName || '', acc: last4(e.bankAcc),
      days: doc.days === '' || doc.days == null ? '' : String(doc.days), paid: doc.paid === '' || doc.paid == null ? '' : String(doc.paid),
      earn: rows(doc.earn), ded: rows(doc.ded), gross: s.gross, tded: s.ded, net: s.net, pd: doc.payDate || ''
    };
  }

  var API = { ITER: ITER, genPin: genPin, genCode: genCode, genKey: genKey, genAdmin: genAdmin, genSalt: genSalt, normEid: normEid, lookup: lookup, derive: derive, seal: seal, open: open,
    item: item, link: link, parseLink: parseLink, slipOf: slipOf, b64u: b64u, unb64u: unb64u, sha256: sha256 };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.NSSlipPortal = API;
})(typeof window !== 'undefined' ? window : globalThis);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* slipsheet.js */
try{/* NSSlipSheet: draws one payslip (the small object made by NSSlipPortal.slipOf) as a printable sheet. Used by the employee's page
   (view.niveshsahayak.in/pay/) and by the App for the "Send payslip PDF" fallback. Words: NS.t('slv.*'); names and lines are the
   company's own text. html() returns a string, every value escaped. */
(function () {
  'use strict';
  var NS = window.NS, esc = NS.esc;
  function t(k, v) { return NS.t('slv.' + k, v); }
  function money(n) { return NS.money(n); }
  function mon(m) { return /^\d{4}-\d{2}$/.test(m || '') ? new Date(m + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : String(m || ''); }
  function row(l, v) { return v ? '<div><span>' + esc(l) + '</span><b>' + esc(v) + '</b></div>' : ''; }
  function table(head, rows, total, totalLabel) {
    return '<table class="sps-t"><thead><tr><th>' + esc(head) + '</th><th class="n"></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td class="n">' + money(r[1]) + '</td></tr>'; }).join('') : '<tr><td class="soft">-</td><td></td></tr>') +
      '</tbody><tfoot><tr><th>' + esc(totalLabel) + '</th><th class="n">' + money(total) + '</th></tr></tfoot></table>';
  }
  function html(s, co) {
    var days = s.days ? (s.paid !== '' ? s.paid + ' / ' + s.days : s.days) : '';
    return '<div class="sps" data-sps><div class="sps-hd"><b class="sps-co">' + esc(co || '') + '</b><span>' + esc(t('title')) + ' · ' + esc(mon(s.m)) + '</span></div>' +
      '<div class="sps-id">' + row(t('emp'), s.n) + row(t('id'), s.id) + row(t('des'), s.des) + row(t('dep'), s.dep) + row(t('doj'), s.doj ? NS.fmtDate(s.doj) : '') + row(t('days'), days) +
      row(t('pan'), s.pan) + row(t('uan'), s.uan) + row(t('esi'), s.esi) + row(t('bank'), s.bank ? s.bank + (s.acc ? ' ' + s.acc : '') : s.acc) + row(t('slipno'), s.no) + '</div>' +
      '<div class="sps-cols">' + table(t('earn'), s.earn || [], s.gross, t('gross')) + table(t('ded'), s.ded || [], s.tded, t('tded')) + '</div>' +
      '<p class="sps-net"><span>' + esc(t('net')) + '</span><b>' + money(s.net) + '</b></p>' + (s.pd ? '<p class="sps-pd soft">' + esc(t('paidon', { d: NS.fmtDate(s.pd) })) + '</p>' : '') +
      '<p class="sps-ft soft">' + esc(t('computer')) + '</p></div>';
  }
  window.NSSlipSheet = { html: html, month: mon };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* slipview.js */
try{/* NSSlipView: the employee's page, view.niveshsahayak.in/pay/#<company code>-<access key>.
   The link carries the company code and the access key after the # (never sent to any server). The employee types the Employee ID and the
   PIN; the phone asks the Worker for the salt, works the key out itself (engine/slipportalcore.js), proves the PIN with a verifier, gets the
   ciphertext only if that is right, and opens it here. Nothing is stored on the phone unless "stay signed in" is ticked, and then only for
   this browser session (sessionStorage). Words: NS.t('slv.*'). */
(function () {
  'use strict';
  var NS = window.NS, $ = NS.$, esc = NS.esc, P = window.NSSlipPortal, SS = window.NSSlipSheet;
  function t(k, v) { return NS.t('slv.' + k, v); }
  var API = (window.NS_CFG && NS_CFG.pay) || '';
  var root, link = null, data = null, shown = '', last = '';
  function msg(kind, text, extra) { return '<div class="gt-card slp-card slp-msg ' + kind + '" role="alert"><h2>' + esc(text) + '</h2>' + (extra || '') + '</div>'; }
  function post(path, body) {
    return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, why: 'net' }; });
  }
  function wait(sec) { return sec >= 3600 ? Math.ceil(sec / 3600) + ' h' : sec >= 60 ? Math.ceil(sec / 60) + ' min' : sec + ' s'; }

  function askBox(note) {
    root.innerHTML = '<div data-out></div><form class="gt-card slp-card slp-form" data-f autocomplete="off" novalidate>' +
      '<label class="gt-lbl" for="slp-id">' + esc(t('eid')) + '</label><input id="slp-id" class="gt-in" autocomplete="off" autocapitalize="characters" spellcheck="false" required>' +
      '<label class="gt-lbl" for="slp-pin">' + esc(t('pin')) + '</label><div class="slp-pin"><input id="slp-pin" class="gt-in" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" required>' +
      '<button type="button" class="btn sm" data-show aria-pressed="false">' + esc(t('show')) + '</button></div>' +
      '<label class="chk"><input id="slp-rem" type="checkbox"> ' + esc(t('remember')) + '</label><p class="soft">' + esc(t('rememberh')) + '</p>' +
      '<div class="row"><button class="btn primary" data-go>' + esc(t('unlock')) + '</button></div><p class="soft">' + esc(t('private')) + '</p></form>';
    if (note) $('[data-out]', root).innerHTML = note;
    var pin = $('#slp-pin', root);
    $('[data-show]', root).addEventListener('click', function (e) { var b = e.currentTarget, on = pin.type === 'password'; pin.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on); b.textContent = t(on ? 'hide' : 'show'); });
    $('[data-f]', root).addEventListener('submit', function (e) { e.preventDefault(); go($('#slp-id', root).value, pin.value, $('#slp-rem', root).checked); });
    $('#slp-id', root).focus();
  }

  function go(eid, pin, rem) {
    var out = $('[data-out]', root);
    eid = String(eid || '').trim(); pin = String(pin || '').trim();
    if (!eid || !/^\d{6}$/.test(pin)) { out.innerHTML = msg('bad', t('needboth')); return; }
    var btn = $('[data-go]', root); if (btn) btn.disabled = true;
    out.innerHTML = '<div class="gt-card slp-card" role="status"><p><span class="slp-wait" aria-hidden="true"></span>' + esc(t('working')) + '</p></div>';
    P.lookup(link.K, eid).then(function (lk) {
      return post('/salt', { code: link.code, lk: lk }).then(function (s) {
        if (!s.ok) return fail(s);
        return P.derive(pin, link.K, s.salt).then(function (d) {
          return post('/open', { code: link.code, lk: lk, vf: d.vf }).then(function (r) {
            if (!r.ok) return fail(r);
            return P.open(r.ct, d, link.code, lk).then(function (plain) {
              data = plain; data.updated = r.updated; data.eid = eid; shown = '';
              try { if (rem) sessionStorage.setItem('nspay-' + link.code, JSON.stringify({ e: eid, p: pin })); else sessionStorage.removeItem('nspay-' + link.code); } catch (e) {}
              show();
            }, function () { return fail({ why: 'error' }); });
          });
        });
      });
    }).catch(function () { fail({ why: 'error' }); });
  }
  function fail(r) {
    var out = $('[data-out]', root), btn = $('[data-go]', root); if (btn) btn.disabled = false;
    var w = r && r.why;
    if (w === 'off') { root.innerHTML = msg('bad', t('off'), '<p>' + esc(t('offh')) + '</p>'); return; }
    out.innerHTML = msg('bad', w === 'wrong' ? t('wrong') : w === 'locked' ? t('locked', { t: wait(r.wait || 900) }) : w === 'busy' ? t('busy') : w === 'net' ? t('neterr') : t('fail'), w === 'wrong' ? '<p>' + esc(t('wrongh')) + '</p>' : '');
  }

  function show() {
    var months = Object.keys(data.months || {}).sort().reverse();
    if (!months.length) { root.innerHTML = msg('', t('nodata'), '<p><button class="btn" data-lock>' + esc(t('lock')) + '</button></p>'); wire(); return; }
    if (!shown || !data.months[shown]) shown = months[0];
    var s = data.months[shown];
    root.innerHTML = '<div class="gt-card slp-card"><h2>' + esc(t('hello', { n: s.n })) + '</h2><p class="soft">' + esc(t('pick')) + '</p>' +
      '<div class="slp-months" role="group" aria-label="' + esc(t('months')) + '">' + months.map(function (m) { return '<button type="button" class="btn sm" data-m="' + esc(m) + '" aria-pressed="' + (m === shown) + '">' + esc(SS.month(m)) + '</button>'; }).join('') + '</div>' +
      (data.updated ? '<p class="soft">' + esc(t('updated', { d: NS.fmtDate(new Date(data.updated).toISOString().slice(0, 10)) })) + '</p>' : '') + '</div>' +
      SS.html(s, data.co) +
      '<p class="row slp-bar"><button class="btn primary" data-print>' + esc(t('print')) + '</button><button class="btn" data-lock>' + esc(t('lock')) + '</button></p>' +
      '<p class="soft slp-bar">' + esc(t('private')) + '</p>';
    wire();
    document.title = t('title') + ' - ' + SS.month(shown);
  }
  var BOUND = false;
  function wire() { if (BOUND) return; BOUND = true; root.addEventListener('click', onclick); }
  function onclick(e) {
    var m = e.target.closest('[data-m]'); if (m) { shown = m.getAttribute('data-m'); show(); return; }
    if (e.target.closest('[data-print]')) { window.print(); return; }
    if (e.target.closest('[data-lock]')) { data = null; try { sessionStorage.removeItem('nspay-' + link.code); } catch (er) {} askBox(); }
  }

  function noLink(note) {
    root.innerHTML = '<div data-out>' + (note || '') + '</div><form class="gt-card slp-card" data-lk novalidate><label class="gt-lbl" for="slp-lk">' + esc(t('paste')) + '</label>' +
      '<textarea id="slp-lk" class="gt-in" rows="2" spellcheck="false" placeholder="https://view.niveshsahayak.in/pay/#ABCD2345-..."></textarea><div class="row"><button class="btn primary">' + esc(t('open')) + '</button></div><p class="soft">' + esc(t('pasteh')) + '</p></form>';
    $('[data-lk]', root).addEventListener('submit', function (e) {
      e.preventDefault(); var v = $('#slp-lk', root).value, l = P.parseLink(v);
      if (!l) { noLink(msg('bad', /^[A-Z0-9]{8}$/i.test(v.trim()) ? t('codeonly') : t('badlink'))); return; }
      location.hash = '#' + l.code + '-' + l.K;
    });
  }
  function start() {
    root = $('#slip-view'); if (!root) return; wire();
    data = null; link = P.parseLink(decodeURIComponent((location.hash || '').slice(1)));
    if (!link) { noLink(); return; }
    if (!API) { root.innerHTML = msg('bad', t('soon')); return; }
    fetch(API + '/meta/' + link.code).then(function (r) { return r.json(); }).catch(function () { return { ok: false, why: 'net' }; }).then(function (m) {
      if (m.why === 'net') { root.innerHTML = msg('bad', t('neterr')); return; }
      if (m.why === 'busy') { root.innerHTML = msg('bad', t('busy')); return; }
      if (!m.exists) { root.innerHTML = msg('bad', t('notactive'), '<p>' + esc(t('notactiveh')) + '</p>'); return; }
      if (m.off) { root.innerHTML = msg('bad', t('off'), '<p>' + esc(t('offh')) + '</p>'); return; }
      askBox();
      var s = null; try { s = JSON.parse(sessionStorage.getItem('nspay-' + link.code) || 'null'); } catch (e) {}
      if (s && s.e && s.p) { $('#slp-id', root).value = s.e; $('#slp-pin', root).value = s.p; $('#slp-rem', root).checked = true; go(s.e, s.p, true); }
    });
  }
  window.addEventListener('hashchange', start);
  document.addEventListener('ns-lang', function () { if (data) show(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.NSSlipView = { start: start };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* altkeys.js */
try{(function(){if(window.NSAlt)return;var g=window.NS=window.NS||{},T=document.documentElement,m="SPNDEAXLWVBKCMORTHYIJUQ".split(""),x=[[/\bsave\b|^ok$|^done$|^accept|^apply|^update\b|^confirm|^yes\b/,"S"],[/\bprint\b/,"P"],[/\bpreview\b|\bview\b|^open\b|^show\b/,"V"],[/\badd (a )?(line|row)\b/,"A"],[/^\+?\s*new\b|\bcreate\b|^\+?\s*add (a |an )?(new |party|item|ledger|business|customer|supplier|employee|bank|group)/,"N"],[/\bdelete\b|\bremove\b|\bclear\b/,"D"],[/^edit\b|\bmodify\b|^change\b/,"E"],[/^\+?\s*add\b/,"A"],[/\bexcel\b|\bexport\b|\bdownload\b|\bcsv\b|\bpdf\b/,"X"],[/\blist\b|\bregister\b/,"L"],[/whatsapp|\bshare\b|\bsend\b|\bemail\b|\bmail\b/,"W"],[/^back\b|^previous\b|^prev\b/,"B"],[/\bsearch\b|\bfind\b/,"K"],[/^cancel\b|^close\b|^no\b|^not now|^later\b|^skip\b/,"C"],[/\bsettings?\b|\bconfigur|\boptions?\b/,"O"],[/\bhelp\b|\bguide\b/,"H"],[/\bcopy\b|\bduplicate\b|\brepeat\b/,"Y"],[/\bnext\b|\bforward\b/,"T"],[/^first\b/,"I"],[/^last\b/,"U"],[/\breceive|\bmoney in\b|\breceipt\b/,"R"],[/\bmoney (out|paid)\b|\bpay\b|\bpayment\b/,"Y"],[/\bmore\b|\bmenu\b/,"M"],[/\bfilter\b|\bperiod\b|\bdate\b/,"Q"]],M='a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=menuitem],[role=option],[role=switch],[tabindex]:not([tabindex="-1"])',f=null,h="",y=!1,w=!1,S=0,s=null;function K(e){if(e.disabled||e.closest('[hidden],[inert],[aria-hidden="true"],.ns-alt'))return null;for(var t=e.closest("details");t;t=t.parentElement&&t.parentElement.closest("details"))if(!t.open&&!(e.closest("summary")&&e.closest("summary").parentElement===t))return null;e.matches("input[type=radio],input[type=checkbox]")&&e.closest("label")&&!e.offsetWidth&&(e=e.closest("label"));var r=e.getBoundingClientRect(),n=e.closest(".sc-panel"),a=n&&n.getBoundingClientRect();if(a&&a.width>2&&r.height>=2&&(r.top<a.top||r.bottom>a.bottom))return{el:e,r,off:1};if(r.width<2||r.height<2||r.bottom<0||r.right<0||r.top>innerHeight||r.left>innerWidth)return null;var c=getComputedStyle(e);if(c.visibility==="hidden")return null;for(var l=e;l&&l!==document.body;l=l.parentElement)if(+getComputedStyle(l).opacity==0)return null;var p=Math.min(Math.max(r.left+Math.min(r.width/2,12),1),innerWidth-1),d=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1),u=document.elementFromPoint(p,d);if(!u||u!==e&&!e.contains(u)){var v=e.labels&&e.labels[0];if(!(v&&(v===u||v.contains(u))))return null}return{el:e,r}}var $={sale:"SA",pbill:"PB",min:"MI",mout:"MO",contra:"CO",exp:"EX"},D={party:"NP",item:"NI"},R={"#dues":"DU","#stock":"SK","#books":"CB","#parties":"PA","#dlist":"DR","#clist":"CR","#fin/tb":"TB","#fin/bs":"BS","#fin/pl":"PL","#b2jv":"JE"};function B(e){if(!e.closest(".sc-panel"))return"";if(e.hasAttribute("data-sc-cust"))return"ZCU";var t=e.getAttribute("data-sccode")||"";if(!t){var r=/Alt\+G\s+([A-Z]{2})\b/.exec((e.querySelector("kbd")||{}).textContent||"");t=r?r[1]:""}return!t&&e.hasAttribute("data-dform")&&(t=$[e.getAttribute("data-dform")]||""),!t&&e.hasAttribute("data-qnew")&&(t=D[e.getAttribute("data-qnew")]||""),t||(t=R[e.getAttribute("href")||""]||""),/^[A-Z]{2}$/.test(t)?"Z"+t:""}function H(e){var t="";if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)){var r=e.labels&&e.labels[0];if(t=e.getAttribute("aria-label")||r&&r.innerText||e.placeholder||e.title||"",!t&&e.type&&/^(submit|button)$/.test(e.type)&&(t=e.value),!t){var n=e.closest("label,.fld,.field,.f");t=n?n.innerText:""}}else t=e.getAttribute("aria-label")||e.innerText||e.title||e.value||"";return String(t||"").replace(/\s+/g," ").trim().slice(0,60)}function q(e){var t=g.meaning?g.meaning(e):"";return((t?t.replace(/^\S+\s/,"")+" | ":"")+e).toLowerCase()}function W(){var e=Array.prototype.filter.call(document.querySelectorAll(".mb-drop,[role=menu]"),function(n){return!n.offsetWidth||n.closest("[hidden]")||getComputedStyle(n).visibility==="hidden"?!1:Array.prototype.some.call(n.querySelectorAll(M),function(a){return!!K(a)})}).pop();if(e)return e;var t=Array.prototype.filter.call(document.querySelectorAll("dialog[open]"),function(n){return n.offsetWidth});if(t.length){var r=t.filter(function(n){return n.matches(":modal")});return r.length?r[r.length-1]:t[t.length-1]}return document.body}function I(e){return e.closest(".vs-foot,.actions,.tool-top,.dlg-foot,menu,.btns,footer.f")||e.type==="submit"?0:e.matches("input,select,textarea,[role=switch]")&&!e.closest("table,.bigtable")?1:e.matches("[role=tab],.mb-t")||e.closest("[role=tablist],.tabs,.seg")?2:e.matches(".mb-m")||e.matches("button,.btn,[role=button],input,select,textarea")&&!e.closest("#ns-side,header,.sbar,nav")?3:e.closest("header,.mb,.menubar,.dk-top")?4:e.closest("#ns-side")?6:e.closest(".sbar,footer,.ft")?8:5}function A(){var e=W(),t=new Set,r=[];return Array.prototype.forEach.call(e.querySelectorAll(M),function(n){if(!n.closest(".lang-list")){var a=K(n);!a||t.has(a.el)||(t.add(a.el),a.label=H(a.el),!(!a.label&&!a.el.matches("input,select,textarea"))&&(a.rank=I(a.el),a.mean=q(a.label),r.push(a)))}}),r.sort(function(n,a){return n.rank-a.rank||n.r.top-a.r.top||n.r.left-a.r.left}),{scope:e,items:r}}function E(e){var t={},r=[],n=[],a=e.length>m.length?m.length-3:m.length;function c(i,o){return!o||t[o]||m.indexOf(o)<0||r.length>=a?!1:(t[o]=i,i.key=o,r.push(i),!0)}var l=0;e.forEach(function(i){i.rank===6&&i.el.matches("#ns-side a[data-sec]")&&l<9&&!(g.featHidden&&g.featHidden(i.el))&&(l++,i.key=String(l),i.side=1)});var p={},d=Array.prototype.slice.call(document.querySelectorAll(".sc-panel .sc-i"));e.filter(function(i){return!i.key&&i.el.closest(".sc-panel")&&!i.el.hasAttribute("data-sc-cust")}).forEach(function(i){var o=d.indexOf(i.el);o>=0&&o<10&&(i.key="Z"+(o+1)%10)}),e.forEach(function(i){var o=!i.key&&B(i.el);o&&!p[o]&&(p[o]=1,i.key=o)});var u=e.filter(function(i){return!i.key&&i.rank<6});u.forEach(function(i){for(var o=0;o<x.length;o++)if(x[o][0].test(i.mean)){c(i,x[o][1]);break}}),u.forEach(function(i){if(!i.key){var o=(i.mean.split(" | ")[0]||i.label).toUpperCase(),G=o.match(/[A-Z]+/g)||[];if(!G.some(function(X){return c(i,X[0])})){for(var P=0;P<o.length;P++)if(c(i,o[P]))return}}}),u.forEach(function(i){i.key||n.push(i)}),e.forEach(function(i){!i.key&&i.rank>=6&&n.push(i)});var v=m.filter(function(i){return!t[i]}),N=0;return n.forEach(function(i){if(!(r.length<a&&!v.length)&&v.length){var o=v[Math.floor(N/m.length)];o&&(i.key=o+m[N%m.length],N++)}}),e.filter(function(i){return i.key})}function Z(e){if(s&&s.remove(),s=document.createElement("div"),s.className="ns-alt",s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:2147483646;background:none;border:0;margin:0;padding:0;width:auto;height:auto;overflow:visible;max-width:none;max-height:none",document.body.appendChild(s),e!==document.body&&s.showPopover)try{s.setAttribute("popover","manual"),s.showPopover()}catch{}return s}function U(e){if(e.key.length!==1||/^\d$/.test(e.key))return null;for(var t=document.createTreeWalker(e.el,NodeFilter.SHOW_TEXT),r,n=null;r=t.nextNode();)if(!(!r.parentElement||r.parentElement.closest("svg"))){var a=r.textContent,c=new RegExp("(^|[^A-Za-z])("+e.key+")","i"),l=c.exec(a);if(l){n=[r,l.index+l[1].length];break}if(!n){var p=a.toUpperCase().indexOf(e.key);p>=0&&(n=[r,p])}}if(!n)return null;var d=document.createRange();d.setStart(n[0],n[1]),d.setEnd(n[0],n[1]+1);var u=d.getBoundingClientRect();return u.width?u:null}function k(){var e=A(),t=E(e.items);if(!t.length)return!1;var r=Z(e.scope);t.forEach(function(a){if(!a.off){var c=document.createElement("span");c.className="ns-alt-k"+(a.key.length>1?" alt-two":"")+(a.side?" alt-side":""),c.textContent=a.key,c.setAttribute("data-k",a.key);var l=Math.max(2,a.r.top-7),p=Math.max(2,a.r.left-6);a.side&&(l=a.r.top+(a.r.height-18)/2,p=Math.max(2,a.r.right-22)),c.style.top=l+"px",c.style.left=p+"px",r.appendChild(c);var d=U(a);if(d){var u=document.createElement("i");u.className="ns-alt-u",u.style.cssText="top:"+(d.bottom-1)+"px;left:"+d.left+"px;width:"+d.width+"px",r.appendChild(u)}}});var n=document.createElement("div");return n.className="ns-alt-tip",n.textContent=g.t?g.t("alt.tip"):"Press a letter. Esc closes.",n.textContent==="alt.tip"&&(n.textContent="Press a letter. Esc closes."),r.appendChild(n),f={list:t,scope:e.scope},h="",T.classList.add("ns-alt-on"),!0}function b(){if(s){try{s.matches(":popover-open")&&s.hidePopover()}catch{}s.remove(),s=null}f=null,h="",T.classList.remove("ns-alt-on")}function C(e){var t=e.el;if(b(),e.side){t.click(),t.focus&&t.focus();return}if(t.matches("input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea")){t.focus();try{t.select&&!/^(date|month|time|number)$/.test(t.type)&&t.select()}catch{}return}if(t.tagName==="SELECT"){t.focus();try{t.showPicker&&t.showPicker()}catch{}return}if(t.matches("input[type=checkbox],input[type=radio],[role=switch]")){t.click(),t.focus();return}if(t.tagName==="LABEL"){t.click();var r=t.querySelector("input");r&&r.focus();return}t.focus({preventScroll:!0}),t.click(),t.matches("[aria-haspopup],.mb-m,summary")&&setTimeout(function(){f||k()},120)}function L(){!f||!s||Array.prototype.forEach.call(s.querySelectorAll(".ns-alt-k"),function(e){var t=e.getAttribute("data-k");e.classList.toggle("alt-dim",t.indexOf(h)!==0)})}function O(e){var t=e.code||"";if(/^Key[A-Z]$/.test(t))return t.slice(3);if(/^Digit[0-9]$/.test(t))return t.slice(5);if(/^Numpad[0-9]$/.test(t))return t.slice(6);var r=(e.key||"").toUpperCase();return/^[A-Z0-9]$/.test(r)?r:""}function _(e){var t=A(),r=E(t.items),n=r.filter(function(a){return a.key===e&&!a.side})[0];return n?(C(n),!0):!1}window.addEventListener("keydown",function(e){if(e.key==="Alt"||e.key==="AltGraph"){if(e.ctrlKey||e.metaKey||e.key==="AltGraph")return;if(f){e.preventDefault();return}e.repeat||(y=!0,w=!1,clearTimeout(S),S=setTimeout(function(){y&&!w&&!f&&k()},450)),e.preventDefault();return}if(y&&(w=!0),f){if(e.ctrlKey||e.metaKey){b();return}if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),b();return}if(e.key==="Backspace"){e.preventDefault(),e.stopImmediatePropagation(),h=h.slice(0,-1),L();return}var t=O(e);if(!t){/^(Shift|Control|Meta|CapsLock)$/.test(e.key)||b();return}if(e.preventDefault(),e.stopImmediatePropagation(),e.altKey&&/^\d$/.test(t)){b();return}h+=t;var r=f.list.filter(function(a){return a.key===h})[0];if(r){C(r);return}f.list.some(function(a){return a.key.indexOf(h)===0})||(h=""),L();return}if(e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!(e.getModifierState&&e.getModifierState("AltGraph"))){var n=O(e);if(!n||/^\d$/.test(n)||n==="G"||n==="F")return;if(e.repeat){e.preventDefault();return}_(n)&&(e.preventDefault(),e.stopImmediatePropagation())}},!0),window.addEventListener("keyup",function(e){if(e.key==="Alt"){clearTimeout(S);var t=y&&!w;if(y=!1,!t){f&&w&&b();return}if(e.preventDefault(),f){!s||!s._fromHold?b():s._fromHold=!1;return}k()}},!0);var F=k;k=function(){var e=F();return e&&y&&s&&(s._fromHold=!0),e},["mousedown","wheel","resize","blur"].forEach(function(e){window.addEventListener(e,function(){y=!1,f&&b()},!0)}),window.addEventListener("scroll",function(){f&&b()},!0),window.NSAlt={show:function(){return k()},hide:b,keys:function(){var e=A();return E(e.items).map(function(t){return[t.key,t.label]})},press:function(e){var t=A(),r=E(t.items).filter(function(n){return n.key===e})[0];return r&&C(r),!!r}}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* desk.js */
try{/* The software window, on every Nivesh Sahayak site (build.py adds this file and desk.css to every site, so new sites get it too).
   build.py draws the parts in the HTML: slim title bar with a menu button and the command box button, the side menu (this site's
   screens and guides, the App and saved data, every document maker, every feature site, the Nivesh Sahayak pages) and the status bar.
   This file makes them work: side menu folds to icons (Ctrl+B) or slides in on phones, the App's own screens move into the side menu,
   status bar (business, financial year, where the data is kept, online or offline, last backup), command box (Ctrl+K: every screen,
   every tool, every party and saved document, every entry form, settings), keyboard shortcuts, the Install button, and in-app confirm
   boxes (NS.ask) instead of the browser's pop-ups. Inside the App's frame (html.embed) the page shows no window parts of its own.
   It reads the App only through window.NSApp. Screen words: NS.t('desk.<key>') (English in i18n.js, other languages in engine/lang). */
(function () {
  'use strict';
  if (!window.NS || !NS.$) return;
  var $ = NS.$, $$ = NS.$$, esc = NS.esc, root = document.documentElement;
  function T(k, v) { return NS.t('desk.' + k, v); }
  function A() { return window.NSApp; }
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var SEARCH = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4';
  function ic(d) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  /* icons for the App's own screens (the other side-menu icons are CSS masks in desk.css, by data-ic) */
  var SECIC = { home: 'home', sales: 'doc', money: 'money', dues: 'clock', buy: 'cart', parties: 'people', cash: 'bank', chq: 'cheque', books: 'book', khata: 'book', preg: 'cart', ebook: 'cart',
    day: 'calendar', inbox: 'save', mkimp: 'data', mig: 'data', msg: 'msg', pd: 'doc', env: 'doc', lh: 'doc', tools: 'layers', repeat: 'repeat', reports: 'chart', b2jv: 'journal', b2fa: 'asset', b2gd: 'box', b2make: 'factory', b2profit: 'trend', b2sman: 'badge', b2year: 'calendar', grp: 'layers', fin: 'scale', fam: 'factory', capl: 'coins', b2job: 'wrench', ledger: 'book', move: 'trend', st: 'list', stf: 'badge', acx: 'tax', tdsr: 'tax', gststk: 'tax', gtds: 'tax', isd: 'tax', charts: 'chart', pdffill: 'doc', ftools: 'wrench', features: 'toggle', bimp: 'bimport', itx: 'itax', msme: 'coins', limits: 'scale', trust: 'coins', warr: 'wrench', fees: 'cap', packs: 'pack', cadb: 'dash', cadoc: 'folder', cagst: 'tax', cacom: 'chat', saved: 'save',
    entries: 'list', low: 'alert', biz: 'shop', party: 'people', pgroups: 'list', item: 'box', igroups: 'list', doc: 'doc', settings: 'set', backup: 'data', bin: 'trash', log: 'clock' };
  /* screen lists that stay inside the page (my., the stock site...) get the same icons */
  function secIcons() { $$('.hub-nav a[data-sec]:not([data-ic])').forEach(function (a) { var k = SECIC[a.getAttribute('data-sec')]; if (k) a.setAttribute('data-ic', k); }); }

  /* ---------- in-app confirm box: NS.ask(message, {ok, no, danger}) -> Promise<boolean> ---------- */
  var askDlg;
  NS.ask = function (msg, o) {
    o = o || {};
    if (!askDlg) {
      askDlg = NS.el('dialog', { id: 'desk-ask', class: 'desk-ask', 'aria-labelledby': 'desk-ask-m' });
      askDlg.innerHTML = '<p id="desk-ask-m"></p><div class="btns"><button type="button" class="btn primary" data-ok></button><button type="button" class="btn" data-no></button></div>';
      document.body.appendChild(askDlg);
    }
    $('#desk-ask-m', askDlg).textContent = msg;
    var ok = $('[data-ok]', askDlg), no = $('[data-no]', askDlg);
    ok.textContent = o.ok || T('ok'); no.textContent = o.no || T('cancel');
    ok.classList.toggle('danger', !!o.danger); ok.toggleAttribute('data-noic', !!o.danger); var oi = ok.querySelector('svg'); if (oi && o.danger) oi.remove();
    return new Promise(function (res) {
      var done = false;
      function fin(v) { if (done) return; done = true; ok.onclick = no.onclick = null; askDlg.onclose = null; if (askDlg.open) askDlg.close(); res(v); }
      ok.onclick = function () { fin(true); }; no.onclick = function () { fin(false); };
      askDlg.onclose = function () { fin(false); };
      askDlg.showModal(); (o.danger ? no : ok).focus();
    });
  };

  /* ---------- NS.okSync(message): for code that asked the browser's confirm() and goes on at once (F6-2, F7-13, F3-7).
     The first call shows the App's own box and answers "no"; on "yes" the same button is pressed (or form sent) again and
     this time the call answers "yes". So every old question looks like the software and works where confirm() is blocked. ---------- */
  var lastAct = null, okPass = {};
  document.addEventListener('click', function (e) { lastAct = { el: e.target }; }, true);
  document.addEventListener('submit', function (e) { lastAct = { form: e.target, sub: e.submitter || null }; }, true);
  NS.okSync = function (msg, o) {
    if (okPass[msg]) { delete okPass[msg]; return true; }
    var act = lastAct;
    if (!act) return window.confirm(msg);
    NS.ask(msg, o).then(function (yes) {
      if (!yes) return;
      okPass[msg] = 1; NS.okRetry = true;   /* the double-save guards let this second press through */
      try {
        if (act.form && act.form.isConnected) { if (act.form.requestSubmit) act.form.requestSubmit(act.sub && act.sub.isConnected ? act.sub : undefined); else act.form.submit(); }
        else if (act.el && act.el.isConnected) act.el.click();
      } finally { NS.okRetry = false; setTimeout(function () { delete okPass[msg]; }, 0); }
    });
    return false;
  };

  /* ---------- side menu ---------- */
  function standalone() { var t; try { t = sessionStorage.getItem('ns-fr-installed') === '1'; } catch (e) {} return t || matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay)').matches || navigator.standalone === true; }   /* ?installed=1 (firstrun.js) = test flag */
  var side, sbar, deferredInstall = null;
  var VSZ = 60;   /* entry screens open without locking the page; the newest sits on top */
  function wide() { return matchMedia('(min-width: 861px)').matches; }
  function mini(force) {
    var on = typeof force === 'boolean' ? force : !root.classList.contains('side-mini');
    root.classList.toggle('side-mini', on); if (typeof force !== 'boolean') LS.set('ns-side-mini', on ? '1' : '0');
    var b = $('[data-side-mini]'); if (b) b.setAttribute('aria-pressed', String(on));
  }
  function drawer(open) {
    root.classList.toggle('side-open', open);
    var b = $('[data-side-btn]'); if (b) b.setAttribute('aria-expanded', String(open));
    var sh = $('[data-side-shade]'); if (sh) sh.hidden = !open;
    if (open) { var f = $('a[aria-current=page], a', side); if (f) f.focus(); }
  }
  function toggleMenu() { if (wide()) mini(); else drawer(!root.classList.contains('side-open')); }
  /* the App (and the money door sites) keep their own screen list: it moves to the top of the side menu */
  function adoptHub() {
    secIcons();
    var hub = $('#app .hub-nav'), own = $('.side-own', side) || null;
    if (!hub || hub.hasAttribute('data-desk')) return;
    hub.setAttribute('data-desk', '');
    $$('a[data-sec]', hub).forEach(function (a, i) {
      a.setAttribute('data-ic', SECIC[a.getAttribute('data-sec')] || 'dot');
      if (i < 9) a.setAttribute('aria-keyshortcuts', 'Alt+' + (i + 1));
      var m = SECKEY[a.getAttribute('data-sec')], fk = m && fName(a.getAttribute('data-sec'));
      if (m) { var hk = fk || (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]); a.setAttribute('data-kh', hk); a.title = hk + (m[1] || fk ? '  ·  Alt+G ' + m[0] : ''); }
    });
    if (!own) {
      own = NS.el('div', { class: 'side-g side-own', 'data-g': 'own' });
      own.innerHTML = '<h2 class="side-h"><span data-i18n="nav.app">' + esc(NS.t('nav.app')) + '</span></h2>';
      var first = $('.side-g', side); side.insertBefore(own, first);
    }
    var h = $('.side-h', own); own.insertBefore(hub, h.nextSibling);
    var home = $('a[data-ic=home]', own); if (home && hub.contains(home) === false) home.remove();   /* the screen list has its own Dashboard */
    groupHub(hub); foldOthers();
    root.classList.add('has-hub');
    /* phones: the first four screens also sit in a tab bar at the bottom, the rest are under More (the side menu) */
    if (!$('.tabbar')) {
      var TABSHORT = { home: 'Dashboard', sales: 'Sales', money: 'Receipts', dues: 'Dues', parties: 'Parties', day: 'My day', buy: 'Purchases', books: 'Day Book' };
      var tb = NS.el('nav', { class: 'tabbar', 'aria-label': T('menu') });
      document.body.appendChild(tb);
      /* bars that sit on top of the tab bar (the App's action bar on phones) use its real height: it differs by look, and Horizon puts it at the top (3 Dec 2026) */
      var tbH = function () { var r = tb.getBoundingClientRect(), on = r.height > 0 && r.bottom > innerHeight - 40; root.style.setProperty('--tabbar-h', on ? Math.max(0, Math.round(innerHeight - r.top)) + 'px' : 'env(safe-area-inset-bottom,0px)'); };
      if (window.ResizeObserver) new ResizeObserver(tbH).observe(tb); addEventListener('resize', tbH); tbH();
      var fillTab = function () {
        var PREF = ['home', 'sales', 'money', 'dues', 'parties', 'day'], all = $$('a[data-sec]', hub).filter(function (x) { return x.getAttribute('data-sec') !== 'features' && !(NS.featHidden && NS.featHidden(x)); }), pick = [];
        PREF.forEach(function (k) { var a = all.filter(function (x) { return x.getAttribute('data-sec') === k; })[0]; if (a && pick.length < 4) pick.push(a); });
        all.forEach(function (a) { if (pick.length < 4 && pick.indexOf(a) < 0) pick.push(a); });   /* F1-19 */
        var sig = pick.map(function (a) { return a.getAttribute('data-sec'); }).join();
        if (tb.getAttribute('data-sig') === sig) return;
        tb.setAttribute('data-sig', sig);
        tb.innerHTML = pick.map(function (a) { return a.outerHTML.replace(/\s(aria-keyshortcuts|title|id|aria-current)="[^"]*"/g, ''); }).join('') +
          '<button type="button" data-side-btn data-ic="more" aria-expanded="false"><span data-i18n="desk.more">' + esc(T('more')) + '</span></button>';
        $$('a', tb).forEach(function (a) { a.addEventListener('click', function () { a.blur(); }); });
        /* the bottom bar is narrow: the App's long accounting names (Outstandings (Receivable and Payable)) get one short word there (19 Nov 2026) */
        if (window.NSApp && NSApp.data) $$('a[data-sec]', tb).forEach(function (a) { var v = TABSHORT[a.getAttribute('data-sec')], s = $('span', a); if (v && s) { s.removeAttribute('data-i18n'); s.setAttribute('data-erp', '1'); s.textContent = v; } });
      };
      fillTab();
      /* the App adds Sales, Money and Dues to its screen list a moment later (they were missing from the bar): fill it again when the list changes */
      var tabT = 0; new MutationObserver(function () { clearTimeout(tabT); tabT = setTimeout(fillTab, 80); }).observe(hub, { childList: true, subtree: true });
    }
  }
  /* ---------- the umbrella (owner 2026-11-18, after showing Tally, Busy, ZEEFA and Evershine): the App's menu by accounting job,
     Masters / Transactions / Reports / GST and tax / Utilities, like an accounting program's gateway. Each group holds screens
     (data-sec, moved here from the App's own list), voucher entries ({f: form}), master pages in My data ({my: part}),
     final account views ({fin: view}) and GST tools ({site: name}). Dashboard and My day stay on top without a heading.
     Click a heading to open or fold it; the group of the screen in use opens; what is folded is remembered (ns-sg).
     A screen this list does not know goes under More. No new keys: every item shows the key it already had. ---------- */
  var SG = [
    ['top', ['home', 'day', { h: 'coa', t: 'v_coa', ic: 'layers' }]],   /* Chart of Accounts sits on top with Dashboard and My day (owner 19 Nov) */
    ['masters', [{ h: 'masters', t: 'v_masters', ic: 'layers' },
      '§acc', { h: 'masters/led', t: 'v_ledgers', ic: 'book' }, { h: 'masters/grp', t: 'v_groups', ic: 'layers' }, { h: 'masters/bank', t: 'v_banks', ic: 'bank' }, { h: 'masters/vt', t: 'v_vtypes', ic: 'list' }, { f: 'ob', t: 'v_ob', ic: 'scale' },
      '§inv', { h: 'masters/item', t: 'v_items', ic: 'box' }, { h: 'masters/igrp', t: 'v_sgroups', ic: 'layers' }, { h: 'masters/unit', t: 'v_units', ic: 'box' }, 'b2gd',
      '§pay', { h: 'stf/emp', t: 'v_emp', ic: 'people' }, { h: 'stf/heads', t: 'v_payheads', ic: 'list' }, 'b2sman',
      '§dsp', { h: 'masters/trn', t: 'v_trn', ic: 'truck' }, { h: 'masters/veh', t: 'v_veh', ic: 'truck' },
      '§co', { h: 'masters/biz', t: 'v_biz', ic: 'shop' }]],
    ['trans', ['§vch', { f: 'sale', t: 'v_sale', ic: 'doc' }, { f: 'pbill', t: 'v_pbill', ic: 'cart' }, { f: 'min', t: 'v_min', ic: 'money' }, { f: 'mout', t: 'v_mout', ic: 'money' }, { f: 'contra', t: 'v_contra', ic: 'bank' }, 'b2jv', { f: 'genr', t: 'v_genr', ic: 'money' }, { f: 'genp', t: 'v_genp', ic: 'money' }, { f: 'exp', t: 'v_exp', ic: 'cart' }, { f: 'pret', t: 'v_pret', ic: 'repeat' }, 'repeat',
      '§ivch', { h: 'ord', t: 'v_ord', ic: 'list' }, { or: 'grn', t: 'v_grn', ic: 'cart' }, { or: 'rejin', t: 'v_rejin', ic: 'repeat' }, { or: 'rejout', t: 'v_rejout', ic: 'repeat' }, { or: 'lc', t: 'v_lc', ic: 'truck' }, 'b2make', 'b2job',
      '§payv', { h: 'stf/run', t: 'v_payrun', ic: 'money' }, { h: 'stf/att', t: 'v_att', ic: 'clock' }, { h: 'stf/leave', t: 'v_leave', ic: 'clock' }, { h: 'stf/adv', t: 'v_adv', ic: 'money' }, { h: 'stf/loan', t: 'v_sloan', ic: 'money' },
      '§lists', 'sales', 'buy', 'money', 'chq', 'khata', 'preg',
      '§assets', 'capl', 'b2fa',
      '§trade', 'trust', 'fees', 'warr']],
    ['reports', ['§final', { fin: 'bs', t: 'v_bs', ic: 'scale' }, { fin: 'pl', t: 'v_pl', ic: 'chart' }, { fin: 'tb', t: 'v_tb', ic: 'list' }, 'fin',
      '§books', 'books', { h: 'ssum', t: 'v_ssum', ic: 'chart' }, { h: 'psum', t: 'v_psum', ic: 'chart' }, { h: 'vreg', t: 'v_vreg', ic: 'list' }, { h: 'cbsum', t: 'v_cbsum', ic: 'bank' }, 'grp',
      '§os', { h: 'os', t: 'v_os', ic: 'clock' }, 'dues', { h: 'dlist', t: 'v_dlist', ic: 'people' }, { h: 'clist', t: 'v_clist', ic: 'people' }, 'parties', { h: 'int', t: 'v_int', ic: 'clock' }, 'msme',
      '§irep', { site: 'stock' }, 'b2profit',
      '§payr', 'stf', { h: 'stf/year', t: 'v_bonus', ic: 'list' },
      '§xrep', 'charts', { h: 'exc', t: 'v_exc', ic: 'flag' }, 'reports', 'cadb', 'ebook']],
    ['tax', ['§gst', { site: 'gstr1' }, { site: 'gstr3b' }, { site: 'gstr2b' }, { site: 'cmp08' }, 'gststk', 'gtds', 'isd', 'cagst',
      '§itax', 'tdsr', 'acx', 'itx', 'limits',
      '§payst', { h: 'stf/pf', t: 'v_pf', ic: 'doc' }, { h: 'stf/esi', t: 'v_esi', ic: 'doc' }, { h: 'stf/tax', t: 'v_saltds', ic: 'doc' },
      '§audit', 'cacom', 'cadoc']],
    ['util', ['§data', { my: 'backup', t: 'v_backup', ic: 'data' }, 'bimp', 'mig', 'mkimp', 'msg', 'pd', 'env', 'lh', { h: 'mprint', t: 'v_mprint', ic: 'doc' }, 'b2year',
      '§setup', { h: 'config', t: 'v_config', ic: 'set' }, { h: 'bw', t: 'v_bw', ic: 'list' }, 'features', 'packs',   /* one Configuration (owner 19 Nov): it opens the My data settings itself */
      '§tools', { site: 'tds' }, { site: 'declaration' }, 'pdffill', 'ftools', 'tools']]];   /* TDS and TCS calculator and Declarations under Utilities (owner 20 Nov) */
  /* the sub-headings inside a group (accounting names; the App is English only) */
  var SUBN = { acc: 'Accounting Masters', inv: 'Inventory Masters', pay: 'Payroll Masters', dsp: 'Dispatch Masters', co: 'Company',
    vch: 'Accounting Vouchers', ivch: 'Inventory Vouchers', payv: 'Payroll Vouchers', payr: 'Payroll Reports', payst: 'Payroll Statutory', lists: 'Lists and Registers', assets: 'Assets and Loans', trade: 'Trade Registers',
    final: 'Final Accounts', books: 'Books and Registers', os: 'Outstandings', irep: 'Inventory Reports', xrep: 'Exceptions and Export',
    gst: 'GST', itax: 'TDS and Income Tax', audit: 'Audit', data: 'Data', setup: 'Configuration', tools: 'Tools' };
  var SGOF = {}; SG.forEach(function (g) { g[1].forEach(function (s) { if (typeof s === 'string') SGOF[s] = g[0]; }); });
  SGOF.st = 'masters';
  function sgName(g) { var v = window.NSApp && NSApp.data && ERPG[g === 'docs' ? 'x-docs' : g]; if (v) return v; return g === 'docs' ? NS.t('desk.sg_new') : NS.t('desk.um_' + g); }   /* the App's menu bar uses the accounting names too */
  function myUrl(part) { var ap = A(); if (ap && ap.myUrl) return ap.myUrl('#' + part);   /* the App's own data home address (a Configuration link also has the set icon) */
    var a = $('#ns-side a[data-ic=set]'); return (a ? a.href.split('#')[0] : 'https://my.niveshsahayak.in/') + '#' + part; }
  function formKey(f) { var r = FORMKEY.filter(function (x) { return x[0] === f; })[0]; return r ? r[2] || 'Alt+G ' + r[1] : ''; }
  function secKey(s) { if (CALBL[s]) return CALBL[s]; var m = SECKEY[s], fk = m && fName(s); return fk || (m && m[1] ? 'Alt+' + m[1] : m ? 'Alt+G ' + m[0] : ''); }
  /* an item of the list that is not one of the App's screens: drawn like a side link */
  /* logo polish (owner 4 Dec 2026): the emblem draws itself once per visit on the empty Dashboard, then the BIZ pill pops in */
  var DLT = Date.now();
  function dashAnim() { try { if (sessionStorage.getItem('ns-dl')) return ''; sessionStorage.setItem('ns-dl', '1'); } catch (e) { return ''; } return document.documentElement.classList.contains('bq') ? ' dl-anim' : ' dl-pop'; }   /* the loading screen just drew the emblem: only the pill pops in */
  function vItem(x) {
    var a = NS.el('a', { 'class': 'side-v', 'data-ic': x.ic || 'dot' }), key = '';
    if (x.f) { a.href = '#'; a.setAttribute('data-dform', x.f); key = formKey(x.f); if (offForm(x.f)) a.hidden = true; }
    else if (x.or) { a.href = '#'; a.setAttribute('data-oract', x.or); if (ORKEY[x.or]) key = 'Alt+G ' + ORKEY[x.or]; }   /* an Inventory Vouchers entry of the Orders screen (orders.js) */
    else if (x.my) { a.href = myUrl(x.my); a.setAttribute('data-my', x.my); if (MYKEY[x.my]) key = 'Alt+G ' + MYKEY[x.my]; }
    else if (x.fin) { a.href = '#fin/' + x.fin; a.setAttribute('data-hsec', 'fin/' + x.fin); key = secKey('fin/' + x.fin); }
    else if (x.h) { a.href = '#' + x.h; a.setAttribute('data-hsec', x.h); key = secKey(x.h); }
    else if (x.site) { var o = $('#ns-side .side-g a[data-ic="t-' + x.site + '"]'); if (!o) return null; a.href = o.href; a.setAttribute('data-ic', 't-' + x.site); if (o.getAttribute('data-port')) a.setAttribute('data-port', o.getAttribute('data-port')); a.innerHTML = o.innerHTML; a.title = (o.textContent || '').trim(); o.hidden = true; return a; }   /* listed here, not twice */
    a.innerHTML = '<span data-i18n="desk.' + x.t + '">' + esc(NS.t('desk.' + x.t)) + '</span>';
    if (key) { a.setAttribute('data-kh', key); a.title = NS.t('desk.' + x.t) + '  ·  ' + key; } else a.title = NS.t('desk.' + x.t);
    return a;
  }
  document.addEventListener('click', function (e) {
    var qn = e.target.closest && e.target.closest('[data-qnew]');   /* New party / New item open the quick add box right here, not My data */
    if (qn) { e.preventDefault(); closeDrops(); NS.quickAddNew(qn.getAttribute('data-qnew')); return; }
    var oa = e.target.closest && e.target.closest('[data-oract]');
    if (oa) { e.preventDefault(); closeDrops(); var ap = A(); if (ap && ap.orAct) (ap.whenReady || function (g) { g(); })(function () { if (ap.biz() && !$('dialog[open]')) ap.orAct(oa.getAttribute('data-oract')); }); return; }
    var a = e.target.closest && e.target.closest('[data-dform]'); if (!a) return;
    e.preventDefault(); closeDrops(); runForm(a.getAttribute('data-dform'));
  });
  NS.crumbs = function (cur) {   /* called by the App when it draws a screen: the Dashboard gets the shortcut panel */
    var on = cur === 'home' && root.classList.contains('has-hub');
    root.classList.toggle('sc-on', on);
    return on ? scPanel() + '<div class="dash-logo' + dashAnim() + '" aria-hidden="true"><span class="brand"><span class="dl-em"><img class="mk mk-l" src="/icons/mark-light-270.webp" alt=""><img class="mk mk-d" src="/icons/mark-dark-270.webp" alt=""><img class="dl-draw dl-l" src="/icons/draw-light.svg?' + DLT + '" alt=""><img class="dl-draw dl-d" src="/icons/draw-dark.svg?' + DLT + '" alt=""></span><b class="nsb"><span class="nsb-b">Biz</span></b></span></div>' : '';
  };
  /* ---- 4. the Dashboard's shortcut panel (like Busy and Evershine): the usual entries and reports with their keys ---- */
  var VIC = { sale: 'shop', pbill: 'cart', min: 'money', mout: 'send', contra: 'bank', b2jv: 'journal', exp: 'coins', challan: 'truck', credit: 'repeat', debit: 'repeat', note: 'repeat' };
  function scDefs() {   /* the standard items: [{ id, t, html }] */
    var L = [['v_newparty', 'q:party', 'people', CALBL['q:party']], ['v_newitem', 'q:item', 'box', CALBL['q:item']]].concat(
      [['sale', 'v_sale'], ['pbill', 'v_pbill'], ['min', 'v_min'], ['mout', 'v_mout'], ['contra', 'v_contra'], ['b2jv', 'v_jv'], ['exp', 'v_exp']].map(function (x) { return [x[1], x[0] === 'b2jv' ? '#b2jv' : 'f:' + x[0], VIC[x[0]] || 'doc', x[0] === 'b2jv' ? secKey('b2jv') : formKey(x[0])]; }),
      [['v_tb', '#fin/tb', 'list', CALBL['fin/tb']], ['v_bs', '#fin/bs', 'scale', CALBL['fin/bs']], ['v_pl', '#fin/pl', 'chart', CALBL['fin/pl']], ['v_ledger', '#parties', 'people', secKey('parties')], ['v_dlist', '#dlist', 'people', secKey('dlist')], ['v_clist', '#clist', 'people', secKey('clist')], ['v_dues', '#dues', 'clock', secKey('dues')], ['v_stock', '#stock', 'box', secKey('stock')], ['v_books', '#books', 'book', secKey('books')]]);
    return L.filter(function (x) {
      var h = x[1]; if (/^q:/.test(h)) return !!NS.quickAddNew; if (/^f:/.test(h)) return !offForm(h.slice(2)); if (/^#/.test(h)) { var s = h.slice(1).split('/')[0]; return s === 'fin' || /^(dlist|clist|ssum|psum|vreg|cbsum|coa)$/.test(s) || ($('#ns-side a[data-sec="' + s + '"]') && !isOff(s)); } return true;
    }).map(function (x) {
      var f = /^f:/.test(x[1]), q = /^q:/.test(x[1]);
      return { id: x[1], t: NS.t('desk.' + x[0]), html: '<a class="sc-i" href="' + (f || q ? '#' : esc(x[1])) + '"' + (f ? ' data-dform="' + x[1].slice(2) + '"' : '') + (q ? ' data-qnew="' + x[1].slice(2) + '"' : '') + ' data-ic="' + x[2] + '"><span>' + esc(NS.t('desk.' + x[0])) + '</span>' + (x[3] ? '<kbd>' + esc(x[3]) + '</kbd>' : '') + '</a>' };
    });
  }

  /* the user's own list (Customize): ids of the standard items and 'c:XX' = any screen, entry or document by its Go to code */
  var SCP = 'ns-scp';
  /* no limit (owner 27 Nov); the first ten get the Alt keys Z1-Z9, Z0, every one keeps its own Z + two-letter code; the standard ten */
  var SCMAX = Infinity, SCSTD = ['q:party', 'q:item', 'f:sale', 'f:pbill', 'f:min', 'f:mout', 'f:exp', '#fin/tb', '#parties', '#dues'];
  function scSaved() { try { var v = JSON.parse(localStorage.getItem(SCP) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } }
  function scSave(v) { try { if (v) localStorage.setItem(SCP, JSON.stringify(v)); else localStorage.removeItem(SCP); } catch (e) {} }
  function scItems() {
    var defs = scDefs(), byId = {}; defs.forEach(function (x) { byId[x.id] = x; });
    var list = scSaved(); if (!list) { var std = SCSTD.map(function (id) { return byId[id]; }).filter(Boolean); return (std.length ? std : defs).slice(0, SCMAX); }
    var reg = {}; registry().forEach(function (x) { if (x.c && !x.off) reg[x.c] = x; });
    return list.map(function (id) {
      if (byId[id]) return byId[id];
      var x = /^c:/.test(id) && reg[id.slice(2)]; if (!x) return null;
      var k = x.k || 'Alt+G ' + x.c;
      var lk = x.h && ($('#ns-side a[href="#' + x.h + '"]') || $('#ns-side a[data-hsec="' + x.h + '"]')), ic = lk && lk.getAttribute('data-ic') || (x.k && /^F|Alt\+[A-Z]$/.test(x.k) ? 'doc' : 'list');
      return { id: id, t: x.t, html: '<a class="sc-i" href="#" data-sccode="' + esc(x.c) + '" data-ic="' + esc(ic === 'dot' ? 'list' : ic) + '"><span>' + esc(x.t) + '</span><kbd>' + esc(k) + '</kbd></a>' };
    }).filter(Boolean).slice(0, SCMAX);
  }
  function scPanel() {
    return '<aside class="sc-panel" aria-label="' + esc(NS.t('desk.sc_t')) + '"><h3><span>' + esc(NS.t('desk.sc_t')) + '</span><button type="button" class="sc-cust" data-sc-cust title="Customize the shortcuts" aria-label="Customize the shortcuts">Customize</button></h3>' +
      scItems().map(function (x) { return x.html; }).join('') + '</aside>';
  }
  function scRedraw() { var o = $('.sc-panel'); if (!o) return; var t = document.createElement('div'); t.innerHTML = scPanel(); o.replaceWith(t.firstChild); }
  var scDlg = null;
  function scCustomize() {
    if (!scDlg) { scDlg = NS.el('dialog', { 'class': 'sc-dlg', 'aria-labelledby': 'sc-dlg-h' }); document.body.appendChild(scDlg); }
    var defs = scDefs(), reg = registry().filter(function (x) { return x.c && !x.off; }), name = {}, all = [];
    defs.forEach(function (x) { name[x.id] = x.t; all.push({ id: x.id, t: x.t, g: 'Common' }); });
    reg.filter(function (x) { return !defs.some(function (d) { return d.t === x.t; }); }).sort(function (a, b) { return a.t.localeCompare(b.t); })
      .forEach(function (x) { name['c:' + x.c] = x.t; all.push({ id: 'c:' + x.c, t: x.t, g: 'All screens, entries and documents' }); });
    var ids = scItems().map(function (x) { return x.id; });
    scDlg.innerHTML = '<div class="dlg-hd"><h2 id="sc-dlg-h">Customize the shortcuts</h2><button type="button" class="btn sm" data-sc-reset>Reset to the standard list</button><button type="button" class="btn sm primary" data-sc-close>Done</button></div>' +
      '<p class="soft sc-help">Tick as many shortcuts as you like for the right of the Dashboard. The first ten get the Alt keys Z1 to Z9 and Z0; every one also keeps its own Alt key code. Drag the list on the right into your order (or Alt+Up / Alt+Down). Saved at once in this browser.</p>' +
      '<div class="sc-cols"><section class="sc-all" aria-label="Every screen"><input type="search" class="sc-q" placeholder="Search every screen…" aria-label="Search every screen"><div class="sc-opts" data-sc-opts></div></section>' +
      '<section class="sc-mine" aria-label="Your shortcuts"><h3>Your shortcuts <span class="soft" data-sc-n></span></h3><ol class="sc-list" data-sc-list></ol></section></div>';
    var opts = $('[data-sc-opts]', scDlg), list = $('[data-sc-list]', scDlg), q = $('.sc-q', scDlg);
    function save() { scSave(ids.slice()); scRedraw(); $('[data-sc-n]', scDlg).textContent = '(' + ids.length + ')'; }
    function drawList(focusId) {
      list.innerHTML = ids.map(function (id, i) {
        return '<li draggable="true" tabindex="0" data-id="' + esc(id) + '"><span class="sc-grip" aria-hidden="true">⠿</span><span class="sc-t">' + esc(name[id] || id) + '</span>' +
          '<button type="button" class="btn sm" data-sc-top' + (i ? '' : ' disabled') + ' title="Move to the top">Top</button><button type="button" class="btn sm sc-x" data-sc-rm title="Remove" aria-label="Remove ' + esc(name[id] || id) + '">×</button></li>';
      }).join('');
      $('[data-sc-n]', scDlg).textContent = '(' + ids.length + ')';
      if (focusId) { var f = $('li[data-id="' + focusId.replace(/"/g, '') + '"]', list); if (f) f.focus(); }
    }
    function drawOpts() {
      var w = q.value.trim().toLowerCase(), g0 = '';
      opts.innerHTML = all.filter(function (x) { return !w || x.t.toLowerCase().indexOf(w) >= 0; }).map(function (x) {
        var h = x.g !== g0 ? '<p class="sc-g">' + esc(x.g) + '</p>' : ''; g0 = x.g;
        return h + '<label class="chk sc-o"><input type="checkbox" data-sc-pick="' + esc(x.id) + '"' + (ids.indexOf(x.id) >= 0 ? ' checked' : '') + '> ' + esc(x.t) + '</label>';
      }).join('') || '<p class="soft">Nothing found.</p>';
    }
    function tick(id, on) { var k = $('[data-sc-pick="' + id.replace(/"/g, '') + '"]', opts); if (k) k.checked = on; }
    function move(from, to, focusId) { if (to < 0 || to >= ids.length || from === to) return; ids.splice(to, 0, ids.splice(from, 1)[0]); save(); drawList(focusId); }
    drawList(); drawOpts();
    q.addEventListener('input', drawOpts);
    opts.addEventListener('change', function (e) {
      var k = e.target.closest('[data-sc-pick]'); if (!k) return; var id = k.getAttribute('data-sc-pick'), at = ids.indexOf(id);
      if (k.checked && at < 0) ids.push(id); else if (!k.checked && at >= 0) ids.splice(at, 1);
      save(); drawList();
    });
    scDlg.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-sc-close')) { scDlg.close(); return; }
      if (b.hasAttribute('data-sc-reset')) { scSave(null); scRedraw(); ids = scItems().map(function (x) { return x.id; }); drawList(); drawOpts(); return; }
      var li = b.closest('li'); if (!li) return; var id = li.getAttribute('data-id'), i = ids.indexOf(id);
      if (b.hasAttribute('data-sc-top')) move(i, 0, id);
      else if (b.hasAttribute('data-sc-rm')) { ids.splice(i, 1); save(); drawList(); tick(id, false); }
    };
    /* drag and drop: the row shows where it will land */
    var dragId = null;
    list.ondragstart = function (e) { var li = e.target.closest('li'); if (!li) return; dragId = li.getAttribute('data-id'); li.classList.add('sc-drag'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); } catch (er) {} };
    list.ondragover = function (e) {
      if (!dragId) return; e.preventDefault(); var li = e.target.closest('li'); $$('.sc-over-a,.sc-over-b', list).forEach(function (x) { x.classList.remove('sc-over-a', 'sc-over-b'); });
      if (li && li.getAttribute('data-id') !== dragId) { var r = li.getBoundingClientRect(); li.classList.add(e.clientY < r.top + r.height / 2 ? 'sc-over-a' : 'sc-over-b'); }
    };
    list.ondrop = function (e) {
      e.preventDefault(); var li = e.target.closest('li'); if (!dragId || !li) return;
      var from = ids.indexOf(dragId), r = li.getBoundingClientRect(), to = ids.indexOf(li.getAttribute('data-id')) + (e.clientY < r.top + r.height / 2 ? 0 : 1);
      if (from < to) to--; var id = dragId; dragId = null; move(from, to, id); drawList(id);
    };
    list.ondragend = function () { dragId = null; $$('.sc-drag,.sc-over-a,.sc-over-b', list).forEach(function (x) { x.classList.remove('sc-drag', 'sc-over-a', 'sc-over-b'); }); };
    list.onkeydown = function (e) {
      var li = e.target.closest('li'); if (!li || e.target !== li) return; var id = li.getAttribute('data-id'), i = ids.indexOf(id);
      if (e.altKey && e.key === 'ArrowUp') { e.preventDefault(); move(i, i - 1, id); }
      else if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); move(i, i + 1, id); }
      else if (e.key === 'ArrowUp' && li.previousElementSibling) { e.preventDefault(); li.previousElementSibling.focus(); }
      else if (e.key === 'ArrowDown' && li.nextElementSibling) { e.preventDefault(); li.nextElementSibling.focus(); }
      else if (e.key === 'Delete') { e.preventDefault(); ids.splice(i, 1); save(); drawList(ids[i] || ids[i - 1]); tick(id, false); }
    };
    if (!scDlg.open) scDlg.showModal();
    q.focus();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-sc-cust], [data-sccode]'); if (!c) return;
    e.preventDefault();
    if (c.hasAttribute('data-sc-cust')) { scCustomize(); return; }
    var x = registry().filter(function (r) { return r.c === c.getAttribute('data-sccode'); })[0]; if (x) x.run();
  });
  /* ---- 2 + 3. the menu bar (Masters ▾ Transactions ▾ ...) and the voucher toolbar, App only, on computers ---- */
  var mbar = null;
  function closeDrops() { $$('.mb-drop').forEach(function (d) { d.remove(); }); $$('.mb-m[aria-expanded="true"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function menuBar() {
    if (mbar || !$('#app .hub-nav, #app [data-pane]')) return;
    var main = $('#main'); if (!main) return;
    mbar = NS.el('div', { 'class': 'mbar', role: 'menubar' });
    var menus = SG.filter(function (g) { return g[0] !== 'top'; }).map(function (g) { return g[0]; });
    menus.splice(2, 0, 'docs');
    mbar.innerHTML = '<div class="mb-menus">' + menus.map(function (k) { return '<button type="button" class="mb-m" role="menuitem" aria-haspopup="true" aria-expanded="false" data-mb="' + k + '"><span data-i18n="' + (k === 'docs' ? 'desk.sg_new' : 'desk.um_' + k) + '">' + esc(sgName(k)) + '</span> ▾</button>'; }).join('') + '</div>' +
      '<div class="mb-tools" role="toolbar" aria-label="' + esc(NS.t('desk.tb_t')) + '">' + [['sale', 'tb_sale'], ['pbill', 'tb_pur'], ['min', 'tb_rec'], ['mout', 'tb_pay'], ['contra', 'tb_contra'], ['#b2jv', 'tb_jv'], ['exp', 'tb_exp'], ['@challan', 'tb_challan'], ['@credit-note', 'tb_cn'], ['@debit-note', 'tb_dn']].map(function (t) {
        var w = t[0], key = w.charAt(0) === '#' ? secKey(w.slice(1)) : w.charAt(0) === '@' ? fName(w.slice(1)) || (DOCKEY[w.slice(1)] ? (DOCKEY[w.slice(1)][1] ? 'Alt+' + DOCKEY[w.slice(1)][1] : 'Alt+G ' + DOCKEY[w.slice(1)][0]) : '') : formKey(w);
        if (w.charAt(0) === '@' ? isOff(w.slice(1)) : w.charAt(0) === '#' ? isOff(w.slice(1)) : offForm(w)) return '';
        return '<button type="button" class="mb-t" data-mbt="' + esc(w) + '" data-ic="' + (VIC[w.replace(/^[#@]/, '').replace(/-note$/, '')] || (/note/.test(w) ? 'repeat' : 'doc')) + '" title="' + esc(NS.t('desk.' + t[1]) + (key ? '  ·  ' + key : '')) + '"><span data-i18n="desk.' + t[1] + '">' + esc(NS.t('desk.' + t[1])) + '</span>' + (key ? '<kbd>' + esc(key.replace('Alt+G ', '')) + '</kbd>' : '') + '</button>';
      }).join('') + '</div>';
    var ap0 = $('#app', main); while (ap0 && ap0.parentNode !== main) ap0 = ap0.parentNode; main.insertBefore(mbar, ap0 || main.firstChild);   /* the App screen may sit deeper on a tool page (cheque, fees) */ root.classList.add('mb-on');
    var setH = function () { root.style.setProperty('--mb-h', (mbar.offsetHeight || 0) + 'px'); }; setH(); window.addEventListener('resize', setH);
    mbar.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mbt]');
      if (t) { var w = t.getAttribute('data-mbt'); closeDrops(); if (w.charAt(0) === '#') goSec(w.slice(1)); else if (w.charAt(0) === '@') newDoc(w.slice(1)); else runForm(w); return; }
      var b = e.target.closest('[data-mb]'); if (!b) return;
      var was = b.getAttribute('aria-expanded') === 'true'; closeDrops(); if (was) return;
      var k = b.getAttribute('data-mb'), src = k === 'docs' ? $('.side-g[data-g="docs"] .sg-b', side) : $('.sg[data-sg="' + k + '"] .sg-b', side);
      var d = NS.el('div', { 'class': 'mb-drop', role: 'menu' });
      if (src) $$(':scope > a:not([hidden])', src).forEach(function (a) { var sb = a.getAttribute('data-sub'); if (sb && d.lastSub !== sb) { d.lastSub = sb; var hh = $(':scope > .sg-sub[data-sub="' + sb + '"]', src); if (hh) d.appendChild(NS.el('div', { 'class': 'mb-sub', role: 'presentation' }, esc(hh.textContent))); } var c = a.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('aria-current'); c.setAttribute('role', 'menuitem'); c.classList.remove('on'); var kh = a.getAttribute('data-kh'); if (kh) c.insertAdjacentHTML('beforeend', '<kbd>' + esc(kh) + '</kbd>'); d.appendChild(c); });
      if (!d.children.length) return;
      var pk = pinned().map(function (x) { return x.k; });
      if (src) $$(':scope > a:not([hidden])', src).forEach(function (a, i) { var k = linkKey(a), c = $$('a', d)[i]; if (!k || !c) return;   /* pin it to the left (owner 19 Nov 2026) */
        c.insertAdjacentHTML('beforeend', '<button type="button" class="mb-pin' + (pk.indexOf(k) >= 0 ? ' on' : '') + '" data-pin="' + esc(k) + '" title="Pin to the left" aria-label="Pin ' + esc((a.textContent || '').trim()) + ' to the left"></button>'); });
      /* Busy: Add / Modify / List under each voucher. The item is Add; Modify and List are small buttons on its line */
      var VLIST = { sale: 'sales', pbill: 'buy', pret: 'buy', exp: 'buy', min: 'money', mout: 'money', contra: 'books' };
      $$('a[data-dform]', d).forEach(function (c) { var f = c.getAttribute('data-dform'); if (!VLIST[f]) return;
        c.insertAdjacentHTML('beforeend', '<span class="mb-aml"><button type="button" data-vmod="' + f + '" title="Modify: open the last saved one">Modify</button><button type="button" data-vlist="' + VLIST[f] + '" title="List of saved ones">List</button></span>'); });
      d.addEventListener('click', function (ev) { var ml = ev.target.closest('[data-vmod],[data-vlist]'); if (!ml) return; ev.preventDefault(); ev.stopPropagation(); closeDrops();
        var ap = A(); if (ml.hasAttribute('data-vlist')) { location.hash = ml.getAttribute('data-vlist'); return; }
        if (ap && ap.vtModify) (ap.whenReady || function (g) { g(); })(function () { ap.vtModify(ml.getAttribute('data-vmod')); }); }, true);
      d.addEventListener('click', function (ev) { var pb = ev.target.closest('.mb-pin'); if (!pb) return; ev.preventDefault(); ev.stopPropagation();
        var a0 = pb.closest('a'), t0 = a0 ? ((a0.querySelector('span') || a0).textContent || '').trim() : ''; togglePin(pb.getAttribute('data-pin'), t0); pb.classList.toggle('on'); }, true);
      b.setAttribute('aria-expanded', 'true'); b.parentNode.appendChild(d);
      d.style.insetInlineStart = (b.offsetLeft) + 'px';
      var first = $('a', d); if (first) first.focus();
    });
    mbar.addEventListener('keydown', function (e) {
      var d = $('.mb-drop', mbar); if (!d) return;
      var items = $$('a', d), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var b = $('.mb-m[aria-expanded="true"]', mbar); closeDrops(); if (b) b.focus(); }
    });
    mbar.addEventListener('click', function (e) { if (e.target.closest('.mb-drop a')) setTimeout(closeDrops, 0); }, true);
    document.addEventListener('click', function (e) { if (!e.target.closest('.mbar')) closeDrops(); });
    window.addEventListener('hashchange', closeDrops);
  }
  function sgFolded() { try { return JSON.parse(localStorage.getItem('ns-sg') || '{}') || {}; } catch (e) { return {}; } }
  /* Inside the App the side menu's other parts (document makers, more tools, Your software, pages) fold the same way and start
     folded, sit below the App's own groups, and leave out every tool that is already an App screen (Cash book = Cash and bank,
     Cheques, Khata...), so nothing shows twice. The makers' heading reads "Make a new document" (Billing makes an invoice; Sales lists them). */
  /* the document makers and the more tools in A to Z order of the names on screen (owner 2026-11-18) */
  var abcCol = {};
  function abcSort(box) {
    var L = (NS.lang && NS.lang()) || 'en', col = abcCol[L] || (abcCol[L] = new Intl.Collator(L, { sensitivity: 'base' })), cmp = function (x, y) { return col.compare((x.textContent || '').trim(), (y.textContent || '').trim()); };   /* one collator per language: localeCompare with options built a new one for every comparison */
    var links = $$(':scope > a', box), subs = $$(':scope > .sg-sub', box), put = function (x) { box.appendChild(x); };
    if (!subs.length) { links.sort(cmp).forEach(put); return; }
    links.filter(function (a) { return !a.getAttribute('data-sub'); }).sort(cmp).forEach(put);   /* the group's own first line (All Masters) stays on top */
    subs.forEach(function (h) {
      var mine = links.filter(function (a) { return a.getAttribute('data-sub') === h.getAttribute('data-sub'); }).sort(cmp);
      box.appendChild(h); mine.forEach(put);
      h.hidden = !mine.some(function (a) { return !a.hidden && getComputedStyle(a).display !== 'none'; });
    });
  }
  function foldOthers() {
    var map = (window.NS_CFG && NS_CFG.inapp) || {}, door = {};
    Object.keys(map).forEach(function (k) { var v = map[k] || []; if (/^#/.test(String(v[2] || ''))) { door[k] = 1; if (v[1]) door[':' + v[1]] = 1; } });
    var fold = sgFolded(), order = ['docs', 'more', 'app'];
    $$('.side-g:not(.side-own)', side).forEach(function (g) {
      var id = g.getAttribute('data-g') || 'x', h = $('.side-h', g); if (!h || g.hasAttribute('data-sgx')) return;
      g.setAttribute('data-sgx', '');
      $$('a', g).forEach(function (a) {
        var host = '', port = a.getAttribute('data-port');
        try { host = new URL(a.href, location.href).hostname.split('.')[0]; } catch (e) {}
        if (door[host] || (port && door[':' + port])) a.hidden = true;
      });
      if (id === 'docs') { var sp = $('span', h); if (sp && !sp.hasAttribute('data-erp')) { sp.setAttribute('data-i18n', 'desk.sg_new'); sp.textContent = NS.t('desk.sg_new'); } }
      var b = NS.el('button', { type: 'button', 'class': 'sg-h', 'aria-expanded': 'true' }); b.innerHTML = h.innerHTML; h.replaceWith(b);
      var box = NS.el('div', { 'class': 'sg-b' }); while (b.nextSibling) box.appendChild(b.nextSibling); g.appendChild(box);
      g.classList.add('sg'); g.setAttribute('data-sg', 'x-' + id);
      var shut = fold['x-' + id] !== false; g.classList.toggle('shut', shut); b.setAttribute('aria-expanded', String(!shut));
      b.addEventListener('click', function () { var f = sgFolded(), sh = !g.classList.contains('shut'); g.classList.toggle('shut', sh); b.setAttribute('aria-expanded', String(!sh)); f['x-' + id] = sh; try { localStorage.setItem('ns-sg', JSON.stringify(f)); } catch (e) {} });
      if (!$$('.sg-b a:not([hidden])', g).length) g.hidden = true;
      if (id === 'docs' || id === 'more') { abcSort(box); document.addEventListener('ns-lang', function () { setTimeout(function () { abcSort(box); }, 50); }); }
    });
    /* order below the App: makers, more tools, then Your software, then any other part */
    var parts = $$('.side-g[data-sgx]', side).sort(function (x, y) { var a = order.indexOf(x.getAttribute('data-g')), c = order.indexOf(y.getAttribute('data-g')); return (a < 0 ? 9 : a) - (c < 0 ? 9 : c); });
    parts.forEach(function (g) { side.appendChild(g); });
    var tr = $('.sg[data-sg="trans"]', side), dg = $('.side-g[data-g="docs"]', side); if (tr && dg) tr.parentNode.insertBefore(dg, tr.nextSibling);
    menuBar();
  }

  /* ---------- accounting names in the App's menus (owner 2026-11-19: "rename them to fit a real ERP accounting software"). The App is English
     only, so the menu words are set here by what each link opens (section, form, maker), not through the language packs; the standalone
     sites keep their own names. Keys and Alt+G codes do not change. ---------- */
  var ERPN = {
    'h:masters': 'All Masters', 'h:masters/led': 'Ledgers', 'h:masters/bank': 'Bank Accounts', 'h:masters/biz': 'Companies', 'h:masters/grp': 'Account Groups',
    'h:masters/item': 'Stock Items', 'h:masters/igrp': 'Stock Groups', 'h:masters/unit': 'Units of Measure', 'h:masters/trn': 'Transporters', 'h:masters/veh': 'Vehicles',
    'h:masters/vt': 'Voucher Types', 'h:coa': 'Chart of Accounts', 's:parties': 'Party Accounts', 's:b2gd': 'Godowns and Stock Transfer', 's:stf': 'Employees and Payroll',
    's:b2sman': 'Salesmen and Agents', 's:stf': 'Salary Register', 'f:ob': 'Opening Balances', 's:trust': 'Donors and Members', 's:fees': 'Students and Fees', 's:warr': 'Warranty and Service Register',
    'f:sale': 'Sales Voucher', 'f:pbill': 'Purchase Voucher', 'f:min': 'Receipt Voucher', 'f:mout': 'Payment Voucher', 'f:contra': 'Contra Voucher', 'f:exp': 'Expense Voucher',
    'f:pret': 'Purchase Return', 's:b2jv': 'Journal Vouchers', 's:capl': 'Capital and Loans', 's:chq': 'Cheque Register', 's:b2fa': 'Fixed Asset Register',
    's:b2job': 'Job Work (In and Out)', 's:b2make': 'Manufacturing Journal', 's:money': 'Receipts and Payments List', 's:buy': 'Purchases and Expenses List',
    's:sales': 'Sales List', 's:repeat': 'Recurring Vouchers', 's:khata': 'Khata (Party Book)', 's:preg': 'Purchase Book',
    'k:nav.billing': 'Tax Invoice', 'k:nav.cashmemo': 'Cash Memo', 'k:nav.challan': 'Delivery Challan', 'k:nav.note': 'Credit Note', 'k:nav.dnote': 'Debit Note',
    'k:nav.petty': 'Petty Cash Book', 'k:nav.proforma': 'Proforma Invoice', 'k:nav.po': 'Purchase Order', 'k:nav.quote': 'Quotation and Estimate',
    'k:nav.receipt': 'Money Receipt (print)', 'k:nav.rent': 'Rent Receipt', 'k:nav.salary': 'Salary Slip', 'k:nav.so': 'Sales Order', 'k:nav.self': 'Self Invoice (RCM)',
    'k:nav.voucher': 'Payment Voucher (print)',
    'k:desk.v_bs': 'Balance Sheet', 'k:desk.v_pl': 'Profit and Loss A/c', 'k:desk.v_tb': 'Trial Balance', 'h:os': 'Bills Outstanding', 's:books': 'Day Book, Cash and Bank Books',
    'h:cbsum': 'Cash and Bank Summary', 'h:clist': 'Sundry Creditors', 'h:dlist': 'Sundry Debtors', 's:dues': 'Outstandings (Receivable and Payable)', 's:fin': 'Final Accounts',
    's:grp': 'Group Summary', 's:msme': 'MSME Payables (45 days)', 's:b2profit': 'Bill-wise Gross Profit', 's:reports': 'Export Reports to Excel', 'h:ssum': 'Sales Register',
    'h:psum': 'Purchase Register', 'h:exc': 'Exception Reports', 'h:vreg': 'Voucher Registers',
    's:cacom': 'Auditor Comments', 'k:nav.cmp08': 'CMP-08 Statement', 'k:nav.gstr1': 'GSTR-1 Return', 'k:nav.gstr2b': 'GSTR-2B Reconciliation', 'k:nav.gstr3b': 'GSTR-3B Return',
    's:itx': 'Income Tax Computation', 's:limits': 'Statutory Limits', 's:acx': 'Other Income and Tax Payments', 'k:nav.tds': 'TDS and TCS Calculator',
    's:features': 'Feature Settings', 's:tools': 'All Tools', 'k:desk.v_backup': 'Backup and Restore', 's:bimp': 'Bank Statement Import', 's:mig': 'Bring Data from Other Software', 's:mkimp': 'Marketplace and Payment Reports', 's:msg': 'Messages (SMS and WhatsApp)', 's:pd': 'Print Designs', 's:env': 'Envelope Printing', 's:lh': 'Letterhead Maker', 'h:mprint': 'Print Many Vouchers',
    'k:desk.v_settings': 'Company Settings', 's:packs': 'Trade Packs', 's:b2year': 'Year-End Closing'
  };
  var ERPG = { trans: 'Transactions (Vouchers)', reports: 'Display and Reports', tax: 'Statutory (GST and Tax)', 'x-docs': 'Other Documents' };
  function erpKey(a) { var s = a.querySelector('span'), k = s && s.getAttribute('data-i18n'); return a.getAttribute('data-hsec') ? 'h:' + a.getAttribute('data-hsec') : a.getAttribute('data-dform') ? 'f:' + a.getAttribute('data-dform') : a.getAttribute('data-sec') ? 's:' + a.getAttribute('data-sec') : k ? 'k:' + k : ''; }
  function erpNames(box) {
    if (!(window.NSApp && NSApp.data)) return;   /* the App only */
    $$('.sg-b > a, .side-g a', box).forEach(function (a) {
      var v = ERPN[erpKey(a)], s = a.querySelector('span'); if (!v || !s || s.textContent === v) return;
      s.removeAttribute('data-i18n'); s.setAttribute('data-erp', '1'); s.textContent = v; var kh = a.getAttribute('data-kh'); a.title = v + (kh ? '  ·  ' + kh : '');
    });
    $$('.sg[data-sg]', box).forEach(function (g) { var v = ERPG[g.getAttribute('data-sg')], h = $('.sg-h span', g); if (v && h && h.textContent !== v) { h.removeAttribute('data-i18n'); h.setAttribute('data-erp', '1'); h.textContent = v; } });
  }

  /* screen and voucher headings use the same accounting names as the menus (owner 2026-11-19: "rename the screen headings too").
     The old words are swapped at the start of each heading of the App's screens and entry boxes, so the screens' own code stays as it is. */
  var ERPH = [['Other income and taxes', 'Other Income and Tax Payments'], ['Fixed assets', 'Fixed Asset Register'], ['Godowns and stock transfer', 'Godowns and Stock Transfer'],
    ['Job work', 'Job Work (In and Out)'], ['Journal entries', 'Journal Vouchers'], ['Production', 'Manufacturing Journal'], ['Profit report', 'Bill-wise Gross Profit'],
    ['Salesmen', 'Salesmen and Agents'], ['Year end', 'Year-End Closing'], ['Bank statement import', 'Bank Statement Import'], ['Cash and bank books', 'Day Book, Cash and Bank Books'],
    ['Purchases and expenses', 'Purchases and Expenses List'], ['CA comments', 'Auditor Comments'], ['Cash and bank summary', 'Cash and Bank Summary'], ['Cheques', 'Cheque Register'],
    ['Creditors list', 'Sundry Creditors'], ['Debtors list', 'Sundry Debtors'], ['Dues', 'Outstandings (Receivable and Payable)'], ['Things to check', 'Exception Reports'],
    ['Cash and bank transfer', 'Contra Voucher'], ['Expense', 'Expense Voucher'], ['Money received', 'Receipt Voucher'], ['Money paid', 'Payment Voucher'], ['Opening balance', 'Opening Balance'],
    ['Purchase bill', 'Purchase Voucher'], ['Purchase return', 'Purchase Return'], ['Sale bill', 'Sales Voucher'], ['Additional features', 'Feature Settings'], ['Student fees', 'Students and Fees'],
    ['Balance sheet', 'Balance Sheet'], ['Profit and loss', 'Profit and Loss A/c'], ['Trial balance', 'Trial Balance'], ['Group reports', 'Group Summary'], ['Income tax planner', 'Income Tax Computation'],
    ['Limits helper', 'Statutory Limits'], ['Money in and out', 'Receipts and Payments List'], ['Print many vouchers', 'Print Many Vouchers'], ['MSME payables', 'MSME Payables (45 days)'],
    ['Parties', 'Party Accounts'], ['Purchase summary', 'Purchase Register'], ['Sales summary', 'Sales Register'], ['Repeating bills', 'Recurring Vouchers'], ['Reports to Excel', 'Export Reports to Excel'],
    ['Sales', 'Sales List'], ['Employee salary and loans', 'Employees and Payroll'], ['Staff, salary and loans', 'Employees and Payroll'], ['All tools by job', 'All Tools'], ['Donations and members', 'Donors and Members'], ['Voucher registers', 'Voucher Registers'],
    ['Warranty and service due', 'Warranty and Service Register'], ['Bill-wise outstanding', 'Bills Outstanding'], ['Capital and loans', 'Capital and Loans'], ['Journal entry', 'Journal Voucher'],
    ['Delivery challan', 'Delivery Challan'], ['Credit note', 'Credit Note'], ['Debit note', 'Debit Note'], ['Cash memo', 'Cash Memo'], ['Sales order', 'Sales Order'], ['Purchase order', 'Purchase Order'],
    ['Proforma invoice', 'Proforma Invoice'], ['Self invoice', 'Self Invoice (RCM)'], ['Export invoice', 'Export Invoice']]
    .sort(function (a, b) { return b[0].length - a[0].length; });   /* longest first: "Sales summary" before "Sales" */
  function erpHead(h) {
    var n = h.firstChild; while (n && !(n.nodeType === 3 && n.nodeValue.trim()) && !(n.nodeType === 1 && n.tagName === 'SPAN' && n.textContent.trim())) n = n.nextSibling;
    if (!n) return; var t = n.nodeType === 3 ? n.nodeValue : n.textContent, lead = t.match(/^\s*/)[0], tt = t.slice(lead.length);
    if (ERPH.some(function (x) { return tt.indexOf(x[1]) === 0 && (tt.length === x[1].length || /^[\s·:(\d?]/.test(tt.slice(x[1].length))); })) return;   /* already an accounting name ("Sales Voucher" is not "Sales" + Voucher) */
    for (var i = 0; i < ERPH.length; i++) { var o = ERPH[i][0]; if (tt === o || tt.indexOf(o) === 0 && /^[\s·:(\d]/.test(tt.slice(o.length))) { if (tt.indexOf(ERPH[i][1]) === 0) return; var v = lead + ERPH[i][1] + tt.slice(o.length); if (n.nodeType === 3) n.nodeValue = v; else n.textContent = v; return; } }
  }
  var erpQ = false;
  function erpHeads() { erpQ = false; $$('[data-pane] h2, dialog[open] .dlg-hd h2, dialog[open] .dlg-h h2, dialog[open] > h2, #app-form h2').forEach(erpHead); }
  if (window.NSApp && NSApp.data) new MutationObserver(function () { if (!erpQ) { erpQ = true; setTimeout(erpHeads, 20); } }).observe(document.body, { childList: true, subtree: true });


  /* ---------- the Gateway on the left (owner 19 Nov 2026): company, Dashboard / My day / Chart of Accounts, Recently opened, Pinned ---------- */
  var PINK = 'ns-pins', RECK = 'ns-recent', KEYATTR = ['data-sec', 'data-hsec', 'data-dform', 'data-oract', 'data-my', 'data-qnew'];
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function linkKey(a) {
    for (var i = 0; i < KEYATTR.length; i++) if (a.hasAttribute(KEYATTR[i])) return KEYATTR[i] + '=' + a.getAttribute(KEYATTR[i]);
    var ic = a.getAttribute('data-ic'); return /^[td]-/.test(ic || '') ? 'data-ic=' + ic : '';
  }
  function linkByKey(k) { var p = k.split('='); return p[1] ? $('#ns-side a[' + p[0] + '="' + p.slice(1).join('=') + '"]:not(.gw-row)') : null; }
  function recIc(h) { var s = String(h || '').split('/')[0]; return { st: 'people', acl: 'book', do: 'doc', gsum: 'layers', fin: 'scale', masters: 'set', stf: 'people', os: 'clock' }[s] || 'list'; }
  function gwClone(a, extra) {
    var c = a.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('aria-current'); c.classList.remove('on'); c.classList.add('gw-row'); c.hidden = false;
    if (extra) c.insertAdjacentHTML('beforeend', extra); return c;
  }
  function gwBig() { return !!(window.matchMedia && matchMedia('(min-width: 901px)').matches) && root.classList.contains('mb-on'); }
  function pinned() { return lsGet(PINK); }
  function togglePin(k, t) {
    var L = pinned(), at = L.map(function (x) { return x.k; }).indexOf(k);
    if (at >= 0) L.splice(at, 1); else L.push({ k: k, t: t });
    lsSet(PINK, L.slice(0, 12)); gateway();
    NS.toast(at >= 0 ? 'Unpinned: ' + t : 'Pinned: ' + t);
  }
  /* screens used: kept per hash change (the Dashboard, My day and Chart of Accounts are on top anyway) */
  function noteScreen() {
    var h = location.hash.replace(/^#/, ''); if (!h || /^(home|day|coa)$/.test(h) || /^do\/(my|page|web)\b/.test(h)) return;
    setTimeout(function () {
      var a = $('#ns-side a[href="#' + h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + h + '"]:not(.gw-row)') || $('#ns-side a[data-sec="' + h.split('/')[0] + '"]:not(.gw-row)');
      var ph = (($('[data-pane]:not([hidden]) h2') || {}).textContent || '').replace(/\?$/, '').trim();
      var t = /^ftools\/./.test(h) && ph ? ph : a ? (a.textContent || '').trim() : ph;   /* a free tool or branch is listed by its own name (25 Nov) */
      if (!t) return;
      var L = lsGet(RECK).filter(function (x) { return x.h !== h && x.t !== t.slice(0, 60); });   /* one line per name, never three the same */ L.unshift({ h: h, t: t.slice(0, 60) }); lsSet(RECK, L.slice(0, 8)); gateway();
    }, 700);
  }
  function gateway() {
    var app = A(), hub = $('#ns-side .sg-top'); if (!app || !app.biz || !hub) return;
    var box = $('#gw-box'); if (!box) { box = NS.el('div', { id: 'gw-box', 'class': 'gw' }); hub.parentNode.insertBefore(box, hub); var after = NS.el('div', { id: 'gw-after', 'class': 'gw' }); hub.parentNode.insertBefore(after, hub.nextSibling); }
    if (!app.biz()) return;   /* data not read yet: keep what is there; app.js calls this again after every load */
    var after2 = $('#gw-after'), b = app.biz() || {}, D = app.mine ? app.mine() : [], p = NS.period ? NS.period() : null;
    if (!gwBig()) { box.innerHTML = ''; after2.innerHTML = ''; return; }
    var last = D.reduce(function (m, d) { return d && d.date && !d.cancelled && d.date > m ? d.date : m; }, '');
    var fy = p && p.from ? NS.fy(p.from) : NS.fy(NS.today());
    /* drawn again only when something in it changed: redrawing the same left panel after every screen change made it flicker (owner 19 Nov) */
    var boxH = '<div class="gw-co"><b>' + esc(b.name || '') + '</b>' + (b.gstin ? '<small>GSTIN ' + esc(b.gstin) + '</small>' : '') +
      '<p><span>Financial year</span><b>' + esc(fy) + '</b></p>' +
      '<p><span>Period</span><button type="button" class="linkish" data-gw-per>' + esc(p ? NS.fmtDate(p.from) + ' – ' + NS.fmtDate(p.to) : fy) + '</button></p>' +
      (last ? '<p><span>Last entry</span><b>' + esc(NS.fmtDate(last)) + '</b></p>' : '') + '</div>';
    /* Recently opened: the last screens used, then the entries saved last (newest first), six in all */
    var rec = lsGet(RECK).slice(0, 4), rows = [];
    rec.forEach(function (x) { var a = $('#ns-side a[href="#' + x.h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + x.h + '"]:not(.gw-row)'); var c = a ? gwClone(a) : NS.el('a', { href: '#' + x.h, 'class': 'side-v gw-row', 'data-ic': recIc(x.h) }, '<span>' + esc(x.t) + '</span>'); if (!a) c.title = x.t; rows.push(c); });
    D.filter(function (d) { return d && d.no && d.id && !d.cancelled && d.type !== 'ob'; }).sort(function (x, y) { return (y.updated || y.created || 0) - (x.updated || x.created || 0); }).slice(0, 6 - rows.length).forEach(function (d) {
      var party = d.buyer && d.buyer.name || d.party || '', amt = app.amountOf ? app.amountOf(d) : d.total;
      var c = NS.el('a', { href: '#', 'class': 'side-v gw-row gw-doc', 'data-ic': 'doc', 'data-gwdoc': d.id, title: (app.docName ? app.docName(d) : d.type) + ' ' + d.no },
        '<span>' + esc((app.docName ? app.docName(d) : d.type) + ' ' + d.no) + (party || amt ? '<small>' + esc(party) + (party && amt ? ' · ' : '') + (amt ? esc(NS.money ? NS.money(amt) : String(amt)) : '') + '</small>' : '') + '</span>');
      rows.push(c);
    });
    if (box._h !== boxH) { box.innerHTML = boxH; box._h = boxH; }
    var A2 = after2; after2 = document.createElement('div');
    after2.innerHTML = rows.length ? '<div class="gw-h">Recently opened</div>' : '';
    rows.forEach(function (c) { after2.appendChild(c); });
    var pins = pinned().map(function (x) { var a = linkByKey(x.k); return a ? gwClone(a, '<button type="button" class="gw-unpin" data-gw-unpin="' + esc(x.k) + '" title="Unpin" aria-label="Unpin ' + esc(x.t) + '"></button>') : null; }).filter(Boolean);
    if (pins.length) { after2.insertAdjacentHTML('beforeend', '<div class="gw-h">Pinned</div>'); pins.forEach(function (c) { after2.appendChild(c); }); }
    else after2.insertAdjacentHTML('beforeend', '<div class="gw-h">Pinned</div><p class="gw-hint">Point at any item in the top menu and press its pin to keep it here.</p>');
    if (A2.innerHTML !== after2.innerHTML) A2.replaceChildren.apply(A2, [].slice.call(after2.childNodes));
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-gw-unpin],[data-gw-per],[data-gwdoc]'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (t.hasAttribute('data-gw-unpin')) { var k = t.getAttribute('data-gw-unpin'); togglePin(k, (pinned().filter(function (x) { return x.k === k; })[0] || {}).t || ''); }
    else if (t.hasAttribute('data-gw-per')) { if (NS.periodBox) NS.periodBox(); }
    else { var ap = A(); if (ap && ap.viewDoc) ap.viewDoc(t.getAttribute('data-gwdoc')); }
  }, true);
  window.addEventListener('hashchange', noteScreen);
  var gwT = 0, gwSoon = function () { clearTimeout(gwT); gwT = setTimeout(gateway, 250); };
  document.addEventListener('ns-saved', gwSoon); document.addEventListener('ns-data', gwSoon); window.addEventListener('resize', gwSoon);
  NS.gateway = gateway;

  /* ---------- where you are, in the status bar (Busy: 'Transactions -> Sales') ---------- */
  function sbPath() {
    var sb = $('[data-sbar] .s-l'); if (!sb || !A() || !A().biz) return;
    var el = $('[data-s-path]', sb); if (!el) { el = NS.el('span', { 'class': 's-path', 'data-s-path': '' }); var fy = $('[data-s-fy]', sb); if (fy && fy.parentNode) fy.parentNode.insertBefore(el, fy.nextSibling); else sb.appendChild(el); }
    var f = $('#app-form[open]'), out = [];
    var h = location.hash.replace(/^#/, ''), a = h ? ($('#ns-side a[href="#' + h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + h + '"]:not(.gw-row)') || $('#ns-side a[data-sec="' + h.split('/')[0] + '"]:not(.gw-row)')) : null;
    if (f) { var t = (($('h2', f) || {}).textContent || '').split(' · ')[0].trim(); var fa = $('#ns-side a[data-dform="' + f.getAttribute('data-kind') + '"]:not(.gw-row)'); out = [fa ? grpOf(fa) : 'Transactions (Vouchers)', subOf(fa), t]; }
    else if (!h || h === 'home' || $('#ns-side a[data-sec="home"][aria-current="page"]')) out = ['Gateway'];
    else if (a) out = [grpOf(a), subOf(a), (a.textContent || '').trim().split('\n')[0]];
    else { var h2 = $('[data-pane]:not([hidden]) h2'), t2 = h2 ? [].slice.call(h2.childNodes).filter(function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join(' ').replace(/\?$/, '').trim() : ''; out = t2 ? [t2] : []; }   /* the heading's own words, not its buttons */
    el.textContent = out.filter(Boolean).join(' › ');
  }
  function grpOf(a) { var g = a && a.closest('.sg'); if (!g) return ''; var k = g.getAttribute('data-sg'); return k === 'top' ? '' : sgName(k); }
  function subOf(a) { var k = a && a.getAttribute('data-sub'); return k && SUBN[k] || ''; }
  window.addEventListener('hashchange', function () { setTimeout(sbPath, 300); });
  new MutationObserver(function (m) { if (m.some(function (x) { return x.target && x.target.id === 'app-form'; })) setTimeout(sbPath, 60); })
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['open'] });
  /* ---------- calculator (Ctrl+Alt+C): type a sum, Enter works it out; Use puts the answer in the box you were in ---------- */
  var calcDlg = null, calcFrom = null, calcHist = [];
  function calcVal(x) {
    var e = String(x || '').replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    if (!/^[\d\s.+\-*/()]+$/.test(e) || !/\d/.test(e)) return null;
    try { var v = Function('"use strict";return (' + e + ')')(); return typeof v === 'number' && isFinite(v) ? Math.round(v * 1e6) / 1e6 : null; } catch (er) { return null; }
  }
  function calc() {
    calcFrom = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) ? document.activeElement : null;
    if (!calcDlg) {
      calcDlg = NS.el('dialog', { 'class': 'calc-dlg', 'aria-labelledby': 'calc-h' });
      calcDlg.innerHTML = '<div class="dlg-hd"><h2 id="calc-h">Calculator</h2><button type="button" class="btn sm" data-calc-x>Close</button></div><div class="calc-b">' +
        '<input id="calc-in" type="text" inputmode="decimal" autocomplete="off" aria-label="Sum to work out" placeholder="For example 1250*18% or (450+120)*3">' +
        '<p class="calc-r" aria-live="polite">= <b data-calc-r>0</b></p><div class="calc-a"><button type="button" class="btn sm" data-calc-copy>Copy</button><button type="button" class="btn sm primary" data-calc-use>Use in the box</button></div>' +
        '<ol class="calc-h" data-calc-hist></ol><p class="soft">+ − × ÷ and %: 18% of 1250 is 1250*18%. Enter keeps the line below.</p></div>';
      document.body.appendChild(calcDlg);
      var inp = $('#calc-in', calcDlg), out = $('[data-calc-r]', calcDlg), hist = $('[data-calc-hist]', calcDlg);
      var show = function () { var v = calcVal(inp.value); out.textContent = v === null ? (inp.value.trim() ? '…' : '0') : NS.money ? String(v) : v; return v; };
      inp.addEventListener('input', show);
      inp.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var v = show(); if (v === null) return; calcHist.unshift(inp.value + ' = ' + v); calcHist = calcHist.slice(0, 6); hist.innerHTML = calcHist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); inp.value = String(v); });
      calcDlg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var v = calcVal(inp.value);
        if (b.hasAttribute('data-calc-x')) calcDlg.close();
        else if (b.hasAttribute('data-calc-copy') && v !== null) { try { navigator.clipboard.writeText(String(v)); NS.toast('Copied ' + v); } catch (er) {} }
        else if (b.hasAttribute('data-calc-use') && v !== null) { calcDlg.close(); if (calcFrom && calcFrom.isConnected) { calcFrom.value = String(v); calcFrom.dispatchEvent(new Event('input', { bubbles: true })); calcFrom.dispatchEvent(new Event('change', { bubbles: true })); calcFrom.focus(); } }
      });
    }
    calcDlg.showModal(); var i0 = $('#calc-in', calcDlg); i0.focus(); i0.select();
  }
  NS.calc = calc;
  function groupHub(hub) {
    var made = {}, fold = sgFolded(), done = {};
    function box(k) {
      if (made[k]) return made[k];
      var g = $('.sg[data-sg="' + k + '"]', hub);
      if (!g) {
        g = NS.el('div', { 'class': 'sg' + (k === 'top' ? ' sg-top' : ''), 'data-sg': k });
        g.innerHTML = (k === 'top' ? '' : '<button type="button" class="sg-h" aria-expanded="true"><span data-i18n="desk.um_' + k + '">' + esc(NS.t('desk.um_' + k)) + '</span></button>') + '<div class="sg-b"></div>';
        var order = SG.map(function (x) { return x[0]; }).concat(['more']), at = order.indexOf(k), next = null;
        $$('.sg', hub).forEach(function (o) { if (!next && order.indexOf(o.getAttribute('data-sg')) > at) next = o; });
        hub.insertBefore(g, next);
        var h = $('.sg-h', g);
        if (h) h.addEventListener('click', function () { var f = sgFolded(), shut = !g.classList.contains('shut'); g.classList.toggle('shut', shut); this.setAttribute('aria-expanded', String(!shut)); f['u-' + k] = shut; try { localStorage.setItem('ns-sg', JSON.stringify(f)); } catch (e) {} });
        var big = window.matchMedia && matchMedia('(min-width: 901px)').matches;   /* a computer: the top menu bar has every group, so the left side starts folded (owner 19 Nov 2026) */
        if (h && (('u-' + k) in fold ? fold['u-' + k] : big)) { g.classList.add('shut'); h.setAttribute('aria-expanded', 'false'); }
      }
      return (made[k] = $('.sg-b', g));
    }
    /* a sub-heading whose entries are all switched off for this business is hidden too (R-007: Inventory Reports, Trade Registers and Audit stood empty) */
    function tidySubs() {
      $$('.sg-b', side || document).forEach(function (b) {
        var kids = Array.prototype.slice.call(b.children), i, j, any;
        for (i = 0; i < kids.length; i++) {
          if (!kids[i].classList.contains('sg-sub')) continue;
          any = false;
          for (j = i + 1; j < kids.length && !kids[j].classList.contains('sg-sub'); j++) if (!kids[j].hidden && getComputedStyle(kids[j]).display !== 'none') { any = true; break; }
          kids[i].hidden = !any;
        }
      });
    }
    NS.sideTidy = tidySubs;
    function sort() {
      SG.forEach(function (g) {
        var b = box(g[0]), sub = '';
        g[1].forEach(function (x) {
          if (typeof x === 'string' && x.charAt(0) === '§') {   /* a sub-heading: what follows sits under it */
            sub = x.slice(1); if (!$(':scope > .sg-sub[data-sub="' + sub + '"]', b) && SUBN[sub]) b.appendChild(NS.el('div', { 'class': 'sg-sub', 'data-sub': sub }, esc(SUBN[sub])));
            return;
          }
          if (typeof x === 'string') { var a = $(':scope > a[data-sec="' + x + '"]', hub) || $('.sg-b > a[data-sec="' + x + '"]', hub); if (a) { b.appendChild(a); if (sub) a.setAttribute('data-sub', sub); else a.removeAttribute('data-sub'); } return; }
          var id = JSON.stringify(x); if (!done[id]) { var v = vItem(x); done[id] = v || 1; } if (done[id] && done[id] !== 1) { b.appendChild(done[id]); if (sub) done[id].setAttribute('data-sub', sub); }
        });
      });
      $$(':scope > a[data-sec]', hub).forEach(function (a) { box('more').appendChild(a); });
      /* every group (Masters, Transactions, Reports, GST and tax, Utilities...) in A to Z order of the names on screen (owner 19 Nov); Dashboard and My day stay on top */
      erpNames(side || document);   /* accounting names first, so the A to Z order uses them */
      $$('.sg[data-sg="x-docs"] .sg-b, .sg[data-sg="x-more"] .sg-b', side || document).forEach(abcSort);
      $$('#ns-side a[data-ic^="t-"], #ns-side a[data-ic^="d-"]').forEach(function (a) {
        var id = a.getAttribute('data-ic').replace(/^[td]-/, ''), m = DOCKEY[id], c = SITEKEY[id] || (SECKEY[id] && SECKEY[id][0]), k = m ? (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]) : c ? 'Alt+G ' + c : '';
        if (k && !a.getAttribute('data-kh')) { a.setAttribute('data-kh', k); a.title = (a.textContent || '').trim() + '  ·  ' + k; }
      });
      var stfOn = window.NSApp && NSApp.stfTabs ? NSApp.stfTabs() : null;   /* payroll parts that are switched off stay out of the menu */
      if (stfOn) $$('a[data-hsec^="stf/"]', side || document).forEach(function (a) { a.hidden = stfOn.indexOf(a.getAttribute('data-hsec').slice(4)) < 0; });
      $$('a[data-oract]', side || document).forEach(function (a) { a.hidden = !(window.NSApp && NSApp.orAct); });
      Object.keys(made).forEach(function (k) { if (k !== 'top') abcSort(made[k]); });
      tidySubs();
      gwSoon(); setTimeout(sbPath, 50);
      var cur = $('a[aria-current="page"]', hub); if (cur) { var g = cur.closest('.sg'); if (g && g.classList.contains('shut')) { g.classList.remove('shut'); var h = $('.sg-h', g); if (h) h.setAttribute('aria-expanded', 'true'); } }
    }
    var lastSig = '';
    function sideSig() { return [$$('a', side || document).length, (NS.lang && NS.lang()) || '', window.NSApp && NSApp.stfTabs ? String(NSApp.stfTabs()) : '', !!(window.NSApp && NSApp.orAct)].join('|'); }
    var sort0 = sort; sort = function () { sort0(); lastSig = sideSig(); };
    sort();
    document.addEventListener('ns-lang', function () { setTimeout(sort, 60); });   /* another language: another A to Z */
    new MutationObserver(function () { if ($(':scope > a[data-sec]', hub)) sort(); }).observe(hub, { childList: true });
    /* Speed (27 Nov 2026): a screen change does not rebuild and re-sort the whole menu when nothing in it changed (it did, with a layout read for every link) */
    window.addEventListener('hashchange', function () { setTimeout(function () { if (sideSig() !== lastSig) sort(); else { gwSoon(); sbPath(); var cur2 = $('a[aria-current="page"]', hub); if (cur2) { var g2 = cur2.closest('.sg'); if (g2 && g2.classList.contains('shut')) { g2.classList.remove('shut'); var h2 = $('.sg-h', g2); if (h2) h2.setAttribute('aria-expanded', 'true'); } } } }, 50); });
  }
  function build() {
    side = $('#ns-side'); sbar = $('[data-sbar]');
    if (!side) return;
    /* the backup reminder sits inside the page, under the title bar, so the title bar is always at the top */
    var rem = $('#ns-remind'), main = $('#main'); if (rem && main) main.insertBefore(rem, main.firstChild);
    $$('a', side).forEach(function (a) { if (!a.title) a.title = (a.textContent || '').trim(); });
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $$('.desk-cmdbtn kbd').forEach(function (k) { k.textContent = '⌘ K'; });
    if (LOCAL) $$('a[data-port]', side).forEach(function (a) { a.href = 'http://localhost:' + a.getAttribute('data-port') + '/'; });
    adoptHub();
    side.addEventListener('click', function (e) {
      if (e.target.closest('[data-side-mini]')) { mini(); return; }
      if (e.target.closest('a') && !wide()) drawer(false);
      /* another screen opens at its top, not half-way down where the last one was scrolled (round C) */
      if (e.target.closest('a[data-sec]')) setTimeout(function () { window.scrollTo(0, 0); }, 0);
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-side-btn]')) toggleMenu();
      else if (e.target.closest('[data-side-shade]')) drawer(false);
      else if (e.target.closest('[data-desk-cmd]')) palette();
      else if (e.target.closest('[data-desk-install]')) install();
      else if (e.target.closest('[data-s-keys]')) keysSheet();
      else if (e.target.closest('[data-s-backup]')) click('[data-act="my-data"]');
    });
    if (LS.get('ns-side-mini') === '1') mini(true);
    /* a small laptop window (or 150% zoom): the menu starts folded to icons unless the user opened it on purpose (round C) */
    else if (wide() && innerWidth < 1100 && LS.get('ns-side-mini') !== '0') mini(true);
    var cur = $('a[aria-current=page]', side); if (cur && cur.scrollIntoView && wide()) cur.scrollIntoView({ block: 'nearest' });
    status();
    var pane = $('[data-pane]');
    if (pane) new MutationObserver(function () { adoptHub(); status(); }).observe(pane, { childList: true });
    if (standalone()) root.classList.add('installed');
    window.addEventListener('hashchange', here); here();
  }
  /* inside the App a document maker opens in its frame (#do/<site>/...): that tool lights up in the side menu */
  function here() {
    if (!A() || !side) return;
    var m = /^#do\/([a-z0-9-]+)/.exec(location.hash), on = null;
    $$('.side-g:not(.side-own) a', side).forEach(function (a) {
      var hit = m && (a.href.indexOf('//' + m[1] + '.niveshsahayak.in') > 0 || a.getAttribute('data-port') && (A().toolUrl(m[1]) === a.href || m[1] === 'my' && a.getAttribute('data-ic') === 'set'));
      if (hit) { a.setAttribute('aria-current', 'page'); on = a; } else a.removeAttribute('aria-current');
    });
    $$('a[data-sec]', side).forEach(function (a) { if (m) a.setAttribute('aria-current', 'false'); });
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- status bar ---------- */
  function ago(ts) {
    if (!ts) return T('nobackup');
    var d = Math.floor((Date.now() - ts) / 864e5);
    return T('backup', { d: d < 1 ? T('today') : T('days', { n: d }) });
  }
  var sbizP = null;
  function bizName() {
    if (A() && A().biz) { var b = A().biz(); return Promise.resolve(b ? b.name : ''); }
    if (!window.NSStore) return Promise.resolve('');
    return Promise.all([NSStore.list('biz'), NSStore.meta('settings')]).then(function (r) {
      var cfg = r[1] || {}, want = NS.curBiz() || cfg.defBiz;
      var b = r[0].filter(function (x) { return x.id === want; })[0] || r[0][0]; return b ? b.name : '';
    }).catch(function () { return ''; });
  }
  function status() {
    if (!sbar) return;
    var pp = A() && A().biz && NS.period && NS.period();
    $('[data-s-fy]', sbar).textContent = pp ? NS.fmtDate(pp.from) + ' – ' + NS.fmtDate(pp.to) : T('fy', { y: NS.fy(NS.today()) });
    net();
    if (!window.NSStore) return;
    clearTimeout(sbizP); sbizP = setTimeout(function () {
      NSStore.ready().then(function () {
        $('[data-s-store]', sbar).textContent = NSStore.mode() === 'vault' ? T('shared') : T('local');
        bizName().then(function (n) { var e = $('[data-s-biz]', sbar); e.textContent = n; e.hidden = !n; });
        NSStore.meta('lastBackup').then(function (ts) {
          var e = $('[data-s-backup]', sbar); e.textContent = ago(ts);
          e.classList.toggle('warn', !ts || Date.now() - ts > 7 * 864e5);
        });
      }).catch(function () {});
    }, 60);
  }
  function net() {
    if (!sbar) return;
    var e = $('[data-s-net]', sbar), on = navigator.onLine !== false;
    e.textContent = on ? T('online') : T('offline'); e.className = on ? 'on' : 'off';
  }
  function click(sel) { var e = $(sel); if (e) e.click(); }

  /* ---------- Install (the browser's own install prompt; hidden once installed) ---------- */
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; var b = $('[data-desk-install]'); if (b && !standalone()) b.hidden = false; });
  window.addEventListener('appinstalled', function () { deferredInstall = null; var b = $('[data-desk-install]'); if (b) b.hidden = true; NS.toast(T('installed')); });
  /* owner 21 Nov: "make the web version like the Windows software": on the App the Install button is always there (not installed,
     not the Windows program) and opens a box that says what installing gives and, where the browser has no install prompt, the
     exact steps for that browser; plus one gentle note on the 3rd day of use, again at most once a month. App screens are English. */
  var ISAPP = !!(window.NS_CFG && NS_CFG.inapp) && window.top === window;
  function winProg() { return !!window.NSDesktopXL || /Electron\//.test(navigator.userAgent); }
  function browserIs() {
    var u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'ios';
    var mob = /Android/.test(u);
    if (/SamsungBrowser/.test(u)) return 'samsung';
    if (/Firefox\//.test(u)) return mob ? 'ffandroid' : 'firefox';
    if (/Edg\//.test(u)) return mob ? 'android' : 'edge';
    if (/OPR\//.test(u)) return mob ? 'android' : 'opera';
    if (/Chrome\//.test(u)) return mob ? 'android' : 'chrome';
    if (/Safari\//.test(u)) return 'safari';
    return 'other';
  }
  var STEPS = {
    chrome: ['Click the <b>install</b> icon at the right end of the address bar,', 'or open the menu <b>&#8942;</b> › <b>Cast, save and share</b> › <b>Install page as app</b>.', 'Press <b>Install</b>.'],
    edge: ['Click the <b>App available</b> icon at the right end of the address bar,', 'or open the menu <b>…</b> › <b>Apps</b> › <b>Install this site as an app</b>.', 'Press <b>Install</b>.'],
    opera: ['Open the menu, choose <b>Install NSBiz</b> (or look for the install icon in the address bar).'],
    android: ['Tap the menu <b>&#8942;</b> at the top right.', 'Tap <b>Add to home screen</b> (or <b>Install app</b>).', 'Tap <b>Install</b>. NSBiz now has its own icon on your home screen.'],
    samsung: ['Tap the menu <b>&#9776;</b> at the bottom.', 'Tap <b>Add page to</b> › <b>Home screen</b>.'],
    ffandroid: ['Tap the menu <b>&#8942;</b>.', 'Tap <b>Install</b> (or <b>Add to Home screen</b>).'],
    ios: ['Tap the <b>Share</b> button (the square with an arrow).', 'Scroll down and tap <b>Add to Home Screen</b>.', 'Tap <b>Add</b>. NSBiz now has its own icon on your home screen.'],
    safari: ['In Safari on a Mac: open the <b>File</b> menu › <b>Add to Dock</b>.'],
    firefox: ['Firefox on a computer cannot install web apps.', 'Open <b>app.niveshsahayak.in</b> in <b>Chrome</b> or <b>Edge</b> and install it there, or download <b>NSBiz for Windows</b> below.'],
    other: ['Open your browser menu and look for <b>Install app</b> or <b>Add to home screen</b>.', 'If there is none, use Chrome or Edge, or download NSBiz for Windows below.']
  };
  function installBox() {
    var old = $('#ns-inst'); if (old) old.remove();
    var b = browserIs(), win = /Windows/.test(navigator.userAgent);
    var d = NS.el('dialog', { id: 'ns-inst', class: 'inst-dlg', 'aria-labelledby': 'ns-inst-h' });
    d.innerHTML = '<h2 id="ns-inst-h">Install NSBiz on this device</h2>' +
      '<ul class="inst-why"><li><b>Its own window and icon</b>, like any other program: no address bar, no tabs.</li>' +
      '<li><b>Opens without the internet</b> and starts faster.</li><li><b>Same data as now.</b> Nothing moves and nothing is sent to us.</li></ul>' +
      (deferredInstall ? '<p><button type="button" class="btn primary" data-inst-go>Install now</button></p>' :
        '<p class="inst-how">How to install in this browser:</p><ol class="inst-steps">' + STEPS[b].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>') +
      (win ? '<p class="soft inst-win">Prefer a normal Windows program with automatic daily copies of your data and the office network? <a href="/desktop/">Download NSBiz for Windows</a> (free).</p>' : '') +
      '<div class="inst-b"><button type="button" class="btn" data-inst-x>Close</button></div>';
    document.body.appendChild(d);
    var go = $('[data-inst-go]', d);
    if (go) go.onclick = function () {
      var p = deferredInstall; if (!p) return;
      p.prompt(); p.userChoice.finally(function () { deferredInstall = null; d.close(); });
    };
    $('[data-inst-x]', d).onclick = function () { d.close(); };
    d.addEventListener('close', function () { d.remove(); });
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  }
  /* the note: from the 3rd day the App was used on this device; "Not now" waits 30 days */
  function installNote() {
    if (!ISAPP || standalone() || winProg() || $('#ns-wncard') || $('#ns-instnote')) return;
    var now = Date.now(), days = [], later = 0;
    try { days = JSON.parse(localStorage.getItem('ns-inst-days') || '[]'); later = +localStorage.getItem('ns-inst-later') || 0; } catch (e) {}
    var today = new Date().toISOString().slice(0, 10);
    if (days.indexOf(today) < 0) { days.push(today); days = days.slice(-5); try { localStorage.setItem('ns-inst-days', JSON.stringify(days)); } catch (e) {} }
    if (days.length < 3 || now < later) return;
    if (document.querySelector('dialog[open]')) { setTimeout(installNote, 5000); return; }
    var bar = NS.el('div', { id: 'ns-instnote', class: 'remind', role: 'status' });
    bar.innerHTML = '<div class="wrap"><span><b>Install NSBiz on this device:</b> its own window and icon, and it opens without the internet.</span>' +
      '<button type="button" class="btn primary" data-inst-open>Install</button><button type="button" class="btn" data-inst-later>Not now</button></div>';
    $('[data-inst-open]', bar).onclick = function () { bar.remove(); installBox(); };
    $('[data-inst-later]', bar).onclick = function () { try { localStorage.setItem('ns-inst-later', String(now + 30 * 864e5)); } catch (e) {} bar.remove(); };
    document.body.appendChild(bar);
  }
  if (ISAPP && !standalone() && !winProg()) {
    var showBtn = function () {
      var b = $('[data-desk-install]'); if (b) b.hidden = false;
      /* phones: the title bar has no room for the button, so the side menu gets it too */
      var sd = $('#ns-side'), g = sd && $('.side-g', sd);
      if (g && !$('.side-inst', sd)) { var x = NS.el('button', { type: 'button', class: 'side-a side-inst', 'data-desk-install': '' }); x.setAttribute('aria-label', 'Install NSBiz on this device'); x.innerHTML = '<img src="/icons/icon-192.png" alt="" width="40" height="40"><span class="si-t"><b>Install NSBiz</b><small>Own icon, opens like an app, works offline.</small></span><span class="si-go">Install</span>'; g.parentNode.insertBefore(x, g); }   /* above the groups: never folded away */
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBtn); else showBtn();
    window.addEventListener('load', function () { setTimeout(installNote, 8000); });
  }
  window.addEventListener('appinstalled', function () { var n = $('#ns-instnote'); if (n) n.remove(); var si = $('.side-inst'); if (si) si.remove(); });
  function install() {
    if (ISAPP) { installBox(); return; }
    if (!deferredInstall) { NS.toast(T('installhow')); return; }
    deferredInstall.prompt(); deferredInstall.userChoice.finally(function () { deferredInstall = null; var b = $('[data-desk-install]'); if (b) b.hidden = true; });
  }


  /* ---------- shortcuts for every tool (owner 2026-11-18: "like normal Windows software") ----------
     Tally-style F keys for new entries, Alt+letter for the main screens, and Alt+G + a 2-letter code ("Go to", as in
     TallyPrime) for EVERY screen and document maker. Fixed letters, so a key never moves when the business type hides tools. */
  var SECKEY = { inbox: ['FW'], home: ['DB'],   /* FW = From the add-on (things sent From the Web, NSBiz Helper) */
    sales: ['SL'], money: ['MN'], acx: ['OI'], stf: ['SF'], itx: ['IT'], bimp: ['BI'], mig: ['SW'], mkimp: ['MQ'], msg: ['MG'], pd: ['PD'], env: ['EO'], lh: ['LM'], dues: ['DU'],
    msme: ['MS'], limits: ['LH'], buy: ['PE'], parties: ['PA'], grp: ['GR'], chq: ['CQ'], books: ['CB'], cash: ['CK'], repeat: ['RB'],
    reports: ['RE'], day: ['MD'], tools: ['AT'], fin: ['FA'], capl: ['CL'], b2jv: ['JE'], b2fa: ['FX'], b2gd: ['GD'], b2make: ['PR'],
    b2job: ['JW'], b2profit: ['PF'], b2sman: ['SM'], b2year: ['YE'], features: ['AF'], packs: ['TP'], trust: ['DM'], warr: ['WS'], cacom: ['CC'],
    fees: ['FE'], stock: ['SK'], fam: ['MA'], cadb: ['CD'], cadoc: ['CA'], cagst: ['CG'], ebook: ['EB'], khata: ['KH'], preg: ['PG'], dlist: ['DR'], clist: ['CR'], ssum: ['SY'], psum: ['PY'], vreg: ['VR'], cbsum: ['CS'], mprint: ['MV'], coa: ['AC'], acl: ['LA'], masters: ['MT'], tdsr: ['TQ'], gststk: ['GF'], gtds: ['GW'], isd: ['GJ'], charts: ['CH'], pdffill: ['FQ'], ftools: ['FT'], config: ['CF'],
    gsum: ['GS'], gvch: ['GV'], os: ['OS'], exc: ['TC'], int: ['IR'], bw: ['BW'], ord: ['OU'],
    /* menu entries that had no key (owner 19 Nov 2026): masters, payroll parts and the final account views */
    'masters/led': ['LD'], 'masters/grp': ['AG'], 'masters/bank': ['BK'], 'masters/vt': ['VT'], 'masters/item': ['IM'], 'masters/igrp': ['IG'], 'masters/unit': ['UM'],
    'masters/trn': ['TN'], 'masters/veh': ['VH'], 'masters/biz': ['CY'], 'stf/emp': ['EP'], 'stf/heads': ['HD'], 'stf/run': ['RS'], 'stf/att': ['AD'], 'stf/leave': ['LV'],
    'stf/adv': ['AV'], 'stf/loan': ['LN'], 'stf/year': ['BG'], 'stf/pf': ['EF'], 'stf/esi': ['EI'], 'stf/tax': ['SD'], 'fin/bs': ['BS'], 'fin/pl': ['PL'], 'fin/tb': ['TB'] };
  /* other menu entries with fixed codes: the Inventory Vouchers entries of the Orders screen, the GST and TDS sites, My data parts */
  var ORKEY = { grn: 'GN', rejin: 'GI', rejout: 'GO', lc: 'LC' };
  var SITEKEY = { gstr1: 'GA', gstr3b: 'GB', gstr2b: 'GC', cmp08: 'CP', tds: 'TD',
    /* the free tools under More free tools (owner 19 Nov 2026); Stock keeps the code SK of its screen */
    ca: 'AW', amc: 'AM', 'bank-reco': 'BR', barcode: 'BC', calc: 'CU', declaration: 'DF', distance: 'DS', 'e-invoice': 'EV', 'eway-bill': 'EW', 'export-invoice': 'XI',
    garage: 'GG', 'gst-calendar': 'DD', gstin: 'GK', hsn: 'HS', ifsc: 'IF', learn: 'LG', marketplace: 'MK', compare: 'NC', pincode: 'PN', 'price-list': 'LP',
    'profit-loss': 'PK', share: 'SH', tally: 'TL', file: 'WF' };
  var MYKEY = { backup: 'BU' };
  var QAKEY = { party: 'NP', item: 'NI' };   /* Go to codes of New party / New item (quick add) */
  /* Ctrl+Alt + a letter (owner 19 Nov 2026): the Shortcuts panel's items that had no simple key. A letter -> what it opens. */
  var CAKEY = { q: 'quick', p: 'q:party', i: 'q:item', t: 'fin/tb', b: 'fin/bs', l: 'fin/pl', d: 'dlist', r: 'clist', s: 'stock', c: 'calc' };
  var CALBL = {}; Object.keys(CAKEY).forEach(function (l) { CALBL[CAKEY[l]] = 'Ctrl+Alt+' + l.toUpperCase(); });
  function simpleKey(s) { return CALBL[s] || fName(s); }
  function caRun(job) {
    if (/^q:/.test(job)) { if (NS.quickAddNew) NS.quickAddNew(job.slice(2)); return; }
    if (job === 'calc') { calc(); return; }
    if (job === 'quick') { var ap = A(); if (ap && ap.quickEntry) ap.quickEntry(); return; }
    if (job === 'stock') { var st = $('#ns-side a[data-sec="stock"]'); if (st) st.click(); else location.hash = 'do/stock/'; return; }
    location.hash = job;
  }   /* ord: orders.js (ERP round 2) */   /* billwise.js (ERP Round 2): interest report, bill-wise settings */   /* reports.js (ERP review round 1): group summary, group vouchers, bill-wise outstanding, things to check */
  var DOCKEY = { billing: ['IN'], quotation: ['QT'], proforma: ['PI'], 'sales-order': ['SO'], challan: ['DC'], 'purchase-order': ['PO'],
    'credit-note': ['CN'], 'debit-note': ['DN'], 'cash-memo': ['CM'], receipt: ['RC'], voucher: ['VC'], 'self-invoice': ['SI'], 'rent-receipt': ['RR'],
    'salary-slip': ['SS'], 'petty-cash': ['PC'], pos: ['PS'], pharmacy: ['PH'], restaurant: ['RT'], bilty: ['LR'], 'job-card': ['JC'], hotel: ['HT'],
    rent: ['RN'], 'contractor-bill': ['CT'], 'fee-receipt': ['FR'], clinic: ['CV'], salon: ['SN'], jewellery: ['JL'], garment: ['GM'], mandi: ['MI'],
    petrol: ['PP'], dairy: ['DY'], subscribers: ['SU'], tripsheet: ['TS'] };
  /* new entries: [form, 2-letter code, F key] (the App's own forms) */
  var FORMKEY = [['sale', 'SB', 'F8'], ['min', 'MR', 'F6'], ['mout', 'MP', 'F5'], ['pbill', 'PB', 'F9'], ['exp', 'EX', 'F10'], ['contra', 'CO', 'F4'], ['pret', 'PT', ''], ['ob', 'OB', ''], ['genr', 'RV', ''], ['genp', 'PM', '']];   /* A-10: Receipt / Payment with any ledgers */
  var FKEY = { F3: 'biz', F4: 'contra', F5: 'mout', F6: 'min', F7: 'b2jv', F8: 'sale', F9: 'pbill', F10: 'exp', 'Ctrl+F8': 'credit-note', 'Ctrl+F9': 'debit-note' };
  var ALTKEY = {};   /* letter -> what it opens (filled from SECKEY / DOCKEY) */
  Object.keys(SECKEY).forEach(function (s) { if (SECKEY[s][1]) ALTKEY[SECKEY[s][1].toLowerCase()] = { sec: s }; });
  Object.keys(DOCKEY).forEach(function (s) { if (DOCKEY[s][1]) ALTKEY[DOCKEY[s][1].toLowerCase()] = { site: s }; });
  function secName(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); return a ? (a.textContent || '').trim() : ''; }
  function goSec(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); if (a) { a.click(); a.focus(); } else location.hash = s; }
  function newDoc(site) { var app = A(); if (app && app.newDoc) app.newDoc(site); else goUrl(siteUrl(site)); }
  function runForm(f) {
    var app = A(); if (!app || !app.openForm) return;
    (app.whenReady || function (g) { g(); })(function () { if (app.biz() && !$('dialog[open]')) app.openForm(f); });
  }
  function fRun(what) {
    var app = A();
    if (isOff(what)) { NS.toast(NS.t('desk.offkey')); return; }
    if (what === 'biz') { if (app && app.switchBiz) (app.whenReady || function (g) { g(); })(app.switchBiz); return; }
    if (SECKEY[what]) { goSec(what); return; }
    if (DOCKEY[what]) { newDoc(what); return; }
    runForm(what);
  }
  function fName(k) { var r = []; Object.keys(FKEY).forEach(function (x) { if (FKEY[x] === k) r.push(x); }); return r[0] || ''; }
  /* every tool with its keys: [group, name, direct key, code, run] (the sheet, the Go to box and the Ctrl K box use it) */
  function registry() {
    var app = A(), out = [];
    if (!app || !app.biz) return out;
    FORMKEY.forEach(function (f) { out.push({ g: 'rec', off: offForm(f[0]), t: app.T(f[0] === 'sale' ? 'qe_sale' : f[0]), k: f[2], c: f[1], run: function () { runForm(f[0]); } }); });
    out.push({ g: 'rec', t: NS.t('app.qe_title'), k: 'Ctrl+Alt+Q', c: 'QE', run: function () { if (app.quickEntry) app.quickEntry(); } });
    $$('#ns-side a[data-sec]').forEach(function (a) {
      var s = a.getAttribute('data-sec'), m = SECKEY[s] || [];
      out.push({ g: 'go', off: offSec(s), t: (a.textContent || '').trim(), k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { goSec(s); } });
    });
    /* report screens that sit in the side menu as plain links (Debtors list, Chart of Accounts...): Alt+G codes and Ctrl K find them too (P2-10) */
    $$('#ns-side a[data-hsec]').forEach(function (a) {
      var s = a.getAttribute('data-hsec'), m = SECKEY[s] || [];
      if (out.some(function (x) { return x.sec === s; })) return;
      out.push({ g: 'go', sec: s, off: false, t: (a.textContent || '').trim(), k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { location.hash = s; } });
    });
    /* F1-6: every screen that has a Go to code on the Keyboard shortcuts page works, also when the side menu does not list it
       (cash and bank books, stock, CA hand-over, e-books...). The account ledger code opens the Chart of Accounts to pick the account. */
    var have = {}; out.forEach(function (x) { if (x.c) have[x.c] = 1; });
    Object.keys(SECKEY).forEach(function (s) {
      var m = SECKEY[s]; if (!m[0] || have[m[0]] || offSec(s)) return;
      var a = $('#ns-side a[data-sec="' + s + '"]'), lk = 'app.' + s, lbl = a ? (a.textContent || '').trim() : NS.t(lk) !== lk ? NS.t(lk) : s;
      /* screens that live on another site of ours (F1-6 re-check: they fell back to the Dashboard): open that site inside the App */
      var OTHER = { stock: 'do/stock/', cadb: 'do/ca/#cadb', cadoc: 'do/ca/#cadoc', cagst: 'do/ca/#cagst' };
      var to = s === 'acl' ? 'coa' : OTHER[s] || s;
      have[m[0]] = 1;
      out.push({ g: 'go', sec: s, off: false, t: s === 'acl' ? NS.t('desk.v_coa') : lbl, k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0], run: function () { if (a && !OTHER[s]) goSec(s); else location.hash = to; } });
    });
    (app.newDocs ? app.newDocs() : []).forEach(function (n) {
      var m = DOCKEY[n[0]] || [];
      out.push({ g: 'new', off: offSite(n[0]), t: n[1], k: fName(n[0]) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { newDoc(n[0]); } });
    });
    var byLink = function (sel, code) { var a = $(sel); if (!a || a.hidden) return; out.push({ g: 'go', off: false, t: (a.textContent || '').trim(), k: '', c: code, run: function () { a.click(); } }); };
    Object.keys(ORKEY).forEach(function (k) { byLink('#ns-side a[data-oract="' + k + '"]', ORKEY[k]); });
    Object.keys(SITEKEY).forEach(function (k) { byLink('#ns-side .sg a[data-ic="t-' + k + '"]', SITEKEY[k]); });
    Object.keys(MYKEY).forEach(function (k) { byLink('#ns-side a[data-my="' + k + '"]', MYKEY[k]); });
    if (NS.quickAddNew) Object.keys(QAKEY).forEach(function (k) { out.push({ g: 'rec', off: false, t: NS.t('desk.v_new' + k), k: CALBL['q:' + k], c: QAKEY[k], run: function () { NS.quickAddNew(k); } }); });
    /* a screen or maker this table does not know yet still gets a code: its first free pair of letters */
    var used = {}; out.forEach(function (x) { if (x.c) used[x.c] = 1; });
    out.forEach(function (x) {
      if (x.c) return;
      var L = (x.t || '').toUpperCase().replace(/[^A-Z]/g, '');
      for (var i = 1; i < L.length && !x.c; i++) { var c = L[0] + L[i]; if (!used[c]) { x.c = c; used[c] = 1; } }
    });
    return out;
  }
  /* switched off for this type of business (firstrun.js)? A screen, a form or a site (maker / feature site) */
  function offSec(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); return !!(a && NS.featHidden && NS.featHidden(a)); }
  function offSite(s) { if (!NS.featHidden) return false; var a = document.createElement('a'); a.setAttribute('data-ic', 'd-' + s); return NS.featHidden(a); }
  function offForm(f) { return !!(NS.featHidden && NS.featHidden(f)); }
  function isOff(what) { return SECKEY[what] ? offSec(what) : DOCKEY[what] ? offSite(what) : what === 'biz' ? false : offForm(what); }
  NS.deskKeys = function () { return registry().filter(function (x) { return !x.off; }); };

  /* ---------- command box (Ctrl+K) ---------- */
  var cmd, list, items = [], shown = [], at = 0;
  var FORMS = [['min', 'F6'], ['mout', 'F5'], ['pbill', 'F9'], ['exp', 'F10'], ['pret', ''], ['ob', '']];
  var OWNSITE = { invoice: 'billing', quote: 'quotation', proforma: 'proforma', so: 'sales-order', challan: 'challan', po: 'purchase-order', self: 'self-invoice', note: 'credit-note', cashmemo: 'cash-memo', receipt: 'receipt', voucher: 'voucher', rent: 'rent-receipt', salary: 'salary-slip', petty: 'petty-cash' };
  var DOCWORD = { invoice: 'Doc.invoice', quote: 'Doc.quote', proforma: 'Doc.proforma', so: 'Doc.so', challan: 'Doc.challan', po: 'Doc.po', self: 'Doc.self', note: 'Doc.note', cashmemo: 'Doc.cashmemo', receipt: 'Doc.receipt', voucher: 'Doc.voucher', rent: 'Doc.rent', salary: 'Doc.salary', petty: 'Doc.petty' };
  function formOf(d) { return d.type === 'jv' ? 'jv' : (d.type || 'invoice') === 'invoice' ? 'sale' : d.type === 'contra' ? 'contra' : d.type === 'exp' ? 'exp' : d.type === 'ob' ? 'ob' : d.type === 'pbill' ? (d.kind === 'return' ? 'pret' : 'pbill') : d.type === 'receipt' ? 'min' : 'mout'; }
  function siteUrl(site) {
    var a = $('#ns-side a[href*="//' + site + '.niveshsahayak.in"], #ns-side a[data-port][href*="localhost"]');
    var tools = (window.NS_CFG && NS_CFG.tools) || [], x = tools.filter(function (t) { return t[0] === site; })[0];
    if (x) return LOCAL ? 'http://localhost:' + x[4] + '/' : 'https://' + x[1] + '/';
    return a ? a.href : 'https://' + site + '.niveshsahayak.in/';
  }
  function appUrl(hash) { var a = $('#ns-side a[data-ic=app]'); return (a ? a.href : 'https://app.niveshsahayak.in/') + (hash ? '#' + hash : ''); }
  function goUrl(u) { if (A() && A().openUrl && A().openUrl(u)) return; location.href = u; }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function collect() {
    var out = [];
    $$('#ns-side .side-g').forEach(function (g) {
      var gk = g.getAttribute('data-g') === 'about' ? 'act' : 'go';
      $$('a', g).forEach(function (a) {
        var off = !!(NS.featHidden && NS.featHidden(a));   /* a feature switched off (firstrun.js): still found when typed, never in the first list */
        var sec = a.getAttribute('data-sec'), i = sec ? $$('#ns-side a[data-sec]').indexOf(a) : -1;
        var tx = (a.textContent || '').trim();
        out.push({ off: off, s: off ? NS.t('fr.offnote') : '', g: g.getAttribute('data-g') === 'docs' || g.getAttribute('data-g') === 'more' ? 'new' : gk, t: tx, e: NS.meaning(tx) + ' ' + (SYN[sec] || ''),
          k: a.getAttribute('data-ic') === 'd-billing' ? 'Alt+G IN' : DOCKEY[(a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')] ? (function (m, s) { return fName(s) || (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]); })(DOCKEY[(a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')], (a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')) : sec && SECKEY[sec] ? (fName(sec) || (SECKEY[sec][1] ? 'Alt+' + SECKEY[sec][1] : 'Alt+G ' + SECKEY[sec][0])) : i >= 0 && i < 9 ? 'Alt+' + (i + 1) : '', run: function () { a.click(); } });
      });
    });
    var app = A();
    if (app && app.biz && app.biz()) FORMS.forEach(function (f) { var off = !!(NS.featHidden && NS.featHidden(f[0])); out.push({ off: off, s: off ? NS.t('fr.offnote') : '', g: 'rec', t: app.T(f[0]), e: NS.meaning(app.T(f[0])), k: f[1], run: function () { app.openForm(f[0]); } }); });
    /* screens inside a section (final accounts) are found by their own names too */
    if (app && $('#ns-side a[data-sec="fin"]')) SUB.forEach(function (x) { out.push({ g: 'go', t: NS.t(x[1]), e: x[2], run: function () { location.hash = x[0]; } }); });
    return out.concat(actions());
  }
  /* parties and saved documents are read when the box opens (from the App if it is here, else from the data home) */
  /* English words an accountant may type whatever the screen language (round C: 'trial', 'depreciation', 'bank book') */
  var SYN = { fin: 'final accounts trial balance profit loss balance sheet', cash: 'cash book bank book', b2fa: 'fixed assets depreciation register', b2jv: 'journal entries',
    dues: 'outstanding receivable payable ageing', capl: 'capital loans drawings', books: 'day book cash book bank book', st: 'ledger statement', fam: 'manufacturing account partners',
    b2year: 'year end closing', reports: 'excel reports registers', acx: 'other income tax payment' };
  var SUB = [['fin/tb', 'pl.t_tb', 'trial balance tb'], ['fin/pl', 'pl.t_pl', 'profit and loss p&l income statement'], ['fin/bs', 'pl.t_bs', 'balance sheet bs']];
  function dataItems() {
    var app = A();
    var getP = app && app.data ? Promise.resolve({ party: app.data().party, doc: app.mine ? app.mine() : app.data().doc }) :
      window.NSStore ? Promise.all([NSStore.list('party'), NSStore.list('doc')]).then(function (r) { return { party: r[0], doc: r[1] }; }) : Promise.resolve({ party: [], doc: [] });
    var getI = app && app.data && app.data().item ? Promise.resolve(app.data().item) : window.NSStore ? NSStore.list('item').catch(function () { return []; }) : Promise.resolve([]);
    return Promise.all([getP, getI]).then(function (R) {
      var C = R[0], out = [], seen = {}, seenI = {};
      (R[1] || []).forEach(function (it) {   /* items (F1-16) */
        var k = key(it.desc || it.name); if (!k || seenI[k] || it.sample) return; seenI[k] = 1;
        out.push({ g: 'item', e: NS.cfText ? NS.cfText(it) : '', t: it.desc || it.name, s: [it.hsn ? 'HSN ' + it.hsn : '', it.rate ? NS.money(it.rate) : '', it.gst !== '' && it.gst != null ? it.gst + '%' : ''].filter(Boolean).join(' · '), run: function () { if (app && app.biz) location.hash = 'do/my/#item'; else location.href = myUrl('item'); } });
      });
      C.party.forEach(function (p) {
        var k = key(p.name); if (!k || seen[k]) return; seen[k] = 1;
        out.push({ g: 'party', e: NS.cfText ? NS.cfText(p) : '', t: p.name, s: [p.gstin, p.phone, p.city].filter(Boolean).join(' · '), run: function () { if (app && app.biz) location.hash = 'st/' + encodeURIComponent(k); else location.href = appUrl('st/' + encodeURIComponent(k)); } });
      });
      C.doc.slice().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); }).slice(0, 400).forEach(function (d) {
        var site = (d.type === 'note' && d.kind === 'debit' ? 'debit-note' : OWNSITE[d.type]), appRec = d.app || /^(pbill|exp|ob|contra)$/.test(d.type);
        if (!site && !appRec) return;
        var who = (d.buyer && d.buyer.name) || '', name = app && app.docName ? app.docName(d) : NS.t(d.type === 'note' && (d.kind === 'credit' || d.kind === 'debit') ? 'k.' + d.kind : DOCWORD[d.type] || '') || d.type;
        out.push({ g: 'doc', e: NS.cfText ? NS.cfText(d) : '', t: name + (d.no ? ' ' + d.no : '') + (who ? ' · ' + who : ''), s: (d.date ? NS.fmtDate(d.date) : '') + (d.total ? ' · ' + NS.money(d.total) : ''),
          run: function () {
            if (appRec) { if (app && app.openForm) app.openForm(formOf(d), { rec: d }); else location.href = appUrl(''); return; }
            goUrl(app && app.docUrl && app.docUrl(d) || siteUrl(site) + '?open=' + encodeURIComponent(d.id));
          } });
      });
      return out;
    }).catch(function () { return []; });
  }
  /* the App: every other business is one search away ("Business: <name>") */
  function bizActs() {
    var app = A();
    if (!app || !app.setBiz || !app.biz || !app.biz()) return [];
    return app.data().biz.filter(function (b) { return b.id !== app.biz().id; }).map(function (b) { return { g: 'act', t: NS.t('app.biz') + ': ' + b.name, k: 'F3', run: function () { app.setBiz(b.id); } }; });
  }
  function actions() {
    return [
      { g: 'act', t: T('a_theme'), run: function () { click('[data-theme-btn]'); } },
      { g: 'act', t: 'Look and feel: colour pack, spacing, text size', run: function () { if (window.NSTheme) NSTheme.open(); } },
      { g: 'act', t: NS.t('mydata'), run: function () { click('[data-act="my-data"]'); } },
      { g: 'act', t: NS.t('md.save'), run: function () { var b = NS.el('button', { 'data-act': 'backup', hidden: '' }); document.body.appendChild(b); b.click(); b.remove(); } },
      { g: 'act', t: T('mini'), k: 'Ctrl+B', run: toggleMenu },
      { g: 'act', t: T('keys'), k: 'Ctrl /', run: keysSheet },
    ].concat(bizActs()).concat([
      { g: 'act', t: T('lang'), run: function () { var s = $('[data-lang-pick]'); if (s && !s.offsetParent && A() && root.classList.contains('installed')) { location.hash = '#features'; return; } var m = $('.lang-menu'); if (m && m.offsetParent) setTimeout(function () { m.open = true; ($('[aria-current]', m) || $('summary', m)).focus(); }, 60);   /* after the press that chose it, or that press would close it again */ else { var b = $('[data-side-btn]'); if (b) b.click(); } } }
    ]).concat(deferredInstall ? [{ g: 'act', t: T('install'), run: install }] : []);
  }
  var back = null, picked = false, goMode = false;
  function palette(from, mode) {
    if (!window.MiniSearch) NS.loadJs(MSLIB).catch(function () {});   /* ready by the time the first letters are typed */
    goMode = mode === 'go';
    if (!cmd) {
      cmd = NS.el('dialog', { id: 'desk-cmd', class: 'desk-cmd' });
      cmd.innerHTML = '<div class="cmd-in">' + ic(SEARCH) + '<input type="search" role="combobox" aria-label="' + esc(T('find')) + '" aria-expanded="true" aria-controls="desk-cmd-l" aria-autocomplete="list" autocomplete="off" spellcheck="false" dir="auto"><kbd>Esc</kbd></div>' +
        '<ul id="desk-cmd-l" role="listbox"></ul><p class="cmd-ft"></p>';
      document.body.appendChild(cmd);
      list = $('ul', cmd);
      var inpt = $('input', cmd);
      inpt.addEventListener('input', function () {
        at = 0;
        /* Go to: the 2 letters of a code open it at once (Alt+G, I, N = new invoice) */
        var v = inpt.value.trim().toUpperCase();
        if (goMode && /^[A-Z]{2}$/.test(v)) { var hitc = items.filter(function (x) { return x.code === v; })[0]; if (hitc) { picked = true; cmd.close(); setTimeout(hitc.run, 0); return; } }
        draw(inpt.value);
      });
      inpt.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (shown.length) { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); } }
        else if (e.key === 'Enter') { e.preventDefault(); pick(at); }
        else if (e.key === 'Escape') { e.preventDefault(); cmd.close(); }
      });
      list.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) pick(+li.getAttribute('data-i')); });
      list.addEventListener('mousemove', function (e) { var li = e.target.closest('li[data-i]'); if (li && +li.getAttribute('data-i') !== at) { at = +li.getAttribute('data-i'); mark(true); } });
      cmd.addEventListener('click', function (e) { if (e.target === cmd) cmd.close(); });
      cmd.addEventListener('close', function () {
        var b = back; back = null;
        /* after the dialog's own focus return: a field inside the App's document frame needs its window focused first */
        if (b && b.isConnected && !picked) setTimeout(function () { try { var w = b.ownerDocument.defaultView; if (w && w !== window) w.focus(); b.focus(); } catch (er) {} }, 0);
        picked = false;
      });
    }
    var inp = $('input', cmd);
    cmd.setAttribute('aria-label', T('find'));
    inp.placeholder = T(goMode ? 'go_ph' : 'ph'); inp.setAttribute('aria-label', T(goMode ? 'go_ph' : 'ph')); $('.cmd-ft', cmd).textContent = T(goMode ? 'go_ft' : 'cmdft');
    cmd.classList.toggle('cmd-go', goMode);
    items = goMode ? NS.deskKeys().map(function (x) { return { g: x.g, t: x.t, s: x.k, e: x.c, k: x.c, code: x.c, run: x.run }; }) : collect(); inp.value = ''; at = 0; draw('');
    back = from || (document.activeElement !== document.body ? document.activeElement : null);
    cmd.showModal(); inp.focus(); setTimeout(function () { if (cmd.open && document.activeElement !== inp) inp.focus(); }, 30);
    if (!goMode) dataItems().then(function (more) { items = items.concat(more); if (cmd.open && inp.value) draw(inp.value); });
    /* other files add their own results (helppanel.js: help articles), each a function giving items or a promise of them */
    if (!goMode) (NS.cmdMore || []).forEach(function (f) { Promise.resolve().then(f).then(function (more) { items = items.concat(more || []); if (cmd.open && inp.value) draw(inp.value); }).catch(function () {}); });
  }
  var GROUPS = ['go', 'rec', 'new', 'party', 'item', 'doc', 'help', 'act'];
  var MSLIB = '/assets/vendor/minisearch-7.2.0.js', msIx = null, msFor = null, msLen = -1;
  function fuzzyIx() {
    if (!window.MiniSearch) { NS.loadJs(MSLIB).catch(function () {}); return null; }
    if (msIx && msFor === items && msLen === items.length) return msIx;
    msIx = new window.MiniSearch({ fields: ['t', 's', 'e'], idField: 'id', searchOptions: { boost: { t: 3 } } });
    msIx.addAll(items.map(function (x, i) { return { id: i, t: String(x.t || ''), s: String(x.s || ''), e: String(x.e || '') }; }));
    msFor = items; msLen = items.length; return msIx;
  }
  /* everyday words -> the tool names they mean (audit 4 Dec). A phrase matches whole words of the query. */
  var SYN = [
    ['upi qr', ['upi', 'free tools', 'gst invoice']], ['upi', ['free tools', 'gst invoice']], ['qr code', ['qr', 'barcode', 'free tools']], ['qr', ['barcode', 'free tools']],
    ['payment link', ['dues', 'upi', 'receipt']], ['udhar', ['khata', 'dues']], ['udhaar', ['khata', 'dues']], ['hisab', ['khata', 'cash book']], ['bahi', ['khata', 'cash book']],
    ['estimate', ['quotation']], ['kacha bill', ['cash memo', 'quotation']], ['delivery note', ['challan']], ['packing list', ['challan']], ['bill book', ['invoice', 'cash memo']],
    ['day book', ['cash book', 'day book']], ['stock register', ['stock']], ['inventory', ['stock']], ['pf', ['salary']], ['esi', ['salary']], ['payslip', ['salary']], ['pay slip', ['salary']],
    ['pan card', ['pan', 'tds']], ['rent agreement', ['rent', 'agreement']], ['gst return', ['gstr', 'cmp-08']], ['gst filing', ['gstr', 'cmp-08']], ['tds return', ['tds']],
    ['gst rate', ['hsn']], ['gst number', ['gstin']], ['gst no', ['gstin']], ['bank reconciliation', ['bank']], ['ledger', ['khata', 'ledger']]
  ];
  function draw(qs) {
    var words = qs.toLowerCase().split(/\s+/).filter(Boolean);
    /* audit 3 Dec: everyday phrasings ("gst return", "gstr 1 json", "invoice format online") also find the screen: words that only
       describe the kind of thing ask nothing of the match, as long as one real word is left */
    var FILL = { 'return': 1, returns: 1, json: 1, file: 1, files: 1, format: 1, formats: 1, online: 1, free: 1, software: 1, app: 1, tool: 1, tools: 1, maker: 1, make: 1, generator: 1, 'for': 1, the: 1, a: 1, an: 1, of: 1, to: 1, 'in': 1, how: 1, my: 1, kaise: 1, banaye: 1 };
    var real = words.filter(function (w) { return !FILL[w]; }); if (real.length) words = real;
    var one = goMode && /^[a-z]$/i.test(qs.trim()) ? qs.trim().toUpperCase() : '';
    var has = function (ws) { return function (x) { var h = (x.t + ' ' + (x.s || '') + ' ' + (x.e || '')).toLowerCase(); return ws.every(function (w) { return h.indexOf(w) >= 0; }); }; };
    var hit = one ? items.filter(function (x) { return x.code && x.code.charAt(0) === one; }) : items.filter(has(words));
    /* audit 4 Dec: everyday names for a tool ("upi qr", "udhar", "estimate", "delivery note", "pf esi") also find it: each phrase
       below adds the tools it means, after the exact matches */
    if (!one) {
      /* the tools a phrase means come first (its own words may also match plainer pages); a shorter phrase inside a longer one
         that already matched ("qr" in "upi qr") adds nothing more */
      var q2 = ' ' + qs.toLowerCase().replace(/\s+/g, ' ').trim() + ' ', seen2 = new Set(), first = [], used = [];
      SYN.forEach(function (r) {
        if (q2.indexOf(' ' + r[0] + ' ') < 0 || used.some(function (u) { return u.indexOf(r[0]) >= 0; })) return;
        used.push(r[0]);
        r[1].forEach(function (alt) { items.filter(has(alt.split(' '))).forEach(function (x) { if (!seen2.has(x)) { seen2.add(x); first.push(x); } }); });
      });
      if (first.length) hit = first.concat(hit.filter(function (x) { return !seen2.has(x); }));
    }
    /* close matches (MiniSearch 7.2.0, MIT, kept in /assets/vendor/): a typing mistake or half a word still finds the party, item
       or screen ("sharma tradrs" finds Sharma Traders). Exact matches stay first; close ones follow, best first. */
    if (!one && words.length && qs.trim().length >= 3 && hit.length < 6) {
      var ms = fuzzyIx(); if (ms) { var seen = new Set(hit); ms.search(qs, { fuzzy: 0.25, prefix: true, combineWith: 'AND' }).slice(0, 12).forEach(function (r) { var x = items[r.id]; if (x && !seen.has(x)) { seen.add(x); hit.push(x); } }); }
    }
    if (!words.length && !goMode) hit = hit.filter(function (x) { return !x.off && x.g !== 'doc' && x.g !== 'party' && x.g !== 'item' && x.g !== 'new' && x.g !== 'help'; });
    else hit = hit.filter(function (x) { return !x.off; });   /* strict (owner 2026-11-18): a tool switched off for this type of business is not offered */   /* what is switched off comes last, so it never pushes the business's own tools down */
    shown = []; var html = '';
    GROUPS.forEach(function (g) {
      var part = hit.filter(function (x) { return x.g === g; }).slice(0, goMode ? 99 : words.length ? 8 : 12);
      if (!part.length) return;
      html += '<li class="cmd-g" role="presentation">' + esc(T('g_' + g)) + '</li>';
      part.forEach(function (x) {
        var i = shown.length; shown.push(x);
        html += '<li role="option" id="cmd-o' + i + '" data-i="' + i + '"><span class="ct">' + esc(x.t) + (x.s ? '<small>' + esc(x.s) + '</small>' : '') + '</span>' + (x.k ? '<kbd>' + esc(x.k) + '</kbd>' : '') + '</li>';
      });
    });
    list.innerHTML = html || '<li class="cmd-none" role="presentation">' + esc(T('none')) + '</li>';
    mark();
  }
  function mark(noScroll) {
    $$('li[role=option]', list).forEach(function (li) { li.setAttribute('aria-selected', String(+li.getAttribute('data-i') === at)); });
    var cur = $('#cmd-o' + at, list), inp = $('input', cmd);
    if (cur) { inp.setAttribute('aria-activedescendant', cur.id); if (!noScroll) cur.scrollIntoView({ block: 'nearest' }); } else inp.removeAttribute('aria-activedescendant');
  }
  function pick(i) { var x = shown[i]; if (!x) return; picked = true; cmd.close(); setTimeout(x.run, 0); }
  /* a document inside the App's frame sends its Ctrl K here (inapp.js): the box opens, takes the cursor, and Esc gives it back to that field */
  NS.deskPalette = function (from) { if (cmd && cmd.open) cmd.close(); else palette(from); };

  /* ---------- the voucher screen (moved here from app.js so every site and tool has it): every entry form (#app-form) is a full screen beside the side menu, not a box over the page
     (owner 2026-11-18). Title bar with Back, the form, a Save bar that stays at the bottom. Leaving with unsaved typing asks first
     (Esc, Back, Cancel, an F key for another entry). Small questions stay small boxes. ---------- */
  function voucherScreen(d) {
    if (!d) {
      /* every site and tool (owner 2026-11-18): the App's entry form, the b2 boxes, and any box with an entry form */
      var af = $('#app-form'); if (af) voucherScreen(af);   /* never call with no box: that would start this again, for ever */
      $$('dialog.b2-dlg').forEach(function (x) { voucherScreen(x); });
      new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.matches('dialog.b2-dlg')) voucherScreen(n); }); }); }).observe(document.body, { childList: true });
      /* any other box with an entry form (a Save button and a title bar) becomes a voucher screen when it opens; questions, search,
         help, the setup and other small boxes stay small. Some boxes draw their whole inside again at every opening: dressed each time */
      var SMALL = '#desk-ask,#ns-wncard,#ns-inst,#desk-cmd,#desk-keys,#ns-help,.nsf-dlg,.pk-dlg,.bz-dlg,#ns-mydata,.cap-dlg,#ns-tell,#ns-series,.sf-gate,.help-pnl,.qe-cus,.vt-cpd,.vt-ask';
      var open0 = HTMLDialogElement.prototype.showModal;
      HTMLDialogElement.prototype.showModal = function () {
        try { if (this.classList.contains('vs')) vsDress(this, 1); else if (!this.matches(SMALL) && $('.dlg-hd,.dlg-h', this) && $('input:not([type=hidden]),select,textarea,table,button[type=submit]', this)) voucherScreen(this);   /* any titled box with fields or a list (a tool's rooms, diary, stock...) */ } catch (e) {}
        this._at = Date.now();
        if (NS.pickSet) NS.pickSet(this);
        /* an entry screen opens WITHOUT locking the page (multitasking): the title bar (bell, search, Help), the side menu and the
           status bar stay usable; a newer screen sits above an older one. Small boxes and questions still lock the page. */
        if (this.classList.contains('vs')) {
          VSZ += 1; this.style.zIndex = String(VSZ); vsHist(this);
          var r0 = HTMLDialogElement.prototype.show.apply(this, arguments);
          frVs(); this.addEventListener('close', frVs, { once: true });
          return r0;
        }
        return open0.apply(this, arguments);
      };
      return;
    }
    if (d.classList.contains('vs')) return;
    d.classList.add('vs', 'hub-dlg');
    /* Back asks first when something is typed (before the box's own close listener runs) */
    d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.vs-back')) { e.preventDefault(); e.stopPropagation(); NS.vsLeave(null, d); } }, true);
    d.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('form')) d.setAttribute('data-dirty', '1'); });
    d.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('form')) d.setAttribute('data-dirty', '1'); });
    /* the other parts' boxes get the same keys as the App's own entry form: Ctrl+S saves, Enter goes to the next box */
    if (d.id !== 'app-form') d.addEventListener('keydown', function (e) {
      if (e.defaultPrevented) return;   /* a box's own keys handled it (quick add: P4-17, saved twice) */
      var k = (e.key || '').toLowerCase(), t = e.target, sb = $('button[type=submit]', d), f = sb && sb.closest('form');
      if (!f) return;
      if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 's') { e.preventDefault(); if (f.requestSubmit) f.requestSubmit(sb); else sb.click(); return; }
      if (k !== 'enter' || e.shiftKey || e.ctrlKey || !t || !/^(INPUT|SELECT)$/.test(t.tagName) || /^(checkbox|radio|file|submit|button)$/.test(t.type)) return;
      var all = $$('input,select', f).filter(function (x) { return !x.disabled && x.type !== 'hidden' && x.type !== 'file' && x.type !== 'checkbox' && x.offsetParent !== null && !x.closest('details:not([open])'); });
      var i = all.indexOf(t); if (i >= 0 && i < all.length - 1) { e.preventDefault(); NS.focusSel(all[i + 1]); }   /* the text is selected: typing 3 replaces a default 1 (F4-13) */
    });
    d.addEventListener('cancel', function (e) { if (d.getAttribute('data-dirty')) { e.preventDefault(); NS.vsLeave(null, d); } });
    d.addEventListener('close', function () { if (!d._parking) d.removeAttribute('data-dirty'); });
    /* a form drawn again inside the box (the App's entry form, the b2 boxes) is dressed again */
    new MutationObserver(function () { vsDress(d); }).observe(d, { childList: true, subtree: false });
    $$('form', d).forEach(function (f) { new MutationObserver(function () { vsDress(d); }).observe(f, { childList: true }); });
    vsDress(d);
  }
  /* ---------- phones: the buttons of a voucher or document are the bottom menu (owner 1 Dec 2026), an icon and a name each. What does
     not fit, what deletes or cancels, and the voucher's own List, Copy, First and Last go under More. The REAL buttons stay where
     they are (only hidden), so every rule on them still works; More presses the real one. Upright phones only: sideways there is no room. */
  var NBV = window.matchMedia('(max-width:860px) and (min-height:501px)'), NBM = window.matchMedia('(max-width:960px) and (min-height:501px)'), nbDlg = null;
  var NBTOP = '[data-vtnav=first],[data-vtnav=last],[data-vtnav=list],[data-vtnav=copy],[data-vtnav=einv]', NBIC = { first: 'up', last: 'down', list: 'list', copy: 'copy', einv: 'file' };
  function nbName(b) {
    var k = b.getAttribute('data-vtnav');
    return ((k === 'first' || k === 'last' ? b.getAttribute('title') : b.textContent) || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
  }
  function nbRank(b) {
    if (b.matches('[data-vtedit],[data-do=save]') || (b.type === 'submit' && b.classList.contains('primary'))) return 0;
    if (b.classList.contains('danger')) return 5;
    if (b.matches('[data-close],[data-cancel],[data-x],[data-orx],[data-no]')) return 6;
    if (b.classList.contains('primary') || b.matches('[data-vtprint],[data-do=print]')) return 1;
    if (b.matches('[data-vtnew],[data-vtpv],.appdoc-pvb,[data-ic=print],[data-ic=share],[data-do=share]')) return 2;
    return b.classList.contains('act-x') ? 4 : 3;
  }
  function nbSheet(items) {
    if (!nbDlg) {
      nbDlg = NS.el('dialog', { 'class': 'nb-sheet', 'data-still': '', 'aria-labelledby': 'nb-h' });
      document.body.appendChild(nbDlg);
      nbDlg.addEventListener('click', function (e) {
        var b = e.target.closest('[data-nbi]'), real = b && nbDlg._items[+b.getAttribute('data-nbi')];
        if (b || e.target === nbDlg || e.target.closest('[data-nbx]')) nbDlg.close();
        if (real && real.isConnected && !real.disabled) real.click();
      });
    }
    nbDlg._items = items;
    nbDlg.innerHTML = '<div class="nb-top"><b id="nb-h">' + esc(NS.t('desk.more')) + '</b><button type="button" class="icon-btn" data-nbx data-noic aria-label="' + esc(NS.t('close')) + '">' + (NS.icSvg('x') || '✕') + '</button></div><ul>' +
      items.map(function (b, i) {
        var svg = !b.hasAttribute('data-vtnav') && $('svg.bi', b), k = NBIC[b.getAttribute('data-vtnav')];
        return '<li><button type="button" data-nbi="' + i + '" data-noic' + (b.classList.contains('danger') ? ' class="bad"' : '') + '>' + (svg ? svg.outerHTML : NS.icSvg(k || 'go')) + '<span>' + esc(nbName(b)) + '</span></button></li>';
      }).join('') + '</ul>';
    nbDlg.showModal();
  }
  function nbFit(ft) {
    var box = ft._nbBox, on = (box ? NBV : NBM).matches, mo = ft._nbMo, more = $(':scope>[data-nbmore]', ft), busy = document.activeElement === more;
    if (mo) mo.disconnect();
    var all = [].filter.call(ft.children, function (b) { return b.matches('button,a.btn') && b !== more; });
    all.forEach(function (b) { b.classList.remove('nb-x'); });
    if (box) box.classList.toggle('nb-on', on);
    var rest = [];
    if (on) {
      var seen = all.filter(function (b) { return !b.hidden && getComputedStyle(b).display !== 'none'; });
      var top = box ? $$(NBTOP, box).filter(function (b) { return !b.disabled && !b.hidden; }) : [];
      var cap = window.innerWidth < 340 ? 4 : 5, risky = seen.length > 2 && seen.some(function (b) { return nbRank(b) === 5; });
      if (top.length || risky || seen.length > cap) {
        var show = seen.map(function (b, i) { return { b: b, r: nbRank(b), i: i }; }).filter(function (x) { return x.r < 5; })
          .sort(function (x, y) { return x.r - y.r || x.i - y.i; }).slice(0, cap - 1).map(function (x) { return x.b; });
        rest = seen.filter(function (b) { return show.indexOf(b) < 0; });
        rest.forEach(function (b) { b.classList.add('nb-x'); });
        /* Back at the top already closes the screen: "Cancel" beside "Cancel voucher" would only confuse */
        if (box && $('.vs-back', box)) rest = rest.filter(function (b) { return nbRank(b) !== 6; });
        /* the voucher's own tools first, then the other buttons, with deleting and leaving last */
        rest = top.concat(rest.map(function (b, i) { return { b: b, r: nbRank(b), i: i }; }).sort(function (x, y) { return x.r - y.r || x.i - y.i; }).map(function (x) { return x.b; }));
      }
    }
    ft._nbRest = rest;
    if (rest.length) {
      if (!more) {
        more = NS.el('button', { type: 'button', 'class': 'btn nb-more', 'data-nbmore': '', 'data-noic': '', 'aria-haspopup': 'dialog' });
        more.addEventListener('click', function () { nbSheet(ft._nbRest.filter(function (b) { return b.isConnected && !b.disabled; })); });
      }
      var html = NS.icSvg('more') + '<span>' + esc(NS.t('desk.more')) + '</span>';
      if (more._h !== html) { more._h = html; more.innerHTML = html; }
      if (ft.lastElementChild !== more) { ft.appendChild(more); if (busy) more.focus(); }
    } else if (more) more.remove();
    if (mo) {
      var o = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'disabled'] };
      mo.observe(ft, o);
      if (box && $('.dlg-hd,.dlg-h', box)) mo.observe($('.dlg-hd,.dlg-h', box), { childList: true, subtree: true });
    }
  }
  function navBar(ft, box) {
    if (!ft || ft._nbMo || $('input:not([type=hidden]),select,textarea,[role=alert],[aria-live]', ft)) return;   /* a row that also asks or says something stays a row */
    ft._nbBox = box || null; ft.classList.add('nbar');
    var due = 0;
    ft._nbMo = new MutationObserver(function () { if (!due) due = setTimeout(function () { due = 0; if (ft.isConnected) nbFit(ft); }, 0); });
    nbFit(ft);
  }
  function navBars() { $$('#tool .actions,.appdoc-bar').forEach(function (x) { navBar(x); }); $$('.nbar').forEach(nbFit); }
  window.addEventListener('resize', navBars); document.addEventListener('ns-lang', navBars);
  [0, 400, 1500].forEach(function (ms) { setTimeout(navBars, ms); });   /* makers draw their buttons after this file */

  /* the title bar's close button becomes Back; the Save bar gets the keys to remember; a new form starts clean at the top */
  function vsDress(d, opening) {
    var back = $('.vs-back', d) || $('.dlg-hd .icon-btn', d) || $('.dlg-hd [data-x]', d) || $('.dlg-h form[method=dialog] button', d) || $('.dlg-h > button:last-child', d);
    if (!back) {   /* phone test 21 Nov: a title bar with no close button (Additional cost) left only Cancel at the very bottom */
      var hd0 = $('.dlg-hd,.dlg-h', d);
      if (hd0) { back = NS.el('button', { type: 'button' }); hd0.insertBefore(back, hd0.firstChild); }
    }
    if (back && !back.classList.contains('vs-back')) {
      back.removeAttribute('onclick'); back.type = 'button'; back.className = 'btn sm vs-back'; back.setAttribute('aria-keyshortcuts', 'Escape');
      back.innerHTML = '<span data-i18n="app.back">' + esc(NS.t('app.back')) + '</span>';
    }
    var sb = $('button[type=submit]', d), ft = sb && (sb.closest('.dlg-foot,.btns,.dlg-f') || sb.parentNode);
    if (ft) ft.classList.add('vs-foot');
    if (ft && ft.matches('.dlg-foot,.btns,.dlg-f')) navBar(ft, d);
    if (ft && !$('.vs-keys', ft)) ft.insertAdjacentHTML('beforeend', '<span class="vs-keys" aria-hidden="true">' + esc(NS.t('app.vs_keys')) + '</span>');
    /* a clean start only when the screen opens or ANOTHER form is drawn in it (its own Save button or first form is new). A line that is only
       added to the same form, such as the party's balance, is not a new form: it used to wipe the mark that something was entered, so the
       phone's Back closed the voucher without asking (found on 1 Dec 2026) */
    var form0 = sb || $('form', d) || d.firstElementChild, same = !opening && d._vsForm === form0;
    d._vsForm = form0;
    if (d._resuming || Date.now() - (d._resumeAt || 0) < 1500) { d._resuming = false; return; }   /* a parked entry comes back as it was */
    if (same) return;
    d.removeAttribute('data-dirty'); d.scrollTop = 0;
  }
  /* phone test 21 Nov 2026: the phone's Back button (and the browser's Back) closes the open entry screen instead of leaving
     the App and losing the entry. Each entry screen is one step in the browser history (same address); Back takes that step
     away: the screen closes, asking first when something is typed (Stay puts the step back). Closing it any other way takes
     the step away too, without moving the page. */
  var popSkip = 0;
  /* phone test 21 Nov: inside the App's frame an entry screen showed the App's Back row AND its own Back: while one is open, the
     App's row steps aside (same site, so the frame can tell the App directly) */
  function frVs() {
    if (!document.documentElement.classList.contains('embed')) return;
    try {
      var pd = window.parent.document.documentElement, on = !!document.querySelector('dialog.vs[open]');
      if (pd.classList.contains('fr-vs') !== on) { pd.classList.toggle('fr-vs', on); window.parent.dispatchEvent(new Event('resize')); }
    } catch (e) {}
  }
  /* Chrome on Android skips history steps a page adds, so its Back key never reached them (tested on Android 16): where the browser
     has close watchers (Chrome 120+), the phone's Back closes the entry screen through one; elsewhere the history step is used */
  function vsLeaveAsk(d, stay) {
    if (NS.pkBack && NS.pkBack()) { stay(); return; }   /* a list of names is open over the voucher: Back closes only the list */
    if (!d.getAttribute('data-dirty')) { d.close(); return; }
    NS.ask(NS.t('app.vs_leave'), { ok: NS.t('app.vs_discard'), no: NS.t('app.vs_stay'), danger: 1 }).then(function (y) {
      if (y) { d.removeAttribute('data-dirty'); d.close(); return; }
      stay();
      var x = $('input,select', d); if (x) x.focus();
    });
  }
  /* the watcher is made just after the screen shows and made again at each tap inside it: Chrome only gives the Back key to a
     close watcher that is new enough (one made while the screen was opening never got it on Android 16) */
  function vsUnwatch(d) { if (d._cw) { var w = d._cw; d._cw = null; w.onclose = null; try { w.destroy(); } catch (e) {} } }
  function vsWatchNow(d) {
    if (!d.open) return;
    vsUnwatch(d);
    try { d._cw = new CloseWatcher(); } catch (e) { d._cw = null; return; }
    d._cw.onclose = function () { d._cw = null; if (d.open) vsLeaveAsk(d, function () { vsWatchNow(d); }); };
  }
  function vsWatch(d) {
    setTimeout(function () { vsWatchNow(d); }, 0);
    if (d._cwWired) return;
    d._cwWired = 1;
    /* after the tap or key press has counted as the user's action (a touch counts when the finger lifts, so not pointerdown) */
    var re = function () { if (d.open) vsWatchNow(d); };
    d.addEventListener('click', re, true);
    d.addEventListener('input', re, true);
    d.addEventListener('close', function () { vsUnwatch(d); });
  }
  function vsHist(d) {
    if (typeof CloseWatcher === 'function') { vsWatch(d); return; }
    if (d._hist) return;
    d._hist = 1;
    try { history.pushState({ nsvs: Date.now() }, ''); } catch (e) { d._hist = 0; return; }
    if (d._histWired) return;
    d._histWired = 1;
    d.addEventListener('close', function () {
      if (!d._hist) return;
      d._hist = 0;
      if (history.state && history.state.nsvs) { popSkip += 1; history.back(); }
    });
  }
  window.addEventListener('popstate', function () {
    if (popSkip) { popSkip -= 1; return; }
    var open = $$('dialog.vs[open]').filter(function (x) { return x._hist; }).sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); })[0];
    if (!open) return;
    open._hist = 0;   /* the step is already gone */
    vsLeaveAsk(open, function () { vsHist(open); });   /* staying: the step comes back, so the next Back asks again */
  });
  /* leave the voucher screen; with typing in it, ask first. then = what to open next (an F key) */
  /* Esc on an entry screen (it is not a locked box, so the browser does not do it): the top one goes back, asking first when typed */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented || $('dialog:modal')) return;
    var open = $$('dialog.vs[open]'); if (!open.length) return;
    var d = open.sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); })[0];
    e.preventDefault(); var ev = new Event('cancel', { cancelable: true }); if (d.dispatchEvent(ev)) d.close();
  });
  /* Esc on any other App screen goes one level up, like Tally: the screen's own Back, else the Dashboard.
     In a box being typed in, the first Esc only leaves the box. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]') || !A() || root.classList.contains('side-open')) return;
    if ($('.mb-drop')) return;
    var t = e.target; if (NS.typingIn(t)) { t.blur(); return; }
    var h = location.hash.replace(/^#/, ''); if (!h || h === 'home') return;
    var tr = A().trail && A().trail();   /* ERP review R-1: one level up = the screen the user came from (reports.js puts the row back) */
    if (tr && tr.length > 1 && !/^do\//.test(h)) { e.preventDefault(); history.back(); return; }
    var vis = function (n) { return n && n.offsetParent !== null; };
    var bk = $$('[data-fback]').filter(vis)[0] || $$('#main a.link[href^="#"]').filter(function (a) { return vis(a) && /^\s*‹|back/i.test(a.textContent); })[0];
    e.preventDefault();
    if (bk) bk.click(); else location.hash = 'home';
  });
  NS.vsLeave = function (then, d) {
    d = d || $('dialog.vs[open]');
    var go = function () { if (d) { d.removeAttribute('data-dirty'); if (d.open) d.close(); } if (then) setTimeout(then, 0); };
    if (!d || !d.open || !d.getAttribute('data-dirty')) { go(); return; }
    NS.ask(NS.t('app.vs_leave'), { ok: NS.t('app.vs_discard'), no: NS.t('app.vs_stay'), danger: 1 }).then(function (y) { if (y) go(); else { var x = $('input,select', d); if (x) x.focus(); } });
  };
  voucherScreen();
  /* going to another screen (Ctrl K, an Alt or F key, a link) while an entry screen is open: the entry screen closes, asking first
     when something is typed (owner 2026-11-18: the party ledger did not show until Esc) */
  /* ---------- multitasking: an entry with typing in it is PARKED when another screen opens (a link, Ctrl K, an Alt key):
     it goes to the status bar as a button with its name, and that button brings it back exactly as it was (owner 2026-11-18).
     An entry with nothing typed simply closes. Parked boxes are closed without counting as closed (_parking), so a bill
     number kept for them is not let go. ---------- */
  var parked = [];   /* [{ list: [dialogs, bottom first], name }] */
  function taskName(list) {
    var top = list[list.length - 1], base = list[0];
    var t = (($('.dlg-hd h2,.dlg-h h2,h2', base) || {}).textContent || '').replace(/\s+/g, ' ').trim();
    var p = $('input[list="dl-party"],#b-name,#f-party', base), pv = p && p.value.trim();
    return (t || NS.t('desk.task')) + (pv ? ' · ' + pv : '') + (top !== base ? ' + ' + ((($('h2', top) || {}).textContent) || '').trim() : '');
  }
  function drawTray() {
    var tray = $('#ns-tasks');
    if (!tray && sbar) { tray = NS.el('div', { id: 'ns-tasks', 'class': 'task-tray', role: 'group' }); tray.setAttribute('aria-label', NS.t('desk.tasks')); sbar.insertBefore(tray, sbar.firstChild); }
    if (!tray) return;
    tray.hidden = !parked.length;
    tray.innerHTML = parked.length ? '<span class="tt-l">' + esc(NS.t('desk.tasks')) + '</span>' + parked.map(function (k, i) {
      return '<button type="button" class="tt-b" data-task="' + i + '" title="' + esc(NS.t('desk.resume')) + '">' + NS.icSvg('edit') + '<span>' + esc(k.name) + '</span></button>';
    }).join('') : '';
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-task]'); if (b) NS.vsResume(+b.getAttribute('data-task')); });
  /* the status bar never cuts a word in half (owner 25 Nov: "He…", "Last backup: tod"): when everything does not fit, whole
     items step aside, least needed first, and come back when there is room again */
  var SBFIT = ['[data-s-path]', '.s-copy', '[data-s-keys]', '.task-tray .tt-l', '[data-s-fy]', '[data-s-store]', '[data-s-backup]', '[data-s-net]'], sbT = 0, sbBusy = false;
  function sbFit() {
    var bar = $('[data-sbar]'); if (!bar || sbBusy || !bar.getClientRects().length) return;   /* a fixed bar has no offsetParent */
    sbBusy = true;
    $$('.sb-off', bar).forEach(function (x) { x.classList.remove('sb-off'); });
    var over = function () { var l = $('.s-l', bar); return bar.scrollWidth > bar.clientWidth + 1 || (l && l.scrollWidth > l.clientWidth + 1); };
    for (var i = 0; i < SBFIT.length && over(); i++) $$(SBFIT[i], bar).forEach(function (x) { x.classList.add('sb-off'); });
    sbBusy = false;
  }
  NS.sbFit = function () { clearTimeout(sbT); sbT = setTimeout(sbFit, 60); };
  window.addEventListener('resize', NS.sbFit);
  (function watch() {
    var bar = $('[data-sbar]'); if (!bar) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); return; }
    new MutationObserver(function () { if (!sbBusy) NS.sbFit(); }).observe(bar, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
    NS.sbFit();
  })();
  NS.vsPark = function (then) {
    var open = $$('dialog.vs[open]');
    if (!open.length) { if (then) then(); return; }
    if (!open.some(function (d) { return d.getAttribute('data-dirty'); })) { open.forEach(function (d) { d.close(); }); if (then) then(); return; }
    var task = { list: open, name: taskName(open) };
    for (var i = open.length - 1; i >= 0; i--) { var d = open[i]; d._parking = true; d._parked = task; d._scroll = d.scrollTop; d.addEventListener('close', function () { var x = this; setTimeout(function () { x._parking = false; }, 0); }, { once: true }); d.close(); }   /* the close event comes a moment later: the mark stays until it has run */
    parked.push(task); drawTray();
    NS.toast(NS.t('desk.parked', { n: task.name }));
    if (then) setTimeout(then, 0);
  };
  NS.vsResume = function (i) {
    var task = typeof i === 'number' ? parked[i] : parked.filter(function (k) { return k.list.indexOf(i) >= 0; })[0];
    if (!task) return;
    var go = function () {
      parked.splice(parked.indexOf(task), 1); drawTray();
      task.list.forEach(function (d) { if (!document.contains(d)) return; var dirty = d.getAttribute('data-dirty'); d._resuming = true; d._resumeAt = Date.now(); d.showModal(); d._parked = null; if (dirty) d.setAttribute('data-dirty', dirty); d.scrollTop = d._scroll || 0; });
      var top = task.list[task.list.length - 1], f = top && $('input:not([type=hidden]),select,textarea', top); if (f) f.focus();
    };
    if ($$('dialog.vs[open]').length) NS.vsPark(go); else go();
  };
  NS.vsDrop = function (d) { var task = parked.filter(function (k) { return k.list.indexOf(d) >= 0; })[0]; if (!task) return; parked.splice(parked.indexOf(task), 1); task.list.forEach(function (x) { x._parked = null; x.removeAttribute('data-dirty'); }); drawTray(); };
  NS.vsParked = function (d) { return !!(d && d._parked); };
  window.addEventListener('hashchange', function () {
    if ($$('dialog.vs[open]').some(function (d) { return Date.now() - (d._at || 0) > 400; })) NS.vsPark();
  });

  /* ---------- the folded side menu shows only icons: pointing at one (or moving onto it with Tab) shows its name and key
     beside it (owner 2026-11-18: "taking the cursor to the sidebar should say what this is") ---------- */
  (function sideTip() {
    var tip = null;
    function hide() { if (tip) tip.hidden = true; }
    function show(a) {
      if (!root.classList.contains('side-mini') || !a) return;
      var name = ($('span', a) || a).textContent.trim() || a.getAttribute('aria-label') || '';
      if (!name) return;
      if (!tip) { tip = NS.el('div', { 'class': 'side-tip', role: 'tooltip', id: 'side-tip' }); document.body.appendChild(tip); }
      var k = a.getAttribute('data-kh') || a.getAttribute('aria-keyshortcuts') || '';
      tip.innerHTML = esc(name) + (k ? ' <kbd>' + esc(k.replace(/\+/g, '+')) + '</kbd>' : '');
      tip.hidden = false;
      var r = a.getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl';
      tip.style.top = Math.max(4, r.top + r.height / 2 - tip.offsetHeight / 2) + 'px';
      if (rtl) { tip.style.left = ''; tip.style.right = (innerWidth - r.left + 8) + 'px'; } else { tip.style.right = ''; tip.style.left = (r.right + 8) + 'px'; }
      a.setAttribute('aria-describedby', 'side-tip');
    }
    document.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('#ns-side a, #ns-side button.side-fold'); if (a) show(a); else hide(); });
    document.addEventListener('focusin', function (e) { var a = e.target.closest && e.target.closest('#ns-side a'); if (a) show(a); else hide(); });
    document.addEventListener('scroll', hide, true);
    window.addEventListener('blur', hide);
  })();

  /* ---------- keyboard ---------- */
  var KEYS = [['Alt G', 'k_go'], ['Ctrl K', 'k_cmd'], ['Ctrl B', 'k_menu'], ['Alt 1 … 9', 'k_secs'], ['Alt Z1 … Z0', '+k_panel'], ['F3', '=app.biz'],
    ['Ctrl Shift F', 'k_find'], ['F1', 'k_hlp'], ['Ctrl /', 'k_help'], ['Ctrl S', 'k_save'], ['F2', 'k_qadd'], ['Ctrl P', 'k_print'], ['Esc', 'k_esc']];
  var keysDlg;
  function keysSheet() {
    if (!keysDlg) { keysDlg = NS.el('dialog', { id: 'desk-keys', class: 'desk-keys', 'aria-labelledby': 'desk-keys-h' }); document.body.appendChild(keysDlg); }
    keysDlg.innerHTML = '<div class="dk-hd"><h2 id="desk-keys-h">' + esc(T('keys')) + '</h2><span><a class="btn sm" href="' + (A() ? '/keyboard-shortcuts/' : appUrl('').replace(/#$/, '') + 'keyboard-shortcuts/') + '" data-dk-full>' + esc(T('k_full')) + '</a> ' + (registry().length ? '<button type="button" class="btn sm" data-dk-print>' + esc(NS.t('b.print')) + '</button> ' : '') + '<button type="button" class="icon-btn" aria-label="' + esc(NS.t('close')) + '" data-close>✕</button></span></div>' +
      '<h3 class="dk-g">' + esc(T('kg_gen')) + '</h3><table class="dk-t"><tbody>' + KEYS.filter(function (k) { return k[1].charAt(0) === '+' ? !!A() : k[1].charAt(0) !== '=' || A() && A().switchBiz && A().data().biz.length > 1; }).map(function (k) { return '<tr><th scope="row"><kbd>' + esc(k[0]) + '</kbd></th><td>' + esc(k[1].charAt(0) === '=' ? NS.t(k[1].slice(1)) : T(k[1].replace(/^\+/, ''))) + '</td></tr>'; }).join('') + '</tbody></table>' + toolTables() + '<p class="dk-note">' + esc(T('k_note')) + '</p>';
    $('[data-close]', keysDlg).onclick = function () { keysDlg.close(); };
    $('[data-dk-full]', keysDlg).addEventListener('click', function () { keysDlg.close(); });
    var pb = $('[data-dk-print]', keysDlg);
    /* print: the sheet is copied into a plain block (a modal window does not print well), everything else is hidden */
    if (pb) pb.onclick = function () {
      var box = NS.el('div', { id: 'dk-printarea' }), biz = A() && A().biz && A().biz();
      box.innerHTML = '<h1>NSBiz: ' + esc(T('keys')) + '</h1>' + (biz ? '<p>' + esc(biz.name) + '</p>' : '') + $$('.dk-g, .dk-t', keysDlg).map(function (n) { return n.outerHTML; }).join('');
      document.body.appendChild(box); keysDlg.close(); root.classList.add('dk-print');
      var done = function () { root.classList.remove('dk-print'); box.remove(); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done); setTimeout(function () { window.print(); }, 60);
    };
    keysDlg.showModal();
  }
  /* every tool: its key and its Go to code (Alt+G, then the 2 letters) */
  function toolTables() {
    var reg = NS.deskKeys(); if (!reg.length) return '';
    return [['rec', 'kg_rec'], ['go', 'kg_go'], ['new', 'kg_new']].map(function (g) {
      var rows = reg.filter(function (x) { return x.g === g[0]; });
      return rows.length ? '<h3 class="dk-g">' + esc(T(g[1])) + '</h3><table class="dk-t dk-3"><thead><tr><th scope="col">' + esc(T('k_what')) + '</th><th scope="col">' + esc(T('k_key')) + '</th><th scope="col">Alt G +</th></tr></thead><tbody>' +
        rows.map(function (x) { return '<tr><td>' + esc(x.t) + '</td><td>' + (x.k ? '<kbd>' + esc(x.k) + '</kbd>' : '') + '</td><td><kbd>' + esc(x.c) + '</kbd></td></tr>'; }).join('') + '</tbody></table>' : '';
    }).join('');
  }
  NS.deskKeysSheet = function () { keysSheet(); };
  function typing(e) { var t = e.target; return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && k === 'k') { e.preventDefault(); if (cmd && cmd.open) cmd.close(); else palette(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 'b' && !typing(e)) { e.preventDefault(); toggleMenu(); return; }
    if (e.key === 'Escape' && root.classList.contains('side-open')) { drawer(false); var b = $('[data-side-btn]'); if (b) b.focus(); return; }
    var vs = $('dialog.vs[open]');
    if ($('dialog[open]') && !(vs && $$('dialog[open]').length === 1)) return;
    var app = A();
    if (app && app.biz && e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey) {
      var cj = CAKEY[(e.code || '').replace('Key', '').toLowerCase()];
      /* AltGr (some Indian layouts) is Ctrl+Alt: while typing in a box, an AltGr letter stays a letter */
      if (cj && !(typing(e) && e.getModifierState && e.getModifierState('AltGraph'))) {
        e.preventDefault(); if (e.repeat) return;
        if (isOff(cj)) { NS.toast(NS.t('desk.offkey')); return; }
        if (vs) NS.vsPark(function () { caRun(cj); }); else caRun(cj);
        return;
      }
    }
    if (vs) {   /* on a voucher screen: F keys switch to another entry, Alt+G and the Alt letters leave it (asking first) */
      var fk2 = /^F([3-9]|10)$/.test(e.key) && !e.altKey && !e.shiftKey && !e.metaKey ? FKEY[(e.ctrlKey ? 'Ctrl+' : '') + e.key] : null;
      var al = e.altKey && !e.ctrlKey && !e.metaKey ? (e.code || '').replace('Key', '').toLowerCase() : '';
      if (fk2) { e.preventDefault(); if (!e.repeat) NS.vsLeave(function () { fRun(fk2); }); return; }
      if (al === 'g') { e.preventDefault(); if (!e.repeat) NS.vsPark(function () { palette(null, 'go'); }); return; }
      return;
    }
    /* F keys, Tally style (F8 sale, F9 purchase, F6 receipt, F5 payment, F4 contra, F7 journal, F10 expense, F3 business,
       Ctrl+F8 credit note, Ctrl+F9 debit note): only inside the App, where they never type a letter, so they work in any box */
    if (app && app.biz && /^F([3-9]|10)$/.test(e.key) && !e.altKey && !e.shiftKey && !e.metaKey) {
      var fk = FKEY[(e.ctrlKey ? 'Ctrl+' : '') + e.key];
      if (fk) { e.preventDefault(); if (!e.repeat) fRun(fk); }
      return;
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      var n = /^Digit([1-9])$/.exec(e.code || '');
      if (n) { var a = $$('#ns-side a[data-sec]').filter(function (x) { return !(NS.featHidden && NS.featHidden(x)); })[+n[1] - 1]; if (a) { e.preventDefault(); a.click(); a.focus(); } return; }
      var c = (e.code || '').replace('Key', '').toLowerCase();
      if (c === 'g' && app && app.biz) { e.preventDefault(); if (!e.repeat) palette(null, 'go'); return; }
      /* Alt + a letter: the letter of something on this screen (altkeys.js, 25 Nov 2026). The old App-wide letters
         (Alt+N, R, P, B, X, S, Q, H, L ...) are gone: F keys, Alt+G codes and Ctrl+Alt letters open the same things. */
      return;
    }
    /* combinations only, never a bare key (owner 19 Nov 2026): Ctrl+Shift+F searches the list on the screen, Ctrl+/ shows the keys */
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.shiftKey && (e.code === 'KeyF' || (e.key || '').toLowerCase() === 'f')) { var q = $('[data-q], main input[type=search]'); if (q) { e.preventDefault(); q.focus(); q.select(); } return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === '/' || e.code === 'Slash')) { e.preventDefault(); keysSheet(); return; }
  });

  window.addEventListener('online', net); window.addEventListener('offline', net);
  document.addEventListener('ns-lang', status);
  window.addEventListener('focus', status);
  document.addEventListener('ns-data', status);
  function init() { build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* What's new (App only, NS_CFG.wn = newest day + its first headline): a dot on the side menu link when the App changed since
   this person last opened What's new, and one slim note after an update. First visit: remembered quietly, no note. */
(function () {
  var W = window.NS_CFG && NS_CFG.wn;
  if (!W || window.top !== window || !window.NS) return;
  var SEEN = 'ns-wn-seen', NOTE = 'ns-wn-note', get = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return null; } };
  var put = function (k) { try { localStorage.setItem(k, W.d); } catch (e) {} };
  var seen = get(SEEN);
  if (seen === null) return;
  if (/\/whats-new\/$/.test(location.pathname)) [].forEach.call(document.querySelectorAll('#ns-side a[href$="whats-new/"]'), function (a) { a.setAttribute('aria-current', 'page'); });
  if (/\/whats-new\/$/.test(location.pathname) || !seen) { put(SEEN); put(NOTE); return; }
  if (seen >= W.d) return;
  function dot() { [].forEach.call(document.querySelectorAll('#ns-side a[href$="whats-new/"]'), function (a) { a.classList.add('wn-new'); }); }
  dot(); setTimeout(dot, 1500);
  if (get(NOTE) >= W.d) return;
  /* owner 21 Nov ("will anyone see what we did?"): after an update the App shows ONE card with the newest update's top lines,
     a link to everything and Got it; never again for that update. It waits until no entry screen or box is open. */
  function card() {
    if (!W.h || !W.h.length || document.getElementById('ns-wncard')) return note();
    if (document.querySelector('dialog[open]')) { setTimeout(card, 4000); return; }
    var link = document.querySelector('#ns-side a[href$="whats-new/"]'), href = link ? link.getAttribute('href') : '/whats-new/';
    var KW = { new: 'New', better: 'Better', fix: 'Fixed' };
    var d = NS.el('dialog', { id: 'ns-wncard', class: 'wn-card', 'aria-labelledby': 'ns-wncard-h' });
    d.innerHTML = '<p class="wn-card-k">' + NS.esc(NS.t('wn.card_k')) + '</p><h2 id="ns-wncard-h"></h2><ul class="wn-card-l"></ul>' +
      '<p class="wn-card-more soft"></p><div class="wn-card-b"><a class="btn" data-ic="new"></a><button type="button" class="btn primary" data-wn-ok data-noic></button></div>';
    NS.$('h2', d).textContent = W.n || NS.t('wn.title');
    NS.$('ul', d).innerHTML = W.h.map(function (x) {
      return '<li class="t-' + NS.esc(x[0]) + '"><span class="wn-tag">' + NS.esc(KW[x[0]] || '') + '</span><b>' + NS.esc(x[1]) + '</b><span>' + NS.esc(x[2] || '') + '</span></li>';
    }).join('');
    var more = (W.c || 0) - W.h.length;
    NS.$('.wn-card-more', d).textContent = more > 1 ? NS.t('wn.card_more', { n: more }) : more === 1 ? NS.t('wn.card_more1') : '';
    var a = NS.$('a', d); a.href = href; a.textContent = NS.t('wn.see');
    var ok = NS.$('[data-wn-ok]', d); ok.textContent = NS.t('wn.ok');
    var done = function () { put(NOTE); try { d.close(); } catch (e) {} d.remove(); };
    ok.onclick = done; a.addEventListener('click', function () { put(NOTE); put(SEEN); d.remove(); });
    d.addEventListener('cancel', function () { put(NOTE); });
    d.addEventListener('close', function () { put(NOTE); if (d.isConnected) d.remove(); });
    document.body.appendChild(d);
    try { d.showModal(); ok.focus(); } catch (e) { d.setAttribute('open', ''); }
  }
  function note() {
    if (document.getElementById('ns-wnnote')) return;
    var L = NS.lang ? NS.lang() : 'en', link = document.querySelector('#ns-side a[href$="whats-new/"]');
    var bar = NS.el('div', { id: 'ns-wnnote', class: 'remind', role: 'status' });
    bar.innerHTML = '<div class="wrap"><span></span><a class="btn primary" data-ic="new"></a><button type="button" class="btn" data-wn-ok></button></div>';
    NS.$('span', bar).textContent = NS.t('wn.note') + ' ' + ((W.t && (W.t[L] || W.t.en)) || '');
    var a = NS.$('a', bar); a.href = link ? link.getAttribute('href') : '/whats-new/'; a.textContent = NS.t('wn.see');
    var ok = NS.$('[data-wn-ok]', bar); ok.textContent = NS.t('wn.ok');
    ok.onclick = function () { put(NOTE); bar.remove(); };
    a.addEventListener('click', function () { put(NOTE); });
    document.body.appendChild(bar);   /* owner 20 Nov: at the bottom, above the status bar (desk.css #ns-wnnote), not above the screen */
    document.addEventListener('ns-lang', function () {
      var l2 = NS.lang(); NS.$('span', bar).textContent = NS.t('wn.note') + ' ' + ((W.t && (W.t[l2] || W.t.en)) || '');
      a.textContent = NS.t('wn.see'); ok.textContent = NS.t('wn.ok');
    });
  }
  if (document.readyState === 'complete') setTimeout(card, 2500); else window.addEventListener('load', function () { setTimeout(card, 2500); });
  /* opened from the App (it shows inside the App's frame, #do/page/whats-new/): seen (F1-14) */
  function seenNow() { put(SEEN); put(NOTE); [].forEach.call(document.querySelectorAll('#ns-side a.wn-new'), function (a) { a.classList.remove('wn-new'); }); var nb = document.getElementById('ns-wnnote'); if (nb) nb.remove(); }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="whats-new"]'); if (a) seenNow(); }, true);
  window.addEventListener('hashchange', function () { if (/whats-new/.test(location.hash)) seenNow(); });
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* helppanel.js */
try{(function(){"use strict";var h=NS.$,j=NS.$$,i=NS.esc;function u(e,n){return NS.t("hp."+e,n)}var N=window.NS_CFG&&NS_CFG.inApp,y={home:["dashboard","quick-entry","getting-started","search-and-shortcuts"],sales:["sales-screen","new-document-inside-the-app","repeating-bills"],money:["money-received","money-paid","opening-balances"],dues:["dues-and-reminders","party-ledger","interest-and-credit-limits"],parties:["party-ledger","group-reports"],st:["party-ledger","bill-wise-and-adjust","interest-and-credit-limits"],grp:["group-reports"],buy:["purchase-bill","expenses"],exp:["expenses"],cash:["cash-and-bank-books","cheques"],books:["cash-and-bank-books"],chq:["cheques"],stock:["stock-in-the-app"],b2make:["production"],b2job:["job-work"],b2jv:["journal-entries","receipt-payment-any-ledgers"],capl:["capital-and-loans"],b2fa:["fixed-assets"],fin:["final-accounts","trial-balance"],fam:["manufacturing-account","partnership-accounts","trust-income-expenditure"],b2year:["year-end"],reports:["reports-to-excel","gst-from-the-app"],acx:["gst-from-the-app"],stf:["process-salary","staff-salary-loans","attendance-pf-esi"],tdsr:["tds-on-bills-returns"],itx:["income-tax-planner"],bimp:["bank-statement-import"],mkimp:["marketplace-payment-reports","bank-statement-import"],day:["my-day","dues-and-reminders"],tools:["all-tools-by-job","new-document-inside-the-app"],packs:["trade-packs","additional-features"],features:["additional-features"],settings:["additional-features","where-data-is-kept"],coa:["final-accounts","trial-balance"],acl:["final-accounts","party-ledger"],dlist:["dues-and-reminders","party-ledger"],clist:["party-ledger","purchase-bill"],ssum:["sales-screen","reports-to-excel"],psum:["purchase-bill","reports-to-excel"],vreg:["money-received","money-paid"],cbsum:["cash-and-bank-books"],mprint:["sales-screen"],b2gd:["stock-in-the-app"],ord:["orders-and-pending-goods","receipt-notes-and-returns"],int:["interest-and-credit-limits","bill-wise-and-adjust"],bw:["bill-wise-and-adjust","interest-and-credit-limits","sales-and-purchase-ledgers","receipt-payment-any-ledgers"]};y.masters=(y.masters||[]).concat(["custom-fields"]),[["masters",["masters","bank-accounts","transporters-and-vehicles"]],["config",["voucher-screens","custom-fields"]],["sales",["voucher-screens","cancel-voucher"]],["buy",["voucher-screens","cancel-voucher"]],["money",["voucher-screens","cancel-voucher"]],["fin",["accounting-reports","working-period-and-drill-down"]],["coa",["accounting-reports"]],["os",["bill-wise-and-adjust","dues-and-reminders"]],["exc",["accounting-reports"]],["grp",["accounting-reports"]],["vreg",["accounting-reports"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),[["msg",["messages-sms-whatsapp","dues-and-reminders"]],["mig",["bring-data-from-other-software","opening-balances"]],["pd",["look-print-designs-envelopes"]],["env",["look-print-designs-envelopes"]],["inbox",["nsbiz-helper-add-on"]],["home",["look-print-designs-envelopes"]],["dues",["messages-sms-whatsapp"]],["settings",["nsbiz-helper-add-on"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),[["ftools",["free-tools"]],["pdffill",["pdf-tools","free-tools"]],["b2profit",["profit-report-and-salesmen"]],["b2sman",["profit-report-and-salesmen"]],["charts",["charts","accounting-reports"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),y.masters.sort(function(e,n){return(n==="masters")-(e==="masters")});var M={ifsc:["ifsc-code-checker","pin-code-finder"],pincode:["pin-code-finder","distance-calculator"],distance:["distance-calculator","pin-code-finder"]},s=null,x=null,U=!1;function W(){return location.origin}function q(){return N||s&&s.site||""}function $(){var e=NS.lang?NS.lang():"en";if(s&&s.want===e)return Promise.resolve(s);if(x&&x.want===e)return x;var n="/help/"+(N||A()||U?"all":"index"),t=function(a){return fetch(a,{cache:"no-cache"}).then(function(o){if(!o.ok)throw new Error(o.status);return o.json()})};return x=(e==="en"?t(n+".json"):t(n+"."+e+".json").then(function(a){return t(n+".json").then(function(o){var r={};return(a.articles||[]).forEach(function(f){r[(f.site||a.site)+"|"+f.slug]=1}),(o.articles||[]).forEach(function(f){r[(f.site||o.site)+"|"+f.slug]||a.articles.push(Object.assign({site:o.site,siteName:o.name,lang:"en"},f))}),a}).catch(function(){return a})}).catch(function(){return t(n+".json")})).catch(function(a){if(/all$/.test(n))return t("/help/index.json");throw a}).then(function(a){var o=(a.articles||[]).map(function(r){return Object.assign({site:a.site,siteName:a.name},r)});return o.forEach(function(r){r.lang=r.lang||a.lang||"en"}),s={site:N||a.site||(A()?"app":""),name:a.name||"",topics:a.topics||[],all:o,lang:a.lang||"en",want:e},A()&&!N&&(s.site="app"),s}).catch(function(a){throw x=null,a}),x.want=e,x}function A(){return!!(window.NSApp&&h("#app"))}function C(){return s?s.all.filter(function(e){return!e.site||e.site===q()}):[]}function V(){if(!s)return[];if(A()&&!N){var e=(location.hash||"#home").slice(1),n=e.split("/")[0]||"home";if(n==="do"){var t=e.split("/")[1],a=s.all.filter(function(r){return r.site===t}).slice(0,5);return a.length||!M[t]?a:s.all.filter(function(r){return r.site==="app"&&M[t].indexOf(r.slug)>=0}).sort(function(r,f){return M[t].indexOf(r.slug)-M[t].indexOf(f.slug)})}var o={};return s.all.forEach(function(r){r.site==="app"&&(o[r.slug]=r)}),(y[n]||y.home).map(function(r){return o[r]}).filter(Boolean)}return C().slice(0,5)}function _(e){return String(e||"").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(function(n){return n.length>1})}function X(e){var n=_(e);return!n.length||!s?[]:s.all.map(function(t){for(var a=(t.title+" "+(t.card||"")).toLowerCase(),o=((t.summary||"")+" "+(t.keywords||[]).join(" ")+" "+(t.topicName||"")+" "+(t.siteName||"")).toLowerCase(),r=0,f=0;f<n.length;f++){var E=n[f];if(a.indexOf(E)>=0)r+=3;else if(o.indexOf(E)>=0)r+=1;else return null}return t.site===q()&&(r+=1),{a:t,sc:r}}).filter(Boolean).sort(function(t,a){return a.sc-t.sc}).slice(0,30).map(function(t){return t.a})}function z(){var e=h("[data-help-find]");if(!e||e._on)return;e._on=1,e.getAttribute("data-help-find")==="all"&&(U=!0);var n=h("input",e),t=h(".hf-out",e),a;function o(d){return String(d||"").toLowerCase()}var r=" how what why when where which who can could do does did is are was the a an to of in on for and or my i me we our it this that with from by be at as if any not no will should would kaise kya kyon kab kahan kaun hai hain ka ki ke ko se me mein par aur ya kare karen karna karte hota hoti nu da di de vich te ate kiven ki hai ne ";function f(d){var l=_(d).filter(function(p){return r.indexOf(" "+p+" ")<0});return l.length?l:_(d)}function E(d){return d.length>4?d.replace(/(ies|es|s|ing|ed)$/,""):d}function m(d,l,p){var v=0,k=0;return d.forEach(function(g){var G=E(g);l.indexOf(G)>=0?(v+=3,k++):p.indexOf(G)>=0&&(v+=1,k++)}),k&&k>=Math.ceil(d.length/2)?v+k*2:0}function S(d){var l=[];return s.all.forEach(function(p){(p.faq||[]).forEach(function(v){var k=m(d,o(v[0]),o(v[1]));k&&l.push({a:p,f:v,sc:k})})}),l.sort(function(p,v){return v.sc-p.sc}).slice(0,5)}function T(d){return s.all.map(function(l){var p=m(d,o(l.title+" "+(l.card||"")),o((l.summary||"")+" "+(l.keywords||[]).join(" ")+" "+(l.topicName||"")+" "+(l.faq||[]).map(function(v){return v[0]}).join(" ")));return p?{a:l,sc:p+(l.site===q()?1:0)}:null}).filter(Boolean).sort(function(l,p){return p.sc-l.sc}).slice(0,8).map(function(l){return l.a})}function b(){var d=n.value.trim();if(!d){t.innerHTML="";return}$().then(function(){if(n.value.trim()===d){var l=f(d),p=T(l),v=S(l),k="";v.length&&(k+='<h3 class="hf-h">'+i(u("fq"))+"</h3>"+v.map(function(g){return'<details class="faq"><summary>'+i(g.f[0])+' <small class="hf-src">'+i(g.a.card||g.a.title)+"</small></summary><p>"+i(g.f[1])+'</p><p class="hf-more"><a href="'+i(D(g.a))+'">'+i(g.a.card||g.a.title)+" ›</a></p></details>"}).join("")),p.length&&(k+='<h3 class="hf-h">'+i(u("fa"))+'</h3><ul class="hf-list">'+p.map(function(g){return'<li><a href="'+i(D(g))+'"><b>'+i(g.card||g.title)+"</b><span>"+i(I(g.summary,120))+"</span>"+(g.site&&g.site!==s.site?"<small>"+i(g.siteName||g.site)+"</small>":"")+"</a></li>"}).join("")+"</ul>"),k+='<p class="hf-none">'+i(p.length||v.length?u("fnot"):u("fnone"))+' <button type="button" class="btn sm" data-hf-ask>'+i(u("fask"))+"</button></p>",t.innerHTML=k}},function(){t.innerHTML='<p class="soft">'+i(u("offline"))+"</p>"})}n.addEventListener("input",function(){clearTimeout(a),a=setTimeout(b,150)}),t.addEventListener("click",function(d){if(d.target.closest("[data-hf-ask]")){var l=h("#ask"),p=h(".help-ask textarea");p&&!p.value.trim()&&(p.value=n.value.trim()),l&&l.scrollIntoView({behavior:"smooth",block:"start"}),p&&setTimeout(function(){p.focus()},400)}}),/^#?q=/.test(location.hash)&&(n.value=decodeURIComponent(location.hash.replace(/^#?q=/,"")),b())}function D(e){return e.site&&e.site!==(s&&s.site)&&e.url||N&&e.url?e.url:e.path}var c,w,L,O="list";function J(){c=NS.el("dialog",{id:"ns-help",class:"help-pnl","aria-labelledby":"ns-help-t"}),c.innerHTML='<div class="hp-hd"><button type="button" class="icon-btn hp-back" data-hp-back hidden></button><h2 id="ns-help-t"></h2><button type="button" class="icon-btn" data-hp-x></button></div><div class="hp-find"><input type="search" dir="auto" autocomplete="off" spellcheck="false"></div><p class="hp-note" data-hp-note hidden></p><div class="hp-body" aria-live="polite"></div><p class="hp-ft"><a data-hp-all target="_blank" rel="noopener"></a></p>',document.body.appendChild(c),w=h(".hp-body",c),L=h("input",c),h("[data-hp-x]",c).addEventListener("click",function(){c.close()}),h("[data-hp-back]",c).addEventListener("click",function(){B(),L.focus()}),c.addEventListener("click",function(e){e.target===c&&c.close()}),L.addEventListener("input",function(){B()}),w.addEventListener("click",function(e){var n=e.target.closest("[data-hp-a]");if(n){e.preventDefault(),R(s.all[+n.getAttribute("data-hp-a")]);return}var t=e.target.closest("a[href]");if(t&&O==="art"&&/\/help\/[^#?]+/.test(t.pathname)&&/niveshsahayak\.in$|^localhost$|^127\.0\.0\.1$/.test(t.hostname)){var a=s&&s.all.filter(function(o){return t.pathname===o.path&&(t.host===location.host||o.url&&o.url.indexOf("//"+t.host+"/")>0)})[0];a&&(e.preventDefault(),R(a))}})}function K(){h("#ns-help-t",c).textContent=u("title"),h("[data-hp-x]",c).setAttribute("aria-label",NS.t("close")),h("[data-hp-x]",c).textContent="✕";var e=h("[data-hp-back]",c);e.setAttribute("aria-label",u("back")),e.textContent=document.documentElement.dir==="rtl"?"→":"←",L.placeholder=u("find"),L.setAttribute("aria-label",u("find"));var n=h("[data-hp-note]",c),t=NS.lang?NS.lang():"en";n.hidden=t==="en"||!!(s&&s.lang===t),n.textContent=u("en");var a=h("[data-hp-all]",c);a.textContent=u("all")+" ›",a.href=N&&s&&(C()[0]||{}).url?String((C()[0]||{}).url).replace(/\/help\/.*$/,"/help/"):"/help/"}function H(e,n){c||J(),K(),L.value=e||"",O="list",w.innerHTML='<p class="soft">'+i(u("loading"))+"</p>",c.open||c.showModal(),L.focus(),$().then(function(){K(),n?R(n):B()},function(){w.innerHTML='<p class="soft">'+i(u("offline"))+"</p>"})}function P(e){var n=s.all.indexOf(e);return'<li><button type="button" class="hp-it" data-hp-a="'+n+'"><b>'+i(e.card||e.title)+"</b><span>"+i(I(e.summary,110))+"</span>"+(e.site&&e.site!==s.site?"<small>"+i(e.siteName||e.site)+"</small>":"")+"</button></li>"}function I(e,n){return e=String(e||""),e.length>n?e.slice(0,n-1).replace(/\s+\S*$/,"")+"…":e}function B(){if(O="list",h("[data-hp-back]",c).hidden=!0,!!s){var e=L.value.trim(),n="";if(e){var t=X(e);n=t.length?"<h3>"+i(u("found",{n:t.length}))+'</h3><ul class="hp-l">'+t.map(P).join("")+"</ul>":'<p class="soft">'+i(u("none"))+"</p>"}else{var a=V(),o={};a.forEach(function(m){o[m.path+m.site]=1}),a.length&&(n+="<h3>"+i(u("screen"))+'</h3><ul class="hp-l">'+a.map(P).join("")+"</ul>");var r=C().filter(function(m){return!o[m.path+m.site]}),f={},E=[];r.forEach(function(m){var S=m.topicName||"";f[S]||(f[S]=[],E.push(S)),f[S].push(m)}),E.forEach(function(m){n+='<details class="hp-topic"><summary>'+i(m||u("more"))+' <span class="soft">('+f[m].length+')</span></summary><ul class="hp-l">'+f[m].map(P).join("")+"</ul></details>"}),n||(n='<p class="soft">'+i(u("none"))+"</p>")}w.innerHTML=n,w.scrollTop=0}}var F={};function R(e){if(e){O="art",h("[data-hp-back]",c).hidden=!1;var n=D(e),t=new URL(n,W()).href;w.innerHTML='<p class="soft">'+i(u("loading"))+"</p>",(F[t]?Promise.resolve(F[t]):fetch(t).then(function(a){if(!a.ok)throw new Error(a.status);return a.text()})).then(function(a){if(F[t]=a,O==="art"){var o=new DOMParser().parseFromString(a,"text/html"),r=o.querySelector(".help-art")||o.querySelector("main");if(!r)throw new Error("no article");j(".crumbs, .cta-box, script, .sponsor-slot, [data-sponsor]",r).forEach(function(b){b.remove()}),j("a[href]",r).forEach(function(b){b.setAttribute("href",new URL(b.getAttribute("href"),t).href),/\/help\//.test(b.getAttribute("href"))||(b.target="_blank",b.rel="noopener")}),j("img[src]",r).forEach(function(b){b.setAttribute("src",new URL(b.getAttribute("src"),t).href),b.loading="lazy"});var f=h("h1",r);if(f){var E=document.createElement("h3");E.className="hp-h1",E.innerHTML=f.innerHTML,f.replaceWith(E)}var m=e.lang||"en",S=/^(ur|ks|sd)$/.test(m);w.innerHTML=(m==="en"&&NS.lang&&NS.lang()!=="en"?'<p class="hp-note">'+i(u("en"))+"</p>":"")+'<article class="hp-art" lang="'+i(m)+'" dir="'+(S?"rtl":"ltr")+'">'+r.innerHTML+'</article><p class="hp-full"><a href="'+i(t)+'" target="_blank" rel="noopener">'+i(u("page"))+" ↗</a></p>",w.scrollTop=0;var T=h(".hp-h1",w);T&&(T.tabIndex=-1,T.focus())}}).catch(function(){w.innerHTML='<p class="soft">'+i(u("offline"))+'</p><p><a href="'+i(t)+'" target="_blank" rel="noopener">'+i(u("page"))+" ↗</a></p>"})}}NS.helpOpen=H,document.addEventListener("click",function(e){var n=e.target.closest("[data-help-open]");n&&(e.preventDefault(),H())}),document.addEventListener("keydown",function(e){e.key==="F1"&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(e.preventDefault(),c&&c.open?c.close():H())}),(NS.cmdMore=NS.cmdMore||[]).push(function(){return $().then(function(){return s.all.map(function(e){return{g:"help",t:e.card||e.title,s:e.site&&e.site!==s.site?e.siteName:I(e.summary,70),e:e.title+" "+(e.keywords||[]).join(" "),run:function(){H("",e)}}})}).catch(function(){return[]})}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",z):z()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* themes.js */
try{(function(){"use strict";var s=window.NS;if(!s)return;var d=document.documentElement,h=[{id:"",name:"Classic",note:"Side menu, top menus and a Shortcuts column. The teal and gold look",l:["#F6F8FB","#FFFFFF","#0F1B2A","#0B3B5B"],d:["#0B1420","#111D2B","#E6EDF5","#F5A524"]},{id:"blue",name:"Horizon",note:"Menus across the top, no side menu, coloured title bar, home as tiles. Calm blue",l:["#F3F7FD","#FFFFFF","#0F1E33","#1D4ED8"],d:["#0A1424","#101D33","#E8F0FC","#6EA8FF"]},{id:"earth",name:"Ledger book",note:"Serif type, ruled paper lines, an index-style side menu. Warm earth",l:["#FBF6EE","#FFFDF9","#2B2117","#9A4A1D"],d:["#1A140E","#231B13","#F3E9DA","#E8A15B"]},{id:"graphite",name:"Console",note:"Dense and square, an icon rail instead of the side menu, figures in mono type. Graphite",l:["#F1F2F4","#FFFFFF","#1C1F24","#2F6F5E"],d:["#0F1113","#16191C","#E4E7EB","#5DC9A8"]},{id:"contrast",name:"Clear",note:"Big text, big buttons and strong lines, one column. High contrast",l:["#FFFFFF","#FFFFFF","#000000","#000000"],d:["#000000","#000000","#FFFFFF","#FFE600"]},{id:"rose",name:"Boutique",note:"Side menu on the right, soft rounded cards, tile home. Rose",l:["#FFF5F7","#FFFFFF","#3B1020","#BE185D"],d:["#1F0A12","#2A1019","#FDE8EE","#F472A6"]},{id:"forest",name:"Accounts desk",note:"Boxy grid tables and a green menu bar, like desktop accounting software",l:["#EEF4EC","#FFFFFF","#10241A","#14532D"],d:["#0B1A12","#12251A","#E6F4EA","#6EE7A0"]},{id:"ocean",name:"Studio",note:"A white sheet on a tinted desk, floating side panel. Ocean teal",l:["#D9ECF1","#FFFFFF","#0B2530","#0E7490"],d:["#06171D","#0D2530","#E3F4F9","#5FD0EA"]},{id:"dock",name:"Launcher",note:"Big rounded tiles and a dock at the bottom, no side menu. Violet",l:["#F6F4FF","#FFFFFF","#1B1533","#5B3FD0"],d:["#120E24","#1A1533","#EEEAFC","#A895FF"]}],E=[["","Comfortable","Roomy rows and buttons"],["compact","Compact","More on one screen (computers)"]],v=[["","Normal"],["large","Large"],["xl","Extra large"]],c=s.esc||function(t){return String(t).replace(/[&<>"]/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]})};function i(t){try{return localStorage.getItem(t)||""}catch{return""}}function u(t,e){try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}function f(t){return h.some(function(e){return e.id===t})?t:""}function l(){var t=f(i("ns-pack")),e=i("ns-dens")==="compact"?"compact":"",a=/^(large|xl)$/.test(i("ns-tsize"))?i("ns-tsize"):"";[["data-pack",t],["data-dens",e],["data-tsize",a]].forEach(function(r){r[1]?d.setAttribute(r[0],r[1]):d.removeAttribute(r[0])})}function y(){var t=d.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}function A(t){t==="light"||t==="dark"?(d.setAttribute("data-theme",t),u("ns-theme",t)):(d.removeAttribute("data-theme"),u("ns-theme",""))}function B(t){var e=y()?t.d:t.l;return'<span class="th-mini" aria-hidden="true" style="background:'+e[0]+";border-color:"+e[2]+'55"><i class="th-bar" style="background:'+e[3]+'"></i><i class="th-card" style="background:'+e[1]+";border-color:"+e[2]+'33"><b style="background:'+e[2]+'"></b><b style="background:'+e[2]+';opacity:.45"></b><u style="background:'+e[3]+'"></u></i></span>'}function m(t,e,a,r){return'<div class="th-row'+(r?" th-wide":"")+'" role="radiogroup" aria-label="'+c(t)+'">'+e.map(function(o){var b=o[0]===a;return'<button type="button" role="radio" class="th-opt" aria-checked="'+b+'" data-th-'+t+'="'+c(o[0])+'"><span><b>'+c(o[1])+"</b>"+(o[2]?"<small>"+c(o[2])+"</small>":"")+"</span></button>"}).join("")+"</div>"}function g(){var t=f(i("ns-pack")),e=i("ns-dens")==="compact"?"compact":"",a=/^(large|xl)$/.test(i("ns-tsize"))?i("ns-tsize"):"",r=d.getAttribute("data-theme")||"";return'<div class="th-panel"><h3 class="th-h" id="th-h-pack">Colour pack</h3><div class="th-packs" role="radiogroup" aria-labelledby="th-h-pack">'+h.map(function(o){var b=o.id===t;return'<button type="button" role="radio" class="th-pack" aria-checked="'+b+'" data-th-pack="'+o.id+'">'+B(o)+"<span><b>"+c(o.name)+"</b><small>"+c(o.note)+"</small></span></button>"}).join("")+'</div><h3 class="th-h">Light or dark</h3>'+m("mode",[["","Like my device"],["light","Light"],["dark","Dark"]],r)+'<h3 class="th-h">Spacing</h3>'+m("dens",E,e)+'<h3 class="th-h">Text size</h3>'+m("size",v,a)+'<p class="th-note">Every pack has a light and a dark look. Printouts and PDFs always stay paper-like, whatever you choose here. Your choice is kept with your other settings, so it follows you to your other devices.</p></div>'}function F(t){t&&(t.innerHTML=g(),!t._thWired&&(t._thWired=!0,t.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-th-pack],[data-th-mode],[data-th-dens],[data-th-size]");a&&(a.hasAttribute("data-th-pack")?u("ns-pack",a.getAttribute("data-th-pack")):a.hasAttribute("data-th-mode")?A(a.getAttribute("data-th-mode")):a.hasAttribute("data-th-dens")?u("ns-dens",a.getAttribute("data-th-dens")):u("ns-tsize",a.getAttribute("data-th-size")),l(),D(t,a))})))}function D(t,e){var a=[].slice.call(e.attributes).filter(function(o){return/^data-th-/.test(o.name)})[0];t.innerHTML=g();var r=a&&t.querySelector("["+a.name+'="'+a.value+'"]');r&&r.focus()}s.theme={panel:F,apply:l,packs:h},window.NSTheme={panel:F,apply:l,open:k,packs:h};var n=null;function k(){n||(n=s.el("dialog",{class:"th-dlg","aria-labelledby":"th-dt"}),n.innerHTML='<div class="dlg-hd"><h2 id="th-dt">Look and feel</h2><button type="button" class="btn sm" data-thx data-noic>Done</button></div><div data-thbox></div>',document.body.appendChild(n),n.addEventListener("click",function(t){(t.target===n||t.target.closest("[data-thx]"))&&n.close()})),F(n.querySelector("[data-thbox]")),n.open||n.showModal()}var L='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.8-.4-1.1-.3-.4-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4c0-4.3-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>';function p(){s.$$("[data-theme-btn]").forEach(function(t){if(!t.parentNode.querySelector("[data-pack-btn]")){var e=s.el("button",{type:"button",class:"icon-btn","data-pack-btn":"","aria-label":"Look and feel: colours, spacing, text size",title:"Look and feel"});e.innerHTML=L,e.addEventListener("click",k),t.insertAdjacentElement("afterend",e)}})}document.addEventListener("ns-prefs",function(){l(),n&&n.open&&F(n.querySelector("[data-thbox]"))}),window.addEventListener("storage",function(t){/^ns-(pack|dens|tsize|theme)$/.test(t.key||"")&&l()}),l(),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p(),setTimeout(p,600)})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* contact.js */
try{(function(){"use strict";if(!window.NS||!NS.$)return;var f=NS.$,o=NS.esc,b=window.NS_CFG&&NS_CFG.contact,k=!!b&&/^https:\/\/formsubmit\.co\//.test(b),S="https://www.niveshsahayak.in/p/contact.html";function t(a){return NS.t("ct."+a)}var y={get:function(a){try{return localStorage.getItem(a)}catch{return null}},set:function(a,n){try{localStorage.setItem(a,n)}catch{}}},_=["err","bug","q","idea","other"],E=0;function T(a){return new Promise(function(n,r){var v=(window.NS_CFG&&NS_CFG.vault||"").replace(/vault\.html$/,"relay.html");if(!/relay\.html$/.test(v))return r(new Error("no"));var h=Date.now()+"-"+Math.random(),p=new URL(v).origin,c=!1,u,e=document.createElement("iframe");e.style.cssText="position:absolute;width:0;height:0;border:0;visibility:hidden",e.setAttribute("aria-hidden","true"),e.tabIndex=-1,e.title="";function d(i){c||(c=!0,clearTimeout(u),window.removeEventListener("message",g),e.parentNode&&e.parentNode.removeChild(e),i?n({ok:!0}):r(new Error("no")))}function g(i){var m=i.data;i.origin===p&&m&&m.ns==="contact-done"&&m.id===h&&d(!!m.ok)}window.addEventListener("message",g),u=setTimeout(function(){d(!1)},25e3),e.onload=function(){try{e.contentWindow.postMessage({ns:"contact-send",id:h,body:JSON.stringify(a)},p)}catch{d(!1)}},e.src=v,document.body.appendChild(e)})}function N(a){var n="ct"+ ++E,r=NS.el("form",{class:"ct-form",novalidate:""});r.innerHTML='<div class="ct-f"><label for="'+n+'-t">'+o(t("topic"))+'</label><select id="'+n+'-t" name="topic">'+_.map(function(e){return'<option value="'+e+'"'+(e===a?" selected":"")+">"+o(t("t_"+e))+"</option>"}).join("")+'</select></div><div class="ct-f"><label for="'+n+'-m">'+o(t("msg"))+'</label><textarea id="'+n+'-m" name="msg" rows="5" maxlength="3000" required placeholder="'+o(t("msg_ph"))+'"></textarea></div><div class="ct-2"><div class="ct-f"><label for="'+n+'-n">'+o(t("name"))+'</label><input id="'+n+'-n" name="name" maxlength="80" autocomplete="name"></div><div class="ct-f"><label for="'+n+'-r">'+o(t("reply"))+'</label><input id="'+n+'-r" name="reply" maxlength="120" autocomplete="email" inputmode="email"></div></div><div class="ct-hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div><p class="ct-priv">'+o(t("priv"))+'</p><p class="ct-out" role="status" aria-live="polite"></p><div class="ct-btns"><button type="submit" class="btn primary">'+o(t("send"))+"</button></div>";var v=Date.now(),h=f(".ct-out",r),p=f("[type=submit]",r);function c(e,d,g){h.className="ct-out"+(d?" bad":" ok"),h.innerHTML=o(e)+(g?' <a href="'+S+'" target="_blank" rel="noopener">'+o(t("other"))+"</a>":"")}function u(e){return r.elements.namedItem(e).value}return r.addEventListener("submit",function(e){e.preventDefault();var d=u("msg").trim();if(d.length<10){c(t("short"),!0),r.elements.namedItem("msg").focus();return}var g=+y.get("ns-ct-last")||0;if(Date.now()-g<6e4){c(t("wait"),!0);return}var i={topic:u("topic"),msg:d,name:u("name").trim(),reply:u("reply").trim(),website:u("website"),page:location.href.split("#")[0].slice(0,300),site:location.hostname,lang:NS.lang?NS.lang():"en",screen:innerWidth+"x"+innerHeight,agent:navigator.userAgent.slice(0,300),ms:String(Date.now()-v)},m;if(k){var w=i.reply,D=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w);if(i.website){c(t("ok")),r.reset();return}if(Date.now()-v<3e3){c(t("wait"),!0);return}var x={_subject:"Nivesh Sahayak: ["+i.topic+"] "+i.site,_captcha:"false",_template:"table",_honey:"",Topic:i.topic,Message:d,Name:i.name,Reply:w,Page:i.page,Language:i.lang,Screen:i.screen,Browser:i.agent};D&&(x.email=w),m=T(x)}else m=fetch(b,{method:"POST",body:new URLSearchParams(i)}).then(function(s){return s.json()});p.disabled=!0,p.textContent=t("sending"),h.textContent="",m.then(function(s){if(!s||!s.ok)throw new Error(s&&s.why||"no");y.set("ns-ct-last",String(Date.now())),r.reset(),c(t("ok"))}).catch(function(s){c(t(s&&s.message==="short"?"short":"fail"),!0,s&&s.message!=="short")}).then(function(){p.disabled=!1,p.textContent=t("send")})}),r}var l;function M(){if(!b){window.open(S,"_blank","noopener");return}l||(l=NS.el("dialog",{id:"ns-tell","aria-labelledby":"ns-tell-h"}),document.body.appendChild(l)),l.innerHTML='<div class="dlg-h"><h2 id="ns-tell-h">'+o(t("title"))+'</h2><form method="dialog"><button class="btn sm">'+o(NS.t("close"))+'</button></form></div><div class="dlg-b"></div>',f(".dlg-b",l).appendChild(N("err")),l.showModal?l.showModal():l.setAttribute("open","");var a=f("textarea",l);a&&a.focus()}function C(){var a=f("[data-tell]");a&&(f("[data-tell-text]",a).textContent=t("note"),f("[data-tell-open]",a).textContent=t("btn")),b&&NS.$$("[data-ns-contact]").forEach(function(n){var r=n.querySelector("textarea")&&n.querySelector("textarea").value;r||(n.innerHTML="",n.appendChild(N(n.getAttribute("data-topic")||"q")))})}function L(){document.addEventListener("click",function(a){a.target.closest("[data-tell-open]")&&M()}),C(),document.addEventListener("ns-lang",C)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",L):L()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* phonesite.js */
try{(function(){"use strict";var b=document.documentElement;if(b.classList.contains("embed"))return;var k=window.matchMedia("(max-width:600px)");function i(t,e){return(e||document).querySelector(t)}function f(t,e){return Array.prototype.slice.call((e||document).querySelectorAll(t))}function l(t){return String(t??"").replace(/[&<>"]/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]})}function u(t,e){try{var n=window.NS&&NS.t?NS.t(t):"";return n&&n!==t?n:e}catch{return e}}function x(){var t=window.NSApp;return!!(t&&t.data&&!(t.door&&t.door()))}function L(){return k.matches&&!x()&&!b.hasAttribute("data-en-only")}function A(t){return(t&&t.textContent||"").replace(/\s+/g," ").trim()}var s=null,E=null;function h(){if(s){var t=s;s=null;try{t.close()}catch{}t.remove()}}function N(t,e,n){return t=t.replace(/\bNS\s+Biz\b/,"NSBiz"),'<i aria-hidden="true" data-ic="'+l(e||"dot")+'"></i><span>'+l(t.length>30?t.slice(0,29)+"…":t)+"</span>"}function M(){h();var t=i("#ns-side"),e=[],n="";i("[data-desk-cmd]")&&e.push(["find",u("desk.find","Search").replace(/[.…]+$/,""),"ps-search"]),i("[data-help-open]")&&e.push(["help",u("f.help","Help"),"info"]),i('[data-act="my-data"]')&&e.push(["data",u("mydata","My data"),"data"]),i("[data-theme-btn]")&&e.push(["theme",u("theme","Colour theme"),"ps-theme"]);var c=i("[data-desk-install]");c&&!c.hidden&&e.push(["install",u("desk.install","Install app"),"app"]),n+='<section class="ph-g ps-quick"><span class="ps-h" role="heading" aria-level="3">'+l(u("desk.g_act","Settings and help"))+'</span><div class="ph-grid">'+e.map(function(a){return'<button type="button" class="ph-tile" data-psq="'+a[0]+'">'+N(a[1],a[2])+"</button>"}).join("")+"</div>";var r=i("[data-lang-pick]");r&&r.options.length>1&&!b.hasAttribute("data-en-only")&&(n+='<label class="ps-lang"><span>'+l(u("lang","Language"))+"</span><select data-psl>"+f("option",r).map(function(a){return'<option value="'+l(a.value)+'"'+(a.value===r.value?" selected":"")+">"+l(a.textContent)+"</option>"}).join("")+"</select></label>"),n+="</section>";function p(a){return!a.hidden&&!a.closest("[hidden]")&&!(window.NS&&NS.featHidden&&NS.featHidden(a))&&!/^javascript/i.test(a.getAttribute("href"))&&A(a)}function S(a,o,m){var g='<div class="ph-grid">'+o.map(function(d){var y=d.getAttribute("aria-current")==="page";return'<a class="ph-tile'+(y?" ps-cur":"")+'" href="'+l(d.href)+'"'+(y?' aria-current="page"':"")+(d.target?' target="'+l(d.target)+'"':"")+">"+N(A(d),d.getAttribute("data-ic"))+"</a>"}).join("")+"</div>";return m?'<details class="ph-g ps-fold"><summary><span class="ps-h" role="heading" aria-level="3">'+l(a)+'</span><span class="ps-n">'+o.length+"</span></summary>"+g+"</details>":'<section class="ph-g"><span class="ps-h" role="heading" aria-level="3">'+l(a)+"</span>"+g+"</section>"}t&&f(".side-g",t).forEach(function(a){var o=A(i(".side-h",a))||u("desk.allmods","All tools"),m=a.getAttribute("data-g")||"",g=f(".sg",a);if(g.length){var d=f("a[href]",a).filter(function(v){return p(v)&&(!v.closest(".sg")||v.closest(".sg-top"))});d.length&&(n+=S(o,d,!1)),g.forEach(function(v){if(!v.classList.contains("sg-top")){var $=f("a[href]",v).filter(p);$.length&&(n+=S(A(i(".sg-h",v))||o,$,!i("a[aria-current=page]",v)))}});return}var y=f("a[href]",a).filter(p);y.length&&(n+=S(o,y,(m==="docs"||m==="more"||m==="about")&&!i("a[aria-current=page]",a)))}),s=document.createElement("dialog"),s.className="ph-sheet ps-sheet",s.setAttribute("aria-label",u("desk.menu","Menu")),s.innerHTML='<div class="ph-sh-h"><b>'+l(u("desk.allmods","All tools"))+'</b><button type="button" class="ph-ic ph-cl" aria-label="'+l(u("close","Close"))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ph-sh-b">'+n+"</div>",document.body.appendChild(s),s.addEventListener("click",function(a){if(a.target===s){h();return}if(a.target.closest(".ph-cl")){h();return}var o=a.target.closest("[data-psq]");if(o){var m=o.getAttribute("data-psq");h(),setTimeout(function(){var g={find:"[data-desk-cmd]",help:"[data-help-open]",data:'[data-act="my-data"]',theme:"[data-theme-btn]",install:"[data-desk-install]"}[m],d=g&&i(g);d&&d.click()},0);return}a.target.closest("a[href]")&&h()}),s.addEventListener("change",function(a){if(a.target.matches("[data-psl]")){var o=i("[data-lang-pick]");o&&(o.value=a.target.value,o.dispatchEvent(new Event("change",{bubbles:!0})),h())}}),s.addEventListener("close",function(){s&&(s.remove(),s=null),E&&E.focus&&E.focus()}),s.showModal()}document.addEventListener("click",function(t){if(L()){var e=t.target.closest("[data-side-btn]");if(e){if(t.preventDefault(),t.stopPropagation(),b.classList.contains("side-open")){b.classList.remove("side-open");var n=i("[data-side-shade]");n&&(n.hidden=!0)}E=e,M()}}},!0);function T(t){var e=i("#ns-side"),n;try{n=new URL(t.href,location.href)}catch{return"guide"}if(n.origin!==location.origin){var c=e&&f("a[href]",e).filter(function(p){try{return new URL(p.href).origin===n.origin}catch{return!1}})[0];if(c&&c.getAttribute("data-ic"))return c.getAttribute("data-ic");var r=n.hostname.split(".")[0];return r==="app"?"app":r==="my"?"set":e&&i('a[data-ic="d-'+r+'"]',e)?"d-"+r:e&&i('a[data-ic="t-'+r+'"]',e)?"t-"+r:"tool"}return/\/help\//.test(n.pathname)?"info":"guide"}function q(){L()&&f("main .cards").forEach(function(t){var e=f(":scope>a",t);if(e.length){var n=0;e.forEach(function(c){var r=i(":scope>.ps-ci",c),p;r||(p=T(c),r=document.createElement("i"),r.className="ps-ci",r.setAttribute("aria-hidden","true"),r.setAttribute("data-ic",p),c.insertBefore(r,c.firstChild)),p=r.getAttribute("data-ic"),/^(d-|t-|app$|set$|tool$)/.test(p)&&n++}),t.classList.toggle("ps-tiles",n===e.length&&e.length>2)}})}var C=0;function j(){var t=i("main");!t||!window.MutationObserver||new MutationObserver(function(){clearTimeout(C),C=setTimeout(q,120)}).observe(t,{childList:!0,subtree:!0})}function w(){b.classList.toggle("ps-on",L()),L()?q():h()}j(),k.addEventListener&&k.addEventListener("change",w),w(),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):setTimeout(w,0),window.addEventListener("load",w),window.NSPhoneSite={menu:M,close:h}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
