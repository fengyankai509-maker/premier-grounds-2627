(()=>{var br="2026-08-23",{sin:ti,cos:cn,tan:fc,asin:Ou,atan2:ap,PI:op,round:Ta,min:Gu,max:pc}=Math,yi=op/180,Bu=n=>Gu(1,pc(0,n)),ss=n=>[Math.floor(n/60),n%60].map(e=>("0"+e).slice(-2)).join(":"),_r=n=>!/^202[67]-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))?br:new Date(n).toISOString().slice(0,10)===n&&n>="2026-07-01"&&n<="2027-06-30"?n:br;function Vu(n,e){let t=new Date(Date.UTC(n,e,0));return t.getTime()-t.getUTCDay()*864e5}function lp(n,e){let t=n+432e5,i=new Date(n).getUTCFullYear(),s=t>=Vu(i,3)&&t<Vu(i,10);return{utc:n+6e4*(e-(s?60:0)),bst:s}}function Cs(n,e=br,t=900){let[i,s,r]=n,a=_r(e),o=Date.parse(a);t=Number.isFinite(t)?Gu(1439,pc(0,Ta(t))):900;let{utc:l,bst:c}=lp(o,t),h=(l/864e5+24405875e-1-2451545)/36525,d=(280.46646+h*(36000.76983+3032e-7*h))%360*yi,u=(357.52911+h*(35999.05029-1537e-7*h))*yi,m=.016708634-h*(42037e-9+1267e-10*h),v=yi*(125.04-1934.136*h),b=yi*(23+(26+(21.448-h*(46.815+h*(59e-5-h*.001813)))/60)/60+.00256*cn(v)),p=yi*((1.914602-h*(.004817+14e-6*h))*ti(u)+(.019993-101e-6*h)*ti(2*u)+289e-6*ti(3*u)),f=d+p-yi*(.00569+.00478*ti(v)),y=Ou(ti(b)*ti(f)),S=fc(b/2)**2,w=4/yi*(S*ti(2*d)-2*m*ti(u)+4*m*S*ti(u)*cn(2*d)-.5*S*S*ti(4*d)-1.25*m*m*ti(2*u)),M=720-4*s-w+(c?60:0),x=(t-M)*.25*yi,g=i*yi,_=ti(g)*ti(y)+cn(g)*cn(y)*cn(x),R=Ou(_)/yi,A=(180+ap(ti(x),cn(x)*ti(g)-fc(y)*cn(g))/yi+360)%360,I=fc(R*yi),D=R>85?0:R>5?(58.1/I-.07/I**3+86e-6/I**5)/3600:R>-.575?(1735+R*(-518.2+R*(103.4+R*(-12.79+R*.711))))/3600:-20.772/I/3600,T=R+D,N=yi*(A-r),B=yi*pc(.3,T),H=[ti(N)*cn(B),ti(B),-cn(N)*cn(B)],O=Bu((T-2.8)/18.6),W=1-O*O*(3-2*O),V=Bu((2.4-T)/8.1);return{sun:H,altitude:T,azimuth:A,date:a,minutes:t,solarNoon:M,bst:c,dusk:W,night:V*V*(3-2*V),dawn:t<M?W:0,key:V>.78?"night":T<9?t<M?"dawn":"gold":"day"}}function Hu(n,e){let t=_r(e),i=l=>Cs(n,t,l),s=i(720),r=l=>i(l).altitude,a=720,o=720;for(let l=0;l<12;l++){let c=360/(1<<l);a+=r(a)>-.263?-c:c,o+=r(o)>-.263?c:-c}return{rise:Ta(a),set:Ta(o),noon:Ta(s.solarNoon),date:t,bst:s.bst}}var wr=n=>n?n.date+"."+ss(n.minutes).replace(":",""):"";function Wu(n){let e=/^(202[67]-\d\d-\d\d)\.(\d\d)(\d\d)$/.exec(n||"");if(!e||_r(e[1])!==e[1]||+e[2]>=24||+e[3]>=60)return null;let t=+e[2]*60+Number(e[3]);return t<210||t>1380?null:{date:e[1],minutes:t}}var mc=n=>ss(n.minutes)+(n.bst?" BST":" GMT"),Aa=n=>n.date+" · "+mc(n);var qu={album:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 5.5-5 3 2.7L16 10l6 6"/><circle cx="8" cy="9" r="1"/>',heart:"M20.8 4.92c-2.12-2.38-6.02-2.39-8.8.83-2.78-3.22-6.68-3.21-8.8-.83C.44 8.07 2.2 12 4.4 14.3L12 21l7.6-6.7c2.2-2.3 3.96-6.23 1.2-9.38Z",forward:"M3 12h17m-6.5-6.5L20 12l-6.5 6.5",back:"M21 12H4m6.5-6.5L4 12l6.5 6.5",northeast:"M5 19 19 5M6 5h13v13",notebook:"M6 21V4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",dots:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M11 6h10M11 18h10"/>',sort:"M4 5h16M4 12h11M4 19h6",chevrons:"M5 6h14M5 12h9M5 18h5m6-2 3 3 3-3M19 10v9",open3d:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10"/>',arrive:"M3 11 12 3l9 8v9h-6v-6H9v6H3v-9Z",clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6v6l4 2.6"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',next:"m9 5 7 7-7 7",previous:"m15 5-7 7 7 7",down:"m5 9 7 7 7-7",up:"m5 15 7-7 7 7",minus:"M4 12h16",exit:"M8 2v6H2m14-6v6h6M8 22v-6H2m14 6v-6h6",drop:"M12 2C9 6 5.3 10.4 5.3 14.3a6.7 6.7 0 0 0 13.4 0C18.7 10.4 15 6 12 2ZM9 14.4c0 1.4.88 2.6 2.06 3",focus:'<path d="M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4M3 15v4a2 2 0 0 0 2 2h4m6 0h4a2 2 0 0 0 2-2v-4"/><circle cx="12" cy="12" r="4.6"/>',search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',check:"m4 12 5 5L20 6",copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M3 16V5a2 2 0 0 1 2-2h11"/>',open:"M13 4h7v7m0-7L10 14M9 5H4v15h15v-5",walk:'<circle cx="13" cy="4" r="1.8"/><path d="m5 13 1-4 5-2 3 1 2 4 4 1M6 21l4-5 2-8m4 14-1-6-4-3"/>',chair:"M6 12V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7M3 10v7h18v-7M6 17v4m12-4v4M3 13h18",roof:"m2 9 10-6 10 6M6 8v11h12V8M3 21h18",hand:"M8 12V5a1.5 1.5 0 0 1 3 0v6m0 0V3a1.5 1.5 0 0 1 3 0v8m0 0V5a1.5 1.5 0 0 1 3 0v7m0 0V8a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-3l-4-7c-.7-1.6 1-2 2-1l3 3",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",prev:"m14 5-7 7 7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function st(n){let e=qu[n]||qu.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function gc(n=document){for(let e of n.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",st(e.dataset.icon))}function Mr(n,e){n?.querySelector(".ico")&&(n.querySelector(".ico").outerHTML=st(e))}var Ea=210,yc=1380,xc=n=>Math.max(0,Math.min(1,(n-Ea)/(yc-Ea))),vc=n=>(100*xc(n)).toFixed(3)+"%";function cp(n){return["北","东北","东","东南","南","西南","西","西北"][Math.round(n/45)%8]}function Xu(){return`<div class="seasonTop">
    <label><span>球场当地日期</span><input id="ukDate" type="date" min="2026-07-01" max="2027-06-30" required></label>
    <output id="ukTime" for="ukClock"></output>
 </div>
 <div id="sunGraph">
    <svg aria-hidden="true" viewBox="0 0 320 55" preserveAspectRatio="none">
      <path id="sunArc"></path>
      <path id="sunAxis" d="M0 44.5h320"></path>
      <path id="sunRay"></path>
    </svg>
    <i id="orb"></i>
 </div>
 <input type="range" id="ukClock" min="${Ea}" max="${yc}" step="1" aria-label="球场当地时间">
 <div class="sunJumps"><button data-hour="rise">日出<em></em></button><button data-hour="noon">正午<em></em></button><button data-hour="set">日落<em></em></button></div>
 <div class="sunFoot"><span id="sunElevation"></span><button data-action="light">${st("previous")}光线预设</button></div>`}function Yu(n,e){let t=p=>document.getElementById(p),i=t("ukDate"),s=t("ukClock"),r=t("ukTime"),a=n.data.club.geo,o,l=0,c="",h=0,d=p=>Math.max(2.9,Math.min(53,44.5-p*.638)),u=p=>(p*320).toFixed(2);function m(){let p=Hu(a,i.value);o=p,i.value=p.date;let f=document.getElementById("sunGraph");f.style.setProperty("--d0",vc(p.rise)),f.style.setProperty("--d1",vc(p.set));let y=[];for(let S=Ea;S<=yc;S+=10){let w=Cs(a,p.date,S);y.push((y.length?"L":"M")+u(xc(S))+" "+d(w.altitude).toFixed(2))}t("sunArc").setAttribute("d",y.join(" "));for(let S of document.querySelectorAll("button[data-hour]"))S.querySelector("em").textContent=ss(p[S.dataset.hour]),S.onclick=()=>{s.value=p[S.dataset.hour],v(!1)}}function v(p){if(!i.isConnected)return;let f=Cs(a,o.date,+s.value);r.innerHTML=ss(f.minutes)+" <span>"+(f.bst?"BST":"GMT")+"</span>",s.setAttribute("aria-valuetext",mc(f));let y=u(xc(f.minutes)),S=d(f.altitude),w=t("orb");w.style.left=vc(f.minutes),w.style.top=100*S/55+"%",w.classList.toggle("dark",f.altitude<0),t("sunRay").setAttribute("d","M"+y+" 55V"+S),t("sunElevation").textContent=f.altitude<-.47?"太阳已在地平线下":cp(f.azimuth)+" · 方位 "+Math.round(f.azimuth)+"°　高度 "+Math.max(0,f.altitude).toFixed(1)+"°";let M=f.date+":"+f.minutes+":"+p;if(clearTimeout(h),cancelAnimationFrame(l),!p){c!==M&&(e(f,!1),c=M);return}l=requestAnimationFrame(()=>{c!==M&&i.isConnected&&(e(f,!0),c=M)}),h=setTimeout(()=>v(!1),161)}let b=n.observation||n.lastSolar||{date:br,minutes:n.timeOfDay==="night"?1280:900};return i.value=b.date,m(),s.value=n.observation||n.lastSolar?b.minutes:n.timeOfDay==="gold"?o.set-56:n.timeOfDay==="dawn"?o.rise+43:b.minutes,i.onchange=()=>{if(i.value!==_r(i.value)){i.value=o.date;return}m(),v(!1)},s.oninput=()=>v(!0),s.onchange=()=>v(!1),v(!1),()=>{cancelAnimationFrame(l),clearTimeout(h),(n.adjusting||n.observation?.minutes!==+s.value)&&v(!1)}}var wd=0,Yc=1,Md=2;var jr=1,Sd=2,er=3,Xn=0,ii=1,We=2,fs=0,tr=1,Zr=2,$c=3,jc=4,ir=5;var ps=100,Td=101,Ad=102,Jr=103,Lo=104,Ed=200,mn=201,Cd=202,Rd=203,Zc=204,Jc=205,Id=206,Pd=207,Dd=208,Ld=209,Nd=210,Fd=211,kd=212,Ud=213,zd=214,no=0,so=1,ro=2,qs=3,ao=4,oo=5,lo=6,co=7,Kc=0,Od=1,Bd=2,gn=0,Qc=1,eh=2,th=3,ih=4,nh=5,sh=6,rh=7;var ah=300,Rn=301,Yn=302,Kr=303,Qr=304,Xs=1e3,Wi=1001,ho=1002,Ve=1003,No=1004;var oh=1005;var rt=1006,Vd=1007;var mi=1008;var Yt=1009,lh=1010,ch=1011,nr=1012,Fo=1013,kt=1014,Li=1015,Vt=1016,ko=1017,Uo=1018,ms=1020,hh=35902,uh=35899,dh=1021,fh=1022,sn=1023,fn=1026,vn=1027,zo=1028,Oo=1029,$n=1030,Bo=1031;var Vo=1033,ea=33776,ta=33777,ia=33778,na=33779,Go=35840,Ho=35841,Wo=35842,qo=35843,Xo=36196,Yo=37492,$o=37496,jo=37488,Zo=37489,sa=37490,Jo=37491,Ko=37808,Qo=37809,el=37810,tl=37811,il=37812,nl=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,ra=36285,vl=36286;var Dr=2300,uo=2301,eo=2302,Vc=2303,Gc=2400,Hc=2401,Wc=2402;var Gd=3200;var aa=3202;var ph=0,Hd=1,In="",Ci="srgb",Lr="srgb-linear",Nr="linear",ft="srgb";var to=7680;var Wd=519,qd=512,Xd=513,Yd=514,mh=515,$d=516,jd=517,gh=518,vh=519,Zd=35044,gi=35048;var xh="300 es",qi=2e3,Fr=2001;function hp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(up.Float16Array=Float16Array);function dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=Ys("canvas");return n.style.display="block",n}var $u={},$s=null;function yh(...n){let e="THREE."+n.shift();$s?$s("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Kd(n);let e="THREE."+n.shift();if($s)$s("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=Kd(n);let e="THREE."+n.shift();if($s)$s("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function dn(...n){let e=n.join(" ");e in $u||($u[e]=!0,Ue(...n))}function Qd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ef={[no]:no,[ro]:lo,[ao]:ao,[qs]:oo,[so]:so,[lo]:ro,[co]:co,[oo]:qs},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,Ir=Math.PI/180,js=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function bh(n,e){return(n%e+e)%e}function fp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function pp(n,e,t){return n!==e?(t-n)/(e-n):0}function Pr(n,e,t){return(1-t)*n+t*e}function mp(n,e,t,i){return Pr(n,e,1-Math.exp(-t*i))}function gp(n,e=1){return e-Math.abs(bh(n,e*2)-e)}function vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bp(n,e){return n+Math.random()*(e-n)}function _p(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&(ju=n);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mp(n){return n*Ir}function Sp(n){return n*js}function Tp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ap(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function oa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ep(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),m=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*m,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ft={DEG2RAD:Ir,RAD2DEG:js,generateUUID:sr,clamp:Je,euclideanModulo:bh,mapLinear:fp,inverseLerp:pp,lerp:Pr,damp:mp,pingpong:gp,smoothstep:vp,smootherstep:xp,randInt:yp,randFloat:bp,randFloatSpread:_p,seededRandom:wp,degToRad:Mp,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:oa,setQuaternionFromProperEuler:Ep,normalize:nf,denormalize:tf},Ah=class Ah{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;var qe=Ah,Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],m=r[a+1],v=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==m||h!==v){let p=l*u+c*m+h*v+d*b;p<0&&(u=-u,m=-m,v=-v,b=-b,p=-p);let f=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);f=Math.sin(f*y)/S,o=Math.sin(o*y)/S,l=l*f+u*o,c=c*f+m*o,h=h*f+v*o,d=d*f+b*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+v*o,d=d*f+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*d+l*m-c*u,e[t+1]=l*v+h*u+c*d-o*m,e[t+2]=c*v+h*m+o*u-l*d,e[t+3]=h*v-o*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"YZX":this._x=u*h*d+c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d-u*m*v;break;case"XZY":this._x=u*h*d-c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d+u*m*v;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var F=Eh,bc=new F,Zu=new Xi,Ch=class Ch{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],v=i[8],b=s[0],p=s[3],f=s[6],y=s[1],S=s[4],w=s[7],M=s[2],x=s[5],g=s[8];return r[0]=a*b+o*y+l*M,r[3]=a*p+o*S+l*x,r[6]=a*f+o*w+l*g,r[1]=c*b+h*y+d*M,r[4]=c*p+h*S+d*x,r[7]=c*f+h*w+d*g,r[2]=u*b+m*y+v*M,r[5]=u*p+m*S+v*x,r[8]=u*f+m*w+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,v=t*d+i*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=d*b,e[1]=(s*c-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ch.prototype.isMatrix3=!0;var Ge=Ch,_c=new Ge,Ju=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Nr,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),n}var tt=Cp();function Cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=Ys("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cn(t[i]/255)*255):t[i]=Cn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rp=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Ip=0,Mc=new F,pi=class n extends pn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=rt,a=mi,o=sn,l=Yt,c=n.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=sr(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=ah;pi.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],v=l[9],b=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,w=(m+1)/2,M=(f+1)/2,x=(h+u)/4,g=(d+b)/4,_=(v+p)/4;return S>w&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=x/i,r=g/i):w>M?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=x/s,r=_/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=g/r,s=_/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-v)*(p-v)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(d-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Te=Rh,po=class extends pn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Te(0,0,e,t),this.scissorTest=!1,this.viewport=new Te(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},it=class extends po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},kr=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Do=class Do{constructor(e,t,i,s,r,a,o,l,c,h,d,u,m,v,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,m,v,b,p)}set(e,t,i,s,r,a,o,l,c,h,d,u,m,v,b,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=v,f[11]=b,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Do().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*d,v=o*h,b=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+v*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,v=c*h,b=c*d;t[0]=u+b*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,v=c*h,b=c*d;t[0]=u-b*o,t[4]=-a*d,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*d,v=o*h,b=o*d;t[0]=l*h,t[4]=v*c-m,t[8]=u*c+b,t[1]=l*d,t[5]=b*c+u,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=b-u*d,t[8]=v*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+v,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*l,m=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=m*d-v,t[2]=v*d-m,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Dp)}lookAt(e,t,i){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),kn.crossVectors(i,Ai),kn.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),kn.crossVectors(i,Ai)),kn.normalize(),Ca.crossVectors(Ai,kn),s[0]=kn.x,s[4]=Ca.x,s[8]=Ai.x,s[1]=kn.y,s[5]=Ca.y,s[9]=Ai.y,s[2]=kn.z,s[6]=Ca.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],v=i[2],b=i[6],p=i[10],f=i[14],y=i[3],S=i[7],w=i[11],M=i[15],x=s[0],g=s[4],_=s[8],R=s[12],A=s[1],I=s[5],D=s[9],T=s[13],N=s[2],B=s[6],H=s[10],O=s[14],W=s[3],V=s[7],$=s[11],U=s[15];return r[0]=a*x+o*A+l*N+c*W,r[4]=a*g+o*I+l*B+c*V,r[8]=a*_+o*D+l*H+c*$,r[12]=a*R+o*T+l*O+c*U,r[1]=h*x+d*A+u*N+m*W,r[5]=h*g+d*I+u*B+m*V,r[9]=h*_+d*D+u*H+m*$,r[13]=h*R+d*T+u*O+m*U,r[2]=v*x+b*A+p*N+f*W,r[6]=v*g+b*I+p*B+f*V,r[10]=v*_+b*D+p*H+f*$,r[14]=v*R+b*T+p*O+f*U,r[3]=y*x+S*A+w*N+M*W,r[7]=y*g+S*I+w*B+M*V,r[11]=y*_+S*D+w*H+M*$,r[15]=y*R+S*T+w*O+M*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],v=e[3],b=e[7],p=e[11],f=e[15],y=l*m-c*u,S=o*m-c*d,w=o*u-l*d,M=a*m-c*h,x=a*u-l*h,g=a*d-o*h;return t*(b*y-p*S+f*w)-i*(v*y-p*M+f*x)+s*(v*S-b*M+f*g)-r*(v*w-b*x+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],v=e[12],b=e[13],p=e[14],f=e[15],y=t*o-i*a,S=t*l-s*a,w=t*c-r*a,M=i*l-s*o,x=i*c-r*o,g=s*c-r*l,_=h*b-d*v,R=h*p-u*v,A=h*f-m*v,I=d*p-u*b,D=d*f-m*b,T=u*f-m*p,N=y*T-S*D+w*I+M*A-x*R+g*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(o*T-l*D+c*I)*B,e[1]=(s*D-i*T-r*I)*B,e[2]=(b*g-p*x+f*M)*B,e[3]=(u*x-d*g-m*M)*B,e[4]=(l*A-a*T-c*R)*B,e[5]=(t*T-s*A+r*R)*B,e[6]=(p*w-v*g-f*S)*B,e[7]=(h*g-u*w+m*S)*B,e[8]=(a*D-o*A+c*_)*B,e[9]=(i*A-t*D-r*_)*B,e[10]=(v*x-b*w+f*y)*B,e[11]=(d*w-h*x-m*y)*B,e[12]=(o*R-a*I-l*_)*B,e[13]=(t*I-i*R+s*_)*B,e[14]=(b*S-v*M-p*y)*B,e[15]=(h*M-d*S+u*y)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,v=r*d,b=a*h,p=a*d,f=o*d,y=l*c,S=l*h,w=l*d,M=i.x,x=i.y,g=i.z;return s[0]=(1-(b+f))*M,s[1]=(m+w)*M,s[2]=(v-S)*M,s[3]=0,s[4]=(m-w)*x,s[5]=(1-(u+f))*x,s[6]=(p+y)*x,s[7]=0,s[8]=(v+S)*g,s[9]=(p-y)*g,s[10]=(1-(u+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qi.copy(this);let c=1/a,h=1/o,d=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=d,Qi.elements[9]*=d,Qi.elements[10]*=d,t.setFromRotationMatrix(Qi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=qi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),v,b;if(l)v=r/(a-r),b=a*r/(a-r);else if(o===qi)v=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Fr)v=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=qi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),m=-(i+s)/(i-s),v,b;if(l)v=1/(a-r),b=a/(a-r);else if(o===qi)v=-2/(a-r),b=-(a+r)/(a-r);else if(o===Fr)v=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Do.prototype.isMatrix4=!0;var Be=Do,Is=new F,Qi=new Be,Pp=new F(0,0,0),Dp=new F(1,1,1),kn=new F,Ca=new F,Ai=new F,Qu=new Be,ed=new Xi,Bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lp=0,td=new F,Ps=new Xi,Mn=new Be,Ra=new F,Sr=new F,Np=new F,Fp=new Xi,id=new F(1,0,0),nd=new F(0,1,0),sd=new F(0,0,1),rd={type:"added"},kp={type:"removed"},Ds={type:"childadded",child:null},Sc={type:"childremoved",child:null},Tc=!0,Ac=!0,li=class n extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Bn,i=new Xi,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ge}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(id,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(id,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Sr,Ra,this.up):Mn.lookAt(Ra,Sr,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}};li.DEFAULT_UP=new F(0,1,0);var hs=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,i),f=this._getHandJoint(c,b);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Ec(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=bh(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ec(a,r,e+1/3),this.g=Ec(a,r,e),this.b=Ec(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ci){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ci){let i=sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return tt.workingToColorSpace(oi.copy(this),e),Math.round(Je(oi.r*255,0,255))*65536+Math.round(Je(oi.g*255,0,255))*256+Math.round(Je(oi.b*255,0,255))}getHexString(e=Ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(oi.copy(this),t);let i=oi.r,s=oi.g,r=oi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=Ci){tt.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,s=oi.b;return e!==Ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(en),this.setHSL(en.h+e,en.s+t,en.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(en),e.getHSL(rs),en.s===0&&(en.h=rs.h),rs.s===0&&(rs.h=en.h);let i=Pr(en.h,rs.h,t),s=Pr(en.s,rs.s,t),r=Pr(en.l,rs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ye;Ye.NAMES=sf;var Ii=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tn=new F,Sn=new F,Cc=new F,Tn=new F,Ls=new F,Ns=new F,ad=new F,Rc=new F,Ic=new F,Pc=new F,Dc=new Te,Lc=new Te,Nc=new Te,zr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){tn.subVectors(s,t),Sn.subVectors(i,t),Cc.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(Sn),l=tn.dot(Cc),c=Sn.dot(Sn),h=Sn.dot(Cc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dc.setScalar(0),Lc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,i),Nc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(e,t,i,s){return tn.subVectors(i,t),Sn.subVectors(e,t),tn.cross(Sn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),tn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,i),Ns.subVectors(r,i),Rc.subVectors(e,i);let l=Ls.dot(Rc),c=Ns.dot(Rc);if(l<=0&&c<=0)return t.copy(i);Ic.subVectors(e,s);let h=Ls.dot(Ic),d=Ns.dot(Ic);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ls,a);Pc.subVectors(e,r);let m=Ls.dot(Pc),v=Ns.dot(Pc);if(v>=0&&m<=v)return t.copy(r);let b=m*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Ns,o);let p=h*v-m*d;if(p<=0&&d-h>=0&&m-v>=0)return ad.subVectors(r,s),o=(d-h)/(d-h+(m-v)),t.copy(s).addScaledVector(ad,o);let f=1/(p+b+u);return a=b*f,o=u*f,t.copy(i).addScaledVector(Ls,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),Pa.subVectors(this.max,Tr),Fs.subVectors(e.a,Tr),ks.subVectors(e.b,Tr),Us.subVectors(e.c,Tr),!Fc(zp,Fs,ks,Us,Pa)))return!1;Un.subVectors(ks,Fs),zn.subVectors(Us,ks),as.subVectors(Fs,Us);let t=[0,-Un.z,Un.y,0,-zn.z,zn.y,0,-as.z,as.y,Un.z,0,-Un.x,zn.z,0,-zn.x,as.z,0,-as.x,-Un.y,Un.x,0,-zn.y,zn.x,0,-as.y,as.x,0];return Fc(t,Fs,ks,Us,Pa)?(Da.crossVectors(Un,zn),t=[Da.x,Da.y,Da.z],Fc(t,Fs,ks,Us,Pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new F,new F,new F,new F,new F,new F,new F,new F],nn=new F,Ia=new bi,Fs=new F,ks=new F,Us=new F,Un=new F,zn=new F,as=new F,Tr=new F,Pa=new F,Da=new F,os=new F,zp=[1,0,0,0,1,0,0,0,1];function Fc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new F,La=new qe,Op=0,Nt=class extends pn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var Or=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Br=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bp=new bi,Ar=new F,kc=new F,Vn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(kc)),this.expandByPoint(Ar.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vp=0,Hi=new Be,Uc=new li,zs=new F,Ei=new bi,Er=new bi,hn=new F,Na=new F,Fa=new F,Jt=class n extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,Ei.min),Fa.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Na.addVectors(Ei.min,Er.min),Fa.addVectors(Ei.max,Er.max),Ei.expandByPoint(Na),Ei.expandByPoint(Fa)):(Ei.expandByPoint(Er.min),Ei.expandByPoint(Er.max))}Ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),hn.add(zs)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,d=new F,u=new F,m=new qe,v=new qe,b=new qe,p=new F,f=new F;function y(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,I),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,A),b.fromBufferAttribute(r,I),d.sub(h),u.sub(h),v.sub(m),b.sub(m);let D=1/(v.x*b.y-b.x*v.y);isFinite(D)&&(p.copy(d).multiplyScalar(b.y).addScaledVector(u,-v.y).multiplyScalar(D),f.copy(u).multiplyScalar(v.x).addScaledVector(d,-b.x).multiplyScalar(D),o[R].add(p),o[A].add(p),o[I].add(p),l[R].add(f),l[A].add(f),l[I].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){let I=S[R],D=I.start,T=I.count;for(let N=D,B=Math.min(e.count,D+T);N<B;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new F,M=new F,x=new F,g=new F;function _(R){x.fromBufferAttribute(s,R),g.copy(x);let A=o[R];w.copy(A),w.sub(x.multiplyScalar(x.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),M.crossVectors(g,A);let D=M.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,D)}for(let R=0,A=i.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),b=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*h;for(let f=0;f<h;f++)u[v++]=c[m++]}return new Nt(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=new F,Gp=new F,Hp=new Ge,Ri=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zc.subVectors(i,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wp=0,us=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=tr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var En=new F,Oc=new F,ka=new F,Ua=new F,go=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oc.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Ua.dot(this.direction),l=-Ua.dot(ka),c=Ua.lengthSq(),h=Math.abs(1-a*a),d,u,m,v;if(h>0)if(d=a*l-o,u=a*o-l,v=r*h,d>=0)if(u>=-v)if(u<=v){let b=1/h;d*=b,u*=b,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oc).addScaledVector(ka,u),m}intersectSphere(e,t){if(e.radius<0)return null;En.subVectors(e.center,this.origin);let i=En.dot(this.direction),s=En.dot(En)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,b=t.y-a.y,p=t.z-a.z,f=i.x-a.x,y=i.y-a.y,S=i.z-a.z,w=Math.abs(l),M=Math.abs(c),x=Math.abs(h),g,_,R,A,I,D,T,N,B,H,O,W;if(w>=M&&w>=x?(R=l,D=d,B=v,W=f,l>=0?(g=c,_=h,A=u,I=m,T=b,N=p,H=y,O=S):(g=h,_=c,A=m,I=u,T=p,N=b,H=S,O=y)):M>=x?(R=c,D=u,B=b,W=y,c>=0?(g=h,_=l,A=m,I=d,T=p,N=v,H=S,O=f):(g=l,_=h,A=d,I=m,T=v,N=p,H=f,O=S)):(R=h,D=m,B=p,W=S,h>=0?(g=l,_=c,A=d,I=u,T=v,N=b,H=f,O=y):(g=c,_=l,A=u,I=d,T=b,N=v,H=y,O=f)),R===0)return null;let V=g/R,$=_/R,U=1/R,Z=A-V*D,he=I-$*D,k=T-V*B,J=N-$*B,se=H-V*W,Me=O-$*W,fe=se*J-Me*k,Le=Z*Me-he*se,xt=k*he-J*Z;if(s){if(fe<0||Le<0||xt<0)return null}else if((fe<0||Le<0||xt<0)&&(fe>0||Le>0||xt>0))return null;let Pe=fe+Le+xt;if(Pe===0)return null;let Ke=U*(fe*D+Le*B+xt*W);return(Pe>0?Ke<0:Ke>0)?null:this.at(Ke/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vo=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},od=new Be,ls=new go,za=new Vn,ld=new F,Oa=new F,Ba=new F,Va=new F,cd=new F,hd=new F,ud=new F,Ga=new qe,Ha=new qe,Wa=new qe,Bc=new Te,qa=new Te,dd=new F,Xa=new F,nt=class extends li{constructor(e=new Jt,t=new vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Bc.fromBufferAttribute(a[c],t),o?qa.addScaledVector(Bc,d):qa.addScaledVector(Bc.sub(i),d))}i.add(qa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(za.containsPoint(ls.origin)===!1&&(ls.intersectSphere(za,ld)===null||ls.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(od.copy(r).invert(),ls.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let p=u[v],f=a[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=y,M=S;w<M;w+=3){let x=o.getX(w),g=o.getX(w+1),_=o.getX(w+2);s=Ya(this,f,e,i,c,h,d,x,g,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let p=v,f=b;p<f;p+=3){let y=o.getX(p),S=o.getX(p+1),w=o.getX(p+2);s=Ya(this,a,e,i,c,h,d,y,S,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let p=u[v],f=a[p.materialIndex],y=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=y,M=S;w<M;w+=3){let x=w,g=w+1,_=w+2;s=Ya(this,f,e,i,c,h,d,x,g,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let p=v,f=b;p<f;p+=3){let y=p,S=p+1,w=p+2;s=Ya(this,a,e,i,c,h,d,y,S,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function qp(n,e,t,i,s,r,a,o){let l;if(e.side===ii?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xn,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function Ya(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Oa),n.getVertexAttribute("position",l,Ba),n.getVertexAttribute("position",c,Va);let h=qp(n,e,t,i,Oa,Ba,Va,dd);if(h){let d=new F;zr.getBarycoord(dd,Oa,Ba,Va,d),s&&(n.getVertexAttribute("uv",o,Ga),n.getVertexAttribute("uv",l,Ha),n.getVertexAttribute("uv",c,Wa),h.uv=new qe().addScaledVector(Ga,d.x).addScaledVector(Ha,d.y).addScaledVector(Wa,d.z)),r&&(n.getVertexAttribute("uv1",o,Ga),n.getVertexAttribute("uv1",l,Ha),n.getVertexAttribute("uv1",c,Wa),h.uv1=new qe().addScaledVector(Ga,d.x).addScaledVector(Ha,d.y).addScaledVector(Wa,d.z)),a&&(n.getVertexAttribute("normal",o,cd),n.getVertexAttribute("normal",l,hd),n.getVertexAttribute("normal",c,ud),h.normal=new F().addScaledVector(cd,d.x).addScaledVector(hd,d.y).addScaledVector(ud,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};zr.getNormal(Oa,Ba,Va,u.normal),h.face=u,h.barycoord=d}return h}var Vr=class extends pi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ve,h=Ve,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class extends Nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Be,fd=new Be,$a=[],pd=new bi,Xp=new Be,Cr=new nt,Rr=new Vn,Yi=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new St(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),pd.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),Rr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),fd.multiplyMatrices(i,Os),Cr.matrixWorld=fd,Cr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new St(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,zo,Li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new Vn,Yp=new qe(.5,.5),ja=new F,Pi=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],v=r[8],b=r[9],p=r[10],f=r[11],y=r[12],S=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-a,m-h,f-v,M-y).normalize(),s[1].setComponents(c+a,m+h,f+v,M+y).normalize(),s[2].setComponents(c+o,m+d,f+b,M+S).normalize(),s[3].setComponents(c-o,m-d,f-b,M-S).normalize(),i)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,m-u,f-p,M-w).normalize();else if(s[4].setComponents(c-l,m-u,f-p,M-w).normalize(),t===qi)s[5].setComponents(c+l,m+u,f+p,M+w).normalize();else if(t===Fr)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Yp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new Be,xo=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pi),i[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Gr=class extends pi{constructor(e=[],t=Rn,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Xt=class extends pi{constructor(e,t,i=kt,s,r,a,o=Ve,l=Ve,c,h=fn,d=1){if(h!==fn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends Xt{constructor(e,t=kt,i=Rn,s,r,a=Ve,o=Ve,l,c=fn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ks=class n extends Jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function v(b,p,f,y,S,w,M,x,g,_,R){let A=w/g,I=M/_,D=w/2,T=M/2,N=x/2,B=g+1,H=_+1,O=0,W=0,V=new F;for(let $=0;$<H;$++){let U=$*I-T;for(let Z=0;Z<B;Z++){let he=Z*A-D;V[b]=he*y,V[p]=U*S,V[f]=N,c.push(V.x,V.y,V.z),V[b]=0,V[p]=0,V[f]=x>0?1:-1,h.push(V.x,V.y,V.z),d.push(Z/g),d.push(1-$/_),O+=1}}for(let $=0;$<_;$++)for(let U=0;U<g;U++){let Z=u+U+B*$,he=u+U+B*($+1),k=u+(U+1)+B*($+1),J=u+(U+1)+B*$;l.push(Z,he,J),l.push(he,k,J),W+=6}o.addGroup(m,W,R),m+=W,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ds=class n extends Jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,m=[],v=[],b=[],p=[];for(let f=0;f<h;f++){let y=f*u-a;for(let S=0;S<c;S++){let w=S*d-r;v.push(w,-y,0),b.push(0,0,1),p.push(S/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let S=y+c*f,w=y+c*(f+1),M=y+1+c*(f+1),x=y+1+c*f;m.push(S,w,x),m.push(w,M,x)}this.setIndex(m),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(b,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class n extends Jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,m=[],v=[],b=[],p=[];for(let f=0;f<=i;f++){let y=[],S=f/i,w=a+S*o,M=e*Math.cos(w),x=Math.sqrt(e*e-M*M),g=0;f===0&&a===0?g=.5/t:f===i&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let R=_/t,A=s+R*r;d.x=-x*Math.cos(A),d.y=M,d.z=x*Math.sin(A),v.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),p.push(R+g,1-S),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let S=h[f][y+1],w=h[f][y],M=h[f+1][y],x=h[f+1][y+1];(f!==0||a>0)&&m.push(S,w,x),(f!==i-1||l<Math.PI)&&m.push(w,M,x)}this.setIndex(m),this.setAttribute("position",new pt(v,3)),this.setAttribute("normal",new pt(b,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(gd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hi(n){let e={};for(let t=0;t<n.length;t++){let i=gs(n[t]);for(let s in i)e[s]=i[s]}return e}function gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var rf={clone:gs,merge:hi},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yo=class extends Oe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $i=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Gn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-i;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,l=2*i-t;break;case Wc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),b=v*v,p=b*v,f=-u*p+2*u*b-u*v,y=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*v+1,S=(-1-m)*p+(1.5+m)*b+.5*v,w=m*p-m*b;for(let M=0;M!==o;++M)r[M]=f*a[h+M]+y*a[c+M]+S*a[l+M]+w*a[d+M];return r}},wo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Mo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},So=class extends Gn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-t)/(s-t),b=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let b=a[c+v],p=a[l+v],f=m*u+v*2,y=d[f],S=d[f+1],w=e*u+v*2,M=h[w],x=h[w+1],g=Kp(i,t,y,M,s);r[v]=af(g,b,S,x,p)}return r}};function af(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Jp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Kp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=af(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Jp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Za(e.settings)&&(i.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new So(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Za(this.settings)&&(vd(this.settings.inTangents,e),vd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Za(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,m=d+i;for(let v=0;v!==i;++v){let b=t[d+v];if(b!==t[u+v]||b!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=uo;var Hn=class extends Di{constructor(e,t,i){super(e,t,i)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Dr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="color";var Ao=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};Ao.prototype.ValueTypeName="number";var Eo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xr=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Di{constructor(e,t,i){super(e,t,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Dr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="vector";var io={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(yd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!yd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function yd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ro=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],v=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Ro,Qs=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,Io=class extends Qs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=io.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Vs.get(a);d===void 0&&(d=[],Vs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ys("img");function l(){h(),t&&t(this);let d=Vs.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onLoad&&m.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),io.remove(`image:${e}`);let u=Vs.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(d)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),io.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Yr=class extends Qs{constructor(e){super(e)}load(e,t,i,s){let r=new pi,a=new Io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Ja=new F,Ka=new Xi,un=new F,$r=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Ka,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,un.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ja,Ka,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new F,bd=new qe,_d=new qe,Pt=class extends $r{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,bd,_d),t.subVectors(_d,bd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ci=class extends $r{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _i=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gs=-90,Hs=1,qn=class extends li{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Gs,Hs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Gs,Hs,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Gs,Hs,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Gs,Hs,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Gs,Hs,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Gs,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Po=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",Qp=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",e1="[^"+Mh.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",Sh),i1=/(WCOD+)?/.source.replace("WCOD",e1),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),r1=new RegExp("^"+t1+i1+n1+s1+"$"),a1=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],qc=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=r1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(i)||Qa.includes(t.objectIndex)||Qa.includes(s)||Qa.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=qc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var Ih=class Ih{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ih.prototype.isMatrix2=!0;var Xc=Ih;function Th(n,e,t,i){let s=o1(i);switch(t){case dh:return n*e;case zo:return n*e/s.components*s.byteLength;case Oo:return n*e/s.components*s.byteLength;case $n:return n*e*2/s.components*s.byteLength;case Bo:return n*e*2/s.components*s.byteLength;case fh:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case Vo:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:case qo:return Math.max(n,16)*Math.max(e,8)/4;case Go:case Wo:return Math.max(n,8)*Math.max(e,8)/2;case Xo:case Yo:case jo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:case sa:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o1(n){switch(n){case Yt:case lh:return{byteLength:1,components:1};case nr:case ch:case Vt:return{byteLength:2,components:1};case ko:case Uo:return{byteLength:2,components:4};case kt:case Fo:case Li:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function c1(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,d),l.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let b=u[m],p=u[v];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++m,u[m]=p)}u.length=m+1;for(let v=0,b=u.length;v<b;v++){let p=u[v];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,om=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ym=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,n2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,l2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,g2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,S2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,C2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,I2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,z2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,G2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:h1,alphahash_pars_fragment:u1,alphamap_fragment:d1,alphamap_pars_fragment:f1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:x1,batching_vertex:y1,begin_vertex:b1,beginnormal_vertex:_1,bsdfs:w1,iridescence_fragment:M1,bumpmap_pars_fragment:S1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:C1,color_fragment:R1,color_pars_fragment:I1,color_pars_vertex:P1,color_vertex:D1,common:L1,defaultnormal_vertex:N1,displacementmap_pars_vertex:F1,displacementmap_vertex:k1,emissivemap_fragment:U1,emissivemap_pars_fragment:z1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:V1,envmap_common_pars_fragment:G1,envmap_pars_fragment:H1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:tm,envmap_vertex:q1,fog_vertex:X1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:j1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Q1,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:nm,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:am,lights_physical_pars_fragment:om,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:vm,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:bm,metalnessmap_pars_fragment:_m,morphinstance_vertex:wm,morphcolor_vertex:Mm,morphnormal_vertex:Sm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Em,normal_fragment_maps:Cm,normal_pars_fragment:Rm,normal_pars_vertex:Im,normal_vertex:Pm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:km,opaque_fragment:Um,packing:zm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:Vm,dithering_pars_fragment:Gm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:jm,skinning_pars_vertex:Zm,skinning_vertex:Jm,skinnormal_vertex:Km,specularmap_fragment:Qm,specularmap_pars_fragment:e2,tonemapping_fragment:t2,tonemapping_pars_fragment:i2,transmission_fragment:n2,transmission_pars_fragment:s2,uv_pars_fragment:r2,uv_pars_vertex:a2,uv_vertex:o2,worldpos_vertex:l2,background_vert:c2,background_frag:h2,backgroundCube_vert:u2,backgroundCube_frag:d2,cube_vert:f2,cube_frag:p2,depth_vert:m2,depth_frag:g2,distance_vert:v2,distance_frag:x2,equirect_vert:y2,equirect_frag:b2,linedashed_vert:_2,linedashed_frag:w2,meshbasic_vert:M2,meshbasic_frag:S2,meshlambert_vert:T2,meshlambert_frag:A2,meshmatcap_vert:E2,meshmatcap_frag:C2,meshnormal_vert:R2,meshnormal_frag:I2,meshphong_vert:P2,meshphong_frag:D2,meshphysical_vert:L2,meshphysical_frag:N2,meshtoon_vert:F2,meshtoon_frag:k2,points_vert:U2,points_frag:z2,shadow_vert:O2,shadow_frag:B2,sprite_vert:V2,sprite_frag:G2},vs=class extends it{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ks(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:fs});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=rt),new qn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qn(1,10,null),this._boxMesh=new nt(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Rn||e.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(n,e,t){return new vs(n,{minFilter:mi,generateMipmaps:e,type:Vt,colorSpace:Lr,depthBuffer:t})}function ar(n,e,t){return new Oe({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:ii,blending:fs,depthTest:!1,depthWrite:!1})}function lf(n){return ar(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cf(n){return ar(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H2=256,hf=256,W2=512,Lh=class{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oa(6/r),16),H2),o=Math.min(2*a,hf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_l(a,!1,!1),i.texture.minFilter=rt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=q2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Rn||e.mapping===Yn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oa(s),hf),W2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function q2(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},yn={basic:{uniforms:hi([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hi([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hi([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hi([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hi([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hi([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hi([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hi([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hi([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hi([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hi([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:hi([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:hi([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};yn.physical={uniforms:hi([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xl={r:0,b:0,g:0},X2=new Be,If=new Ge;If.set(-1,0,0,0,1,0,0,0,1);function Y2(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,v=null;function b(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let g=x.mapping;(g===Rn||g===Yn||g===Kr||g===Qr)&&M.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=p(M):x=e.get(x)}return x}function p(M){let x=M.background,g=m.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(M,g));let _=M.backgroundBlurriness;if(g.texture!==x||g.version!==x.pmremVersion||g.blurriness!==_){let R=x.image;if(!(R&&(x.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new Lh(n)),g.renderTarget=v.fromTexture(x,_,g.renderTarget),g.texture!==x&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),x.addEventListener("dispose",g.onTextureDispose),g.texture=x),g.version=x.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function f(M){let x=!1,g=b(M);g===null?S(a,o):g&&g.isColor&&(S(g,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(M,x){let g=b(x);g&&g.isCubeTexture?(c===void 0&&(c=new nt(new Ks(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:gs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X2.makeRotationFromEuler(x.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new nt(new ds(2,2),new Oe({name:"BackgroundMaterial",uniforms:gs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function S(M,x){M.getRGB(xl,wh(n)),t.buffers.color.setClear(xl.r,xl.g,xl.b,x,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),o=x,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,S(a,o)},render:f,addToRenderList:y,dispose:w}}function $2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,D,T,N,B){let H=!1,O=d(I,N,T,D);r!==O&&(r=O,c(r.object)),H=m(I,N,T,B),H&&v(I,N,T,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(I,D,T,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,D,T,N){let B=N.wireframe===!0,H=i[D.id];H===void 0&&(H={},i[D.id]=H);let O=I.isInstancedMesh===!0?I.id:0,W=H[O];W===void 0&&(W={},H[O]=W);let V=W[T.id];V===void 0&&(V={},W[T.id]=V);let $=V[B];return $===void 0&&($=u(l()),V[B]=$),$}function u(I){let D=[],T=[],N=[];for(let B=0;B<t;B++)D[B]=0,T[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:T,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,D,T,N){let B=r.attributes,H=D.attributes,O=0,W=T.getAttributes();for(let V in W)if(W[V].location>=0){let U=B[V],Z=H[V];if(Z===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),U===void 0||U.attribute!==Z||Z&&U.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function v(I,D,T,N){let B={},H=D.attributes,O=0,W=T.getAttributes();for(let V in W)if(W[V].location>=0){let U=H[V];U===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(U=I.instanceColor));let Z={};Z.attribute=U,U&&U.data&&(Z.data=U.data),B[V]=Z,O++}r.attributes=B,r.attributesNum=O,r.index=N}function b(){let I=r.newAttributes;for(let D=0,T=I.length;D<T;D++)I[D]=0}function p(I){f(I,0)}function f(I,D){let T=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;T[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),B[I]!==D&&(n.vertexAttribDivisor(I,D),B[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let T=0,N=D.length;T<N;T++)D[T]!==I[T]&&(n.disableVertexAttribArray(T),D[T]=0)}function S(I,D,T,N,B,H,O){O===!0?n.vertexAttribIPointer(I,D,T,B,H):n.vertexAttribPointer(I,D,T,N,B,H)}function w(I,D,T,N){b();let B=N.attributes,H=T.getAttributes(),O=D.defaultAttributeValues;for(let W in H){let V=H[W];if(V.location>=0){let $=B[W];if($===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let U=$.normalized,Z=$.itemSize,he=e.get($);if(he===void 0)continue;let k=he.buffer,J=he.type,se=he.bytesPerElement,Me=J===n.INT||J===n.UNSIGNED_INT||$.gpuType===Fo;if($.isInterleavedBufferAttribute){let fe=$.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,xt=$.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)f(V.location+Pe,fe.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,k);for(let Pe=0;Pe<V.locationSize;Pe++)S(V.location+Pe,Z/V.locationSize,J,U,Le*se,(xt+Z/V.locationSize*Pe)*se,Me)}else{if($.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)f(V.location+fe,$.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let fe=0;fe<V.locationSize;fe++)p(V.location+fe);n.bindBuffer(n.ARRAY_BUFFER,k);for(let fe=0;fe<V.locationSize;fe++)S(V.location+fe,Z/V.locationSize,J,U,Z*se,Z/V.locationSize*fe*se,Me)}}else if(O!==void 0){let U=O[W];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(V.location,U);break;case 3:n.vertexAttrib3fv(V.location,U);break;case 4:n.vertexAttrib4fv(V.location,U);break;default:n.vertexAttrib1fv(V.location,U)}}}}y()}function M(){R();for(let I in i){let D=i[I];for(let T in D){let N=D[T];for(let B in N){let H=N[B];for(let O in H)h(H[O].object),delete H[O];delete N[B]}}delete i[I]}}function x(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let T in D){let N=D[T];for(let B in N){let H=N[B];for(let O in H)h(H[O].object),delete H[O];delete N[B]}}delete i[I.id]}function g(I){for(let D in i){let T=i[D];for(let N in T){let B=T[N];if(B[I.id]===void 0)continue;let H=B[I.id];for(let O in H)h(H[O].object),delete H[O];delete B[I.id]}}}function _(I){for(let D in i){let T=i[D],N=I.isInstancedMesh===!0?I.id:0,B=T[N];if(B!==void 0){for(let H in B){let O=B[H];for(let W in O)h(O[W].object),delete O[W];delete B[H]}delete T[N],Object.keys(T).length===0&&delete i[D]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:p,disableUnusedAttributes:y}}function j2(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==sn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Yt&&g!==Li&&!_&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:w,maxSamples:M,samples:x}}function J2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ri,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let v=d.clippingPlanes,b=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,S=y*4,w=f.clippingState||null;l.value=w,w=h(v,u,S,m);for(let M=0;M!==S;++M)w[M]=t[M];f.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,m,v){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,v!==!0||p===null){let f=m+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let S=0,w=m;S!==b;++S,w+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var uf=256,K2=3,Q2=20,Pf=256,Df=16,e3=3,t3=new F,i3=new Ye,wl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=t3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(i3));let p=new qn(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,oa(e))}_fromTexture(e,t){e.mapping===Rn||e.mapping===Yn?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=_l(e,!1,!1),i=Math.log2(e)-K2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n3(),this._integrationMaterial=s3());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Df);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-e3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function n3(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s3(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r3(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function a3(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Kr||m===Qr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let b=new vs(v.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===Kr||m===Qr,b=m===Rn||m===Yn;if(v||b){let p=t.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new wl(n)),p=v?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return v&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new wl(n)),p=v?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Kr?u.mapping=Rn:m===Qr&&(u.mapping=Yn),u}function l(u){let m=0,v=6;for(let b=0;b<v;b++)u[b]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function o3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&dn("WebGLRenderer: "+i+" extension not supported."),s}}}function l3(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let b=r.get(v);b&&(e.remove(b),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(v){let b=v.attributes;for(let p in b)e.update(b[p],n.ARRAY_BUFFER)}function d(v){let b=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let y=b!==null?b.count:p.count-1,S=p.count>=65535?Br:Or,w=new S(Math.ceil(y/3)*6,1),M=w.array;if(b!==null){let g=b.array;f=b.version;for(let _=0,R=0;_<y;_+=3){let A=g[_+0],I=g[_+1],D=g[_+2];M[R++]=A,M[R++]=I,M[R++]=I,M[R++]=D,M[R++]=D,M[R++]=A}}else{f=p.version;for(let g=0,_=0;g<y;g+=3){let R=g+0,A=g+1,I=g+2;M[_++]=R,M[_++]=A,M[_++]=A,M[_++]=I,M[_++]=I,M[_++]=R}}w.version=f;let x=r.get(v);x&&e.remove(x),r.set(v,w)}function u(v){let b=r.get(v);if(b){let p=v.index;p!==null&&b.version<p.version&&d(v)}else d(v);return r.get(v)}function m(){for(let v in s){let b=s[v].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function c3(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*a,m),t.update(u,i,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let b=0;for(let p=0;p<m;p++)b+=u[p];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function h3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u3(n,e,t){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let w=o.attributes.position.count*S,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let x=new Float32Array(w*M*4*d),g=new kr(x,w,M,d);g.type=Li,g.needsUpdate=!0;let _=S*4;for(let A=0;A<d;A++){let I=p[A],D=f[A],T=y[A],N=w*M*4*A;for(let B=0;B<I.count;B++){let H=B*_;m===!0&&(s.fromBufferAttribute(I,B),x[N+H+0]=s.x,x[N+H+1]=s.y,x[N+H+2]=s.z,x[N+H+3]=0),v===!0&&(s.fromBufferAttribute(D,B),x[N+H+4]=s.x,x[N+H+5]=s.y,x[N+H+6]=s.z,x[N+H+7]=0),b===!0&&(s.fromBufferAttribute(T,B),x[N+H+8]=s.x,x[N+H+9]=s.y,x[N+H+10]=s.z,x[N+H+11]=T.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new qe(w,M)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function d3(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var f3={[Qc]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function p3(n,e,t,i,s,r){let a=new it(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let d=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new nt(h,d),m=new ci(-1,1,1,-1,0,1),v=null,b=null,p=!1,f,y=null,S=[],w=!1,M=performance.now();this.setSize=function(x,g){a.setSize(x,g),o!==null&&o.setSize(x,g),l!==null&&l.setSize(x,g);for(let _=0;_<S.length;_++){let R=S[_];R.setSize&&R.setSize(x,g)}},this.setEffects=function(x){S=x,w=S.length>0&&S[0].isRenderPass===!0;let g=a.width,_=a.height;S.length>0&&o===null&&(o=new it(g,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new it(g,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Xt(g,_),r===!0&&(c.format=vn,c.type=ms)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(g,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(x,g){if(p||x.toneMapping===gn&&S.length===0)return!1;if(y=g,g!==null){let _=g.width,R=g.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return w===!1&&x.setRenderTarget(a),f=x.toneMapping,x.toneMapping=gn,!0},this.hasRenderPass=function(){return w},this.end=function(x){x.toneMapping=f,p=!0;let g=performance.now(),_=(g-M)/1e3;M=g;let R=a,A=o;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(x,A,R,_),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(v!==x.outputColorSpace||b!==x.toneMapping){v=x.outputColorSpace,b=x.toneMapping,d.defines={},tt.getTransfer(v)===ft&&(d.defines.SRGB_TRANSFER="");let I=f3[b];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,x.setRenderTarget(y),x.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Lf=new pi,Nf=new Xt(1,1),Ff=new Hr(1),kf=new kr,Uf=new mo,zf=new Gr,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function or(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function v3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function x3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function y3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),jt(t,i)}}function b3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),jt(t,i)}}function _3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),jt(t,i)}}function w3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function S3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function T3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function A3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function C3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function R3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Tl(n){return n.version===0&&(n.compareFunction=vh,n.needsUpdate=!0),n}function I3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tl(Nf):r=Lf,t.setTexture2D(e||r,s)}function P3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Uf,s)}function D3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tl(Ff):r=zf,t.setTextureCube(e||r,s)}function L3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kf,s)}function N3(n){switch(n){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return x3;case 35674:return y3;case 35675:return b3;case 35676:return _3;case 5124:case 35670:return w3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return T3;case 5125:return A3;case 36294:return E3;case 36295:return C3;case 36296:return R3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return L3}}function F3(n,e){n.uniform1fv(this.addr,e)}function k3(n,e){let t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){let t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function z3(n,e){let t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function O3(n,e){let t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B3(n,e){let t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V3(n,e){let t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G3(n,e){n.uniform1iv(this.addr,e)}function H3(n,e){n.uniform2iv(this.addr,e)}function W3(n,e){n.uniform3iv(this.addr,e)}function q3(n,e){n.uniform4iv(this.addr,e)}function X3(n,e){n.uniform1uiv(this.addr,e)}function Y3(n,e){n.uniform2uiv(this.addr,e)}function $3(n,e){n.uniform3uiv(this.addr,e)}function j3(n,e){n.uniform4uiv(this.addr,e)}function Z3(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tl(Nf):a=Lf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function J3(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uf,r[a])}function K3(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tl(Ff):a=zf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Q3(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kf,r[a])}function eg(n){switch(n){case 5126:return F3;case 35664:return k3;case 35665:return U3;case 35666:return z3;case 35674:return O3;case 35675:return B3;case 35676:return V3;case 5124:case 35670:return G3;case 35667:case 35671:return H3;case 35668:case 35672:return W3;case 35669:case 35673:return q3;case 5125:return X3;case 36294:return Y3;case 36295:return $3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return Q3}}var Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=N3(t.type)}},Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function tg(n,e,t){let i=n.name,s=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(t,c===void 0?new Nh(o,n,e):new Fh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new kh(o),vf(t,d)),t=d}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ig=37297,ng=0;function sg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var yf=new Ge;function rg(n){tt._getMatrix(yf,tt.workingColorSpace,n);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Nr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sg(n.getShaderSource(e),o)}else return r}function ag(n,e){let t=rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var og={[Qc]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[ih]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function lg(n,e){let t=og[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yl=new F;function cg(){tt.getLuminanceCoefficients(yl);let n=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function ug(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ca(n){return n!==""}function _f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(fg,pg)}function pg(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(mg,gg)}function gg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var vg={[jr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function xg(n){return vg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yg={[Yn]:"ENVMAP_MODE_REFRACTION"};function bg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function wg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_g[n.combine]||"ENVMAP_BLENDING_NONE"}function Mg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bg(t),d=wg(t),u=hg(t),m=ug(r),v=s.createProgram(),b,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(b=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?je.tonemapping_pars_fragment:"",t.toneMapping!==gn?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=Uh(a),a=_f(a,t),a=wf(a,t),o=Uh(o),o=_f(o,t),o=wf(o,t),a=Mf(a),o=Mf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+b+a,S=f+p+o,w=xf(s,s.VERTEX_SHADER,y),M=xf(s,s.FRAGMENT_SHADER,S);s.attachShader(v,w),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(w)||"",T=s.getShaderInfoLog(M)||"",N=I.trim(),B=D.trim(),H=T.trim(),O=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,M);else{let V=bf(s,w,"vertex"),$=bf(s,M,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+V+`
`+$)}else N!==""?Ue("WebGLProgram: Program Info Log:",N):(B===""||H==="")&&(W=!1);W&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:B,prefix:b},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(M),g=new rr(s,v),_=dg(s,v)}let g;this.getUniforms=function(){return g===void 0&&x(this),g};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,ig)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=M,this}var Sg=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Oh(e),t.set(e,i)),i}},Oh=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Tg(n){return n===$n||n===sa||n===ra}function Ag(n,e,t,i,s,r){let a=new Ur,o=new zh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,_,R,A,I,D){let T=A.fog,N=I.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||B,H),W=u[g.type],V=i.precision;g.precision!==null&&(V=i.getMaxPrecision(g.precision),V!==g.precision&&Ue("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,U=$!==void 0?$.length:0,Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let he,k,J,se;if(W){let _e=yn[W];he=_e.vertexShader,k=_e.fragmentShader}else{he=g.vertexShader,k=g.fragmentShader;let _e=o.getVertexShaderStage(g),$e=o.getFragmentShaderStage(g);o.update(g,_e,$e),J=_e.id,se=$e.id}let Me=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,Pe=!!g.map,Ke=!!g.matcap,ot=!!O,Qe=ot&&O.isPMREMTexture===!0,Qt=!!g.aoMap,Dt=!!g.lightMap,Oi=!!g.bumpMap&&g.wireframe===!1,At=!!g.normalMap,Zi=!!g.displacementMap,ei=!!g.emissiveMap,Ti=!!g.metalnessMap,Bi=!!g.roughnessMap,Vi=g.anisotropy>0,G=g.clearcoat>0,Gi=g.diffuseRoughness>0,Et=g.dispersion>0,Ct=g.retroreflectivity>0,me=g.iridescence>0,Wt=g.sheen>0,Ne=g.transmission>0,He=Vi&&!!g.anisotropyMap,P=G&&!!g.clearcoatMap,E=G&&!!g.clearcoatNormalMap,q=G&&!!g.clearcoatRoughnessMap,ae=Gi&&!!g.diffuseRoughnessMap,te=me&&!!g.iridescenceMap,de=me&&!!g.iridescenceThicknessMap,ge=Wt&&!!g.sheenColorMap,Q=Wt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,pe=!!g.specularColorMap,Ae=!!g.specularIntensityMap,L=Ne&&!!g.transmissionMap,K=Ne&&!!g.thicknessMap,oe=!!g.gradientMap,ue=!!g.alphaMap,ye=g.alphaTest>0,be=!!g.alphaHash,Fe=!!g.extensions,le=gn;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(le=n.toneMapping);let Xe=Qe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ie={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:he,fragmentShader:k,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Ke,envMap:ot,envMapMode:ot&&O.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Xe.length-1:null,envMapSize:Qe?Xe[0].width:null,aoMap:Qt,lightMap:Dt,bumpMap:Oi,normalMap:At,displacementMap:Zi,emissiveMap:ei,normalMapObjectSpace:At&&g.normalMapType===Hd,normalMapTangentSpace:At&&g.normalMapType===ph,packedNormalMap:At&&g.normalMapType===ph&&Tg(g.normalMap.format),metalnessMap:Ti,roughnessMap:Bi,anisotropy:Vi,anisotropyMap:He,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:Gi,diffuseRoughnessMap:ae,dispersion:Et,retroreflection:Ct,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Wt,sheenColorMap:ge,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:pe,specularIntensityMap:Ae,transmission:Ne,transmissionMap:L,thicknessMap:K,gradientMap:oe,opaque:g.transparent===!1&&g.blending===tr&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:be,combine:g.combine,mapUv:Pe&&m(g.map.channel),aoMapUv:Qt&&m(g.aoMap.channel),lightMapUv:Dt&&m(g.lightMap.channel),bumpMapUv:Oi&&m(g.bumpMap.channel),normalMapUv:At&&m(g.normalMap.channel),displacementMapUv:Zi&&m(g.displacementMap.channel),emissiveMapUv:ei&&m(g.emissiveMap.channel),metalnessMapUv:Ti&&m(g.metalnessMap.channel),roughnessMapUv:Bi&&m(g.roughnessMap.channel),anisotropyMapUv:He&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(g.sheenRoughnessMap.channel),specularMapUv:ee&&m(g.specularMap.channel),specularColorMapUv:pe&&m(g.specularColorMap.channel),specularIntensityMapUv:Ae&&m(g.specularIntensityMap.channel),transmissionMapUv:L&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:ue&&m(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||Vi),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Pe||ue),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Z,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:ei&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===We,flipSided:g.side===ii,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Fe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&g.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function b(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)_.push(R),_.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(p(_,g),f(_,g)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function f(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let _=u[g.type],R;if(_){let A=yn[_];R=rf.clone(A.uniforms)}else R=g.uniforms;return R}function S(g,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new Mg(n,_,g,s),c.push(R),h.set(_,R)),R}function w(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function x(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:x}}function Eg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Af(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,b,p,f){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:f},n[e]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=v,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=p,y.group=f),e++,y}function l(u,m,v,b,p,f,y){y.reversedDepth===!0&&(p=-p);let S=o(u,m,v,b,p,f);v.transmission>0?i.push(S):v.transparent===!0?s.push(S):t.push(S)}function c(u,m,v,b,p,f){let y=o(u,m,v,b,p,f);v.transmission>0?i.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,m){t.length>1&&t.sort(u||Cg),i.length>1&&i.sort(m||Tf),s.length>1&&s.sort(m||Tf)}function d(){for(let u=e,m=n.length;u<m;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Rg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Af,n.set(i,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ye};break;case"SpotLight":t={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Pg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Dg=0;function Lg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ng(n){let e=new Ig,t=Pg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Be,a=new Be;function o(c){let h=0,d=0,u=0,m=0,v=0,b=0,p=0,f=0,y=0,S=0,w=0,M=0,x=0,g=0,_=0,R=0;c.sort(Lg);for(let I=0,D=c.length;I<D;I++){let T=c[I],N=T.color,B=T.intensity,H=T.distance,O=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===$n?O=T.shadow.map.texture:O=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=N.r*B,d+=N.g*B,u+=N.b*B;else if(T.isSunLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[v]=$,i.sunShadowMap[v]=O;let U=V.getViewportCount();for(let Z=0;Z<U;Z++)i.sunShadowMatrix[b+Z]=V.getMatrix(Z),i.sunShadowCascade[b+Z]=V._cascadeData[Z];b+=U,v++}i.sun[m]=W,m++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=T.shadow.matrix,M++}i.directional[p]=W,p++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,i.spot[y]=W;let V=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,V.updateMatrices(T),T.castShadow&&R++),i.spotLightMatrix[y]=V.matrix,T.castShadow){let $=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=O,g++}y++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),i.rectArea[S]=W,S++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=T.shadow.matrix,x++}i.point[f]=W,f++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(B),W.groundColor.copy(T.groundColor).multiplyScalar(B),i.hemi[w]=W,w++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==m||A.directionalLength!==p||A.pointLength!==f||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==w||A.numSunShadows!==v||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==g||A.numSpotMaps!==_)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=S,i.point.length=f,i.hemi.length=w,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,A.sunLength=m,A.directionalLength=p,A.pointLength=f,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=w,A.numSunShadows=v,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=g,A.numSpotMaps=_,i.version=Dg++)}function l(c,h){let d=0,u=0,m=0,v=0,b=0,p=0,f=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let w=c[y];if(w.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),u++}else if(w.isSpotLight){let M=i.spot[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),v++}else if(w.isRectAreaLight){let M=i.rectArea[b];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Ef(n){let e=new Ng(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ef(n),e.set(s,[o])):r>=a.length?(o=new Ef(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Og=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Cf=new Be,la=new F,Dh=new F;function Bg(n,e,t){let i=new Pi,s=new qe,r=new qe,a=new Te,o=new $i,l=new bo,c={},h=t.maxTextureSize,d={[Xn]:ii,[ii]:Xn,[We]:We},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:kg,fragmentShader:Ug}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Jt;v.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let f=this.type;this.render=function(x,g,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;this.type===Sd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=f!==this.type;T&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=x.length;N<B;N++){let H=x[N],O=H.shadow;if(O===void 0){Ue("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||T===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===er){if(H.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new it(s.x,s.y,{format:$n,type:Vt,minFilter:rt,magFilter:rt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new Xt(s.x,s.y,Li),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=fn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve}else H.isPointLight?(O.map=new vs(s.x),O.map.depthTexture=new Hr(s.x,kt)):(O.map=new it(s.x,s.y),O.map.depthTexture=new Xt(s.x,s.y,kt)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=fn,this.type===jr?(O.map.depthTexture.compareFunction=V?gh:mh,O.map.depthTexture.minFilter=rt,O.map.depthTexture.magFilter=rt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,_);let U=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let Z=0;Z<$;Z++){let he=O.getCamera(Z);if(H.isPointLight){let k=O.camera,J=O.matrix,se=H.distance||k.far;se!==k.far&&(k.far=se,k.updateProjectionMatrix()),la.setFromMatrixPosition(H.matrixWorld),k.position.copy(la),Dh.copy(k.position),Dh.add(zg[Z]),k.up.copy(Og[Z]),k.lookAt(Dh),k.updateMatrixWorld(),J.makeTranslation(-la.x,-la.y,-la.z),Cf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Cf,k.coordinateSystem,k.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(O.map),n.clear());let k=O.getViewport(Z);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(a)}i=O.getFrustum(Z),w(g,_,he,H,U,this.type)}O.isPointLightShadow!==!0&&this.type===er&&y(O,_),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(R,A,I)};function y(x,g){let _=e.update(b);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null?x.mapPass=new it(s.x,s.y,{format:$n,type:Vt}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(g,null,_,u,b,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(g,null,_,m,b,null)}function S(x,g,_,R){let A=null,I=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(I!==void 0)A=I;else if(A=_.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=A.uuid,T=g.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let B=N[T];B===void 0&&(B=A.clone(),N[T]=B,g.addEventListener("dispose",M)),A=B}if(A.visible=g.visible,A.wireframe=g.wireframe,R===er?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=_}return A}function w(x,g,_,R,A,I){if(x.visible===!1)return;if(x.layers.test(A)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&I===er)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let N=e.update(x),B=x.material;if(Array.isArray(B)){let H=N.groups;for(let O=0,W=H.length;O<W;O++){let V=H[O],$=B[V.materialIndex];if($&&$.visible){let U=S(x,$,R,I);x.onBeforeShadow(n,x,g,_,N,U,V),n.renderBufferDirect(_,null,N,U,x,V),x.onAfterShadow(n,x,g,_,N,U,V)}}}else if(B.visible){let H=S(x,B,R,I);x.onBeforeShadow(n,x,g,_,N,H,null),n.renderBufferDirect(_,null,N,H,x,null),x.onAfterShadow(n,x,g,_,N,H,null)}}let T=x.children;for(let N=0,B=T.length;N<B;N++)w(T[N],g,_,R,A,I)}function M(x){x.target.removeEventListener("dispose",M);for(let _ in c){let R=c[_],A=x.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Vg(n,e){function t(){let L=!1,K=new Te,oe=null,ue=new Te(0,0,0,0);return{setMask:function(ye){oe!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){L=ye},setClear:function(ye,be,Fe,le,Xe){Xe===!0&&(ye*=le,be*=le,Fe*=le),K.set(ye,be,Fe,le),ue.equals(K)===!1&&(n.clearColor(ye,be,Fe,le),ue.copy(K))},reset:function(){L=!1,oe=null,ue.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,oe=null,ue=null,ye=null;return{setReversed:function(be){if(K!==be){let Fe=e.get("EXT_clip_control");be?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),K=be;let le=ye;ye=null,this.setClear(le)}},getReversed:function(){return K},setTest:function(be){be?fe(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(be){oe!==be&&!L&&(n.depthMask(be),oe=be)},setFunc:function(be){if(K&&(be=ef[be]),ue!==be){switch(be){case no:n.depthFunc(n.NEVER);break;case so:n.depthFunc(n.ALWAYS);break;case ro:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case ao:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case lo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=be}},setLocked:function(be){L=be},setClear:function(be){ye!==be&&(ye=be,K&&(be=1-be),n.clearDepth(be))},reset:function(){L=!1,oe=null,ue=null,ye=null,K=!1}}}function s(){let L=!1,K=null,oe=null,ue=null,ye=null,be=null,Fe=null,le=null,Xe=null;return{setTest:function(Ie){L||(Ie?fe(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Ie){K!==Ie&&!L&&(n.stencilMask(Ie),K=Ie)},setFunc:function(Ie,_e,$e){(oe!==Ie||ue!==_e||ye!==$e)&&(n.stencilFunc(Ie,_e,$e),oe=Ie,ue=_e,ye=$e)},setOp:function(Ie,_e,$e){(be!==Ie||Fe!==_e||le!==$e)&&(n.stencilOp(Ie,_e,$e),be=Ie,Fe=_e,le=$e)},setLocked:function(Ie){L=Ie},setClear:function(Ie){Xe!==Ie&&(n.clearStencil(Ie),Xe=Ie)},reset:function(){L=!1,K=null,oe=null,ue=null,ye=null,be=null,Fe=null,le=null,Xe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,v=[],b=null,p=!1,f=null,y=null,S=null,w=null,M=null,x=null,g=null,_=new Ye(0,0,0),R=0,A=!1,I=null,D=null,T=null,N=null,B=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=W>=2);let $=null,U={},Z=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),k=new Te().fromArray(Z),J=new Te().fromArray(he);function se(L,K,oe,ue){let ye=new Uint8Array(4),be=n.createTexture();n.bindTexture(L,be),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<oe;Fe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(K+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return be}let Me={};Me[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(qs),At(!1),Zi(Yc),fe(n.CULL_FACE),Dt(fs);function fe(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Le(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function xt(L,K){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[L]===K?!1:(n.bindFramebuffer(L,K),u[L]=K,!0)}function Pe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function Ke(L,K){let oe=v,ue=!1;if(L){oe=m.get(K),oe===void 0&&(oe=[],m.set(K,oe));let ye=L.textures;if(oe.length!==ye.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Fe=ye.length;be<Fe;be++)oe[be]=n.COLOR_ATTACHMENT0+be;oe.length=ye.length,ue=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ue=!0);ue&&n.drawBuffers(oe)}function ot(L){return b!==L?(n.useProgram(L),b=L,!0):!1}let Qe={[ps]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};Qe[Jr]=n.MIN,Qe[Lo]=n.MAX;let Qt={[Ed]:n.ZERO,[mn]:n.ONE,[Cd]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(L,K,oe,ue,ye,be,Fe,le,Xe,Ie){if(L===fs){p===!0&&(Le(n.BLEND),p=!1);return}if(p===!1&&(fe(n.BLEND),p=!0),L!==ir){if(L!==f||Ie!==A){if((y!==ps||M!==ps)&&(n.blendEquation(n.FUNC_ADD),y=ps,M=ps),Ie)switch(L){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",L);break}else switch(L){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",L);break}S=null,w=null,x=null,g=null,_.set(0,0,0),R=0,f=L,A=Ie}return}ye=ye||K,be=be||oe,Fe=Fe||ue,(K!==y||ye!==M)&&(n.blendEquationSeparate(Qe[K],Qe[ye]),y=K,M=ye),(oe!==S||ue!==w||be!==x||Fe!==g)&&(n.blendFuncSeparate(Qt[oe],Qt[ue],Qt[be],Qt[Fe]),S=oe,w=ue,x=be,g=Fe),(le.equals(_)===!1||Xe!==R)&&(n.blendColor(le.r,le.g,le.b,Xe),_.copy(le),R=Xe),f=L,A=!1}function Oi(L,K){L.side===We?Le(n.CULL_FACE):fe(n.CULL_FACE);let oe=L.side===ii;K&&(oe=!oe),At(oe),L.blending===tr&&L.transparent===!1?Dt(fs):Dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ue=L.stencilWrite;o.setTest(ue),ue&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ti(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function Zi(L){L!==wd?(fe(n.CULL_FACE),L!==D&&(L===Yc?n.cullFace(n.BACK):L===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),D=L}function ei(L){L!==T&&(O&&n.lineWidth(L),T=L)}function Ti(L,K,oe){L?(fe(n.POLYGON_OFFSET_FILL),(N!==K||B!==oe)&&(N=K,B=oe,a.getReversed()&&(K=-K,oe=-oe),n.polygonOffset(K,oe))):Le(n.POLYGON_OFFSET_FILL)}function Bi(L){L?fe(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function Vi(L){L===void 0&&(L=n.TEXTURE0+H-1),$!==L&&(n.activeTexture(L),$=L)}function G(L,K,oe){oe===void 0&&($===null?oe=n.TEXTURE0+H-1:oe=$);let ue=U[oe];ue===void 0&&(ue={type:void 0,texture:void 0},U[oe]=ue),(ue.type!==L||ue.texture!==K)&&($!==oe&&(n.activeTexture(oe),$=oe),n.bindTexture(L,K||Me[L]),ue.type=L,ue.texture=K)}function Gi(){let L=U[$];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function me(){try{n.texSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function P(){try{n.texStorage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function E(){try{n.texStorage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function q(){try{n.texImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function ae(){try{n.texImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function te(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function de(L,K){d[L]!==K&&(n.pixelStorei(L,K),d[L]=K)}function ge(L){k.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),k.copy(L))}function Q(L){J.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),J.copy(L))}function ee(L,K){let oe=c.get(K);oe===void 0&&(oe=new WeakMap,c.set(K,oe));let ue=oe.get(L);ue===void 0&&(ue=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,ue,ue),oe.set(L,ue))}function pe(L,K,oe){let ye=c.get(K).get(L);l[ye]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,oe),l[ye]=oe)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,U={},u={},l={},m=new WeakMap,v=[],b=null,p=!1,f=null,y=null,S=null,w=null,M=null,x=null,g=null,_=new Ye(0,0,0),R=0,A=!1,I=null,D=null,T=null,N=null,B=null,k.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:xt,getBoundFramebuffer:Pe,drawBuffers:Ke,useProgram:ot,setBlending:Dt,setMaterial:Oi,setFlipSided:At,setCullFace:Zi,setLineWidth:ei,setPolygonOffset:Ti,setScissorTest:Bi,activeTexture:Vi,bindTexture:G,unbindTexture:Gi,compressedTexImage2D:Et,compressedTexImage3D:Ct,texImage2D:q,texImage3D:ae,pixelStorei:de,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:P,texStorage3D:E,texSubImage2D:me,texSubImage3D:Wt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:He,scissor:ge,viewport:Q,reset:Ae}}function Gg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,d=new Set,u,m=new WeakMap,v=new Set,b=new FinalizationRegistry(P=>v.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,E){return p?new OffscreenCanvas(P,E):Ys("canvas")}function y(P,E,q){let ae=1,te=He(P);if((te.width>q||te.height>q)&&(ae=q/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(ae*te.width),ge=Math.floor(ae*te.height);u===void 0&&(u=f(de,ge));let Q=E?f(de,ge):u;return Q.width=de,Q.height=ge,Q.getContext("2d").drawImage(P,0,0,de,ge),Ue("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ge+")."),Q}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function S(P){return P.type===Li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,E,q,ae,te,de=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge;ae&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8),q===n.UNSIGNED_SHORT&&ge&&(Q=ge.R16_EXT),q===n.SHORT&&ge&&(Q=ge.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),E===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8),q===n.UNSIGNED_SHORT&&ge&&(Q=ge.RG16_EXT),q===n.SHORT&&ge&&(Q=ge.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&ge&&(Q=ge.RGB16_EXT),q===n.SHORT&&ge&&(Q=ge.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let ee=de?Nr:tt.getTransfer(te);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=ee===ft?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ge&&(Q=ge.RGBA16_EXT),q===n.SHORT&&ge&&(Q=ge.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(P,E){let q;return P?E===null||E===kt||E===ms?q=n.DEPTH24_STENCIL8:E===Li?q=n.DEPTH32F_STENCIL8:E===nr&&(q=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===kt||E===ms?q=n.DEPTH_COMPONENT24:E===Li?q=n.DEPTH_COMPONENT32F:E===nr&&(q=n.DEPTH_COMPONENT16),q}function _(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ve&&P.minFilter!==rt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);i.get(P).__ref=E,v.add(E),b.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(v.delete(E),b.unregister(E))}function I(P){T(P.target)}function D(P){N(P.target)}function T(P){P.removeEventListener("dispose",I),A(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function N(P){P.removeEventListener("dispose",D),A(P),W(P)}function B(){for(let P of v){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):T(E))}v.clear(),d.clear()}function H(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,ae=m.get(q);if(ae){let te=ae[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(P),Object.keys(ae).length===0&&m.delete(q)}i.remove(P)}function O(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,ae=m.get(q);delete ae[E.__cacheKey],a.memory.textures--}function W(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&T(q),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let de=0;de<E.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(E.__webglFramebuffer[te][de]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=P.textures;for(let te=0,de=ae.length;te<de;te++){let ge=i.get(ae[te]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(P)}let V=0;function $(){V=0}function U(){return V}function Z(P){V=P}function he(){let P=V;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function k(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function J(P,E){let q=i.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ae=P.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function se(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Dt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function Me(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Dt(q,P,E);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function fe(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Oi(q,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let Le={[Xs]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},xt={[Ve]:n.NEAREST,[No]:n.NEAREST_MIPMAP_NEAREST,[oh]:n.NEAREST_MIPMAP_LINEAR,[rt]:n.LINEAR,[Vd]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Pe={[qd]:n.NEVER,[vh]:n.ALWAYS,[Xd]:n.LESS,[mh]:n.LEQUAL,[Yd]:n.EQUAL,[gh]:n.GEQUAL,[$d]:n.GREATER,[jd]:n.NOTEQUAL};function Ke(P,E){let q=E.magFilter,ae=E.minFilter;if(E.type===Li&&E.format!==fn&&E.format!==vn&&e.has("OES_texture_float_linear")===!1&&((q!==Ve||ae!==Ve&&ae!==No)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ve,ae=ae!==Ve&&ae!==rt&&E.mipmaps.length>0?No:Ve),n.texParameteri(P,n.TEXTURE_WRAP_S,Le[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Le[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Le[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,xt[q]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,xt[ae]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ve||E.minFilter!==oh&&E.minFilter!==mi||E.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ot(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),R(E));let ae=E.source,te=m.get(ae);te===void 0&&(te={},m.set(ae,te));let de=k(E);if(de!==P.__cacheKey){te[de]===void 0&&(te[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),te[de].usedTimes++;let ge=te[P.__cacheKey];ge!==void 0&&(te[P.__cacheKey].usedTimes--,ge.usedTimes===0&&O(E)),P.__cacheKey=de,P.__webglTexture=te[de].texture}return q}function Qe(P,E,q){return Math.floor(Math.floor(P/q)/E)}function Qt(P,E,q,ae){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,ae,E.data);else{de.sort((Ae,L)=>Ae.start-L.start);let ge=0;for(let Ae=1;Ae<de.length;Ae++){let L=de[ge],K=de[Ae],oe=L.start+L.count,ue=Qe(K.start,E.width,4),ye=Qe(L.start,E.width,4);K.start<=oe+1&&ue===ye&&Qe(K.start+K.count-1,E.width,4)===ue?L.count=Math.max(L.count,K.start+K.count-L.start):(++ge,de[ge]=K)}de.length=ge+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,L=de.length;Ae<L;Ae++){let K=de[Ae],oe=Math.floor(K.start/4),ue=Math.ceil(K.count/4),ye=oe%E.width,be=Math.floor(oe/E.width),Fe=ue,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,ye,be,Fe,le,q,ae,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Dt(P,E,q){let ae=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=n.TEXTURE_3D);let te=ot(P,E),de=E.source;t.bindTexture(ae,P.__webglTexture,n.TEXTURE0+q);let ge=i.get(de);if(de.version!==ge.__version||te===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=tt.getPrimaries(tt.workingColorSpace),Xe=E.colorSpace===In?null:tt.getPrimaries(E.colorSpace),Ie=E.colorSpace===In||le===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=y(E.image,!1,s.maxTextureSize);ee=Ne(E,ee);let pe=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),L=x(E.internalFormat,pe,Ae,E.normalized,E.colorSpace,E.isVideoTexture);Ke(ae,E);let K,oe=E.mipmaps,ue=E.isVideoTexture!==!0,ye=ge.__version===void 0||te===!0,be=de.dataReady,Fe=_(E,ee);if(E.isDepthTexture)L=g(E.format===vn,E.type),ye&&(ue?t.texStorage2D(n.TEXTURE_2D,1,L,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,pe,Ae,null));else if(E.isDataTexture)if(oe.length>0){ue&&ye&&t.texStorage2D(n.TEXTURE_2D,Fe,L,oe[0].width,oe[0].height);for(let le=0,Xe=oe.length;le<Xe;le++)K=oe[le],ue?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,K.width,K.height,pe,Ae,K.data):t.texImage2D(n.TEXTURE_2D,le,L,K.width,K.height,0,pe,Ae,K.data);E.generateMipmaps=!1}else ue?(ye&&t.texStorage2D(n.TEXTURE_2D,Fe,L,ee.width,ee.height),be&&Qt(E,ee,pe,Ae)):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,pe,Ae,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,L,oe[0].width,oe[0].height,ee.depth);for(let le=0,Xe=oe.length;le<Xe;le++)if(K=oe[le],E.format!==sn)if(pe!==null)if(ue){if(be)if(E.layerUpdates.size>0){let Ie=Th(K.width,K.height,E.format,E.type);for(let _e of E.layerUpdates){let $e=K.data.subarray(_e*Ie/K.data.BYTES_PER_ELEMENT,(_e+1)*Ie/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,_e,K.width,K.height,1,pe,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ee.depth,pe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,L,K.width,K.height,ee.depth,0,K.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ee.depth,pe,Ae,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,L,K.width,K.height,ee.depth,0,pe,Ae,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ue&&ye&&t.texStorage2D(n.TEXTURE_2D,Fe,L,oe[0].width,oe[0].height);for(let le=0,Xe=oe.length;le<Xe;le++)K=oe[le],E.format!==sn?pe!==null?ue?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,le,L,K.width,K.height,0,K.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,K.width,K.height,pe,Ae,K.data):t.texImage2D(n.TEXTURE_2D,le,L,K.width,K.height,0,pe,Ae,K.data)}else if(E.isDataArrayTexture)if(ue){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,L,ee.width,ee.height,ee.depth),be)if(E.layerUpdates.size>0){let le=Th(ee.width,ee.height,E.format,E.type);for(let Xe of E.layerUpdates){let Ie=ee.data.subarray(Xe*le/ee.data.BYTES_PER_ELEMENT,(Xe+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,pe,Ae,Ie)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(E.isData3DTexture)ue?(ye&&t.texStorage3D(n.TEXTURE_3D,Fe,L,ee.width,ee.height,ee.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(n.TEXTURE_3D,0,L,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(E.isFramebufferTexture){if(ye)if(ue)t.texStorage2D(n.TEXTURE_2D,Fe,L,ee.width,ee.height);else{let le=ee.width,Xe=ee.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,L,le,Xe,0,pe,Ae,null),le>>=1,Xe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),d.add(E),le.onpaint=$e=>{let Ot=$e.changedElements;for(let Ji of d)Ot.includes(Ji.image)&&(Ji.needsUpdate=!0)},le.requestPaint();return}let Xe;try{Xe=le.getElementImageDefaultSize(ee)}catch($e){if($e.name!=="InvalidStateError")throw $e;le.requestPaint();return}let Ie=Math.ceil(Xe.width),_e=Math.ceil(Xe.height);if(Ie===0||_e===0)return;(ye||P.__width!==Ie||P.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ie,P.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ie,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&ye){let le=He(oe[0]);t.texStorage2D(n.TEXTURE_2D,Fe,L,le.width,le.height)}for(let le=0,Xe=oe.length;le<Xe;le++)K=oe[le],ue?be&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,pe,Ae,K):t.texImage2D(n.TEXTURE_2D,le,L,pe,Ae,K);E.generateMipmaps=!1}else if(ue){if(ye){let le=He(ee);t.texStorage2D(n.TEXTURE_2D,Fe,L,le.width,le.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(n.TEXTURE_2D,0,L,pe,Ae,ee);S(E)&&E.mipmapsAutoUpdate===!0&&w(ae),ge.__version=de.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Oi(P,E,q){if(E.image.length!==6)return;let ae=ot(P,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let de=i.get(te);if(te.version!==de.__version||ae===!0){t.activeTexture(n.TEXTURE0+q);let ge=tt.getPrimaries(tt.workingColorSpace),Q=E.colorSpace===In?null:tt.getPrimaries(E.colorSpace),ee=E.colorSpace===In||ge===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,L=[];for(let _e=0;_e<6;_e++)!pe&&!Ae?L[_e]=y(E.image[_e],!0,s.maxCubemapSize):L[_e]=Ae?E.image[_e].image:E.image[_e],L[_e]=Ne(E,L[_e]);let K=L[0],oe=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),ye=x(E.internalFormat,oe,ue,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,Fe=de.__version===void 0||ae===!0,le=te.dataReady,Xe=_(E,K);Ke(n.TEXTURE_CUBE_MAP,E);let Ie;if(E.isDepthTexture){if(ye=g(E.format===vn,E.type),Fe)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,K.width,K.height,0,oe,ue,null)}else if(pe){be&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ye,K.width,K.height);for(let _e=0;_e<6;_e++){Ie=L[_e].mipmaps;for(let $e=0;$e<Ie.length;$e++){let Ot=Ie[$e];E.format!==sn?oe!==null?be?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,0,0,Ot.width,Ot.height,oe,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,ye,Ot.width,Ot.height,0,Ot.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,0,0,Ot.width,Ot.height,oe,ue,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,ye,Ot.width,Ot.height,0,oe,ue,Ot.data)}}}else{if(Ie=E.mipmaps,be&&Fe){Ie.length>0&&Xe++;let _e=He(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ye,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){be?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,L[_e].width,L[_e].height,oe,ue,L[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,L[_e].width,L[_e].height,0,oe,ue,L[_e].data);for(let $e=0;$e<Ie.length;$e++){let Ji=Ie[$e].image[_e].image;be?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,0,0,Ji.width,Ji.height,oe,ue,Ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,ye,Ji.width,Ji.height,0,oe,ue,Ji.data)}}else{be?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,oe,ue,L[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ye,oe,ue,L[_e]);for(let $e=0;$e<Ie.length;$e++){let Ot=Ie[$e];be?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,0,0,oe,ue,Ot.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,ye,oe,ue,Ot.image[_e])}}}S(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),de.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function At(P,E,q,ae,te,de){let ge=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),ee=x(q.internalFormat,ge,Q,q.normalized,q.colorSpace),pe=i.get(E),Ae=i.get(q);if(Ae.__renderTarget=E,!pe.__hasExternalTextures){let L=Math.max(1,E.width>>de),K=Math.max(1,E.height>>de);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,de,ee,L,K,E.depth,0,ge,Q,null):t.texImage2D(te,de,ee,L,K,0,ge,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,Ae.__webglTexture,0,Ct(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,Ae.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zi(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let ae=E.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,de=g(E.stencilBuffer,te),ge=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(E),de,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(E),de,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,de,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,P)}else{let ae=E.textures;for(let te=0;te<ae.length;te++){let de=ae[te],ge=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ee=x(de.internalFormat,ge,Q,de.normalized,de.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(E),ee,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(E),ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ei(P,E,q){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(E.depthTexture);te.__renderTarget=E;let de=ae?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||de.width!==E.width||de.height!==E.height)&&(de.width=E.width,de.height=E.height,E.depthTexture.needsUpdate=!0),ae?fe(E.depthTexture,0):J(E.depthTexture,0);let ge=te.__webglTexture,Q=Ct(E),ee=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,pe=E.depthTexture.format===vn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===fn)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ge,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ge,0);else if(E.depthTexture.format===vn)me(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ge,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ti(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ae=0;ae<6;ae++)ei(E.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?ei(E.__webglFramebuffer[0],P,0):ei(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=n.createRenderbuffer(),Zi(E.__webglDepthbuffer[ae],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Zi(E.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bi(P,E,q){let ae=i.get(P);E!==void 0&&At(ae.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ti(P)}function Vi(P){let E=P.texture,q=i.get(P),ae=i.get(E);P.addEventListener("dispose",D),R(P);let te=P.textures,de=P.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=E.version,a.memory.textures++),de){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let ee=0;ee<E.mipmaps.length;ee++)q.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else q.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)q.__webglFramebuffer[Q]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Q=0,ee=te.length;Q<ee;Q++){let pe=i.get(te[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&me(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let ee=te[Q];q.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let pe=r.convert(ee.format,ee.colorSpace),Ae=r.convert(ee.type),L=x(ee.internalFormat,pe,Ae,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),K=Ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Zi(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)At(q.__webglFramebuffer[Q][ee],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else At(q.__webglFramebuffer[Q],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Q=0,ee=te.length;Q<ee;Q++){let pe=te[Q],Ae=i.get(pe),L=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Ae.__webglTexture),Ke(L,pe),At(q.__webglFramebuffer,P,pe,n.COLOR_ATTACHMENT0+Q,L,0),S(pe)&&w(L)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),Ke(Q,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)At(q.__webglFramebuffer[ee],P,E,n.COLOR_ATTACHMENT0,Q,ee);else At(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Q,0);S(E)?w(Q):E.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ti(P)}function G(P){let E=P.textures;for(let q=0,ae=E.length;q<ae;q++){let te=E[q];if(S(te)&&te.mipmapsAutoUpdate===!0){let de=M(P),ge=i.get(te).__webglTexture;t.bindTexture(de,ge),w(de),t.unbindTexture()}}}let Gi=[];function Et(P){if(P.samples>0){if(me(P)===!1){let E=P.textures,q=P.width,ae=P.height,te=n.COLOR_BUFFER_BIT,de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(P),Q=E.length>1;if(Q)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Ae=i.get(E[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,q,ae,0,0,q,ae,te,n.NEAREST),l===!0&&(Gi.length=0,Gi.push(n.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Gi.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Ae=i.get(E[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ct(P){return Math.min(s.maxSamples,P.samples)}function me(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ne(P,E){let q=P.colorSpace,ae=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Lr&&q!==In&&(tt.getTransfer(q)===ft?(ae!==sn||te!==Yt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",q)),E}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=$,this.getTextureUnits=U,this.setTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=se,this.setTexture3D=Me,this.setTextureCube=fe,this.rebindTextures=Bi,this.setupRenderTarget=Vi,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ti,this.setupFrameBufferTexture=At,this.useMultisampledRTT=me,this.dispose=B}function Hg(n,e){function t(i,s=In){let r,a=tt.getTransfer(s);if(i===Yt)return n.UNSIGNED_BYTE;if(i===ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return n.BYTE;if(i===ch)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Fo)return n.INT;if(i===kt)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Vt)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===fh)return n.RGB;if(i===sn)return n.RGBA;if(i===fn)return n.DEPTH_COMPONENT;if(i===vn)return n.DEPTH_STENCIL;if(i===zo)return n.RED;if(i===Oo)return n.RED_INTEGER;if(i===$n)return n.RG;if(i===Bo)return n.RG_INTEGER;if(i===Vo)return n.RGBA_INTEGER;if(i===ea||i===ta||i===ia||i===na)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Go||i===Ho||i===Wo||i===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===Yo||i===$o||i===jo||i===Zo||i===sa||i===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===Yo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jo)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===Qo||i===el||i===tl||i===il||i===nl||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===fl||i===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===ra||i===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oe({vertexShader:Wg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends pn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,v=null,b=typeof XRWebGLBinding<"u",p=new Bh,f={},y=t.getContextAttributes(),S=null,w=null,M=[],x=[],g=new qe,_=null,R=null,A=new Pt;A.viewport=new Te;let I=new Pt;I.viewport=new Te;let D=[A,I],T=new Po,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=M[k];return J===void 0&&(J=new Js,M[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=M[k];return J===void 0&&(J=new Js,M[k]=J),J.getGripSpace()},this.getHand=function(k){let J=M[k];return J===void 0&&(J=new Js,M[k]=J),J.getHandSpace()};function H(k){let J=x.indexOf(k.inputSource);if(J===-1)return;let se=M[J];se!==void 0&&(se.update(k.inputSource,k.frame,c||a),se.dispatchEvent({type:k.type,data:k.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let k=0;k<M.length;k++){let J=x[k];J!==null&&(x[k]=null,M[k].disconnect(J))}N=null,B=null,p.reset();for(let k in f)delete f[k];if(e.setRenderTarget(S),m=null,u=null,d=null,s=null,w=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),R!==null){let k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Me=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?vn:fn,Me=y.stencil?ms:kt);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new it(u.textureWidth,u.textureHeight,{format:sn,type:Yt,depthTexture:new Xt(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new it(m.framebufferWidth,m.framebufferHeight,{format:sn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(k){for(let J=0;J<k.removed.length;J++){let se=k.removed[J],Me=x.indexOf(se);Me>=0&&(x[Me]=null,M[Me].disconnect(se))}for(let J=0;J<k.added.length;J++){let se=k.added[J],Me=x.indexOf(se);if(Me===-1){for(let Le=0;Le<M.length;Le++)if(Le>=x.length){x.push(se),Me=Le;break}else if(x[Le]===null){x[Le]=se,Me=Le;break}if(Me===-1)break}let fe=M[Me];fe&&fe.connect(se)}}function V(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let J=k.near,se=k.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(se=p.depthFar)),T.near=I.near=A.near=J,T.far=I.far=A.far=se,(N!==T.near||B!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),N=T.near,B=T.far),T.layers.mask=k.layers.mask|6,A.layers.mask=T.layers.mask&-5,I.layers.mask=T.layers.mask&-3;let Me=k.parent,fe=T.cameras;V(T,Me);for(let Le=0;Le<fe.length;Le++)V(fe[Le],Me);T.projectionMatrix.copy(A.projectionMatrix),T.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),$(k,T,Me)};function $(k,J,se){se===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(se.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=js*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(k){return f[k]};let U=null;function Z(k,J){if(h=J.getViewerPose(c||a),v=J,h!==null){let se=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Me=!1;se.length!==T.cameras.length&&(T.cameras.length=0,Me=!0);for(let Pe=0;Pe<se.length;Pe++){let Ke=se[Pe],ot=null;if(m!==null)ot=m.getViewport(Ke);else{let Qt=d.getViewSubImage(u,Ke);ot=Qt.viewport,Pe===0&&(e.setRenderTargetTextures(w,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(w))}let Qe=D[Pe];Qe===void 0&&(Qe=new Pt,Qe.layers.enable(Pe),Qe.viewport=new Te,D[Pe]=Qe),Qe.matrix.fromArray(Ke.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Ke.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ot.x,ot.y,ot.width,ot.height),Pe===0&&(T.matrix.copy(Qe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Me===!0&&T.cameras.push(Qe)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let Pe=d.getDepthInformation(se[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(fe&&fe.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<se.length;Pe++){let Ke=se[Pe].camera;if(Ke){let ot=f[Ke];ot||(ot=new Wr,f[Ke]=ot);let Qe=d.getCameraImage(Ke);ot.sourceTexture=Qe}}}}for(let se=0;se<M.length;se++){let Me=x[se],fe=M[se];Me!==null&&fe!==void 0&&fe.update(Me,J,c||a)}U&&U(k,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),v=null}let he=new Rf;he.setAnimationLoop(Z),this.setAnimationLoop=function(k){U=k},this.dispose=function(){}}},Xg=new Be,Of=new Ge;Of.set(-1,0,0,0,1,0,0,0,1);function Yg(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,wh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,S,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),b(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,S):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===ii&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===ii&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),S=y.envMap,w=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Of),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,S){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=S*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function b(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $g(n,e,t,i){let s={},r={};function a(y,S){let w=S.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,S){let w=s[y.id];w===void 0&&(v(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",p));let M=S.program;i.updateUBOMapping(y,M);let x=e.render.frame;r[y.id]!==x&&(c(y),r[y.id]=x)}function l(y){let S=n.createBuffer(),w=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],w=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let x=0,g=w.length;x<g;x++){let _=w[x];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)h(_[R],x,R,M);else h(_,x,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,w,M){if(u(y,S,w,M)===!0){let x=y.__offset,g=y.value;if(Array.isArray(g)){let _=0;for(let R=0;R<g.length;R++){let A=g[R],I=b(A,!0);d(A,y.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,y.__data)}}function d(y,S,w){typeof y=="number"||typeof y=="boolean"?S[w]=y:y.isMatrix3?(S[w]=y.elements[0],S[w+1]=y.elements[1],S[w+2]=y.elements[2],S[w+3]=0,S[w+4]=y.elements[3],S[w+5]=y.elements[4],S[w+6]=y.elements[5],S[w+7]=0,S[w+8]=y.elements[6],S[w+9]=y.elements[7],S[w+10]=y.elements[8],S[w+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-w),w):y.toArray(S,w)}function u(y,S,w,M){let x=y.value,g=S+"_"+w;if(Array.isArray(x)){M[g]===void 0&&(M[g]=[]);let _=M[g],R=!1;for(let A=0;A<x.length;A++)m(x[A],_,A)===!0&&(R=!0);return R}return m(x,M,g)}function m(y,S,w){if(S[w]===void 0)return typeof y=="number"||typeof y=="boolean"?S[w]=y:ArrayBuffer.isView(y)?S[w]=y.slice():S[w]=y.clone(),!0;{let M=S[w];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function v(y){let S=y.uniforms,w=0,M=16;for(let g=0,_=S.length;g<_;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let A=0,I=R.length;A<I;A++){let D=R[A],T=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(S[g])||Array.isArray(D.value),B=w;for(let O=0,W=T.length;O<W;O++){let V=T[O],$=b(V,N),U=w%M,Z=U%$.boundary,he=U+Z;w+=Z,he!==0&&M-he<$.storage&&(w+=M-he),O===0&&(B=w),w+=$.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((w-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let x=w%M;return x>0&&(w+=M-x),y.__size=w,y.__cache={},this}function b(y,S){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(y){let S=y.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function Zg(){return xn===null&&(xn=new Vr(jg,16,16,$n,Vt),xn.name="DFG_LUT",xn.minFilter=rt,xn.magFilter=rt,xn.wrapS=Wi,xn.wrapT=Wi,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var Ml=class{constructor(e={}){let{canvas:t=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Yt}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let b=m,p=new Set([Vo,Bo,Oo]),f=new Set([Yt,kt,nr,ms,ko,Uo]),y=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,x=null,g=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,T=null,N=null,B=null;this._outputColorSpace=Ci;let H=0,O=0,W=null,V=-1,$=null,U=new Te,Z=new Te,he=null,k=new Ye(0),J=0,se=t.width,Me=t.height,fe=1,Le=null,xt=null,Pe=new Te(0,0,se,Me),Ke=new Te(0,0,se,Me),ot=!1,Qe=new Pi,Qt=new xo,Dt=!1,Oi=!1,At=new Be,Zi=new F,ei=new Te,Ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bi=!1;function Vi(){return W===null?fe:1}let G=i;function Gi(C,z){return t.getContext(C,z)}let Et,Ct,me,Wt,Ne,He,P,E,q,ae,te,de,ge,Q,ee,pe,Ae,L,K,oe,ue,ye,be;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){let z="webgl2";if(G=Gi(z,C),G===null)throw Gi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(C){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke("WebGLRenderer: "+C.message),C}function Fe(){Et=new o3(G),Et.init(),ue=new Hg(G,Et),Ct=new Z2(G,Et,e,ue),me=new Vg(G,Et),Ct.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),T=G.createFramebuffer(),N=G.createFramebuffer(),B=G.createFramebuffer(),Wt=new h3(G),Ne=new Eg,He=new Gg(G,Et,me,Ne,Ct,ue,Wt),P=new a3(A),E=new c1(G),ye=new $2(G,E),q=new l3(G,E,Wt,ye),ae=new d3(G,q,E,ye,Wt),L=new u3(G,Ct,He),ee=new J2(Ne),te=new Ag(A,P,Et,Ct,ye,ee),de=new Yg(A,Ne),ge=new Rg,Q=new Fg(Et),Ae=new Y2(A,P,me,ae,v,l),pe=new Bg(A,ae,Ct),be=new $g(G,Wt,Ct,me),K=new j2(G,Et,Wt),oe=new c3(G,Et,Wt),Wt.programs=te.programs,A.capabilities=Ct,A.extensions=Et,A.properties=Ne,A.renderLists=ge,A.shadowMap=pe,A.state=me,A.info=Wt}b!==Yt&&(R=new p3(b,t.width,t.height,o,s,r));let le=new Vh(A,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=Et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C===void 0||C===fe||(fe=C,this.setSize(se,Me,!1))},this.getSize=function(C){return C.set(se,Me)},this.setSize=function(C,z,j=!0){if(le.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,Me=z,t.width=Math.floor(C*fe),t.height=Math.floor(z*fe),j===!0&&(t.style.width=C+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(se*fe,Me*fe).floor()},this.setDrawingBufferSize=function(C,z,j){se=C,Me=z,fe=j,t.width=Math.floor(C*j),t.height=Math.floor(z*j),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(b===Yt){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(Pe)},this.setViewport=function(C,z,j,X){C.isVector4?Pe.set(C.x,C.y,C.z,C.w):Pe.set(C,z,j,X),me.viewport(U.copy(Pe).multiplyScalar(Vi()).round())},this.getScissor=function(C){return C.copy(Ke)},this.setScissor=function(C,z,j,X){C.isVector4?Ke.set(C.x,C.y,C.z,C.w):Ke.set(C,z,j,X),me.scissor(Z.copy(Ke).multiplyScalar(Vi()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(C){me.setScissorTest(ot=C)},this.setOpaqueSort=function(C){Le=C},this.setTransparentSort=function(C){xt=C},this.getClearColor=function(C){return C.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,j=!0){let X=0;if(C){let Y=!1;if(W!==null){let ve=W.texture.format;Y=p.has(ve)}if(Y){let ve=W.texture.type,Ee=f.has(ve),xe=Ae.getClearColor(),Se=Ae.getClearAlpha(),De=xe.r,ze=xe.g,et=xe.b;Ee?(y[0]=De,y[1]=ze,y[2]=et,y[3]=Se,G.clearBufferuiv(G.COLOR,0,y)):(S[0]=De,S[1]=ze,S[2]=et,S[3]=Se,G.clearBufferiv(G.COLOR,0,S))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),Ae.dispose(),ge.dispose(),Q.dispose(),He.dispose(),Ne.dispose(),P.dispose(),ae.dispose(),q.dispose(),ye.dispose(),be.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ru),le.removeEventListener("sessionend",Iu),ts.stop()};function Xe(C){C.preventDefault(),yh("WebGLRenderer: Context Lost."),I=!0}function Ie(){yh("WebGLRenderer: Context Restored."),I=!1;let C=Wt.autoReset,z=pe.enabled,j=pe.autoUpdate,X=pe.needsUpdate,Y=pe.type;Fe(),Wt.autoReset=C,pe.enabled=z,pe.autoUpdate=j,pe.needsUpdate=X,pe.type=Y}function _e(C){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){let z=C.target;z.removeEventListener("dispose",$e),Ot(z)}function Ot(C){Ji(C),Ne.remove(C)}function Ji(C){let z=Ne.get(C).programs;z!==void 0&&(z.forEach(function(j){te.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,j,X,Y,ve){z===null&&(z=Ti);let Ee=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xe=np(C,z,j,X,Y);me.setMaterial(X,Ee);let Se=j.index,De=1;if(X.wireframe===!0){if(Se=q.getWireframeAttribute(j),Se===void 0)return;De=2}let ze=j.drawRange,et=j.attributes.position,Re=ze.start*De,Ze=(ze.start+ze.count)*De;ve!==null&&(Re=Math.max(Re,ve.start*De),Ze=Math.min(Ze,(ve.start+ve.count)*De)),Se!==null?(Re=Math.max(Re,0),Ze=Math.min(Ze,Se.count)):et!=null&&(Re=Math.max(Re,0),Ze=Math.min(Ze,et.count));let Lt=Ze-Re;if(Lt<0||Lt===1/0)return;ye.setup(Y,X,xe,j,Se);let bt,yt=K;if(Se!==null&&(bt=E.get(Se),yt=oe,yt.setIndex(bt)),Y.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*Vi()),yt.setMode(G.LINES)):yt.setMode(G.TRIANGLES);else if(Y.isLine){let si=X.linewidth;si===void 0&&(si=1),me.setLineWidth(si*Vi()),Y.isLineSegments?yt.setMode(G.LINES):Y.isLineLoop?yt.setMode(G.LINE_LOOP):yt.setMode(G.LINE_STRIP)}else Y.isPoints?yt.setMode(G.POINTS):Y.isSprite&&yt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let si=Y._multiDrawStarts,Ce=Y._multiDrawCounts,fi=Y._multiDrawCount,ut=Se?E.get(Se).bytesPerElement:1,is=Ne.get(X).currentProgram.getUniforms();for(let ri=0;ri<fi;ri++)is.setValue(G,"_gl_DrawID",ri),yt.render(si[ri]/ut,Ce[ri])}else if(Y.isInstancedMesh)yt.renderInstances(Re,Lt,Y.count);else if(j.isInstancedBufferGeometry){let si=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ce=Math.min(j.instanceCount,si);yt.renderInstances(Re,Lt,Ce)}else yt.render(Re,Lt)};function Cu(C,z,j,X){D!==null&&C.isNodeMaterial&&D.setObject(X,C),Dt===!0&&ee.setState(C,j,!1),C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=ii,C.needsUpdate=!0,yr(C,z,X),C.side=Xn,C.needsUpdate=!0,yr(C,z,X),C.side=We):yr(C,z,X)}this.compile=function(C,z,j=null){j===null&&(j=C),D!==null&&D.renderStart(C,z,j),x=Q.get(j),x.init(z),_.push(x),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),C!==j&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Oi=this.localClippingEnabled,Dt=ee.init(this.clippingPlanes,Oi),Dt===!0&&ee.setGlobalState(this.clippingPlanes,z),D!==null&&pe.render(x.state.shadowsArray,j,z);let X=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Ee=0;Ee<ve.length;Ee++){let xe=ve[Ee];Cu(xe,j,z,Y),X.add(xe)}else Cu(ve,j,z,Y),X.add(ve)}),x=_.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(C,z,j=null){let X=this.compile(C,z,j);return new Promise(Y=>{function ve(){if(X.forEach(function(Ee){let Se=Ne.get(Ee).currentProgram;(Se===void 0||Se.isReady())&&X.delete(Ee)}),X.size===0){Y(C);return}setTimeout(ve,10)}Et.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let uc=null;function tp(C){uc&&uc(C)}function Ru(){ts.stop()}function Iu(){ts.start()}let ts=new Rf;ts.setAnimationLoop(tp),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(C){uc=C,le.setAnimationLoop(C),C===null?ts.stop():ts.start()},le.addEventListener("sessionstart",Ru),le.addEventListener("sessionend",Iu),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,z);let j=le.enabled===!0&&le.isPresenting===!0,X=R!==null&&(W===null||j)&&R.begin(A,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,z,W),x=Q.get(C,_.length),x.init(z),x.state.textureUnits=He.getTextureUnits(),_.push(x),At.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Qt.setFromArrayCamera(z):Qe.setFromProjectionMatrix(At,qi,z.reversedDepth),Oi=this.localClippingEnabled,Dt=ee.init(this.clippingPlanes,Oi),M=ge.get(C,g.length),M.init(),g.push(M),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&dc(Ee,z,-1/0,A.sortObjects)}dc(C,z,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(x.state.lightsArray),A.sortObjects===!0&&M.sort(Le,xt),Bi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Bi&&Ae.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&ee.beginShadows();let Y=x.state.shadowsArray;if(pe.render(Y,C,z),Dt===!0&&ee.endShadows(),(X&&R.hasRenderPass())===!1){let Ee=M.opaque,xe=M.transmissive;if(x.setupLights(),z.isArrayCamera){let Se=z.cameras;if(xe.length>0)for(let De=0,ze=Se.length;De<ze;De++){let et=Se[De];Du(Ee,xe,C,et)}Bi&&Ae.render(C);for(let De=0,ze=Se.length;De<ze;De++){let et=Se[De];Pu(M,C,et,et.viewport)}}else xe.length>0&&Du(Ee,xe,C,z),Bi&&Ae.render(C),Pu(M,C,z)}W!==null&&O===0&&(He.updateMultisampleRenderTarget(W),He.updateRenderTargetMipmap(W)),X&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,z),ye.resetDefaultState(),V=-1,$=null,_.pop(),_.length>0?(x=_[_.length-1],He.setTextureUnits(x.state.textureUnits),Dt===!0&&ee.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,D!==null&&D.renderEnd()};function dc(C,z,j,X){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){let Ee=z.isArrayCamera?Qt:Qe;if(!C.frustumCulled||C.intersectsFrustum(Ee)){X&&ei.setFromMatrixPosition(C.matrixWorld).applyMatrix4(At);let xe=ae.update(C),Se=C.material;Se.visible&&M.push(C,xe,Se,j,ei.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Ee=z.isArrayCamera?Qt:Qe;if(!C.frustumCulled||C.intersectsFrustum(Ee)){let xe=ae.update(C),Se=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ei.copy(C.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ei.copy(xe.boundingSphere.center)),ei.applyMatrix4(C.matrixWorld).applyMatrix4(At)),Array.isArray(Se)){let De=xe.groups;for(let ze=0,et=De.length;ze<et;ze++){let Re=De[ze],Ze=Se[Re.materialIndex];Ze&&Ze.visible&&M.push(C,xe,Ze,j,ei.z,Re,z)}}else Se.visible&&M.push(C,xe,Se,j,ei.z,null,z)}}}let ve=C.children;for(let Ee=0,xe=ve.length;Ee<xe;Ee++)dc(ve[Ee],z,j,X)}function Pu(C,z,j,X){let{opaque:Y,transmissive:ve,transparent:Ee}=C;x.setupLightsView(j),Dt===!0&&ee.setGlobalState(A.clippingPlanes,j),X&&me.viewport(U.copy(X)),Y.length>0&&Ma(Y,z,j),ve.length>0&&Ma(ve,z,j),Ee.length>0&&Ma(Ee,z,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Du(C,z,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[X.id]===void 0){let Re=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[X.id]=new it(1,1,{generateMipmaps:!0,type:Re?Vt:Yt,minFilter:mi,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ve=x.state.transmissionRenderTarget[X.id],Ee=X.viewport||U;ve.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),Se=A.getActiveCubeFace(),De=A.getActiveMipmapLevel();A.setRenderTarget(ve),A.getClearColor(k),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),Bi&&Ae.render(j);let ze=A.toneMapping;A.toneMapping=gn;let et=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),x.setupLightsView(X),Dt===!0&&ee.setGlobalState(A.clippingPlanes,X),Ma(C,j,X),He.updateMultisampleRenderTarget(ve),He.updateRenderTargetMipmap(ve),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ze=0,Lt=z.length;Ze<Lt;Ze++){let bt=z[Ze],{object:yt,geometry:si,material:Ce,group:fi}=bt;if(Ce.side===We&&yt.layers.test(X.layers)){let ut=Ce.side;Ce.side=ii,Ce.needsUpdate=!0,Lu(yt,j,X,si,Ce,fi),Ce.side=ut,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(ve),He.updateRenderTargetMipmap(ve))}A.setRenderTarget(xe,Se,De),A.setClearColor(k,J),et!==void 0&&(X.viewport=et),A.toneMapping=ze}function Ma(C,z,j){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ve=C.length;Y<ve;Y++){let Ee=C[Y],{object:xe,geometry:Se,group:De}=Ee,ze=Ee.material;ze.allowOverride===!0&&X!==null&&(ze=X),xe.layers.test(j.layers)&&Lu(xe,z,j,Se,ze,De)}}function Lu(C,z,j,X,Y,ve){D!==null&&Y.isNodeMaterial&&D.setObject(C,Y),C.onBeforeRender(A,z,j,X,Y,ve),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(A,z,j,X,C,ve),Y.transparent===!0&&Y.side===We&&Y.forceSinglePass===!1?(Y.side=ii,Y.needsUpdate=!0,A.renderBufferDirect(j,z,X,Y,C,ve),Y.side=Xn,Y.needsUpdate=!0,A.renderBufferDirect(j,z,X,Y,C,ve),Y.side=We):A.renderBufferDirect(j,z,X,Y,C,ve),C.onAfterRender(A,z,j,X,Y,ve)}function Nu(C){let z=0;for(let j of C)j.texture!==null&&z++;return z}function yr(C,z,j){z.isScene!==!0&&(z=Ti);let X=Ne.get(C),Y=x.state.lights,ve=x.state.shadowsArray,Ee=Y.state.version,xe=te.getParameters(C,Y.state,ve,z,j,x.state.lightProbeGridArray),Se=te.getProgramCacheKey(xe),De=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let ze=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=P.get(C.envMap||X.environment,ze),X.envMapRotation=X.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,De===void 0&&(C.addEventListener("dispose",$e),De=new Map,X.programs=De,X.programVariants=new Map);let et=De.get(Se);if(et!==void 0){if(X.currentProgram===et&&X.lightsStateVersion===Ee)return ku(C,xe),et}else xe.uniforms=te.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,j,xe),C.onBeforeCompile(xe,A),et=te.acquireProgram(xe,Se),De.set(Se,et),X.uniforms=xe.uniforms;let Re=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=ee.uniform),ku(C,xe),X.needsLights=rp(C),X.lightsStateVersion=Ee,X.needsLights&&(Re.ambientLightColor.value=Y.state.ambient,Re.sunLights.value=Y.state.sun,Re.sunLightShadows.value=Y.state.sunShadow,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.sunShadowMatrix.value=Y.state.sunShadowMatrix,Re.sunShadowCascade.value=Y.state.sunShadowCascade,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Nu(x.state.lightProbeGridArray),X.currentProgram=et,X.uniformsList=null,et}function ip(C,z,j,X,Y){let ve=Ne.get(C),Ee=ve.currentProgram.id+","+X+","+Y,xe=ve.programVariants.get(Ee);return xe===void 0?(xe=yr(C,z,j),ve.programVariants.set(Ee,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=X,ve.toneMapping=Y),xe}function Fu(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=rr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function ku(C,z){let j=Ne.get(C);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function np(C,z,j,X,Y){z.isScene!==!0&&(z=Ti),He.resetTextureUnits();let ve=z.fog,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,xe=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,Se=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,De=P.get(X.envMap||Ee,Se),ze=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!j.morphAttributes.position,Ze=!!j.morphAttributes.normal,Lt=!!j.morphAttributes.color,bt=gn;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(bt=A.toneMapping);let yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,si=yt!==void 0?yt.length:0,Ce=Ne.get(X),fi=x.state.lights;if(Dt===!0&&(Oi===!0||C!==$)){let wt=C===$&&X.id===V;ee.setState(X,C,wt)}let ut=!1,is=!1;X.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==fi.state.version||Y.isBatchedMesh&&Ce.batching===!1||!Y.isBatchedMesh&&Ce.batching===!0||Y.isBatchedMesh&&Ce.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ce.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ce.instancing===!1||!Y.isInstancedMesh&&Ce.instancing===!0||Y.isSkinnedMesh&&Ce.skinning===!1||!Y.isSkinnedMesh&&Ce.skinning===!0||Y.isInstancedMesh&&Ce.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ce.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ce.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ce.instancingMorph===!1&&Y.morphTexture!==null||Ce.envMap!==De||X.fog===!0&&Ce.fog!==ve||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==et||Ce.morphTargets!==Re||Ce.morphNormals!==Ze||Ce.morphColors!==Lt||Ce.morphTargetsCount!==si||Ce.numLightProbeGrids!==Nu(x.state.lightProbeGridArray)?ut=!0:(Ce.outputColorSpace!==xe||Ce.toneMapping!==bt)&&(is=!0):(ut=!0,Ce.__version=X.version);let ri=Ce.currentProgram;(ut===!0||is===!0)&&(ri=is===!0?ip(X,z,Y,xe,bt):yr(X,z,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,ri,Ce));let Sa=!1,Fn=!1,ns=!1,lt=ri.getUniforms(),Zt=Ce.uniforms;if(me.useProgram(ri.program)&&(Sa=!0,Fn=!0,ns=!0),X.id!==V&&(V=X.id,Fn=!0),Sa||$!==C){me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",C.projectionMatrix),lt.setValue(G,"viewMatrix",C.matrixWorldInverse);let qt=lt.map.cameraPosition;qt!==void 0&&qt.setValue(G,Zi.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,Fn=!0,ns=!0)}if(Ce.needsLights&&(fi.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",fi.state.sunShadowMap,He),fi.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",fi.state.directionalShadowMap,He),fi.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",fi.state.spotShadowMap,He),fi.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",fi.state.pointShadowMap,He)),Y.isSkinnedMesh){lt.setOptional(G,Y,"bindMatrix"),lt.setOptional(G,Y,"bindMatrixInverse");let wt=Y.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),lt.setValue(G,"boneTexture",wt.boneTexture,He))}Y.isBatchedMesh&&(lt.setOptional(G,Y,"batchingTexture"),lt.setValue(G,"batchingTexture",Y._matricesTexture,He),lt.setOptional(G,Y,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",Y._indirectTexture,He),lt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",Y._colorsTexture,He));let Ki=j.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&L.update(Y,j,ri),(Fn||Ce.receiveShadow!==Y.receiveShadow)&&(Ce.receiveShadow=Y.receiveShadow,lt.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Zt.envMapIntensity.value=z.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Zg()),Fn){if(lt.setValue(G,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&sp(Zt,ns),ve&&X.fog===!0&&de.refreshFogUniforms(Zt,ve),de.refreshMaterialUniforms(Zt,X,fe,Me,x.state.transmissionRenderTarget[C.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let wt=w,qt=0;for(let ln of x.state.lightProbeGridArray)ln.texture!==null&&(wt.textures[qt]=ln.texture,wt.min[qt]=ln.boundingBox.min,wt.max[qt]=ln.boundingBox.max,wt.resolution[qt]=ln.resolution,wt.intensity[qt]=ln.intensity,qt++);for(let ln in wt)wt[ln].length=qt;Zt.probesSH.value=wt.textures,Zt.probesMin.value=wt.min,Zt.probesMax.value=wt.max,Zt.probesResolution.value=wt.resolution,Zt.probesIntensity.value=wt.intensity}rr.upload(G,Fu(Ce),Zt,He)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(G,Fu(Ce),Zt,He),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(G,"center",Y.center),lt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(G,"normalMatrix",Y.normalMatrix),lt.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let wt=X.uniformsGroups;for(let qt=0,ln=wt.length;qt<ln;qt++){let zu=wt[qt];be.update(zu,ri),be.bind(zu,ri)}}return ri}function sp(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function rp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,z,j){let X=Ne.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ne.get(C.texture).__webglTexture=z,Ne.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let j=Ne.get(C);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,j=0){W=C,H=z,O=j;let X=null,Y=!1,ve=!1;if(C){let xe=Ne.get(C);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(G.FRAMEBUFFER,xe.__webglFramebuffer),U.copy(C.viewport),Z.copy(C.scissor),he=C.scissorTest,me.viewport(U),me.scissor(Z),me.setScissorTest(he),V=-1;return}else if(xe.__webglFramebuffer===void 0)He.setupRenderTarget(C);else if(xe.__hasExternalTextures)He.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(xe.__boundDepthTexture!==ze){if(ze!==null&&Ne.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let De=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(De[z])?X=De[z][j]:X=De[z],Y=!0):C.samples>0&&He.useMultisampledRTT(C)===!1?X=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(De)?X=De[j]:X=De,U.copy(C.viewport),Z.copy(C.scissor),he=C.scissorTest}else U.copy(Pe).multiplyScalar(fe).round(),Z.copy(Ke).multiplyScalar(fe).round(),he=ot;if(j!==0&&(X=T),me.bindFramebuffer(G.FRAMEBUFFER,X)&&me.drawBuffers(C,X),me.viewport(U),me.scissor(Z),me.setScissorTest(he),Y){let xe=Ne.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,xe.__webglTexture,j)}else if(ve){let xe=z;for(let Se=0;Se<C.textures.length;Se++){let De=Ne.get(C.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,De.__webglTexture,j,xe)}}else if(C!==null&&j!==0){let xe=Ne.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xe.__webglTexture,j)}V=-1};function Uu(C){let z=Ne.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Ct.textureFormatReadable(C.format),z.__typeReadable=Ct.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,j,X,Y,ve,Ee,xe=0){if(!(C&&C.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=me.getBoundFramebuffer(G.READ_FRAMEBUFFER);me.bindFramebuffer(G.READ_FRAMEBUFFER,Se);try{let ze=C.textures[xe],et=ze.format,Re=ze.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+xe);let Ze=Uu(ze);if(Ze.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-X&&j>=0&&j<=C.height-Y&&G.readPixels(z,j,X,Y,ue.convert(et),ue.convert(Re),ve)}finally{me.bindFramebuffer(G.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(C,z,j,X,Y,ve,Ee,xe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee]),Array.isArray(Se)&&(Se=Se[0]),Se)if(z>=0&&z<=C.width-X&&j>=0&&j<=C.height-Y){let De=me.getBoundFramebuffer(G.READ_FRAMEBUFFER);me.bindFramebuffer(G.READ_FRAMEBUFFER,Se);let ze=C.textures[xe],et=ze.format,Re=ze.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+xe);let Ze=Uu(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.bufferData(G.PIXEL_PACK_BUFFER,ve.byteLength,G.STREAM_READ),G.readPixels(z,j,X,Y,ue.convert(et),ue.convert(Re),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(G.READ_FRAMEBUFFER,De);let bt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Qd(G,bt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Lt),G.deleteSync(bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,j=0){let X=Math.pow(2,-j),Y=Math.floor(C.image.width*X),ve=Math.floor(C.image.height*X),Ee=z!==null?z.x:0,xe=z!==null?z.y:0;He.setTexture2D(C,0),me.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Ee,xe,Y,ve),me.unbindTexture()},this.copyTextureToTexture=function(C,z,j=null,X=null,Y=0,ve=0){let Ee,xe,Se,De,ze,et,Re,Ze,Lt,bt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(j!==null)Ee=j.max.x-j.min.x,xe=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,De=j.min.x,ze=j.min.y,et=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-Y);Ee=Math.floor(C.width*lt),xe=Math.floor(C.height*lt),C.isDataArrayTexture?Se=bt.depth:C.isData3DTexture?Se=Math.floor(bt.depth*lt):Se=1,De=0,ze=0,et=0}X!==null?(Re=X.x,Ze=X.y,Lt=X.z):(Re=0,Ze=0,Lt=0);let yt=ue.convert(z.format),si=ue.convert(z.type),Ce;z.isData3DTexture?(He.setTexture3D(z,0),Ce=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(He.setTexture2DArray(z,0),Ce=G.TEXTURE_2D_ARRAY):(He.setTexture2D(z,0),Ce=G.TEXTURE_2D),me.activeTexture(G.TEXTURE0),me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),me.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let fi=me.getParameter(G.UNPACK_ROW_LENGTH),ut=me.getParameter(G.UNPACK_IMAGE_HEIGHT),is=me.getParameter(G.UNPACK_SKIP_PIXELS),ri=me.getParameter(G.UNPACK_SKIP_ROWS),Sa=me.getParameter(G.UNPACK_SKIP_IMAGES);me.pixelStorei(G.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(G.UNPACK_SKIP_PIXELS,De),me.pixelStorei(G.UNPACK_SKIP_ROWS,ze),me.pixelStorei(G.UNPACK_SKIP_IMAGES,et);let Fn=C.isDataArrayTexture||C.isData3DTexture,ns=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let lt=Ne.get(C),Zt=Ne.get(z),Ki=Ne.get(lt.__renderTarget),wt=Ne.get(Zt.__renderTarget);me.bindFramebuffer(G.READ_FRAMEBUFFER,Ki.__webglFramebuffer),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let qt=0;qt<Se;qt++)Fn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,Y,et+qt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.get(z).__webglTexture,ve,Lt+qt)),G.blitFramebuffer(De,ze,De+Ee,ze+xe,Re,Ze,Re+Ee,Ze+xe,G.DEPTH_BUFFER_BIT,G.NEAREST);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Ne.has(C)){let lt=Ne.get(C),Zt=Ne.get(z);me.bindFramebuffer(G.READ_FRAMEBUFFER,N),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,B);for(let Ki=0;Ki<Se;Ki++)Fn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,Y,et+Ki):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,Y),ns?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zt.__webglTexture,ve,Lt+Ki):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Zt.__webglTexture,ve),Y!==0?G.blitFramebuffer(De,ze,De+Ee,ze+xe,Re,Ze,Re+Ee,Ze+xe,G.COLOR_BUFFER_BIT,G.NEAREST):ns?G.copyTexSubImage3D(Ce,ve,Re,Ze,Lt+Ki,De,ze,Ee,xe):G.copyTexSubImage2D(Ce,ve,Re,Ze,De,ze,Ee,xe);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ns?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ce,ve,Re,Ze,Lt,Ee,xe,Se,yt,si,bt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ce,ve,Re,Ze,Lt,bt.width,bt.height,Se,yt,bt.data):G.texSubImage3D(Ce,ve,Re,Ze,Lt,Ee,xe,Se,yt,si,bt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ve,Re,Ze,Ee,xe,yt,si,bt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ve,Re,Ze,bt.width,bt.height,yt,bt.data):G.texSubImage2D(G.TEXTURE_2D,ve,Re,Ze,Ee,xe,yt,si,bt);me.pixelStorei(G.UNPACK_ROW_LENGTH,fi),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),me.pixelStorei(G.UNPACK_SKIP_PIXELS,is),me.pixelStorei(G.UNPACK_SKIP_ROWS,ri),me.pixelStorei(G.UNPACK_SKIP_IMAGES,Sa),ve===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ce),me.unbindTexture()},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&He.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?He.setTextureCube(C,0):C.isData3DTexture?He.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?He.setTexture2DArray(C,0):He.setTexture2D(C,0),me.unbindTexture()},this.resetState=function(){H=0,O=0,W=null,me.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Bf=`
varying vec4 C;
varying vec3 wp;
uniform sampler2D micro,depthSun,mirrorImage;
uniform mat4 mirrorMatrix,sunMatrix;
uniform float mirrorOn;
float turbulence(vec2 v){return texture2D(micro,v).r-.552;}
float transmission(vec2 v){return texture2D(micro,v).g-.575;}
void main(){
 vec3 V=cameraPosition-wp;
 float dist=length(V);V/=max(.001,dist);
 float t=clockTime*.067;
 vec2 uv=wp.xz;
 vec2 run=mat2(.692,-.722,.722,.692)*uv;
 float swell=turbulence(uv*.014+vec2(t*.11,t*.08));
 float crossWave=transmission(run*.027+vec2(t*.31,-t*.11));
 float ridges=turbulence(run*vec2(.128,.344)+vec2(-t*.07,t*.43)+swell*.03);
 float wake=transmission(mat2(.94,.34,-.34,.94)*uv*vec2(.48,1.33)+t*.45);
 float fine=turbulence(run*vec2(1.13,3.15)+vec2(t*.2,-t));
 vec2 slopes=vec2(.141*swell+.191*ridges+.156*wake-.088*crossWave,.108*crossWave-.16*ridges+.271*wake+.179*fine);
 vec3 n=normalize(vec3(slopes.x,1.,slopes.y));
 vec3 R=reflect(-V,n);
 float facing=clamp(dot(n,V),.0,1.);
 float fresnel=.0213+.957*pow(1.-facing,4.95);
 vec3 sky=captureRadiance(normalize(vec3(R.x,abs(R.y),R.z)),1.76);
 vec4 reflected=mirrorMatrix*vec4(wp,1.);
 vec2 p=.5+.5*reflected.xy/max(.001,reflected.w);
 vec2 delta=slopes*vec2(.244,.389);
 delta.y+=.093*ridges;
 vec2 texel=p+delta*(1.-.67*smoothstep(47.,317.,dist));
 float trust=mirrorOn*(1.-smoothstep(.436,.498,max(abs(texel.x-.5),abs(texel.y-.5))));
 vec3 image=texture2D(mirrorImage,clamp(texel,.001,.999)).rgb;
 vec3 reflection=mix(sky,image,trust);
 vec3 d=(sunMatrix*vec4(wp+vec3(0.,.126,0.),1.)).xyz*.5+.5;
 float key=mix(step(d.z-.000183,texture2D(depthSun,d.xy).r),1.,smoothstep(.451,.499,max(abs(d.x-.5),abs(d.y-.5))));
 float direct=key*(1.-diffuseSky)*(1.-night);
 vec3 tint=pow(C.rgb,vec3(2.18));
 float eddy=transmission(uv*.0031+vec2(t*.009,swell*.004));
 float scatter=.361+.255*direct+.038*diffuseSky;
 vec3 depth=tint*scatter*(1.+.367*eddy+.656*swell+.195*crossWave+.221*ridges);
 depth*=mix(vec3(.914,1.,1.),vec3(1.16,.806,.506),dusk);
 depth=mix(depth,vec3(.0017,.0049,.0075),night);
 float weight=min(.821,.061+fresnel*.781+.112*pow(1.-facing,1.63));
 vec3 color=mix(depth,reflection*vec3(.941,.967,.96),weight);
 float alignment=max(.0,dot(R,sun));
 float disk=pow(alignment,517.)*.397+pow(alignment,6590.)*2.3;
 color+=direct*mix(vec3(1.,.947,.816),vec3(1.2,.694,.287),dusk)*disk*(.39+weight);
 float fog=smoothstep(383.,1295.,dist)*.812;
 vec3 haze=mix(mix(vec3(.536,.644,.752),vec3(.73,.596,.483),dusk),vec3(.031,.064,.119),night);
 color=mix(color,haze,fog);
 gl_FragColor=vec4(hdr>.5?color:compressLight(color),1.);
}
`;function Vf(){return{mirrorImage:{value:null},mirrorMatrix:{value:new Be},mirrorOn:{value:0}}}function Gf(n){let e=n.static.find(_=>_.userData.group==="Navigable channel"&&_.userData.style==="water");if(!e)return;let{scene:t,renderer:i,camera:s,uniforms:r}=n,a=n.data.club.riverLevel;if(!Number.isFinite(a))return;let o=new Pt,l=new Ri(new F(0,1,0),-a),c=new Be,h=new F,d=new Pi,u=[],m=e.geometry.attributes.position,v=new F,b=new Map;for(let _=0;_<m.count;_++){v.fromBufferAttribute(m,_);let R=(Math.floor(v.x/151)+9)*24+Math.floor(v.z/151),A=b.get(R);A||(A=new bi,u.push(A),b.set(R,A)),A.expandByPoint(v)}for(let _ of u)_.expandByScalar(37);let p=new Be,f,y="",S=0,w=0,M=/^Seat_L|^Part • |^Rotor • |^Turf |^Irrigation|^Pitch LED|^Goal |^Cradle |^Crowd |^Hardware •/,x=[];for(let _ of t.children)(_===e||M.test(_.name))&&x.push(_);function g(){let _=s.position,R=n.quality==="high";if(n.quality==="low"||!R&&n.compact||_.y<=a+.03||_.y<31&&Math.abs(_.x)<56&&Math.abs(_.z)<73){r.mirrorOn.value=0;return}if(c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),d.setFromProjectionMatrix(c),!u.some(U=>d.intersectsBox(U))){r.mirrorOn.value=0;return}let A=[n.quality,n.timeOfDay,n.roof,r.sun.value.x,r.sun.value.y,r.sun.value.z,n.viewId].join(",");if(y===A&&c.equals(p)){r.mirrorOn.value=1;return}if(y===A&&r.mirrorOn.value&&performance.now()-w<(R?67:107))return;let I=R?938:570,D=Math.round(I/Math.min(2.7,Math.max(.924,s.aspect)));if(!f||f.width!==I||f.height!==D){f?.dispose();let U=i.extensions.has("EXT_color_buffer_float")?Vt:Yt;f=new it(I,D,{type:U,minFilter:rt,magFilter:rt,depthBuffer:!0})}o.position.copy(_),o.position.y=2*a-_.y,s.getWorldDirection(h),h.y*=-1,o.up.set(0,1,0).applyQuaternion(s.quaternion),o.up.y*=-1,o.lookAt(h.add(o.position)),o.near=s.near,o.far=s.far,o.updateMatrixWorld(),o.projectionMatrix.copy(s.projectionMatrix);let T=o.projectionMatrix.elements;T[0]*=.876,T[5]*=.876;let N=l.clone().applyMatrix4(o.matrixWorldInverse),B=N.normal,H=new Te(B.x,B.y,B.z,N.constant),O=new Te((Math.sign(H.x)+T[8])/T[0],(Math.sign(H.y)+T[9])/T[5],-1,(1+T[10])/T[14]);H.multiplyScalar(2/H.dot(O)),T[2]=H.x,T[6]=H.y,T[10]=H.z+1-.001,T[14]=H.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),r.mirrorMatrix.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let W=i.getRenderTarget(),V=r.hdr.value,$=x.filter(U=>U.visible);for(let U of $)U.visible=!1;try{r.hdr.value=1,i.setRenderTarget(f),i.clear(),i.render(t,o),r.mirrorImage.value=f.texture,r.mirrorOn.value=1,p.copy(c),y=A,w=performance.now(),S++}finally{for(let U of $)U.visible=!0;i.setRenderTarget(W),r.hdr.value=V}}return{update:g,dispose:()=>f?.dispose(),get captures(){return S}}}var xs=n=>({value:n}),Gh=new F(0,1,0);function Hf(n){let e=n.club.lightRooms||[];if(n.club.slug==="nfo"&&!e.length&&n.club.roomLamps?.length===44)for(let S=0;S<12;S++){let w=-38.37+(S+.5)*6.80867,M=2*Ft.clamp(Math.round((w+36.247)/3.658-2.5),0,16);e.push([w,73.611,4.638,1,0,13.6174,4.808,3.14,7,M,12])}let t=e.map(([S,w,M,x,g,_,R,A,I,D,T],N)=>{let B=new F(S,M,-w),H=new F(x,0,-g).normalize(),O=new F(-g,0,-x).normalize(),W=B.clone().addScaledVector(O,R*.5).addScaledVector(Gh,A*.5),V=new F(Math.abs(x)*_+Math.abs(g)*R,A,Math.abs(x)*R+Math.abs(g)*_).multiplyScalar(.5);return{id:N,plane:B,right:H,away:O,width:_,depth:R,height:A,style:I,first:D,count:T,center:W,half:V}}),i=xs(new Te),s=xs(new Te),r=xs(new Te),a=xs(Array.from({length:16},()=>new Be)),o=xs(null),l=xs(0),c=xs(Array.from({length:4},()=>new F)),h={roomCentre:i,roomFrame:s,roomSize:r,lightProjectors:a,lampDetail:l,skyLamps:c,footAtlas:o},d=null,u=null,m=null,v=new Pt(140,1,.044,22),b=new $i({side:We});b.colorWrite=!1;let p=new F;function f(S){let w=null,M=1e8;for(let N of t){p.subVectors(S,N.plane);let B=Math.abs(p.dot(N.right)),H=p.dot(N.away),O=p.y;if(O<-.14||O>N.height+.19||B>N.width*.5+.11||H<-.56||H>N.depth+.11)continue;let W=N.center.distanceToSquared(S);W<M&&(w=N,M=W)}if(d=w,!d)return r.value.w=0,null;let{plane:x,right:g,away:_,width:R,height:A,depth:I,style:D}=d;i.value.set(x.x,x.y,x.z,D),s.value.set(g.x,g.z,_.x,_.z),r.value.set(R,I,A,1);let T=D===0?1.58:.67*A;for(let N=0;N<4;N++){let B=N<2?-.23:.23;c.value[N].copy(x).addScaledVector(g,R*B).addScaledVector(_,-.18).addScaledVector(Gh,T+(N%2*2-1)*A*.173)}return w}function y(S,w){if(S.dining=d,!d)return;let M=S.quality==="high",g=S.quality==="low"||!M&&S.compact?164:M?432:311,_=d.id+"/"+g;if(_===u)return;let{scene:R,renderer:A}=S,I=4*g;m?.width!==I&&(m?.depthTexture?.dispose(),m?.dispose(),m=new it(I,I,{depthBuffer:!0,depthTexture:new Xt(I,I,kt),minFilter:Ve,magFilter:Ve}),m.depthTexture.minFilter=m.depthTexture.magFilter=Ve);let D=A.getRenderTarget(),T=R.overrideMaterial,N=R.children,B=N.map(V=>V.visible),H=/^(glass|glaze|crystal|emerald|lamp|beacon|warm|sign|poly|led|net|strip|poster|score)$/,O=/flush downlight|recessed spot|return air diffuser|window reflection/,W=new F;try{for(let V of N){let $=V.material?.uniforms;V.visible=V.visible&&$?.lampDetail===l&&!H.test(V.material.name)&&!O.test(V.name)}R.overrideMaterial=b,m.viewport.set(0,0,I,I),A.setRenderTarget(m),A.clear();for(let V=0;V<16;V++){let $=V>=12;if(!$&&V>=w.length)continue;$?(v.position.copy(c.value[V-12]),v.up.copy(Gh),W.copy(v.position).add(d.away),v.fov=142):(v.position.copy(w[V].xyz),v.up.set(0,0,-1),W.copy(v.position),W.y-=1,v.fov=138),v.lookAt(W),v.updateProjectionMatrix(),v.updateMatrixWorld(!0),a.value[V].multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),m.viewport.set(V%4*g,Math.floor(V/4)*g,g,g),A.setRenderTarget(m);let U=A.autoClear;A.autoClear=!1;try{A.render(R,v)}finally{A.autoClear=U}}o.value=m.depthTexture,l.value=g,u=_}finally{R.overrideMaterial=T,N.forEach((V,$)=>V.visible=B[$]),A.setRenderTarget(D)}}return{uniforms:h,locate:f,update:y,dispose(){m?.depthTexture?.dispose(),m?.dispose(),b.dispose()}}}var Jg=/^Trentside |^Cladding Trentside (viewing|plaster)|^(West|East) • (Club box|West Club|Directors and|Millennium hospitality|Millennium sliding)|^Bridge • (ivory|east black|Diamond navy|blue linen|Chelsea menu|calla|return air|flush down|double stainless|venetian|West Club radiator|framed strip|East Club|coat stand)|^Leitch (· 1981 gallery|gallery stool)|^Whitehorse Lane · (timber floor|double sliders)|^Spurs (· Stratus|• Stratus)|^Tottenham · Sky Lounge|^Emirates · executive walkway|^Avenell · champagne|^South Stand · (sensory viewing|premium lounge|Oxford and Cambridge|folding-box partitions)|^Lionel Road • (O&C|acoustic carpet|beanbag|compact foot|sensory)/;function Al(n){return Jg.test(n)}function Wf(n){let{slug:e}=n.club,i=(n.club.roomLamps||[]).map(([m,v,b,p,f])=>{let y=new F(m,b,-v),S=new F(1.202,.632,.297).lerp(new F(.914,.993,1.164),Ft.clamp((f-2510)/4100,0,1));return{xyz:y,color:S,lumens:p}}),s={value:Array.from({length:12},()=>new Te(0,0,0,0))},r={value:Array.from({length:12},()=>new F)},a={value:0},o={value:e==="nfo"?2:1},l=new F(1e3,0,0),c=Hf(n),h={tubes:s,tubeTints:r,tubeCount:a,furnishedRoom:o,...c.uniforms},d=[];function u(m,v){let b=c.locate(m);if(b){d=i.slice(b.first,b.first+Math.min(b.count,12)),a.value=d.length;for(let y=0;y<d.length;y++){let{xyz:S,lumens:w,color:M}=d[y];s.value[y].set(S.x,S.y,S.z,w/1410),r.value[y].copy(M)}l.setScalar(1e4),c.update(v,d);return}if(v.dining=null,l.distanceToSquared(m)<.014||!i.length)return;l.copy(m);let p=[];for(let y of i){let S=y.xyz,w=S.y-m.y,M=S.distanceToSquared(m);M>211||w<-.87||w>5.59||p.push({light:y,key:M+Math.abs(w-1.54)*.43,ds:M})}p.sort((y,S)=>y.key-S.key);let f=a.value=Math.min(12,p.length);for(let y=0;y<f;y++){let{light:S,ds:w}=p[y],M=S.xyz,x=1-Ft.smoothstep(w,45,185);s.value[y].set(M.x,M.y,M.z,x*S.lumens/2230),r.value[y].copy(S.color)}}return{uniforms:h,set:u,dispose:c.dispose}}var Kg=`varying vec2 pt;
void main(){pt=position.xy*.5+.5;gl_Position=vec4(position,1.);}`,Qg=`varying vec2 pt;
uniform sampler2D solarAtlas,reference;
uniform float panelGain,discRadius,sunSize;
uniform mat4 sunMatrix;
uniform float quality;
vec2 hit(vec2 uv,float z){
 vec4 t=texture2D(solarAtlas,uv);
 float hard=dot(t.rgb,vec3(255./256.,255./65536.,1./65536.));
 float soft=t.a>.997?1.:.45+.392*(t.a-.5);
 return (z-vec2(hard,soft))*618.;
}
void main(){
 vec3 pos=vec3((pt.x-.5)*82.,.027,(.5-pt.y)*121.);
 vec3 p=(sunMatrix*vec4(pos,1.)).xyz*.5+.5;
 float spin=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 axis=vec2(cos(spin),sin(spin));
 mat2 turn=mat2(-.73736888,.67549029,-.67549029,-.73736888);
 vec2 rate=vec2(1./360.,1./368.);
 float unit=364./sunSize;
 float bias=max(.019,.311*unit);
 float height=0.,count=0.;
 for(int j=0;j<6;++j){
   vec2 d=hit(p.xy+axis*rate*(.097*float(j)),p.z);
   float a=max(d.x,d.y);
   if(a>bias){height+=min(170.,a);count+=1.;}
   axis=turn*axis;
 }
 float delta=height/max(1.,count);
 float radius=clamp(sqrt(pow(max(.001,delta*discRadius),2.)+unit*unit*.98),unit*.71,1.49);
 float n=quality,t=0.;
 for(int i=0;i<40;i++){
   if(float(i)>=n)break;
   float u=(float(i)+.38)/n;
   vec2 shift=axis*(sqrt(u)*radius)*rate;
   vec2 gap=hit(p.xy+shift,p.z);
   float direct=1.-smoothstep(bias,bias+.047,gap.x);
   float sheet=mix(1.,panelGain,smoothstep(.86,1.77,gap.y));
   t+=direct*sheet;
   axis=turn*axis;
 }
 gl_FragColor=vec4(vec3(t/n),texture2D(reference,pt).a);
}`,El=class{constructor(e){this.w=e;let t=e.uniforms;this.base=t.fieldLight.value;let i=new Jt;i.setAttribute("position",new Nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.shader=new Oe({uniforms:{solarAtlas:t.solarAtlas,reference:{value:this.base},sunSize:t.sunSize,quality:{value:22},discRadius:t.discRadius,panelGain:t.panelGain,sunMatrix:t.sunMatrix},depthTest:!1,depthWrite:!1,vertexShader:Kg,fragmentShader:Qg}),this.t=new nt(i,this.shader),this.t.frustumCulled=!1,this.camera=new ci(-1,1,1,-1,0,1),this.pass=new Ii,this.pass.add(this.t)}reset(){this.w.observation=null,this.w.adjusting=!1,this.w.uniforms.fieldLight.value=this.base,this.target?.dispose(),this.target=null}apply(e,t=!1){let i=this.w,s=i.uniforms;if(!e){this.reset();return}i.adjusting=t;let r=i.observation=Cs(i.data.club.geo,e.date,e.minutes);return i.timeOfDay=r.key,s.sun.value.set(...r.sun),s.night.value=r.night,s.dusk.value=r.dusk*(1-r.night),s.dawn.value=r.dawn*(1-r.night),s.diffuseSky.value=0,i.formShadows(),i.refreshProbe(),r}update(){let e=this.w,t=e.uniforms;if(!e.observation)return;if(!e.roof||e.observation.night>.998){t.fieldLight.value=this.base;return}let i=e.renderer,s=e.quality==="high",r=!s&&(e.compact||e.quality==="low"),a=e.adjusting?5:s?16:r?8:12,o=i.getRenderTarget(),l=a*82,c=a*121;(!this.target||this.target.width!==l)&&(this.target?.dispose(),this.target=new it(l,c,{depthBuffer:!1,generateMipmaps:!1,minFilter:rt,magFilter:rt})),this.shader.uniforms.quality.value=e.adjusting?9:s?40:r?17:29;try{i.setRenderTarget(this.target),i.render(this.pass,this.camera),t.fieldLight.value=this.target.texture}finally{i.setRenderTarget(o)}}dispose(){this.reset(),this.t.geometry.dispose(),this.shader.dispose()}};var qf={sky:{top:.9922480620155039,location:[.5541015103311557,.7423209387017169,.37673749509935156],exposure:1.3023611300490883,src:"kloofendal_48d_partly_cloudy_puresky",midtones:[.4697666259082929,.5517680073822747,.8056153286284098],highlight:97548.71343053064},gold:{top:.9922480620155039,location:[.7673184106081621,.10950671939689441,.6318470820924112],exposure:.6317553915317924,src:"kloppenheim_06_puresky",midtones:[.3735464539144397,.47035468720406975,.6337504928270503],highlight:29.31208761109482},overcast:{top:.9846153846153847,location:[.7708001323645867,.38457850602706556,.5079040545700793],exposure:.4837615132240203,src:"kloofendal_overcast_puresky",midtones:[.5187681806438382,.5698554087335929,.6792949031280635],highlight:2.9140215735971564},breaks:{top:.9922480620155039,location:[.5164158335277367,.7614078052623876,.3918837084740408],exposure:.39233520774898323,src:"farm_field_puresky",midtones:[.46066086118798627,.49958305871579795,.5712934896936207],highlight:22.827585091165748},mist:{top:.9846153846153847,location:[.8624961437250805,.47821484901570976,-.16556255687880428],exposure:.8544363332548103,src:"kloofendal_28d_misty_puresky",midtones:[.7949216114594677,.8236329679352348,.9067172840549865],highlight:6364.280477361555},layers:{top:.9922480620155039,location:[.21558227986119036,.9639623519033351,.15588734625633374],exposure:1.2314897543180945,src:"kloppenheim_05_puresky",midtones:[.47381519598155486,.5938255679623724,.8946015850886287],highlight:151361.35244853416},cream:{top:.9846153846153847,location:[.7635499539320566,.32774776967056346,.5563927276001418],exposure:1.8655109977147535,src:"qwantani_late_afternoon_puresky",midtones:[.6098572224453073,.779918669123936,1.0264558031898527],highlight:259308.4489351071},bright:{top:.9846153846153847,location:[.7139551630233919,.4711320277274551,.5179793795525633],exposure:5.1721462604071835,src:"qwantani_puresky",midtones:[.5529967040588981,.8422527352445076,1.6389145415065458],highlight:298989.0142514228},dusk:{top:.9846153846153847,location:[.7539011189210479,.4320091863693384,.49497592444693095],exposure:.5227796005894365,src:"qwantani_dusk_1_puresky",midtones:[.460267314292966,.5664769482975711,.7868568466841115],highlight:2.118153816166659},storm:{top:.9846153846153847,location:[.8005621291073708,.5798816508635538,-.15112097283578083],exposure:.34132890032445823,src:"overcast_soil_puresky",midtones:[.4883592735113099,.48344659999020306,.4849810635922651],highlight:1.8076564944165991},noon:{top:.9922480620155039,location:[.4202990756412504,.8544066404436924,.3055126507705258],exposure:.9241887584009744,src:"kloppenheim_03_puresky",midtones:[.49024679980569275,.5076896605095024,.5574864747570994],highlight:37276.64892332998}};var tv={ars:["sky","breaks","gold",1.16,.119,1.04,.92,.88,1.08,.017,.16],avl:["cream","overcast","gold",1.14,.161,1.19,.94,1.32,1.17,.057,.22],bha:["noon","overcast","dusk",1.61,.216,1.16,1.27,1.11,.96,.029,.31],bou:["sky","breaks","gold",1.19,.126,1.29,1.28,1.09,.98,.008,.41],bre:["bright","storm","gold",1.01,.195,1.21,1.17,1.09,1.03,.054,.93],che:["breaks","noon","dusk",1.31,.271,1.31,1.25,.97,1.04,.018,.18],cov:["layers","overcast","gold",1.13,.132,1.23,1.13,1.05,1.03,.018,.49],cry:["bright","overcast","gold",1.29,.193,1.29,.97,1.44,1.43,.047,.37],eve:["noon","storm","dusk",1.43,.209,1.62,1.42,1.09,1.04,.036,.29],ful:["sky","mist","gold",1.25,.16,1.03,1.16,1.03,.87,.033,.42],hul:["mist","storm","dusk",1.16,.087,1.37,1.45,1.41,.96,.067,.54],ips:["layers","mist","gold",1.23,.252,1.31,1.14,1.09,1.08,.026,.27],lee:["cream","overcast","dusk",1.22,.173,1.16,.87,.99,.97,.017,.11],liv:["sky","noon","gold",1.47,.284,1.52,1.37,1.03,1.06,.062,.42],mci:["sky","breaks","gold",1.29,.151,1.27,.76,1.05,1.03,.018,.13],mun:["noon","overcast","gold",1.39,.242,.87,.99,1.05,1.07,.038,.21],new:["layers","storm","dusk",1.32,.127,1.64,.99,1.23,1.06,.028,.42],nfo:["sky","breaks","gold",1.23,.131,1.32,.92,1.25,1.17,.031,.39],sun:["noon","storm","gold",1.58,.125,.91,.72,1.05,1.26,.019,.17],tot:["cream","overcast","dusk",1.55,.252,1.33,1.06,1.32,1.07,.023,.26]},Hh=n=>{let{location:e,top:t}=qf[n];return new Te(e[0],e[2],Math.asin(e[1]),t)},iv={ars:[.335,.702,1.172,.197],avl:[.486,.767,1.091,.191],bha:[.64,.767,1.24,.211],bou:[.542,.852,1.117,.176],bre:[.462,.783,1.175,.28],che:[.517,.821,1.068,.213],cov:[.493,.896,1.061,.263],cry:[.211,.564,1.173,.198],eve:[.468,1.14,1.087,.193],ful:[.354,.857,1.038,.196],hul:[.513,.871,1.093,.143],ips:[.423,.733,1.105,.161],lee:[.496,.839,1.164,.226],liv:[.412,.826,1.178,.219],mci:[.262,.874,1.184,.228],mun:[.298,.603,1.097,.212],new:[.246,.887,1.056,.129],nfo:[.432,.83,1.103,.196],sun:[.387,.71,1.153,.182],tot:[.411,.953,1.13,.253]},lr=n=>({value:n});function Xf(n,e){let[t,i,s,r,a,o,l,c,h,d,u]=tv[n];return e.skyDay=t+"-log.jpg",e.skyCloud=i+"-log.jpg",e.skyGold=s+"-log.jpg",{dayCapture:lr(Hh(t)),goldCapture:lr(Hh(s)),cloudCapture:lr(Hh(i)),air:lr(new Te(r,a,d,u)),deckOptics:lr(new Te(...iv[n])),returns:lr(new Te(o,l,c,h))}}var Yf={ars:[.175,.0088,.55],avl:[.24,.0061,.53],bha:[.156,.0071,.48],bou:[.198,.0081,.556],bre:[.198,.0081,.556],che:[.198,.0081,.556],cov:[.198,.0081,.556],cry:[.161,.0057,.48],eve:[.24,.0095,.57],ful:[.216,.0087,.62],hul:[.221,.0085,.57],ips:[.198,.0081,.556],lee:[.198,.0081,.556],liv:[.198,.0081,.556],mci:[.202,.0081,.61],mun:[.055,.0067,.38],new:[.198,.0081,.556],nfo:[.175,.0069,.58],sun:[.085,.0097,.51],tot:[.105,.0078,.49]};function $f(n){let{scene:e,renderer:t}=n,i=n.static.filter(o=>o.userData.style==="poly"),[s,r]=Yf[n.data.club.slug];if(n.uniforms.discRadius.value=r,n.uniforms.panelGain.value=s,!i.length)return{blit(){},free(){}};let a=new Oe({side:We,depthWrite:!1,colorWrite:!0,depthTest:!0,blending:ir,blendEquation:Jr,blendSrc:mn,blendDst:mn,blendEquationAlpha:Jr,blendSrcAlpha:mn,blendDstAlpha:mn,uniforms:{transmission:{value:s}},vertexShader:`
     void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     uniform float transmission;
     void main(){
       float cover=clamp(.5+(gl_FragCoord.z-.45)/.392,.005,.994);
       gl_FragColor=vec4(1.,1.,1.,cover);
     }`});return{blit(o){if(!n.roof)return;let l=e.overrideMaterial,c=t.autoClear;t.autoClear=!1,e.overrideMaterial=a;for(let h of e.children)h.visible=!1;for(let h of i)h.visible=!0;try{t.render(e,o)}finally{t.autoClear=c,e.overrideMaterial=l}},free:()=>a.dispose()}}var Cl=n=>({value:n}),jf=()=>({footUV:Cl(new Te(0,0,0,0)),footAtlas:Cl(null)}),Il=`
uniform vec4 footUV;
uniform sampler2D footAtlas;
float groundCover(vec3 at) {
 if(footUV.w<.5||at.y>.158||at.y<-.081)return 0.;
 vec2 q=(at.xz-footUV.xy)*footUV.z;
 float fall=1.-smoothstep(.347,.489,max(abs(q.x),abs(q.y)));
 if(fall<.003)return 0.;
 vec3 dark=texture2D(footAtlas,q+.5).rgb;
 float scaled=mix(dark.x,dark.y,smoothstep(-.03,.004,at.y));
 return mix(scaled,dark.z,smoothstep(.018,.061,at.y))*fall*(1.-smoothstep(.066,.142,at.y));
}
`,sv=`
varying float h;
uniform vec4 footUV;
void main(){
  vec4 local=vec4(position,1.);
  #ifdef USE_INSTANCING
    local=instanceMatrix*local;
  #endif
  vec3 p=(modelMatrix*local).xyz;
  h=p.y;
  gl_Position=vec4((p.xz-footUV.xy)*footUV.z*2.,0.,1.);
}
`,rv=`
varying float h;
void main(){
 if(h<-.043||h>2.)discard;
 float a=clamp((h+.064)/1.632,.0001,.9999);
 gl_FragColor=vec4(a,1.-a,1.,1.);
}
`,av=`
varying vec2 st;
uniform sampler2D terrain;
uniform vec4 footUV;
uniform float grain;
vec3 ring(vec2 p,float radius){
 vec3 interval=texture2D(terrain,p).rgb;
 if(interval.b<.85)return vec3(0.);
 // Project the occupied angular interval, attenuated with distance.
 float d2=radius*radius;
 vec3 level=vec3(-.024,.008,.046);
 vec3 bottom=max(vec3(.0),vec3((1.-interval.y)*1.632-.064)-level);
 vec3 top=max(vec3(.0),vec3(interval.x*1.632-.064)-level);
 top*=top;bottom*=bottom;
 return max(vec3(0.),top/(d2+top)-bottom/(d2+bottom))*(1.-smoothstep(.013,.37,radius));
}
void main(){
 // Stratified angular sampling with a small deterministic rotation in world coordinates.
 float a=fract(52.9829189*fract(dot(floor(st*grain),vec2(.06711056,.00583715))))*.52359;
 vec2 d=vec2(cos(a),sin(a))*footUV.z;
 vec3 sky=vec3(0.);
 for(int i=0;i<12;i++){
    vec3 span=ring(st+d*.008,.008);
    span=max(span,ring(st+d*.021,.021));
    span=max(span,ring(st+d*.047,.047));
    span=max(span,ring(st+d*.091,.091));
    span=max(span,ring(st+d*.156,.156));
    span=max(span,ring(st+d*.241,.241));
    sky+=span;
    d=mat2(.8660254,.5,-.5,.8660254)*d;
 }
 gl_FragColor=vec4(clamp(sky/12.,0.,1.),1.);
}
`,ov=/^(Humber •|Pitch LED|Medical •|Video review|Raked leather|Bottle rack|Corner flag|Broadcast three|Broadcast zoom|Boundary mic|Remote shutter|Pitch rescue|Rotor •|Warm up •|September •|Goals|Net • frame)/,Rl=class{constructor(e){this.w=e,this.last=new F(1e3,0,1e3),this.axis=e.uniforms.footUV,this.albedo=e.uniforms.footAtlas,this.cam=new ci(-4,4,4,-4,.1,30),this.cam.up.set(0,0,1),this.cam.position.set(0,7,0),this.cam.lookAt(0,0,0)}init(e){this.destroy(),this.res=e;let t=i=>new it(e,e,{depthBuffer:!1,generateMipmaps:!1,...i});this.bounds=t({minFilter:Ve,magFilter:Ve}),this.output=t({minFilter:rt,magFilter:rt}),this.mat=new Oe({uniforms:{footUV:this.axis},side:We,transparent:!0,forceSinglePass:!0,depthTest:!1,depthWrite:!1,blending:ir,blendEquation:Lo,blendSrc:mn,blendDst:mn,vertexShader:sv,fragmentShader:rv}),this.plane=new nt(new ds(2,2),new Oe({uniforms:{footUV:this.axis,terrain:Cl(this.bounds.texture),grain:Cl(e)},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:av})),this.plane.frustumCulled=!1,this.albedo.value=this.output.texture}update(e){let t=this.w,i=t.quality==="low"||t.compact&&t.quality!=="high",{x:s,y:r,z:a}=e,o=this.axis.value;if(r>3.96||r<-.25||Math.abs(s)>53||Math.abs(a)>68||Math.abs(s)<28.5&&Math.abs(a)<45&&!t.boards.warm&&t.water.mode!=="spray"){o.w=0;return}let l=t.quality==="high",c=l?768:i?320:512,h=6,d=h/c,u=[c,!!t.boards.warm,t.water.mode,t.water.zone].join("|"),m=(this.last.x-s)**2+(this.last.z-a)**2;if(this.key===u&&m<.49){o.w=1;return}if(t.inMotion&&this.key===u&&m<2.56)return;if(t.inMotion&&m>16){o.w=0;return}this.last.copy(e),this.key=u,this.res!==c&&this.init(c);let v=Math.round(s/d)*d,b=Math.round(a/d)*d;o.set(v,b,1/h,1);let{renderer:p,scene:f}=t,y=f.children.map(g=>g.visible),S=p.getRenderTarget(),w=f.overrideMaterial,M=p.getClearColor(new Ye),x=p.getClearAlpha();this.cam.position.set(v,7,b),this.cam.updateMatrixWorld();try{for(let g of f.children)g.visible=g.visible&&ov.test(g.name)&&!/( • | \/ )(sign|strip|fabricMark|glass|glaze|led|warm)$/.test(g.name);f.overrideMaterial=this.mat,p.setClearColor(0,0),p.setRenderTarget(this.bounds),p.clear(),p.render(f,this.cam),p.setRenderTarget(this.output),p.clear(),p.render(this.plane,this.cam)}finally{f.children.forEach((g,_)=>g.visible=y[_]),f.overrideMaterial=w,p.setClearColor(M,x),p.setRenderTarget(S)}}destroy(){this.bounds?.dispose(),this.output?.dispose(),this.mat?.dispose(),this.plane?.geometry.dispose(),this.plane?.material.dispose()}};var Pl=class{constructor(e){let t=e.data.club.length*.5,i=[],s=[],r=[],a=38,o=(f,y,S)=>[f,S,-h*(t+y)],l=3.716,c=2.496,h=1,d=(f,y)=>o(f,2.169+.343*y+.063*Math.sin(Math.PI*y)*(1-(f/l)**2),2.612*(1-y)+.066*y-.124*(1-y)*(1-(f/l)**2)),u=(f,y)=>o(f,.065+2.104*y,c+(d(f,0)[1]-c)*y-.143*Math.sin(y*Math.PI)*(1-.331*(f/l)**2));function m(f,y,S,w,M){let x=i.length/3;for(let g=0;g<=y;g++)for(let _=0;_<=f;_++,x++){let R=_/f,A=g/y;i.push(...M(R,A)),s.push(R*S,A*w),g<y&&_<f&&r.push(x,x+1,x+f+1,x+f+1,x+1,x+f+2)}}for(h of[1,-1]){m(a,11,a*2,22,(f,y)=>u((2*f-1)*l,y)),m(a,13,a*2,26,(f,y)=>d((2*f-1)*l,y));for(let f of[-1,1])m(11,13,22,26,(y,S)=>o(f*(l+.067*Math.sin(y*Math.PI)*Math.sin(S*Math.PI)),.065+(2.104+.343*S)*y,u(f*l,y)[1]*(1-S)+.066*S))}let v=new Jt;v.setAttribute("position",new pt(i,3)),v.setAttribute("uv",new pt(s,2)),v.setIndex(r);let b=new Oe({uniforms:e.uniforms,side:We,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`varying vec2 xy;varying vec3 p;
    void main(){p=position;xy=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    uniform float dusk,night,hdr,dawn,exposure,autoEV,twineLimit,diffuseSky,closedRoof;
    uniform vec4 pitchInfo;
    uniform sampler2D fieldLight;
    varying vec2 xy;varying vec3 p;
    // Second primitive of a periodic pulse. Its second difference is the
    // exact convolution with a tent pixel, with no subpixel stripes at the rim.
    vec2 primitive2(vec2 x,vec2 w){
      vec2 n=floor(x),f=fract(x),p=min(f,w);
      return (.5*n*(n+1.-w)+n*f+f-p)*w+.5*p*p;
    }
    void main(){
      vec3 goalCentre=vec3(0.,1.23,sign(p.z)*(pitchInfo.y+1.15));
      if(distance(cameraPosition,goalCentre)<twineLimit)discard;
      vec2 gx=dFdx(xy),gy=dFdy(xy);
      vec2 dx=clamp(sqrt(gx*gx+gy*gy)*1.094,vec2(.013),vec2(3.));
      vec2 w=vec2(.034,.032);
      vec2 a=fract(xy+w*.5);
      vec2 coverage=clamp((primitive2(a+dx,w)+primitive2(a-dx,w)-2.*primitive2(a,w))/(dx*dx),0.,1.);
      float f=1.-(1.-coverage.x)*(1.-coverage.y);
      vec3 season=texture2D(fieldLight,vec2(.5+p.x/82.,.5-p.z/121.)).rgb;
      float beam=mix(1.,mix(season.r,mix(season.g,season.b,dawn),dusk),closedRoof);
      vec3 light=mix(vec3(.316,.354,.399),vec3(1.26,1.191,1.149),beam*(1.-diffuseSky));
      light+=diffuseSky*vec3(.227,.244,.224);
      light=mix(light,vec3(.86,.675,.469),dusk*.52);
      light=mix(light,vec3(.691,.809,.792),night);
      gl_FragColor=vec4(hdr>.5?light:pow(light*exp2(exposure+autoEV-1.),vec3(.45)),clamp(f*.974,.0,1.));
    }`}),p=new nt(v,b);p.name="Laced box net · area filter",p.renderOrder=1,e.scene.add(p)}};var Dl=class{constructor(e){this.world=e,this.sets=[],this.last=new F(1e4,1e4,1e4);let{data:t}=e;for(let[i,{radius:s,instances:r,traced:a}]of Object.entries(t.assemblies||{})){let o=r.length,l=[],c=new Float32Array(o*16);for(let h=0;h<o;h++){let[d,u,m,v,b,p,f]=r[h],y=h*16,S=Math.cos(v),w=Math.sin(v);c[y]=b*S,c[y+2]=-b*w,c[y+5]=f,c[y+8]=p*w,c[y+10]=p*S,c[y+12]=d,c[y+13]=m,c[y+14]=-u,c[y+15]=1}for(let{group:h,material:d,geometry:u}of t.geos)if(h==="Part • "+i){let m=new Yi(u,e.paint(d,i.startsWith("Pitch LED •")?"cabinet":i.startsWith("Corner flag • sewn")?"pennant":i.startsWith("Egress •")?"gate":i.startsWith("Suite • ")?"suite":Al(i)?"room":!1),o);if((d==="glaze"||d==="crystal")&&(m.renderOrder=3),m.frustumCulled=!1,m.count=0,m.visible=!1,m.instanceMatrix.setUsage(gi),m.name=i+" • "+d,m.userData.fixture=!0,m.userData.skipShadow=!0,m.userData.perVertex=!!(a&&t.indirect&&t.flood),!m.userData.perVertex)for(let v of["irradiance","spotsLight"]){let b=new St(new Uint8Array(4*o),4,!0);b.setUsage(gi),u.setAttribute(v,b)}l.push(m),e.scene.add(m)}this.sets.push({key:i,match:t.assemblies[i].match,radius:s,instances:r,n:o,nodes:l,list:c,near:[],practice:i.startsWith("Warm up •"),roof:i.startsWith("Roof")})}}update(e,t=!1){let i=this.world,s=i.data;if(!t&&this.last.distanceToSquared(e)<.27&&this.quality===i.quality&&this.roof===i.roof&&this.warm===i.boards.warm&&this.pl===i.boards.domestic&&this.euro===i.boards.match)return;this.last.copy(e),this.quality=i.quality,this.roof=i.roof,this.warm=i.boards.warm,this.pl=i.boards.domestic,this.euro=i.boards.match;let r=i.quality==="high"?1.26:i.quality==="low"?.515:i.compact?.7:1;this.shown=0;for(let a of this.sets){let{near:o,list:l,n:c,nodes:h,radius:d,instances:u}=a,m=d>179?d:r*d;if(o.length=0,(!a.roof||i.roof)&&(!a.practice||this.warm))for(let v=0;v<c;v++){let b=v*16,p=(e.x-l[b+12])**2+(e.y-l[b+13])**2+(e.z-l[b+14])**2;if(a.match){let f=a.match[v];if(f&&!(f===1?this.euro||this.pl:f===2?this.euro:!this.pl))continue}p<m*m&&o.push(v)}this.shown+=o.length;for(let v of h){if(v.visible=o.length>0,v.count=o.length,!v.visible)continue;let b=v.geometry.attributes.irradiance,p=v.geometry.attributes.spotsLight,f=v.instanceMatrix;for(let y=0;y<o.length;y++){let S=o[y],w=S*16,M=y*16;for(let g=0;g<16;g++)f.array[M+g]=l[w+g];if(v.userData.perVertex)continue;let x=u[S][7];for(let g=0;g<4;g++)b.array[y*4+g]=x>=0&&s.instanceLight?s.instanceLight[4*x+g]:0,p.array[y*4+g]=x>=0&&s.instanceLights?s.instanceLights[4*x+g]:0}for(let y of v.userData.perVertex?[f]:[f,b,p])y.clearUpdateRanges(),y.addUpdateRange(0,o.length*y.itemSize),y.needsUpdate=!0}}}};var Ll=`
vec2 touchline(vec2 p){
 if(historical>1.5){
   if(abs(p.y)>40.)return vec2(.5+(p.y-sign(p.y)*49.07)/6.14,(p.x+36.968)/5.193);
   return vec2(.5+(p.y-sign(p.y)*20.51)/29.01,((p.x+38.629)/3.54+(p.y<0.?2.:1.))/3.);
 }
 vec2 t=vec2((abs(p.y)-3.872)/13.71,(p.x+39.721)/4.557);
 float north=1.-step(0.,p.y);
 return vec2(mix(t.x,1.-t.x,north),(t.y+north)*.5);
}
bool inMark(vec2 p){
 if(historical>1.5){
   float y=abs(p.y);
   return (p.x> -38.629&&p.x< -35.089&&y>6.005&&y<35.015)||
          (p.x> -36.968&&p.x< -35.237&&y>46.&&y<52.14);
 }
 return p.x< -35.164&&p.x> -39.721&&abs(p.y)>3.872&&abs(p.y)<17.582;
}
`;var Zf=`
float chip(vec2 p,vec2 dim,float roundness,float aa){
 vec2 e=abs(p)-dim+roundness;
 float d=length(max(vec2(0.),e))+min(max(e.x,e.y),0.)-roundness;
 return 1.-smoothstep(-aa,aa,d);
}
vec3 diodeMask(vec3 colour,vec3 p,vec3 N,vec3 ray,float key,float rain,float lamp){
  vec2 local=vec2(dot(p.xz,normalize(vec2(-N.z,N.x)+.000001)),p.y-.080)*125.;
  vec2 pixel=fract(local)-.5;
  vec2 width=fwidth(local);
  float footprint=max(width.x,width.y);
  float aa=clamp(.543*footprint,.004,.47);
  float factor=1.-smoothstep(.148,.571,footprint);
  vec2 tile=abs(fract(local/vec2(32.,24.))-.5)-.5;
  float seam=1.-smoothstep(.11,.274+aa,min(-tile.x*32.,-tile.y*24.));
  float louvre=1.-smoothstep(.02,.067+aa,abs(pixel.y-.43));
  float cup=chip(pixel,vec2(.267,.242),.039,aa);
  float lens=chip(pixel,vec2(.208,.169),.072,aa);
  float groove=chip(pixel,vec2(.311,.273),.078,aa);
  float base=.071+.007*key;
  vec3 plastic=vec3(.86,.923,1.)*base*(1.-.443*groove+.543*cup+.48*louvre);
  float clearcoat=chip(pixel-vec2(-.057,.103),vec2(.126,.02),.013,aa);
  vec3 facet=vec3(.066,.078,.096)*clearcoat*(.58+key+.526*rain);
  vec3 light;
  light.r=chip(pixel-vec2(-.125,.0),vec2(.049,.093),.024,aa);
  light.g=chip(pixel,vec2(.049,.093),.024,aa);
  light.b=chip(pixel-vec2(.125,.0),vec2(.049,.093),.024,aa);
  vec3 energy=vec3(lens)*1.94+light*1.97+vec3(.178)*cup;
  energy+=vec3(.56*exp(-16.*dot(pixel,pixel)));
  float viewAngle=abs(dot(N,ray));
  vec3 detailed=plastic+facet+colour*energy*(.694+.31*viewAngle);
  vec3 result=mix(colour,detailed,factor);
  return result*(1.-.29*seam*(1.-smoothstep(.39,1.5,footprint)));
}
`;var Jf=`
float bandAA(float d,float halfW){
  // A triangular reconstruction filter gives a continuous line even where the
  // regulation paint width projects to less than a tenth of a pixel.
  vec2 grad=vec2(dFdx(d),dFdy(d));
  float pixel=max(.00014,length(grad)*1.064);
  vec2 q=clamp(vec2(d+halfW,d-halfW)/pixel,vec2(-1.),vec2(1.));
  vec2 area=.5+q*(1.-.5*abs(q));
  return area.x-area.y;
}
float fieldPaint(vec2 X,vec2 wh){
  vec2 p=abs(X),k=p-wh;
  float d=max(k.x,k.y);
  float L=wh.y;
  float ac=length(vec2(p.x,p.y-L+11.));
  float r=length(p);
  float a=max(bandAA(d,.059),bandAA(X.y,.059)*step(p.x,wh.x));
  a=max(a,bandAA(r-9.15,.059));
  a=max(a,bandAA(max(p.x-20.16,-k.y-16.5),.059)*step(k.y,0.));
  a=max(a,bandAA(max(p.x-9.16,-k.y-5.5),.059)*step(k.y,0.));
  a=max(a,bandAA(ac-9.15,.059)*step(k.y,-16.5));
  a=max(a,bandAA(length(k)-1.,.059)*step(d,0.));
  a=max(a,bandAA(min(r,ac),.129));
  return a;
}
`;var cr=`
float stockY(vec3 v){return dot(v,vec3(.2126,.7152,.0722));}
vec3 negative(vec3 x) {
   x=max(vec3(0.),x);
   // An S curve with a narrow toe and a long highlight shoulder.
   vec3 c=(x*(1.71*x+.15))/(x*(1.56*x+.48)+.12);
   float lum=stockY(x);
   float top=max(max(x.r,x.g),x.b);
   vec3 lumline=x*((1.71*lum+.15)/(lum*(1.56*lum+.48)+.12));
   c=mix(c,lumline,.20*(1.-smoothstep(.42,1.36,top)));
   c=mix(c,vec3(stockY(c)),smoothstep(.95,5.8,lum)*.33);
   c=max(c,vec3(0.));
   return clamp(1.055*pow(c,vec3(.416666667))-.055,vec3(0.),vec3(1.));
}
vec3 stock(vec3 c,float ev){
    vec3 x=c*exp2(ev-1.12);
    return negative(x);
}
`;var Kf=`
#ifdef LOUNGE
uniform mat4 lightProjectors[16];
uniform float lampDetail;
uniform vec3 skyLamps[4];
uniform vec4 roomCentre,roomFrame,roomSize;
float beamVisible(int source,vec3 n,vec3 L,float d,float area){
   if(lampDetail<1.)return 1.;
   float spread=d*5.21/lampDetail;
   vec3 surface=wp+n*clamp(spread*.379,.002,.014)+L*.004;
   vec4 proj=lightProjectors[source]*vec4(surface,1.);
   vec3 unit=.5+.5*proj.xyz/max(.003,proj.w);
   if(proj.w<.05||max(abs(unit.x-.5),abs(unit.y-.5))>=.496)return source>=12?.75:1.;
   vec2 tile=vec2(float(source%4),float(source/4));
   float zBias=.000011+.000026*(1.-clamp(dot(n,L),.0,1.));
   float penetrated=unit.z-zBias;
   // Analytic slope of the receiving plane in projector UV coordinates.
   // Compare against the centre of each depth texel instead of its corner.
   float invF2=source>=12?8.4345:6.7872;
   vec2 gradient=.088176*invF2*(lightProjectors[source]*vec4(n,0.)).xy/max(.031,d*dot(n,L));
   float mean=0.;
   for(int j=0;j<5;j++){
     float a=2.399963*float(j);
     vec2 duv=vec2(cos(a),sin(a))*sqrt(float(j))*(1.13+area)*1.42/lampDetail;
     vec2 pc=(floor(clamp(unit.xy+duv,.004,.996)*lampDetail)+.5)/lampDetail;
     float sampleZ=texture2D(footAtlas,.25*(tile+pc)).r-dot(gradient,pc-unit.xy);
     mean+=max(0.,penetrated-sampleZ);
   }
   float penumbra=clamp(mean*17.1*proj.w,.0,1.);
   float scale=(.663+sqrt(penumbra)*4.721+area*.415)/lampDetail;
   float light=0.;
   for(int j=0;j<9;j++){
     float a=float(j)*2.399963;
     vec2 duv=vec2(cos(a),sin(a))*sqrt(float(j)*.126)*scale;
     vec2 pc=(floor(clamp(unit.xy+duv,.004,.996)*lampDetail)+.5)/lampDetail;
     float sampleZ=texture2D(footAtlas,.25*(tile+pc)).r-dot(gradient,pc-unit.xy);
     light+=smoothstep(penetrated-.000012,penetrated+.000026,sampleZ);
   }
   return light/9.;
}
float lobeEnergy(vec3 n,vec3 V,vec3 l,float r){
  vec3 H=normalize(l+V);
  float a=max(.0021,r*r*r*r);
  float NdotH=max(0.,dot(n,H));
  float denominator=1.+(a-1.)*NdotH*NdotH;
  float distribution=min(29.,a/max(.000001,3.14159*denominator*denominator));
  float q=.125*(r+1.)*(r+1.);
  float NV=max(.01,dot(n,V)),NL=max(.01,dot(n,l));
  return distribution*.25*NL/((NL*(1.-q)+q)*(NV*(1.-q)+q));
}
#endif
`,Qf=`
#ifdef LOUNGE
 vec3 lacquer=vec3(0.);
 float inRoom=0.;
 if(roomSize.w>.5){
    vec3 local=wp-roomCentre.xyz;
    float across=dot(local.xz,roomFrame.xy),deep=dot(local.xz,roomFrame.zw);
    float h=local.y,H=roomSize.z;
    float W=roomSize.x,side=.5*W-abs(across),far=roomSize.y-deep;
    inRoom=1.-smoothstep(.069,.533,max(max(-deep,-side),max(-far,max(-h,h-H))));
    if(inRoom>.004){
       vec3 towards=vec3(-roomFrame.z,0.,-roomFrame.w);
       vec3 acrossWall=vec3(roomFrame.x,0.,roomFrame.y);
       float wallShade=.39+.61*smoothstep(-.16,.71,dot(n,towards));
       float balance=roomCentre.w>6.5?.401:1.;
       float outside=balance*(.83+.27*diffuseSky)*(1.-.814*night);
       float horiz=smoothstep(.0,.7,abs(n.y));
       float sideWall=1.-smoothstep(.35,.82,abs(dot(n,acrossWall)));
       float reveal=1.-.21*exp(-abs(side)*4.7)*sideWall;
       reveal*=1.-.149*exp(-abs(h)*4.68)*(1.-horiz);
       reveal*=1.-.184*exp(-abs(H-h)*5.42)*(1.-horiz);
       reveal*=1.-.23*exp(-abs(far)*4.72)*(1.-abs(dot(n,towards)));
       float rx=max(0.,deep);
       vec3 reflectedRoom=mix(vec3(.038,.043,.057),vec3(.156,.16,.174),hemi);
       reflectedRoom+=vec3(.043,.036,.029)*smoothstep(.05,.51,-n.y);
       float fac=pow(1.-max(.0,dot(view,n)),4.9);
       vec3 f0=mix(vec3(.032),pow(max(base,vec3(.081)),vec3(1.38)),metal);
       vec3 kr=mix(f0,vec3(.93),fac);
       vec3 sunroom=vec3(0.),directRoom=vec3(0.);
       for(int i=0;i<4;i++){
          vec3 dif=skyLamps[i]-wp;
          float len=max(.086,length(dif));vec3 L=dif/len;
          float cosN=max(0.,dot(n,L));
          float angle=max(.19,dot(L,towards));
          float vis=.121+.879*beamVisible(i+12,n,L,len,1.75);
          vec3 daylight=mix(vec3(.783,1.,1.41),vec3(1.29,.914,.615),dusk);
          vec3 radiance=daylight*outside*angle*(.53+.61*min(4.,.45*W))/(.88+len*len);
          sunroom+=radiance*(cosN*vis+.077);
          lacquer+=radiance*kr*lobeEnergy(n,view,L,max(.34,rough))*vis;
       }
       float spin=0.;
       for(int i=0;i<12;i++){
          if(i>=tubeCount)break;
          vec3 dif=tubes[i].xyz-wp;
          float len=max(.025,length(dif));vec3 L=dif/len;
          float cosN=max(.0,dot(n,L));
          float beam=.013+.987*smoothstep(.134,.88,L.y)*pow(max(.0,L.y),1.39);
          float mask=cosN>.002&&beam>.02?beamVisible(i,n,L,len,.113):1.;
          float irradiance=tubes[i].w*beam/(.18+len*len);
          vec3 cct=mix(tubeTints[i],vec3(1.09,.974,.857),.698);
          directRoom+=cct*irradiance*(cosN*mask+.079);
          lacquer+=cct*irradiance*kr*lobeEnergy(n,view,L,max(.208,rough))*mask;
          spin+=tubes[i].w/(2.11+len*len);
       }
       reflectedRoom+=vec3(.138,.143,.153)*(.36+.64*hemi)*spin;
       reflectedRoom+=vec3(.244,.335,.497)*outside*(.53+.47*wallShade)*exp(-rx*.353);
       float floorReturn=mix(.264,1.,smoothstep(.27,1.29,h));
       reflectedRoom*=.27+.73*floorReturn;
       float ceiling=mix(1.,1.37,smoothstep(H-.33,H-.04,h));
       vec3 localLight=sunroom+reflectedRoom*ceiling+directRoom*2.19*balance;
       localLight+=vec3(.31,.41,.59)*outside*(.117+.86*wallShade)*max(.0,-n.y)*exp(-rx*.51);
       incident=mix(incident,localLight*reveal+incident*.071,inRoom);
       ao=mix(ao,clamp(.6+.46*ambientOcc,.626,1.),inRoom);
       if(matID==10&&n.y>.81){
          float weave=grit(wp.xz*30.571)*.39+grit(wp.xz*5.617)*.24;
          base*=1.29+weave;
       }
       if(matID==30||matID==11||matID==1||matID==52||matID==54){
          lacquer+=vec3(.143,.18,.235)*outside*pow(sat(dot(reflect(-view,n),towards)),7.6)*(.163+.741*(1.-rough));
       }
       if(matID==18)lacquer+=vec3(3.94,3.17,2.216);
    }
 }
#endif
`;var lv=`
float rebate(vec2 v,vec2 size,vec2 limit){
    vec2 f=1.-smoothstep(size-limit,size+limit,abs(v));
    return f.x*f.y;
}
void cityFinish(vec2 uv,vec3 direction,vec3 eye,inout vec3 color,inout float rough,inout float metal,out vec3 glow){
    glow=vec3(0.);
    vec2 site=uv*vec2(512.,64.);
    float family=floor(site.x/128.);
    vec2 tile=vec2(mod(site.x,128.)-1.15,site.y-6.);
    vec2 cell=floor(tile);
    vec2 v=fract(tile);
    float id=hash(floor(wp.xz*.027)+floor(direction.xz*9.)*17.+cell*vec2(3.,29.));
    float shade=hash(vec2(floor(cell.x*.5),floor(direction.z*21.)+floor(wp.y*.047)));
    vec2 size=clamp(fwidth(tile)*.52,vec2(.004),vec2(.33));
    float nearWindow=1.-smoothstep(.132,.51,max(size.x,size.y));
    bool house=family<.5;
    bool shed=family>1.5&&family<2.5;
    bool endwall=family>2.5;
    bool door=cell.y==0.&&mod(cell.x,2.)==1.&&house;
    vec2 world=tile*(shed?vec2(6.3,5.1):vec2(2.64,3.1));
    vec2 brick=world*vec2(4.48,12.5);
    brick.x+=.5*floor(brick.y);
    float bed=clamp(sawFg(brick.x,.047)+sawFg(brick.y,.092),0.,1.);
    float dirt=paintWear(world*.28,1.4)+grit(world*.437)*.38;
    color*=mix(.789,1.143,shade)+.38*dirt+.052*hash(floor(brick));
    color*=mix(.785,1.,smoothstep(.07,1.3,tile.y));
    if(!shed)color=mix(color,vec3(.631,.581,.513),bed*.337);
    else{
        float ridge=sawFg(world.x*3.,.12);
        color*=.959-.167*ridge+grit(world*vec2(.69,.078))*.35;
        color=mix(color,vec3(.259,.246,.23),1.-smoothstep(.08,.21,tile.y));
    }
    if(endwall)return;
    vec2 span=shed?vec2(.387,.121):house?vec2(.246,.267):vec2(.31,.308);
    vec2 centre=shed?vec2(.5,.71):vec2(.5,.546);
    if(door){span=vec2(.191,.356);centre=vec2(.417,.36);}
    vec2 w=v-centre;
    float opening=rebate(w,span,size);
    float stone=rebate(w,span+vec2(.029,.038),size);
    float frame=rebate(w,span-vec2(.026,.021),size);
    float sill=rebate(w+vec2(0.,span.y+.043),vec2(span.x+.042,.017),size);
    float bar=max(rebate(w-vec2(0.,.048),vec2(span.x,.009),size),
                  rebate(w,vec2(.011,span.y),size));
    vec3 paint=mix(vec3(.301,.287,.264),vec3(.937,.914,.865),.917-step(.825,shade)*.732);
    vec3 glass=mix(vec3(.067,.079,.092),vec3(.269,.334,.368),id);
    float schlick=pow(1.-clamp(abs(dot(eye,direction)),0.,1.),3.1);
    glass+=vec3(.181,.206,.239)*clamp(schlick+.613*max(.0,eye.y),0.,1.);
    glass*=.785+.24*(1.-v.y);
    if(id>.873)glass*=1.32;
    if(door)glass=mix(vec3(.134,.194,.227),vec3(.256,.12,.104),id);
    vec3 room=color;
    room=mix(room,vec3(.173,.15,.13),stone);
    room=mix(room,paint,opening);
    room=mix(room,glass,frame);
    room=mix(room,paint,max(bar*(door?0.:.94),sill));
    float outglint=clamp(opening*(1.-bar),0.,1.);
    rough=mix(rough,.28,frame);
    color=mix(color*(shed?.916:house?.819:.768),room,nearWindow);
    float lights=step(.773,id)*outglint*(night+.59*dusk);
    glow=mix(vec3(.947,.442,.153),vec3(.681,.705,.569),step(.904,id))*lights*(.23+.41*id);
}
void tiledRoof(vec2 uv,inout vec3 color,inout float rough,inout float metal){
    bool metalRoof=uv.y>.5;
    vec2 xy=vec2(uv.x*512.,(uv.y-(metalRoof?.503:.002))*96.);
    vec2 slate=xy*vec2(3.42,4.69);
    slate.x+=.5*floor(slate.y);
    float rain=grit(xy*vec2(.473,.064))*.174+paintWear(xy*.147,2.)*.381;
    float panel=hash(vec2(floor(xy.x/5.42),floor(wp.y*.03125)));
    if(metalRoof){
       float seam=sawFg(xy.x*1.05,.065)+.55*sawFg(xy.y*.44,.036);
       metal=.164;rough=.61;
       color*=.962+rain-.185*seam+.09*panel-.097*sawFg(xy.x*5.,.13);
    }else{
       float course=sawFg(slate.y,.149);
       float joint=sawFg(slate.x,.061);
       color*=.877+.23*panel+rain;
       color*=1.-.185*course-.094*joint+.074*(hash(floor(slate))-.5);
       color=mix(color,vec3(.27,.257,.221),.235*smoothstep(.107,.28,rain));
       rough=.788;
    }
}
`,e0=`
varying vec4 C,lightField;
varying vec2 st;
varying vec3 wp;
uniform int matID;
uniform sampler2D patina,micro,depthSun,surfaceA,surfaceN,surfaceR;
uniform mat4 sunMatrix;
uniform float sunSize;
float grit(vec2 v){return texture2D(micro,v).r-.56;}
float paintWear(vec2 uv,float radius){
    vec3 mask=texture2D(patina,uv).rgb;
    return (mask.g-.745)*.64+(mask.r-.946)*.36+(texture2D(micro,uv*radius).g-.608)*.39;
}
float sawFg(float x,float w){
    float d=abs(fract(x-.5)-.5);
    return (1.-smoothstep(w*.38,w+fwidth(x),d))*(1.-smoothstep(w,w*3.2,fwidth(x)));
}
${lv}
// The central depth map contains the actual roofs and architectural details.
// Beyond it, march from the street through the LiDAR/OS height field in metres.
float sunlight(vec3 n,float dist,vec2 coord){
  if(night>.995||diffuseSky>.993)return .0;
  vec3 q=(sunMatrix*vec4(wp+n*.109,1.)).xyz*.5+.5;
  float edge=max(max(abs(q.x-.5),abs(q.y-.5)),abs(q.z-.5))*2.;
  float solid=1.;
  if(edge<.998){
    float o=.0;
    for(int i=0;i<7;i++){
       float r=float(i)*2.39996;
       vec2 offset=vec2(cos(r),sin(r))*sqrt(float(i))*1.18/sunSize;
       o+=step(q.z-.000198,texture2D(depthSun,q.xy+offset).r);
    }
    solid=o/7.;
    if(edge<.797)return solid;
  }
  vec3 start=wp+vec3(n.x*.731,.71,n.z*.731);
  float sky=1.;
  vec3 dir=sun/max(.213,length(sun.xz));
  float seed=hash(floor(wp.xz*.419))*.327;
  for(int j=0;j<12;j++){
    float count=float(j)+seed;
    float t=1.53+count*(1.33+.233*count);
    vec3 p=start+dir*t;
    vec2 uv=vec2(.5)+p.xz*vec2(1.,-1.)/2048.;
    vec2 hg=texture2D(surfaceR,uv,-1.13).rg*159.375-48.;
    float valid=smoothstep(.41,1.126,hg.x-hg.y);
    sky*=1.-valid*smoothstep(.03,.84+t*.062,hg.x-p.y);
    if(sky<.008)break;
  }
  return mix(solid,sky,smoothstep(.797,.997,edge));
}
void main(){
 vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
 vec3 V=cameraPosition-wp;
 float distanceEye=length(V);V/=max(.001,distanceEye);
 vec3 base=C.rgb;vec3 glow=vec3(0.);
 vec2 uv=.5+wp.xz*vec2(1.,-1.)/2048.;
 float r=.75,m=.0;
 vec3 field=texture2D(surfaceR,uv).rgb;
 float up=sat(.43+.57*N.y);
 float facing=sat(dot(N,sun));
 float ambient=C.a;
 float open=lightField.r>.03?mix(.23,1.,smoothstep(.041,.927,lightField.r)):1.;
 ambient*=open;
 if(matID==35){
   vec3 p=texture2D(surfaceA,st).rgb;
   bool green=p.g>1.105*p.r&&p.g>1.139*p.b;
   bool water=p.b>p.r*1.327&&p.b>p.g*1.047;
   float gritA=grit(wp.xz*.224);
   float grime=grit(wp.xz*2.3);
   base=p*(1.+gritA*.346+grime*.225);
   float near=1.-smoothstep(48.,195.,distanceEye);
   if(green){
      base*=vec3(.965,.959,.94)*(.985+.272*grime+.261*grit(wp.xz*.026));
   }else if(water){
      vec3 w=normalize(N+vec3(.224*gritA,.0,.166*grime));
      vec3 aim=reflect(-V,w);
      float fres=.042+.465*pow(1.-sat(dot(N,V)),3.1);
      glow+=min(vec3(.631),captureRadiance(aim,2.1))*fres;
      base*=.724;
   }else if(near>.002){
      vec3 a=texture2D(surfaceN,wp.xz*.201).rgb;
      float paving=smoothstep(.403,.55,p.r);
      float joints=clamp(sawFg(wp.x*1.24,.014)+sawFg(wp.z*1.679,.014),0.,1.);
      base*=mix(vec3(1.),(.615+.76*a)*(1.-joints*.19),paving*near);
      base*=1.+near*.49*grime*(1.-paving);
   }
   float groundShadow=max(.0,field.r-field.g);
   ambient*=1.-smoothstep(.009,.052,groundShadow)*.32;
 }else if(matID==56)cityFinish(st,N,V,base,r,m,glow);
 else tiledRoof(st,base,r,m);
 float visibility=sunlight(N,distanceEye,uv);
 float day=(1.-night)*(1.-diffuseSky);
 vec3 irradiance=mix(vec3(.154,.169,.196),vec3(.409,.512,.653),up)*ambient;
 vec3 key=mix(vec3(1.45,1.291,1.128),vec3(2.076,1.216,.556),dusk);
 vec3 lighting=irradiance*(1.-.47*dusk)*(1.+.749*diffuseSky)+day*visibility*facing*key;
 float pool=field.b*(.32+.68*up)*clamp(1.-(wp.y-(field.g*159.375-48.))/12.,.0,1.);
 vec3 lamps=(vec3(.044,.057,.091)*(.7+.3*up)+vec3(.696,.443,.227)*pool)*ambient;
 lighting=mix(lighting,lamps,night);
 vec3 color=pow(max(vec3(.001),base),vec3(2.2))*lighting;
 if(m>.05)color+=day*visibility*vec3(.32,.305,.282)*pow(sat(dot(N,normalize(V+sun))),17.)*.149;
 color+=glow;
 float fog=max(1.-exp(-max(0.,distanceEye-29.)*(.000086+.000135*dusk+.000141*night)),
            smoothstep(344.,1270.,distanceEye)*mix(.715,.83,diffuseSky));
 float shine=pow(sat(dot(-V,sun)),6.);
 vec3 haze=mix(mix(vec3(.536,.644,.752),vec3(.73,.596,.483)+vec3(1.26,.68,.308)*shine,dusk),vec3(.031,.064,.119),night);
 color=mix(color,haze,fog);
 color*=mix(vec3(.99,1.01,1.046),vec3(1.043,.988,.943),dusk);
 if(hdr>.5){gl_FragColor=vec4(color,1.);return;}
 gl_FragColor=vec4(compressLight(color),1.);
}
`;var cv=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage","water","bough","firebrick","mortar","optics","perforated","emerald","patinated","granite","channel","glaze","chrome","crystal","porcelain","parquet","sash","slate"],hv=`
attribute vec4 tint,irradiance,spotsLight;
varying vec4 photometric;
varying vec4 lightField;
varying vec2 st;
varying vec3 wp;
varying vec3 surfNormal;
varying vec4 C;
varying vec3 objectPos;
#ifdef TAG
attribute vec4 labelRect;
#endif
void main(){
  st=uv;C=tint;lightField=irradiance;photometric=spotsLight;
  vec4 a=vec4(position,1.);
  objectPos=position;
  surfNormal=normal;
  #ifdef USE_INSTANCING
  mat3 inst=mat3(instanceMatrix);
  surfNormal=inst*(surfNormal/max(vec3(.0001),vec3(dot(inst[0],inst[0]),dot(inst[1],inst[1]),dot(inst[2],inst[2]))));
  a=instanceMatrix*a;
  #ifdef USE_INSTANCING_COLOR
  C.rgb*=instanceColor;
  #endif
  #ifdef TAG
  st=labelRect.xy+uv*labelRect.zw;
  #endif
  #endif
  vec4 W=modelMatrix*a;
  wp=W.xyz;
  gl_Position=projectionMatrix*viewMatrix*W;
}
`,Nl=cr+`
uniform float dusk,night,clockTime,dawn,diffuseSky;
uniform sampler2D skyDay,skyGold,skyCloud;
uniform vec4 dayCapture,goldCapture,cloudCapture,air,returns;
uniform float hdr,exposure,autoEV;
uniform vec3 sun;
const float PI=3.141592654;
const float INVTAU=.159154943;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
vec2 skyUV(vec3 D){return vec2(atan(D.z,D.x)*INVTAU+.5,asin(clamp(D.y,-.9999,.9999))/PI+.5);}
vec3 skyProbe(sampler2D cameraMap,vec4 sourceSky,vec3 D,float blur,float warm,float grey) {
 // Compose the sun's measured azimuth and altitude with the intended lighting rig.
 vec2 forward=normalize(sun.xz);
 float a=dot(D.xz,forward);
 float b=dot(D.xz,vec2(-forward.y,forward.x));

 float target=clamp(sourceSky.z,.08,1.41);
 float source=clamp(asin(clamp(sun.y,-1.,1.)),.042,1.481);
 // Keep both the solar disc and the horizon fixed while moving the capture to the lighting altitude.
 float elevation=asin(clamp(D.y,-.9999,.9999));
 float low=sat(elevation/source);
 float high=sat((elevation-source)/(PI*.5-source));
 float mapped=target*low+(PI*.5-target)*mix(high,high*high,.47*warm);
 vec2 dir=normalize(sourceSky.xy);
 vec2 xz=a*dir+b*vec2(-dir.y,dir.x);
 vec2 uv=vec2(atan(xz.y,xz.x)*INVTAU+.5,mapped/PI+.5);
 // In overcast light the brightest cloud still follows the local solar azimuth.
 if(grey>.5)uv.y=.5+mix(mapped,elevation,.59)/PI;
 uv.y=1.-(1.-uv.y)*(2.*sourceSky.w);
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 dx*=exp2(blur);dy*=exp2(blur);
 vec3 img=textureGrad(cameraMap,uv,dx,dy).rgb;
 return (exp2(5.5*img)-1.)/3.;
}
vec3 captureRadiance(vec3 D,float blur){
 vec3 skyHDR;
 // During sunset keep both source skies registered to the moving disc.
 if(diffuseSky>.5)skyHDR=skyProbe(skyCloud,cloudCapture,D,blur,0.,1.);
 else if(dusk<.001)skyHDR=skyProbe(skyDay,dayCapture,D,blur,0.,0.);
 else if(dusk>.999)skyHDR=skyProbe(skyGold,goldCapture,D,blur,1.,0.);
 else skyHDR=mix(skyProbe(skyDay,dayCapture,D,blur,0.,0.),skyProbe(skyGold,goldCapture,D,blur,1.,0.),dusk);
 vec3 tint=mix(vec3(1.14,1.06,1.08),mix(vec3(1.4,.91,.60),vec3(1.25,.93,.81),dawn),dusk);
 tint=mix(tint,vec3(1.,1.,.976),diffuseSky);
 skyHDR*=tint;
 vec3 saturation=mix(vec3(.733,.994,1.251),vec3(1.08,.997,.94),dusk);
 skyHDR*=mix(saturation,vec3(.976,1.03,1.099),diffuseSky);
 skyHDR*=mix(mix(1.604,1.17,dusk),1.87,diffuseSky)*mix(air.x,1.,dusk);
 float vapour=air.y*pow(1.-sat(D.y),1.69);
 skyHDR=mix(skyHDR,vec3(2.14,2.17,2.21),vapour*(1.-dusk)*(.664+.336*diffuseSky));
 float e=sat(dot(D,sun));
 float disk=smoothstep(.999937,.999989,e);
 float shaft=pow(e,6.)*.153+pow(e,37.)*.26+pow(e,897.)*.82+disk*16.;
 vec3 sunTint=mix(vec3(1.,.972,.895),vec3(1.36,.72,.297),dusk);
 skyHDR+=sunTint*shaft*(1.-diffuseSky);
 float horizon=pow(1.-sat(D.y),7.);
 vec3 haze=mix(vec3(.6,.72,.93),vec3(.844,.539,.372),dusk);
 skyHDR=mix(skyHDR,haze,horizon*.536);
 float blue=pow(sat(1.-D.y),4.);
 vec3 ns=vec3(.0017,.0046,.0117)+vec3(.018,.037,.089)*blue;
 ns+=min(skyHDR,vec3(1.5))*vec3(.003,.006,.012);
 // Warm light below a blue sky at the start of an evening game.
 float sunset=pow(air.w,3.);
 vec3 evening=mix(vec3(.361,.122,.039),vec3(.047,.082,.171),smoothstep(.012,.172,D.y));
 ns+=sunset*evening*pow(1.-sat(D.y),2.5)*(1.+.112*min(skyHDR,vec3(1.8)));
 return mix(skyHDR,ns,night);
}
vec3 skySample(vec3 D,float blur){return pow(max(vec3(0.),captureRadiance(D,blur)),vec3(.45455));}
vec3 compressLight(vec3 c){return stock(c,exposure+autoEV);}
`,uv=Nl+Jf+Zf+`
varying vec2 st;
varying vec3 wp;
varying vec3 surfNormal;
varying vec4 C;
varying vec3 objectPos;
uniform int matID;
uniform float chairPadding;
#ifdef GATE
uniform vec3 gateOrigin;
uniform vec4 gateAxes;
#endif
#ifdef ROOM
uniform vec3 roomOrigin;
uniform vec4 roomRight;
uniform float roomWidth,roomMeal;
#endif
#ifdef AISLE
uniform vec4 tubes[12];
uniform vec3 tubeTints[12];
uniform int tubeCount;
uniform float furnishedRoom;
#endif
varying vec4 photometric;
uniform float hasFlood;
uniform sampler2D photometry;
varying vec4 lightField;
uniform sampler2D pitchMap,signMap,surfaceA,surfaceN,micro,depthSun,fieldLight;
uniform vec3 boardLight;
uniform mat4 sunMatrix;
uniform float twineLimit,discRadius,sunSize,detailLevel,closedRoof;
uniform vec3 shadeColor;
uniform vec4 finish,pitchInfo;
uniform sampler2D surfaceR, patina;
uniform samplerCube reflection;
uniform float probe,roofGlow,damp,historical;
${Ll}
${Il}
${Kf}
uniform vec3 reflectOrigin,probeCentre,probeHalf;
uniform float probeMaxMip,shadowPitch,shadowResolution,panelGain;
uniform mat4 closeMatrix;
uniform sampler2D closeDepth;
uniform vec4 groundGrade,floodWhite;
float paintWear(vec2 uv,float radius){
    vec3 channel=texture2D(patina,uv).rgb;
    return (channel.g-.745)*.66 + (channel.r-.946)*.38 + (texture2D(micro,uv*radius).g-.608)*.39;
}
float sawFg(float x,float w) {
    float d=abs(fract(x-.5)-.5);
    return (1.-smoothstep(w*.38,w+fwidth(x),d))*(1.-smoothstep(w,w*3.2,fwidth(x)));
}
vec3 probeDirection(vec3 R,vec3 p){
    vec3 u=max(abs(R),vec3(.00001))*mix(vec3(-1.),vec3(1.),step(vec3(0.),R));
    vec3 t=max((probeCentre-probeHalf-p)/u,(probeCentre+probeHalf-p)/u);
    float f=min(t.x,min(t.y,t.z));
    vec3 edge=abs((p-probeCentre)/probeHalf);
    float local=1.-smoothstep(.721,1.01,max(edge.x,max(edge.y,edge.z)));
    return normalize(mix(R,normalize(p+R*max(.052,f)-reflectOrigin),local));
}
uniform vec3 seatTint;
uniform float citySignature;
uniform int eastSunsets;
uniform vec4 eastBanks[12];
uniform vec3 eastWhite;
uniform float seat,roofPart;
uniform vec4 deckOptics;
// Interleaved gradient noise decorrelates subpixel samples without stamping
// a world-aligned 16 mm grid across smooth curved surfaces.
float pixelSpin(){
 return 6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
}
vec2 transmission(vec2 uv){
 vec4 t=texture2D(depthSun,uv);
 float structure=dot(t.rgb,vec3(255./256.,255./65536.,1./65536.));
 float lens=t.a>.997?1.:.45+.392*(t.a-.5);
 return vec2(structure,lens);
}
float wideSun(vec3 p,vec3 n){
 vec4 q=sunMatrix*vec4(p+n*.035,1.);
 vec3 coord=q.xyz*.5+.5;
 if(coord.z>=1.||coord.z<=0.||min(coord.x,coord.y)<.001||max(coord.x,coord.y)>.999)return 1.;
 float z=coord.z-.000062;
 vec2 xy=coord.xy;
 float stride=1.0/sunSize;
 float bias=min(.00045,.000075/max(.135,dot(sun,n)));
 float s=0.;
 // Small, stable contact shadows near the slab. Long penumbras soften under the roof.
 float gap=0.;float count=0.;
 float spin=pixelSpin();
 bool detail=distance(p,cameraPosition)<6.72;
 for(int k=0;k<7;k++){
   float a=(float(k)+.058)*2.39996323+spin;
   vec2 obs=transmission(xy+vec2(cos(a),sin(a))*stride*sqrt(float(k))*.944);
   float t=min(obs.x,obs.y);
   float valid=smoothstep(.0001,.00038,z-bias-t);
   gap+=max(0.,z-t)*valid;count+=valid;
 }
 float pen=clamp(gap/max(1.,count)*618.*discRadius*sunSize/360.,0.,6.9);
 float countT=detail?28.:13.;
 vec2 dir=vec2(cos(spin),sin(spin));
 mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
 for(int i=0;i<28;i++){
   if(float(i)>=countT)break;
   float radius=sqrt((float(i)+.346)/countT);
   vec2 obs=transmission(xy+dir*stride*radius*(1.374+pen));
   float sheet=mix(1.,panelGain,smoothstep(.00064,.00185,z-obs.y));
   s+=sheet*smoothstep(-.00011,.000078,obs.x-z+bias*(1.+.176*pen));
   dir=turn*dir;
 }
 return s/countT;
}
float sunMask(vec3 p,vec3 n){
 if(shadowResolution<1.||distance(cameraPosition,p)>19.)return wideSun(p,n);
 vec3 coord=(closeMatrix*vec4(p+n*shadowPitch*.741,1.)).xyz*.5+.5;
 float edge=2.*max(abs(coord.x-.5),abs(coord.y-.5));
 if(edge>.998||coord.z<=.001||coord.z>.999)return wideSun(p,n);
 float bias=.00055+shadowPitch*min(1.84,.43/max(.085,dot(sun,n)));
 float z=coord.z-bias/230.;
 float b=texture2D(closeDepth,coord.xy).r;
 float gap=max(0.,(z-b)*230.);
 if(gap>9.4)return wideSun(p,n);
 float radius=clamp(.99+gap*discRadius/shadowPitch,.99,6.5);
 float a=pixelSpin();
 vec2 dir=vec2(cos(a),sin(a));
 mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
 float s=0.;
 for(int j=0;j<17;j++){
    vec2 d=dir*sqrt((float(j)+.312)/17.);
    float zc=texture2D(closeDepth,coord.xy+d*radius/shadowResolution).r;
    s+=smoothstep(-1.18,.614,(zc-z)*230./shadowPitch);
    dir=turn*dir;
 }
 s/=17.;
 float outZone=max(smoothstep(.793,.995,edge),smoothstep(5.3,9.4,gap));
 // The wide map includes the full roof area for the long penumbra of the
 // cantilevers. Retain close detail separately for furniture and risers.
 if(gap<.0002&&s>.01&&closedRoof>.5&&p.y<35.&&abs(p.z)<116.&&abs(p.x)<93.){
    vec3 p2=(sunMatrix*vec4(p+n*.035,1.)).xyz*.5+.5;
    vec2 obs=transmission(p2.xy);
    if(p2.z-min(obs.x,obs.y)>.009)return min(s,wideSun(p,n));
 }
 return outZone<.0001?s:mix(s,wideSun(p,n),outZone);
}
vec2 projection(vec3 n,vec3 p){
 vec3 a=abs(n);
 return a.y>max(a.x,a.z)?p.xz:(a.x>a.z?p.zy:p.xy);
}
float grit(vec2 p){return texture2D(micro,p).r-.56;}
vec3 bump(vec3 n,vec2 uv,float scale){
 vec3 nor=texture2D(surfaceN,uv).rgb*2.-1.;
 vec3 du=abs(n.y)>max(abs(n.x),abs(n.z))?vec3(1,0,0):(abs(n.x)>abs(n.z)?vec3(0,0,1):vec3(1,0,0));
 vec3 dv=abs(n.y)>max(abs(n.x),abs(n.z))?vec3(0,0,1):vec3(0,1,0);
 return normalize(n+(du*nor.x+dv*nor.y)*scale);
}
vec3 hue(vec3 a,float v){return mix(vec3(dot(a,vec3(.25,.66,.09))),a,v);}
void main(){
 vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
 if(dot(surfNormal,surfNormal)>.002){
   vec3 m=normalize(surfNormal);
   n=dot(m,n)<0.?-m:m;
 }
 vec3 view=cameraPosition-wp;
 float dist=length(view);
 view/=max(.001,dist);
 vec3 base=C.rgb;
 float rough=finish.x,metal=finish.y,alpha=finish.z,glow=finish.w;
 float ao=C.a;
 vec2 xy=projection(n,wp);
 float close=1.-smoothstep(22.,92.,dist);
 bool outside=length(wp.xz*vec2(.0112,.009))>1.;
 float radial=max(abs(wp.x)*.023,abs(wp.z)*.01595);
 float fascia=max(0.,1.-smoothstep(.86,1.43,radial));
 float cover=closedRoof*(1.-smoothstep(34.,42.,wp.y))*smoothstep(.58,1.37,radial);
 bool pitchPaint=matID==13&&wp.y<.041&&all(lessThanEqual(abs(wp.xz),pitchInfo.xy+vec2(4.43,4.26)));
 if(pitchPaint&&all(lessThanEqual(abs(wp.xz),pitchInfo.xy+.091)))discard;
 if(matID==14&&distance(cameraPosition,vec3(0.,1.23,sign(wp.z)*(pitchInfo.y+1.15)))>=twineLimit)discard;
 if(matID==12){
   vec3 grass=texture2D(pitchMap,st).rgb; 
   float v=grit(wp.xz*.74);
   // Worn grass in the goal mouths, a subtle change to the mower pass at each ground.
   vec2 m=vec2(wp.x,(pitchInfo.y-abs(wp.z)));
   float traffic=exp(-sq(m.x*.192)-sq((m.y-1.42)*.52))*.82+
                 exp(-sq(m.x*.51)-sq((m.y-11.)*1.8))*.42+
                 (1.-smoothstep(.05,.94,abs(abs(wp.x)-pitchInfo.x)))*.19;
   float dry=texture2D(patina,wp.xz*.133).g;
   float clump=texture2D(micro,wp.xz*.056).g;
   grass*=groundGrade.rgb;
   float blade=texture2D(surfaceA,wp.xz*.588).g;
   grass=sqrt(max(vec3(.001),grass*grass*(.97+.071*dry+mix(.23,.49,close)*(clump-.6)+mix(.18,.491,close)*(blade-.36))));
   grass=mix(grass,vec3(.51,.443,.235),traffic*(.13+smoothstep(.72,.96,dry)*.35));
   grass*=1.+.019*sin(wp.x*3.75+wp.z*.069)*(.6+v);
   float small=grit(wp.xz*.258)+grit(wp.xz*3.38)*.7;
   float weather=texture2D(micro,wp.xz*.008).r;
   base=grass*vec3(.943,.824,.94)*(1.+v*mix(.187,.54,close)+small*mix(.103,.31,close)+(weather-.57)*.042);
   float sheen=1.-.06*abs(view.y)+.035*dot(view,sun);
   base*=sheen;
   if(historical>.5&&inMark(wp.xz)){
     vec4 logo=texture2D(signMap,touchline(wp.xz));
     base=mix(base,logo.rgb*(.889+.385*v+.173*small),logo.a*.87);
   }
   base=mix(base,vec3(dot(base,vec3(.281,.584,.135))),.061);
   if(close>.003){
     vec2 patchUV=wp.xz*1.23;
     vec3 lawn=texture2D(surfaceA,patchUV).rgb;
     float f=dot(lawn-vec3(.268,.359,.160),vec3(.57,1.53,.24));
     vec3 fibres=texture2D(surfaceN,patchUV).rgb*2.-1.;
     base*=1.+f*close*.93;
     n=normalize(n+vec3(fibres.x,.0,fibres.y)*(.47*close));
   }
   ao*=1.-.14*smoothstep(.86,1.,radial);
 }else if(matID==42){
    vec4 leaves=texture2D(surfaceA,st);
    if(leaves.a<.22)discard;
    base*=leaves.rgb*1.21;
    n=normalize(n*.4+vec3(.215,1.,.145));
 }else if(matID==25||matID==40){
    base*=.91+.65*grit(xy*.49)+.27*grit(xy*2.614);
    n=normalize(n+vec3(.0,.49,.0));
 }else if(matID==41){
    vec2 arcs=wp.xz*vec2(.46,1.06);
    float t=clockTime*.075;
    float a=grit(arcs*.365+vec2(.67*t,-t));
    float b=grit(arcs*1.53+vec2(.0,t));
    n=normalize(n+vec3(a*.136+b*.053,0.,b*.18-a*.06));
    base=mix(base,vec3(.096,.21,.245),.36);
    base*=.964+.24*a+.16*b;
 }else if(matID==35){
    vec3 ground=texture2D(surfaceA,st).rgb;
    base=ground*(1.+.396*grit(xy*.211)+.15*grit(xy*1.74));
    if(length(wp.xz)<230.){
      float factor=smoothstep(.417,.68,ground.b)*smoothstep(.545,.68,ground.r);
      base*=mix(vec3(1.),.46+texture2D(surfaceN,xy*.21).rgb*.82,factor);
    }
 }else if(matID==36){
    float mortar=paintWear(xy*.407,2.);
    vec2 brick=xy*vec2(4.38,12.74);brick.x+=.5*floor(brick.y);
    float lines=clamp(sawFg(brick.x,.031)+sawFg(brick.y,.061),0.,1.);
    base*=.98+mortar*.42+.044*hash(floor(brick));
    base=mix(base,vec3(.68,.623,.552),lines*.37);
    vec2 fp=xy*vec2(.286,.357)+.082;
    float u=fract(fp.x),v=fract(fp.y);
    float w=smoothstep(.23,.26,u)*(1.-smoothstep(.75,.79,u))*smoothstep(.27,.31,v)*(1.-smoothstep(.77,.82,v));
    float a=hash(floor(fp));
    base=mix(base*(.93+.17*a),vec3(.196,.219,.25)*(.71+a*.75),w*step(abs(n.y),.3));
    base+=vec3(.523,.28,.041)*w*(night+dusk*.49)*step(.84,a);
 }else if(matID>=19&&matID<=22||matID==28||matID==29){
   vec4 decal=texture2D(signMap,st);
   if(decal.a<.405)discard;
   base=decal.rgb*C.rgb;
   #ifdef FOOTBALL
     // A thermoformed skin has a diagonally pressed micro-pattern. Take
     // derivatives in each chart independently, keeping the weld continuous.
     vec2 fabric=(mat2(.789,.614,-.614,.789)*st)*260.1;
     float span=max(length(dFdx(fabric)),length(dFdy(fabric)));
     float resolved=1.-smoothstep(.163,.778,span);
     vec2 diamonds=fract(fabric)-.5;
     vec2 p=3.14159265*diamonds;
     float emboss=cos(p.x)*cos(p.y);
     float channel=smoothstep(.48,.97,C.a);
     vec3 dx=dFdx(wp),dy=dFdy(wp);
     vec2 ds=dFdx(fabric),dt=dFdy(fabric);
     vec3 U=normalize(dx*dt.y-dy*ds.y+vec3(.00000001));
     vec3 V=normalize(dy*ds.x-dx*dt.x+vec3(.00000001));
     float signUV=sign(ds.x*dt.y-dt.x*ds.y);
     vec3 relief=U*sin(p.x)*cos(p.y)+V*cos(p.x)*sin(p.y);
     n=normalize(n+relief*.204*signUV*resolved*channel);
     float pigment=1.-smoothstep(.624,.966,stockY(base));
     base*=.995+resolved*(emboss-.38)*.105+.035*grit(st*185.);
     rough=.472-.115*pigment-resolved*(emboss-.5)*.19;
   #endif
   #ifdef PODIUM
     float fibre=grit(xy*3.187);
     base*=.991+.059*fibre;rough=.413+.227*fibre;
   #endif
   if(matID==28){
     // Split threads and alternate their azimuth at the embroidery edge.
     vec2 thread=st*vec2(856.,931.);
     float feather=1.-smoothstep(.14,.59,max(fwidth(thread.x),fwidth(thread.y)));
     float twist=sin(6.283185*(thread.y-.35*thread.x+.108*sin(1.57*thread.x)));
     float weft=sin(4.7*thread.x+twist*1.23);
     base*=1.-.049+feather*(twist*.088+weft*.054);
     n=normalize(n+vec3(twist,.052,weft)*.093*feather);
     rough=.866-.22*feather*twist;
   }
   if(matID==20&&wp.y<1.1){
      base=diodeMask(base,wp,n,view,1.-night,damp,night);
   }else if(matID==19||matID==20){
      vec2 m=st*vec2(3141.,4189.);
      float x=1.-smoothstep(.13,.56,max(fwidth(m.x),fwidth(m.y)));
      base*=1.-x*.3*(1.-smoothstep(.12,.285,min(fract(m.x),fract(m.y))));
   }
 }else if(matID==47||matID==51){
    // Individual sprung sheets. Coloured interlayer with local absorption.
    vec2 tile=st-.5;
    float seam=1.-smoothstep(.001,.023,.5-max(abs(tile.x),abs(tile.y)));
    vec3 u=abs(n.x)>abs(n.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
    float strain=.0066+.0084*hash(C.bg*126.);
    vec2 warp=tile*(.418+dot(tile,tile))*(-3.7)*strain;
    n=normalize(n+u*warp.x+vec3(0.,1.,0.)*warp.y+vec3(.003,.001,.003)*(hash(C.rg*148.)-.4));
    rough+=.036*seam+.026*grit(xy*vec2(1.,.118));
    base*=1.-seam*.138;
 }else if(matID==48){
    vec2 uv=xy*1.18;
    float wear=paintWear(uv*.51,1.73)+grit(uv*1.7)*.42;
    vec3 buff=texture2D(surfaceA,uv*.961).rgb;
    float stain=smoothstep(.122,.281,wear+grit(uv*3.3)*.55);
    base=mix(base*(.449+.801*buff)*(1.+wear*.24),vec3(.188,.239,.206),stain*.692);
    rough=clamp(.385+wear*.17+grit(uv*3.71)*.171,.24,.612);metal=.761-.36*stain;
    n=bump(n,uv*1.95,.24);
 }else if(matID==49){
    float cloud=grit(xy*.318)+grit(xy*1.32)*.62;
    float vein=sin(dot(xy,vec2(4.6,-3.3))+cloud*7.);
    float flake=grit(xy*7.6)+grit(xy*3.6)*.97;
    vec3 rock=texture2D(surfaceA,xy*.692).rgb;
    base*=.69+.79*rock+cloud*.247+flake*.25+.15*smoothstep(.82,1.,vein);
    base+=.094*smoothstep(.161,.241,flake);
    rough=clamp(.247+.19*cloud+.104*flake,.208,.385);
    n=bump(n,xy*1.05,.109);
 }else if(matID==46){
    // Pressed rainscreen panels over a dark liner. Perforation diameter changes
    // across the diagonal, aligned with each sheet's own corner coordinates.
    vec2 p=st*vec2(28.,22.);
    float footprint=max(length(dFdx(p)),length(dFdy(p)));
    p.x+=.5*mod(floor(p.y),2.);
    vec2 grid=floor(p)+.5;
    float high=smoothstep(-.086,.087,grid.x/28.+grid.y/22.-1.);
    float f=.5+.5*cos(6.283*(p.y*.0+grid.y*.042));
    float radius=mix(.139,.244,high)+f*.042;
    float d=length((fract(p)-.5)*vec2(1.092,.958));
    float d0=d-radius;
    float subpixel=smoothstep(.29,1.15,footprint);
    if(d0<.0&&subpixel<.13&&st.x>.006&&st.x<.994)discard;
    float edge=exp(-sq((d0-.016)/.035))*(1.-subpixel);
    float bevel=sin(atan(fract(p.y)-.5,fract(p.x)-.5)+.57);
    float coverage=1.-smoothstep(-footprint*.52-.0001,footprint*.52+.0001,d0);
    float area=mix(coverage,.965*3.14159*radius*radius,subpixel);
    float speckle=grit(xy*1.47);
    vec3 steel=texture2D(surfaceA,xy*.71).rgb;
    base*=mix(vec3(1.),steel/vec3(.756,.741,.726),.58);
    base*=1.+.181*speckle+edge*(.394*bevel-.13)-subpixel*area*.57;
    base*=1.-.613*coverage*smoothstep(.11,.27,subpixel)*(1.-subpixel);
    n=normalize(bump(n,xy*.62,.154)+vec3(0.,1.,.095)*(.12*edge*bevel));
    rough=clamp(.451-.21*edge+.173*speckle,.215,.691);
 }else if(matID==43||matID==44){
    vec2 grain=xy*vec2(1.23,1.42);
    float sand=grit(grain*7.4);
    float fleck=grit(grain*13.);
    float stain=texture2D(surfaceA,grain*.844).r-.545;
    base*=1.+.665*sand+.37*fleck+.33*stain;
    rough=clamp(.821+.34*stain+.13*sand,.65,.997);
    n=bump(n,grain,.69);
 }else if(matID==38){
   vec2 brickSpace=xy/vec2(.23,.075);
   brickSpace.x+=.5*mod(floor(brickSpace.y),2.);
   vec2 point=abs(fract(brickSpace)-.5);
   float bedding=max(point.x/.476,point.y/.442);
   float c=hash(floor(brickSpace));
   vec2 d=max(fwidth(brickSpace),vec2(.001));
   float sharp=1.-smoothstep(.48,1.2,d.y);
   vec3 gritColor=texture2D(surfaceA,xy*vec2(.43478,.44444)).rgb;
   vec3 body=base*(.81+.34*c+grit(xy*1.23)*.333);
   body=mix(body,gritColor,.33);
   vec3 mortar=vec3(.69,.608,.524)*(.88+.16*grit(xy*.55));
   base=mix(body,mortar,smoothstep(.935,1.011,bedding)*sharp*.71);
   float slope=(smoothstep(.805,.99,bedding)-smoothstep(1.,1.27,bedding))*sharp;
   if(close>.002){
     vec3 u=abs(n.x)>abs(n.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
     n=normalize(n+mix(vec3(0.,sign(fract(brickSpace.y)-.5),0.),u*sign(fract(brickSpace.x)-.5),step(point.y,point.x))*.44*slope);
   }
 }else if(matID==30||matID==55){
   vec2 u=xy;
   float salt=0.;
   if(matID==55&&abs(n.y)>.5){
       vec2 p=u;
       float plank=floor(p.x/.26);
       float a=mod(plank,2.)>.5?-1.:1.;
       p=vec2(p.x,p.y+a*(fract(p.x/.26)-.5)*.26);
       float seq=floor(p.y/.174);
       float scatter=hash(vec2(plank,seq));
       float crack=max(sawFg(p.y/.174,.006),sawFg(p.x/.26,.0033));
       u=mat2(.707,.707*a,-.707*a,.707)*u+scatter*vec2(.617,1.376);
       base*=1.-.292*crack+.475*(scatter-.5)+a*.048;
       salt=.226;
   }
   vec2 uv=u*vec2(.524,.542);
   vec3 grain=texture2D(surfaceA,uv).rgb/vec3(.563,.475,.384);
   base*=mix(vec3(1.),clamp(grain,vec3(.46),vec3(1.403)),.914);
   base*=1.+grit(xy*vec2(.411,4.11))*.132;
   rough=clamp(.411+.39*(texture2D(surfaceR,uv).g-.44)+.1*salt,.285,.69);
   if(close>.001)n=bump(n,uv,.286*close);
 }else if(matID==52||matID==53||matID==54){
   rough+=.081*grit(xy*5.17);
 }else if(matID==8||matID==9||matID==1||matID==2||matID==7||matID==23||matID==24||matID==26||matID==30){
   bool structural=matID==1||matID==2||matID==7;
   bool road=matID==26;
   bool paver=matID==23;
   bool brick=matID==24;
   bool concrete=matID==8||matID==9;
   float sz=brick?.5:(matID==9?.553:matID==8?.491:(paver?.36:road?.33:.565));
   vec2 tc=xy*sz;
   vec3 surf=texture2D(surfaceA,tc).rgb;
   vec3 orm=texture2D(surfaceR,tc).rgb;
   float gr=grit(xy*2.7);
   float weather=paintWear(xy*.192,6.67);
   float staining=paintWear(xy*vec2(.28,.073),2.15);
   vec3 average=brick?vec3(.636,.559,.463):paver?vec3(.499,.424,.336):road?vec3(.355,.352,.332):matID==8?vec3(.446,.414,.353):matID==9?vec3(.631,.599,.549):vec3(.755,.74,.721);
   vec3 detail=surf/average;
   float thickness=structural?.93:brick?.83:road?.94:paver?.756:.86;
   base*=mix(vec3(1.),clamp(detail,vec3(.42),vec3(1.69)),thickness);
   base*=1.+gr*(structural?.153:.284)+weather*.314+staining*.19;
   if(concrete||brick||paver||road){
      rough=clamp(orm.g*.8+.176,.51,.988);ao*=.71+.29*orm.r;
      if(close>.002)n=bump(n,tc,(brick?.76:.39)*close);
      float splatter=1.-smoothstep(.05,.8+.61*weather,wp.y);
      base*=1.-splatter*.15;
      if(concrete){
         vec2 sheets=xy/vec2(3.244,1.257);
         float formwork=clamp(sawFg(sheets.x,.0023)+sawFg(sheets.y,.005),0.,1.);
         base*=1.-formwork*.23;
         base*=.968+.067*hash(floor(sheets));
         // Form ties and local damp staining in the precast faces.
         vec2 studs=abs(fract(sheets*vec2(3.,2.)+.14)-.5)*vec2(1.08,.63);
         float tie=1.-smoothstep(.009,.017+fwidth(studs.y),length(studs));
         base*=1.-tie*.4*(1.-smoothstep(.009,.035,fwidth(studs.y)));
      }
   }else if(structural){
      float isPaint=max(max(base.r,base.b),base.g)-min(min(base.r,base.b),base.g);
      float enamel=smoothstep(.063,.185,isPaint)+.82*smoothstep(.63,.87,stockY(base));
      enamel=sat(enamel);
      metal=mix(.42,.031,enamel);rough=clamp(mix(.45,.574,enamel)+weather*.32+.52*(orm.g-.616),.305,.86);
      if(close>.001)n=bump(n,tc,.161*close);
      if(matID==2||matID==7){
         float strip=(abs(n.x)>abs(n.z)?wp.z:wp.x);
         float seam=strip*(matID==7?4.12:1.33);
         float fold=sawFg(seam,.009);
         base*=1.-.217*fold;
         float groove=(sin(seam*6.283185*4.))* (1.-smoothstep(.024,.157,fwidth(seam)));
         base*=1.+.048*groove;
         vec2 boltUV=(fract(vec2(seam,wp.y*.75)+.042)-.5)*vec2(.71,1.22);
         float fastener=1.-smoothstep(.009,.016+fwidth(boltUV.x),length(boltUV));
         base*=1.-fastener*.48*(1.-smoothstep(.01,.036,fwidth(boltUV.x)));
         base*=.964+.06*hash(vec2(floor(seam),floor(wp.y*.24)));
      }
   }
 }else if(matID==34){
   // Crease directions are modelled in the stretched sheeting. The thin top coat
   // picks up a streaky highlight along the weave without bleaching the pigment.
   vec2 sheet=xy*vec2(1.723,2.364);
   float coat=paintWear(sheet,5.62);
   float rub=texture2D(surfaceR,sheet*.286).g;
   float textile=(.55*grit(sheet*3.35)+.45*grit(sheet*.716));
   float grain=sin(sheet.y*371.)*sin(sheet.x*484.)*(1.-smoothstep(.001,.008,fwidth(sheet.y)));
   rough=clamp(.309+.17*(rub-.52)+.081*coat+.068*textile,.241,.486);
   base*=.988+.039*textile+.052*grain-.059*coat;
   n=normalize(n+vec3(textile*.041,grain*.024,.041*coat));
 }else if(matID==10||matID==11||matID==31||matID==32){
   float v=grit(xy*4.75);
   base*=1.+v*(matID==10?.28:.145);
   rough+=v*.18;
   if(matID==11){
      vec2 detail=xy*2.416+vec2(.077,-.051)*grit(xy*.91);
      float varnish=texture2D(surfaceR,detail).g;
      float folds=texture2D(surfaceA,xy*.47+vec2(.031,.017)).g-.333;
      float grain=texture2D(surfaceA,detail).g-.333;
      base*=1.+.61*grain+.37*folds+.17*grit(xy*11.);
      rough=clamp(.442+.368*(varnish-.646)+folds*.45+v*.14,.293,.657);
      n=bump(n,detail,.446*close);
      n=normalize(n+vec3(.22*folds,.17*grain,.165*grain));
      ao*=mix(.59,1.,smoothstep(.15,.756,objectPos.y));
   }
 }else if(matID==3){
   float dust=grit(xy*6.61);
   // Red mouldings scatter less blue than white trim. Keep the shoulder below clipping.
   float crimson=smoothstep(.118,.54,base.r-max(base.g,base.b));
   float blue=smoothstep(.157,.66,base.b-base.r);
   float luma=dot(base,vec3(.292,.536,.172));
   base=mix(base,vec3(luma),.061+crimson*.103+blue*.033);
   base*=vec3(1.-crimson*.048,1.-blue*.025,1.-blue*.028-crimson*.074);
   float seam=(1.-smoothstep(.001,.0041,abs(abs(objectPos.x)-.197)))*chairPadding;
   base*=1.-seam*.193;
   base*=1.+.071*close*dust;
   if(chairPadding>.5&&close>.025){
      vec2 cloth=objectPos.xy*vec2(12.65,11.3);
      float textureNap=.935+.18*texture2D(micro,cloth).g;
      base*=mix(1.,textureNap,close);
   }
   rough=clamp(.532+chairPadding*.108+dust*.168+.32*paintWear(xy*.77,5.1),.375,.765);
   vec2 mould=objectPos.xy;
   float strip=abs(mould.x);
   float u=abs(objectPos.y-.772);
   float footShade=smoothstep(.22,.671,objectPos.y);
   float grime=paintWear(mould*2.+wp.xz*.73,2.38);
   base*=.959+grime*.153+.056*footShade+.059*smoothstep(.76,.863,objectPos.y);
   float mark=max(0.,grime-.024);
   base=mix(base,vec3(.49,.438,.367),mark*.051*close);
   float ridge=smoothstep(.714,.754,mould.y)*(1.-smoothstep(.762,.799,mould.y));
   base*=1.-.054*ridge;
   float fold=1.-smoothstep(.0,.024,abs(objectPos.y-.613));
   ao*=.903+.097*footShade-.128*fold;
   n=normalize(n+vec3(.042*grime,.022*dust,.026*grime));
   // Concave moulded chair backs, satin edges and lowered indirect light at the hinge.
   float rim=smoothstep(.16,.219,abs(objectPos.x));
   n=normalize(n+vec3(sin(objectPos.x*3.3),.16*pow(sat(objectPos.y/.88),4.),0.)*close*.047);
   base*=1.+.027*rim;
 }else if(matID==14){
   // Nylon is braided on a shallow bias. Preserve the screen footprint of thin yarns.
   vec3 c=abs(n);
   vec2 t=c.y<min(c.x,c.z)?vec2(wp.y,wp.x-wp.z):c.x<c.z?vec2(wp.x,wp.y+wp.z):vec2(wp.z,wp.y+wp.x);
   float r=t.x*491.+t.y*282.;
   float fibre=(.52*sin(6.283*r)+.46*sin(6.283*(t.x*515.-t.y*303.)))*(1.-smoothstep(.081,.62,fwidth(r)));
   base*=.94+.115*fibre+.246*grit(xy*21.);
   rough=clamp(.73+fibre*.18,.45,.94);
   ao*=.918+.064*smoothstep(.006,.026,length(n.xz));
 }else if(matID==0){
   float microgrit=grit(xy*5.38);
   float dust=paintWear(xy*.776,9.);
   base*=1.+.145*microgrit+.284*dust;
   rough=clamp(.628+.22*microgrit+.217*dust,.387,.82);
 }else if(matID==6){
   base*=.972+.028*sin(12.*(xy.x+xy.y));
 }
 float lit=night>.999||diffuseSky>.5||dot(n,sun)<-.03?0.:sunMask(wp,n);
 vec2 lawnUV=vec2(.5+wp.x/82.,.5-wp.z/121.);
 vec4 season=vec4(.56);
 bool lawn=matID==12||pitchPaint||(wp.y<.032&&abs(wp.x)<40.99&&abs(wp.z)<60.48);
 if(lawn){
   season=texture2D(fieldLight,lawnUV);
   float visibility=mix(season.r,mix(season.g,season.b,dawn),dusk);
   float occlusion=shadowResolution>.5&&dist<4.35?smoothstep(1.3,4.35,dist):1.;
   float lawnSun=visibility*(1.-night)*(1.-diffuseSky);
   lit=mix(lit,mix(min(lit,lawnSun),lawnSun,occlusion),closedRoof);
 }
 float direct=sat(dot(n,sun));
 float hemi=sat(.49+.51*n.y);
 float tunnel=citySignature*(1.-smoothstep(1.88,2.48,abs(wp.z)))*(1.-smoothstep(2.94,3.81,wp.y))*smoothstep(39.2,45.,-wp.x);
 float skyAccess=1.-.52*cover;
 float topCover=smoothstep(17.,34.,wp.y)*float(radial>1.15);
 skyAccess*=1.-closedRoof*.24*topCover;
 if(outside&&wp.y<12.&&radial>2.4)skyAccess=mix(skyAccess,1.,.7);
 skyAccess*=1.-.63*tunnel;
 // Skylight stays cool in the shade. The grass returns green light to the soffit.
 vec3 indirect=mix(vec3(.217,.232,.248),vec3(.495,.562,.684),hemi);
 indirect=mix(indirect,vec3(.29,.324,.445)*(.78+.4*hemi),dusk);
 indirect+=vec3(.048,.085,.036)*sat(-n.y)*fascia;
 vec3 incident=indirect*skyAccess+lit*(.04+.96*direct)*mix(vec3(1.80,1.67,1.441),vec3(2.42,1.345,.62),dusk);
 vec4 bake=lightField;
 bool realBake=bake.r>0.003;
 float ambientOcc=realBake?bake.r:1.;
 if(realBake){
   float skyFraction=clamp(bake.g/max(.33,.48+.42*n.y),.0,1.);
   float access=mix(.025+.995*pow(skyFraction,1.06),1.,1.-closedRoof);
   float cavity=mix(.127,1.,smoothstep(.025,.961,ambientOcc));
   float terrain=smoothstep(.87,1.16,radial)*(1.-smoothstep(1.75,2.95,radial));
   float depth=1.-skyFraction;
   // Blue light reflected between seats, warm daylight on the concrete and green pitch bounce.
   vec3 returnLight=mix(vec3(.062,.076,.085),(vec3(.034,.043,.061)+seatTint*.053),terrain);
   returnLight*=.622+.225*hemi;
   returnLight+=vec3(.029,.034,.045)*terrain*max(.42,hemi);
   float daylight=mix(bake.b,bake.a,dusk)*(1.-.84*diffuseSky);
   vec3 reflected=mix(vec3(.92,.96,.84),vec3(1.27,.64,.28),dusk)*daylight*.33;
   reflected+=vec3(.018,.052,.014)*sat(-n.y)*fascia;
   vec3 newIndirect=(indirect*access+returnLight*depth+reflected*.85)*cavity;
   // Open stands return diffuse light onto the concrete next to the first row.
   // Keep occlusion inside stair risers and narrow reveals.
   float eave=smoothstep(8.,28.,wp.y)*smoothstep(.71,1.23,radial);
   float position=smoothstep(.77,1.12,radial)*(1.-smoothstep(1.86,2.56,radial));
   float inside=mix(returns.x,returns.y,eave);
   newIndirect*=mix(1.,inside,position*(1.-dusk*.73));
   float receiving=smoothstep(.22,.79,ambientOcc)*position;
   if((matID==8||matID==9||matID==13)&&!pitchPaint){
      newIndirect+=vec3(.093,.095,.093)*depth*receiving*(.389+.811*hemi);
      ao=mix(ao,max(ao,.638),receiving);
   }
   if(matID==13&&!pitchPaint){
      newIndirect+=vec3(.149,.153,.139)*(.33+.32*ambientOcc);
   }
   if(wp.y>9.&&matID!=12)newIndirect*=1.-.11*depth*cover;
   newIndirect+=indirect*(.059+.087*diffuseSky)*depth*ambientOcc;
   if(matID==6)newIndirect+=vec3(.091,.122,.14)*roofGlow;
   incident+=newIndirect-indirect*skyAccess;
   ao*=mix(.592,1.,sqrt(max(.0,ambientOcc)));
 }
 if(matID==44){
   incident=max(incident,indirect*vec3(.53,.51,.473));ao=max(ao,.771);
 }
 if(matID==43){
   incident=max(incident,indirect*.39);ao=max(ao,.78);
 }
 if(seat>.5){
   float foot=pow(sat(objectPos.y*1.38),.68);
   ao*=.32+.68*foot;
   incident+=(vec3(.009,.011,.018)+seatTint*.041)*foot*(.44+.56*bake.g)*ambientOcc;
   if(matID==3){
     float pale=smoothstep(.63,.893,min(base.r,min(base.g,base.b)));
     base*=mix(vec3(1.),vec3(1.016,1.004,.942),pale*sat(1.-night));
     float genuineShadow=realBake?1.-smoothstep(.04,.36,bake.g):.33;
     float beneath=genuineShadow*(1.-lit)*(1.-.71*diffuseSky)*(1.-.64*dusk);
     // Directional reflections fade in the deeply-shadowed seats behind the lens.
     incident*=1.-.249*beneath;
     float crown=smoothstep(.72,.85,objectPos.y);
     float flex=1.-smoothstep(.019,.043,abs(objectPos.y-.625));
     float crestGlint=smoothstep(.734,.846,objectPos.y)*pow(max(0.,1.-5.*abs(objectPos.x)),.6);
     ao*=1.-.131*flex;
     base*=1.+.065*crown+.029*crestGlint;
     incident*=.91+.22*foot;
     if(realBake)incident*=.863+.217*smoothstep(.037,.42,bake.g)+lit*.016;
   }
 }
 incident*=mix(vec3(1.),vec3(1.815,1.756,1.537),diffuseSky);
 if(matID==12){
   float skyFace=mix(.91,season.a,closedRoof);
   vec3 turfSky=mix(vec3(.327,.429,.526),vec3(.317,.331,.428),dusk);
   vec3 turfSun=mix(vec3(2.03,1.76,1.59),vec3(3.31,1.733,.676),dusk);
   float orientation=smoothstep(-.038,.038,sin(3.141593*(wp.x+pitchInfo.x)*6./pitchInfo.x))-.5;
   float reel=sat(1.-view.y)*orientation*dot(view,vec3(0.,0.,1.));
   float coat=1.+reel*.15+.044*sat(dot(-view,sun));
   turfSky*=mix(returns.z,1.,dusk);turfSun*=mix(returns.w,1.,dusk);
   incident=turfSky*(skyFace*1.03+.056)*(1.+1.524*diffuseSky)+lit*direct*turfSun*coat;
   float skyCut=1.-smoothstep(.71,1.34,radial);
   incident*=.876+.124*skyCut;
   float striation=sin((wp.x+wp.z*.0023)*13.5+2.*grit(wp.xz*.27));
   base*=mix(vec3(1.041,1.047,.994),vec3(1.112,1.094,.976),diffuseSky)*(1.+.009*striation*(1.-smoothstep(.1,.38,fwidth(wp.x))));
 }
 vec3 inward=normalize(vec3(-wp.x,.35,-wp.z)+vec3(.01,.02,.01));
 vec3 flood=normalize(inward+vec3(.0,1.78,.0));
 float matchLight=(.107+.96*sat(dot(n,flood))+.26*sat(dot(n,normalize(-inward+vec3(.0,1.4,.0)))));
 matchLight*=mix(1.,.79,cover);
 matchLight+=pow(max(0.,1.-radial),2.)*.255;
 float campus=smoothstep(1.43,2.22,radial)*smoothstep(.45,.99,length(wp.xz*vec2(.0101,.0081)));
 float apron=length(wp.xz*vec2(.0102,.0082));
 float lampWash=.082+.031*max(n.y,0.);
 float radius=abs(apron-1.111);
 float phi=atan(wp.x,wp.z)*7.639437;
 float lampU=abs(fract(phi)-.5);
 lampWash+=.717*exp(-sq(radius*10.81)-sq(lampU*2.69))*sat((20.-wp.y)*.074)*step(.89,apron);
 float northArea=citySignature*(1.-smoothstep(16.9,20.74,abs(wp.x)))*smoothstep(121.,130.,-wp.z)*(1.-smoothstep(185.,201.,-wp.z));
 float bays=length(vec2(abs(wp.x)-13.3,(fract((-wp.z-124.)/8.247)-.5)*8.247));
 lampWash+=northArea*(.19+.86*exp(-bays*bays*.053))*(1.-smoothstep(16.,26.,wp.y));
 float hotFront=1.-smoothstep(9.2,20.7,abs(wp.z));
 lampWash+=hotFront*.51*exp(-sq((abs(wp.x)-100.)*.073))*(1.-smoothstep(13.,23.,wp.y));
 vec3 evening=mix(vec3(.995,1.019,1.077)*matchLight,vec3(.64,.805,1.244)*lampWash,campus);
 if(wp.y>34.)evening*=.42;
 if(realBake)evening*=mix(.21,1.12,ambientOcc)*(.53+.47*smoothstep(.015,.247,bake.g));
 if(hasFlood>.5){
    vec4 power=photometric*photometric;
    vec3 emit=power.b*vec3(1.34,1.83,2.67)+power.a*vec3(2.3,1.42,.608);
    // Cooler direct illuminance from the aiming banks, plus a broad green return below the roof.
    vec3 directLamp=floodWhite.rgb*power.r*1.521;
    vec3 reflected=vec3(.203,.321,.145)*power.g;
    float localWeight=.65+.35*sat(ambientOcc);
    vec3 local=vec3(.037,.059,.103)*ambientOcc+emit*localWeight;
    vec3 match=directLamp+reflected+vec3(.039,.054,.096)*(.32+.68*ambientOcc);
    if(matID==3)match*=1.21;
    if(matID==7)match+=vec3(.024,.039,.058);
    match*=mix(1.,.60+.72*sat(dot(n,flood)),seat);
    float x=smoothstep(.94,1.085,apron)*smoothstep(1.42,1.97,radial);
    evening=mix(match,evening*.56+local*.64,x)+emit*(1.-.34*x);
    if(lawn){
      float intensity=texture2D(photometry,lawnUV).r;
      evening=floodWhite.rgb*(.139+1.33*intensity)*(.91+.09*hemi);
    }else if(matID==14||matID==4||pitchPaint){
      evening+=vec3(.448,.55,.692);
    }
    // Floodlights begin to contribute as daylight drops. Shelter and lamp orientation are baked.
    incident+=emit*(.117+.487*dusk)+dusk*(directLamp*.221+reflected*.31)*(1.-x);
    if(lawn)incident+=dusk*vec3(.059,.081,.119);
 }else{
    evening+=vec3(.024,.047,.076);
    if(matID==7)evening=vec3(.094,.164,.264);
 }
 incident=mix(incident,evening,night);
 incident+=tunnel*vec3(.545,.655,.958);
 #ifdef AISLE
 // A line-source approximation for each tunnel light, with a weak diffuse return off the walls.
 bool boxRoom=furnishedRoom>.5;
 bool tierRoom=furnishedRoom>1.5;
 vec3 lamps=boxRoom?vec3(.17,.154,.131):vec3(.135,.139,.144);
 float irradianceRoom=0.;
 for(int i=0;i<12;i++){
   if(i>=tubeCount)break;
   vec3 p=tubes[i].xyz-wp;
   float r2=dot(p,p)+.273;
   vec3 dir=p*inversesqrt(r2);
   float d=max(.01,dot(n,dir));
   float bounce=.117*exp(-.092*r2);
   float facing=(.42+.76*sat(dir.y))*(.19+.93*d);
   float cut=boxRoom?(1.-smoothstep(11.,28.,r2))*(1.-smoothstep(.024,.498,-p.y)):1.;
   float power=boxRoom?(tierRoom?1.861:1.311):1.;
   lamps+=tubeTints[i]*tubes[i].w*power*cut*(1.91*facing/r2+bounce);
   irradianceRoom+=tubes[i].w*cut/(.451+r2);
 }
 if(boxRoom){
    float bright=1.-.86*night;
    float openSide=tierRoom?max(.0,n.z):max(.0,dot(n,normalize(vec3(-wp.x,.31,-wp.z))));
    float access=.49+.51*sat(hemi+openSide);
    lamps+=vec3(.249,.281,.336)*bright*access;
    lamps*=1.+.18*sat(irradianceRoom);
    if(tierRoom)lamps+=vec3(.073,.057,.042)*(.4+.6*night);
    ao=max(ao,.74);
 }
 incident+=lamps*(1.16-.09*night);
 ao=max(ao,.633);
 #endif
 // Circular downlights follow the back wall and remain on during the day.
 if(eastSunsets>0&&abs(wp.x-eastBanks[0].x)<6.81&&abs(wp.y-eastBanks[0].y)<6.8){
    float intensity=0.;
    for(int i=0;i<12;++i){
       if(i>=eastSunsets)break;
       vec3 toward=eastBanks[i].xyz-wp;
       float r2=dot(toward,toward)+.056;
       vec3 dir=toward*inversesqrt(r2);
       float factor=smoothstep(.0,.92,dir.y);
       float beam=pow(factor,1.64)*(.13+.87*sat(dot(n,dir)));
       intensity+=eastBanks[i].w*(beam+.057)/(r2+.131);
    }
    incident+=eastWhite*intensity*mix(.658,2.521,night);
 }
 // Low-level colour from the active perimeter and mid-tier ribbon.
 if(abs(wp.x)<76.&&abs(wp.z)<95.){
    float f=abs(abs(wp.x)-40.76+2.78*sq(wp.z*.0186))+.066*max(0.,abs(wp.z)-51.);
    float g=abs(abs(wp.z)-61.15+1.95*sq(wp.x/34.45))+.21*max(0.,abs(wp.x)-34.);
    float splash=exp(-min(f,g)*.98-abs(wp.y-.48)*.911)*step(.01,wp.x+39.+step(16.5,abs(wp.z))*30.);
    incident+=pow(boardLight,vec3(1.6))*(.33+.54*night+.20*dusk)*splash;
    incident+=vec3(.023,.075,.127)*exp(-sq(wp.y-8.56)*.125)*(.41+night+dusk*.22)*smoothstep(1.19,1.54,radial);
 }
 incident+=northArea*(1.-smoothstep(12.,21.,wp.y))*(night+.48*dusk)*vec3(.227,.148,.076);
 if(matID==4||matID==5||matID==37){
    float dirt=paintWear(xy*.115,5.);
    vec2 sheets=floor((xy+vec2(.22,.14))/vec2(1.62,2.911));
    vec2 slope=vec2(hash(sheets),hash(sheets+17.))-.5;
    n=normalize(n+vec3(.016*slope.x,.0095*slope.y,.014*slope.x));
    base*=1.-.134*slope.y+dirt*.42;
    rough+=.12*dirt;
 }
 #ifdef GATE
   vec3 s=wp-gateOrigin;
   mat2 b=mat2(gateAxes.x,-gateAxes.y,-gateAxes.y,-gateAxes.x);
   vec3 p=vec3(b*s.xz,s.y).xzy;
   vec3 gN=vec3(b*n.xz,n.y).xzy;
   float pen=abs(p.x)-1.162;
   float inside=1.-smoothstep(-.005,.412,max(pen,max(-p.z,p.z-gateAxes.w)));
   float gLight=.091;
   float below=1.-smoothstep(1.889,2.122,p.y);
   if(inside>.002){
      for(int i=0;i<6;i++){
        vec3 o=vec3(.37*float(i%3-1),1.868,i<3?gateAxes.z+.278:gateAxes.w-.447);
        vec3 to=o-p;
        float d=dot(to,to)+.14;
        vec3 ray=to*inversesqrt(d);
        float k=sat(dot(gN,ray));
        gLight+=.326*(.101+k*(.472+.535*sat(ray.y)))/(.28+d);
      }
      float dist=length(vec2(.96-abs(p.x),p.z-gateAxes.z));
      gLight+=.043/(.054+dist*dist+sq(p.y-1.628));
      gLight+=.398*exp(-.96*p.z)*(1.-.761*night)*(.482+.48*max(-gN.z,gN.y));
   }
   float amount=inside*below;
   float ceiling=1.-smoothstep(1.928,2.107,p.y);
   vec3 litIndoor=(gLight+.076)*vec3(1.,.864,.692);
   incident+=litIndoor*amount+vec3(.048,.051,.059)*(.47+.81*night);
   ao=max(ao,.631+.217*amount);
 #endif
 #ifdef ROOM
   // Transform to the actual glazing line and evaluate the recessed and
   // pendant lights in that frame, with cool diffuse fill through the doors.
   vec3 suv=wp-roomOrigin;
   vec2 ra=roomRight.xy;
   mat2 ri=mat2(ra.x,-ra.y,-ra.y,-ra.x);
   vec3 rp=vec3(ri*suv.xz,suv.y).xzy;
   vec3 rn=vec3(ri*n.xz,n.y).xzy;
   vec3 rv=vec3(ri*view.xz,view.y).xzy;
   float W=roomWidth,H=roomRight.z,D=roomRight.w;
   float wt=1.-smoothstep(-.048,.188,max(max(abs(rp.x)-.5*W,abs(rp.y-.5*H)-.5*H),abs(rp.z-.5*D)-.5*D));
   vec3 warmSpec=vec3(0.);
   float spill=.29+.235*hemi;
   if(wt>.001){
     float k=0.;
     vec3 bulb=vec3(1.,.747,.432);
     for(int i=0;i<7;i++){
       bool pendant=i>=4;
       vec3 src=pendant?vec3(.192*W*float(i-5),H-.668,D*.488):
         vec3((i%2==0?-.31:.31)*W,H-.092,i<2?1.128:D-1.082);
       vec3 d=src-rp;
       float r2=dot(d,d)+.081;
       vec3 l=d*inversesqrt(r2);
       float cosine=sat(dot(l,rn));
       float aperture=sat(l.y);
       float flux=pendant?.733:1.349;
       float cone=pendant?.132+.868*aperture:.079+.921*aperture*aperture;
       k+=flux*(.026+.047/(.4+.44*r2)+cone*cosine/(.268+r2));
       float spec=pow(sat(dot(normalize(l+rv),rn)),mix(151.,8.,rough*rough));
       warmSpec+=bulb*(flux*cone*spec*(.21+metal+.291*(1.-rough))/(.47+r2));
     }
     float fl=max(0.,1.-rp.y*.425);
     float s=abs(rp.x)-W*.27;
     float foot=length(vec2(s,rp.z-D*.477));
     float underTable=mix(exp(-sq(foot/.44)),(1.-smoothstep(W*.299,W*.387,abs(rp.x)))*(1.-smoothstep(.344,.761,abs(rp.z-D*.488))),roomMeal);
     k*=1.-.831*underTable*(1.-smoothstep(.0,.764,rp.y));
     if(matID==30||matID==9)k*=.966-.22*exp(-sq((rp.z-D+.52)*7.))*fl;
     k+=2.58*exp(-sq((rp.y-1.081)*2.8)-sq((rp.z-D+.214)*2.79))*smoothstep(.14,.89,rn.y-rn.z);
     spill=k+.071+max(.0,-rn.z)*.125;
     incident+=vec3(.337,.429,.575)*wt*(1.-.87*night)*exp(-.51*max(0.,rp.z))*(.51+.49*max(-rn.z,rn.y));
     warmSpec*=wt;
   }
   incident=incident*mix(.93,.587,wt)+vec3(.939,.721,.463)*spill*(.86+.042*night);
   ao=max(ao,.621+.229*wt);
 #endif
 #ifdef AISLE
 ${Qf}
 // Fibrous recycled floor and satin wall paint under the linear LED displays.
 if(matID==10 && n.y>.82){
    float pile=grit(wp.xz*5.42)*.18+grit(wp.xz*68.)*.52+grit(wp.xz*26.)*.29;
    base*=1.+pile*.811;
    incident*=vec3(1.34,1.47,1.313)*(.916+.082*cos(wp.x*1.716+wp.z*1.56));
 }
 #endif
 float NoV=sat(dot(n,view));
 float fres=pow(1.-NoV,4.);
 float smoothness=1.-rough;
 vec3 h=normalize(view+sun);
 float gloss=pow(sat(dot(n,h)),max(5.,195.*smoothness*smoothness))*step(.05,direct);
 vec3 linearColor=pow(max(base,vec3(.0001)),vec3(2.18));
 #if defined(FOOTBALL) || defined(PODIUM)
    float openField=.184+.499*hemi+.248*max(0.,dot(n,normalize(vec3(-wp.x,.017,-wp.z))));
    vec3 bounceLight=vec3(.145,.199,.078)*(1.-hemi);
    vec3 ambientField=vec3(.826,.873,.943)*openField+bounceLight;
    float softLight=(1.-night)*(.88+.37*diffuseSky);
    float k=mix(1.,.26,dusk)*(1.-night)*(1.-diffuseSky);
    float oblique=pow(sat(dot(n,normalize(vec3(.27,.891,-.246)))),3.);
    incident=mix(incident,ambientField*softLight+vec3(1.291,1.237,1.093)*lit*direct*k,.743);
    incident+=vec3(.42,.51,.641)*night*(.17+hemi)+vec3(.13,.117,.113)*oblique;
    ao*=.841+.159*hemi;
 #endif
 #ifdef CABINET
    // These narrow coves pick up a broad band of skylight from the aisle behind.
    float gap=.27+.71*max(hemi*.81,ambientOcc);
    vec3 spill=mix(vec3(.324,.366,.391),vec3(.177,.186,.197),night)*gap;
    incident+=spill*(1.-.71*lit);ao=max(.721,ao);
 #endif
 linearColor*=incident*pow(ao,1.52);
 #ifdef ROOM
 linearColor+=warmSpec;
 #endif
 linearColor+=mix(vec3(1.07,1.05,.94),vec3(1.55,.84,.43),dusk)*(.189+metal*.69)*lit*gloss*(1.-night)*smoothness*(matID==12?.069:.54);
 if(metal>.05||matID==4||matID==5||matID==3||matID==11||matID==34||matID==40){
   vec3 R=reflect(-view,n);vec3 env=skySample(R,5.*rough);
   if(R.y<0.)env=mix(vec3(.071,.129,.182),env,.26);
   if(tunnel>.25){
     float h=.5+.5*tanh((R.y+.027)*8.);
     vec3 glassView=mix(vec3(.075,.144,.209),vec3(.27,.412,.625),h);
     float bars=pow(max(.0,cos(1.35*wp.x+2.2*R.x)),58.);
     env=mix(env,glassView+vec3(.48,.65,.78)*bars, tunnel);
   }
   env*=mix(1.-.57*cover,.27+.73*sqrt(bake.g),float(realBake));
   if(realBake)env*=.53+.47*bake.r;
   vec3 ref=pow(max(env,vec3(0)),vec3(2.16));
   if(probe>.5){
      vec3 sampleDir=probeDirection(R,wp);
      vec3 radiance=textureLod(reflection,sampleDir,clamp((rough*.866+rough*rough*.157)*probeMaxMip+.221,0.,probeMaxMip-1.)).rgb;
      vec3 adj=abs((wp-probeCentre)/probeHalf);
      float d=max(adj.x,max(adj.y,adj.z));
      float weight=mix(.201,.899,1.-smoothstep(.66,1.22,d));
      ref=mix(ref,radiance,weight);
   }
   #ifdef AISLE
      vec3 indoor=lamps*.23;
      for(int i=0;i<12;i++){
         if(i>=tubeCount)break;
         vec3 ray=tubes[i].xyz-wp;
         float beam=pow(sat(dot(normalize(ray),R)),21.+120.*(1.-rough));
         indoor+=tubeTints[i]*tubes[i].w*beam*3.6/(.51+.15*dot(ray,ray));
      }
      ref=mix(indoor,ref,probe*.278);
   #endif
   float w=matID==3?.031:matID==11?.056:matID==34?.059:matID==40?.017:rough<.21?.296:mix(.032,.252,metal);
   if(matID==11){
      // Broad clearcoat response from the skylight and a weaker grazing highlight on the side pads.
      float panel=smoothstep(.237,.819,R.x)*smoothstep(-.41,.183,R.y)*(1.-smoothstep(.53,.964,R.y));
      float rim=pow(sat(1.-dot(n,view)),3.81);
      vec3 resin=mix(vec3(.679,.783,.909),vec3(.698,.57,.415),dusk)*(.96-.51*night);
      float oc=smoothstep(.187,.832,objectPos.y);
      ref+=resin*(.82*panel+.414*rim)*oc;
      linearColor+=resin*(.0061+.009*oc)*(.45+.55*hemi)*ambientOcc*ao;
      linearColor+=linearColor*(.21+.138*hemi);
   }
   linearColor=mix(linearColor,ref,(w+fres*.375)*smoothness);
   if(matID==3){
      float glint=pow(sat(dot(R,normalize(vec3(-wp.x,54.-wp.y,-wp.z)))),12.);
      glint+=pow(sat(dot(R,normalize(vec3(-wp.x,14.-wp.y,-wp.z)))),18.)*.35;
      float gleam=.0205*glint*(.34+.66*close);
      linearColor+=gleam*vec3(.66,.78,.99)*ambientOcc*(.62+bake.g)*ao;
   }
   if(matID==52||matID==53||matID==54){
     float fac=(matID==52?.844:matID==53?.631:.065)+.386*fres;
     vec3 lower=vec3(.318,.237,.169)*(1.+.13*cos(R.y*92.9));
     vec3 hemiRoom=mix(lower,vec3(.182,.191,.211),smoothstep(-.27,.125,R.y));
     hemiRoom+=vec3(.712,.816,.97)*smoothstep(.276,.366,R.y)*(1.-smoothstep(.41,.529,R.y));
     vec3 reflected=mix(hemiRoom,ref,probe);
     linearColor=mix(linearColor,reflected*mix(vec3(1.),base,metal),min(.955,fac));
     #ifdef ROOM
       linearColor+=warmSpec*(matID==52?2.89:.257);
     #endif
     if(matID==53){
        float lip=pow(1.-abs(dot(view,n)),3.9);
        alpha=.182+.57*lip;
        linearColor*=.811+lip*1.57;
     }
   }
   if(matID==47||matID==51){
     // A thin-film coating reflects the local buildings and sky. Everything
     // behind the sheet is drawn separately, including the ceiling lights.
     bool tinted=matID==47;
     float skyVis=smoothstep(-.09,.161,R.y);
     vec3 skylight=captureRadiance(R,.45);
     vec3 reflected=mix(ref,skylight,skyVis*(.276+.37*(1.-probe)));
     vec3 coating=tinted?vec3(.077,.886,.629):vec3(.69,.865,1.);
     float edge=1.-smoothstep(.003,.031,.5-max(abs(st.x-.5),abs(st.y-.5)));
     float variation=.878+.187*hash(C.rb*169.);
     vec3 milky=pow(base,vec3(2.18))*(tinted?.441:.188);
     vec3 reflectedComponent=mix(.441,.917,fres)*reflected*coating*variation;
     vec3 dye=milky*(.41+.46*lit+.177*skyVis)*(1.-.81*night);
     #ifdef ROOM
       if(!tinted){dye*=.39;reflectedComponent=mix(ref,reflected,.081)*mix(.867,.69,night);}
     #endif
     float strength=(tinted?.54:.287)+.32*fres+.103*edge;
     #ifdef ROOM
       strength*=.761;
     #endif
     alpha=clamp(strength-.167*night-.084*dusk,.167,.92);
     linearColor=dye+reflectedComponent*(tinted?.78:.57)+vec3(.006,.017,.018)*(1.-.69*night);
   }
   if(matID==5||matID==37||matID==4){
     // View-dependent interior depth. Altitude reveals the lintel, sill, and the rear curtains.
     vec3 u=abs(n.x)>abs(n.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
     bool hospitality=matID==37;
     vec2 worldgrid=vec2(dot(wp,u)*.337,wp.y*.319);
     vec2 uv= hospitality?st:fract(worldgrid);
     vec2 cell= hospitality?floor(vec2(C.r,C.b)*255.+wp.y*.035):floor(worldgrid);
     float occ=hash(cell+vec2(17.7,.645));
     float on=smoothstep(.51,.61,occ);
     float cooler=hash(cell*1.517);
     vec2 depth=uv-.216*vec2(dot(view,u),view.y)/max(.262,dot(n,view));
     float curtainLeft=.11+.387*hash(cell.yx+.641);
     float curtainRight=1.-.192*hash(cell.xy-.941);
     float curtain=1.-smoothstep(curtainLeft-.017,curtainLeft,uv.x)+smoothstep(curtainRight-.05,curtainRight,uv.x);
     curtain*=step(.365,cooler);
     float fold=sin(uv.x*94.8+3.*uv.y);
     float dim=.95+.12*fold*(1.-smoothstep(.009,.056,fwidth(uv.x)));
     vec2 depths=abs(depth-.5);
     float internal=(1.-smoothstep(.451,.464,max(depths.x,depths.y)));
     float lampTop=(1.-smoothstep(.024,.032,abs(depth.y-.821)))*(1.-smoothstep(.211,.255,depths.x));
     float roof=1.-smoothstep(.897,.933,uv.y);
     vec3 room=mix(vec3(.215,.133,.083),vec3(.129,.105,.088),cooler);
     vec3 warmLight=mix(vec3(1.,.631,.3),vec3(1.,.873,.689),cooler);
     vec3 light=room*(.14+.78*internal)+warmLight*lampTop*.99;
     light=mix(light,warmLight*dim*.273,sat(curtain));
     light*=on*(.027+.482*dusk+1.06*night)*roof;
     float midring=(1.-smoothstep(83.,107.,length(wp.xz)))*smoothstep(18.5,24.,wp.y);
     light*=hospitality?1.:.48*(1.-.954*midring);
     if(matID==5&&wp.y>19.&&apron<1.04)light*=.065;
     float oldGlow=hospitality?.26:.102;
     linearColor+=light*(1.-.69*fres)+vec3(.007,.013,.018);
     linearColor+=vec3(.141,.15,.162)*curtain*dim*(1.-night)*oldGlow*(.22+ambientOcc);
   }
 }
 if(matID==48){
   vec3 metalTone=mix(vec3(.583,.426,.285),vec3(.76,.711,.638),fres);
   linearColor=linearColor*metalTone*.604+pow(base,vec3(2.22))*.09*incident;
 }
 if(matID==49)linearColor*=vec3(.812,.884,.874);
 if(matID==50){
   linearColor*=.719+.275*base;
   linearColor+=pow(base,vec3(2.3))*(.324+.372*dusk+1.72*night);
 }
 if(matID==45){
   float travel=pow(sat(dot(n,view)),6.);
   vec3 coating=mix(vec3(.009,.039,.065),vec3(.028,.007,.038),travel);
   linearColor=linearColor*.441+coating*(.66+.55*fres);
 }
 if(matID==6){
   float tr=.58+.29*sat(abs(dot(sun,n)))+.215*lit;
   float seam=sawFg(xy.x*1.04,.008)+sawFg(xy.y*.29,.004);
   vec3 textile=mix(vec3(.713,.764,.795)*tr*roofGlow,vec3(.098,.157,.234),night);
   linearColor=mix(linearColor,textile,.624)*(.86+.129*base+.46*paintWear(xy*.165,5.));
   linearColor*=1.-seam*.133;
   alpha=.735;
 }
 if(matID==4){
     float high=smoothstep(3.,7.,wp.y)*smoothstep(72.,108.,length(wp.xz));
     alpha=mix(.159+.22*fres,.679+.31*fres,high);
     linearColor=mix(linearColor,linearColor*1.41+vec3(.017,.073,.071)*(.79-.59*night),high);
 }
 if(glow>0.){
   vec3 unlit=pow(max(base,vec3(.0001)),vec3(2.2));
   linearColor=mix(linearColor,unlit*glow*(1.+night*.29),sat(glow+.13));
 }
 #ifdef PENNANT
   if(matID==28||matID==10){
     // Backscattering through dyed polyester. A soft head-on reflection follows
     // the pleats, and a denser stitch looks less luminous than single cloth.
     float eye=sat(dot(n,view));
     float mask=night>.97?0.:sunMask(wp+sun*.0074,faceforward(n,-sun,n));
     vec3 transmission=pow(base,vec3(1.927))*(.24+.51*mask*abs(dot(n,sun))*(1.-diffuseSky));
     float folds=pow(sat(dot(h,n)),15.)+.35*pow(sat(dot(h,n)),65.);
     float specular=folds*mask*.17+.064*pow(1.-eye,2.13);
     float detail=grit(st*213.)*.173+grit(st*677.)*.219+grit(st*1391.)*.14;
     linearColor=(linearColor+transmission*(1.-.72*night)*(.64+.37*hemi)+vec3(1.,.945,.833)*specular*(1.-.81*night))*(.98+detail+.056*sin(objectPos.z*277.));
   }
 #endif
 if(matID==14||pitchPaint)linearColor+=vec3(.066,.067,.062);
 if(matID==12){
   linearColor*=mix(vec3(.97,1.,.989),vec3(.963,.989,.97),night);
   float chalk=fieldPaint(wp.xz,pitchInfo.xy);
   float granules=.715+.153*grit(wp.xz*.826)+.26*grit(wp.xz*6.);
   linearColor=mix(linearColor,incident*vec3(.85,.89,.814)*granules,clamp(chalk,.0,1.));
 }
 if(damp>.001&&(matID==12||pitchPaint)){
    // Water films reduce diffuse return, increase grazing reflection, and catch the floodlight rails.
    vec3 reflection=reflect(-view,n);
    float height=sat(abs(view.y));
    float moisture=sat(.83+.72*grit(wp.xz*.35)+.223*grit(wp.xz*1.09))*damp;
    float blades=matID==12?1.:.39;
    float grazing=pow(1.-height,4.2);
    float vertical=smoothstep(-.027,.316,reflection.y);
    float lobe=pow(sat(dot(reflection,sun)),23.);
    float halfangle=pow(sat(dot(reflection,sun)),4.81);
    float nightRail=pow(1.-min(1.,abs(reflection.y-.405)),19.);
    float sparkle=sat(.67+grit(wp.xz*2.7)*2.23+.638*grit(wp.xz*31.));
    linearColor*=mix(vec3(1.),vec3(.672,.694,.724),moisture*blades);
    vec3 lights=mix(vec3(.921,1.,1.13),vec3(1.37,.72,.248),dusk);
    vec3 glints=lights*(lobe*.224+halfangle*.044)*lit*(1.-night);
    glints+=vec3(.786,.88,1.)*(.034*nightRail+.005)*night;
    vec3 skyReturn=mix(vec3(.029,.038,.049),vec3(.016,.024,.036),night);
    linearColor+=moisture*blades*(glints*(.23+.77*vertical)*(.35+.87*sparkle)+skyReturn*(.17+.346*vertical+.89*grazing));
 }
 #ifdef DISC
    // A small transmitted component around the very thin rolled edge.
    float rim=pow(1.-abs(dot(n,view)),3.2);
    vec3 reflected=reflect(-view,n);
    float lobe=pow(sat(dot(reflected,sun)),64.);
    float inner=1.-smoothstep(.024,.054,length(objectPos.xz));
    float top=smoothstep(.004,.056,objectPos.y);
    vec3 fluoro=pow(max(base,vec3(.01)),vec3(1.84));
    linearColor+=fluoro*(.456+.33*lit+.186*rim+.24*top)*(.76+.21*ambientOcc)*(1.-.316*inner);
    linearColor+=vec3(1.,1.,.984)*(.064*rim+.19*lit*lobe+.038*sat(reflected.y))*(.25+.75*top);
    linearColor*=.785+.216*top;
 #endif
 #ifdef FOOTBALL
    vec3 skyKey=reflect(-view,n);
    float above=smoothstep(.021,.574,skyKey.y);
    float horizon=exp(-sq((skyKey.y-.362)*8.4))*(.72+.28*sin(atan(skyKey.x,skyKey.z)*99.));
    float bank=pow(max(.0,dot(skyKey,normalize(vec3(.91,.221,.411)))),18.);
    float curve=pow(1.-abs(dot(view,n)),3.16);
    vec3 glancing=vec3(.889,.942,1.083)*(.052+.081*curve)*above;
    float keyLight=pow(sat(dot(skyKey,sun)),117.);
    glancing+=vec3(1.,.96,.949)*(.055*bank+.11*horizon*(.25+.842*night)+keyLight*(.36+.86*lit)*(1.-night)*(.9-.73*diffuseSky));
    linearColor+=glancing*ao*(1.-.82*rough);
 #endif
 #ifdef ROTOR
    // Glossy wet rubber and ribbed ABS. The grooves retain water below the nozzle lip.
    vec3 r=reflect(-view,n);
    float rotorRadius=length(objectPos.xz);
    float footing=smoothstep(.02,.12,objectPos.y);
    float wetSky=smoothstep(.24,.92,r.y);
    float bank=pow(max(0.,1.-abs(r.y-.462)),18.)*(.68+.32*cos(atan(r.x,r.z)*36.));
    float glint=pow(sat(dot(r,sun)),65.);
    float mould=grit(objectPos.xz*978.+objectPos.y*534.);
    float rock=smoothstep(.022,.064,rotorRadius)*(1.-metal*.74);
    linearColor*=.68+.39*footing+mould*.38;
    linearColor+=rock*(.007+.023*wetSky+.048*fres+.021*bank)*vec3(.76,.887,1.);
    linearColor+=vec3(.245,.305,.324)*glint*lit*(1.-diffuseSky)*(1.-night)*(1.+mould);
    linearColor+=vec3(.143,.203,.298)*bank*(.34+.66*night)*(.72+mould);
    linearColor*=.57+.43*smoothstep(.030,.043,rotorRadius)+.24*footing;
    float grooves=.46+.54*max(0.,dot(n,normalize(vec3(-.42,.25,.71))));
    linearColor+=pow(base,vec3(2.2))*footing*grooves*(.67-.41*night);
    linearColor+=vec3(.011,.015,.018)*wetSky*(.38+.61*grooves)*footing;
 #endif
 if(wp.y<.15&&n.y>.311&&dist<9.){
   #ifndef LOUNGE
   float foot=groundCover(wp);
   linearColor*=max(.18,1.-foot*(.903-.26*lit*(1.-night)));
   #endif
 }
 // The backs of the ceiling panels face the pitch. Darken their
 // reflected skylight when the reflected ray points into the bowl.
 float noSun=1.-lit*smoothstep(0.,.43,direct);
 float daylight=(1.-night)*(1.-.67*dusk);
 float undersideFacing=smoothstep(-.014,.387,-view.y)*smoothstep(2.1,11.,wp.y);
 if(roofPart>.5&&glow<.2&&matID!=6){
   float backlit=undersideFacing*noSun*smoothstep(.09,.56,.57-n.y);
   float shaded=mix(.91,deckOptics.x,backlit);
   vec3 finishTint=vec3(1.011,1.008,.98);
   linearColor*=mix(vec3(1.),finishTint*shaded,daylight);
   // Coloured bounce is strongest under the centre of a low metal cover.
   vec3 R=reflect(-view,n);
   float shine=exp(-sq((R.x*wp.y+wp.x*R.y)/36.)-sq((R.z*wp.y+wp.z*R.y)/52.))*sat(-R.y);
   linearColor+=vec3(.0027,.0078,.0019)*shine*daylight*backlit*(.45+metal);
 }
 if(matID==3){
    float clearFactor=lit*smoothstep(.025,.478,direct);
    float behind=smoothstep(.09,.776,dot(view,normalize(wp+vec3(0.,.01,0.))));
    float crown=smoothstep(.74,.897,objectPos.y);
    float margin=max(0.,.6-abs(dot(n,view)));
    float softShade=mix(deckOptics.y,1.,clearFactor);
    if(realBake)softShade*=mix(.688,1.19,smoothstep(.063,.415,bake.g));
    softShade*=1.-.378*behind*noSun;
    softShade*=mix(1.,deckOptics.z,clearFactor);
    softShade=mix(softShade,1.,(1.-smoothstep(.3,6.4,dist))*.413);
    linearColor*=mix(1.,softShade,daylight);
    // A skylight strip catches just the crown and the rounded lip of the
    // folding pan. Keep the fades smooth across the entire distance range.
    float broad=pow(sat(.5+.5*dot(normalize(reflect(-view,n)),normalize(vec3(-wp.x,39.,-wp.z)))),6.);
    float narrow=pow(sat(dot(reflect(-view,n),normalize(vec3(-wp.x,36.,-wp.z)))),31.);
    float spec=(.19+.81*(1.-chairPadding))*(.23+.77*bake.g)*(.3+.7*ambientOcc);
    linearColor+=vec3(.887,.927,.972)*daylight*spec*((.006+.032*crown+.033*margin)*broad+narrow*.092)*ao;
 }
 if(matID==15)linearColor*=floodWhite.rgb*(deckOptics.w+2.27*dusk+9.23*night);
 if(matID==17||matID==18)linearColor*=.86+.55*dusk+1.75*night;
 if(matID==19)linearColor*=.93;
 if(matID==19||matID==20)linearColor*=1.095+.171*night+.165*dusk;
 #ifdef LOUNGE
   linearColor+=lacquer*inRoom;
   if(matID==4&&inRoom>.01)alpha*=.661;
 #endif
 float fog=1.-exp(-max(0.,dist-26.)*(.000028+.000112*dusk+.000115*night));
 fog=max(fog,smoothstep(357.,1285.,dist)*mix(.702,.831,diffuseSky));
 float shine=pow(sat(dot(-view,sun)),6.);
 vec3 haze=mix(vec3(.57,.684,.80),vec3(.73,.596,.483)+vec3(1.26,.68,.308)*shine,dusk);
 haze=mix(haze,vec3(.031,.064,.119),night);
 linearColor=mix(linearColor,haze,fog);
 linearColor*=mix(vec3(.99,1.01,1.046),vec3(1.043,.988,.943),dusk);
 float whitepoint=air.z*(1.-night)*(1.-dusk*.89);
 linearColor*=vec3(1.+1.38*whitepoint,1.+.31*whitepoint,1.-1.26*whitepoint);
 if(matID==7&&wp.y>27.)linearColor*=.68;
 if(matID==36&&night>.5){vec2 fp=xy*vec2(.286,.357)+.082;
    vec2 f=abs(fract(fp)-vec2(.48,.55));float w=1.-smoothstep(.203,.237,max(f.x,f.y));
    linearColor+=vec3(.61,.315,.088)*w*step(.786,hash(floor(fp)));}
 linearColor=max(linearColor,vec3(.00001));
 if(hdr>.5){gl_FragColor=vec4(min(linearColor,vec3(27.)),alpha);return;}
 vec3 rgb=compressLight(linearColor);
 rgb=hue(rgb,1.016-.053*dusk);
 rgb+=vec3(hash(gl_FragCoord.xy)-.5)/292.;
 gl_FragColor=vec4(rgb,alpha);
}
`,dv={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.49],glass:[.126,.185,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.71,0,1,.17],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72],water:[.135,.38],bough:[.82],firebrick:[.911],mortar:[.965],optics:[.097,.687],perforated:[.398,.39],emerald:[.087,.19,.67],patinated:[.378,.65],granite:[.235,.192],channel:[.209,.112],glaze:[.076,.144,.292],chrome:[.139,.836],crystal:[.055,.428,.412],porcelain:[.191,.08],parquet:[.469],sash:[.793],slate:[.73]},ne=n=>({value:n});function t0(n,e,t={}){let i={};return(s,r=!1)=>{let a=r==="roof"?s+"_canopy":r==="cabinet"?s+"_cabinet":r==="pennant"?s+"_pennant":r==="gate"?s+"_egress":r==="suite"?s+"_room":r==="room"?s+"_alcove":r?s+"_passage":s;if(i[a])return i[a];let o=s==="matchBall",l=s==="matchPodium",c=cv.indexOf(s==="disc"?"base":o||l||s==="domprint"||s==="graphic"?"poster":s);if(c<0)throw Error("unknown surface "+s);let[h=.7,d=0,u=1,m=0]=o?[.43,0,1,0]:l?[.44,0,1,0]:s==="disc"?[.397,0,1,0]:s==="domprint"?[.69,0,1,0]:s==="graphic"?[.59,0,1,.11]:dv[s],v={wood:"oak",parquet:"oak",grass:"turf",bough:"bough",terrain:"terrain",urban:"wall",sash:"wall",slate:"steel",clinker:"ashlar",metal:"steel",perforated:"steel",patinated:"steel",granite:"stone",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"yard",brick:"ashlar",leather:"vinyl",firebrick:"wall",mortar:"stone",asphalt:"bitumen"}[s]||"stone",b=(s==="sash"||s==="slate"||s==="terrain")&&!!e.quarter,p=new Oe({name:s,vertexShader:hv,fragmentShader:s==="water"&&r==="river"?Nl+Bf:b?Nl+e0:uv,side:We,transparent:u<1,depthWrite:u>=1,forceSinglePass:!0,polygonOffset:["paint","sign","poster","crest","letters","graphic"].includes(s),polygonOffsetFactor:s==="paint"?-.38:-.075,polygonOffsetUnits:s==="paint"?-1.55:-1.19,defines:s==="disc"?{DISC:1}:o?{FOOTBALL:1}:l?{PODIUM:1}:r==="cabinet"?{CABINET:1}:r==="pennant"?{PENNANT:1}:r==="gate"?{GATE:1}:r==="room"?{AISLE:1,LOUNGE:1}:r==="suite"?{ROOM:1}:r&&r!=="roof"&&r!=="river"?{AISLE:1}:s==="number"?{TAG:1}:{},uniforms:{...n,...r==="room"?t:{},depthSun:n.solarAtlas,signMap:o||l?e.gameArt:s==="domprint"?e.premierMap:s==="graphic"?e.frontageMap:s==="grass"?n.activeStencil:e.signMap,matID:ne(c),finish:ne(new Te(h,d,u,m)),surfaceA:e[v],surfaceR:b?e.quarter:e[v+"R"]||e.stoneR,surfaceN:s==="terrain"?e.paving:e[v+"N"]||e.stoneN,seat:ne(s==="shell"?1:0),roofPart:ne(+(r==="roof"))}});return p.defaultAttributeValues.normal=[0,0,0],p.defaultAttributeValues.irradiance=[0,0,0,0],p.defaultAttributeValues.spotsLight=[0,0,0,0],p.defaultAttributeValues.uv=[0,0],i[a]=p,p}}function i0(n){let e=new Oe({uniforms:n,side:ii,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:Nl+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new nt(new qr(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var fv=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 rect;
 void main(){
  st=(uv-rect.xy)/rect.zw;
  wp=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`,pv=`
precision highp float;
varying vec2 st;
varying vec3 wp;
uniform sampler2D channel;
uniform float hdr,night,dusk,available;
void main(){
 vec2 p=clamp(st,.0,1.);
 vec3 rgb=texture2D(channel,p).rgb;
 float view=abs(normalize(cameraPosition-wp).x);
 float gammaFalloff=pow(view,.37);
 vec3 glass=vec3(.133,.161,.192)*(.63+.21*p.y+.17*sin((p.x+p.y)*6.33));
 vec2 pixels=p*vec2(1920.,1080.);
 float fine=1.-smoothstep(.31,1.12,max(fwidth(pixels.x),fwidth(pixels.y)));
 float grid=smoothstep(.02,.163,fract(pixels.x))*smoothstep(.0,.15,fract(pixels.y));
 vec3 image=mix(vec3(.065,.069,.086),rgb*vec3(.902,.965,1.)*(1.+.22*night),available);
 image*=1.+fine*(grid-.941)*.42;
 float vignette=dot(p-.5,p-.5);
 vec3 screen=mix(glass,image,gammaFalloff)*(1.-.21*vignette)+glass*(.181-.143*night);
 gl_FragColor=vec4(hdr>.5?pow(max(screen,vec3(.012)),vec3(2.17))*(1.15+night*.21):screen,1.);
}
`,Fl=class{constructor(e){this.w=e;let[t,i,s]=e.data.club.referee;this.mid=new F(t,s,-i),this.key="";let[r,a,o,l]=e.data.print[e.data.club.slug==="mci"?"screen":"score"],c=e.uniforms;this.form={rect:ne(new Te(r,1-a-l,o,l)),hdr:c.hdr,night:c.night,dusk:c.dusk,channel:ne(null),available:ne(0)},this.material=new Oe({name:"Touchline review",vertexShader:fv,fragmentShader:pv,uniforms:this.form,side:We}),this.camera=new Pt(32,16/9,.23,650)}update(){let e=this.w,t=e.camera,i=t.position,s=this.mid.distanceTo(i),r=e.data.club.pressScreens&&i.x<-61&&i.x>-82&&Math.abs(i.z)<16&&i.y>7&&i.y<18;if(!r&&(s>11||i.x<this.mid.x-.2))return;let a=[e.timeOfDay,e.roof,e.quality,e.observation?.getTime?.(),r].join("/");if(this.key===a)return;let{renderer:o,scene:l,uniforms:c}=e,d=e.quality==="low"||e.compact&&e.quality!=="high"?432:e.quality==="high"?896:688;this.target?.width!==d&&(this.target?.dispose(),this.target=new it(d,d*9/16,{generateMipmaps:!0,minFilter:mi,magFilter:rt}));let u=this.camera,m=e.data.club.length*.5,v=e.data.club.width*.5;u.position.set(-v*.831,15.54,-m*.49),u.lookAt(0,2.94,-m+6.12),r&&(u.position.set(-v*1.47,16.6,m*.28),u.lookAt(0,2.17,-m*.17)),u.updateMatrixWorld();let b=o.getRenderTarget(),p=c.hdr.value,f=c.autoEV.value,y=l.children.filter(S=>S.visible&&(S.material===this.material||S.userData?.outside||S.userData?.fixture||e.grass.levels.some(w=>w.o===S)||e.woodland.nodes.includes(S)));for(let S of y)S.visible=!1;try{c.hdr.value=0,c.autoEV.value=.2,o.setRenderTarget(this.target),o.clear(),o.render(l,u),this.form.channel.value=this.target.texture,this.form.available.value=1,this.key=a}finally{o.setRenderTarget(b),c.hdr.value=p,c.autoEV.value=f;for(let S of y)S.visible=!0}}};var mv=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,gv=`
uniform vec4 screenArea,crestArea,goArea,content;
uniform float hdr,exposure,night,dusk,showFeed;
uniform sampler2D atlas,feed,partners,slate,fixture;
uniform float domestic;
uniform float continental,rows,seconds;
varying vec2 st;
varying vec3 wp;
vec4 sampleTile(vec4 t,vec2 uv){
 return texture2D(atlas,t.xy+t.zw*clamp(uv,.004,.996));
}
void main(){
 vec2 uv=clamp(st,.0,1.);
 float id=content.x,age=content.w;
 float t=id*8.5+age;
 vec3 original=sampleTile(screenArea,uv).rgb;
 // A small sweep running over the blue presentation slate.
 original+=vec3(.094,.091,.053)*(1.-smoothstep(.041,.166,abs(uv.x+.2*uv.y-fract(t*.181)*2.+.26)));
 bool cup=continental>.5;
 float aspect=wp.y>17.?1.955:1.60;
 if(cup){
   vec2 pos=vec2((uv.x-.5)*max(1.,aspect/1.7778)+.5,(uv.y-.5)*max(1.,1.7778/aspect)+.5);
   original=texture2D(slate,clamp(pos,.001,.999)).rgb;
   float sweep=.5+.5*cos(seconds*.71+uv.x*4.318+uv.y*2.01);
   original+=vec3(.18,.067,.086)*sweep*(.14+.86*uv.x)*(1.-original.r);
 }
 if(domestic>.5){
   vec2 p=vec2(uv.x,.5+(uv.y-.5)*1.9394/aspect);
   original=texture2D(fixture,clamp(p,.001,.999)).rgb;
   original+=vec3(.027,.031,.052)*(.5+.5*cos(seconds*.634+uv.x*3.12-uv.y*1.1))*(1.-original.r);
 }
 float bar=.182;
 vec2 frame=vec2((uv.x-bar)/(1.-bar),uv.y);
 vec2 crop=(frame-.5)*vec2(min(1.,aspect/1.954),1.)+.5;
 vec3 image=texture2D(feed,clamp(crop,0.,1.)).rgb;
 vec3 left=mix(vec3(.034,.097,.19),vec3(.046,.186,.369),uv.y);
 vec2 co=(uv-vec2(bar*.5,.664))/vec2(.153,.299)+.5;
 vec4 badge=sampleTile(crestArea,co);
 left=mix(left,badge.rgb,badge.a*step(max(abs(co.x-.5),abs(co.y-.5)),.5));
 if(uv.y<.428&&uv.y>.26){
   vec2 go=vec2(uv.x/bar,(uv.y-.26)/.168);
   left=sampleTile(goArea,go).rgb;
 }
 if(cup){
   bool home=uv.y>.5;
   vec2 q=vec2(uv.x/bar,(uv.y-(home?.725:.275))/.374);
   q.x=(q.x-.5)*.212+(home?.229:.77);q.y+=.5;
   vec3 badges=texture2D(slate,clamp(q,.001,.999)).rgb;
   left=mix(vec3(.026,.148,.605),badges,smoothstep(.01,.088,min(q.y,1.-q.y)));
 }
 if(domestic>.5){
   bool home=uv.y>.5;
   vec2 q=vec2(uv.x/bar-.5,(uv.y-(home?.75:.25))/.42);
   q.x=q.x*.401+(home?.232:.764);q.y=q.y+.5;
   left=texture2D(fixture,clamp(q,.001,.999)).rgb;
 }
 float marker=1.-smoothstep(.001,.008,abs(uv.x-bar));
 vec3 live=mix(left,image,step(bar,uv.x))+vec3(.34,.62,.87)*marker;
 if(uv.y<.121&&uv.x>bar){
   vec2 p=vec2(fract(frame.x*1.56-age*.227),1.-(id+1.-min(.993,.005+8.16*uv.y))/rows);
   vec2 raw=vec2(frame.x*1.56,uv.y*.51);
   live=textureGrad(partners,p,dFdx(raw),dFdy(raw)).rgb;
 }
 float transition=mod(id,4.)<.1?smoothstep(1.22,2.31,age):mod(id,4.)>2.9?1.-smoothstep(7.34,8.5,age):1.;
 if(cup){
   transition=mod(id,3.)<.1?.0:smoothstep(.49,1.61,age)*(1.-smoothstep(7.48,8.48,age));
 }
 if(domestic>.5)transition=id==.0?.0:smoothstep(.38,1.62,age)*(1.-smoothstep(7.31,8.5,age));
 float cover=smoothstep(uv.x*.56,uv.x*.56+.44,transition);
 vec3 rgb=mix(original,live,showFeed*cover);
 // At full magnification the roughly 6 mm face resolves into light-emitting packages.
 vec2 led=uv*vec2(2496.,1276.);
 float size=max(fwidth(led.x),fwidth(led.y));
 float dotField=1.-smoothstep(.264,.481,length(fract(led)-.5));
 rgb*=mix(.41+dotField*1.12,1.,smoothstep(.184,1.31,size));
 float reflectance=1.-abs(dot(normalize(cameraPosition-wp),normalize(cross(dFdx(wp),dFdy(wp)))));
 rgb*=1.-reflectance*.226;
 vec3 source=pow(max(rgb,.0001),vec3(2.2))*(1.17+.24*dusk+.42*night);
 gl_FragColor=vec4(hdr>.5?source:rgb*exp2(exposure*.45455),1.);
}
`,kl=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,o,l]=e.data.print[s];return ne(new Te(r,1-a-l,o,l))},i=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:i.signMap,partners:e.boards.panel,slate:i.matchMap,fixture:i.fixtureMap,domestic:e.boards.domesticFlag,continental:e.boards.continental,rows:e.boards.rows,seconds:e.boards.clock,feed:ne(null),showFeed:ne(0),hdr:i.hdr,exposure:i.exposure,night:i.night,dusk:i.dusk,content:e.boards.rings[0].content},this.material=new Oe({uniforms:this.form,name:"Corner video wall",vertexShader:mv,fragmentShader:gv,side:We}),this.camera=new Pt(36,1.6,.31,1096),this.targets=[new F(52.66,23.36,-78.62),new F(-52.66,23.36,-78.62),new F(52.66,23.36,78.62),new F(-115.184,10.209,-9.418),new F(-115.184,10.209,9.418),new F(-56.735,1.493,-10.16),new F(-56.735,1.493,10.16)],this.center=new F}update(){let e=this.w,t=e.camera,i=this.form,{renderer:s,scene:r,quality:a,compact:o}=e,l=a==="high",c=a==="low"||o&&!l,h=t.position,d=i.content.value.x,u=i.content.value.w,m=d*8.5+u,v=t.projectionMatrix.elements[5]*e.canvas.height,b=0;for(let _ of this.targets){if(_.x<-108!=(h.x<-95&&h.y<45))continue;let R=_.y<2;if(R&&(h.y>3.6||h.x<-65||h.x>-52||h.z*_.z<0))continue;let A=this.center.copy(_).project(t),I=(R?.869:_.x<-108?3.3:7.98)/Math.max(.31,_.distanceTo(h));Math.abs(A.x)>1+I||Math.abs(A.y)>1+I||A.z>1||A.z<-1||(b=Math.max(b,v*I))}if(i.showFeed.value=+(this.active&&!!this.target),e.boards.domestic&&(d===0||u<.35)||e.boards.match&&(d%3===0||u<.444)||!this.active||b<12||h.y>74||e.inMotion||d%4===0&&u<1.21)return;let p=l?960:c?320:640,f=[d,e.boards.match,e.boards.domestic,e.timeOfDay,e.roof,p,e.boards.layoutMode.value].join("/");if(f===this.key&&Math.abs(this.last-m)<(c?1.08:b>324?.11:b>128?.2:.43))return;this.target?.width!==p&&(this.target?.dispose(),this.target=new it(p,p*.625,{generateMipmaps:!0,minFilter:mi,magFilter:rt}));let y=this.camera,S=d%4,w=u/8.5;S===0&&(y.position.set(-68.7,30.95,0),y.lookAt(6,3,-11+w*16),y.fov=33),S===1&&(y.position.set(-3.65,20.23,91.02),y.lookAt(3-9*w,7,0),y.fov=41-w*9),S===2&&(y.position.set(34.12,1.87,-49.3),y.lookAt(-12.6,6,7+w*16.1),y.fov=46),S===3&&(y.position.set(-43+w*24,3.68,57.5),y.lookAt(5,6,-3),y.fov=37+w*7),y.updateProjectionMatrix(),y.updateMatrixWorld();let M=s.getRenderTarget(),x=i.hdr.value,g=r.children.filter(_=>_.visible&&(_.material===this.material||_.userData?.outside||e.ext.includes(_)&&_.userData.group!=="Cladding"||e.woodland.nodes.includes(_)||e.grass.levels.some(R=>R.o===_)));for(let _ of g)_.visible=!1;try{i.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,y)}finally{s.setRenderTarget(M),i.hdr.value=x;for(let _ of g)_.visible=!0}i.feed.value=this.target.texture,i.showFeed.value=1,this.last=m,this.key=f,this.takes++}};var vv=`
attribute vec4 tint;
varying vec4 C;
varying vec3 wp,norm;
varying vec2 st;
varying float height;
uniform float clockTime;
void main(){
 vec4 a=instanceMatrix*vec4(position,1.);
 C=tint;
 C.rgb*=instanceColor;
 st=uv;
 height=position.y;
 norm=normalize(mat3(instanceMatrix)*(position-vec3(0.,4.44,0.)));
 #ifdef LEAVES
 float offset=.25*instanceMatrix[3].x-.17*instanceMatrix[3].z;
 float w=sin(clockTime*1.16+offset)+.24*sin(clockTime*1.77+a.z*1.25);
 float flutter=.00351*sin(a.x*19.11+a.z*7.17+clockTime*4.31);
 a.x+=(w*height*height*.00063+flutter)*smoothstep(3.22,7.8,height);
 a.z+=.0032*w*height;
 #endif
 wp=a.xyz;
 gl_Position=projectionMatrix*viewMatrix*a;
}`,xv=`
varying vec4 C;
varying vec3 wp,norm;
varying vec2 st;
varying float height;
uniform sampler2D leafMap,depthSun,woodland;
uniform vec3 sun;
uniform float night,dusk,dawn,diffuseSky,hdr,exposure,sunSize;
uniform mat4 sunMatrix;
void main(){
 vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
 vec3 V=cameraPosition-wp;
 float dist=length(V);
 V/=max(.001,dist);
 vec3 hue=C.rgb;
 float edge=1.;
 float transparency=0.;
 vec3 normal=N;
 #ifdef LEAVES
 vec4 sampleColor=texture2D(leafMap,st);
 float cutoff=mix(.46,.21,smoothstep(45.,230.,dist));
 if(sampleColor.a<cutoff)discard;
 hue*=sampleColor.rgb*vec3(1.163,1.162,1.143);
 normal=normalize(norm+.34*N+vec3(.0,.083,.0));
 float k=dot(-V,sun);
 transparency=.27*max(.0,-dot(N,sun))+.53*pow(max(0.,k),4.);
 #else
 vec2 tile=vec2((abs(N.x)>abs(N.z)?wp.z:wp.x),wp.y*.62);
 hue*=texture2D(woodland,tile).rgb*vec3(.91,.90,.883);
 #endif
 vec3 uv=(sunMatrix*vec4(wp+.05*N,1.)).xyz*.5+.5;
 float available=1.;
 if(min(uv.x,uv.y)>.002&&max(uv.x,uv.y)<.998){
   available=.0;
   for(int i=0;i<5;i++){
     float a=float(i)*2.39996323;
     vec2 s=uv.xy+vec2(cos(a),sin(a))*sqrt(float(i))*1.16/sunSize;
     available+=.2*step(uv.z-.00032,texture2D(depthSun,s).r);
   }
 }
 float direct=max(.0,dot(normal,sun)*.71+.29);
 vec3 sky=vec3(.403,.455,.529)*(.39+.77*max(0.,normal.y*.64+.49))*(.57+.51*smoothstep(1.74,7.38,height));
 float exteriorExposure=smoothstep(118.,133.,abs(wp.x))*smoothstep(111.,128.,abs(wp.z));
 if(abs(wp.x)<18.&&wp.z< -120.&&wp.z> -194.)sky*=.54;
 vec3 incident=mix(sky,sky*vec3(.75,.643,.51),dusk)*(1.+.73*diffuseSky);
 incident+=available*(1.-diffuseSky)*mix(vec3(1.36,1.12,.811),vec3(2.03,1.14,.462),dusk)*(direct+transparency);
 vec3 nightLight=vec3(.028,.042,.077)*(.32+.68*max(.0,normal.y));
 nightLight+=(abs(wp.x)<20.&&wp.z< -120.&&wp.z> -193.)?vec3(.342,.244,.161):vec3(.062,.075,.109)*(1.-smoothstep(125.,172.,length(wp.xz)));
 vec3 radiance=pow(hue,vec3(2.2))*mix(incident,nightLight,night)*C.a;
 vec3 air=mix(mix(vec3(.57,.684,.80),vec3(.73,.596,.483),dusk),vec3(.031,.064,.119),night);
 float fog=max(smoothstep(180.,990.,dist)*.80,1.-exp(-max(0.,dist-26.)*(.000037+.000112*dusk+.000115*night)));
 radiance=mix(radiance,air,fog);
 vec3 x=max(vec3(.000001),radiance*exp2(exposure));
 vec3 ldr=pow(min(x,vec3(.49))+.51*(1.-exp(-max(vec3(0.),x-.49)*1.94)),vec3(.454545));
 gl_FragColor=vec4(hdr>.5?radiance:ldr,1.);
}`;function n0(n,e){n.count=e.length,n.visible=e.length>0;for(let t=0;t<n.count;t++){let i=e[t];n.setMatrixAt(t,i.matrix),n.setColorAt(t,i.tone)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}var Ul=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new F(0,7e3,0),this.outside=!1;let t=e.data.trees||[],i=t.length,s=new li;this.instances=t.map(([r,a,o,l,c,h,d,u,m])=>(s.position.set(r,o,-a),s.rotation.y=l,s.scale.set(c,d,h),s.updateMatrix(),{x:r,y:o,z:-a,matrix:s.matrix.clone(),tone:new Ye().setRGB(u,m,.79+.21*m)}));for(let{group:r,material:a,geometry:o}of e.data.geos)if(r.startsWith("Tree_L")){let l=+r.slice(-1),c=a==="leaves",h=new Oe({name:a,side:We,defines:c?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:vv,fragmentShader:xv}),d=new Yi(o,h,i);if(d.name=r+" "+a,d.frustumCulled=!1,d.instanceMatrix.setUsage(gi),d.instanceColor=new St(new Float32Array(3*i),3),d.userData.lvl=l,d.visible=!1,this.nodes.push(d),e.scene.add(d),l===1){let u=new $i({side:We,depthPacking:aa,...c?{map:e.maps.leafMap.value,alphaTest:.39}:{}});u.colorWrite=!0;let m=new Yi(o,u,i);n0(m,this.instances.filter(v=>Math.abs(v.x)<282&&Math.abs(v.z)<280)),m.frustumCulled=!1,m.visible=!1,this.shadows.push(m),e.scene.add(m)}}}setView(e,t,i=!1){let s=this.world;if(!t){this.outside=!1;for(let d of this.nodes)d.visible=!1;return}if(!i&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,o=(r?36:a?10:21)**2,l=(r?136:a?61:96)**2,c=(a?596:1044)**2,h=[[],[],[]];for(let d of this.instances){let u=(d.x-e.x)**2+(d.y+4-e.y)**2+(d.z-e.z)**2;u<c&&h[u<o?0:u<l?1:2].push(d)}for(let d of this.nodes)n0(d,h[d.userData.lvl])}drawShadows(e){let{renderer:t,scene:i}=this.world;i.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of i.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(i,e),t.autoClear=s}};var s0=["oak","ashlar","vinyl","bitumen","yard"].flatMap(n=>[n,n+"N",n+"R"]).concat(["steelR","wallR","stoneR","wearR"]),r0={mci:[.923,1.077,.813,.099],mun:[.993,1.003,.935,.088],liv:[1.372,1.109,1.307,.195],ars:[1.102,1.051,1.018,.147],bha:[.969,.971,.989,.197],nfo:[1.29,1.03,1.337,.243],new:[.938,.892,.784,.145],cry:[1.306,1.182,1.747,.27],eve:[.996,.899,.709,.154],avl:[1.189,.988,.976,.106],bre:[.958,.967,.854,.136],che:[1.089,1.046,.77,.224],cov:[1.052,1.127,.754,.192],ful:[.991,.965,.993,.204],ips:[1.084,.911,.826,.009],lee:[1.039,1.022,.733,.125],hul:[1.073,1.151,.715,.236],bou:[1.166,1.015,.79,.174],sun:[.962,.955,.784,.035],tot:[1.051,1.077,1.343,.163]},ct=(n,e,t)=>new F(n,e,t);function a0(){return Object.fromEntries(Object.entries({gateOrigin:ct(0,-410,0),gateAxes:new Te(1,0,.31,3.47),roomOrigin:ct(0,-200,0),roomRight:new Te(1,0,1,1),roomWidth:0,roomMeal:0,closeDepth:null,closeMatrix:new Be,shadowPitch:0,shadowResolution:0,probeHalf:ct(61,28,79),probeCentre:ct(0,17,0),probeMaxMip:8}).map(([n,e])=>[n,{value:e}]))}function yv(n,e){let{x:t,y:i,z:s}=e,r=Math.abs(t),a=Math.abs(s),{width:o,length:l,slug:c}=n.data.club;if(n.dining){let{center:f,half:y,plane:S,id:w,height:M,away:x,depth:g}=n.dining,_=S.clone().addScaledVector(x,g*.518);return _.y+=Math.min(M-.49,1.468),["loungeBox"+w,_,f,y]}let h=n.uniforms.gateOrigin.value;if(h.distanceToSquared(e)<23){let f=n.uniforms.gateAxes.value,y=f.w*.5,S=h.clone().add(ct(-f.y*y,.716,-f.x*y));return["gate"+S.x.toFixed(2)+"_"+S.z.toFixed(2),S.clone().add(ct(0,.443,0)),S,ct(Math.abs(f.x)*.977+Math.abs(f.y)*y,1.312,Math.abs(f.x)*y+Math.abs(f.y)*.977)]}let d=n.uniforms.roomOrigin.value,u=n.uniforms.roomRight.value;if(n.uniforms.roomWidth.value>0){let f=u.x,y=u.y,S=n.uniforms.roomWidth.value*.5,w=u.z*.5,M=u.w*.5,x=d.clone().add(ct(-y*M,w,-f*M));if(x.distanceToSquared(e)<(S+2)*(S+2)&&Math.abs(e.y-x.y)<w+.41){let g=ct(Math.abs(f)*S+Math.abs(y)*M,w,Math.abs(f)*M+Math.abs(y)*S),_=x.clone();return _.y=d.y+Math.min(1.455,2*w-.447),["suite"+x.x.toFixed(2)+"_"+x.z.toFixed(2),_,x,g]}}let m=n.data.spots.walkout?.eye,v=m?.distanceTo(e);if(c==="mci"&&i<3.49&&t<-52.65&&t>-65&&s<-2.03&&s>-10.68)return["lounge",ct(-60.1,1.55,-5.88),ct(-58.73,1.55,-6.31),ct(5.72,1.594,4.31)];if(v<6.8||i<4&&r>o*.5+4&&r<o*.5+34&&a<2.15){let f=v<9?m:e,y=a<4?ct(10,1.68,2.31):ct(4.95,2,5.14);return["walkout",f.clone(),f.clone(),y]}if(i<6.9&&t<-o*.5+2.2&&t>-o*.5-18.9&&a<23){let f=ct(-o*.5-1.04,1.63,Math.sign(s)*9.1);return["box"+Math.sign(s),f,f.clone().add(ct(1,1,0)),ct(10,3.6,9.3)]}if(i<4.5&&Math.abs(a-l*.5)<9.2&&r<23){let f=ct(0,1.53,Math.sign(s)*(l*.5-1.22));return["goal"+Math.sign(s),f,f.clone().add(ct(0,3,0)),ct(26,4.69,10)]}if(i>62||r<46&&a<64&&i<23)return["pitch",ct(0,6.63,0),ct(0,16,0),ct(64,16.24,81)];if(r<94&&a<115&&i<39&&i>=2.02){let f=Math.round(Math.atan2(s,t)*4/Math.PI),y=i<12?0:i<21?1:2,S=e.clone(),w=S.clone().addScaledVector(ct(-t,0,-s).normalize(),3.8);return["seats"+f+"-"+y,S,w,ct(27,10.42,28)]}if(e.lengthSq()>125e3)return["sky",ct(0,67,0),ct(0,48,0),ct(175,49,205)];let b=e.clone();return[[Math.floor((t+8)/17),Math.floor((s+8)/17),Math.floor((i+6)/19)].join("_"),b,b.clone().add(ct(0,8,0)),ct(29,21,29)]}function o0(n){let{renderer:e,scene:t,uniforms:i}=n,s,r,a,o=null,l=ct(1e4,1e4,1e4),c=0,h=new ci(-10,10,10,-10,.22,230.22),d=new $i({side:We});d.colorWrite=!1,n.refreshProbe=()=>{i.probe.value=0,i.shadowResolution.value=0,l.setScalar(1e4),o=null};function u(v,b,p){if(a?.width!==b){a?.dispose();let g=new Xt(b,b,kt);g.minFilter=g.magFilter=Ve,a=new it(b,b,{depthTexture:g,depthBuffer:!0,minFilter:Ve,magFilter:Ve,generateMipmaps:!1})}let f=h,y=i.sun.value;f.left=f.bottom=-p/2,f.right=f.top=p/2,f.updateProjectionMatrix(),f.position.copy(v).addScaledVector(y,159),f.lookAt(v);let S=p/b;for(let g of[ct(1,0,0),ct(0,1,0)]){g.applyQuaternion(f.quaternion);let _=f.position.dot(g);f.position.addScaledVector(g,Math.round(_/S)*S-_)}f.updateMatrixWorld(!0);let w=t.children.map(g=>g.visible),M=e.getRenderTarget(),x=t.overrideMaterial;try{for(let g of t.children){let _=g.userData;_.fixture?g.visible=g.visible&&g.count>0&&!/ • (sign|warm|strip|glass|emerald|glaze|poly|led)$/.test(g.name):_.lvl!==void 0?g.visible=g.count>0&&_.lvl!==2&&_.lvl<=4&&!g.name.includes("number"):g.visible=!!_.group&&(!_.event||g.visible)&&(!_.skipShadow||_.style==="net")&&(n.roof||!n.masts.includes(g))}t.overrideMaterial=d,e.setRenderTarget(a),e.clear(),e.render(t,f),n.woodland.outside&&n.woodland.drawShadows(f)}finally{t.children.forEach((g,_)=>g.visible=w[_]),t.overrideMaterial=x,e.setRenderTarget(M)}i.closeMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),i.closeDepth.value=a.depthTexture,i.shadowResolution.value=b,i.shadowPitch.value=S,l.copy(v),c=p}function m([v,b,p,f],y){s?.width!==y&&(s?.dispose(),s=new vs(y,{generateMipmaps:!0,minFilter:mi,type:n.lens.hdr?Vt:Yt,magFilter:rt,depthBuffer:!0}),r=new qn(.165,1350,s));let S=t.children.filter(x=>x.visible&&(x.name.includes("ryegrass")||x.name.includes("lens bloom")));S.forEach(x=>x.visible=!1),r.position.copy(b),i.reflectOrigin.value.copy(b),i.probe.value=0,i.reflection.value=null;let w=i.hdr.value,M=i.shadowResolution.value;i.hdr.value=1,i.shadowResolution.value=0;try{r.update(e,t)}finally{i.hdr.value=w,i.shadowResolution.value=M,S.forEach(x=>x.visible=!0)}i.reflection.value=s.texture,i.probeHalf.value.copy(f),i.probeCentre.value.copy(p),i.probeMaxMip.value=Math.log2(y),i.probe.value=1,o=v}n.nearPass=v=>{if(n.data.club.gates){let w=169,M=null;for(let x of n.data.club.gates){let g=(x[0]-v.x)**2+(x[1]+v.z)**2+(x[2]+.911-v.y)**2;g<w&&(w=g,M=x)}if(M){let[x,g,_,R,A,I]=M;i.gateOrigin.value.set(x,_,-g),i.gateAxes.value.set(Math.cos(R),Math.sin(R),A,I)}else i.gateOrigin.value.set(0,-410,0)}if(n.quality==="low"||n.compact&&n.quality!=="high"){i.probe.value=0,i.shadowResolution.value=0;return}let b=n.quality==="high",p=n.macro&&n.macro<.9,f=p?3.72:n.macro?8.1:v.y<4.02?15:24,y=v.distanceToSquared(l)/(f*f);n.timeOfDay==="night"||n.timeOfDay==="cloud"||v.y>66||v.lengthSq()>84e3?i.shadowResolution.value=0:!n.inMotion&&(y>.0244||c!==f)?u(v,b?3072:p?1536:2048,f):y>.173?i.shadowResolution.value=0:a&&(i.shadowResolution.value=a.width);let S=yv(n,v);o!==S[0]?(i.probe.value=0,n.inMotion||m(S,b?256:128)):i.probe.value=1},n.disposeProbe=()=>{s?.dispose(),a?.dispose(),d.dispose()}}var Wh=[{id:"abu",title:"赛前 · Experience Abu Dhabi",bg:"#0051c5",accent:"#15baf7",count:25,speed:1.04},{id:"ohana",title:"热身 · Yas Residences",bg:"#525660",accent:"#a6cde3",count:19,speed:-.73},{id:"mo",title:"环屏 · Mandarin Oriental",bg:"#032939",accent:"#ffffff",count:27,speed:.97},{id:"goal",title:"进球 · GOAL",bg:"#002675",accent:"#14c1dd",count:26,speed:-1.1}];var l0=`
mat2 spin(float a){
 float s=sin(a),c=cos(a);
 return mat2(c,s,-s,c);
}
vec3 panelBall(vec3 rgb,vec2 v,float clock){
 float r=dot(v,v);
 float aa=min(.21,.012+fwidth(r)*.48);
 vec3 n=vec3(v,sqrt(max(.0,1.-r)));
 vec3 obj=n;
 obj.xy=spin(-.26)*obj.xy;
 obj.xz=spin(clock*1.82)*obj.xz;
 obj.yz=spin(.81+clock*.28)*obj.yz;
 obj=abs(obj);
 const float phi=1.61803399;
 vec3 a=obj+obj.yzx*phi;
 vec3 b=obj*phi+obj.yzx/phi;
 float pentagon=max(max(a.x,a.y),a.z)*.644504;
 float opp=obj.x+obj.y+obj.z;
 float hexagon=max(max(b.x,b.y),max(b.z,opp))*.726543;
 float edge=pentagon-hexagon;
 float h=(opp-max(max(b.x,b.y),b.z))*.726543;
 float blur=min(.021,.001+fwidth(edge)*.65);
 float ink=smoothstep(-blur,blur,edge);
 float seam=1.-smoothstep(.0005,.004+blur,min(abs(edge),max(abs(h),edge)));
 vec3 skin=mix(vec3(.957,.977,1.),vec3(.053,.067,.088),ink);
 vec3 lamp=normalize(vec3(-.44,.53,.78));
 float lambert=max(.0,dot(n,lamp));
 skin*=.44+.579*lambert;
 skin*=1.-.48*seam;
 skin+=vec3(.33)*pow(max(.0,dot(n,normalize(lamp+vec3(0.,0.,1.)))),20.);
 skin+=vec3(.08,.092,.145)*pow(1.-n.z,4.);
 return mix(rgb,skin,1.-smoothstep(.93-aa,1.+aa,r));
}
vec3 supplierBand(vec3 color,float x,float y,float t){
 vec2 v=vec2((fract(x)-.93408)*8.,y-.5);
 float tail=sin(x*3.4-t*1.43);
 float arc=.029+.125*tail+.034*sin(14.*x-t*2.04);
 vec3 light=mix(vec3(.077,.296,.902),vec3(.999,.019,.377),.5+.5*cos(5.*x-.86*t));
 float width=.115+.085*cos(x*3.81+t*2.);
 float ray=exp2(-2.84*abs(y-arc)/width);
 float crown=exp2(-4.39*abs(y-arc-.055));
 vec3 dark=vec3(.066,.063,.148)+light*(.38*crown+.55*ray);
 dark+=light*exp2(-49.*abs(y-arc-.06))*.671;
 dark+=.185*light*exp2(-26.*abs(y-arc-.11));
 // Keep the stationary wordmark and text. Replace the still ball at the right.
 float keep=smoothstep(.427,.871,color.g);
 if(channel!=5)keep*=1.-step(.892,fract(x));
 vec3 final=mix(dark,vec3(.964,.978,1.),keep);
 return channel==5?final:panelBall(final,v*2.9583,t);
}
vec3 bluePass(vec3 original,float x,float y,float sec){
 float instant=sec*.377;
 float light=pulse(x*.51-instant-y*.112,.114);
 vec3 sky=mix(vec3(.041,.438,.709),vec3(.118,.733,.818),y);
 float flare=.046*sin(5.37*x-y*.483+instant*1.7)+.089*light;
 float thread=pulse(x*2.-y*.114+instant,.005);
 float accent=smoothstep(.61,.77,original.r)*(1.-smoothstep(.49,.774,original.b));
 vec3 graphic=mix(sky+vec3(flare*.53,flare*.74,flare)+vec3(.056,.112,.121)*thread,vec3(.777,.972,.211),accent);
 return mix(graphic,vec3(1.),smoothstep(.275,.976,original.r)*smoothstep(.4,.78,original.b));
}
`;var c0=`
uniform float domestic;
vec3 fasciaArt(float line,vec2 p,vec2 raw){
 vec2 coord=vec2(fract(p.x),1.-(line+1.-clamp(p.y,.0078,.9922))/16.);
 vec2 grad=raw*vec2(1.,.0625);
 return textureGrad(graphics,coord,dFdx(grad),dFdy(grad)).rgb;
}
// Three adjoining words, each containing four independently rolling apertures.
// Roll one glyph past the LED mask at a time rather than shearing a still word.
vec3 goalCelebration(float time){
 float u=pos.x*39.;
 float word=fract(u)*4.52;
 float digit=fract(word)*4.;
 float shift=time*1.34-.20*floor(digit)-.50*floor(word)-floor(u)*.103;
 float turn=smoothstep(.08,.81,fract(shift*.31));
 float raw=pos.y-turn;
 vec2 q=vec2(fract(word),fract(raw));
 vec3 t=fasciaArt(7.,q,vec2(u*4.52,pos.y));
 vec3 duskBlue=vec3(.014,.115,.364),turquoise=vec3(.014,.493,.583);
 vec3 sky=mix(duskBlue,turquoise,.5+.5*sin(pos.x*37.699-time*.94));
 float pass=1.-smoothstep(.03,.164,abs(fract(u*.3333-.152*time+.49)-.5));
 sky+=vec3(.014,.062,.116)*pass;
 return mix(sky,vec3(.774,.934,1.),t.r*(1.-step(3.,word)));
}
vec3 domesticArt(vec4 f,bool joined){
 float i=f.x;
 float sec=pinned>.5?programTime:f.w;
 float y=!joined?pos.y:channel==0?pos.y*.5:.5+pos.y*.5;
 float posX=pos.x;
 float scroll=pinned>.5?sign(f.z)*(f.w/8.5-.075*sin(f.w*6.283185/8.5)):f.z*(.064*f.w+.11*smoothstep(.5,2.3,f.w)+.30*smoothstep(4.94,6.76,f.w));
 if(channel==3&&i==3.)return goalCelebration(sec);
 float line=i;
 float reps=joined?f.y:floor(f.y*1.95+.5);
 if(channel==3){
   line+=4.;
   reps=i==2.?17.:i==1.?26.:23.;
   scroll=pinned>.5?scroll:scroll*.49;
 }
 if(channel==4){
   line+=8.;reps=i==3.?53.:29.;
   scroll=-scroll;
 }
 float u=posX*reps-scroll;
 if(channel==5){
   // Stair-media ads run up each riser, with a small alternative pan for the shorter formats.
   u=clamp(pos.y+.014*sin(sec*1.9),.003,.997);
   y=1.-pos.x;
 }
 vec3 col=fasciaArt(line,vec2(u,y),vec2(u,y));
 if(channel==3&&i==2.){
   // The white Mandarin Oriental wordmark is separated by warm illuminated facade panels.
   float x=fract(u);
   vec2 window=vec2(x*159.,y*5.02);
   vec2 panes=fract(window);
   float roof=.53+.15*step(.5,sin(x*262.))+.083*sin(x*96.);
   float glass=step(.236,panes.x)*step(.217,panes.y);
   vec3 facade=mix(vec3(.967,.756,.667),vec3(.793,.386,.308),step(y,roof));
   facade=mix(facade,vec3(.274,.202,.268),glass*step(y,roof)*.83);
   facade+=vec3(.207,.102,.06)*pulse(u-.16*sec,.031);
   col=mix(col,facade,step(.857,x));
 }
 if(channel==3&&i==0.)col*=vec3(.95,1.,.968);
 float glint=pulse(u*.25+.014*y-sec*.137,.019);
 float dark=1.-smoothstep(.52,.97,max(col.r,max(col.b,col.g)));
 col+=vec3(.032,.086,.14)*glint*dark;
 if(i==0.&&channel<2){
   float bands=sin(sec*1.04+posX*138.23+.41*y);
   col+=dark*vec3(.022,.05,.03)*bands;
 }
 if(i==3.&&channel!=3)col+=vec3(.01,.22,.19)*(.5+.5*cos(posX*37.699-sec*.94))*dark;
 return col;
}
`;var h0=[{id:"ucl",title:"UEFA Champions League",bg:"#0824a3",accent:"#05b8f6",count:23,speed:1.04},{id:"heineken",title:"Heineken",bg:"#007439",accent:"#40c76d",count:22,speed:-.86},{id:"ps5",title:"PlayStation 5",bg:"#0041bb",accent:"#23aafa",count:25,speed:1.16},{id:"lays",title:"Lay’s",bg:"#ffd024",accent:"#ed2028",count:20,speed:-.89},{id:"fedex",title:"FedEx",bg:"#f9fafa",accent:"#fa6a21",count:27,speed:.87},{id:"mastercard",title:"Mastercard",bg:"#100f10",accent:"#ff4317",count:23,speed:-.97},{id:"crypto",title:"Crypto.com",bg:"#072751",accent:"#2874ce",count:22,speed:1.03},{id:"bet365",title:"bet365",bg:"#027b5b",accent:"#ffde1d",count:27,speed:-.94},{id:"hyundai",title:"Hyundai",bg:"#002c5f",accent:"#4a9beb",count:21,speed:.91},{id:"qatar",title:"Qatar Airways",bg:"#5c0632",accent:"#a25780",count:25,speed:-.93}];var u0=`
float fieldPhase(float v){
 return smoothstep(8.8,11.63,v)*(1.-smoothstep(81.41,84.92,v));
}
vec3 uefaRing(){
 float seconds=mod(programTime,85.);
 float dim=fieldPhase(seconds);
 float slide=smoothstep(.29,.7,fract(programTime/17.));
 float index=floor(programTime/17.)+slide;
 // Fixed positions through the presentation, then a short eased slide to the next partner.
 float x=pos.x*(channel==3?36.:48.)-.74-index;
 float m=mod(floor(x),12.);
 float lane=(mod(m,2.)+.5)*.5;
 float row=10.5+floor(m*.5);
 vec2 tex=vec2(lane+clamp((fract(x)-.5)*.662,-.249,.249),1.-(row-(pos.y-.5)*.5)/16.);
 vec2 raw=vec2(x*.662,pos.y/32.);
 float mark=textureGrad(graphics,tex,dFdx(raw),dFdy(raw)).r;
 float gap=fract(x+.5)-.5;
 float phase=sin(3.14159*2.*(programTime/8.5+x*.03));
 float stripe=gap*48.+(pos.y-.5)*(1.91+phase*.89)+sin(3.19*pos.y+phase*1.2);
 float fw=fwidth(stripe);
 float core=1.-smoothstep(.105,.23,abs(fract(stripe)-.5));
 float band=mix(core,.35,smoothstep(.086,.93,fw));
 band*=1.-smoothstep(.102,.134,abs(gap+(pos.y-.5)*.037));
 vec3 rays=.5+.5*cos(6.283185*(.6*pos.y+gap*2.35+vec3(.03,-.19,-.47)-programTime*.11));
 vec3 pre=vec3(.008,.161,.646)+vec3(.01,.074,.16)*(.51+.49*sin(2.*x-2.228*programTime+pos.y));
 vec3 base=mix(pre,vec3(.018,.025,.041),dim);
 vec3 accent=mix(vec3(.848,.762,1.),vec3(.106,.118,.316)+rays*.865,.44+dim*.56);
 base+=band*accent*.85;
 return mix(base,vec3(.94,.926,1.),mark);
}
vec3 uefaArt(vec3 color,vec4 frame,float u,float y,vec3 accent){
 float k=frame.x,t=frame.w;
 float white=max(color.r,max(color.g,color.b));
 float a=pulse(u*.54-y*.091-programTime*.174,.034);
 float g=1.-smoothstep(.49,.913,white);
 float phase=6.283185*(u*.24+programTime/8.5);
 if(k==0.||k==2.||k==6.||k==8.||k==9.){
    float v=sin(phase+y*.71);
    color+=accent*g*(.12*a+.157*(.56+.44*v));
    if(k==0.)color+=g*vec3(.109,.145,.123)*pulse(u*1.51-y*.166-t*.33,.012);
 }else if(k==1.){
    float halfTone=pow(max(.0,.51+.49*cos(phase+y*4.)),3.);
    color+=vec3(.022,.15,.035)*halfTone*(1.-smoothstep(.1,.63,color.r));
 }else if(k==3.){
    color+=vec3(.0,.119,.072)*smoothstep(.47,.92,color.g)*a;
 }else if(k==4.){
    color=mix(color,vec3(.439,.158,.655),a*smoothstep(.71,.99,color.g)*.79);
 }else if(k==5.){
    float b=length(vec2((fract(u)-.5)*2.44,y-.5));
    color+=vec3(.85,.21,.018)*.29*g*pulse(b-.172*programTime,.084);
 }else if(k==7.){
    color+=vec3(.0,.151,.086)*g*a;
 }
 return color;
}
`;var Pn=[{id:"etihad",title:"Etihad",bg:"#09233a",accent:"#247090",count:27,speed:1.07},{id:"puma",title:"PUMA",bg:"#080f1c",accent:"#255380",count:26,speed:-1.38},{id:"mcfc",title:"Manchester City",bg:"#2b96ca",accent:"#9de3fc",count:23,speed:.93},{id:"byd",title:"BYD",bg:"#134285",accent:"#258cc9",count:24,speed:1.41},{id:"eand",title:"etisalat and",bg:"#db383a",accent:"#ff7950",count:27,speed:-1.15},{id:"okx",title:"OKX",bg:"#07090d",accent:"#767b7e",count:24,speed:1.2},{id:"air",title:"Etihad",bg:"#d8942a",accent:"#fff2b9",count:27,speed:-1.31},{id:"aux",title:"AUX",bg:"#084fba",accent:"#5cc9ef",count:23,speed:1.21},{id:"betway",title:"Betway",bg:"#111a1f",accent:"#96e543",count:24,speed:-1.03},{id:"rev",title:"Revolut",bg:"#0a1b38",accent:"#297cee",count:28,speed:1.48},{id:"lucozade",title:"Lucozade Sport",bg:"#0756b3",accent:"#ffac31",count:23,speed:-1.4},{id:"asahi",title:"Asahi Super Dry",bg:"#c7d1dd",accent:"#69788a",count:23,speed:1.07},{id:"citylight",title:"Manchester City",bg:"#a9d5ed",accent:"#ffffff",count:23,speed:-1.03},{id:"stand",title:"Etihad Stadium",bg:"#051e36",accent:"#558bbc",count:21,speed:.82},{id:"act",title:"Etihad Airways",bg:"#027bb0",accent:"#94d7f5",count:30,speed:1.49},{id:"city",title:"Manchester City",bg:"#031d3a",accent:"#3982a3",count:23,speed:-.96},{id:"publicis",title:"Publicis Sapient",bg:"#f9f9f8",accent:"#fe414d",count:21,speed:1.3},{id:"qnet",title:"QNET",bg:"#ff792c",accent:"#fbb661",count:23,speed:1.21},{id:"joie",title:"Joie",bg:"#fa8a31",accent:"#ffb240",count:23,speed:-.96},{id:"unilumin",title:"Unilumin Sports",bg:"#15152f",accent:"#883094",count:21,speed:1.04},{id:"pumaBlue",title:"PUMA · 蓝色横版",bg:"#10b3cd",accent:"#dbff48",count:24,speed:-1.17},{id:"midea",title:"Midea",bg:"#01a2d4",accent:"#41ddff",count:31,speed:-1.14,archiveOnly:!0}];var Xh=["tierFront","tierRear","touchLED","ribbonA","ribbonB","risersLED"],d0=`
 attribute vec4 tint;
 uniform int channel;
 varying vec2 matrixLocal;
 varying vec2 pos;
 varying vec3 surface;
 void main(){
    float address=dot(tint.rg,vec2(256.,1.))/257.;
    matrixLocal=vec2(address*(256.-(channel==1?3.:4.)*tint.b),144.*uv.y);
    pos=uv;surface=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,Mv=`
#ifdef LIGHT_STRIP
 varying vec2 flux;
 #define pos vec2(flux.x,fract(flux.y))
 #define channel int(floor(flux.y))
#else
uniform int channel;
varying vec2 matrixLocal;
varying vec2 pos;
varying vec3 surface;
#endif
uniform sampler2D graphics;
uniform vec4 content,nextContent;
uniform vec3 colorA,colorB;
uniform float night,dusk,phase,layoutMode,hdr,exposure;
uniform float continental,rows,programTime,pinned;
float pulse(float u,float w){return 1.-smoothstep(w,w+.035,abs(fract(u)-.5));}
${u0}
${c0}
${l0}
float speed(float t){
  // A steady travel interrupted by a short hold on the wordmark.
  float a=clamp(t/8.5,0.,1.);
  return mix(.179*t,.284*t-1.19*smoothstep(.19,.72,a),.61);
}
float travel(vec4 frame){
  float m=frame.x, t=frame.w;
  if(pinned>.5)return sign(frame.z)*(t/8.5-.071*sin(t*6.283185/8.5));
  if(continental>.5)return frame.z*(t*.084+.247*smoothstep(.53,1.44,t)+.428*smoothstep(5.71,6.96,t));
  float f=speed(t);
  if(m==1.)f=.18*t+.23*smoothstep(1.8,2.6,t)+.34*smoothstep(5.2,6.2,t);
  if(m==3.||m==7.)f=.097*t+.21*sin(t*.547);
  if(m==4.||m==8.)f=.155*t+.118*smoothstep(5.1,6.3,t);
  if(m==16.)f=.087*t+.32*smoothstep(.6,1.7,t)+.3*smoothstep(4.4,5.86,t);
  if(m==17.)f=.124*t+.17*sin(.75*t);
  if(m==19.)f=.136*t+.128*sin(.531*t);
  if(m==20.)f=.173*t+.18*smoothstep(.84,1.53,t)+.39*smoothstep(3.72,4.57,t);
  if(m==18.)f=.137*t+.25*smoothstep(1.3,2.1,t)+.5*smoothstep(5.3,6.21,t);
  if(m==5.)f=.066*t+.31*(smoothstep(.5,1.4,t)+smoothstep(2.82,3.7,t)+smoothstep(5.5,6.37,t));
  return frame.z*f;
}
vec3 motif(vec4 frame,vec3 accent){
 bool joined=channel<2&&(layoutMode>1.5||(layoutMode<.5&&cameraPosition.x< -29.&&cameraPosition.y>12.2));
 if(domestic>.5)return domesticArt(frame,joined);
 float stretch=channel==3?1.417:channel==4?1.594:joined?1.:1.973;
 // UV metres are different on each bank. Preserve the original vector proportions
 // and the old half-way-line phase while allowing the open-ended runs to end on any column.
 float middle=.5*floor(stretch*frame.y+.5);
 float count=channel==3?48.:channel==4?89.:joined?26.7988:channel==1?54.40125:52.81736;
 float y=!joined?pos.y:channel==0?pos.y*.507386:.507386+pos.y*.492614;
 float offset=travel(frame);
 float u=(pos.x-.5)*count+middle-offset;
 vec2 st=vec2(fract(u),1.-(frame.x+1.-clamp(y,.007,.993))/rows);
 vec2 raw=vec2(u,y/rows);
 if(channel==5){
    float t=frame.w;
    float v=pos.y+(.015+.024*cos(t*1.141))*sin(1.21*t);
    if(frame.x==15.0)v=fract(pos.y-offset*.52);
    // On edge UV.x reads left to right. Roll the art up the full run of the flight.
    st=vec2(clamp(v,.004,.996),1.-(frame.x+clamp(pos.x,.008,.992))/rows);
    raw=vec2(pos.y,-pos.x/rows);
    u=pos.y;
    y=1.-pos.x;
 }
 vec3 color=textureGrad(graphics,st,dFdx(raw),dFdy(raw)).rgb;
 if(continental>.5)return uefaArt(color,frame,u,y,accent);
 float time=pinned>.5?programTime:frame.w;
 float lighting=pulse(u*.5-.30*time-y*.043,.037);
 float v=max(color.r,max(color.g,color.b));
 float matte=1.-smoothstep(.61,.93,v);
 float caps=1.-smoothstep(.013,.032,min(y,1.-y));
 vec3 shimmer=accent*lighting*.108;
 if(frame.x==19.)return supplierBand(color,u,y,time);
 if(frame.x==20.)return bluePass(color,u,y,time);
 if(frame.x==3.||frame.x==7.||frame.x==9.){
    float s=fract(u*.19+time*.16-y*.072);
    color+=accent*(.096*pulse(s,.082)+.23*pulse(s+.16,.001)+.084*s)*matte;
 }else if(frame.x==18.){
    float flip=pulse(pos.x*4.-time*.143-y*.0038,.138);
    float white=smoothstep(.3,.931,color.b);
    vec3 orange=mix(vec3(.982,.528,.167),vec3(1.,.679,.288),.74*y);
    color=mix(orange,vec3(.974,.972,1.),mix(white,1.-white,flip));
    shimmer*=.148;
 }else if(frame.x==16.){
    float gap=abs(fract(u*3.+.5)-.5);
    float circle=length(vec2(gap*2.85,y-.5));
    float radius=.038+.044*(.5+.5*sin(time*2.622+floor(u*3.+.5)));
    if(channel!=5)color=mix(color,accent,(1.-smoothstep(radius,radius+.01,circle))*(1.-matte));
    shimmer*=.18;
 }else if(frame.x==17.){
    float ripple=pulse(u*.396+.273*time-y*.132,.104);
    color=mix(color,accent,.52*ripple*smoothstep(.61,.98,color.r));
 }else if(frame.x==5.){
    vec2 tiles=vec2(u*6.,y*3.);
    float stepper=.5+.5*cos(floor(tiles.x)*1.39+floor(tiles.y)*3.13-time*1.77);
    color+=accent*pow(stepper,9.)*.17*matte;
 }else if(frame.x==8.){
    color=mix(color,vec3(.505,.814,.122),pulse(u*.236-time*.121,.112)*matte);
 }else if(frame.x==10.){
    float a=u*.5+y*.053-.358*time;
    color=mix(color,accent,pulse(a,.061)*matte*.91);
 }else if(frame.x==0.||frame.x==6.||frame.x==14.){
    color+=accent*(.051+.067*cos(u*5.435+time*1.21+y*.781))*matte;
 }else if(frame.x==2.||frame.x==12.){
    color+=.079*(pulse(u*1.46-y*.213-time*.25,.07)-.42)*matte;
 }
 color+=shimmer;
 if((channel==3||channel==4)&&frame.x!=18.)color=mix(color,accent,caps*.73);
 return color;
}
void main(){
 vec3 a=motif(content,colorA);
 vec3 b=motif(nextContent,colorB);
 // A travelling wipe is continuous at each cabinet seam and does not flash to black.
 float t=phase*1.14-.011-.78*fract(pos.x*4.+.356)+.007*sin(pos.x*25.13);
 float f=smoothstep(.0,.071,t);
 vec3 rgb=mix(a,b,f);
 if(continental>.5&&(channel==3||channel==4))rgb=uefaRing();
 if(channel==5){
    float wave=phase*1.56-.46*pos.y;
    rgb=mix(a,b,smoothstep(.03,.37,wave));
 }
 #ifdef LIGHT_STRIP
 gl_FragColor=vec4(pow(clamp(rgb,0.,1.),vec3(2.2)),1.);
 #else
 vec3 V=normalize(cameraPosition-surface);
 vec3 N=normalize(cross(dFdx(surface),dFdy(surface)));
 float grazing=abs(dot(N,V));
 // Physical 6.25 mm SMD pitch on the two registered rows. Fascias and
 // stair strips keep their separate, finer-pitch raster.
 vec2 raster=channel<3?matrixLocal:pos*vec2(channel==5?172.:channel==3?61946.:69220.,channel==5?492.:163.);
 vec2 fw=fwidth(raster);
 float detail=max(fw.x,fw.y);
 vec2 p=fract(raster)-.5;
 // Roll off the raster at the Nyquist limit of the actual projected sample spacing.
 float visible=1.-smoothstep(.157,.557,detail);
 float subpixel=1.-smoothstep(.054,.23,detail);
 // One RGB emitter under a tinted rounded-square lens. As distance increases
 // the effective brightness is conserved by resolving the coloured dies together.
 float radius=length(max(abs(p)-.177,vec2(0.)))+.177;
 float aa=clamp(detail*.549,.008,.143);
 float lens=1.-smoothstep(.313-aa,.326+aa,radius);
 float dome=1.-smoothstep(.0,.411,length(p));
 vec2 center=p*vec2(1.,.838);
 vec3 tri=vec3(distance(center,vec2(-.144,-.072)),distance(center,vec2(0.,.134)),distance(center,vec2(.144,-.072)));
 vec3 dies=vec3(1.)-smoothstep(vec3(.071-aa),vec3(.123+aa),tri);
 float louvre=1.-smoothstep(.042,.078+aa,abs(p.y-.401));
 float trench=1.-smoothstep(.004,.033+aa,min(.5-abs(p.x),.5-abs(p.y)));
 float spec=exp(-185.*dot(p+vec2(.148,-.181),p+vec2(.148,-.181)));
 vec3 pack=vec3(.118,.121,.123)*(.73+.33*grazing)*(1.-.78*night);
 pack*=1.-.88*trench;
 pack=mix(pack,vec3(.066,.069,.072)*(.87-.78*night),louvre);
 vec3 emission=rgb*(1.458+.252*dome);
 emission*=mix(vec3(1.),vec3(.76)+.94*dies,subpixel);
 // Average irradiance in linear space so white text does not dim as it recedes.
 vec3 litDie=emission+spec*.14*subpixel;
 vec3 zoom=mix(pack*pack,litDie*litDie,lens);
 rgb=sqrt(mix(rgb*rgb,zoom,visible));
 // Within a cabinet the four columns of three 400 x 300 modules have their
 // own gaskets. Keep the rolling campaign aligned across all those slits.
 vec2 modules=channel<3?vec2(64.,48.):vec2(84.,56.);
 vec2 seam=abs(fract(raster/modules+.5)-.5)*modules;
 vec2 fillet=1.-smoothstep(vec2(.023),vec2(.139)+fw*.407,seam);
 float joint=max(fillet.x,fillet.y)/(1.+.96*detail);
 rgb*=1.-joint*.669*(1.-smoothstep(.54,2.821,detail));
 if(channel<3){
    vec2 edge=min(raster,vec2(256.,144.)-raster);
    float lack=1.-smoothstep(.077,.242+detail*.49,min(edge.x,edge.y));
    rgb*=1.-lack*.67*(1.-smoothstep(.747,3.15,detail));
 }
 rgb*=1.-.13*(1.-smoothstep(.07,.58,grazing));
 rgb*=.934+night*.158+dusk*.067;
 rgb+=vec3(.027,.039,.051)*(.71-.47*night);
 rgb+=vec3(.023,.039,.062)*max(0.,1.-grazing)*(1.-night);
 if(channel==5)rgb*=.82;
 // The boxes above the LED ribbon are much darker than the perimeter. A narrow blue strip reads at night.
 if(channel==4&&continental>.5)rgb*=.35;
 if(channel==4&&continental<.5)rgb=mix(vec3(.036,.062,.117),rgb*vec3(.77,.877,1.),.434-.121*night);
 vec3 src=pow(max(vec3(.0),rgb),vec3(2.2))*(1.23+night*.74+dusk*.36);
 gl_FragColor=vec4(hdr>.5?src:rgb*exp2(exposure*.45455),1.);
 #endif
}
`,Ut=8.5,jn=(n,e)=>(n%e+e)%e,ha=Pn.map((n,e)=>e).filter(n=>!Pn[n].archiveOnly),f0=Pn.findIndex(n=>n.id==="qnet"),Sv=Pn.findIndex(n=>n.id==="midea"),qh=n=>new F(...new Ye(n).convertLinearToSRGB().toArray()),Yh=n=>n.map(e=>({...e,color:qh(e.accent),tint:qh(e.bg).multiplyScalar(.65).addScaledVector(qh(e.accent),.35)})),Tv=Yh(Wh),Av=Wh.map((n,e)=>e),p0=Yh(Pn),m0=Yh(h0),Ev=m0.map((n,e)=>e),zl=class{constructor(e){this.clock=ne(0),this.elapsed=0,this.sequence=ha,this.palette=p0,this.match=!1,this.domestic=!1,this.domesticFlag=ne(0),this.props=[],this.warm=null,this.showTraining=null,this.continental=ne(0),this.rows=ne(Pn.length),this.pinned=!1,this.isPinned=ne(0),this.panels=[],this.panel=ne(e.uniforms.panelMap.value),this.steps=ne(e.uniforms.stairMap.value),this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=ne(0),this.entries=ha.map(t=>Pn[t]),this.duration=ha.length*Ut,this.archive=!1,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:ne(0),colorA:ne(new F),colorB:ne(new F),content:ne(new Te),nextContent:ne(new Te)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=Xh.indexOf(e),i=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new Oe({name:"LED "+e,side:We,uniforms:{...i,layoutMode:this.layoutMode,channel:ne(t),graphics:t===5?this.steps:this.panel,programTime:this.clock,domestic:this.domesticFlag,continental:this.continental,pinned:this.isPinned,rows:this.rows,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:d0,fragmentShader:Mv});return this.channels.set(e,r),r}advance(e){if(this.active&&this.last){let t=Math.min(.287,Math.max(0,(e-this.last)*.001));this.pinned||this.archive?(this.t=Math.floor(this.t/Ut)*Ut+jn(this.t+t,Ut),this.elapsed+=t):this.t=jn(this.t+t,this.duration)}this.last=e,this.paint(this.t)}competition(e,t=!1){let i=this.world.uniforms;this.match=!!e,this.continental.value=+this.match,this.domestic=!e&&!!t,this.domesticFlag.value=+this.domestic,this.sequence=this.match?Ev:this.domestic?Av:ha,this.palette=this.match?m0:this.domestic?Tv:p0,this.rows.value=this.match||this.domestic?16:Pn.length,this.entries=this.sequence.map(s=>this.palette[s]),this.duration=this.entries.length*Ut,this.archive=!1,i.historical.value=this.domestic?2:0,i.activeStencil.value=this.domestic?i.apronMap.value:i.touchlineMap.value,this.panel.value=this.match?i.euroMap.value:this.domestic?i.premierMap.value:i.panelMap.value,this.steps.value=this.match?i.euroMap.value:this.domestic?i.premierMap.value:i.stairMap.value,this.pinned=!1,this.isPinned.value=0;for(let[s,r,a]of this.panels)s.visible=this.domestic?a:r===this.match;this.warm=null,this.index=-1,this.last=0,this.t=1.31,this.elapsed=this.t,this.paint(this.t),this.world.refreshProbe?.(),this.world.timeOfDay!=="night"&&this.world.formShadows?.()}lock(e){let t=!!e&&!this.archive;t!==this.pinned&&(this.t=this.sequence.indexOf(this.index)*Ut+jn(this.t,Ut),jn(this.t,Ut)>Ut-1.25&&(this.t=Math.floor(this.t/Ut)*Ut+.06)),this.pinned=t,this.isPinned.value=+t,this.elapsed=this.t,this.last=0,this.paint(this.t)}report(e){e&&(this.match||this.domestic)&&this.competition(!1),this.archive=!!e,this.world.uniforms.historical.value=this.domestic?2:+this.archive,this.archive&&(this.pinned=!1,this.isPinned.value=0,this.t=ha.indexOf(f0)*Ut+1.31),this.elapsed=this.t,this.index=-1,this.paint(this.t)}select(e){this.archive&&this.report(!1);let t=this.sequence.indexOf(e);t<0||(this.t=t*Ut+1.31,this.elapsed=this.t,this.paint(this.t))}change(e){this.archive&&this.report(!1),this.select(this.sequence[jn(this.sequence.indexOf(this.index)+e,this.sequence.length)])}medlock(){if(this.marquee)return this.marquee;let e=this.world.uniforms,t=s=>{let[r,a,o,l]=this.world.data.print[s];return ne(new Te(r,1-a-l,o,l))},i={med0:t("med0"),med1:t("med1"),seal:t("crest"),atlas:e.signMap,seconds:this.clock,hdr:e.hdr,exposure:e.exposure,night:e.night};return this.marquee=new Oe({name:"Medlock Square LED",uniforms:i,side:We,vertexShader:d0,fragmentShader:`
     uniform vec4 med0,med1,seal;
     uniform float seconds,hdr,exposure,night;
     uniform sampler2D atlas;
     varying vec2 pos;
     varying vec3 surface;
     vec4 grab(vec4 coords,vec2 xy){return texture2D(atlas,coords.xy+coords.zw*clamp(xy,.005,.995));}
     void main(){
       bool west=surface.x<.0;
       vec4 rect=west?med1:med0;
       vec2 uv=(pos-rect.xy)/rect.zw;
       float phase=mod(seconds,32.3);
       float diag=(west?uv.x:1.-uv.x)*.743+uv.y*.54;
       float t=phase-diag+.638;
       float swap=smoothstep(6.81,7.18,t)-smoothstep(15.2,15.66,t);
       float toCity=smoothstep(22.5,22.89,t)-smoothstep(30.,30.28,t);
       float size=1.+.052*sin(phase*.389);
       vec2 xy=(uv-.5)*size+.5;
       vec3 base=mix(grab(rect,xy).rgb,grab(west?med0:med1,xy).rgb,swap);
       vec2 c=(uv-.5)*(1.71+cos(t*.38)*.178)+.5;
       vec4 badge=grab(seal,c);
       vec3 sky=mix(vec3(.018,.127,.244),vec3(.327,.672,.857),smoothstep(.24,1.5,uv.y+uv.x*.326));
       sky+=.081*sin((uv.x*.68+uv.y*.43-phase*.097)*7.);
       vec3 rgb=mix(base,mix(sky,badge.rgb,badge.a),toCity);
       vec2 grid=uv*vec2(1814.,1781.);
       float visible=1.-smoothstep(.51,1.56,max(fwidth(grid.x),fwidth(grid.y)));
       rgb*=1.-visible*.37*smoothstep(.32,.61,length(fract(grid)-.5));
       float frame=1.-smoothstep(.012,.024+fwidth(uv.x)*25.,min(fract(grid.x/60.),fract(grid.y/60.)));
       rgb*=1.-frame*.086;
       vec3 src=pow(max(rgb,vec3(0.)),vec3(2.2))*(.836+.496*night);
       gl_FragColor=vec4(hdr>.5?src:rgb*exp2(exposure*.4545),1.);
     }
   `}),this.marquee}paint(e){let t=this.sequence,i=this.palette;this.clock.value=this.pinned||this.archive?this.elapsed:e,this.rings.forEach((s,r)=>{let a=this.pinned||this.match||this.domestic?e:r===2?e+Ut*13:r===1?e+Ut*.025:e,o=jn(a,Ut),l=o/Ut,c=Math.floor(a/Ut),h=t[jn(c,t.length)],d=t[jn(c+1,t.length)];this.archive&&(h=d=r===1||r===2?Sv:f0),this.pinned&&(d=h);let u=i[h],m=i[d],v=this.archive||this.pinned?0:Ft.smoothstep(o,Ut-1.25,Ut);if(s.content.value.set(h,u.count,u.speed,o),s.nextContent.value.set(d,m.count,m.speed,o-Ut),s.colorA.value.copy(u.color),s.colorB.value.copy(m.color),s.phase.value=v,r===0){this.world.uniforms.boardLight.value.copy(u.tint).lerp(m.tint,v);let b=v>.5?m.title:u.title,p=v>.5?d:h;if(this.index!==p){let f=this.showTraining??(this.domestic&&p<2);if(f!==this.warm){for(let[S,w]of this.props)S.visible=w?f:this.domestic;let y=this.warm!==null;this.warm=f,this.world.hardware?.update(this.world.camera.position,!0),y&&this.world.refreshProbe&&(this.world.timeOfDay!=="night"&&this.world.formShadows(),this.world.refreshProbe())}this.index=p,this.title=b,this.onchange?.(b,p)}}})}};var Cv=`
uniform sampler2D source;
uniform float first;
uniform vec2 strideUV;
varying vec2 x;
vec4 tap(vec2 offset){
  vec4 pixel=texture2D(source,x+offset*strideUV);
  if(first<.5)return pixel;
  vec3 c=pixel.rgb;
  float hi=max(c.r,max(c.g,c.b));
  float k=max(hi-.661,0.);
  float gain=.038+k/(.421+k);
  return vec4(c*gain,log2(clamp(dot(c,vec3(.2126,.7152,.0722)),.0065,3.26)));
}
void main(){
   vec4 a=tap(vec2(.0)) * .24;
   a+=.12*(tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)));
   a+=.07*(tap(vec2(-2.,0.))+tap(vec2(0.,-2.))+tap(vec2(2.,0.))+tap(vec2(0.,2.)));
   gl_FragColor=a;
}
`,Ol=class{constructor(e,t){this.cam=t,this.s=new Ii,this.uniforms={source:ne(null),strideUV:ne(new qe),first:ne(1)},this.mat=new Oe({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:Cv});let i=new nt(e,this.mat);i.frustumCulled=!1,this.s.add(i),this.detector=new it(1,1,{depthBuffer:!1,type:Vt}),this.reader=new Oe({depthTest:!1,depthWrite:!1,uniforms:this.uniforms,vertexShader:this.mat.vertexShader,fragmentShader:`
     uniform sampler2D source;
     void main(){
       float total=0.,wt=0.,grey=0.;
       for(int y=0;y<10;++y){
         for(int x=0;x<14;++x){
           vec2 p=(vec2(float(x),float(y))+.5)/vec2(14.,10.);
           vec2 d=p-vec2(.5,.51);
           float w=.062+exp(-9.2*dot(d,d));
           float ev=texture2D(source,p).a;
           total+=w*ev;
           grey+=w*exp2(ev);
           wt+=w;
         }
       }
       gl_FragColor=vec4(total/wt,log2(grey/wt),0.,1.);
     }`}),this.quad=i,this.targets=[]}resize(e,t){for(let i of this.targets)i.dispose();this.targets=[];for(let i of[4,8,16,32]){let s=new it(Math.max(1,Math.floor(e/i)),Math.max(1,Math.floor(t/i)),{depthBuffer:!1,type:Vt,magFilter:rt,minFilter:rt});this.targets.push(s)}}apply(e,t,i){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],o=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=o.texture,s.strideUV.value.set((r?1:1.7)/o.width,(r?1:1.7)/o.height),e.setRenderTarget(a),e.render(this.s,this.cam),i["halo"+r].value=a.texture}this.quad.material=this.reader,s.source.value=this.targets.at(-1).texture,e.setRenderTarget(this.detector),e.render(this.s,this.cam),i.lightReading.value=this.detector.texture,this.quad.material=this.mat}};var ua={ars:[[-55.3994,-.8603,5.0633],[18.5795,.9078,6.7622],61.522,"day",.214],avl:[[-58.5537,-1.379,10.878],[15.4463,-1.3648,9.9564],56.8,"day",.206],bha:[[-61.424,-.2331,7.7409],[12.576,-.2019,-4.5205],70.236,"day",.487],bou:[[-52.629,-.2384,6.3127],[21.3706,-.4793,-2.8465],80.279,"cloud",.61],bre:[[-52.7739,.9234,8.395],[6.3,0,3.26],45,"night",.33],che:[[-32.1,0,1.342],[27,0,8.6],53,"cloud",.762],cov:[[-37.961,-.068,.487],[16.02486,1.16748,5.51639],39.44,"night",.241],cry:[[-35.97,-33.22,1.626],[34.7923,-11.5705,7.534],50.397,"day",.693],eve:[[-78.2692,-21.4047,25.1492],[-5.5426,-7.7359,25.1245],40.713,"cloud",.52],ful:[[-27.8989,57.733,2.477],[34.7832,18.4017,5.7472],40.796,"day",.395],hul:[[-5.91,-81.15,8.81],[26.18467,-37.72268,-14.02271],57.88,"day",.663],ips:[[-47.02,0,11.821],[6.98,0,-7.52443],67.56,"cloud",-.055],lee:[[-33.63,55.38,1.58],[32.7296,22.6325,13.4629],42.068,"cloud",.453],liv:[[-34.1,0,1.924],[15.5,0,5.4],45,"cloud",.83],mci:[[-1.0337,108.3523,25.3381],[-1.2098,34.3525,20.9889],68.312,"cloud",.393],mun:[[-48.1,-56.72,4.21],[-2.53662,-27.73762,12.5021],43.15,"day",.13],new:[[14.5016,-85.236,11.8882],[49.0178,-19.7789,6.9874],32.734,"cloud",.306],nfo:[[-38.08,17.94,1.34],[35.1483,7.2808,12.6288],90.537,"day",.084],sun:[[.2357,-72.149,5.4361],[-.0324,1.8505,-.2788],63.418,"day",-.18],tot:[[-44.9688,72.0678,7.7117],[15.9614,30.0736,13.0291],55.873,"day",.621]};function g0(n,e,t){let i=e.startsWith("Rotor • ")||e.startsWith("Part • ")||e.startsWith("Seat_L0")||e.startsWith("Seat_L1")||e==="Goals";if(!i&&!["metal","aluminium","leather","tyre","matchBall","matchPodium","textile","fabricMark","net","cover","patinated"].includes(t)||["glass","glaze","emerald","sign","number","strip","poly","poster","print","led","score"].includes(t))return;let s=n.attributes.position.array,r=s.length/3;if(r<4)return;let a=new Int32Array(2**Math.ceil(Math.log2(r+1))),o=a.length-1,l=new Int32Array(r),c=new Float32Array(r*.75),h=new Int8Array(r*3);for(let u=0,m=0,v=0;u<r;u+=4,m+=12,v+=3){let b=s[m+6]-s[m],p=s[m+7]-s[m+1],f=s[m+8]-s[m+2],y=s[m+9]-s[m+3],S=s[m+10]-s[m+4],w=s[m+11]-s[m+5],M=p*w-f*S,x=f*y-b*w,g=b*S-p*y,_=1/Math.sqrt(Math.max(1e-30,M*M+x*x+g*g));c[v]=M*_,c[v+1]=x*_,c[v+2]=g*_;for(let R=u;R<u+4;R++){let A=R*3,I=Math.imul(s[A]*4096,73856093)^Math.imul(s[A+1]*4096,19349663)^Math.imul(s[A+2]*4096,83492791),D=(I^I>>>10^I>>>20)&o;l[R]=a[D],a[D]=R+1}}let d=t==="net"?.22:t==="leather"?.36:i?.4:.455;for(let u=0;u<a.length;u++)for(let m=a[u]-1;m>=0;m=l[m]-1){let v=m*3,b=(m>>2)*3,p=c[b],f=c[b+1],y=c[b+2],S=p,w=f,M=y;for(let g=a[u]-1;g>=0;g=l[g]-1){let _=g*3;if(m===g||s[_]!==s[v]||s[_+1]!==s[v+1]||s[_+2]!==s[v+2])continue;let R=(g>>2)*3;p*c[R]+f*c[R+1]+y*c[R+2]<d||(S+=c[R],w+=c[R+1],M+=c[R+2])}let x=127/Math.sqrt(Math.max(1e-5,S*S+w*w+M*M));h[v]=Math.round(S*x),h[v+1]=Math.round(w*x),h[v+2]=Math.round(M*x)}n.setAttribute("normal",new Nt(h,3,!0))}var Ni=Uint8Array,hr=Uint16Array,Iv=Int32Array,v0=new Ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),x0=new Ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Pv=new Ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),y0=function(n,e){for(var t=new hr(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Iv(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},b0=y0(v0,2),_0=b0.b,Dv=b0.r;_0[28]=258,Dv[258]=28;var w0=y0(x0,0),Lv=w0.b,M9=w0.r,Zh=new hr(32768);for(dt=0;dt<32768;++dt)Dn=(dt&43690)>>1|(dt&21845)<<1,Dn=(Dn&52428)>>2|(Dn&13107)<<2,Dn=(Dn&61680)>>4|(Dn&3855)<<4,Zh[dt]=((Dn&65280)>>8|(Dn&255)<<8)>>1;var Dn,dt,da=(function(n,e,t){for(var i=n.length,s=0,r=new hr(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new hr(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new hr(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=e-n[s],d=a[n[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)o[Zh[d]>>l]=c}else for(o=new hr(i),s=0;s<i;++s)n[s]&&(o[s]=Zh[a[n[s]-1]++]>>15-n[s]);return o}),fa=new Ni(288);for(dt=0;dt<144;++dt)fa[dt]=8;var dt;for(dt=144;dt<256;++dt)fa[dt]=9;var dt;for(dt=256;dt<280;++dt)fa[dt]=7;var dt;for(dt=280;dt<288;++dt)fa[dt]=8;var dt,M0=new Ni(32);for(dt=0;dt<32;++dt)M0[dt]=5;var dt;var Nv=da(fa,9,1);var Fv=da(M0,5,1),$h=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},rn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},jh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},kv=function(n){return(n+7)/8|0},Uv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ni(n.subarray(e,t))};var zv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],an=function(n,e,t){var i=new Error(e||zv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,an),!t)throw i;return i},Ov=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,d=e.p||0,u=e.b||0,m=e.l,v=e.d,b=e.m,p=e.n;if(!s||h&&!m)return o?new Ni(0):t.subarray(0,e.b||0);o&&(t=new Ni(s*3));var f=function(Pe){var Ke=t.length;if(Pe>Ke){var ot=new Ni(Math.max(Ke*2,Pe));ot.set(t),t=ot}};do{if(!m){h=rn(n,d,1);var y=rn(n,d+1,3);if(d+=3,y)if(y==1)m=Nv,v=Fv,b=9,p=5;else if(y==2){var x=rn(n,d,31)+257,g=rn(n,d+10,15)+4,_=x+rn(n,d+5,31)+1;d+=14;for(var R=new Ni(_),A=new Ni(19),I=0;I<g;++I)A[Pv[I]]=rn(n,d+I*3,7);d+=g*3;for(var D=$h(A),T=(1<<D)-1,N=da(A,D,1),I=0;I<_;){var B=N[rn(n,d,T)];d+=B&15;var S=B>>4;if(S<16)R[I++]=S;else{var H=0,O=0;for(S==16?(O=3+rn(n,d,3),d+=2,H=R[I-1]):S==17?(O=3+rn(n,d,7),d+=3):S==18&&(O=11+rn(n,d,127),d+=7);O--;)R[I++]=H}}var W=R.subarray(0,x),V=R.subarray(x);b=$h(W),p=$h(V),m=da(W,b,1),v=da(V,p,1)}else an(1);else{var S=kv(d)+4,w=n[S-4]|n[S-3]<<8,M=S+w;if(M>s){l&&an(0);break}c&&f(u+w),t.set(n.subarray(S,Math.min(M,S+t.length-u)),u),e.b=u+=w,e.p=d=M*8,e.f=h;continue}if(d>a){l&&an(0);break}}c&&f(u+131072);for(var $=(1<<b)-1,U=(1<<p)-1,Z=d;;Z=d){var H=m[jh(n,d)&$],he=H>>4;if(d+=H&15,d>a){l&&an(0);break}if(H||an(2),he<256)t[u++]=he;else if(he==256){Z=d,m=null;break}else{var k=he-254;if(he>264){var I=he-257,J=v0[I];k=rn(n,d,(1<<J)-1)+_0[I],d+=J}var se=v[jh(n,d)&U],Me=se>>4;se||an(3),d+=se&15;var V=Lv[Me];if(Me>3){var J=x0[Me];V+=jh(n,d)&(1<<J)-1,d+=J}if(d>a){l&&an(0);break}c&&f(u+131072);var fe=u+k;if(u<V){var Le=r-V,xt=Math.min(V,fe);for(Le+u<0&&an(3);u<xt;++u)t[u]=i[Le+u]}for(;u<fe;++u)t[u]=t[u-V]}}e.l=m,e.p=Z,e.b=u,e.f=h,m&&(h=1,e.m=b,e.d=v,e.n=p)}while(!h&&(c||u<t.length));return u!=t.length&&o?Uv(t,0,u):t.subarray(0,u)};var Bv=new Ni(0);var Vv=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&an(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Gv=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function S0(n,e){var t=Vv(n),i=n.length-t-8,s=Gv(n);return(i<0||s>i*1032)&&an(6,"invalid gzip data"),Ov(n.subarray(t,-8),{i:2},e&&e.out||new Ni(s),e&&e.dictionary)}var Hv=typeof TextDecoder<"u"&&new TextDecoder,Wv=0;try{Hv.decode(Bv,{stream:!0}),Wv=1}catch{}var ki={};ki.supported=!0;ki.ready=Promise.resolve();function Fi(n){if(!n)throw new Error("Assertion failed")}function Bl(n){return n>>>1^-(n&1)}ki.decodeVertexBuffer=(n,e,t,i,s)=>{Fi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=i.length-l,h=i.slice(c,c+t),d=r===0?null:i.slice(c+t,c+l),u=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let b=0;b<e;b+=a){let p=Math.min(e-b,a),f=(p+15&-16)>>>4,y=(f+3&-4)>>>2,S=u;u+=r===0?0:t/4,o.fill(0);for(let w=0;w<t;w++){let M=w*p,x=r===0?0:i[S+(w>>>2)]>>>((w&3)<<1)&3;if(x===2)continue;if(x===3){o.set(i.subarray(u,u+p),M),u+=p;continue}let g=u;u+=y;for(let _=0;_<f;_++){let R=i[g+(_>>>2)]>>>((_&3)<<1)&3,A=m[r===0?0:x+1][R],I=M+(_<<4);if(A!==0)if(A===1){let D=u;u+=2;for(let T=0;T<16;T++){let N=T&7,B=i[D+(T>>>3)]>>>N&1;B===1&&(B=i[u++]),o[I+T]=B}}else if(A===2){let D=u;u+=4;for(let T=0;T<16;T++){let N=6-((T&3)<<1),B=i[D+(T>>>2)]>>>N&3;B===3&&(B=i[u++]),o[I+T]=B}}else if(A===4){let D=u;u+=8;for(let T=0;T<16;T++){let N=4-((T&1)<<2),B=i[D+(T>>>1)]>>>N&15;B===15&&(B=i[u++]),o[I+T]=B}}else o.set(i.subarray(u,u+16),I),u+=16}}for(let w=0;w<p;w++){let M=b+w;for(let x=0;x<t;x+=4){let g=r===0?0:d[x>>>2]&3;if(Fi(g!==3),g===0)for(let _=x;_<x+4;_++){let R=Bl(o[_*p+w]),A=h[_]+R&255,I=M*t+_;n[I]=h[_]=A}else if(g===1)for(let _=x;_<x+4;_+=2){let R=Bl(o[_*p+w]+(o[(_+1)*p+w]<<8)),A=h[_]+(h[_+1]<<8);A=A+R&65535;let I=M*t+_;n[I]=h[_]=A&255,n[I+1]=h[_+1]=A>>>8}else if(g===2){let _=x,R=o[_*p+w]+(o[(_+1)*p+w]<<8)+(o[(_+2)*p+w]<<16)+(o[(_+3)*p+w]<<24),A=h[_]+(h[_+1]<<8)+(h[_+2]<<16)+(h[_+3]<<24),I=d[x>>>2]>>>4;A=A^(R>>>I|R<<32-I);let D=M*t+_;n[D]=h[_]=A&255,n[D+1]=h[_+1]=A>>>8&255,n[D+2]=h[_+2]=A>>>16&255,n[D+3]=h[_+3]=A>>>24}}}}let v=Math.max(l,r===0?32:24);if(Fi(u==i.length-v),s==="OCTAHEDRAL"){Fi(t===4||t===8);let b=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4),p=t===4?127:32767;for(let f=0;f<e*4;f+=4){let y=b[f+0],S=b[f+1],w=b[f+2];y/=w,S/=w;let M=1-Math.abs(y)-Math.abs(S),x=Math.max(-M,0);y-=y>=0?x:-x,S-=S>=0?x:-x;let g=p/Math.sqrt(y*y+S*S+M*M);b[f+0]=Math.round(y*g),b[f+1]=Math.round(S*g),b[f+2]=Math.round(M*g)}}else if(s==="QUATERNION"){Fi(t===8);let b=new Int16Array(n.buffer,n.byteOffset,e*4);for(let p=0;p<e*4;p+=4){let f=b[p+3],y=f&3,S=Math.SQRT1_2/(f|3),w=b[p+0]*S,M=b[p+1]*S,x=b[p+2]*S,g=Math.sqrt(Math.max(0,1-w*w-M*M-x*x));b[p+(y+1)%4]=Math.round(w*32767),b[p+(y+2)%4]=Math.round(M*32767),b[p+(y+3)%4]=Math.round(x*32767),b[p+(y+0)%4]=Math.round(g*32767)}}else if(s==="EXPONENTIAL"){Fi((t&3)===0);let b=new Uint32Array(1),p=new Float32Array(b.buffer),f=new Int32Array(n.buffer,n.byteOffset,e*(t/4)),y=new Float32Array(n.buffer,n.byteOffset,e*(t/4));for(let S=0;S<e*(t/4);S++){let w=f[S],M=w>>24,x=w<<8>>8;b[0]=M+127<<23,y[S]=p[0]*x}}else if(s==="COLOR"){Fi(t===4||t===8);let b=(1<<t*2)-1,p=new(t===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,e*4),f=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4);for(let y=0;y<e*4;y+=4){let S=p[y+0],w=f[y+1],M=f[y+2],x=p[y+3],_=(1<<31-Math.clz32(x)+1)-1,R=S+w-M,A=S+M,I=S-w-M,D=x&_>>1;D=D<<1|D&1;let T=b/_;p[y+0]=Math.round(R*T),p[y+1]=Math.round(A*T),p[y+2]=Math.round(I*T),p[y+3]=Math.round(D*T)}}};function ys(n,e){return n[n.offset-1-e&n.length-1]}function Gt(n,e){let t=n.offset;n[t]=e,n.offset=t+1&n.length-1}ki.decodeIndexBuffer=(n,e,t,i)=>{Fi(i[0]===225),Fi(e%3===0),Fi(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=e/3,a=1,o=a+r,l=i.length-16;function c(){let p=0;for(let f=0;;f+=7){let y=i[o++];if(p|=(y&127)<<f,y<128)return p}}let h=0,d=0,u=new Uint32Array(32),m=new Uint32Array(16);u.offset=0,m.offset=0;function v(p){return d+=Bl(p)}let b=0;for(let p=0;p<r;p++){let f=i[a++],y=f>>>4,S=f&15;if(y<15){let w=ys(u,(y<<1)+0),M=ys(u,(y<<1)+1),x=-1;if(S===0)x=h++,Gt(m,x);else if(S<13)x=ys(m,S);else if(S===13)x=--d,Gt(m,x);else if(S===14)x=++d,Gt(m,x);else if(S===15){let g=c();x=v(g),Gt(m,x)}Gt(u,M),Gt(u,x),Gt(u,x),Gt(u,w),s[b++]=w,s[b++]=M,s[b++]=x}else{let w=-1,M=-1,x=-1;if(S<14){let g=i[l+S],_=g>>>4,R=g&15;w=h++,_===0?M=h++:M=ys(m,_-1),R===0?x=h++:x=ys(m,R-1),Gt(m,w),_===0&&Gt(m,M),R===0&&Gt(m,x)}else{let g=i[o++];g===0&&(h=0);let _=g>>>4,R=g&15;S===14?w=h++:w=v(c()),_===0?M=h++:_===15?M=v(c()):M=ys(m,_-1),R===0?x=h++:R===15?x=v(c()):x=ys(m,R-1),Gt(m,w),(_===0||_===15)&&Gt(m,M),(R===0||R===15)&&Gt(m,x)}Gt(u,w),Gt(u,M),Gt(u,M),Gt(u,x),Gt(u,x),Gt(u,w),s[b++]=w,s[b++]=M,s[b++]=x}}};ki.decodeIndexSequence=(n,e,t,i)=>{Fi(i[0]===209),Fi(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,d=Bl(c>>>1);s[l]=o[h]+=d}};ki.decodeGltfBuffer=(n,e,t,i,s,r)=>{let a={ATTRIBUTES:ki.decodeVertexBuffer,TRIANGLES:ki.decodeIndexBuffer,INDICES:ki.decodeIndexSequence};Fi(a[s]!==void 0),a[s](n,e,t,i,r)};ki.decodeGltfBufferAsync=(n,e,t,i,s)=>{let r=new Uint8Array(n*e);return ki.decodeGltfBuffer(r,n,e,t,i,s),Promise.resolve(r)};var Zn=n=>new F(n[0],n[2],-n[1]);var vi=globalThis.PG_FILES||null,Vl=new Map;function ur(n){if(!vi||vi[n==="common"?"common/stone.jpg":n==="hd"?"common/hd/turf.jpg":"grounds/"+n+"/ground.stad"])return Promise.resolve();if(!Vl.has(n)){let e=new Promise((t,i)=>{let s=document.createElement("script");s.src="payload/"+n+".js",s.onload=()=>{s.remove(),t()},s.onerror=()=>{s.remove(),i(Error("离线文件缺失 · "+n))},document.head.append(s)}).finally(()=>Vl.delete(n));Vl.set(n,e)}return Vl.get(n)}function A0(n){if(!(!vi||!n))for(let e of Object.keys(vi))e.startsWith("grounds/"+n+"/")&&delete vi[e]}var E0=n=>vi?.[n]||"./"+(globalThis.PG_MEDIA?.[n]||n);async function qv(n,e,t=()=>{}){if(vi&&vi[n]){let c=vi[n].split(",")[1];if(Uint8Array.fromBase64)return Uint8Array.fromBase64(c);let h=atob(c),d=new Uint8Array(h.length);for(let u=0;u<d.length;u++)d[u]=h.charCodeAt(u);return d}let i=await fetch(E0(n),{signal:e});if(!i.ok)throw Error(n+" "+i.status);let s=Number(i.headers.get("Content-Length"));if(!s||!i.body)return new Uint8Array(await i.arrayBuffer());let r=i.body.getReader(),a=[],o=0;for(;;){let{done:c,value:h}=await r.read();if(c)break;a.push(h),o+=h.byteLength,t(Math.min(1,o/s)*.38)}let l=new Uint8Array(o);o=0;for(let c of a)l.set(c,o),o+=c.byteLength;return l}var Gl=new Map;async function Jh(n,e=!0,t=8){return n.startsWith("common/")&&!n.endsWith("-log.jpg")?(Gl.has(n)||Gl.set(n,T0(n,e,t).catch(i=>{throw Gl.delete(n),i})),Gl.get(n)):T0(n,e,t)}async function T0(n,e,t){let i=await new Yr().loadAsync(E0(n));return e&&(i.wrapS=i.wrapT=Xs),n.endsWith("-log.jpg")&&(i.wrapT=Wi),i.minFilter=mi,i.magFilter=rt,i.anisotropy=t,i.name=n,i}async function C0(n,e,t,i){await ur(n),i?.throwIfAborted();let s=await qv("grounds/"+n+"/ground.stad",i,t);t(.4);let r;if(typeof DecompressionStream<"u"){let A=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));r=new Uint8Array(await new Response(A).arrayBuffer())}else r=S0(s);t(.49),i?.throwIfAborted();let o=4+new DataView(r.buffer,r.byteOffset).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(r.subarray(4,o)));l.club={...e,...l.club},l.blocks.forEach(A=>A.name??=String(A.id).padStart(3,"0"));function c(A,I,D,T){let N=new Uint8Array(A*I);return ki.decodeVertexBuffer(N,A,I,r.subarray(o+D,o+D+T)),N}let h=l.indirect?c(l.indirect[0],4,...l.indirect.slice(1)):null,d=0,u=l.flood?c(l.flood[0],4,...l.flood.slice(1)):null,m=[],v=new Map;for(let[A,I,D,T,N,B]of l.meshes){let H=c(D,T,N,B),O=new Int32Array(H.buffer),W=new Uint16Array(H.buffer),V=new Float32Array(D*3),$=new Uint8Array(D*4),U=new Uint16Array(D*2);for(let k=0,J=0;k<D;k++,J+=T){let se=J>>2;V[3*k]=O[se]/4096,V[3*k+1]=O[se+2]/4096,V[3*k+2]=-O[se+1]/4096,$[4*k]=H[J+12],$[4*k+1]=H[J+13],$[4*k+2]=H[J+14],$[4*k+3]=H[J+15],T===20&&(U[2*k]=W[J/2+8],U[2*k+1]=W[J/2+9])}let Z=new Jt,he=v.get(D);if(!he){let k=D>65535?new Uint32Array(D*1.5):new Uint16Array(D*1.5);for(let J=0,se=0;J<D;J+=4,se+=6)k[se]=J,k[se+1]=J+1,k[se+2]=J+2,k[se+3]=J,k[se+4]=J+2,k[se+5]=J+3;he=new Nt(k,1),v.set(D,he)}Z.setIndex(he),Z.setAttribute("position",new Nt(V,3)),Z.setAttribute("tint",new Nt($,4,!0)),Z.setAttribute("uv",new Nt(U,2,!0)),h&&(A.startsWith("Seat_L")||Z.setAttribute("irradiance",new Nt(h.subarray(d,d+4*D),4,!0)),u&&!A.startsWith("Seat_L")&&Z.setAttribute("spotsLight",new Nt(u.subarray(d,d+4*D),4,!0)),d+=4*D),g0(Z,A,I),Z.computeBoundingSphere(),m.push({group:A,material:I,geometry:Z})}t(.64);let b=c(l.chairs,24,...l.chairData),p=new DataView(b.buffer),f=[],y=new Map,S=new Map;for(let[A,I]of l.blocks.entries())I.i=A,I.rows=new Map,I.start=I.first,I.end=I.first+I.count,y.set(I.id,I);for(let A=0;A<l.chairs;A++){let I=A*24,D=p.getFloat32(I,!0),T=p.getFloat32(I+8,!0),N=-p.getFloat32(I+4,!0),B=p.getFloat32(I+12,!0),H=p.getUint16(I+16,!0),O=b[I+18],W=b[I+19],V=b[I+20],$=b[I+21],U={x:D,y:T,z:N,a:B,id:H,row:O,no:W,flags:V,side:$,index:A,limited:b[I+22]||0},Z=y.get(H);if(!Z)throw Error("Missing stand "+H);Z.rows.has(O)||Z.rows.set(O,[]),Z.rows.get(O).push(U),f.push(U),S.set(H*65536+O*256+W,U)}let[w,M,x,g,_]=ua[e.slug];l.spots=l.spots.filter(A=>A.id!=="photo"),l.spots.splice(1,0,{id:"photo",pos:w,look:M,fov:x,light:g,ev:_}),l.spots.forEach(A=>{if(A.eye=Zn(A.pos),A.target=Zn(A.look),A.seat?.length===3){let[I,D,T]=A.seat,N=S.get(I*65536+D*256+T);N&&(A.anchor=N.index),A.seat=null}if(["clubSeat","chairs"].includes(A.id)||l.club.slug==="mci"&&A.id==="detail"){let I=.968,D=A.target;for(let T of f){if(T.flags&8||A.id==="clubSeat"&&!(T.flags&32))continue;let N=(T.x-D.x)**2+(T.y+.572-D.y)**2+(T.z-D.z)**2;N<I&&(I=N,A.anchor=T.index)}}});let R=Object.fromEntries(l.spots.map(A=>[A.id,A]));return{...l,geos:m,locations:f,spots:R,parts:y,lookup:S,instanceLight:h?.subarray(d),instanceLights:u?.subarray(d)}}var dr=()=>new Promise(n=>requestAnimationFrame(n));function Xv(n){let e=new _i,t=[],i=[],s=[];e.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[o,l]of n.data.lights.entries()){let c=n.data.beams?.[o]||n.data.club.lampAim?.[o];t.push(...Zn(l).toArray()),i.push(o*23.3%7.05);let h=c?Zn(c).normalize():new F(-l[0]*.56,-l[2],l[1]*.53).normalize();s.push(h.x,h.y,h.z,c?Ft.clamp(Math.sqrt(c[3]),.49,1.64):1)}e.setAttribute("direction",new St(new Float32Array(s),4)),e.setAttribute("lens",new St(new Float32Array(t),3)),e.setAttribute("id",new St(new Float32Array(i),1)),e.instanceCount=i.length;let r=new Oe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,blending:Zr,vertexShader:`
    attribute vec3 lens;
    attribute vec4 direction;
    attribute float id;
    uniform float night,dusk,closedRoof;
    varying vec2 xy;
    varying float gain;
    void main(){
     xy=position.xy;
     vec3 aim=normalize(direction.xyz);
     vec3 sight=normalize(cameraPosition-lens);
     float alignment=max(0.,dot(aim,sight));
     vec4 mv=viewMatrix*vec4(lens+aim*.26,1.);
     gain=(.67+.145*cos(id))*smoothstep(.26,.937,alignment)*closedRoof*direction.w;
     gain*=.135+.54*dusk+1.64*night;
     mv.z+=.24;
     mv.xy+=xy*(2.33+night*4.13+dusk*2.16+min(3.22,-mv.z*.0125));
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
   varying vec2 xy;
   varying float gain;
   uniform float night,dusk,hdr;
   uniform vec4 floodWhite;
   void main(){
     float r=length(xy);
     float a=max(0.,1.-r);
     float iris=exp(-43.*r*r)+.32*exp(-9.4*r*r)+.095*a;
     float spikes=pow(a,3.)*(exp(-59.*abs(xy.y))+.53*exp(-76.*abs(xy.x)));
     float core=exp(-610.*r*r);
     vec3 glow=vec3(.455,.714,1.)*iris*.207+vec3(.86,.945,1.)*(core+.163*spikes);
     vec3 veil=vec3(.361,.61,.894)*(.025*exp(-4.6*r*r)+.016*a*a*a);
     glow=mix(glow,(vec3(1.,.906,.747)*(.191*iris)+vec3(1.,.981,.827)*(core+.16*spikes)),floodWhite.a);
     veil*=mix(vec3(1.),vec3(2.24,1.17,.652),floodWhite.a);
     vec3 hdrGlow=(glow*1.86+veil)*gain*a;
     gl_FragColor=vec4(hdr>.5?hdrGlow:glow*gain*a,1.);
   }`}),a=new nt(e,r);a.name="LED banks · lens bloom",a.frustumCulled=!1,a.renderOrder=154,n.scene.add(a)}var Yv=cr+`
uniform sampler2D frame,depth,depthSun,halo0,halo1,halo2,halo3;
uniform float hdr,exposure,autoEV,haloAmount,photoMeter;
uniform sampler2D lightReading;
uniform mat4 sunMatrix,cam;
uniform vec3 origin,sun;
uniform vec4 params;
uniform vec2 imageSize;
uniform float night,dusk,diffuseSky,focusDist,aperture,aoStrength,closedRoof,haze;
varying vec2 uv0;
float saturate(float a){return clamp(a,.0,1.);}
float linearDepth(vec2 p){
 float dn=texture2D(depth,p).x;
 return params.x*params.y/(params.y-dn*(params.y-params.x));
}
vec3 pos(vec2 uv){
 return vec3((uv*2.-1.)*params.zw,-1.)*linearDepth(uv);
}
float noise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 lightFog(vec3 D,float end,float stochastic){
 // Transmittance is integrated along the viewing ray in the same shadow volume as the pitch.
 float l=min(175.,end);
 vec3 p=(sunMatrix*vec4(origin,1.)).xyz*.5+.5;
 vec3 q=(sunMatrix*vec4(D,0.)).xyz*.5;
 float phase=pow(saturate(dot(D,sun)),5.5);
 float v=0.;
 const float count=21.;
 for(int i=0;i<21;++i){
   float t=(float(i)+stochastic)/count;
   vec3 s=p+q*l*t;
   float dt=texture2D(depthSun,s.xy).x;
   float shadow=step(s.z-.000015,dt);
   float altitude=t*l*D.y+origin.y;
   float mask=1.-smoothstep(31.,51.,altitude);
   v+=shadow*mask*(1.-.59*t);
 }
 v=v/count;
 return mix(vec3(.377,.511,.556),vec3(1.,.572,.235),dusk)*v*(l*.00104)*(.28+2.84*phase)*(.23+1.05*dusk)*haze;
}
float localAmbient(vec3 center,float random){
 vec3 dX=dFdx(center),dY=dFdy(center);
 vec3 N=normalize(cross(dX,dY));
 if(center.z< -218.||center.z>-.041)return 1.;
 float sampleRad=clamp(.031*(-center.z),.019,1.6);
 float minR=2./imageSize.y;
 float size=clamp((sampleRad/(-center.z))/params.w*.56,minR,.064);
 vec2 k=size*vec2(imageSize.y/imageSize.x,1.);
 float total=0.;
 for(int i=0;i<12;i++){
    float fi=float(i),a=2.39996323*fi+random*6.28;
    vec2 hit=uv0+k*vec2(cos(a),sin(a))*sqrt((fi+.33)/12.);
    vec3 offset=pos(hit)-center;
    float r=length(offset);
    float f=saturate(1.-r*r/(sampleRad*sampleRad));
    float c=max(.0,dot(N,offset)/max(.0001,r)-.138);
    total+=f*c;
 }
 return clamp(1.-aoStrength*total*.24,.55,1.);
}
vec3 dof(vec3 rgb,float z,float phi){
 float rad=min(.0128,aperture*abs(z-focusDist)/max(z,.021));
 if(rad<.75/imageSize.y)return rgb;
 vec2 radius=rad*vec2(imageSize.y/imageSize.x,1.);
 float n=1.;
 for(int i=0;i<32;i++){
    float j=float(i)+.5,t=phi+2.39996323*j;
    vec2 delta=radius*sqrt(j/32.)*vec2(cos(t),sin(t));
    vec2 p=uv0+delta;
    float d=linearDepth(p);
    float w=1.-smoothstep(.009,.178,abs(d-z)/max(.01,z))*.27;
    rgb+=texture2D(frame,p).rgb*w;n+=w;
 }
 return rgb/n;
}
vec3 rolloff(vec3 c){
  vec2 reading=texture2D(lightReading,vec2(.5)).rg;
  float sensor=mix(reading.x,reading.y,.261);
  float ev=clamp(-2.584-sensor-autoEV,-.184,2.18);
  return stock(c,exposure+autoEV+ev*photoMeter);
}
void main(){
 vec3 here=pos(uv0);float z=-here.z;
 float rand=noise(gl_FragCoord.xy);
 vec3 color=texture2D(frame,uv0).rgb;
 float scale=localAmbient(here,rand);
 if(aperture>.0)color=dof(color,z,rand*6.28);
 color*=mix(1.,scale,smoothstep(.054,.164,z));
 vec3 ray=normalize(mat3(cam)*here);
 if(haze>.01&&night<.5&&diffuseSky<.5&&origin.y<49.&&closedRoof>.5){
   vec3 scattering=lightFog(ray,length(here),rand);
   color=hdr>.5?color+scattering*.395:1.-(1.-color)*(1.-scattering);
 }
 if(hdr>.5){
   vec3 halo=texture2D(halo0,uv0).rgb*.393+texture2D(halo1,uv0).rgb*.26+texture2D(halo2,uv0).rgb*.186+texture2D(halo3,uv0).rgb*.161;
   color+=halo*haloAmount*(.064+night*.16+.096*dusk);
   color=rolloff(color);
 }
 vec2 v=uv0*2.-1.;
 float corner=dot(v,v);
 float vignette=1.-.065*pow(corner,1.33);
 color*=vignette;
 // Emulate gentle highlight rolloff, a cooler black point and warm late-afternoon exposure.
 vec3 lifted=vec3(.011,.014,.019);
 color=lifted+color*(1.-lifted);
 float brightness=dot(vec3(.2126,.7152,.0722),color);
 float grad=mix(1.012,1.038,dusk)+.028*night;
 color=grad*(color-.39)+.39;
 color=mix(vec3(dot(vec3(.2126,.7152,.0722),color)),color,.978+.039*dusk);
 color+=vec3(.018,.004,-.008)*dusk*smoothstep(.07,.63,brightness);
 color+=(rand-.5)*.013;
 gl_FragColor=vec4(max(color,vec3(.002,.005,.011)),1.);
}
`,Hl=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,Xv(e);let i=new Jt;i.setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:ne(null),halo1:ne(null),halo2:ne(null),halo3:ne(null),haloAmount:ne(1),lightReading:ne(null),photoMeter:ne(0),frame:ne(null),depth:ne(null),cam:ne(e.camera.matrixWorld),origin:ne(e.camera.position),params:ne(new Te),imageSize:ne(new qe),focusDist:ne(4),aperture:ne(0),aoStrength:ne(1),haze:ne(1)},this.m=new Oe({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 uv0;void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:Yv}),this.mesh=new nt(i,this.m),this.mesh.frustumCulled=!1,this.finalScene=new Ii,this.finalScene.add(this.mesh),this.camera=new ci(-1,1,1,-1,0,1),this.halation=new Ol(i,this.camera)}resize(e,t,i){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new Xt(e,t,kt);s.minFilter=Ve,s.magFilter=Ve,this.fb=new it(e,t,{samples:i,type:this.hdr?Vt:Yt,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,i=this.renderer,s=this.inputs,r=!this.active||e.quality==="low"||e.compact&&e.quality!=="high";if(r||!this.hdr){let p=e.data.spots[e.viewId],f=p?.anchor;if(f!==void 0&&e.macro){let y=(e.data.instanceLight?.[4*f+1]??48)/255,S=e.data.locations[f],w=e.data.club.colors[S.flags&3],M=parseInt(w.slice(0,2),16)*.2126+parseInt(w.slice(2,4),16)*.7152+parseInt(w.slice(4),16)*.0722,g=e.viewId.startsWith("haynes")?1.76:Ft.clamp(1.53-1.78*y-(M-53)*.006,.25,1.72),_=t.getWorldDirection(new F),R=p.target.clone().sub(p.eye).normalize();s.autoEV.value+=g*(1-.49*s.night.value)*(1-.4*s.diffuseSky.value)*Ft.smoothstep(_.dot(R),.49,.93)}}if(r)return s.hdr.value=0,i.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[a,o]=i.getDrawingBufferSize(s.imageSize.value).toArray(),l=a*o>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:i.capabilities.maxSamples);(!this.fb||this.fb.width!==a||this.fb.height!==o||this.fb.samples!==l)&&this.resize(a,o,l);let c=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,c*t.aspect,c),s.haze.value=this.haze?1:0;let h=t.position.y<.225&&Math.abs(t.position.x)<41,d=e.viewId==="dew",u=e.viewId==="grass",m=e.viewId==="jet"||e.viewId==="droplets";s.focusDist.value=d?.085:u?.213:m?Math.hypot(t.position.x+11.54*e.data.club.width/68,t.position.y-.104,t.position.z-10.6*e.data.club.length/105):e.macro||(h?.74:2),s.aperture.value=this.bokeh?d?.0086:u?.0063:m?.0052:e.macro?Math.min(.0056,.0031/e.macro):0:0,["clough","riverline"].includes(e.viewId)&&h&&this.bokeh&&(s.focusDist.value=79.5,s.aperture.value=119e-6),s.aoStrength.value=e.dining?2.57:e.macro?1.32:1.03,i.setRenderTarget(this.fb),i.clear(),i.render(e.scene,t),e.stats={calls:i.info.render.calls,tri:i.info.render.triangles,blades:e.grass.lastCount};let b=["fixing","chairBack","chairMark","chairRun","chairs","haynesPin","haynesTimber","bobbyRow","clubSeat"].includes(e.viewId)?e.viewId.startsWith("haynes")?.968:.842:e.macro?.633:m||u?.409:.107;s.photoMeter.value=b*(1-.49*e.uniforms.night.value),this.hdr&&this.halation.apply(i,this.fb,s),i.setRenderTarget(null),i.render(this.finalScene,this.camera),s.hdr.value=0}};var fr={radiusM:.0955,emitterM:.105,vertical:24.6,velocity:20.47,drag:.288,baseM:.021,heads:[[-34.65,-53,45,78,1,.252],[-34.65,-31.8,0,169,2,.734],[-34.65,-10.6,0,169,3,.334],[-34.65,10.6,0,169,0,.052],[-34.65,31.8,0,169,1,.888],[-34.65,53,-45,78,2,.842],[34.65,-53,135,78,0,.914],[34.65,-31.8,180,169,1,.104],[34.65,-10.6,180,169,2,.412],[34.65,10.6,180,169,3,.838],[34.65,31.8,180,169,0,.382],[34.65,53,225,78,1,.044],[-11.55,-53.14,90,143,3,.824],[11.55,-53.14,90,143,1,.722],[-11.55,53.14,-90,143,2,.738],[11.55,53.14,-90,143,0,.872],[-11.54,-31.8,-36,360,3,.124],[-11.54,-10.6,-36,360,0,.505],[-11.54,10.6,-36,360,1,.982],[-11.54,31.8,-36,360,0,.588],[11.54,-31.8,155,360,3,.312],[11.54,-10.6,155,360,2,.154],[11.54,10.6,155,360,1,.114],[11.54,31.8,155,360,0,.192]]};var R0=`
attribute vec4 dice;
attribute vec3 origin;
attribute vec4 sweep;
attribute vec4 grain;
uniform vec3 sun;
uniform float seconds,night,dusk,diffuseSky,flow,pointScale;
uniform vec2 screenSize;
uniform vec4 hydraulics;
uniform sampler2D fieldLight;
uniform float closedRoof,dawn;
varying vec2 xy;
varying vec4 tint;
varying float haze;
const float TURN=6.28318530718;
float sat(float x){return clamp(x,0.,1.);}
float angleAt(float t){
  float u=sweep.z+t*sweep.w;
  float f=fract(u);
  float triangle=1.-4.*abs(f-.5);
  return sweep.y>5.99?sweep.x+TURN*u:sweep.x+.5*sweep.y*triangle;
}
void main(){
  xy=position.xy;
  float large=step(.571,dice.x);
  float low=step(.896,dice.x)*(1.-step(.934,dice.x));
  float dust=step(.797,dice.x)*(1.-low);

  float age=fract(grain.w+seconds/1.966)*1.966;
  float t=seconds-age;
  float bearing=angleAt(t);
  float wave=sin(t*9.31+sweep.x)*.426+sin(t*21.04+sweep.y)*.226;
  float fine=dice.y+dice.z+grain.x-1.5;
  float width=(.005+.032*large+.034*dust)*(.634+grain.z*.793);
  float ratio=mix(1.-large*(.028+.409*grain.y)+.067*dust,.62,low);
  float speed=hydraulics.x*ratio*(.979+.064*dice.w+.008*wave);
  float elev=mix(hydraulics.y,.20595,low)+width*fine+.002*wave+.014*sin(t*2.2)*large;
  float turn=bearing+width*(grain.z+dice.z-1.)+.0016*wave;
  float drag=hydraulics.z+(.106+grain.x*.247)*large+.272*dust;
  float vy=sin(elev)*speed;
  vec2 dir=vec2(cos(turn),-sin(turn));
  vec2 wind=vec2(.518,-.255)+.075*vec2(cos(t),sin(t));
  vec2 v0=cos(elev)*speed*dir;
  float fall=9.81/drag;
  float e=exp(-age*drag);
  float k=(1.-e)/drag;
  float altitude=hydraulics.w-.0208*low+(vy+fall)*k-age*fall;
  vec2 horizontal=origin.xz+dir*.0451+v0*k+wind*(age-k);
  float arc=sat(age*1.17);
  float broken=pow(sat(age*.98),1.86);
  horizontal+=vec2(-dir.y,dir.x)*(grain.y+grain.z-1.)*broken*(.568+large*.525+dust*.764);
  altitude+=(dice.z+grain.y-1.)*broken*(.731+large*.417+dust*.362);
  vec3 vel=vec3((v0.x-wind.x)*e+wind.x,(vy+fall)*e-fall,(v0.y-wind.y)*e+wind.y);
  // High droplets splash off the leaf tips in a short fan. Fine mist hangs a little longer.
  float splash=0.;
  if(vel.y<-.94&&altitude<.016){
     float hit=max(.0,(altitude-.016)/vel.y);
     float after=hit*(1.+.47*hit*max(0.,9.81/(-vel.y)-drag));
     float impulse=.29+grain.x*.981;
     vec2 spread=vec2(sin(grain.x*TURN*8.),cos(grain.x*TURN*8.));
     vec2 rebound=vel.xz*.096+spread*(.16+.462*dice.w)+wind;
     horizontal+=(rebound-vel.xz)*after;
     altitude=.016+after*(impulse-4.905*after);
     if(dust>.5)altitude+=.23*after;
     vel=vec3(rebound.x,impulse-9.81*after,rebound.y);
     splash=1.;
  }
  float dispersal=smoothstep(.012,.054,age);
  if(altitude<.012||flow<.001||dispersal<=.0){
    gl_Position=vec4(3.,3.,3.,1.);tint=vec4(0.);return;
  }
  vec3 wp=vec3(horizontal.x,altitude,horizontal.y);
  vec4 eye=viewMatrix*vec4(wp,1.);
  vec3 v=mat3(viewMatrix)*vel;
  vec2 axis=normalize(v.xy*max(.01,-eye.z)+v.z*eye.xy+vec2(.0001));
  vec2 normal=vec2(-axis.y,axis.x);
  float metres=max(.01,-eye.z)*2./(screenSize.y*projectionMatrix[1][1]);
  // A shutter width close to 1/160 s gives short streaks instead of glimmering points.
  float size=((.0021+.0018*grain.x+.0038*broken)*(1.-.58*splash)+dust*(.005+.172*arc))*(1.-.417*low);
  float radius=max(size,metres*(1.03+dust*.66));
  float widthPixel=sat(size/radius);
  float trail=max(radius,(.0017+.00193*grain.x)*length(v.xy))+.21*radius;
  eye.xy+=axis*position.x*trail+normal*position.y*radius;
  gl_Position=projectionMatrix*eye;
  vec3 view=normalize(cameraPosition-wp);
  float angle=sat(dot(view,-sun));
  float back=.61+2.11*pow(angle,5.)+3.143*pow(angle,31.);
  float glints=pow(sat(.5+.5*cos(dice.x*1517.+age*(11.65+15.4*grain.x))),12.);
  vec4 st=texture2D(fieldLight,vec2(.5+wp.x/82.,.5-wp.z/121.));
  float sunlit=mix(st.r,mix(st.g,st.b,dawn),dusk);
  float direct=mix(1.,sunlit,closedRoof)*.593+.407;
  vec3 sky=mix(vec3(.436,.604,.897),vec3(.49,.477,.549),dusk);
  vec3 light=mix(vec3(1.17,1.135,1.03),vec3(2.63,1.51,.698),dusk);
  vec3 color=sky*.83+light*back*(1.-diffuseSky)*direct*(.91+glints*1.24);
  float side=pow(max(.0,1.-abs(view.y)),3.);
  color=mix(color,vec3(.815,1.07,1.355)*(.94+1.368*glints+.26*side),night);
  float absorption=mix(.328,.354,arc)*(.84+.641*glints);
  absorption=mix(absorption,.471,large);
  absorption=mix(absorption,.0292+arc*.016,dust);
  float alpha=absorption*pow(widthPixel,.658)*pointScale*flow;
  alpha*=dispersal*mix(.33,1.,smoothstep(.021,.147,altitude))*(1.-.27*splash);
  alpha*=mix(.26,1.,smoothstep(.02,.19,age))*(1.-low*.211);
  alpha*=smoothstep(.046,.281,distance(cameraPosition,wp));
  alpha*=1.-.25*smoothstep(56.,150.,distance(cameraPosition,wp));
  tint=vec4(color,clamp(alpha,.0,.86));
  haze=dust;
}
`,I0=`
uniform float hdr,exposure;
varying vec2 xy;
varying vec4 tint;
varying float haze;
void main(){
 vec2 capsule=vec2(max(0.,abs(xy.x)-.45)*1.82,xy.y);
 float radial=mix(dot(capsule,capsule),dot(xy,xy),haze);
 float shape=(1.-smoothstep(.02,1.,radial))*(1.-haze*.37);
 if(shape<.001)discard;
 vec3 col=tint.rgb;
 gl_FragColor=vec4(hdr>.5?col:min(vec3(1.),pow(max(col,vec3(0.)),vec3(.45455))*exp2(exposure*.45455)),tint.a*shape);
}
`,P0=`
attribute vec3 origin;
attribute vec4 sweep;
uniform vec4 hydraulics;
uniform float seconds;
varying vec3 wp,N;
varying vec2 film;
const float TURN=6.28318530718;
float angleAt(float t){
  float u=sweep.z+t*sweep.w;
  return sweep.y>5.99?sweep.x+TURN*u:sweep.x+.5*sweep.y*(1.-4.*abs(fract(u)-.5));
}
void main(){
  float elapsed=position.x;
  float arc=position.y;
  float small=position.z;
  float age=elapsed*mix(.057,.048,small);
  float bearing=angleAt(seconds-age);
  float elevation=mix(hydraulics.y,.20595,small);
  vec3 axis=vec3(cos(bearing),0.,-sin(bearing));
  vec3 U=vec3(-axis.z,0.,axis.x);
  vec3 V=normalize(vec3(-axis.x*sin(elevation),cos(elevation),-axis.z*sin(elevation)));
  float k=hydraulics.z+.4*small;
  float drag=(1.-exp(-age*k))/k;
  float speed=hydraulics.x*mix(1.,.623,small);
  vec3 r=axis*(.0361+.00989*cos(elevation)+cos(elevation)*speed*drag);
  r.y=mix(.101,.0822,small)+.00989*sin(elevation)+(sin(elevation)*speed+9.81/k)*drag-9.81*age/k;
  float a=arc*TURN;
  float wave=sin(98.*elapsed-28.1*seconds+a*4.)*.093+cos(153.7*elapsed-43.932*seconds+a*3.)*.123;
  float radius=mix(.00527,.00243,small)*(1.+(.37+wave)*elapsed);
  N=cos(a)*U+sin(a)*V;
  film=vec2(elapsed,arc);
  wp=origin+r+N*radius;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,D0=`
uniform float night,dusk,hdr,seconds,exposure;
uniform vec3 sun;
varying vec3 wp,N;
varying vec2 film;
void main(){
  vec3 V=normalize(cameraPosition-wp);
  vec3 n=normalize(N);
  float a=film.y*6.283185;
  float b=film.x*175.-seconds*41.;
  float noise=.51*cos(b+sin(b*2.34+seconds)*2.+a*4.)+.42*sin(b*.474+3.*a);
  n=normalize(n+vec3(noise*.18,sin(8.*a+b)*.21,cos(5.*a-b)*.21));
  vec3 reflected=reflect(-V,n);
  float rim=pow(max(.0,1.-abs(dot(n,V))),2.46);
  float rail=exp2(-83.*pow(abs(reflected.y-.387),2.));
  float white=pow(max(.0,dot(reflected,sun)),21.);
  vec3 glint=mix(vec3(1.24,1.33,1.371),vec3(1.53,.978,.61),dusk)*white;
  float sky=smoothstep(.15,.65,reflected.y);
  vec3 water=mix(vec3(.056,.101,.107),vec3(.575,.692,.796),sky);
  water+=vec3(.097,.131,.182)*rim+vec3(.106,.111,.11)*noise;
  water+=mix(glint,vec3(.911,1.171,1.59)*rail,night);
  water+=mix(vec3(.29,.357,.419),vec3(.303,.336,.4),night)*(.371+film.x);
  float alpha=(.53+rim*.32+.113*noise)*(1.-smoothstep(.39,.991,film.x));
  gl_FragColor=vec4(hdr>.5?water:pow(max(vec3(.0001),water),vec3(.45455))*exp2(exposure*.45455),alpha);
}`;var pa=["jet","spray","watering","droplets"],Kh=Math.PI/180,jv=n=>n-Math.floor(n),Zv=n=>fr.heads.map(([e,t,i,s,r,a],o)=>({p:new F(e*n.width/68,0,-t*n.length/105),a:i*Kh,arc:s*Kh,index:r,phase:a,rate:1/(25+o%7*2.2),id:o})),Jv=(n,e)=>{let t=n.phase+n.rate*e;return n.arc>5.99?n.a+Math.PI*2*t:n.a+.5*n.arc*(1-4*Math.abs(jv(t)-.5))},Wl=new li,Kv=n=>()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,ql=class{constructor(e){this.world=e,this.nodes=[],this.zone=0,this.mode="dry",this.uniforms=e.uniforms,this.seconds=0,this.last=0,this.count=0,this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.meshes=e.data.geos.filter(t=>t.group.startsWith("Rotor •")),this.samples=[],this.drawing=new qe,this.sprayParams={...e.uniforms,flow:ne(1),seconds:ne(0),pointScale:ne(1),screenSize:ne(this.drawing),hydraulics:ne(new Te(fr.velocity,fr.vertical*Kh,fr.drag,fr.emitterM))}}get supported(){return this.meshes.length>0}preset(e){this.supported&&(pa.includes(e)?this.set("spray",0,0):e==="dew"&&this.set("damp"))}get running(){return this.mode==="spray"&&!this.paused}set(e,t=this.zone,i=this.seconds){this.mode=this.supported&&["damp","spray"].includes(e)?e:"dry",this.uniforms.sprinkling.value=+(this.mode==="spray");let s=this.zone;this.zone=Math.min(3,Math.max(0,Math.round(t)||0)),this.seconds=i,this.last=0,this.uniforms.damp.value=this.mode==="dry"?0:this.mode==="spray"?.77:1,this.mode==="spray"&&(this.nodes.length||this.create(),this.selection=Zv(this.world.data.club).filter(r=>r.index===this.zone),this.uniforms.emitters.value.forEach((r,a)=>{let o=this.selection[a]?.p;r.set(o?o.x:300,o?o.z:300)}),s!==this.zone&&(this.level="")),this.update()}advance(e){this.running&&this.last&&(this.seconds+=Math.min(.154,Math.max(0,(e-this.last)*.001))),this.last=e}create(){let e=this.world,t=this.meshes.map(({group:a,material:o,geometry:l})=>{let c=a.endsWith("head");l.deleteAttribute("irradiance"),l.deleteAttribute("spotsLight"),l.setAttribute("spotsLight",new St(new Uint8Array(96).map((m,v)=>v%4===0?204:v%4===1?109:0),4,!0));let h=e.paint(o),d=new Oe({name:"Rotors • "+o,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,side:We,defines:{ROTOR:1},uniforms:h.uniforms});d.defaultAttributeValues=h.defaultAttributeValues;let u=new Yi(l,d,24);return u.frustumCulled=!1,u.name=a+" / "+o,u.userData.key=c?"head":"body",u.userData.skipShadow=!0,u.instanceMatrix.setUsage(gi),u}),i=new Oe({name:"Droplets • drag and wind",uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,side:We,forceSinglePass:!0,vertexShader:R0,fragmentShader:I0}),s=new nt(new _i,i);s.name="Irrigation • moving jets",s.frustumCulled=!1,s.renderOrder=149,s.userData.skipShadow=!0;let r=new nt(new _i,new Oe({uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:P0,fragmentShader:D0,side:We,forceSinglePass:!0}));r.name="Irrigation • orifices",r.frustumCulled=!1,r.renderOrder=148,r.userData.skipShadow=!0,this.core=r,this.mist=s,this.nodes=[...t,s,r];for(let a of this.nodes)a.visible=!1,e.scene.add(a)}buildSpray(e){this.level=e;let t=e==="high"?13440:e==="low"?3192:7350,{selection:i}=this,s=new _i,r={origin:[3],sweep:[4],dice:[4],grain:[4]},a=t*i.length;for(let m in r)r[m].push(new Float32Array(a*r[m][0]));let o=0;for(let m of i){let v=Kv(15808+m.id*2713);for(let b=0;b<t;b++){let[p,f,y]=m.p.toArray();r.origin[1].set([p,f,y],3*o),r.sweep[1].set([m.a,m.arc,m.phase,m.rate],4*o);for(let S=0;S<4;S++)r.dice[1][o*4+S]=v(),r.grain[1][o*4+S]=v();o++}}s.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[m,[v,b]]of Object.entries(r))s.setAttribute(m,new St(b,v));s.instanceCount=a;let l=new _i,c=[],h=[],d=e==="low"?22:57,u=e==="low"?8:15;for(let m=0;m<=1;m++)for(let v=0;v<=d;v++)for(let b=0;b<=u;b++){let p=c.length/3,f=p+u+1;c.push(v/d,b/u,m),v<d&&b<u&&h.push(p,f,f+1,p,f+1,p+1)}l.setAttribute("position",new pt(c,3)),l.setIndex(h),l.setAttribute("origin",new St(new Float32Array(i.flatMap(m=>m.p.toArray())),3)),l.setAttribute("sweep",new St(new Float32Array(i.flatMap(m=>[m.a,m.arc,m.phase,m.rate])),4)),l.instanceCount=i.length,this.core.geometry.dispose(),this.core.geometry=l,this.mist.geometry.dispose(),this.mist.geometry=s,this.sprayParams.pointScale.value=Math.pow(8032/t,.71),this.count=a}update(){if(!this.nodes.length)return;let e=this.world,t=e.camera.position;if(!(this.mode==="spray"&&Math.abs(t.x)<173&&Math.abs(t.z)<206&&t.y<186)){this.nodes.forEach(r=>r.visible=!1);return}this.mist.visible=this.core.visible=!0;let s=e.quality==="high"?"high":e.compact||e.quality==="low"?"low":"auto";s!==this.level&&this.buildSpray(s),this.sprayParams.seconds.value=this.seconds,e.renderer.getDrawingBufferSize(this.drawing);for(let r of this.nodes){if(r===this.mist||r===this.core)continue;let a=0;for(let o of this.selection)o.p.distanceToSquared(t)>9025||(Wl.position.copy(o.p),Wl.rotation.y=r.userData.key==="head"?Jv(o,this.seconds):0,Wl.updateMatrix(),r.setMatrixAt(a++,Wl.matrix));r.count=a,r.visible=a>0,r.instanceMatrix.needsUpdate=!0}}encode(e){this.mode!=="dry"&&(e.set("water",this.mode),this.mode==="spray"&&(e.set("zone",this.zone),e.set("spray",this.seconds.toFixed(3)),this.paused&&e.set("freeze","1")))}restore(e){e?.has("water")&&(this.paused=e.get("freeze")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches,this.set(e.get("water"),+e.get("zone"),Math.min(86400,Math.max(0,+e.get("spray")||0))))}};var Xl=class{constructor(e){this.w=e,this.fields={microDepth:ne(null),microTransform:ne(new Be),microTexel:ne(0),activeEye:ne(new F)},this.cam=new ci(-.357,.357,.357,-.357,.01,1.97),this.centre=new F,this.lamp=new F(.7,.784,.253).normalize(),this.root=new Ii,this.last=-9}add(e){let{g:t,o:i}=e,s=new Oe({uniforms:i.material.uniforms,defines:{...i.material.defines,GRASS_SHADOW:1},vertexShader:i.material.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",colorWrite:!1,side:We,depthWrite:!0,depthTest:!0}),r=new nt(t,s);r.frustumCulled=!1,r.name="Turf • self-shadow",this.root.add(r)}update(e,t,i){let s=this.w,{renderer:r,uniforms:a}=s,{microDepth:o,microTransform:l,microTexel:c,activeEye:h}=this.fields;if(!i||e.y>.49||Math.abs(e.x)>41.4||Math.abs(e.z)>60.9||s.scrubbing){c.value=0;return}let d=t?2048:1280,u=a.night.value>.6||a.diffuseSky.value>.1?this.lamp:a.sun.value,m=a.clockTime.value,v=u.x+" "+u.z;if(c.value>0&&h.value.distanceToSquared(e)<144e-6&&v===this.key&&Math.abs(m-this.last)<.118&&d===this.map?.width)return;this.last=m,this.key=v,h.value.copy(e);let b=this.centre.copy(e);b.y=.012;let p=this.cam;p.position.copy(b).addScaledVector(u,.99),p.lookAt(b);for(let y of[new F(1,0,0),new F(0,1,0)]){y.applyQuaternion(p.quaternion);let S=y.dot(p.position),w=.714/d;p.position.addScaledVector(y,Math.round(S/w)*w-S)}if(p.updateMatrixWorld(!0),this.map?.width!==d){this.map?.depthTexture.dispose(),this.map?.dispose();let y=new Xt(d,d,kt);y.magFilter=y.minFilter=Ve,this.map=new it(d,d,{depthTexture:y,depthBuffer:!0,minFilter:Ve,magFilter:Ve,generateMipmaps:!1})}let f=r.getRenderTarget();try{r.setRenderTarget(this.map),r.clear(),r.render(this.root,p)}finally{r.setRenderTarget(f)}o.value=this.map.depthTexture,l.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),c.value=1/d}},L0=`
uniform sampler2D microDepth;
uniform mat4 microTransform;
uniform float microTexel;
float shadowCast(vec2 uv,float limit){
   float distance=limit-texture2D(microDepth,uv).r;
   return smoothstep(.00013,.000397,distance);
}
float leafCover(vec3 p){
   if(microTexel==.0)return .0;
   vec3 s=(microTransform*vec4(p,1.)).xyz*.5+.5;
   float bound=max(abs(.5-s.x),abs(.5-s.y));
   if(bound>.496)return .0;
   vec2 delta=vec2(.914,.443)*microTexel;
   float shade=.224*shadowCast(s.xy,s.z)
             +.194*(shadowCast(s.xy+delta,s.z)+shadowCast(s.xy-delta,s.z));
   delta=vec2(-delta.y,delta.x);
   shade+=.194*(shadowCast(s.xy+delta,s.z)+shadowCast(s.xy-delta,s.z));
   return shade*(1.-smoothstep(.339,.495,bound));
}`;var Qv=`
uniform float hdr,night,dusk,dawn,diffuseSky,closedRoof,damp,exposure;
uniform vec3 sun;
uniform sampler2D fieldLight;
varying vec3 world,turfColor;
varying vec4 param;
varying float painted;
varying vec3 bead;
float sat(float t){return clamp(t,0.,1.);}
void main(){
  vec2 q=bead.xy;
  float grain=fract(param.w*29.+param.y*53.);
  q.y*=.937+.117*grain;
  float d=dot(q,q);
  if(d>1.)discard;
  float z=sqrt(1.-d);
  vec3 N=vec3(q,z)*mat3(viewMatrix);
  vec3 V=normalize(cameraPosition-world);
  vec3 R=reflect(-V,N);
  float h=sat(R.y);
  float rim=pow(1.-z,2.71);
  float gr=1.-smoothstep(.01,.26,h);
  vec4 sky=texture2D(fieldLight,vec2(.5+world.x/82.,.5-world.z/121.));
  float pass=mix(1.,mix(sky.r,mix(sky.g,sky.b,dawn),dusk),closedRoof)*(1.-diffuseSky);
  // Packed environment: the lower hemisphere is dominated by turf refraction.
  vec3 ground=mix(turfColor*turfColor*.791,vec3(.718,.746,.705),sat(painted));
  vec3 air=mix(vec3(.549,.733,1.05),vec3(.991,.633,.337),dusk);
  float rail=exp2(-430.*pow(abs(R.y-.414),2.));
  float sharp=pow(sat(dot(R,sun)),41.);
  float caustic=pow(sat(1.-abs(length(q-vec2(-.109,-.414))-.312)),8.);
  vec3 reflected=air*(.432+.311*h)*(1.-night);
  reflected+=vec3(.168,.228,.294)*(.44+.43*rail)*(1.+night);
  vec3 color=ground*(.33+.87*caustic);
  color+=vec3(.137,.264,.059)*caustic*(1.-sat(painted));
  color+=mix(reflected,ground*.33,gr)*(.29+.63*rim);
  color+=air*2.92*sharp*pass*(1.-night);
  vec2 floodDir=vec2(.067+.323*grain,.245+.34*fract(grain*4.));
  float window=exp2(-(25.+19.*grain)*dot(q-floodDir,q-floodDir));
  color+=vec3(.738,.928,1.24)*(window*(.472+night+.514*grain)+rail*(.172+night*.511));
  float alpha=sat(.59+.36*rim+.48*window+.8*sharp+.19*rail)*bead.z;
  gl_FragColor=vec4(hdr>.5?color:pow(max(color,vec3(.0)),vec3(.45455))*exp2(exposure*.45455),alpha);
}
`;function N0(n,e){let{g:t,o:i}=n,s=new _i,r=[],a=[],o=[],l=[],c=[],h=[],d=(S,w,M)=>S.array[w*S.itemSize+M],{seed:u,blade:m,position:v,patchOrigin:b}=t.attributes,p=(n.steps+1)*(n.bands+1);for(let S=0;S<n.count;S++){let w=S*p;if((d(u,w,3)*17.47+d(u,w,0)*13.19)%1<.818)continue;let x=c.length/2;for(let[g,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){c.push(g,_),a.push(d(v,w,0),.668+.316*((d(u,w,1)*12.83+d(u,w,2)*9.13)%1),d(v,w,2)),r.push(d(u,w,2)*1.386-.693,d(m,w,1),d(m,w,2),d(m,w,3));for(let R=0;R<4;R++)o.push(d(u,w,R))}l.push(x,x+1,x+2,x,x+2,x+3),h.push(S)}s.setIndex(l);for(let[S,w,M]of[["position",a,3],["blade",r,4],["seed",o,4],["corner",c,2]])s.setAttribute(S,new pt(w,M));s.setAttribute("patchOrigin",b);let f=new Oe({uniforms:i.material.uniforms,defines:{...i.material.defines,BEAD:1},vertexShader:i.material.vertexShader,fragmentShader:Qv,transparent:!0,depthTest:!0,depthWrite:!1,side:We,forceSinglePass:!0}),y=new nt(s,f);return y.name="Dew • ryegrass",y.frustumCulled=!1,y.renderOrder=146,y.visible=!1,y.userData.skipShadow=!0,e.add(y),{node:y,edge:h}}var ex=`
#ifdef GRASS_SHADOW
uniform vec3 activeEye;
#endif
#ifdef BEAD
attribute vec2 corner;
varying vec3 bead;
#endif
attribute vec4 blade;
attribute vec4 seed;
attribute vec2 patchOrigin;
uniform vec4 ring,pitchInfo,groundGrade;
uniform float clockTime,wind,cellSize;
uniform sampler2D pitchMap,activeStencil;
uniform float historical,sprinkling;
uniform vec2 emitters[8];
${Ll}
uniform mat4 sunMatrix;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor,meadow;
varying vec4 param;
varying float painted,occluded;
uniform vec3 sun;
float square(float a){return a*a;}
float rect(vec2 p,vec2 corner){
 vec2 diff=p-corner;
 return abs(min(max(diff.x,diff.y),0.)+length(max(diff,vec2(0.))));
}
float whiteLine(vec2 at){
 vec2 p=abs(at);float W=pitchInfo.x,L=pitchInfo.y;
 float ds=min(rect(p,vec2(W,L)),abs(length(at)-9.15));
 if(p.x<W)ds=min(ds,p.y);
 if(p.y<L){
   if(p.y>L-17.5)ds=min(ds,rect(vec2(p.x,-p.y),vec2(20.16,16.5-L)));
   if(p.y>L-6.5)ds=min(ds,rect(vec2(p.x,-p.y),vec2(9.16,5.5-L)));
   if(p.y<L-16.5)ds=min(ds,abs(length(vec2(p.x,p.y-L+11.))-9.15));
   if(p.x<W)ds=min(ds,abs(length(vec2(p.x-W,p.y-L))-1.));
 }
 ds=min(ds,min(length(at),length(vec2(p.x,p.y-L+11.)))-.063);
 return 1.-smoothstep(.044,.068,ds+.009*(seed.y-.5));
}
void main(){
 vec2 v=fract((patchOrigin+.113)*vec2(.1031,.103));
 float random=fract((v.x+v.y)*dot(v+31.312,v.yx+.088)*13.);
 vec2 flip=mix(vec2(1.),vec2(-1.),step(vec2(.5),fract(random*vec2(5.2,17.7))));
 vec2 local=position.xz-cellSize*.5;
 vec2 root=patchOrigin+(random>.5?local.yx:local)*flip+cellSize*.5;
 #ifdef GRASS_SHADOW
  float d=distance(activeEye,vec3(root.x,.011,root.y));
 #else
  float d=distance(cameraPosition,vec3(root.x,.011,root.y));
 #endif
 float lod=(1.-smoothstep(ring.z*.761,ring.z,d))*(ring.x<.0001?1.:smoothstep(ring.x,ring.y,d));
 occluded=0.;
 if(sprinkling>.5&&d<1.22){
    for(int i=0;i<8;i++){
      vec2 toHead=root-emitters[i];
      float toCentre=dot(toHead,toHead);
      lod*=smoothstep(.0033,.0051,toCentre);
      if(toCentre<.18){
        float s=clamp(dot(-toHead,sun.xz)/max(.01,dot(sun.xz,sun.xz)),.0,.125/max(.29,sun.y));
        float shadow=length(toHead+s*sun.xz);
        occluded=max(occluded,1.-smoothstep(.025,.059,shadow));
      }
    }
 }
 if(lod<.003||abs(root.x)>pitchInfo.z-.007||abs(root.y)>pitchInfo.w-.007){
    gl_Position=vec4(3.,3.,3.,1.);return;
 }
 float t=position.y;
 float f=mod(floor((root.x+pitchInfo.x)*6./pitchInfo.x),2.)*2.-1.;
 float g=mod(floor((root.y+pitchInfo.y)*9./pitchInfo.y),2.)*2.-1.;
 float height=.0197+.0078*seed.x;
 float torn=smoothstep(.77,.997,seed.w);
 float bottom=1.-smoothstep(.08,.301,seed.x);
 height-=.0039*torn+.0049*bottom;
 height+=.00086*sin(seed.w*118.33+root.x*6.18)*t;
 #ifdef THATCH
   height*=.49+.16*seed.w;
 #endif
 height+=(.00047*(2.*seed.z-1.)+.00024*torn)*blade.x*t*t;
 vec2 dir=(random>.5?blade.wz:blade.zw)*flip;
 float clutch=.84+.27*seed.x+.093*sin(root.x*52.181+root.y*34.);
 vec2 mown=vec2(.213*g,.314*f)*clutch;
 // Each ribbon bends towards the last mower pass. Width varies with distance only at LOD transitions.
 float breeze=(.72+wind*.28)*sin(dot(root,vec2(1.8,2.7))+clockTime*.93)*.0018;
 float curl=smoothstep(.754,.999,seed.y);
 vec2 bend=(height*(dir*(.221+.52*seed.y+.233*torn)+mown)*(.207*t+.743*t*t+.191*t*t*t*curl)+vec2(breeze*t*t,0.))*lod;
 bend+=vec2(dir.y,-dir.x)*(.00134*seed.z-.0006)*sin(3.14159*t)*lod;
 float width=blade.y*ring.w*mix(1.,.76,t*t)*lod;
 width*=1.-smoothstep(.596,1.014,t)*(.31+.66*seed.w);
 float twist=(seed.x-.46)*1.596*t-.118*curl;
 dir=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*dir;
 vec2 off=vec2(dir.y,-dir.x)*width*blade.x;
 #if defined(RIBBED) || defined(BEAD)
   float midrib=width*(1.-abs(blade.x))*(.18+.295*seed.y)*(.51+.49*sin(3.04*t));
   off+=dir*midrib;
 #endif
 vec2 leaf=root+bend+off;
 float rise=t*height-(.0011+.0059*curl+.0025*torn)*t*t*t;
 world=vec3(leaf.x,rise*lod+.00042,leaf.y);
 #ifdef GRASS_SHADOW
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  return;
 #endif
 shadowUv=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
 vec2 uv=vec2(.5+root.x*.5/pitchInfo.z,.5-root.y*.5/pitchInfo.w);
 vec3 c=texture2D(pitchMap,uv).rgb*groundGrade.rgb;
 meadow=c;
 c+=vec3(.026,.02,-.006)*(seed.z-.5);
 c*=mix(vec3(.80,.84,.76),vec3(1.08,1.115,1.07),seed.y);
 c+=vec3(.117,.041,-.01)*smoothstep(.836,.995,seed.z);
 c+=vec3(-.024,-.007,.032)*smoothstep(.841,.956,seed.x);
 c+=vec3(.082,.039,-.041)*smoothstep(.89,1.,t)*smoothstep(.44,.92,seed.w);
 c*=1.+.068*sin(root.x*94.+root.y*213.+seed.w*15.);
 #ifdef THATCH
  c=mix(c*vec3(.78,.768,.693),vec3(.608,.457,.221),smoothstep(.638,.987,seed.z)*.85);
 #endif
 turfColor=c;
 painted=whiteLine(leaf);
 if(historical>.5&&inMark(root))painted=max(painted,textureLod(activeStencil,touchline(root),.74).a*.93);
 param=vec4(t,seed.w,blade.x,seed.z);
 #ifdef BEAD
   float show=1.-smoothstep(.52,.91,d);
   float rad=(.000231+.000611*pow(fract(51.*seed.x+7.*seed.z),1.76)+.000184*seed.z)*show;
   vec4 pt=viewMatrix*vec4(world,1.);
   pt.xy+=corner*rad;
   pt.z+=(.40+.292*seed.x)*rad;
   bead=vec3(corner,show);
   gl_Position=projectionMatrix*pt;
 #else
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 #endif
}
`,tx=`
${L0}
${Il}
${cr}
uniform float autoEV;
uniform sampler2D closeDepth;
uniform mat4 closeMatrix;
uniform float shadowPitch,shadowResolution;
uniform vec3 sun;
uniform vec4 pitchInfo,floodWhite,returns,air;
uniform float night,dusk,dawn,diffuseSky,closedRoof,hdr,exposure,damp;
uniform sampler2D depthSun,fieldLight,photometry;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor,meadow;
varying vec4 param;
varying float painted,occluded;
void main(){
 vec3 crossLeaf=cross(dFdx(world),dFdy(world));
 vec3 n=dot(crossLeaf,crossLeaf)>1e-23?normalize(crossLeaf):vec3(0.,1.,0.);
 float radius=distance(world,cameraPosition);
 float footprint=max(fwidth(param.z)*.37,fwidth(param.x)*2.32);
 float carpet=smoothstep(.461,2.496,radius)*(.617+.383*smoothstep(.11,.584,footprint));
 vec3 V=normalize(cameraPosition-world);
 float glow=1.-abs(dot(n,V));
 float lambert=.38+.62*abs(dot(n,sun));
 // Subpixel blades may cover an MSAA sample whose pixel centre is beyond the triangle.
 float t=clamp(param.x,0.,1.);
 float edge=clamp(param.z,-1.,1.);
 float l=texture2D(depthSun,shadowUv.xy).r;
 float light=smoothstep(-.0001,.00012,l-shadowUv.z+.00015);
 vec4 field=texture2D(fieldLight,vec2(.5+world.x/82.,.5-world.z/121.));
 float sunPass=mix(field.r,mix(field.g,field.b,dawn),dusk);
 light=mix(light,sunPass,closedRoof)*(1.-diffuseSky)*(1.-.91*clamp(occluded,.0,1.));
 if(shadowResolution>.5&&light>.001&&night<.9){
    vec3 q=(closeMatrix*vec4(world+vec3(.0,.55*shadowPitch,0.),1.)).xyz*.5+.5;
    if(max(abs(q.x-.5),abs(q.y-.5))<.489){
       float mask=texture2D(closeDepth,q.xy).r;
       light*=smoothstep(-1.3,.8,(mask-q.z)*230./shadowPitch+1.8);
    }
 }
 float canopy=0.;
 #if defined(RIBBED) || defined(THATCH)
   canopy=leafCover(world);
   light*=1.-.879*canopy;
 #endif
 float back=pow(max(0.,dot(-V,sun)),6.);
 float glint=pow(max(0.,dot(n,normalize(V+sun))),14.);
 vec3 sunColor=mix(vec3(1.14,1.086,.84),vec3(2.47,1.27,.49),dusk);
 vec3 diffuse=mix(returns.z,1.,dusk)*vec3(.265,.357,.412)*(.093+mix(.96,field.a,closedRoof))*(1.+1.42*diffuseSky)+mix(returns.w,1.,dusk)*light*sunColor*sun.y*(.66+lambert*.72);
 diffuse*=vec3(1.+1.38*air.z,1.+.31*air.z,1.-1.26*air.z);
 float pitchLux=texture2D(photometry,vec2(.5+world.x/82.,.5-world.z/121.)).r;
 diffuse+=dusk*vec3(.057,.073,.109);
 diffuse=mix(diffuse,floodWhite.rgb*(.139+pitchLux*1.33)*(.867+.29*lambert),night);
 vec3 base=mix(clamp(turfColor,vec3(.041),vec3(.84))*vec3(.941,.837,.881),vec3(.86,.907,.87),clamp(painted,0.,1.));
 vec3 rgb=base*sqrt(diffuse);
 float detail=1.-smoothstep(.147,.99,radius);
 float tuft=mix(.841+.116*t,.219+.757*pow(t,.867),detail*.704+.296);
 tuft*=1.-canopy*(.29*night+.18*diffuseSky+.052);
 tuft*=1.-.132*detail*(1.-t);
 rgb*=tuft+.032*glow;
 float veins=(.72+.156*cos(22.*edge+.3*sin(t*7.))+.22*exp(-144.*edge*edge));
 rgb*=mix(1.,.88+.186*veins,1.-smoothstep(.1,.57,fwidth(param.z)));
 rgb*=.912+.088*abs(edge);
 #ifdef RIBBED
   float fine=1.-smoothstep(.112,.315,fwidth(param.z));
   float fineveins=cos(52.37*edge+param.w+t*.46);
   float ridges=exp(-91.*edge*edge);
   float dryTip=smoothstep(.968,.995,t)*smoothstep(.342,.996,param.w);
   float sliver=pow(abs(edge),8.);
   rgb*=1.+fine*(.026*fineveins-.067*ridges+.037*sliver);
   rgb+=fine*vec3(.094,.137,.069)*ridges*t*(.49+light*.77);
   rgb+=vec3(.215,.115,.043)*dryTip*(1.-.55*painted);
   float haze=pow(max(.0,1.-abs(dot(n,V))),6.);
   rgb+=vec3(.081,.133,.043)*light*t*(haze+sliver*.55)*fine;
 #endif
 rgb+=vec3(.11,.155,.064)*light*t*t*(.17+.73*back)*(1.-night);
 rgb+=vec3(.21,.225,.092)*light*glint*clamp(param.y,0.,1.)*t*(1.-night);
 rgb+=vec3(.034,.054,.025)*t*t*t*t;
 rgb=mix(rgb,vec3(dot(rgb,vec3(.27,.66,.07))),.052);
 rgb+=vec3(.121,.075,.022)*smoothstep(.942,1.,t)*smoothstep(.6,.986,param.w);
 float sheen=pow(1.-abs(V.y),2.64)*t;
 float paintedLight=clamp(painted,0.,1.);
 rgb*=mix(vec3(1.),mix(vec3(.99,1.065,.956),vec3(1.076,.997,.929),paintedLight),night);
 rgb+=night*vec3(.052,.062,.013)*sheen;
 // Broad, softly varying highlights where the mown tips turn towards a bank of lights.
 vec3 bounce=normalize(V+vec3(.424,.746,.537));
 float spec=pow(abs(dot(n,bounce)),19.);
 rgb+=night*vec3(.12,.15,.111)*spec*t*t*clamp(param.y,0.,1.);
 float distanceToLine=pitchInfo.y-abs(world.z);
 float rows=distanceToLine<16.5?distanceToLine/5.5:3.+(distanceToLine-16.5)*6./(pitchInfo.y-16.5);
 float m=sign(world.z)*(1.-2.*smoothstep(-.024,.024,sin(3.14159265*rows)));
 float bare=1.-clamp(painted,0.,1.);
 float side=min(1.,abs(V.x)*1.16)*(1.-.69*V.y);
 float down=smoothstep(.055,.686,V.y);
 rgb*=mix(vec3(1.),vec3(.989,.991,.962)*(1.+.083*m*side)*(1.-.14*down),diffuseSky*bare);
 rgb+=vec3(.013,.008,.011)*max(0.,m)*side*diffuseSky*bare;
 // Translucent leaf tips pick up a cool glint at grazing angles.
 rgb+=bare*diffuseSky*vec3(.033,.022,.042)*(1.-smoothstep(.024,.296,V.y));
 rgb*=1.-.057*bare*(1.-night);
 if(damp>.002){
    float cap=smoothstep(.34,.981,t);
    float edgeReturn=pow(abs(edge),4.)*.561;
    float sparkle=pow(abs(dot(n,normalize(sun+V))),36.);
    float drop=pow(max(.0,1.-abs(t-.92)*16.),1.7)*smoothstep(.739,.982,param.w);
    vec3 iridescence=mix(vec3(.861,.96,1.),vec3(1.71,.949,.437),dusk);
    float rail=pow(max(0.,dot(n,normalize(vec3(.0,.63,-.78)+V))),14.);
    rgb*=1.-(.092+.052*(1.-t))*bare*damp;
    rgb+=damp*(vec3(.074,.087,.115)*(edgeReturn+.46*glow+.27*t)*cap+
        iridescence*light*(.337*sparkle+.15*drop)*cap*(1.-night)+
        vec3(.631,.781,1.)*(rail*.291+.139*drop)*night*cap);
 }
 // A distant sample covers several blades, so integrate the pile over
 // its projected footprint. The tuft colour and painted edges remain local.
 vec3 mean=meadow*vec3(.961,.859,.944);
 mean=mix(mean,vec3(dot(mean,vec3(.28,.58,.14))),.072);
 float fieldPass=light*(1.-night);
 vec3 pile=mean*(1.+m*side*diffuseSky*.046);
 pile=mix(pile,vec3(.763,.783,.765),paintedLight);
 vec3 expected=pile*sqrt(max(diffuse,vec3(.009)))*(1.+.064*diffuseSky+.054*fieldPass-.061*night);
 expected*=1.-.092*damp*bare;
 rgb=mix(rgb,expected,.863*carpet);
 rgb*=sqrt(max(.075,1.-groundCover(world)*(.884-.21*light*(1.-night))));
 rgb=clamp(rgb*(1.-.116*clamp(occluded,.0,1.)),vec3(0.),vec3(1.53));
 vec3 hdrLeaf=pow(rgb,vec3(2.2));
 gl_FragColor=vec4(hdr>.5?hdrLeaf:stock(hdrLeaf,autoEV+exposure),1.);
}
`;function ix(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function nx(n,e,t,i,s=1){let r=ix(i),a=new _i,o=[],l=[],c=[],h=[];for(let d=0;d<e;){let u=r()*n,m=r()*n,v=r()*.68,b=r()*.74,p=t>1?2+Math.floor(r()*4):1;for(let f=0;f<p&&d<e;f++,d++){let y=r()*6.28318,S=Math.cos(y),w=Math.sin(y),M=r(),x=38e-5+965e-6*r(),g=v+.32*r(),_=b+.26*r(),R=r(),A=o.length/3;for(let I=0;I<=t;I++){for(let D=0;D<=s;D++)o.push(u+S*.0026,I/t,m+w*.0026),l.push(2*D/s-1,x,S,w),c.push(g,_,M,R);if(I<t)for(let D=0;D<s;D++){let T=A+(s+1)*I+D,N=T+s+1;h.push(T,N,T+1,N,N+1,T+1)}}}}return a.setIndex(h),a.setAttribute("position",new pt(o,3)),a.setAttribute("blade",new pt(l,4)),a.setAttribute("seed",new pt(c,4)),a.setAttribute("patchOrigin",new St(new Float32Array(1024),2).setUsage(gi)),a}var Yl=class{constructor(e){this.w=e,this.levels=[],this.vp=new Be,this.frustum=new Pi,this.bounds=new bi,this.wind=ne(.35),this.shadows=new Xl(e),this.active=!0,this.lastCount=0}init(){for(let[e,[t,i,s,r,a,o,l,c=1]]of[[.25,3580,4,0,0,1.65,1],[.625,2360,2,1.16,1.69,4.85,1.57],[1.65,2030,1,3.54,4.79,13.4,2.33],[.25,3580,8,0,0,1.65,1,2],[.25,3390,3,0,0,.443,1.31]].entries()){let h=e===3,d=e===4,u=nx(t,i,s,95646+(h?0:e)*8641,c),m=ne(new Te(r,a,o,l)),v=new Oe({defines:h?{RIBBED:1}:d?{THATCH:1}:{},uniforms:{...this.w.uniforms,...this.shadows.fields,ring:m,wind:this.wind,cellSize:ne(t)},vertexShader:ex,fragmentShader:tx,side:We}),b=new nt(u,v);b.frustumCulled=!1,b.name="Mown ryegrass · tier "+e;let p={index:e,cell:t,count:i,steps:s,min:r,near:a,far:o,thickness:l,bands:c,g:u,o:b,ring:m};this.w.scene.add(b),this.levels.push(p),(h||d)&&this.shadows.add(p)}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let o of this.levels)o.o.visible=!1,o.dew&&(o.dew.node.visible=!1);return}this.levels.length||this.init();let i=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(i),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let o of this.levels){let{index:l,cell:c,count:h,steps:d,min:u,near:m,far:v,thickness:b,bands:p,g:f,o:y}=o;o.dew&&(o.dew.node.visible=!1);let S=a?.76:1,w=v*S,M=l===3?2:Math.ceil(w/c),x=Math.floor(t.x/c),g=Math.floor(t.z/c),_=f.attributes.patchOrigin,R=0;o.ring.value.set(u*S,m*S,w,b*(a?1.4:1));let A=this.bounds;if(t.y<w)for(let I=-M;I<=M;I++)for(let D=-M;D<=M;D++){let T=(x+I)*c,N=(g+D)*c,B=this.w.data.club.turf;if(T>B[0]||T+c<-B[0]||N>B[1]||N+c<-B[1])continue;let H=Math.hypot(T+c*.5-t.x,N+c*.5-t.z,t.y);if(H>w+c*.72||H<u*S-c*.72)continue;let O=t.y<.49&&H<(a?.265:r?.532:.433);l===3&&!O||l===0&&O||l===4&&a||(A.min.set(T-.02,-.001,N-.02),A.max.set(T+c+.02,.031,N+c+.02),!(l<3&&!s.intersectsBox(A)||a&&!s.intersectsBox(A))&&_.setXY(R++,T,N))}if(f.instanceCount=R,y.visible=R>0,R){_.clearUpdateRanges(),_.addUpdateRange(0,R*2),_.needsUpdate=!0;let D=Math.floor(h*(r?1:a?.37:.75));if(f.setDrawRange(0,D*d*6*p),this.lastCount+=R*D,(l===0||l===3)&&this.w.uniforms.damp.value>.01&&t.y<.93){o.dew||(o.dew=N0(o,this.w.scene));let{edge:T,node:N}=o.dew,B=T.findIndex(H=>H>=D);N.geometry.setDrawRange(0,6*(B<0?T.length:B)),N.geometry.instanceCount=R,N.visible=!0}}}this.shadows.update(t,r,!a&&this.levels[3].o.visible)}};var F0=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,sx=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,rx=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,vb=new li;function k0(n){return[0,2,4].map(e=>parseInt(n.slice(e,e+2),16))}var xb=Math.PI*2;function ax(n){let e=n.club.colors.map(k0),t=new Float32Array(n.chairs*16),i=new Float32Array(n.chairs*3);for(let s of n.locations){let r=s.index,a=r*16,o=Math.cos(s.a),l=Math.sin(s.a);t[a]=o,t[a+2]=-l,t[a+5]=1,t[a+8]=l,t[a+10]=o,t[a+12]=s.x,t[a+13]=s.y,t[a+14]=s.z,t[a+15]=1;let c=(1+.046*Math.sin(r*43.54)+.017*Math.sin(r*5412.73)+.031*Math.cos(s.id*2.181))/255,h=e[s.flags&3];for(let d=0;d<3;d++)i[r*3+d]=h[d]*c}return{mat:t,colors:i}}var Qh=class{constructor(e){this.world=e,this.nodes=[],this.last=new F(500,500,500);let t=e.data;this.cache=ax(t),this.sky=!!t.club.hospitalitySky,this.populations=Array.from({length:7},()=>[]),this.hidden=Array.from({length:7},()=>[]),this.prefix=new Int32Array(7),this.selected=new Pi,this.clip=new Be,this.rotation=new Xi,this.previousFov=-1,this.previousAspect=-1,this.motion=new Map,this.hinge=new Be,this.basis=new Be,this.pivot=new Be,this.pans=new Set,this.hasPadded=t.geos.some(i=>i.group.includes("Seat_L0Club"));for(let{group:i,material:s,geometry:r}of t.geos)if(i.startsWith("Seat_L")){let a=+i.slice(-1),o=i.includes("Trim")?530:[4100,27e3,t.chairs][a],l=new Yi(r,e.paint(s),o);if(l.frustumCulled=!1,l.count=0,l.instanceMatrix.setUsage(gi),t.instanceLight&&l.geometry.setAttribute("irradiance",new St(new Uint8Array(o*4),4,!0).setUsage(gi)),t.instanceLights&&l.geometry.setAttribute("spotsLight",new St(new Uint8Array(o*4),4,!0).setUsage(gi)),s==="shell"&&(l.instanceColor=new St(new Float32Array(o*3),3).setUsage(gi)),s==="number"){let h=r.attributes.uv,d=t.print.s18;for(let u=0;u<h.count;u++)h.setXY(u,(h.getX(u)-d[0])/d[2]>.5?1:0,(h.getY(u)-(1-d[1]-d[3]))/d[3]>.5?1:0);l.geometry.setAttribute("labelRect",new St(new Float32Array(o*4),4))}let c=i.includes("Alt");l.userData.lvl=i.includes("Club")?3+2*a:i.includes("Sky")?4+2*a:i.includes("Trim")?c?6:5:c?4:a,i.includes("Pan")&&this.pans.add(l),l.userData.skipShadow=!0,l.name=i+" "+s,e.scene.add(l),this.nodes.push(l)}}turn(e,t){let i=this.world.data.club.slug==="mci",s=!(this.world.data.locations[e].flags&32)&&!i,r=s?.298:.359,a=s?-.017:0,o=t*t*(3-2*t)*(s?1.411:1.415);this.pivot.makeTranslation(0,r,a).multiply(this.hinge.makeRotationX(o)).multiply(this.hinge.makeTranslation(0,-r,-a)),this.basis.fromArray(this.cache.mat,16*e).multiply(this.pivot);for(let l of this.pans){if(!l.count)continue;let c=this.populations[l.userData.lvl].indexOf(e);c<0||(l.setMatrixAt(c,this.basis),l.instanceMatrix.addUpdateRange(c*16,16),l.instanceMatrix.needsUpdate=!0)}}fold(e,t,i){if(!this.pans.size)return!1;e>=0&&!this.motion.has(e)&&this.motion.set(e,0);let s=!1;for(let[r,a]of this.motion){let o=r!==e,l=i?+!o:o?Math.max(0,a-2.26*t):Math.min(1,a+1.799*t);l!==a&&this.turn(r,l),l===0&&o?this.motion.delete(r):this.motion.set(r,l),s||=l>0&&l<1}return s}cameraPass(e){for(let t of this.nodes){let i=t.userData.lvl;t.count=e?this.prefix[i]:this.populations[i].length,t.visible=t.count>0}}setView(e,t=!1){let{data:i,compact:s,quality:r,camera:a}=this.world,{aspect:o,fov:l,quaternion:c}=a;if(!t&&this.last.distanceToSquared(e)<.46&&this.previousAspect===o&&Math.abs(l-this.previousFov)<.69&&this.rotation.angleTo(c)<.095)return;this.last.copy(e),this.previousAspect=o,this.previousFov=l,this.rotation.copy(c);let h=this.populations,d=this.hidden;h.forEach(R=>R.length=0),d.forEach(R=>R.length=0);let u=r==="high",m=r==="low"||s&&!u,v=Ft.clamp(.373/Math.tan(l*.008726646),1,3.88),b=Math.sqrt(v),p=(u?12.2:m?4.62:8.05)**2,f=(u?62:m?17:36)**2,y=(u?5.51:m?2.16:3.66)**2,S=this.selected.setFromProjectionMatrix(this.clip.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)).planes,w=i.locations,M=i.club.seatVariant==="timber",x=i.club.seatVariant==="charlton";for(let R=0;R<w.length;R++){let A=w[R];if(A.flags&8)continue;let I=e.x-A.x,D=e.y-A.y,T=e.z-A.z,N=I*I+D*D+T*T,B=!1,H=1.46+.122*Math.sqrt(N);for(let he=0;he<5;he++){let k=S[he],J=k.normal;if(J.x*A.x+J.y*(A.y+.47)+J.z*A.z+k.constant<-H){B=!0;break}}let O=M?(A.flags&3)===2:x&&(A.side===4||!!(A.flags&4)),W=A.flags&3,V=this.sky&&W===3?4:this.hasPadded&&A.flags&32?3:O?4:0,$=B?N:N/v,U=$<p&&h[V].length+d[V].length<4100?V:(B?N:N/(v*b))<f&&h[1].length+d[1].length<27e3?this.sky&&V>=3?V+2:1:2,Z=B?d:h;if(Z[U].push(R),$<y&&U===V&&V!==3&&i.club.seatVariant){let he=O?6:5;h[he].length+d[he].length<530&&Z[he].push(R)}}for(let R=0;R<h.length;R++){let A=h[R],I=d[R];this.prefix[R]=A.length;for(let D=0;D<I.length;D++)A.push(I[D])}let{mat:g,colors:_}=this.cache;for(let R of this.nodes){let A=h[R.userData.lvl],I=A.length;if(R.count=I,R.visible=I>0,!I)continue;let D=R.geometry.getAttribute("irradiance"),T=R.geometry.getAttribute("spotsLight"),N=R.instanceMatrix.array,B=R.instanceColor?.array,H=R.geometry.getAttribute("labelRect");for(let O=0;O<I;O++){let W=A[O],V=W*16;for(let $=0;$<16;$++)N[O*16+$]=g[V+$];if(D){let $=i.instanceLight;D.array[O*4]=$[W*4],D.array[O*4+1]=$[W*4+1],D.array[O*4+2]=$[W*4+2],D.array[O*4+3]=$[W*4+3]}if(T){let $=i.instanceLights;for(let U=0;U<4;U++)T.array[4*O+U]=$[4*W+U]}if(B&&(B[O*3]=_[W*3],B[O*3+1]=_[W*3+1],B[O*3+2]=_[W*3+2]),H){let[$,U,Z,he]=i.print["s"+i.locations[W].no]||i.print.s18;H.setXYZW(O,$,1-U-he,Z,he)}}for(let O of[R.instanceMatrix,R.instanceColor,H,D,T])O&&(O.clearUpdateRanges(),O.addUpdateRange(0,I*O.itemSize),O.needsUpdate=!0)}for(let[R,A]of this.motion)this.turn(R,A)}};function iu(n){return new Ml({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}var eu={matchMap:"match.jpg",apronMap:"apron.png",frontageMap:"frontage.png",touchlineMap:"touchline.png",premierMap:"premier.png",fixtureMap:"fixture.png",euroMap:"europe.png"},tu=new Set([...Object.keys(eu),"stairMap","photometry","fieldLight","panelMap","signMap","terrain","quarter","pitchMap"]);async function nu(n,e,t,i){let s=n==="mci";vi&&await Promise.all([ur("common"),ur(n)]),t?.throwIfAborted();let r=e.capabilities.getMaxAnisotropy(),a=Math.min(12,r),o={},l={gameArt:"game-ball.png",stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",bough:"bough.png",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.webp",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"district.jpg"};l.quarter="quarter.png";for(let d of s0)l[d]=d+".jpg";s?Object.assign(l,eu):(delete l.panelMap,delete l.stairMap);let c=Xf(n,l),h=0;if(await Promise.all(Object.entries(l).map(async([d,u])=>{let m=(tu.has(d)?"grounds/"+n+"/":"common/")+u,v=await Jh(m,!Object.hasOwn(eu,d)&&d!=="signMap"&&d!=="pitchMap",d==="signMap"||d==="pitchMap"?Math.min(r,16):a);o[d]=ne(v),i(++h/Object.keys(l).length)})),t?.aborted){for(let d in o)(tu.has(d)||d.startsWith("sky"))&&o[d].value.dispose();t.throwIfAborted()}return{atmosphere:c,maps:o,anisotropy:a}}async function U0(n,e,t,i,s,r="auto",a="day",o=null,l=null){let{slug:c,width:h,length:d,turf:u}=e.club,m=c==="mci";await ur("common"),s?.throwIfAborted();let v=matchMedia("(max-width: 720px), (pointer:coarse)").matches;i??=iu(n),i.setClearColor(8106973);let{atmosphere:b,maps:p,anisotropy:f}=l||await nu(c,i,s,U=>t(.65+U*.24));s?.throwIfAborted();let y=new Ii,S=new Pt(56,1,.044,1800),w=new ci(-180,180,184,-184,4,622),M={cov:[1.41,1.033,.618,1],bre:[1.147,1.036,.924,.36],ful:[1.145,1.056,.887,.47],avl:[1.136,1.031,.893,.37],mun:[1.121,1.025,.94,.269],cry:[1.158,1.022,.89,.4],mci:[.978,1.012,1.082,.061]},x={...b,...Vf(),...jf(),twineLimit:ne(6),discRadius:ne(.007),panelGain:ne(.15),solarAtlas:ne(null),activeStencil:ne(m?p.touchlineMap.value:p.pitchMap.value),damp:ne(0),sprinkling:ne(0),emitters:ne(Array.from({length:8},()=>new qe(300,300))),floodWhite:ne(new Te(...M[c]||[1.063,1.023,.981,.19])),historical:ne(0),...p,...a0(),patina:p.wearR,groundGrade:ne(new Te(...r0[c]||[1,1,1,0])),probe:ne(0),reflection:ne(null),reflectOrigin:ne(new F),roofGlow:ne(c==="mun"?.674:.946),pitchInfo:ne(new Te(h/2,d/2,...u)),seatTint:ne(new F(...k0(e.club.colors[0])).multiplyScalar(1/255)),citySignature:ne(+m),hdr:ne(0),autoEV:ne(0),exposure:ne(0),boardLight:ne(new F),hasFlood:ne(+!!e.flood),dawn:ne(0),diffuseSky:ne(0),dusk:ne(0),night:ne(0),sun:ne(new F(-.58,1,.23).normalize()),clockTime:ne(0),shadeColor:ne(new F(1,1,1)),closedRoof:ne(1),detailLevel:ne(1),depthSun:ne(null),sunMatrix:ne(new Be),sunSize:ne(2048)},g=e.club.passage||[];if(e.club.suite){let[U,Z,he,k,J,se,Me]=e.club.suite;x.roomOrigin.value.set(U,he,-Z),x.roomRight.value.set(Math.cos(k),Math.sin(k),se,Me),x.roomWidth.value=J,x.roomMeal.value=+(c==="mun"&&J>3.9)}let _=g.slice(0,12).map(([U,Z,he,k,J])=>new Te(U,he,-Z,(k||2800)/2800)),R=g.slice(0,12).map(([U,Z,he,k,J])=>new F(1.17,.63,.327).lerp(new F(.894,.993,1.14),Ft.clamp(((J||4e3)-2650)/4200,0,1)));for(;_.length<12;)_.push(new Te(0,0,0,0)),R.push(new F);x.tubes=ne(_),x.tubeTints=ne(R),x.tubeCount=ne(Math.min(12,g.length));let A=e.club.eastLamps||[];x.eastSunsets=ne(A.length),x.eastBanks=ne(Array.from({length:12},(U,Z)=>{let[he,k,J,se]=A[Z]||[0,0,0,0];return new Te(he,J,-k,se/1800)}));let I=A[0]?.[4]||3020;x.eastWhite=ne(new F(1,.48,.163).lerp(new F(.94,.887,.85),Ft.clamp((I-2650)/3500,0,1))),x.chairPadding=ne(+(c==="ars"));let D=Wf(e);x.furnishedRoom=ne(0);let T={renderer:i,scene:y,camera:S,canvas:n,data:e,maps:p,uniforms:x,compact:v,quality:r,timeOfDay:a,paint:t0(x,p,D.uniforms),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:v?1.28:1.35,rendered:0};y.add(i0(x)),T.boards=m?new zl(T):{warm:!1,props:[],active:!1,advance(){},change(){},title:""},m||x.boardLight.value.copy(x.seatTint.value).multiplyScalar(.32).addScalar(.24),m&&e.print.screen&&e.print.go&&(T.wall=new kl(T)),e.club.referee&&(T.review=new Fl(T)),T.water=new ql(T),T.grass=new Yl(T),T.foot=new Rl(T),T.clock=new El(T),T.lens=new Hl(T);for(let{group:U,material:Z,geometry:he}of e.geos){if(U.startsWith("Seat_L")||U.startsWith("Tree_L")||U.startsWith("Part • ")||U.startsWith("Rotor • "))continue;let k=new nt(he,T.review&&U==="Review • display"?T.review.material:m&&U==="Medlock • terminal LED"&&Z==="led"?T.boards.medlock():T.wall&&Z==="score"?T.wall.material:Xh.includes(Z)?T.boards.material(Z):T.paint(Z==="net"&&U.startsWith("Warm up •")?"base":Z,U==="Navigable channel"?"river":F0.test(U)?"roof":U.startsWith("Egress •")||U==="Emergency exits"?"gate":U.startsWith("Suite •")?"suite":Al(U)?"room":/tunnel|passage|Players. entrance/i.test(U)&&g.length>0));if(k.name=U+" / "+Z,k.userData.group=U,k.userData.style=Z,k.renderOrder=["glass","glaze","emerald"].includes(Z)?2:Z==="poly"?4:0,F0.test(U)&&T.masts.push(k),m&&sx.test(U)&&T.ext.push(k),rx.test(U)&&["base","concrete"].includes(Z)&&T.nav.push(k),k.userData.skipShadow=["glass","glaze","emerald","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","graphic","domprint","terrain","bough","water"].includes(Z),y.add(k),T.static.push(k),m&&(U.startsWith("UEFA •")||U.startsWith("Club •")||U.startsWith("Sideline •"))){let J=U.startsWith("UEFA •"),se=U==="UEFA • centre panels"||U==="UEFA • corner return"||!J&&U!=="Club • centre fascia"&&!U.startsWith("Sideline •");k.userData.event=!0,k.visible=!J,T.boards.panels.push([k,J,se])}!m&&U.startsWith("Warm up •")&&(k.userData.event=!0,k.visible=!1,T.boards.props.push(k)),m&&(U.startsWith("September •")||U.startsWith("Warm up •"))&&(k.userData.event=!0,k.visible=!1,T.boards.props.push([k,U.startsWith("Warm up •")]))}T.netting=new Pl(T),T.hardware=new Dl(T),T.woodland=new Ul(T),T.seating=new Qh(T),T.river=Gf(T),T.seating.setView(e.spots.home.eye,!0);let N=$f(T),B=new $i({side:We,depthPacking:aa}),H=new Ye,O=new Be,W;T.formShadows=function(){let U=T.quality,Z=U==="low"?1536:v&&U!=="high"?2048:U==="high"?Math.min(i.capabilities.maxTextureSize,6144):4096;(!W||W.width!==Z)&&(W&&(W.depthTexture.dispose(),W.dispose()),W=new it(Z,Z,{minFilter:Ve,magFilter:Ve,depthBuffer:!0}),W.depthTexture=new Xt(Z,Z,kt),W.depthTexture.minFilter=Ve,W.depthTexture.magFilter=Ve),w.position.set(0,8,0).addScaledVector(x.sun.value,313),w.lookAt(0,8,0),w.updateMatrixWorld(!0),x.sunMatrix.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),x.sunSize.value=Z,y.overrideMaterial=B;let he=y.children.map(J=>J.visible);for(let J of y.children)J.visible=!!J.userData.group&&(!J.userData.event||J.visible)&&!J.userData.skipShadow&&(!T.masts.includes(J)||T.roof);i.getClearColor(H);let k=i.getClearAlpha();i.setClearColor(16777215,1),i.setRenderTarget(W),i.clear(),i.render(y,w),i.setClearColor(H,k),e.trees?.length&&T.woodland.drawShadows(w),N.blit(w),y.children.forEach((J,se)=>J.visible=he[se]),i.setRenderTarget(null),y.overrideMaterial=null,x.depthSun.value=W.depthTexture,x.solarAtlas.value=W.texture,T.clock.update()},o0(T),T.setTime=function(U,Z=null,he=!1){if(Z)return T.clock.apply(Z,he);T.clock.reset(),T.timeOfDay=U,x.dawn.value=+(U==="dawn"),x.night.value=+(U==="night"),x.dusk.value=+(U==="gold"||U==="dawn"),x.diffuseSky.value=+(U==="cloud"),x.sun.value.set(...U==="gold"?[-.992,.532,-.135]:U==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize();let k=e.club.solar?.[U==="gold"?1:U==="dawn"?2:0];k&&x.sun.value.set(k[0],k[2],-k[1]).normalize(),(U!=="night"||!W)&&T.formShadows(),T.refreshProbe()},T.setRoof=function(U){T.roof=U,x.closedRoof.value=+U,T.masts.forEach(Z=>Z.visible=U),T.formShadows(),T.refreshProbe()},T.size=function(){let U=Math.max(1,n.clientWidth),Z=Math.max(1,n.clientHeight),he={auto:T.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[T.quality],k=Math.max(.65,Math.min(he,Math.sqrt((T.quality==="high"?95e5:T.compact?195e4:46e5)/(U*Z))));S.aspect=U/Z,S.updateProjectionMatrix(),i.setPixelRatio(k),i.setSize(U,Z,!1)};let V=T.hardware.sets.find(U=>U.key==="Pitch LED • extrusion and stand"||U.key==="Pitch LED • Eastlands frame");function $(U,Z){if(!V||U.y>2.3||U.y<-.3)return 0;let he=0,k=Ft.smoothstep;for(let J of V.near){let se=16*J,Me=V.list,fe=U.x-Me[se+12],Le=U.z-Me[se+14];if(Math.abs(fe)>2.4||Math.abs(Le)>2.4)continue;let xt=(fe*Me[se]+Le*Me[se+2])/(Me[se]**2+Me[se+2]**2),Pe=-(fe*Me[se+8]+Le*Me[se+10])/Math.hypot(Me[se+8],Me[se+10]);if(Pe<.094||Pe>1.86||Math.abs(xt)>2)continue;let Ke=(Z.x*Me[se+8]+Z.z*Me[se+10])/Math.hypot(Me[se+8],Me[se+10]),ot=k(Ke,.036,.79)*(1-k(Math.abs(U.y-.42),.57,1.382));he=Math.max(he,ot*(1-k(Pe,.63,1.82))*(1-k(Math.abs(xt),.61,1.99)))}return he}return T.draw=function(){if(T.disposed)return;let U=S.position;x.twineLimit.value=Ft.clamp(n.height*S.projectionMatrix.elements[5]/528,5.4,26);let Z=m&&U.y<32&&Math.abs(U.x)<75&&Math.abs(U.z)<100;T.ext.forEach(ot=>ot.visible=!Z||ot.userData.group==="Cladding"||ot.userData.group==="Campus ground plane"),T.woodland.setView(U,!Z),S.updateMatrixWorld(),T.seating.setView(U),T.hardware.update(U),D.set(U,T),T.grass.update(S),T.water.update(),T.foot.update(U);let he=S.getWorldDirection(new F),k=Ft.smoothstep,J=k(-U.x,h*.5-2.6,h*.5+3)*(1-k(-U.x,h*.5+11,h*.5+15.2))*(1-k(Math.abs(U.z),17,23))*(1-k(U.y,3,7.5)),se=k(-he.x,.015,.523),Me=J*se,fe=m?1.17:c==="mun"?.88:.886,Le=Math.max(Math.abs(U.x)/(h*.5),Math.abs(U.z)/(d*.5)),xt=k((U.x*he.x+U.z*he.z)/Math.max(.3,Math.hypot(U.x,U.z)),.12,.872),Pe=k(Le,.928,1.26)*(1-k(Le,1.84,2.57))*(1-k(U.y,26,49)),Ke=x.groundGrade.value.w||0;x.autoEV.value=(.042+Ke+Math.max(1.457*$(U,he),Me*fe,Pe*(.076+.308*xt)))*(1-x.night.value*.5),c==="nfo"&&T.viewId==="trentside"&&(x.autoEV.value+=.303-.136*x.night.value),T.viewId==="clough"&&U.y<.22&&(x.autoEV.value+=.373-.19*x.night.value),T.adjusting||T.nearPass(U),T.wall?.update(),T.review?.update(),T.river?.update(),T.seating.cameraPass(!0);try{T.lens.draw(),T.rendered++}finally{T.seating.cameraPass(!1)}},T.setQuality=async function(U){if(U!==T.quality&&(T.quality=U,T.size(),T.formShadows(),T.refreshProbe(),T.seating.setView(S.position,!0)),T.draw(),U==="high"&&!T.enhanced&&!T.enhancing){T.enhancing=!0;try{await ur("hd");for(let Z of["turf","turfN","stone","stoneN","steel","steelN","wall","wallN","vinyl","vinylN","yard","yardN","ashlar","ashlarN","bitumen","bitumenN","oak","oakN"]){let he="common/hd/"+Z+".jpg";if(vi&&!vi[he])continue;let k=await Jh(he,!0,f);if(T.disposed||T.quality!=="high")return;p[Z].value=k,T.draw(),await dr()}T.enhanced=!0}finally{T.enhancing=!1}}},T.destroy=function(){if(T.disposed)return;T.disposed=!0,T.river?.dispose(),D.dispose(),i.setRenderTarget(null);let U=new Set,Z=new Set;for(let k of[y,T.lens.finalScene,T.lens.halation.s,T.grass.shadows.root])k.traverse(J=>{J.isInstancedMesh&&J.dispose(),J.geometry&&U.add(J.geometry),J.material&&Z.add(J.material)}),k.clear();for(let k of U)k.dispose();for(let k of Z)k.dispose();for(let k of[...tu,"skyGold","skyDay","skyCloud"])p[k]?.value?.dispose();T.grass.shadows.map?.depthTexture?.dispose(),T.grass.shadows.map?.dispose(),T.wall?.target?.dispose(),T.review?.target?.dispose(),T.foot.destroy(),T.clock.dispose(),T.disposeProbe(),N.free(),B.dispose(),W?.depthTexture?.dispose(),W?.dispose();let he=T.lens.fb;he?.depthTexture?.dispose(),he?.dispose();for(let k of T.lens.halation.targets)k.dispose();T.lens.halation.reader.dispose(),T.lens.halation.detector.dispose(),i.renderLists.dispose()},T.size(),T.setTime(a,o),t(.94),T}var z0={ballRace:1.31,matchBall:1.31,matchStand:1.31,matchSeam:1.31,markerCaps:1.31,coneRack:1.31,training:1.31,portableGoal:1.31,practiceWheel:1.31,keeperNet:1.31,september:1.31,fixture:1.31,ohana:9.81,mandarin:18.31,celebration:27.61,runoff:1.31,academy:1.31,bollards:9.81,sponsorPaint:1.31},su={europe:1.31,slate:1.31,league:14.61},ru={ledGlow:"pumaBlue",ledTest:"unilumin"},bn=n=>Object.hasOwn(ru,n)||Object.hasOwn(su,n)?"night":Object.hasOwn(z0,n)?["september","runoff"].includes(n)?"cloud":"day":null,au=n=>n.boards.match?"cup":n.boards.domestic?"premier":n.boards.archive?"archive":"club";function ma(n,e,t=!1){if(!n.boards.competition)return;let i=n.boards;!t&&au(n)===e||(i.competition(e==="cup",e==="premier"),e==="archive"&&i.report(!0),i.layoutMode.value=0,n.wall&&(n.wall.key=""))}var ou=["TigerGate","TigerStairs","mkmWarm","training","coneRack","markerCaps","matchBall","matchStand","matchSeam","portableGoal","keeperNet","practiceWheel","ballRace"];function pr(n,e){let t=n.boards;if(t.competition){let i=e==null?null:!!e;if(i===t.showTraining)return;t.showTraining=i,t.index=-1,t.paint(t.t);return}if(!(t.warm===!!e||!t.props.length)){t.warm=!!e;for(let i of t.props)i.visible=t.warm;n.hardware.update(n.camera.position,!0),n.formShadows(),n.refreshProbe()}}function lu(n,e){if(!n.boards.competition){ou.includes(e)?pr(n,!0):["home","photo","HullEnd","pressView","clough","riverline"].includes(e)&&pr(n,!1);return}if(!n.boards.competition||!bn(e))return;let t=Object.hasOwn(su,e),i=n.boards;if(i.showTraining=null,Object.hasOwn(ru,e)){ma(n,"club",!0),i.layoutMode.value=1,i.select(i.sequence[i.entries.findIndex(s=>s.id===ru[e])]),i.lock(!0),n.water.set("damp");return}ma(n,t?"cup":"premier",!0),i.t=t?su[e]:z0[e],i.paint(i.t),i.lock(!t&&e!=="september"),n.water.set("dry")}function O0(n,e,t,i){let s=n.boards;if(!s.competition){(s.warm||ou.includes(i))&&e.set("warmup",s.warm?"1":"0");return}s.showTraining!==null&&e.set("warmup",s.showTraining?"1":"0"),e.set("media",au(n)),s.pinned&&(e.set("fixed","1"),e.set("elapsed",s.elapsed.toFixed(3))),(t||s.domestic||s.match||s.pinned||s.archive)&&e.set("led",s.t.toFixed(3)),s.active||e.set("pause","1"),s.layoutMode.value&&e.set("bands",String(s.layoutMode.value)),n.wall&&!n.wall.active&&e.set("tv","0")}function B0(n,e){let t=n.boards,i=e.irrigation;if(!t.competition){pr(n,i?.has("warmup")?i.get("warmup")==="1":ou.includes(e.id));return}if(!i?.has("media")&&bn(e.id)?lu(n,e.id):ma(n,i?.get("media")||"club"),e.led!=null&&Number.isFinite(+e.led)&&(t.t=Math.max(0,Math.min(t.duration-1e-4,+e.led)),t.elapsed=t.t,t.active=!e.pause,t.paint(t.t),!t.archive)){let s=i?.has("fixed");t.pinned!==s&&t.lock(s),s&&(t.elapsed=Math.min(36e5,Math.max(0,+i.get("elapsed")||t.t))),t.paint(t.t)}pr(n,i?.has("warmup")?i.get("warmup")==="1":null),[0,1,2].includes(e.bands)&&(t.layoutMode.value=e.bands),n.wall&&(n.wall.active=e.tv!=="0")}function V0(n,e){let t=n.boards;if(!t.competition)return t.props.length?e("practice","赛前热身器材","展示比赛用球、标志碟与训练球门",t.warm):"";let i=[["club","主场"],["premier","英超"],["cup","欧冠"],["archive","年报"]],s=au(n);return`<h3>比赛日布置</h3><div class="segmented">${i.map(([a,o])=>`<button aria-pressed="${a===s}" class="${a===s?"active":""}" data-media="${a}">${o}</button>`).join("")}</div>`+e("practice","赛前热身器材","比赛用球、训练球门与挡球网",!!t.warm)+(t.archive?"":e("pinAd","固定当前广告","保留灯带动画，停止切换品牌",t.pinned)+e("led","广告屏轮播","沿场边、看台与台阶播放",t.active))+(n.wall?e("tv","角部视频屏","轮播球场内的实时画面",n.wall.active):"")}var{sin:mr,cos:bs,min:Mb,max:Sb,acos:Tb,asin:ox,atan2:lx,PI:cu}=Math,G0=cu/180,Jn=Ft.clamp,Ab=new F(0,1,0),cx=(n,e)=>n+Math.atan2(mr(e-n),bs(e-n)),hx=n=>n*n*(3-2*n),hu=(n,e=3)=>String(n).padStart(e,"0");var H0={eaves:["透光屋檐","西看台 · 檩条与工字梁","layers"],northTip:["北看台梁端","外挑短梁 · 连接板","layers"],lineArray:["悬吊音箱","东看台 · 弧形线阵列","layers"],railGate:["通往场地","032 区 · 护栏与通道门","pin"],switchBox:["场边设备柜","西北角 · 散热孔与搭扣","layers"],longLens:["对面看台特写","6 区 · 从西看台放大","seat"],skySeat:["北看台软包座","136 区 · 天蓝色翻折座","seat"],skyRows:["软包座席","瓜迪奥拉看台 · 中层","layers"],northLine:["沿排看台","135 区 · 望向东看台","seat"],skylineRow:["看台转角","132 区 · 椅背与阶梯","seat"],ledGlow:["草面反光","东侧夜景 · 湿草与屏幕","field"],ledTest:["屏幕联调","洲明体育 · 现场测试画面","layers"],cabinetFace:["发光模组","6.25 毫米间距 · 近距离","layers"],cabinetBack:["屏幕后方","箱体背板 · 东侧双排屏之间","layers"],cabinetLatch:["快拆旋扣","模组接头与注塑筋","layers"],cabinetJack:["支脚与拉杆","折叠脚架 · 东侧屏体","layers"],cabinetGate:["活动门板","定制背架与门铰链","layers"],broadcast:["电视转播席","双排 LED 拼接视角","stadium"],led:["东侧广告屏","场边灯箱","layers"],ledTV:["广告屏长焦","转播机位 · 对齐检查","pin"],grass:["草叶微距","中线 · 贴地 5.8 厘米","field"],post:["门柱下方","球网与门线","field"],home:["科林·贝尔看台","中线全景","stadium"],northbox:["北看台包厢","俯瞰整片草坪","seat"],southdeck:["南看台","球门后方","seat"],pitch:["中圈","球员视线","field"],corner:["东南角旗区","贴近边线","pin"],bench:["主队教练席","西侧技术区","seat"],goal:["南球门","球网近景","field"],walkout:["球员通道","走向球场","arch"],aerial:["球场全景","自由环绕","orbit"],overhead:["球场平面","俯视看台","map"],entry:["主入口","西侧广场","arch"],spiral:["螺旋坡道","桅杆与拉索","layers"],cables:["空中步道","屋顶结构","layers"],ramp:["坡道平台","东看台外墙","layers"],store:["曼城商店","广场东侧","arch"],cladding:["酒店与幕墙","折板与玻璃","layers"],northair:["北侧航拍","场馆与广场","orbit"],northwalk:["雨棚下方","北侧步行入口","arch"],square:["梅德洛克广场","北看台外侧","arch"],pedestrian:["球场南侧","南看台外墙","pin"],detail:["座椅细节","折叠椅与扶手","seat"]};var $l=class{constructor(e,t,i){this.w=e,this.camera=e.camera,this.change=t,this.draw=i,this.eye=new F,this.base=new F(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,i=this.camera.aspect<1?Math.min(e==="home"?1.62:1.39,1/this.camera.aspect):1;this.camera.aspect<1&&["slate","fixture","tv","westFeed"].includes(e)&&(i=Math.min(3.84,1.15/this.camera.aspect));let s=Math.min(100,360/cu*Math.atan(Math.tan(t.fov*cu/360)*i));if(e==="aerial"||e==="overhead"){let a=t.eye.clone().sub(this.base),o=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(a.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(a.normalize(),o),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}let r={...t,fov:s,mode:"view",seat:null};return this.camera.aspect<1&&(e==="europe"&&(r.target=Zn([54.31,77.85,13.665])),(e==="slate"||e==="fixture")&&(r.target=Zn([53.549,78.17,23.29]))),r}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:lx(-t.x,-t.z),tilt:Jn(ox(Jn(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let i=this.pose(),s=this.aim(e);s.az=cx(i.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let o=i.eye.distanceTo(s.eye),l=a&&this.seat&&o<3.55;if(l&&!t&&(s.az=i.az,s.fov=i.fov,s.tilt=i.tilt),t||this.reduced||o<.003)this.tween?.cut&&(document.getElementById("flash").style.opacity=0),this.apply(s),this.tween=null;else{let c=this.mode==="orbit"&&r==="orbit",h=this.mode==="view"&&r==="view"&&this.id==="pitch"&&i.eye.y<2.4,d=!l&&!c&&!h;this.tween={start:i,end:s,cut:d,orbit:c,time:performance.now(),duration:d?470:l?280:836}}this.change(),this.draw()}go(e,t=!1,i=!0){i&&(this.w.water.preset(e),lu(this.w,e)),this.tour=!1,this.standing=!1,(e==="aerial"||e==="overhead")&&this.base.set(0,13,0),["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new F(e.x+.106*mr(e.a),e.y+(this.standing?1.705:1.245),e.z+.106*bs(e.a)),i=new F(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:i,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let i=this.seat;if(!i)return!1;let s=this.w.data.parts.get(i.id),r=s.rows.get(i.row);if(t){let o=s.rows.get(i.row+t);if(!o)return!1;let l=o.reduce((c,h)=>Math.abs(c.x-i.x)+Math.abs(c.z-i.z)<Math.abs(h.x-i.x)+Math.abs(h.z-i.z)?c:h);return this.sit(l),!0}let a=r[r.indexOf(i)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*mr(this.az)*bs(this.tilt),-this.radius*mr(this.tilt),this.radius*bs(this.az)*bs(this.tilt)).add(this.base),e.position.copy(this.eye),e.rotation.set(this.tilt,this.az,0,"YXZ"),this.w.macro=this.mode==="view"&&!this.tween&&this.radius<3.52&&this.id!=="pitch"?this.radius:0,this.w.viewId=this.id,e.fov=this.fov;let t=this.id==="photo"||this.id==="home"||this.id==="opposite"||this.id==="pitch"||this.id==="end";e.near=this.mode==="orbit"?.41:this.id==="dew"?.004:this.w.macro?.009:t?.168:this.mode==="seat"?.077:.052,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let i=Jn((e-t.time)/t.duration,0,1),s=hx(i);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*i),1.45),i<.5?(this.apply(t.start),this.fov*=1-.048*(2*i)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*i)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=Ft.lerp(t.start[r],t.end[r],s)}i===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let i=(this.mode==="orbit"?2.2:this.fov*G0*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*i*(this.mode==="orbit"?-1:1),this.tilt=Jn(this.tilt+t*i*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}zoom(e){this.stop(),this.mode==="orbit"?this.radius=Jn(this.radius*Math.exp(e),this.w.roof?126:57,Math.max(500,311/this.camera.aspect)):this.fov=Jn(this.fov*Math.exp(e),6,103),this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let i=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new F(bs(this.az),0,-mr(this.az)),-e*i),this.base.addScaledVector(new F(mr(this.az),0,bs(this.az)),-t*i),this.base.x=Jn(this.base.x,-117,117),this.base.z=Jn(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let i=this.w;if(this.tour||this.tween||this.mode==="orbit"&&i.roof||["spiral","square","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk"].includes(this.id))return null;let s=i.camera,r=new Be().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=i.canvas.clientHeight,o=i.canvas.clientWidth,l=1/0,c=null,h=0,d=i.compact?15:7.5;for(let u of i.data.locations){let m=u.x,v=u.y+(u.flags&8?.044:.611),b=u.z,p=r[3]*m+r[7]*v+r[11]*b+r[15];if(p<.42||p>900)continue;let f=(r[0]*m+r[4]*v+r[8]*b+r[12])/p,y=(r[1]*m+r[5]*v+r[9]*b+r[13])/p;if(Math.abs(f)>1.042||Math.abs(y)>1.047)continue;let S=(1+f)*o*.5,w=(1-y)*a*.5,M=(S-e)**2+(w-t)**2,x=Math.max(d,a*.175/(Math.tan(s.fov*G0*.5)*p)),g=M+Math.min(120,p)*.022;M<x*x&&g<l&&(c={p:u,a:S,b:w},l=g,h=p)}return c}};var uu={mun:"曼彻斯特联 红魔 Man United Manchester Utd",mci:"曼彻斯特城 蓝月亮 伊蒂哈德 Man City",tot:"热刺 白鹿巷 Spurs",che:"车路士 蓝军 斯坦福桥",ars:"枪手 阿仙奴 海布里",liv:"红军 安菲路",new:"纽卡 喜鹊",eve:"爱华顿 太妃糖",nfo:"诺丁咸 森林",ful:"富咸",ips:"伊镇 拖拉机男孩",avl:"维拉 阿士东维拉",bha:"白礼顿 海鸥",cry:"水晶宫 老鹰",bou:"般尼茅夫 樱桃",bre:"蜜蜂 宾福特",sun:"黑猫 新特兰",lee:"利兹 列斯联 白玫瑰",hul:"赫尔 侯城 老虎",cov:"考文垂 高云地利"};var ce=n=>document.getElementById(n),du={看台与座椅:["home","photo","longLens","skySeat","skyRows","northLine","skylineRow","end","opposite","upper","clubSeat","northbox","southdeck","chairs","chairRun","chairMark","chairBack","fixing","haynesTimber","haynesPin","bobbyRow","aisle","landing","nosing","rail","boxsuite","suiteglass","loungeview","east","gallery","accessible","pressView","pressFeed","headset","broadcast","tv"],球场内景:["walkout","boxwest","railGate","switchBox","pitch","corner","goal","bench","lounge","lineup","tunnelGlass","stairwell","mouth","dining","well","riverline","brass","kickoff","projectors"],赛前热身:["matchStand","matchBall","matchSeam","ballRace","training","coneRack","markerCaps","portableGoal","practiceWheel","keeperNet"],赛前洒水:["spray","watering","jet","droplets","dew"],场地细节:["grass","flag","fly","ferrule","post","goalclip","mesh","rigging","net","lens","viewfinder","remote","mic","var","reviewArm","camera","led","ledTV","ledSteps","pixel","diodes","ledBacks","ledService","ledBus"],技术区:["dugout","mkmBench","mkmVent","headrest","hinge","kit","brickwork","directors","press","seats","medical","stretcher"],英超比赛日:["september","fixture","academy","bollards","runoff","sponsorPaint","ohana","mandarin","celebration"],欧冠之夜:["europe","slate","league"],屏幕与设备:["ledGlow","ledTest","cabinetFace","cabinetBack","cabinetLatch","cabinetJack","cabinetGate"],建筑与街区:["detail","entry","aerial","eaves","northTip","lineArray","overhead","river","quadrant","spiral","ramp","canopywalk","cables","plazaview","square","cladding","northair","northwalk","store","pedestrian"]},ux={mci:["座椅近景","东看台翻折座椅"],ars:["钟楼端大钟","上层看台"],avl:["霍尔特山墙","红砖与拱窗"],bha:["拱形屋面","端部采光带"],bou:["角部看台","端墙与桁架"],bre:["灯架与天际线","屋顶平台"],che:["西看台","蓝白座椅拼字"],cov:["南端外墙","高处斜视"],cry:["双层看台","霍姆斯代尔路一侧"],eve:["液压塔","旧码头遗迹"],ful:["克拉文小屋","球场一角"],hul:["弧形屋架","主桁架"],ips:["南看台屋顶","角部灯塔"],lee:["东看台","白色座椅图案"],liv:["香克利门","铁艺拱门"],mun:["弗格森看台","屋顶与拼字"],new:["西北转角","悬挑屋顶"],nfo:["河畔看台","特伦特端"],sun:["场外雕塑","入口与高架结构"],tot:["南侧单层看台","球门后方"]},dx={sun:["东看台","洛克端","蒙哥马利看台","北看台"],ars:["东看台","钟楼端","西看台","北岸看台"],avl:["道格·埃利斯看台","霍尔特端","三一街看台","北看台"],bou:["东看台","麦克杜格尔看台","主看台","弗莱彻看台"],bre:["北看台","东看台","南看台","西看台"],che:["西看台","马修·哈丁看台","东看台","棚屋端"],cry:["亚瑟·韦特看台","霍姆斯代尔路","主看台","白马巷看台"],ful:["约翰尼·海恩斯看台","普特尼端","河畔看台","哈默史密斯端"],hul:["克里斯·奇尔顿看台","家庭看台","西看台","北看台"],ips:["科博尔德看台","拉姆齐看台","西看台","罗布森看台"],lee:["杰克·查尔顿看台","诺曼·亨特看台","约翰·查尔斯看台","唐·里维看台"],liv:["达格利什看台","KOP 看台","主看台","安菲尔德路看台"],mun:["弗格森看台","东看台","博比·查尔顿看台","斯特雷特福德端"],new:["东看台","加洛盖特端","米尔本看台","利兹端"],nfo:["布莱恩·克拉夫看台","罗伯逊看台","彼得·泰勒看台","特伦特端"],mci:["东看台","南看台","科林·贝尔看台","瓜迪奥拉看台"]},wn={dawn:["清晨","低角度晨光","sunset","#ffe1ae"],day:["日间","阳光与屋盖投影","sun","#ffda73"],cloud:["阴天","柔和的天空散射光","cloud","#d8e6f4"],gold:["黄昏","暖光从场边斜射","sunset","#ffab78"],night:["夜场","比赛照明与沿街灯光","moon","#bad5ff"]};function _n(n,e){let t=Math.floor(e/2),i=dx[n.slug]||["东看台","南看台","西看台","北看台"];if(e%2){let s=i[t].replace(/看台$/,""),r=i[(t+1)%4].replace(/看台$/,"");return s.length+r.length<=3?s+r+"角":s+"侧转角"}return i[t]}function Ln(n){return n?.name??""}function _s(n,e){return n.slug==="che"&&e==="dining"?["西看台桌边","杯沿、餐布与瓷器","arch"]:n.slug==="che"&&e==="boxwest"?["包厢俯视","沿西看台长桌望向场内","arch"]:{pressView:["记者席","查尔顿看台上方","stadium"],pressFeed:["转播监视器","侧翼镜头回传画面","focus"],headset:["解说台","有线耳机与音频接口","focus"],september:["赛前西北角","曼城对桑德兰 · 热身准备","stadium"],fixture:["赛前大屏","英超 · 主客队队徽","layers"],ohana:["热身环屏","东侧看台","layers"],mandarin:["比赛环屏","南侧看台","layers"],celebration:["进球灯带","连续翻动的 GOAL","layers"],runoff:["场边立牌","西北角旗外的三块印刷板","pin"],academy:["赛前球门区","热身区与防飞球网","field"],bollards:["场边隔离绳","技术区外的围栏","layers"],sponsorPaint:["草面标识","场边白漆与草叶","focus"],europe:["欧冠之夜","曼城对雅典 AEK · 场边","field"],slate:["欧冠对阵屏","东北角 · 双队徽","layers"],league:["欧冠环屏","东看台的彩带动画","layers"],well:["替补席阶梯","河畔看台 · 三排凹入式座椅","layers"],riverline:["沿中线看河畔","贴地视角 · 玻璃屋檐","field"],concertina:["折篷出口","弧撑、织物与滑轮","arch"],kickoff:["贴地看灯光","中线与东看台","field"],projectors:["顶棚灯组","独立灯具与投射方向","layers"],brass:["吧台近景","拉丝金属与酒柜","arch"],dining:["窗边餐席","隧道俱乐部","arch"],clubSeat:["软包座椅","队徽与座板","seat"],westFeed:["西看台展示屏","入口广场","arch"],westDoor:["西区大门","玻璃门与门卫","arch"],eastGate:["东区入口","球队标志与门厅","arch"],teamWalk:["球员抵达区","入场地毯","arch"],accessible:["无障碍平台","轮椅位与陪同座","seat"],tv:["角部大屏","实时场内画面","layers"],east:["东看台","下层中线","stadium"],gallery:["看台上层","北侧 240 区","seat"],flag:["角旗特写","边线与旗杆","pin"],fly:["旗布与绳结","沿旗杆看包边、绑绳与徽记","focus"],ferrule:["旗杆脚座","弹簧接头与地面套筒","focus"],net:["门内视角","从球网看全场","field"],press:["客队席","场边技术区","seat"],seats:["主队席近景","座椅与头枕","seat"],lounge:["隧道俱乐部","玻璃后的休息室","arch"],aisle:["看台入口","区号与出口灯","arch"],landing:["从通道进场","穿过看台下方","stadium"],nosing:["楼梯细节","踏板边条与排号","layers"],rail:["站席护栏","栏杆与固定件","seat"],suiteglass:["包厢窗边","从落地窗望向场内","stadium"],boxsuite:["包厢观赛","从餐桌一侧看向球场","layers"],loungeview:["包厢内景","吧台、桌椅与灯具","arch"],ballRace:["训练用球","场边备用球与草叶","focus"],matchStand:["赛前球座","英超比赛用球与亚克力托圈","layers"],matchBall:["比赛用球","八片热粘合球面","focus"],matchSeam:["球面特写","压纹与接缝","focus"],training:["热身场地","从训练区看向球门","field"],coneRack:["标志碟组","提架与堆叠的标志碟","layers"],markerCaps:["标志碟","草叶与软胶边缘","focus"],portableGoal:["移动球门","热身用球网","field"],keeperNet:["挡球网","绳索与支柱","layers"],practiceWheel:["运输轮","轴销与脚踏机构","focus"],mkmVent:["替补席底座","通风百叶和固定螺丝","layers"],mkmBench:["黄色檐边","西看台替补席和弧棚","seat"],diodes:["场边屏近景","防撞软包与灯珠","focus"],ledBacks:["屏幕后支架","支撑架、底座与线缆","layers"],ledService:["接线箱","电源与信号接口","layers"],ledBus:["散热格栅","接收箱风扇和锁扣","focus"],chairMark:["座椅号牌","座号与嵌圈","focus"],chairBack:["椅背后侧","椅壳与支撑结构","layers"],chairRun:["整排座椅","沿排观察椅背与翻板","seat"],fixing:["翻折轴","弹簧铰座与限位块","focus"],haynesTimber:["木制折椅","约翰尼·海恩斯看台上部","seat"],haynesPin:["木椅支架","弯铁件与木纹","layers"],bobbyRow:["方背座椅","博比·查尔顿看台","seat"],photo:["参考照片视角","按实景照片取景与配光","focus"],headrest:n.slug==="hul"?["替补席靠背","分片缝线与滚边","focus"]:["头枕与队徽","刺绣和包边","focus"],hinge:["座椅底座","调节器与地脚","layers"],kit:["场边水壶架","水壶与提手","focus"],dugout:["替补席","从草坪看向技术区","seat"],brickwork:["中线入口","查尔顿看台砖墙","arch"],directors:["主队座席","两排软包座椅","seat"],dew:["叶尖水珠","贴地 3.8 厘米 · 湿润草坪","drop"],spray:["逆光水雾","低角度 · 西侧草地","drop"],watering:["全场喷灌","沿场边看水弧","field"],jet:["旋转喷头","双喷嘴与橡胶密封环","focus"],droplets:["水滴特写","从侧面看水柱分散","drop"],remote:["遥控相机","低位短脚架","focus"],viewfinder:["转播机背面","接口与线束","focus"],lens:["转播镜头","长焦变焦镜组与云台","focus"],mic:["场边收音","麦克风防风罩","focus"],medical:["队医装备","医药包、剪刀与运动胶带","focus"],stretcher:["场边担架","穿孔提手与交叉束带","focus"],reviewArm:["回看屏折叠支架","转轴、气撑和屏幕后接线","focus"],var:["回看屏幕","场边复核区","layers"],stairwell:["球员阶梯","通道内部","layers"],lineup:["候场区","出场队列","arch"],mouth:["伸缩篷","折叠机构","focus"],tunnelGlass:["通道玻璃","休息室一侧","arch"],goalclip:["门柱卡扣","铝材背槽与挂钩","focus"],mesh:["网绳特写","网结与绳索","focus"],rigging:["球网张紧器","绞盘与钢索","layers"],home:[_n(n,4),"中线全景","stadium"],end:[_n(n,2),"球门后方","seat"],opposite:[_n(n,6),"另一端球门","seat"],upper:["上层看台","高排全景","layers"],chairs:["座椅近景","折叠机构与座号","seat"],corner:["角旗区","贴近边线","pin"],grass:["草叶微距","中线附近","field"],goal:["球门后方","球网内侧","field"],entry:["球场入口","外立面","arch"],bench:["教练席","主队技术区","seat"],walkout:["球员通道","望向场内","arch"],quadrant:["象限看台","角部连接","layers"],river:[n.slug==="ful"?"泰晤士河畔":"特伦特河畔","河岸远眺","orbit"],detail:[...ux[n.slug]||["建筑细节","结构近景"],"focus"],ledSteps:["楼梯灯带","广告屏近景","layers"],pixel:["灯珠微距","LED 矩阵","focus"],canopywalk:["雨棚步道","入口近景","arch"],plazaview:["广场外景","北端远眺","arch"]}[e]||n.extras?.[e]||H0[e]||["场馆特写","建筑细节","focus"]}var ws=n=>Number(n).toLocaleString("en-US"),Rt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ms=(n,e="home")=>{let t="views/"+n+"-"+e+".jpg";return globalThis.PG_MEDIA?.[t]||t},fu=n=>"clubs/"+n+".svg";function W0(n,e){let t=new Map,i=new Set,s=ce("cursor"),r=0,a=null,o=null,l=!1,c=null,h=null,d=!1,u=()=>{let[M,x]=t.values();return{x:(M.x+x.x)/2,y:(M.y+x.y)/2,d:Math.max(4,Math.hypot(M.x-x.x,M.y-x.y))}},m=()=>{s.classList.remove("visible"),n.style.cursor=""},v=()=>{e.touch(),e.tour()?.stop(),m()},b=M=>M.key.length===1?M.key.toLowerCase():M.key;n.addEventListener("pointerdown",M=>{if(!e.nav())return;n.focus({preventScroll:!0}),n.setPointerCapture(M.pointerId),v();let x={x:M.clientX,y:M.clientY,button:M.button,ts:performance.now()};t.size===0&&(c=x,l=!1),t.set(M.pointerId,x),t.size===2&&(a=u(),l=!0)}),n.addEventListener("contextmenu",M=>M.preventDefault()),n.addEventListener("pointerleave",m),n.addEventListener("pointermove",M=>{let x=e.nav();if(!x)return;let g=M.pointerId,_=t.get(g),R=M.clientX,A=M.clientY;if(!_){if(M.pointerType==="mouse"&&!e.isBusy()&&performance.now()-r>94&&!e.clean()){r=performance.now();let I=x.pick(R,A);if(I){let D=I.p,T=x.w.data.parts.get(D.id);s.querySelector("span").textContent=Ln(T)+" 区 · "+D.row+" 排 "+D.no+" 座",s.classList.add("visible"),s.style.left=Math.max(5,Math.min(innerWidth-s.offsetWidth-10,R+16))+"px",s.style.top=Math.max(8,A-51)+"px",n.style.cursor="pointer"}else m()}return}if(t.set(g,{x:R,y:A,button:_.button}),t.size>=2){let I=u();a&&(x.zoom(Math.log(a.d/I.d)),x.mode==="orbit"&&x.pan(I.x-a.x,I.y-a.y)),a=I;return}!c||Math.hypot(R-c.x,A-c.y)<3.4&&!l||(l=!0,M.shiftKey||_.button!==0?x.pan(R-_.x,A-_.y):x.rotate(R-_.x,A-_.y))});function p(M){let x=t.get(M.pointerId);t.delete(M.pointerId);let g=e.nav();if(!t.size&&c&&x&&g&&!l&&M.type==="pointerup"&&x.button===0&&performance.now()-c.ts<520){let _=g.pick(M.clientX,M.clientY);if(e.clean())e.show();else if(_)e.seat(_.p);else if(M.pointerType==="touch"){let R=performance.now();h&&R-h.t<315&&Math.hypot(M.clientX-h.x,M.clientY-h.y)<25?(g.zoom(-.37),h=null):h={x:M.clientX,y:M.clientY,t:R}}}t.size<2&&(a=null),t.size||(c=null,l&&e.record(),l=!1)}for(let M of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(M,p);n.addEventListener("wheel",M=>{e.nav()&&(M.preventDefault(),v(),e.nav().zoom(Math.max(-.21,Math.min(.21,M.deltaY*(M.deltaMode?14:1)*(M.ctrlKey?.0098:.0018)))),e.record())},{passive:!1}),n.addEventListener("dblclick",()=>{e.nav()&&!e.nav().seat&&!e.isBusy()&&(e.nav().zoom(-.285),e.record())});let f=()=>{m(),i.clear(),t.clear(),l=!1,c=null,a=null,d=!1,o=null};window.addEventListener("blur",f),document.addEventListener("visibilitychange",f),window.addEventListener("keydown",M=>{let x=b(M);if(M.metaKey||M.ctrlKey||M.altKey)return;if(x==="Escape"){e.escape();return}if(e.modal()||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)||M.code==="Space"&&document.activeElement?.tagName==="BUTTON"&&!e.tour()?.active)return;if(x==="g"){M.preventDefault(),ce("browse").click();return}if(!e.nav())return;if(e.tour()?.active){M.code==="Space"&&(M.preventDefault(),e.tour().toggle()),(x==="ArrowLeft"||x==="ArrowRight")&&document.querySelector('#tourTransport [data-action="'+(x==="ArrowLeft"?"previous":"next")+'"]').click();return}if(["w","a","s","d","Shift","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","=","+","-"].includes(x)){if(M.preventDefault(),x==="Shift"){i.add(x);return}if(v(),e.nav().seat&&x.startsWith("Arrow")){let _={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};e.change(..._[x]);return}x.length===1&&"wasd".includes(x)&&e.nav().id!=="pitch"&&e.go("pitch",!0),i.add(x),e.draw();return}let g={r:"reset",h:e.clean()?"restore":"hide",f:"full",l:"light",p:"photo",c:"cameras",x:"seat",m:"aerial",1:"home",2:"seat",3:"cameras",4:"aerial",5:"tour"," ":"tour"}[x];g&&!M.repeat&&(M.preventDefault(),(ce(g)||document.querySelector('[data-nav="'+g+'"]'))?.click())}),window.addEventListener("keyup",M=>{i.delete(b(M))&&e.record()});let y=(M,x)=>{let g=e.nav(),{width:_,length:R}=g.w.data.club,A=Math.cos(g.az),I=Math.sin(g.az);g.eye.x=Math.max(-_/2,Math.min(_/2,g.eye.x+A*M-I*x)),g.eye.z=Math.max(-R/2+.7,Math.min(R/2-.7,g.eye.z-I*M-A*x)),g.eye.y=1.67,g.draw()};function S(M){let x=e.nav();if(!x||e.modal()||e.tour()?.active||!i.size&&!o)return!1;let g=(i.has("Shift")?9.3:3.17)*M,_=(N,B)=>+i.has(N)-+i.has(B),R=_("d","a"),A=_("w","s");if(o&&(R=o.x,A=o.y),(R||A)&&x.id==="pitch"&&!x.tween){let N=g/Math.max(1,Math.hypot(R,A));y(R*N,A*N)}let I=_("ArrowLeft","ArrowRight"),D=_("ArrowUp","ArrowDown");(I||D)&&x.rotate(I*M*444,D*M*317);let T=+i.has("-")-Number(i.has("=")||i.has("+"));return T&&x.zoom(T*M*.97),!!(T||I||D||R||A)}function w(M){let x=g=>{let _=M.getBoundingClientRect(),R=(g.clientX-_.left-_.width*.5)/(_.width*.32),A=(_.top+_.height*.5-g.clientY)/(_.height*.32),I=1/Math.max(1,Math.hypot(R,A));o={x:R*I,y:A*I},M.firstElementChild.style.transform="translate("+R*I*23+"px,"+-A*I*23+"px)",e.draw()};M.onpointerdown=g=>{M.setPointerCapture(g.pointerId),x(g)},M.onpointermove=g=>{M.hasPointerCapture(g.pointerId)&&x(g)},M.onlostpointercapture=()=>{o=null,M.firstElementChild.style.transform="",e.record()}}return{tick:S,clear:f,joystick:w,hide:m}}var jl=n=>Number(n.toFixed(2)),fx=(n,e)=>[-n[1]*(1+.036*e),-n[0]*(1+.036*e)].map(jl);function px(n,e,t=!1){let i=0,s=0,{width:r,length:a}=n.club,o=r*.5,l=a*.5,c=r*.3,d=n.blocks.slice().sort((p,f)=>p.layer-f.layer||p.zone-f.zone||p.id-f.id).map(p=>{let f=p.edge.map(w=>fx(w,p.layer));for(let[w,M]of f)i=Math.max(i,Math.abs(w)),s=Math.max(s,Math.abs(M));let y=Rt(Ln(p)),S=Rt(_n(n.club,p.zone));return`<polygon data-block="${p.id}" points="${f.map(w=>w.join(",")).join(" ")}" stroke="#14283a" stroke-width="${t?.64:1.46}" fill="${(t?["#7397b6","#587d9b","#80adcb","#628bab","#466883"]:["#dbe9f3","#adbfd0","#c5deed","#97b7ce","#adc2d5"])[p.layer%5]}"${t?' role="button" aria-label="'+S+" "+y+' 区"':""}>${t?" <title>"+S+" · "+y+" 区</title>":""}</polygon>`}).join(""),u=Math.ceil(i+(t?5:2.3)),m=Math.ceil(s+(t?5:2.3)),v=`<g stroke="${t?"#b9d9d7":"#daeaf5"}" fill="none" stroke-width="${t?.64:1.15}" opacity=".93">
  <rect x="-${l}" y="-${o}" width="${a}" height="${r}" fill="${t?"#226155":"#416657"}" rx=".9"/>
  <path d="M0 -${o}V${o}"/><circle r="9.15"/><circle r=".62" fill="white"/>
  ${[-1,1].map(p=>`<g transform="scale(${p} 1)"><path d="M${l} -20.16h-16.5v40.32h16.5 M${l} -9.16h-5.5v18.32h5.5 M${l} -3.66h2.16v7.32h-2.16 M${l-16.5} -7.32a9.15 9.15 0 0 0 0 14.64"/><circle cx="${l-11}" r=".56" fill="white"/></g>`).join("")}
 </g>`,b=t?`<g text-anchor="middle" fill="#f4f8ff" font-size="5.15" font-weight="600" letter-spacing=".15">
  ${[0,2,4,6].map((p,f)=>{let y=_n(n.club,p),S=f%2===1,w=f===1?90:f===3?-90:0;return`<text transform="translate(${S?(f===1?1:-1)*(l+4.6):0} ${S?0:(f===0?-1:1)*(o+4.65)})rotate(${w})" dy="1.75">${Rt(y)}</text>`}).join("")}
 </g>`:"";return`<defs><radialGradient id="${e}range" cx="0%" cy="50%" r="100%"><stop stop-color="#ffdd78" stop-opacity=".79"/><stop offset="1" stop-color="#ffe39b" stop-opacity="0"/></radialGradient></defs>
 <g>${d}</g>${v}${b}
 <g id="${e}position" pointer-events="none">
 <path fill="url(#${e}range)" d="M0 0L46 -24Q66 0 46 24Z"/>
 <circle r="${t?3.7:6.67}" stroke="#182834" stroke-width="1.5" fill="#ffcd57"/>
 <circle r="${t?1.5:2.68}" fill="#fff7d9"/></g>|`+[-u,-m,2*u,2*m].join(" ")}function q0(n,e,t,i){let s=n.querySelector('g[id$="position"]'),r=e.w.data.parts.get(t?.id),a=t?t.z*(1+.036*(r?.layer||0)):e.eye.z,o=t?-t.x*(1+.036*(r?.layer||0)):-e.eye.x,l=n.viewBox.baseVal,c=Math.max(1,Math.abs(a)*2.18/l.width,Math.abs(o)*2.18/l.height);a/=c,o/=c;let h=i?Math.atan2(-o,-a)*180/Math.PI:180-e.az*180/Math.PI;s.setAttribute("transform",`translate(${jl(a)} ${jl(o)}) rotate(${jl(h)})`),s.style.display=!t&&e.mode==="orbit"?"none":"",n.dataset.selected!==String(r?.id)&&(n.querySelector(".selected")?.classList.remove("selected"),n.dataset.selected=String(r?.id),r&&n.querySelector('[data-block="'+r.id+'"]')?.classList.add("selected"))}function mu(n,e,t=!1){let[i,s]=px(e,n.id,t).split("|");n.setAttribute("viewBox",s),n.innerHTML=i,delete n.dataset.selected}function gu(n){let e=n.w.data.spots[n.id]?.anchor,t=n.seat||n.w.data.locations[e];q0(ce("mini"),n,t,!1)}function Zl(n){let e=n?.limited||0;return n?.flags&8?"无障碍平台 · 模拟轮椅位置":e&128?"座位靠近结构，坐下后视野可能受限":e&1?"栏杆、立柱或屋檐可能挡住中圈":e&6?"一侧球门可能受遮挡":e&120?"部分角旗区可能受遮挡":n?.flags&4?"配有站席护栏 · 可切换坐姿和站姿":"中圈和两侧球门视线开阔"}function mx(n,e){let t=[...n.rows.values()],i=null,s=1/0,r=e?.row??t[Math.floor((t.length-1)*.48)][0].row;for(let a of t)for(let[o,l]of a.entries()){let c=Math.abs(l.row-r)*.72+Math.abs((o+.5)/a.length-.5)*5+(l.limited&129?24:l.limited&6?7:l.limited?.9:0);c<s&&(i=l,s=c)}return i}var pu=(n,e,t)=>`<option value="${n}"${n===t?" selected":""}>${Rt(e)}</option>`;function X0(n,e,t,i){let s=n.blocks.filter(b=>b.count).sort((b,p)=>b.zone-p.zone||b.layer-p.layer||b.name.localeCompare(p.name,"en",{numeric:!0})),r=new Set(s.filter((b,p)=>s.findIndex(f=>f.name===b.name)!==p).map(b=>b.name));function a(b){if(!r.has(b.name))return b.name;let p=_n(n.club,b.zone);if(s.filter(y=>y.name===b.name&&y.zone===b.zone).length>1){let y=[...b.rows.keys()];p+=" "+Math.min(...y)+"–"+Math.max(...y)+" 排"}return b.name+" · "+p}let o=e.seat||n.locations[n.spots[e.id]?.anchor??n.spots.home.anchor]||n.locations.reduce((b,p)=>Math.hypot(b.x-e.eye.x,b.z-e.eye.z,b.y+1.24-e.eye.y)<Math.hypot(p.x-e.eye.x,p.z-e.eye.z,p.y+1.24-e.eye.y)?b:p),l=o;t("seat","选择座位",ws(n.chairs)+" SEATS",`<div id="seatmap"><svg id="chart" aria-label="选择看台分区"></svg></div>
  <div class="standhead"><strong id="standTitle"></strong><span id="standTier"></span></div>
  <div class="fields">
    <label>看台分区<select id="zone">${s.map(b=>pu(b.id,a(b),o.id)).join("")}</select></label>
    <label>排<select id="row"></select></label>
    <label>座位<select id="number"></select></label>
  </div>
  <div id="viewWarning"></div>
  <button id="sit" class="primary">${st("seat")}坐到这里</button>
  <p class="small">点选图中的看台可切换分区。排号、座号与遮挡按三维模型估算，购票请以俱乐部信息为准。</p>`,!0);let c=ce("chart"),h=ce("zone"),d=ce("row"),u=ce("number");mu(c,n,!0);function m(){let b=n.parts.get(l.id),p=b.rows.get(l.row);h.value=l.id,d.innerHTML=Array.from(b.rows.keys()).map(f=>pu(f,f+" 排",l.row)).join(""),u.innerHTML=p.map(f=>pu(f.no,f.no+(f.flags&8?" · 轮椅位":" 号"),l.no)).join(""),ce("standTitle").textContent=_n(n.club,b.zone),ce("standTier").textContent="第 "+(b.layer+1)+" 层 · "+Ln(b)+" 区",ce("viewWarning").innerHTML=st(l.limited?"info":"check")+Zl(l),ce("viewWarning").classList.toggle("warn",!!l.limited),q0(c,e,l,!0)}function v(b){let p=n.parts.get(+b);p&&p.count&&(l=mx(p),m())}c.onclick=b=>v(b.target.dataset.block),h.onchange=()=>v(h.value),d.onchange=()=>{l=n.parts.get(l.id).rows.get(+d.value).reduce((p,f)=>Math.abs(p.no-l.no)<Math.abs(f.no-l.no)?p:f),m()},u.onchange=()=>{l=n.parts.get(l.id).rows.get(l.row).find(b=>b.no===+u.value),m()},ce("sit").onclick=()=>i(l),m()}var Jl=class{constructor(e,t,i){this.nav=e,this.request=t,this.onEnd=i;let{data:s}=e.w;this.names=["aerial","entry","river","walkout","grass","post","pitch","detail","chairs","cables","northbox","end","home"].filter(r=>s.spots[r]),this.active=!1,this.i=0,this.bar=ce("tourTransport"),this.pause=this.bar.querySelector("[data-action=hold]"),this.bar.onclick=r=>{let a=r.target.closest("button");if(!a)return;let o=a.dataset.action;o==="finish"&&this.stop(),o==="hold"&&this.toggle(),(o==="previous"||o==="next")&&this.cue((this.i+(o==="next"?1:-1)+this.names.length)%this.names.length)}}start(){this.active=!0,document.body.classList.add("tour"),this.bar.hidden=!1,this.bar.querySelector(".timeline").innerHTML=this.names.map(()=>"<i><b></b></i>").join(""),this.lines=[...this.bar.querySelectorAll(".timeline b")],this.hold=!1,this.cue(0)}cue(e){if(!this.active)return;let t=this.names[e],i=this.nav,s=i.pose();i.stop(),i.go(t,!0),i.tour=!0,i.held=!1,i.update(performance.now()),this.pose=i.pose(),this.i=e,this.delta=0,this.time=performance.now(),this.duration=i.reduced?4420:t==="aerial"?8610:t==="chairs"||t==="post"?4610:5890,this.lines.forEach((r,a)=>r.style.transform="scaleX("+(a<e?1:0)+")"),ce("tourIndex").textContent=hu(e+1,2)+" / "+hu(this.names.length,2),ce("tourLocation").textContent=_s(i.w.data.club,t)[0],this.setButton(),this.request()}setButton(){Mr(this.pause,this.hold?"play":"pause"),this.pause.setAttribute("aria-label",this.hold?"继续导览":"暂停导览")}toggle(){this.active&&(this.hold=!this.hold,this.time=performance.now(),this.setButton(),this.request())}stop(){this.active&&(this.active=!1,this.bar.hidden=!0,document.body.classList.remove("tour"),this.nav.tour=!1,this.nav.held=!1,ce("flash").style.opacity=0,this.onEnd(),this.request())}tick(e){if(!this.active||this.hold)return!1;let t=this.nav,i=this.names[this.i],s=this.pose;if(this.delta+=Math.max(0,Math.min(e-this.time,130)),this.time=e,this.delta>=this.duration)return this.i===this.names.length-1?(this.stop(),t.go("home",!0)):this.cue(this.i+1),!0;let r=this.delta/this.duration;if(this.lines[this.i].style.transform="scaleX("+r+")",t.reduced)return r<.14;let a=r*r*(3-2*r);if(t.apply(s),i==="aerial")t.az=s.az+1.08*(a-.43),t.radius=s.radius*(1.072-.134*a),t.tilt=s.tilt-.113*(a-.38);else{let l={entry:.134,river:-.176,home:.134,end:-.18,pitch:.319,detail:.074,post:-.141,grass:.095,walkout:0,chairs:.066};if(t.az=s.az+(a-.5)*(l[i]??.095),t.fov=s.fov*(1.025-a*(i==="grass"?.048:.1)),i==="walkout"||i==="pitch"||i==="entry"||i==="river"){let c=i==="walkout"?1.45:i==="entry"?3.12:i==="river"?6.3:2.38;t.eye.x-=Math.sin(s.az)*c*a,t.eye.z-=Math.cos(s.az)*c*a}i==="grass"&&(t.tilt=s.tilt+.047*(a-.48))}let o=Math.max(0,1-Math.min(this.delta,this.duration-this.delta)/334);return ce("flash").style.opacity=o*.965,!0}};var ji=(n,e=5)=>Number(n.toFixed(e));function ga(n,e){if(e==="photo")return{time:ua[n][3],ev:ua[n][4]};if(e==="clough"&&n==="nfo")return{time:"cloud",ev:.28};if(e==="riverline"&&n==="ful")return{time:"cloud",ev:.29}}function Y0(n){let[e,t]=location.hash.slice(1).split("?"),i=e.split("/"),s=new URLSearchParams(t||""),r=Object.hasOwn(n,i[0])?i[0]:"mci",a=Object.hasOwn(wn,s.get("t"))?s.get("t"):"day",o=/^[a-zA-Z0-9_-]{1,30}$/.test(i[1]||"")?i[1]:"home",l=ga(r,o);return l&&!s.has("v")&&!s.has("ev")&&!s.has("t")&&!s.has("sun")&&(a=l.time,s.set("ev",String(l.ev))),r==="mci"&&bn(o)&&!s.has("media")&&!s.has("t")&&(a=bn(o)),o==="spray"&&!s.has("t")&&!s.has("water")&&(a="gold"),{slug:r,id:o,time:a,instant:Wu(s.get("sun")),irrigation:s,pan:s.get("pan")==="1",led:s.get("led"),bands:+s.get("bands"),pause:s.has("pause"),tv:s.get("tv"),place:i.slice(2,5).map(Number),at:s.get("at")?.split(",").map(Number),standing:s.get("up")==="1",roof:s.get("r"),ev:Math.max(-1,Math.min(1,Number(s.get("ev"))||0)),view:(s.get("v")||"").split(",").map(Number)}}function Kl(n,e,t,i=0,s=!0){let r=[n,e?.id||"home"],a=new URLSearchParams;if(t&&(t!=="day"||ga(n,e?.id)||bn(e?.id))&&a.set("t",t),i&&a.set("ev",String(ji(i,2))),e){if(e.w.observation&&a.set("sun",wr(e.w.observation)),e.w.water.encode(a),!a.has("water")&&(pa.includes(e.id)||e.id==="dew")&&a.set("water","dry"),e.pan===e.id&&a.set("pan","1"),e.seat){let o=e.seat;r.push(o.id,o.row,o.no),a.set("at",[ji(o.x,2),ji(o.y,2),ji(o.z,2),+!!(o.flags&8)].join(",")),e.standing&&a.set("up","1")}if(e.id!=="overhead"!==e.w.roof&&a.set("r",e.w.roof?"1":"0"),O0(e.w,a,s,e.id),s&&!e.tween){let o=[ji(e.az),ji(e.tilt),ji(e.fov,2)];e.mode==="orbit"&&o.push(ji(e.radius,2),ji(e.base.x,2),ji(e.base.z,2)),e.id==="pitch"&&o.push(ji(e.eye.x,3),ji(e.eye.z,3)),a.set("v",o.join(","))}}return"#"+r.join("/")+(a.toString()?"?"+a.toString().replace(/%2C/g,","):"")}function vu(n,e){let{place:t,standing:i,view:s,roof:r,id:a}=e;n.opticalReturn=ga(e.slug,a)?{time:"day",ev:0}:null,n.pan=e.pan?a:null,B0(n.w,e);let[o,l,c]=t||[],h=a==="seat"&&Number.isInteger(o)&&Number.isInteger(l)&&Number.isInteger(c)?n.w.data.lookup.get(o*65536+l*256+c):null,d=e.at;if(a==="seat"&&d?.length===4&&d.every(Number.isFinite)&&[0,1].includes(d[3])){let u=v=>(v.x-d[0])**2+(v.y-d[1])**2+(v.z-d[2])**2,m=v=>v&&!!(v.flags&8)==!!d[3];if(!m(h)||u(h)>.17**2){let v=5.0625,b=null;for(let p of n.w.data.locations){if(!m(p))continue;let f=u(p);f<v&&(b=p,v=f)}b&&(h=b)}}h?(n.standing=i,n.sit(h,!0)):n.go(Object.hasOwn(n.w.data.spots,a)?a:"home",!0,!1),e.irrigation?.has("water")||n.w.water.preset(a),n.w.water.restore(e.irrigation),r!=null&&["0","1"].includes(r)&&n.w.roof!==(r==="1")&&n.w.setRoof(r==="1"),s&&s.length>=3&&s.every(Number.isFinite)&&Math.abs(s[0])<1e4&&Math.abs(s[1])<=1.571&&s[2]>=6&&s[2]<=103&&(n.az=s[0],n.tilt=s[1],n.fov=s[2],s.length===6&&n.mode==="orbit"&&s[3]>=57&&s[3]<=1300&&Math.abs(s[4])<=117&&Math.abs(s[5])<=148&&(n.radius=s[3],n.base.x=s[4],n.base.z=s[5]),s.length===5&&n.id==="pitch"&&(n.eye.x=Math.min(n.w.data.club.width/2,Math.max(-n.w.data.club.width/2,s[3])),n.eye.z=Math.min(n.w.data.club.length/2,Math.max(-n.w.data.club.length/2,s[4])))),n.update(performance.now())}var gr={bou:{slug:"bou",club:"伯恩茅斯",title:"活力球场",english:"AFC Bournemouth",name:"Vitality Stadium",city:"伯恩茅斯",team:91,color:"b51530",cap:12357,length:105,width:68,seed:[50.73528,-1.83833],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=6",stands:["Vitality East Stand","Vitality East / Ted MacDougall","Ted MacDougall Stand","Ted MacDougall / Vitality Main","Vitality Main Stand","Vitality Main / Steve Fletcher","Steve Fletcher Stand","Steve Fletcher / Vitality East"],colors:["212229","c3112d","edeee7","56192a"],feature:"东西两侧的黑色座椅上各有两组红色 AFCB 拼字。球门两端的屋檐很低，场角有独立灯塔。",story:"迪恩考特的西北角和东南角在本赛季补上了座位。南端的临时看台仍然使用，新看台的基础工程在它身后展开。西看台临街一面是砖墙、银色压顶和挑出的玻璃门厅。",sources:[["AFC Bournemouth · works","https://www.afcb.co.uk/stadium-updates/"],["AFC Bournemouth · stand map","https://images.gc.afcbournemouthservices.co.uk/06ed9980-1170-11f1-8aca-cf7f6de2e1ef.pdf#page=7"],["Vital Football · new seating","https://vitalfootball.co.uk/afc-bournemouth-stadium-redevelopment-update/"],["South Stand · construction phase","https://buzz.bournemouth.ac.uk/2026/11/cherries-begin-construction-of-new-7000-seater-south-stand/"],["Roundtable · West Stand seating","https://roundtable.io/sports/soccer/premier-league/afc-bournemouth/news/afc-bournemouth-issue-major-vitality-stadium-warning-ahead-of-everton"],["Environment Agency · SZ1090","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SZ1090"]],geo:[50.7352284,-1.8382868,322.02],tunnel:"W",rows:[[18],[18],[18],[18]],solar:[[-.70560739,.00725342,.70856587],[-.69145036,.6064705,.3925429],[.75388116,-.55612338,.3498428]],railSeats:1180,rails:[[27,"10",10,18],[28,"11",10,18],[29,"12",10,18],[30,"13",10,18],[31,"14",10,18],[32,"15",10,18]],padded:132,turf:[38.88,58.25],referee:[-37.531000000000006,-16.717,1.5839999999999999],passage:[[-44.545,-.435,2.655,2150,4070],[-44.545,.435,2.655,2150,4070],[-45.668,-.435,2.655,2150,4070],[-45.668,.435,2.655,2150,4070],[-46.804,-.435,2.655,2150,4070],[-46.804,.435,2.655,2150,4070],[-47.835,-.435,2.655,2150,4070],[-47.835,.435,2.655,2150,4070]],seatVariant:"bench",district:{terraces:1488,houses:5071,blocks:303,halls:21,stacks:406,kerbs:332,columns:79,parked:438,yards:635,buildings:1796,trees:2721,routes:577},extras:{northscreen:["东北角大屏和横幅","东看台与弗莱彻看台之间的通道","arch"],afcbwall:["西南角红黑围挡","建筑与结构细节","arch"],westcourt:["主看台沿街全景","以当季航拍复核两座银灰翼楼","arch"],fletcher:["弗莱彻看台北檐","红色实腹梁","arch"],kingspark:["西看台包厢露台","后移的玻璃","arch"],trestle:["临时看台角撑","改造时露出的模块化横撑","arch"],macdougall:["麦克杜格尔看台白墙","建筑与结构细节","arch"],reception:["西看台玻璃门厅","三跨玻璃接待厅的砖砌侧墙","arch"],eastworks:["东看台配房","灰银色上层包板跨过首层车道","arch"],kingpost:["双色悬吊屋架","黑色和浅金色交替的压杆","arch"],floodmast:["灯塔检修台","五层圆形投光灯","layers"]},points:12357,sections:32,cameras:74,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","westcourt","northscreen","fletcher","trestle","jet"],signature:{westcourt:"主看台外墙",northscreen:"东北角大屏",fletcher:"北看台檐口",trestle:"钢架角撑",jet:"旋转喷头"}},ars:{slug:"ars",club:"阿森纳",title:"酋长球场",english:"Arsenal",name:"Emirates Stadium",city:"伦敦",team:3,color:"c8152c",cap:60704,length:105,width:68,seed:[51.55489,-.10847],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=7",stands:["East Stand","East / Clock End","Clock End","Clock End / West","West Stand","West / North Bank","North Bank","North Bank / East"],colors:["ce2431","f0eee3","e05052","ab2335"],feature:"从北看台望过去，南端大钟悬在两片红色上层看台之间。上层到了四角逐渐降低。",story:"两道白色主桁架沿球场纵向跨过 204 米，把屋盖的重量交给四组三脚支座。球场东边的两座人行桥穿过铁路，分别通往北看台和钟楼端。",sources:[["Smith of Derby · Four-metre dial","https://www.smithofderby.com/projects/emirates-stadium/"],["Arsenal · The Arsenal Clock","https://www.arsenal.com/feature/the-arsenal-clock-down-the-years-avwoY5x7Ou60"],["Emirates Stadium · Seating plan","https://www.arsenal.nu/seating_plan.pdf"],["Steel Construction · Roof structure","https://www.newsteelconstruction.com/wp/ssda-2006-the-emirates-stadium-arsenal-fc-london/"],["Sir Robert McAlpine · Emirates Stadium","https://www.srm.com/projects/emirates-stadium/"],["Arsenal · Eight works on the exterior","https://arsenal-fc.shorthandstories.com/new-artwork-revealed-for-emirates-stadium/index.html"],["digiLED · 2022 corner screens","https://www.digiled.com/the-emirates-arsenal-football-stadium-highlights-screens/"],["Crystal Palace FC · East Stand before the match","https://www.cpfc.co.uk/news/information/going-to-the-game-arsenal-v-palace-matchday-guide-april-2025/"],["Arsenal FC · Honours","https://www.arsenal.com/history"],["Arsenal Hospitality · N7 Executive Box","https://hospitality.arsenal.com/packages/executive-box-n7"],["Portview · The Avenell Club","https://portview.co.uk/case-studies/arsenal-fc-avenell-club/"]],geo:[51.5550656,-.1084373,1.112],tunnel:"W",rows:[[29,9,2,33],[29,9,2,33],[29,9,2,33],[29,9,2,33]],solar:[[-.37093533,-.68481903,.62723989],[-.9189699,.0290756,.39325429],[.93588364,.03873904,.35017296]],suites:232,suite:[-66.00521029705718,-1.7122949040003048,7.10189918262069,1.57352449326992,3.4220598950037493,2.94,3.8],railSeats:3516,rails:[[41,"22",1,29],[42,"23",1,29],[43,"24",1,29],[44,"25",1,29],[45,"26",1,29],[46,"27",1,29]],padded:1872,turf:[39.92,59.5],referee:[-40.901,-16.717,1.554],passage:[[-68.82,0,2.415,2680,4200],[-65.843,0,2.415,2680,4200],[-62.866,0,2.415,2680,4200],[-59.889,0,2.415,2680,4200],[-56.912,0,2.415,2680,4200],[-53.935,0,2.415,2680,4200],[-64.92,-1.13,1.96,1250,3330],[-59.730000000000004,-1.13,1.96,1250,3330],[-64.92,1.13,1.96,1250,3330],[-59.730000000000004,1.13,1.96,1250,3330],[-51.899,0,2.166,1675,3700],[-46.653,0,2.166,1675,3700]],seatVariant:"bench",lightRooms:[[65.46080635116269,-56.643285937445825,11.622273777777778,.05989168701553114,-.9982048816883403,3.449772624901677,3.43,2.321,0,0,2],[65.27524773455059,-60.06521330486784,11.622273777777778,-.1675062233047434,-.9858710185182347,3.4490057990171836,3.43,2.321,0,2,2],[64.50897912463662,-63.42245544272679,11.622273777777778,-.27683551142484847,-.9609173219450998,3.4490057990180527,3.43,2.321,0,4,2],[63.37163679378998,-66.67279308322178,11.622273777777778,-.38268343236508157,-.9238795325112901,3.4490057990168546,3.43,2.321,0,6,2],[61.877523481722406,-69.77535134463372,11.622273777777778,-.48371888710522326,-.875223421908763,3.449005799017731,3.43,2.321,0,8,2],[60.04542853023752,-72.69111375667984,11.622273777777778,-.5786712961797937,-.8155608689592686,3.4490057990181215,3.43,2.321,0,10,2],[57.89839159635669,-75.3834129152634,11.622273777777778,-.6663465779520008,-.7456421648831684,3.4490057990179634,3.43,2.321,0,12,2],[55.463412915263405,-77.81839159635669,11.622273777777778,-.7456421648831675,-.6663465779520018,3.449005799017958,3.43,2.321,0,14,2],[52.771113756679966,-79.96542853023745,11.622273777777778,-.8155608689592672,-.578671296179796,3.4490057990178142,3.43,2.321,0,16,2],[49.85535134463419,-81.79752348172215,11.622273777777778,-.8752234219087545,-.48371888710523836,3.4490057990172853,3.43,2.321,0,18,2],[46.752793083221874,-83.2916367937899,11.622273777777778,-.9238795325112884,-.382683432365086,3.449005799018115,3.43,2.321,0,20,2],[43.50245544272629,-84.42897912463677,11.622273777777778,-.9609173219451039,-.27683551142483376,3.449005799018082,3.43,2.321,0,22,2],[40.145213304867,-85.19524773455072,11.622273777777778,-.9858710185182397,-.16750622330471346,3.4490057990178,3.43,2.321,0,24,2],[36.72328593744525,-85.38080635116275,11.622273777777778,-.998204881688337,.05989168701558804,3.4497726249005356,3.43,2.321,0,26,2],[67.39008407296296,-56.833320957509805,15.493371,.06533397898056825,-.9978634531791244,3.400499240862061,3.43,2.3850000000000002,0,28,2],[67.23539454631819,-60.20796638210346,15.493371,-.15643446504024158,-.9876883405951361,3.397890606003802,3.43,2.3850000000000002,0,30,2],[66.52990154570621,-63.52704999480878,15.493371,-.25881904510253667,-.9659258262890642,3.3978906060026275,3.43,2.3850000000000002,0,32,2],[65.48133460007568,-66.75420722100176,15.493371,-.3583679495453126,-.933580426497197,3.397890606002954,3.43,2.3850000000000002,0,34,2],[64.1011820283097,-69.85408065078664,15.493371,-.453990499739549,-.8910065241883666,3.397890606002623,3.43,2.3850000000000002,0,36,2],[62.40456507079978,-72.79270742217666,15.493371,-.5446390350150336,-.8386705679454198,3.3978906060034557,3.43,2.3850000000000002,0,38,2],[60.4100722179727,-75.53789132531688,15.493371,-.6293203910498374,-.7771459614569708,3.397890606002076,3.43,2.3850000000000002,0,40,2],[58.13955555089852,-78.05955555089773,15.493371,-.7071067811865359,-.707106781186559,3.3978906060027074,3.43,2.3850000000000002,0,42,2],[55.61789132531699,-80.33007221797254,15.493371,-.7771459614569645,-.6293203910498453,3.3978906060039415,3.43,2.3850000000000002,0,44,2],[52.872707422176674,-82.32456507079982,15.493371,-.8386705679454207,-.5446390350150323,3.3978906060020035,3.43,2.3850000000000002,0,46,2],[49.934080650786726,-84.02118202830962,15.493371,-.8910065241883641,-.45399049973955413,3.3978906060038687,3.43,2.3850000000000002,0,48,2],[46.83420722100138,-85.40133460007586,15.493371,-.9335804264972031,-.35836794954529655,3.3978906060027487,3.43,2.3850000000000002,0,50,2],[43.60704999480862,-86.44990154570627,15.493371,-.9659258262890643,-.2588190451025351,3.3978906060023175,3.43,2.3850000000000002,0,52,2],[40.28796638210345,-87.15539454631819,15.493371,-.9876883405951367,-.1564344650402378,3.3978906060037932,3.43,2.3850000000000002,0,54,2],[36.913320957509804,-87.31008407296295,15.493371,-.9978634531791244,.06533397898056825,3.400499240862061,3.43,2.3850000000000002,0,56,2],[-36.508166668610194,-85.39698201641113,11.622273777777778,-.9968703490171142,-.07905382502129026,3.022801651379705,3.43,2.321,0,58,2],[-39.50826603075453,-85.30149802002262,11.622273777777778,-.989798706574236,.14247287623954846,3.0176412307164853,3.43,2.321,0,60,2],[-42.46559370953257,-84.71984440038216,11.622273777777778,-.9700312531945485,.24298017990324605,3.0182511757697226,3.43,2.321,0,62,2],[-45.35040093566567,-83.8447476954882,11.622273777777778,-.9415440651830209,.33688985339221944,3.0182511757704904,3.43,2.321,0,64,2],[-48.13554254998084,-82.69110426570921,11.622273777777778,-.9039892931234447,.4275550934302792,3.0182511757684916,3.43,2.321,0,66,2],[-50.79419611621955,-81.27002432791929,11.622273777777778,-.8577286100002711,.5141027441932233,3.0182511757706605,3.43,2.321,0,68,2],[-53.30075734717144,-79.59519365876054,11.622273777777778,-.8032075314806371,.5956993044924441,3.018251175769485,3.43,2.321,0,70,2],[-55.631086687955595,-77.6827417931332,11.622273777777778,-.7409511253549517,.6715589548470265,3.018251175769021,3.43,2.321,0,72,2],[-57.762741793133586,-75.55108668795512,11.622273777777778,-.6715589548470092,.7409511253549675,3.0182511757702413,3.43,2.321,0,74,2],[-59.675193658761124,-73.22075734717066,11.622273777777778,-.5956993044924226,.8032075314806528,3.018251175769045,3.43,2.321,0,76,2],[-61.350024327919435,-70.71419611621934,11.622273777777778,-.5141027441932139,.8577286100002769,3.018251175769638,3.43,2.321,0,78,2],[-62.77110426570925,-68.05554254998071,11.622273777777778,-.4275550934302747,.9039892931234468,3.0182511757692545,3.43,2.321,0,80,2],[-63.92474769548829,-65.27040093566544,11.622273777777778,-.33688985339221317,.9415440651830231,3.018251175769978,3.43,2.321,0,82,2],[-64.79984440038214,-62.38559370953263,11.622273777777778,-.24298017990324608,.9700312531945485,3.0182511757696053,3.43,2.321,0,84,2],[-65.38149802002266,-59.42826603075402,11.622273777777778,-.14247287623953153,.9897987065742383,3.017641230717741,3.43,2.321,0,86,2],[-65.47698201641117,-56.42816666860963,11.622273777777778,.0790538250213526,.9968703490171094,3.02280165137858,3.43,2.321,0,88,2],[-36.913320957509804,-87.31008407296295,15.493371,-.9978634531791244,-.06533397898056825,3.400499240862061,3.43,2.3850000000000002,0,90,2],[-40.28796638210295,-87.15539454631829,15.493371,-.9876883405951391,.15643446504022215,3.39789060600277,3.43,2.3850000000000002,0,92,2],[-43.60704999480819,-86.44990154570635,15.493371,-.9659258262890693,.2588190451025168,3.3978906060034917,3.43,2.3850000000000002,0,94,2],[-46.83420722100169,-85.40133460007573,15.493371,-.933580426497196,.3583679495453154,3.3978906060031253,3.43,2.3850000000000002,0,96,2],[-49.93408065078645,-84.0211820283098,15.493371,-.8910065241883697,.45399049973954336,3.397890606002165,3.43,2.3850000000000002,0,98,2],[-52.87270742217629,-82.32456507080002,15.493371,-.8386705679454286,.5446390350150202,3.397890606003488,3.43,2.3850000000000002,0,100,2],[-55.617891325316826,-80.33007221797271,15.493371,-.7771459614569698,.6293203910498387,3.397890606002848,3.43,2.3850000000000002,0,102,2],[-58.13955555089811,-78.05955555089812,15.493371,-.7071067811865486,.7071067811865465,3.397890606003109,3.43,2.3850000000000002,0,104,2],[-60.410072217972875,-75.5378913253166,15.493371,-.6293203910498313,.7771459614569759,3.3978906060034983,3.43,2.3850000000000002,0,106,2],[-62.404565070799976,-72.79270742217645,15.493371,-.5446390350150268,.8386705679454243,3.3978906060019467,3.43,2.3850000000000002,0,108,2],[-64.10118202830958,-69.85408065078684,15.493371,-.4539904997395547,.8910065241883638,3.3978906060031444,3.43,2.3850000000000002,0,110,2],[-65.48133460007575,-66.7542072210016,15.493371,-.3583679495453042,.9335804264972002,3.3978906060032315,3.43,2.3850000000000002,0,112,2],[-66.52990154570637,-63.52704999480811,15.493371,-.25881904510251996,.9659258262890684,3.3978906060033403,3.43,2.3850000000000002,0,114,2],[-67.2353945463183,-60.20796638210295,15.493371,-.1564344650402225,.9876883405951391,3.3978906060027634,3.43,2.3850000000000002,0,116,2],[-67.39008407296296,-56.833320957509805,15.493371,.06533397898056825,.9978634531791244,3.400499240862061,3.43,2.3850000000000002,0,118,2],[-65.47325769601704,56.528934917187456,11.622273777777778,-.07182773709518969,.9974170522824362,3.2232031997228785,3.43,2.321,0,120,2],[-65.33721145639669,59.72620131440639,11.622273777777778,.15643446504024433,.9876883405951355,3.219289759102601,3.43,2.321,0,122,2],[-64.66880077007954,62.870826354750946,11.622273777777778,.2588190451025291,.9659258262890661,3.219289759103683,3.43,2.321,0,124,2],[-63.675348884418625,65.92835686822514,11.622273777777778,.35836794954530904,.9335804264971984,3.2192897591038583,3.43,2.321,0,126,2],[-62.36774026616665,68.86529391069313,11.622273777777778,.4539904997395529,.8910065241883648,3.219289759103177,3.43,2.321,0,128,2],[-60.760301348979816,71.64945978532418,11.622273777777778,.544639035015028,.8386705679454235,3.2192897591036935,3.43,2.321,0,130,2],[-58.870643570012994,74.25035058817184,11.622273777777778,.6293203910498356,.7771459614569725,3.2192897591033405,3.43,2.321,0,132,2],[-56.719470415328914,76.63947041532859,11.622273777777778,.7071067811865419,.7071067811865529,3.2192897591035496,3.43,2.321,0,134,2],[-54.33035058817183,78.79064357001297,11.622273777777778,.7771459614569713,.6293203910498371,3.2192897591042593,3.43,2.321,0,136,2],[-51.729459785324124,80.68030134897987,11.622273777777778,.838670567945427,.5446390350150225,3.219289759102943,3.43,2.321,0,138,2],[-48.94529391069289,82.28774026616674,11.622273777777778,.8910065241883678,.4539904997395471,3.219289759104267,3.43,2.321,0,140,2],[-46.00835686822462,83.59534888441883,11.622273777777778,.9335804264972053,.3583679495452907,3.219289759103408,3.43,2.321,0,142,2],[-42.95082635475083,84.58880077007956,11.622273777777778,.9659258262890682,.25881904510252157,3.2192897591032272,3.43,2.321,0,144,2],[-39.80620131440534,85.25721145639679,11.622273777777778,.9876883405951401,.15643446504021533,3.219289759104924,3.43,2.321,0,146,2],[-36.608934917186346,85.39325769601714,11.622273777777778,.9974170522824277,-.07182773709530883,3.2232031997206976,3.43,2.321,0,148,2],[-67.39008407296296,56.833320957509805,15.493371,-.06533397898056825,.9978634531791244,3.400499240862061,3.43,2.3850000000000002,0,150,2],[-67.23539454631819,60.20796638210346,15.493371,.15643446504024158,.9876883405951361,3.397890606003802,3.43,2.3850000000000002,0,152,2],[-66.52990154570621,63.52704999480878,15.493371,.25881904510253667,.9659258262890642,3.3978906060026275,3.43,2.3850000000000002,0,154,2],[-65.48133460007568,66.75420722100176,15.493371,.3583679495453126,.933580426497197,3.397890606002954,3.43,2.3850000000000002,0,156,2],[-64.1011820283097,69.85408065078664,15.493371,.453990499739549,.8910065241883666,3.397890606002623,3.43,2.3850000000000002,0,158,2],[-62.40456507079978,72.79270742217666,15.493371,.5446390350150336,.8386705679454198,3.3978906060034557,3.43,2.3850000000000002,0,160,2],[-60.4100722179727,75.53789132531688,15.493371,.6293203910498374,.7771459614569708,3.397890606002076,3.43,2.3850000000000002,0,162,2],[-58.13955555089852,78.05955555089773,15.493371,.7071067811865359,.707106781186559,3.3978906060027074,3.43,2.3850000000000002,0,164,2],[-55.61789132531699,80.33007221797254,15.493371,.7771459614569645,.6293203910498453,3.3978906060039415,3.43,2.3850000000000002,0,166,2],[-52.872707422176674,82.32456507079982,15.493371,.8386705679454207,.5446390350150323,3.3978906060020035,3.43,2.3850000000000002,0,168,2],[-49.934080650786726,84.02118202830962,15.493371,.8910065241883641,.45399049973955413,3.3978906060038687,3.43,2.3850000000000002,0,170,2],[-46.83420722100138,85.40133460007586,15.493371,.9335804264972031,.35836794954529655,3.3978906060027487,3.43,2.3850000000000002,0,172,2],[-43.60704999480862,86.44990154570627,15.493371,.9659258262890643,.2588190451025351,3.3978906060023175,3.43,2.3850000000000002,0,174,2],[-40.28796638210345,87.15539454631819,15.493371,.9876883405951367,.1564344650402378,3.3978906060037932,3.43,2.3850000000000002,0,176,2],[-36.913320957509804,87.31008407296295,15.493371,.9978634531791244,-.06533397898056825,3.400499240862061,3.43,2.3850000000000002,0,178,2],[36.608934917186346,85.39325769601714,11.622273777777778,.9974170522824277,.07182773709530883,3.2232031997206976,3.43,2.321,0,180,2],[39.806201314404746,85.25721145639692,11.622273777777778,.9876883405951433,-.15643446504019443,3.2192897591037193,3.43,2.321,0,182,2],[42.95082635474991,84.58880077007981,11.622273777777778,.9659258262890774,-.2588190451024865,3.2192897591037184,3.43,2.321,0,184,2],[46.00835686822464,83.5953488844188,11.622273777777778,.9335804264972033,-.35836794954529605,3.219289759104907,3.43,2.321,0,186,2],[48.945293910693124,82.28774026616665,11.622273777777778,.8910065241883648,-.4539904997395528,3.219289759103193,3.43,2.321,0,188,2],[51.729459785323996,80.68030134897995,11.622273777777778,.8386705679454277,-.5446390350150214,3.2192897591032366,3.43,2.321,0,190,2],[54.33035058817153,78.79064357001326,11.622273777777778,.7771459614569795,-.629320391049827,3.21928975910343,3.43,2.321,0,192,2],[56.71947041532847,76.63947041532901,11.622273777777778,.7071067811865575,-.7071067811865376,3.2192897591039613,3.43,2.321,0,194,2],[58.87064357001286,74.250350588172,11.622273777777778,.62932039104984,-.7771459614569687,3.219289759103758,3.43,2.321,0,196,2],[60.760301348979695,71.6494597853244,11.622273777777778,.5446390350150362,-.8386705679454182,3.2192897591031886,3.43,2.321,0,198,2],[62.367740266166635,68.86529391069311,11.622273777777778,.4539904997395507,-.8910065241883658,3.219289759104194,3.43,2.321,0,200,2],[63.675348884418696,65.928356868225,11.622273777777778,.35836794954530576,-.9335804264971996,3.219289759103154,3.43,2.321,0,202,2],[64.66880077007949,62.87082635475109,11.622273777777778,.25881904510253123,-.9659258262890653,3.219289759103766,3.43,2.321,0,204,2],[65.33721145639669,59.72620131440644,11.622273777777778,.15643446504024783,-.987688340595135,3.2192897591027108,3.43,2.321,0,206,2],[65.47325769601704,56.528934917187456,11.622273777777778,-.07182773709518969,-.9974170522824362,3.2232031997228785,3.43,2.321,0,208,2],[37.06561216857747,88.31669770345738,15.835161333333334,.9899924934187357,.14112003038036156,3.538798890339808,4.736,2.582,2,210,2],[40.54980459976872,88.2919943224586,15.835161333333334,.9876883405951427,-.15643446504020034,3.508192192629956,4.736,2.582,2,212,2],[43.97663158360638,87.56359976133606,15.835161333333334,.96592582628907,-.2588190451025144,3.508192192630836,4.736,2.582,2,214,2],[47.30854808654502,86.4809944633279,15.835161333333334,.9335804264972044,-.3583679495452933,3.5081921926297825,4.736,2.582,2,216,2],[50.509048934129744,85.05603967862892,15.835161333333334,.8910065241883722,-.4539904997395383,3.508192192629932,4.736,2.582,2,218,2],[53.54306876932752,83.30434751005079,15.835161333333334,.8386705679454194,-.5446390350150344,3.508192192631051,4.736,2.582,2,220,2],[56.377366235913826,81.24510986355796,15.835161333333334,.7771459614569591,-.6293203910498519,3.5081921926297586,4.736,2.582,2,222,2],[58.98088817772951,78.90088817772887,15.835161333333334,.7071067811865365,-.7071067811865587,3.508192192629956,4.736,2.582,2,224,2],[61.325109863558566,76.29736623591307,15.835161333333334,.6293203910498304,-.7771459614569767,3.50819219262989,4.736,2.582,2,226,2],[63.384347510050915,73.46306876932739,15.835161333333334,.5446390350150271,-.8386705679454242,3.5081921926293367,4.736,2.582,2,228,2],[65.13603967862873,70.42904893413004,15.835161333333334,.45399049973954997,-.8910065241883662,3.5081921926305935,4.736,2.582,2,230,2],[66.56099446332794,67.22854808654483,15.835161333333334,.35836794954528844,-.9335804264972062,3.5081921926301867,4.736,2.582,2,232,2],[67.64359976133599,63.89663158360681,15.835161333333334,.258819045102523,-.9659258262890676,3.5081921926291817,4.736,2.582,2,234,2],[68.37199432245846,60.46980459976933,15.835161333333334,.15643446504022096,-.9876883405951394,3.5081921926312196,4.736,2.582,2,236,2],[68.39669770345736,56.985612168577475,15.835161333333334,-.14112003038036156,-.9899924934187357,3.538798890339808,4.736,2.582,2,238,2]],district:{blocks:412,terraces:662,houses:4177,halls:32,stacks:309,kerbs:292,columns:177,parked:464,rails:312,yards:333,buildings:1050,trees:2717,routes:934},extras:{entry:["钟楼端外墙","红墙两侧字样","arch"],detail:["钟楼端大钟","4 米白盘","arch"],walkout:["球员通道","红色格栅内墙","arch"],armoury:["兵工厂商店与售票处","金属格栅上的独立发光字","arch"],tripod:["主桁架三脚支座","白色钢管","arch"],catwalk:["钟楼端屋顶检修道","横桁架管腹杆","arch"],bridge:["丹尼·菲兹曼桥","前往场馆的钢管桁架","arch"],concertina:["折篷出口","弧架","arch"],daylight:["西看台采光带","七排顶板","arch"],replayrack:["东南大屏检修架","厂商照片为正面","arch"],avenell:["东北角会员廊","从深蓝滑门沿走道望向北看台","arch"],commentary:["西上层转播机位","转台面对草坪","arch"],tvwide:["中线转播全景","建筑与结构细节","arch"],reporter:["西看台文字记者席","电脑与桌面证件来自现场布局","arch"]},points:60704,sections:158,cameras:77,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","armoury","bridge","commentary","chairMark","concertina"],signature:{armoury:"兵工厂商店",bridge:"球场连桥",commentary:"西看台转播席",chairMark:"座椅号牌",concertina:"伸缩通道"}},avl:{slug:"avl",club:"阿斯顿维拉",title:"维拉公园球场",english:"Aston Villa",name:"Villa Park",city:"伯明翰",team:7,color:"7a2442",cap:36887,length:105,width:68,seed:[52.5092,-1.8849],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=8",stands:["Doug Ellis Stand","Doug Ellis / Holte End","Holte End","Holte End / Trinity Road","Trinity Road Stand","Trinity Road / North","North Stand","North / Doug Ellis"],colors:["91c7ee","722036","72adcb","512137"],feature:"霍尔特端下层的天蓝座椅拼出两行酒红色大字。左手的北看台在本赛季封闭施工。",story:"霍尔特端的双阶梯、红砖山墙与中央队徽朝向南侧街道。绕到西面，三层的特里尼蒂路看台跨在车道上方。北端参考 2026 年 11 月下旬的施工状态，保留裸露框架和临时狮脸布幅。",sources:[["Aston Villa · North Stand 2026/27","https://www.avfc.co.uk/news/2026/april/21/news-aston-villa-announces-north-stand-redevelopment-plan-for-2026-27-season/"],["Premier League · Villa Park","https://www.premierleague.com/en/news/4778099/away-fan-guide-aston-villa"],["Holte End · façade","https://commons.wikimedia.org/wiki/File:Facade_of_the_Holte_End_stand,_Villa_Park.jpg"],["North Stand · December 2026","https://footballgroundguide.com/news/fresh-villa-park-footage-shows-impressive-north-stand-transformation-as-christmas-break-nears.html"],["Environment Agency · SP0590","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SP0590"]],geo:[52.5090996,-1.8848003,324.45],tunnel:"W",rows:[[23,26],[39,34],[25,13,33],[]],solar:[[-.63925738,-.59726662,.48437856],[-.72362167,.56670173,.39398074],[.77047874,-.53248048,.3504669]],suite:[-58.78678096469902,-3.8130162803374694,6.3000743243243225,1.571902883538895,7.625005918286741,2.165,3.8],suites:16,railSeats:4543,rails:[[3,"Q3",1,23],[12,"P11",1,26],[13,"P10",1,26],[31,"K1",15,34],[32,"K2",15,34],[33,"K3",15,34],[34,"K4",15,34],[35,"K5",15,34],[36,"K6",15,34],[37,"K7",15,34]],padded:966,turf:[38.580000000000005,58.650000000000006],referee:[-37.711000000000006,-16.717,1.5839999999999999],passage:[[-42.984,-1.502,2.808,1196,4235],[-42.984,0,2.808,1664,4235],[-42.984,1.502,2.808,1196,4235],[-44.401,-1.502,2.808,1196,4235],[-44.401,0,2.808,1664,4235],[-44.401,1.502,2.808,1196,4235],[-45.818000000000005,-1.502,2.808,1196,4235],[-45.818000000000005,0,2.808,1664,4235],[-45.818000000000005,1.502,2.808,1196,4235],[-47.235,-1.502,2.808,1196,4235],[-47.235,0,2.808,1664,4235],[-47.235,1.502,2.808,1196,4235]],seatVariant:"bench",district:{terraces:779,houses:3776,blocks:320,halls:41,stacks:428,kerbs:337,columns:146,parked:542,yards:956,buildings:1101,trees:2719,routes:488},extras:{northworks:["北看台施工与临时布幅","北端露出的楼板和斜梁","arch"],trinitylights:["特里尼蒂路看台采光带","分段透光板","arch"],southloge:["霍尔特西角的三层包厢","天蓝盾徽大屏","arch"],ellisflags:["道格·埃利斯旗杆与檐灯","球场上方五面旗","arch"],witton:["威顿巷玻璃山墙","道格·埃利斯看台的三行字","arch"],holte:["霍尔特端彩阶","金色卷草镶板","arch"],trinity:["特里尼蒂路钢架","黑色三角钢架跨路挑出","arch"],kingbeam:["霍尔特端悬挑檐","折坡屋盖","layers"],silver:["更衣区银杯台","2024 年后改为银杯展台","arch"]},points:36887,sections:62,cameras:74,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","overhead","upper","corner","goal","bench","pitch","detail","northworks","holte","trinitylights","southloge","kingbeam","matchBall"],signature:{northworks:"北看台施工",holte:"霍尔特彩阶",trinitylights:"屋顶采光带",southloge:"三层包厢",kingbeam:"悬挑屋檐",matchBall:"比赛用球"}},bre:{slug:"bre",club:"布伦特福德",title:"Gtech 社区球场",english:"Brentford",name:"Gtech Community Stadium",city:"伦敦",team:94,color:"bc122c",cap:17250,length:105,width:68,seed:[51.49084,-.28882],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=9",stands:["North Stand","North / East","East Stand","East / South","South Stand","South / West","West Stand","West / North"],colors:["b12337","e5ae34","e3dcd1","484751"],feature:"彩色座椅沿四边连续排布。高大的南看台在两端陡然折下，屋顶缺口里可以看到基尤桥水塔。",story:"三条铁路围出的三角形地块压缩了两处角区。南看台采用约 37 米的悬挑桁架，北侧两组三角形灯架与屋面的折线相呼应。",sources:[["Brentford FC · Sensory room and glazed viewing area","https://www.brentfordfc.com/en/accessibility"],["Brentford FC · Oxford & Cambridge lounge","https://events.brentfordfc.com/spaces-facilities/the-oxford-cambridge/"],["Brentford FC · South Stand entrance","https://events.brentfordfc.com/news/7-reasons-gtech-community-stadium-is-the-perfect-west-london-banqueting-venue/"],["Brentford FC · Box office","https://www.brentfordfc.com/en/news/article/changes-to-matchday-upgrades-of-brentford-season-tickets"],["Brentford FC · Stand map and seat pitch","https://res.cloudinary.com/brentford-fc/image/upload/v1753950269/Access_Statment_25-26_za4riu.pdf#page=6"],["AFL Architects · Brentford Community Stadium","https://www.afl-architects.com/projects/brentford-community-stadium"],["AFL Architects · Photographs on completion","https://www.afl-architects.com/news/practical-completion-of-brentford-community-stadium"],["Steel Construction · Roof and railway constraints","https://www.newsteelconstruction.com/wp/brentford-community-stadium/"],["Historic England · Kew Bridge tower","https://historicengland.org.uk/listing/the-list/list-entry/1080310"]],geo:[51.4907789,-.2888441,238.509],tunnel:"W",rows:[[18],[9,17],[17,13,2],[9,18]],solar:[[-.49682231,.51973406,.69501374],[.52002489,.75826563,.39320141],[-.47129831,-.80948942,.35014966]],railSeats:3753,rails:[[13,"E115",1,9],[14,"E114",1,9],[15,"E113",1,9],[50,"W137",1,9],[51,"W136",1,9],[52,"W135",1,9],[53,"W134",1,9],[54,"W133",1,9],[55,"W132",1,9],[56,"W236",1,8],[57,"W235",1,16],[58,"W234",1,18],[59,"W233",1,18],[60,"W232",1,18]],padded:1236,turf:[38.95,57.830000000000005],referee:[-37.731,-16.717,1.5839999999999999],passage:[[-56.751,-.78,2.668,2140,4200],[-53.521,-.78,2.668,2140,4200],[-50.291,-.78,2.668,2140,4200],[-56.751,.78,2.668,2140,4200],[-53.521,.78,2.668,2140,4200],[-50.291,.78,2.668,2140,4200],[-47.672,-.79,2.312,1740,3900],[-47.672,.79,2.312,1740,3900]],seatVariant:"bench",lightRooms:[[-62.465,42.507,18.249000000000002,0,1,16.572000000000003,8.427999999999997,2.746,0,0,14],[-62.374,-42.509,18.234,0,1,16.576,3.786,2.656,3,14,6],[-66.078,0,14.887,0,1,22.292,8.230999999999995,2.904,1,20,65],[-66.056,-17.066499999999998,14.887,0,1,7.0909999999999975,8.295000000000002,2.872,1,85,6],[-66.056,-24.7775,14.887,0,1,7.969000000000001,8.295000000000002,2.872,1,91,6],[-66.056,-32.303,14.887,0,1,6.696000000000005,8.295000000000002,2.872,1,97,6],[-66.056,-12.297,14.887,0,1,2.116,8.295000000000002,2.913,3,103,2],[-66.056,-36.845,14.887,0,1,2.116,8.295000000000002,2.913,3,105,2],[-66.056,-40.066,14.887,0,1,2.116,8.295000000000002,2.913,3,107,2],[-66.056,-44.548,14.887,0,1,2.116,8.295000000000002,2.913,3,109,2],[-66.056,-47.507,14.887,0,1,2.116,8.295000000000002,2.913,3,111,2],[-66.056,-49.285,14.887,0,1,1.733,8.295000000000002,2.913,3,113,2],[-66.056,17.066499999999998,14.887,0,1,7.0909999999999975,8.295000000000002,2.872,1,115,6],[-66.056,24.7775,14.887,0,1,7.969000000000001,8.295000000000002,2.872,1,121,6],[-66.056,32.303,14.887,0,1,6.696000000000005,8.295000000000002,2.872,1,127,6],[-66.056,12.297,14.887,0,1,2.116,8.295000000000002,2.913,3,133,2],[-66.056,36.845,14.887,0,1,2.116,8.295000000000002,2.913,3,135,2],[-66.056,40.066,14.887,0,1,2.116,8.295000000000002,2.913,3,137,2],[-66.056,44.548,14.887,0,1,2.116,8.295000000000002,2.913,3,139,2],[-66.056,47.507,14.887,0,1,2.116,8.295000000000002,2.913,3,141,2],[-66.056,49.285,14.887,0,1,1.733,8.295000000000002,2.913,3,143,2]],riverLevel:-6.65,district:{terraces:494,houses:2411,blocks:321,halls:33,stacks:143,kerbs:474,columns:164,parked:491,rails:140,yards:157,buildings:840,trees:2723,routes:651},extras:{entry:["南看台 D 入口","红色主标识","arch"],detail:["三角灯架检修台","五灯列","arch"],walkout:["球员通道","白色折架","arch"],pylon:["铁路侧山墙","灰铝板","arch"],boxoffice:["A 入口售票处","红色细柱","arch"],standpipe:["基尤桥水塔","双盲拱","arch"],cantilever:["南看台悬臂桁架","屋面下的浅钢架和南看台包厢玻璃","arch"],hockeystick:["西看台双柱节点","柱顶支座","arch"],arrays:["东北角扬声器阵列","吊点","arch"],sensory:["感官休息室","南看台顶层西侧","arch"],tvdeck:["转播机位","转播平台并排架设短镜和有线变焦机","arch"],oxbridge:["牛津与剑桥餐厅","从中央餐桌经南侧玻璃正看北看台","arch"],banquet:["宴会厅","从餐厅侧后方看向折线木格栅端墙","arch"],pressbox:["记者席","建筑与结构细节","arch"]},points:17250,sections:63,cameras:74,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","standpipe","pylon","oxbridge","arrays","tvdeck"],signature:{standpipe:"基尤桥水塔",pylon:"铁路侧山墙",oxbridge:"观景餐厅",arrays:"线阵音箱",tvdeck:"转播台"}},bha:{slug:"bha",club:"布莱顿",title:"美国运通球场",english:"Brighton & Hove Albion",name:"American Express Stadium",city:"布莱顿",team:36,color:"165eab",cap:32176,length:105,width:68,seed:[50.8616,-.0835],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=10",stands:["East Stand","East / South","South Stand","South / West","West Stand","West / North","North Stand","North / East"],colors:["205da5","faf9ec","255098","133f78"],feature:"抬头能看见两道向外倾斜的白色拱架。蓝色看台上的白色海鸥由一张张座椅拼成。",story:"两道拱架各跨约 170 米，支起一高一低的长边屋盖。西看台设三层，东看台两层，南北两端较低。东北角对面是 The Terrace，球迷可从看台步行到这里。",sources:[["Structural Steel Design Awards · Falmer","https://steelconstruction.info/case-studies/leisure-buildings/american-express-community-stadium-brighton/"],["Webb Yates · roof engineering","https://webbyates.com/projects/american-express-community-stadium/"],["Brighton & Hove Albion · inside the Amex","https://www.brightonandhovealbion.com/inside-the-amex"],["Brighton & Hove Albion · reception map","https://www.brightonandhovealbion.com/amex-stadium-map"],["BDP · The Terrace","https://www.bdp.com/uk/news/the-terrace-fan-zone-opens-at-brighton-s-amex-stadium"],["Albion · access map","https://assets.ctfassets.net/rrpvignygaa1/46IIld7Pxh2JkK59m94zsv/bdd8d4b6f910f78196d357200a110314/BHAFC-Access-Statement.pdf#page=11"],["Environment Agency · TQ3005","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/TQ3005"]],geo:[50.861565,-.0836916,301.11],tunnel:"W",rows:[[26,19],[24],[28,10,24],[26]],solar:[[-.64008286,-.24729286,.72742022],[-.43020418,.81286176,.39265777],[.50509068,-.78895789,.34989835]],suites:70,suite:[-64.11743532456799,-3.257637835332547,7.348558355501812,1.5722836582714812,6.513896683112977,2.165,3.8],railSeats:0,rails:[],padded:1346,turf:[40,59.5],referee:[-40.351,-16.717,1.554],passage:[[-49.14999999999999,0,2.503,2430,5350],[-49.919999999999995,0,2.503,2430,5350],[-50.709999999999994,0,2.503,2430,5350]],seatVariant:"bench",district:{stacks:50,terraces:94,houses:386,blocks:90,halls:14,kerbs:385,columns:103,parked:308,rails:35,yards:39,buildings:198,trees:2719,routes:185},extras:{awayend:["南看台与客席","从北面高排跨过草地","arch"],controlroom:["西北角控制室","米白侧墙","arch"],sussex:["北看台标语与转播台","俯仰角对准北面银灰后墙","arch"],southclub:["西南角蓝白帆墙","S2H","arch"],westtiers:["海鸥与中线转播台","上层海鸥座席","arch"],array:["东檐线阵音箱","悬挂于白色前缘梁的弯曲音箱组","arch"],skywalk:["法尔默检修桥转角","透光屋顶下深灰钢格栅","layers"],arch:["法尔默白色拱架","倾斜三角拱的上弦","layers"],gantry:["西侧檐下灯架","翼缘板","layers"],tickets:["北看台售票处","建筑与结构细节","arch"],terrace:["The Terrace 球迷区","斜切转角的连续蓝色屏带","arch"]},points:32176,sections:66,cameras:76,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","controlroom","sussex","westtiers","arch","gantry"],signature:{controlroom:"控制室",sussex:"北看台标语",westtiers:"西看台",arch:"白色拱架",gantry:"檐下灯架"}},che:{slug:"che",club:"切尔西",title:"斯坦福桥球场",english:"Chelsea",name:"Stamford Bridge",city:"伦敦",team:8,color:"1642a2",cap:40044,length:103,width:67.5,seed:[51.48165,-.19096],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=11",stands:["West Stand","West / Matthew Harding","Matthew Harding Stand","Matthew Harding / East","East Stand","East / Shed End","Shed End","Shed End / West"],colors:["1a4486","e4e5df","245699","162b4e"],feature:"球员席上方是三层东看台。隔场相望的西看台以蓝色弧梁托起透光屋面，下层座椅拼出两排白色 CHELSEA。",story:"斯坦福桥四面看台分期建造，屋面高度在角部错开。谢德端后方紧接酒店，东看台背面的白色桁架沿西伦敦铁路线展开。",sources:[["Chelsea FC · Stand and tier map","https://www.chelseafc.com/en/seating-plan"],["Chelsea FC · West Stand and seating, June 2026","https://www.chelseafc.com/en/news/article/chelseas-2026-27-premier-league-fixtures-announced"],["Chelsea FC · Club Boxes, East and West","https://hospitality.chelseafc.com/venue-information"],["Chelsea FC · Level four Millennium Suites","https://events.chelseafc.com/venues/category/millennium-suites"],["Chelsea FC · Diamond Suite balcony","https://hospitality.chelseafc.com/match-by-match-hospitality-packages/millennium-suites-diamond-suite"],["Chelsea FC · West Stand in August 2025","https://www.chelseafc.com/en/news/article/pre-season-briefing-2025-26-part-one"],["Chelsea FC · Osgood memorial","https://www.chelseafc.com/en/news/article/the-peter-osgood-statue-story"],["Chelsea FC · The Shed end wall","https://www.chelseafc.com/en/news/article/chelsea-vs-liverpool-postponed"],["Chelsea FC · West Stand seat mosaic","https://www.chelseafc.com/en/stadium-tours-and-museum"],["Chelsea FC · Stadium history","https://www.chelseafc.com/en/stadium-history?ssoc=1"],["Chelsea FC · Aerial view","https://res.cloudinary.com/chelsea-production/image/upload/c_fit%2Ch_630%2Cw_1200/v1/editorial/stadium-views/stamford_bridge_-_aerial_view_5"],["KSS · Westview upper tier","https://www.kssgroup.com/projects/westview-stamford-bridge"],["Westlind · Stamford Bridge screens","https://westlind.com/projects/cfc"],["Chelsea FC · LED screens","https://www.chelseafc.com/en/news/article/new-big-screens-and-improved-turnstiles-installed-at-stamford-br"],["Football Ground Guide · Photographs","https://footballgroundguide.com/leagues/england/premier-league/stamford-bridge-chelsea.html"]],geo:[51.4817075,-.1909954,144.126],tunnel:"W",rows:[[28,7,3,25],[24,25],[22,14,29],[13,22]],solar:[[-.22175971,.59596842,.77177994],[.71626962,-.57650359,.39319391],[-.77113641,.53173883,.35014634]],suites:38,suite:[-54.48832,3.4257920742857118,5.1897786774545445,1.5707963267948966,6.851584148571429,2.94,3.8],railSeats:6898,rails:[[47,"L10",1,24],[48,"L11",1,24],[49,"L12",1,24],[50,"L13",1,24],[51,"L14",1,24],[52,"L15",1,24],[85,"SL2",1,13],[86,"SL3",1,13],[87,"SL4",1,13],[88,"SL5",1,13],[89,"SL6",1,13],[90,"SU2",1,22],[91,"SU3",1,22],[92,"SU4",1,22],[93,"SU5",1,22],[94,"SU6",1,22]],padded:1682,turf:[38.06,55.370000000000005],referee:[-36.651,-16.717,1.5839999999999999],passage:[[-48.948,-1.349,1.662,1840,4510],[-48.948,1.349,1.662,1840,4510],[-47.1,-1.349,1.662,1840,4510],[-47.1,1.349,1.662,1840,4510],[-45.36,-1.349,1.662,1840,4510],[-45.36,1.349,1.662,1840,4510],[-43.582,-1.349,1.662,1840,4510],[-43.582,1.349,1.662,1840,4510],[-41.861,-1.349,1.662,1840,4510],[-41.861,1.349,1.662,1840,4510],[-52.173,-1.18,1.421,2380,4760],[-52.173,1.18,1.421,2380,4760]],seatVariant:"bench",lightRooms:[[59.832,48.30165967741936,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,0,6],[59.832,45.08154903225807,6.141344285714286,0,-1,3.2201106451612915,6.48,2.898,0,6,6],[59.832,41.86143838709678,6.141344285714286,0,-1,3.2201106451612915,6.48,2.898,0,12,6],[59.832,38.641327741935484,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,18,6],[59.832,35.42121709677419,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,24,6],[59.832,32.2011064516129,6.141344285714286,0,-1,3.220110645161295,6.48,2.898,0,30,6],[59.832,28.98099580645161,6.141344285714286,0,-1,3.220110645161288,6.48,2.898,0,36,6],[59.832,25.760885161290325,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,42,6],[59.832,22.540774516129034,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,48,6],[59.832,19.320663870967742,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,54,6],[59.832,16.10055322580645,6.141344285714286,0,-1,3.220110645161295,6.48,2.898,0,60,6],[59.832,12.88044258064516,6.141344285714286,0,-1,3.220110645161288,6.48,2.898,0,66,6],[59.832,9.66033193548387,6.141344285714286,0,-1,3.220110645161295,6.48,2.898,0,72,6],[59.832,6.440221290322578,6.141344285714286,0,-1,3.220110645161288,6.48,2.898,0,78,6],[59.832,3.220110645161288,6.141344285714286,0,-1,3.2201106451612915,6.48,2.898,0,84,6],[59.832,0,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,90,6],[59.832,-3.220110645161288,6.141344285714286,0,-1,3.2201106451612915,6.48,2.898,0,96,6],[59.832,-6.440221290322583,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,102,6],[59.832,-9.660331935483875,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,108,6],[59.832,-12.88044258064516,6.141344285714286,0,-1,3.220110645161288,6.48,2.898,0,114,6],[59.832,-16.100553225806447,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,120,6],[59.832,-19.32066387096774,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,126,6],[59.832,-22.540774516129034,6.141344285714286,0,-1,3.220110645161295,6.48,2.898,0,132,6],[59.832,-25.760885161290325,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,138,6],[59.832,-28.98099580645161,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,144,6],[59.832,-32.2011064516129,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,150,6],[59.832,-35.42121709677419,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,156,6],[59.832,-38.641327741935484,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,162,6],[59.832,-41.861438387096776,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,168,6],[59.832,-45.08154903225807,6.141344285714286,0,-1,3.2201106451612986,6.48,2.898,0,174,6],[59.832,-48.30165967741936,6.141344285714286,0,-1,3.2201106451612844,6.48,2.898,0,180,6],[60.176,44.41006488888889,10.674728,0,-1,11.10251622222222,5.743,2.333,3,186,12],[60.176,33.30754866666667,10.674728,0,-1,11.10251622222222,5.743,2.333,3,198,12],[60.176,22.20503244444445,10.674728,0,-1,11.10251622222222,5.743,2.333,3,210,12],[60.176,11.102516222222224,10.674728,0,-1,11.102516222222228,5.743,2.333,3,222,12],[60.176,0,10.674728,0,-1,11.10251622222222,5.743,2.333,3,234,12],[60.176,-11.102516222222219,10.674728,0,-1,11.102516222222217,5.743,2.333,3,246,12],[60.176,-22.20503244444444,10.674728,0,-1,11.102516222222231,5.743,2.333,3,258,12],[60.176,-33.30754866666666,10.674728,0,-1,11.102516222222214,5.743,2.333,3,270,12],[60.176,-44.41006488888888,10.674728,0,-1,11.102516222222228,5.743,2.333,3,282,12],[59.441,47.13964283333334,13.857674666666666,0,-1,5.545840333333331,6.057,2.221,2,294,9],[59.441,41.59380250000001,13.857674666666666,0,-1,5.545840333333338,6.057,2.221,2,303,9],[59.441,36.04796216666668,13.857674666666666,0,-1,5.545840333333324,6.057,2.221,2,312,9],[59.441,30.50212183333334,13.857674666666666,0,-1,5.545840333333345,6.057,2.221,2,321,9],[59.441,24.956281500000003,13.857674666666666,0,-1,5.545840333333331,6.057,2.221,2,330,9],[59.441,19.410441166666672,13.857674666666666,0,-1,5.545840333333331,6.057,2.221,2,339,9],[59.441,13.86460083333334,13.857674666666666,0,-1,5.545840333333334,6.057,2.221,2,348,9],[59.441,8.318760500000005,13.857674666666666,0,-1,5.545840333333334,6.057,2.221,2,357,9],[59.441,2.772920166666669,13.857674666666666,0,-1,5.545840333333338,6.057,2.221,2,366,9],[59.441,-2.772920166666669,13.857674666666666,0,-1,5.545840333333338,6.057,2.221,2,375,9],[59.441,-8.318760500000007,13.857674666666666,0,-1,5.545840333333338,6.057,2.221,2,384,9],[59.441,-13.864600833333336,13.857674666666666,0,-1,5.54584033333332,6.057,2.221,2,393,9],[59.441,-19.410441166666665,13.857674666666666,0,-1,5.5458403333333415,6.057,2.221,2,402,9],[59.441,-24.956281500000003,13.857674666666666,0,-1,5.545840333333331,6.057,2.221,2,411,9],[59.441,-30.50212183333334,13.857674666666666,0,-1,5.545840333333345,6.057,2.221,2,420,9],[59.441,-36.04796216666667,13.857674666666666,0,-1,5.545840333333317,6.057,2.221,2,429,9],[59.441,-41.5938025,13.857674666666666,0,-1,5.545840333333345,6.057,2.221,2,438,9],[59.441,-47.13964283333334,13.857674666666666,0,-1,5.545840333333331,6.057,2.221,2,447,9],[-58.699,-44.11133970833333,11.000054214285715,0,1,8.020243583333333,5.337,2.716,1,456,12],[-58.699,-36.09109612500001,11.000054214285715,0,1,8.020243583333333,5.337,2.716,1,468,12],[-58.699,-28.070852541666667,11.000054214285715,0,1,8.02024358333334,5.337,2.716,1,480,12],[-58.699,-20.050608958333335,11.000054214285715,0,1,8.020243583333325,5.337,2.716,1,492,12],[-58.699,-12.030365375,11.000054214285715,0,1,8.020243583333343,5.337,2.716,1,504,12],[-58.699,-4.0101217916666645,11.000054214285715,0,1,8.020243583333329,5.337,2.716,1,516,12],[-58.699,4.01012179166667,11.000054214285715,0,1,8.02024358333334,5.337,2.716,1,528,12],[-58.699,12.030365375,11.000054214285715,0,1,8.020243583333322,5.337,2.716,1,540,12],[-58.699,20.050608958333328,11.000054214285715,0,1,8.020243583333336,5.337,2.716,1,552,12],[-58.699,28.070852541666667,11.000054214285715,0,1,8.02024358333334,5.337,2.716,1,564,12],[-58.699,36.091096125,11.000054214285715,0,1,8.020243583333325,5.337,2.716,1,576,12],[-58.699,44.11133970833333,11.000054214285715,0,1,8.02024358333334,5.337,2.716,1,588,12]],riverLevel:-1.14,district:{blocks:515,halls:61,terraces:462,houses:3100,stacks:339,kerbs:564,columns:191,parked:649,rails:85,yards:364,buildings:1e3,trees:2721,routes:935},extras:{entry:["西看台奖杯旗与狮纹屏","按正面图校准入口","arch"],detail:["西看台内侧","双排白色 CHELSEA","arch"],walkout:["下沉球员通道","建筑与结构细节","arch"],millennium:["千禧接待厅","右旋转门","arch"],roundel:["屋顶队徽","建筑与结构细节","arch"],westview:["西看台屋面","三角屋架","arch"],gantry:["东看台桁架","东侧白色斜杆","layers"],shedwall:["谢德端蓝砖墙","蓝砖错缝","arch"],westtruss:["西看台蓝钢桁架","穿孔梁","layers"],westwalk:["西看台检修栈桥","斜看吊架侧面","arch"],clubbox:["西看台俱乐部包厢","长桌垂直窗面","arch"],eastclub:["东看台俱乐部包厢","黑色座椅带镀铬弧箍","arch"],diamond:["千禧钻石套房","双列深色餐桌","arch"],millbalcony:["千禧三排挑台","沿西看台三排贵宾席望向南端酒店","arch"],tvpad:["东看台转播机位","长焦箱式镜头","arch"],tvwide:["东看台对侧全景","建筑与结构细节","arch"]},points:40044,sections:98,cameras:81,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","dining","roundel","diamond","westtruss","shedwall"],signature:{dining:"包厢长桌",roundel:"屋顶队徽",diamond:"钻石套房",westtruss:"屋架节点",shedwall:"谢德端砖墙"}},cov:{slug:"cov",club:"考文垂",title:"考文垂建房互助协会球场",english:"Coventry City",name:"Coventry Building Society Arena",city:"考文垂",team:9,color:"71bbde",cap:32609,length:105,width:68,seed:[52.4481,-1.4956],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=12",stands:["East Stand","East / South","South Stand","South / West","West Stand","West / North","North Stand","North / East"],colors:["67a9db","152538","8bbfea","447eaa"],feature:"东看台的黑色座椅拼出 SKY BLUES。朝南侧球门望去，上方悬着一块面积约 188 平方米的宽屏。",story:"十四组白色钢管支架和拉杆撑起四周的屋顶。西侧与酒店、会议中心和展览厅相连，两面蓝白色大招牌分别面向北侧和南侧。",sources:[["Coventry City · stadium layout","https://images.gc.coventrycityfcservices.co.uk/e15ce7f0-ca1d-11f0-9a54-7f2ec289e97b.pdf#page=11"],["Oxford United · East Stand in 2026","https://www.oufc.co.uk/news/coventry-city-vs-oxford-united-match-preview"],["Arena · roof signs","https://www.coventrybuildingsocietyarena.co.uk/news/installation-of-new-roof-signs-begins-at-coventry-building-society-arena"],["Metsec · steel structure","https://www.metsec.com/ricoh-arena-coventry/"],["Robert Bird · multipurpose arena","https://www.robertbird.com/rbg-projects/coventry-arena/"],["Display Daily · south screen","https://displaydaily.com/new-led-screens-being-installed-at-uk-football-stadium/"],["Environment Agency · SP3080","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SP3080"]],geo:[52.4481125,-1.4956204,26.39],tunnel:"W",rows:[[44],[44],[25,10],[44]],solar:[[-.4194198,-.64918617,.63454263],[-.84066412,-.37161408,.39393757],[.83215457,.4297707,.35045102]],suite:[-61.50009568032964,2.595512149665869,8.003011699029125,1.5705118649329728,5.763871626482063,2.165,3.8],suites:18,railSeats:4760,rails:[[10,"16",22,44],[11,"15",22,44],[12,"14",22,44],[13,"13",22,44],[14,"12",22,44],[15,"11",22,44],[19,"7",22,44],[20,"6",12,34]],padded:1290,turf:[40,59.5],referee:[-39.831,-16.717,1.554],passage:[[-43.682,-.626,2.695,1750,4230],[-43.682,.626,2.695,1750,4230],[-44.936,-.626,2.695,1750,4230],[-44.936,.626,2.695,1750,4230],[-46.195,-.626,2.695,1750,4230],[-46.195,.626,2.695,1750,4230],[-47.44,-.626,2.695,1750,4230],[-47.44,.626,2.695,1750,4230],[-48.707,-.626,2.695,1750,4230],[-48.707,.626,2.695,1750,4230],[-49.998999999999995,-.626,2.695,1750,4230],[-49.998999999999995,.626,2.695,1750,4230]],seatVariant:"bench",district:{terraces:1133,houses:4405,blocks:414,halls:34,stacks:114,kerbs:330,columns:134,parked:331,rails:81,yards:59,buildings:1566,trees:2723,routes:515},extras:{familyend:["北看台球门后与 CBS 拼字","从南面看上层三块分离的深色标牌","arch"],arenawall:["西看台立体字","从 B 区下方向上看","arch"],westbox:["西南角观察窗","U9 左侧的白色突出房间","arch"],fanlight:["转角放射梁与采光板","六榀放射梁","arch"],southscreen:["南看台超宽屏","黑色窄框","arch"],atrium:["南侧玻璃门厅","大挑檐的圆角檐边","arch"],doubletree:["北侧酒店入口","黑色玻璃墙","arch"],stays:["东看台斜拉屋顶","屋顶白色钢管支架","layers"],loading:["会展厅装卸口","浅褐色砌块墙","arch"]},points:32609,sections:50,cameras:75,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","atrium","familyend","southscreen","fanlight","westbox"],signature:{atrium:"玻璃门厅",familyend:"北看台拼字",southscreen:"南侧宽屏",fanlight:"转角采光板",westbox:"观察窗"}},cry:{slug:"cry",club:"水晶宫",title:"塞尔赫斯特公园球场",english:"Crystal Palace",name:"Selhurst Park",city:"伦敦",team:31,color:"163a8f",cap:25194,length:101.5,width:68,seed:[51.3983,-.08556],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=13",stands:["Arthur Wait Stand","Arthur Wait / Holmesdale Road","Holmesdale Road Stand","Holmesdale Road / Main","Main Stand","Main / Whitehorse Lane","Whitehorse Lane Stand","Whitehorse Lane / Arthur Wait"],colors:["275ba5","bc2940","d9dcd8","2f456b"],feature:"霍姆斯代尔路看台有两层。上层红底拼出蓝色 PALACE，下层蓝底拼出红色「EAGLES!」。对端的电子屏夹在两座格构灯塔之间。",story:"主看台保留早期的双坡屋顶和细柱。球场另一边，阿瑟·韦特看台的电视平台吊在低檐下。白马巷一端的包厢背靠超市。",sources:[["Crystal Palace FC · Selhurst Park centenary","https://www.cpfc.co.uk/selhurst-park/events/100-years-of-selhurst-park/"],["Crystal Palace FC · Visitor guide","https://www.cpfc.co.uk/information/guide-visiting-selhurst-park/"],["Historic building record · Main Stand","https://docs.planning.org.uk/20250718/117/SZ8FIJJLJZT00/nk4j1nvpx0804qrw.pdf"],["Crystal Palace FC · Main Stand works","https://www.cpfc.co.uk/crystal-palace-main-stand-redevelopment/"],["Croydon Council · Stand capacities and executive boxes","https://croydon.moderngov.co.uk/documents/s41060/Item%206.1%20Selhurst%20Park%20Stadium%20SE25.pdf#page=13"],["Crystal Palace FC · Whitehorse Lane boxes","https://www.cpfc.co.uk/hospitality/hospitality-product-match-sponsorship/"],["Football Ground Guide · SELHURST PARK photos","https://footballgroundguide.com/leagues/england/premier-league/selhurst-park-crystal-palace.html"]],geo:[51.3982733,-.085436,322.356],tunnel:"W",rows:[[50],[29,26],[32],[18]],solar:[[.16192223,-.66307415,.73083094],[-.69777149,.59880557,.39312446],[.75465583,-.55489982,.35011536]],suite:[2.6114678011093497,-78.09106,8.391125865103447,3.141592653589793,5.2229356022186995,2.94,3.8],suites:16,railSeats:0,rails:[],padded:316,turf:[38.56,55.290000000000006],referee:[-37.151,-16.717,1.5839999999999999],passage:[[-50.766,0,2.037,2100,3975],[-48.349000000000004,0,2.037,2100,3975],[-46.67,0,2.037,2100,3975],[-45.05,0,2.317,2100,3975]],seatVariant:"bench",lightRooms:[[-62.226,-12.408999999999999,8.188,0,1,5.164,3.926,2.56,1,0,2],[-62.226,-19.988,8.188,0,1,9.994,3.926,2.56,1,2,3],[-62.226,-29.982,8.188,0,1,9.994,3.926,2.56,1,5,3],[-62.226,-39.976,8.188,0,1,9.994,3.926,2.56,1,8,3],[-62.226,12.408999999999999,8.188,0,1,5.164,3.926,2.56,1,11,2],[-62.226,19.988,8.188,0,1,9.994,3.926,2.56,1,13,3],[-62.226,29.982,8.188,0,1,9.994,3.926,2.56,1,16,3],[-62.226,39.976,8.188,0,1,9.994,3.926,2.56,1,19,3],[-34.13666666666667,69.64899999999999,5.944,1,0,6.2066666666666634,6.329000000000001,2.528,3,22,12],[-34.13666666666667,69.06099999999999,10.074,1,0,6.2066666666666634,6.9169999999999945,2.528,0,34,12],[-27.930000000000003,69.64899999999999,5.944,1,0,6.2066666666666706,6.329000000000001,2.528,0,46,12],[-27.930000000000003,69.06099999999999,10.074,1,0,6.2066666666666706,6.9169999999999945,2.528,0,58,12],[-21.723333333333333,69.64899999999999,5.944,1,0,6.2066666666666706,6.329000000000001,2.528,0,70,12],[-21.723333333333333,69.06099999999999,10.074,1,0,6.2066666666666706,6.9169999999999945,2.528,0,82,12],[-15.516666666666667,69.64899999999999,5.944,1,0,6.20666666666666,6.329000000000001,2.528,0,94,12],[-15.516666666666667,69.06099999999999,10.074,1,0,6.20666666666666,6.9169999999999945,2.528,3,106,12],[-9.310000000000002,69.64899999999999,5.944,1,0,6.206666666666672,6.329000000000001,2.528,3,118,12],[-9.310000000000002,69.06099999999999,10.074,1,0,6.206666666666672,6.9169999999999945,2.528,0,130,12],[-3.1033333333333326,69.64899999999999,5.944,1,0,6.206666666666665,6.329000000000001,2.528,0,142,12],[-3.1033333333333326,69.06099999999999,10.074,1,0,6.206666666666665,6.9169999999999945,2.528,0,154,12],[3.1033333333333353,69.64899999999999,5.944,1,0,6.2066666666666706,6.329000000000001,2.528,0,166,12],[3.1033333333333353,69.06099999999999,10.074,1,0,6.2066666666666706,6.9169999999999945,2.528,0,178,12],[9.310000000000002,69.64899999999999,5.944,1,0,6.206666666666662,6.329000000000001,2.528,0,190,12],[9.310000000000002,69.06099999999999,10.074,1,0,6.206666666666662,6.9169999999999945,2.528,3,202,12],[15.516666666666666,69.64899999999999,5.944,1,0,6.206666666666665,6.329000000000001,2.528,3,214,12],[15.516666666666666,69.06099999999999,10.074,1,0,6.206666666666665,6.9169999999999945,2.528,0,226,12],[21.723333333333333,69.64899999999999,5.944,1,0,6.2066666666666706,6.329000000000001,2.528,0,238,12],[21.723333333333333,69.06099999999999,10.074,1,0,6.2066666666666706,6.9169999999999945,2.528,0,250,12],[27.93,69.64899999999999,5.944,1,0,6.206666666666667,6.329000000000001,2.528,0,262,12],[27.93,69.06099999999999,10.074,1,0,6.206666666666667,6.9169999999999945,2.528,0,274,12],[34.13666666666667,69.64899999999999,5.944,1,0,6.206666666666667,6.329000000000001,2.528,0,286,12],[34.13666666666667,69.06099999999999,10.074,1,0,6.206666666666667,6.9169999999999945,2.528,3,298,12],[45.979,-69.506,6.152,-1,0,5.052,3.562,2.653,3,310,1],[40.837,-69.506,6.152,-1,0,5.052,3.562,2.653,3,311,1]],district:{blocks:431,terraces:1382,houses:6533,stacks:911,halls:22,kerbs:554,columns:208,parked:600,yards:1449,buildings:1756,trees:2723,routes:742},extras:{entry:["霍姆斯代尔路入口","十二跨拱窗与深灰色弧顶","arch"],detail:["双层南看台","建筑与结构细节","arch"],walkout:["球员通道","红蓝侧墙","arch"],gateh:["H 门及闸机","砖墙","arch"],ironwork:["主看台铸铁柱头","建筑与结构细节","arch"],whitehorse:["白马巷双层包厢","核对两层阳台席","arch"],floodtower:["白马巷泛光灯塔","后方格构塔","arch"],holmesarch:["霍姆斯代尔拱架","双弦拱架","layers"],gableglass:["霍姆斯代尔弧形侧窗","上层看台前沿","arch"],lanebox:["白马巷上层餐饮包厢","右侧磨砂门贴","arch"],gantry:["阿瑟·韦特电视平台","长焦箱镜","layers"],boardwalk:["主看台木地板","建筑与结构细节","arch"]},points:25194,sections:41,cameras:74,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","ironwork","gateh","whitehorse","holmesarch","floodtower"],signature:{ironwork:"铸铁柱头",gateh:"H 门闸机",whitehorse:"双层包厢",holmesarch:"弧形屋架",floodtower:"照明塔"}},eve:{slug:"eve",club:"埃弗顿",title:"希尔·迪金森球场",english:"Everton",name:"Hill Dickinson Stadium",city:"利物浦",team:11,color:"17499f",cap:52769,length:105,width:68,seed:[53.425,-3.0025],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=14",stands:["East Stand","East / South","South Stand","South / West","West Stand","West / North","North Stand","North / East"],colors:["173f99","adc0d3","112f76","2852ad"],feature:"两块宽屏悬在球门上方。南端的蓝色看台一路攀升到屋盖下，北端留出一条横贯看台的楼层分界。",story:"布拉姆利摩尔码头的仓库给了新球场红砖底座的灵感。其上是朝东西两侧卷下来的金属拱壳。南北两面以玻璃收口，南看台的斜撑临着纳尔逊船坞。",sources:[["Everton · South Stand","https://stories.evertonfc.com/south-stand/"],["Everton · East Stand","https://stories.evertonfc.com/east-stand/"],["BCSA · Structural Steel Design Awards 2026, pp. 16–17","https://www.bcsa.org.uk/upload/Resources/SSDA/SSDA%202026/SSDA%20Brochure%202026.pdf#page=16"],["Architecture Today · BDP Pattern","https://architecturetoday.co.uk/hill-dickinson-stadium-everton-fc-bdp-pattern/"],["Lindner Prater · glazed and perforated façade","https://www.lindnerprater.co.uk/projects/everton-fc"],["Brick Development Association · brickwork","https://www.brick.org.uk/brick-awards/2025-shortlist/urban-regeneration/everton-football-club"]],geo:[53.4249233,-3.0027175,357.13],tunnel:"W",rows:[[30,30],[27,33],[30,30],[30,16]],solar:[[-.60379006,-.37667929,.70253134],[-.91537606,.07998102,.39457535],[.93574185,-.03776765,.35065766]],suites:40,suite:[-63.80158715139224,1.6917155292994277,10.963908547544907,1.5707177970172417,3.383357879278615,2.165,3.8],railSeats:6575,rails:[[21,"010",1,28],[24,"009",1,27],[25,"008",1,27],[26,"007",1,27],[27,"006",1,27],[28,"005",1,27],[29,"004",1,27],[36,"003",1,28],[69,"120",1,30],[76,"119",1,30],[77,"118",1,30]],padded:8194,turf:[39.28,57.85],referee:[-37.966,-16.717,1.5839999999999999],passage:[[-59.845,-1.02,2.699,2580,5680],[-59.845,1.02,2.699,2580,5680],[-56.7018,-1.02,2.699,2580,5680],[-56.7018,1.02,2.699,2580,5680],[-53.5586,-1.02,2.699,2580,5680],[-53.5586,1.02,2.699,2580,5680],[-50.4154,-1.02,2.699,2580,5680],[-50.4154,1.02,2.699,2580,5680],[-47.2722,-1.02,2.699,2580,5680],[-47.2722,1.02,2.699,2580,5680],[-44.129,-1.02,2.699,2580,5680],[-44.129,1.02,2.699,2580,5680]],seatVariant:"bench",riverLevel:-1.55,district:{blocks:130,terraces:255,houses:972,halls:51,stacks:79,kerbs:201,columns:106,parked:265,yards:113,buildings:429,trees:2360,routes:346},extras:{walkout:["码头球员通道","蓝色背光图文","arch"],HydraulicHouse:["1883 液压机房","蓄能塔采光孔","arch"],PlazaFacade:["码头广场与东侧砖墙","开口白色金属徽记","arch"],BarrelShell:["拱壳冲孔铝板","在东侧观察北区照片中同样的拼缝","arch"],NelsonRoof:["南端屏幕后方桁架","从大屏背面观察真实承重桁架","layers"],PressTribune:["西看台媒体席","西看台第三级最后两排","arch"],RoofBrand:["俯看屋顶标识","屋面两侧的白色喷字","layers"],SouthGallery:["南看台临水柱廊","玻璃长廊下方的白色双斜撑","arch"],NelsonDock:["纳尔逊船坞对岸","临水倾斜玻璃","arch"],EvertonWay:["埃弗顿纪念步道","深色花岗石地面上的七个米白字母","arch"],WesternTerrace:["西岸阶台","层层退进的预制座阶","arch"],MerseyGlass:["河畔长窗与发光字","从北侧顺墙面观察玻璃幕墙","arch"],TrinitySeats:["西侧 Enclosure 躺椅","三排蓝色躺椅的独立按键","arch"],AccessBalcony:["北看台无障碍席","朝球场看向下方的蓝色地面标记","arch"],GateNorth:["西北角车辆入口","与球员通道分开的角看台车辆通道","arch"],EaveSound:["檐下弧形音箱","建筑与结构细节","arch"],MoorNorth:["北端建队年份","建筑与结构细节","arch"],MoorFence:["002 区前栏","低角度斜向球门","arch"],BlueWall:["蓝墙与双层通道","北看台相机向南","arch"],BlueRail:["南看台回弯护栏","下层 006 区一侧特写","arch"]},points:52769,sections:79,cameras:82,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","HydraulicHouse","BlueWall","BarrelShell","NelsonDock","EvertonWay"],signature:{HydraulicHouse:"液压机房",BlueWall:"蓝墙看台",BarrelShell:"拱壳铝板",NelsonDock:"码头边",EvertonWay:"球迷步道"}},ful:{slug:"ful",club:"富勒姆",title:"克拉文农场球场",english:"Fulham",name:"Craven Cottage",city:"伦敦",team:54,color:"242528",cap:28107,length:100,width:65,seed:[51.47495,-.22167],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=15",stands:["Johnny Haynes Stand","Johnny Haynes / Putney End","Putney End","Putney End / Riverside","Riverside Stand","Riverside / Hammersmith End","Hammersmith End","Hammersmith End / Johnny Haynes"],colors:["23272b","e7e8e3","664638","343736"],feature:"史蒂文尼奇路一侧保留白色山墙和铁柱。球员从普特尼端旁的砖砌小屋走出，替补席位于河畔看台前方。",story:"1905 年的老看台和角部小屋都出自阿奇博尔德·利奇。泰晤士河岸的新看台则以悬挑钢桁架、铜色檐底和向外展开的玻璃露台为特征。",sources:[["Fulham FC · Craven Cottage map","https://s3.eu-west-1.amazonaws.com/gc-media-assets.fulhamfc.com/57aa7ac0-2198-11ee-bbb1-bfc22ae9558a.pdf#page=4"],["Historic England · Pavilion and stand","https://historicengland.org.uk/images-books/publications/played-in-london-directory-sporting-assets-london/directoryofhistoricsportingassetsinlondon/#page=61"],["Fulham FC · Planning summary","https://repo.images.fulhamfc.com/Craven-Cottage-Riverside-Stand-Planning-Summary-November-2017.pdf"],["Populous · Fulham Pier","https://populous.com/showcases/fulham-fc-riverside-stand-redevelopment"],["Steel Construction · Riverside cantilever","https://steelconstruction.info/case-studies/leisure-buildings/riverside-development-craven-cottage-fulham-fc/"],["Football Ground Guide · Stand and pavilion photos","https://footballgroundguide.com/leagues/england/premier-league/craven-cottage-fulham.html"]],geo:[51.4748914,-.221631,336.111],tunnel:"SE",rows:[[31],[52],[13,31],[55]],solar:[[.08666633,-.51711641,.85151604],[-.82035163,.41524233,.39318827],[.86476259,-.35997911,.35014384]],railSeats:0,rails:[],padded:896,turf:[37.25,55.21],referee:[-35.841,-16.717,1.5839999999999999],passage:[[43.12831092776362,-61.76585904129902,2.195,1174,4160],[41.27369050448754,-60.343905425470695,2.195,1174,4160],[39.41907008121146,-58.92195180964237,2.195,1174,4160],[37.56444965793537,-57.49999819381405,2.195,1174,4160]],seatVariant:"timber",lightRooms:[[-64.649,0,19.699,0,1,20.936,3.329,2.177,2,12,8],[-48.665,-22.061,2.87948,0,1,2.194,5.509,3.952,0,70,2],[-50.484,-13.633,2.93848,0,1,12.24,9.13,3.736,3,72,15],[-51.445,0,2.93848,0,1,12.233,10.946,6.177,1,87,16],[53.78975,47.978902093749994,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,103,2],[53.78975,35.507655125,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,105,2],[53.78975,25.214791906250003,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,107,2],[53.78975,15.956660968749995,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,109,2],[53.78975,5.3914997812499985,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,111,2],[53.78975,-5.3914997812499985,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,113,2],[53.78975,-15.956660968749995,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,115,2],[53.78975,-25.214791906250003,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,117,2],[53.78975,-35.50765512500001,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,119,2],[53.78975,-47.978902093749994,3.5492300000000006,0,-1,1.457,4.128,2.1529999999999996,1,121,2]],riverLevel:-2.55,district:{terraces:506,houses:3542,blocks:218,halls:16,stacks:478,kerbs:249,columns:96,parked:402,yards:749,buildings:649,trees:2723,routes:530},extras:{entry:["史蒂文尼奇路","拱券","arch"],detail:["富勒姆小屋","白色花栏","arch"],walkout:["球员通道","折叠架和通道毯","arch"],veranda:["小屋阳台","独立卷草","arch"],cottagegate:["小屋大门","球形柱头灯","arch"],pier:["泰晤士滨河步道","V 形柱","arch"],haynes:["海恩斯看台山花","白色木山花与看台名称","arch"],river:["河畔看台","全立面","arch"],rimex:["滨河看台古铜金属檐底","沿着看台仰看透光前檐","arch"],plantwell:["滨河设备井和光伏板","屋面中央开口","arch"],pressbench:["F 区媒体席","白色隔板和黑色长桌","arch"],woodsteps:["木座和档案墙","木座","arch"],tvwide:["中线转播位","从中线朝向场地对侧的山花","arch"],audiofeed:["解说台","建筑与结构细节","arch"],cameraop:["转播平台","下层摄像机与上层深蓝色挑台","arch"],tileway:["河畔 R06 入口","带编号的玻璃双门","arch"],marketbar:["河畔市场","背光玻璃肋","arch"],spiral:["河畔旋梯","橡木格栅","arch"]},points:28107,sections:59,cameras:81,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","spiral","veranda","haynesPin","pier","woodsteps"],signature:{veranda:"小屋阳台",haynesPin:"木椅铰链",pier:"滨河步道",woodsteps:"木制看台"}},hul:{slug:"hul",club:"赫尔城",title:"MKM 球场",english:"Hull City",name:"MKM Stadium",city:"赫尔",team:88,color:"e5a324",cap:24983,length:104.8,width:67.2,seed:[53.7462,-.3676],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=16",stands:["Chris Chilton Stand","Chris Chilton / Family","Family Stand","Family / West","West Stand","West / North","North Stand","North / Chris Chilton"],colors:["292d31","f5f3e9","e4a749","464b50"],feature:"东看台的白色座椅拼成三叶王冠。南、北两端的白色 Hull 拼字分占中间三片座区，西侧上方各挂一块大屏。",story:"这座球场由足球与橄榄球队共用。屋檐从东面单层看台向西侧双层主看台连续抬升，两组弧形灯架和六座白色 A 形钢架隔着球场相望。",sources:[["Hull City · 2026 access statement","https://images.gc.hullcityfcservices.co.uk/b4525620-18b8-11f1-91ef-d549be96445a.pdf"],["Tigers Events · west entrance p. 14","https://images.gc.hullcityfcservices.co.uk/99d86660-714a-11f0-8711-67be29550540.pdf#page=14"],["New Steel Construction · Hull Stadium","https://www.newsteelconstruction.com/wp/hull-stadium/"],["TU Wien · roof systems pp. 110–111","https://repositum.tuwien.at/bitstream/20.500.12708/12747/2/Bader%20Thomas%20Karl%20-%202007%20-%20Adaptability%20and%20structural%20design%20of%20stadia.pdf#page=117"],["Environment Agency · TA02ne","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/TA0525"]],geo:[53.7462371,-.3676466,319.48],tunnel:"W",rows:[[27],[30],[23,23],[30]],solar:[[-.40822343,-.30797522,.85936308],[-.677338,.62078798,.39476008],[.71653247,-.6029829,.35070336]],suite:[-61.066748989706134,-2.414390105564008,6.819171572327043,1.5740159385227073,4.825804550063124,2.165,3.8],suites:22,railSeats:1061,rails:[[3,"E3",16,27],[4,"E4",16,27],[45,"N1",19,30],[46,"N2",25,30],[47,"N3",19,30],[48,"N4",19,30],[49,"N5",19,30]],padded:426,turf:[39.6,59.050000000000004],referee:[-40.501000000000005,-16.717,1.554],passage:[[-61.515,0,2.623,2700,3860],[-59.1677,0,2.623,2700,3860],[-56.8205,0,2.623,2700,3860],[-54.4733,0,2.623,2700,3860],[-52.126,0,2.623,2700,3860],[-51.36,0,2.345,673,4100],[-49.074,0,2.345,673,4100],[-46.788,0,2.345,673,4100]],seatVariant:"bench",district:{terraces:1209,houses:5835,blocks:360,halls:36,stacks:59,kerbs:146,columns:71,parked:258,rails:108,buildings:1603,trees:2723,routes:702},extras:{walkout:["MKM 球员通道","西看台黄顶黑色伸缩廊","arch"],WestReception:["西看台主入口","灰色圆形核心筒","arch"],TicketOffice:["购票处与球迷店","建筑与结构细节","arch"],Wishbone:["双叉照明架","东端两座弧形架位于低矮透明屋面上","arch"],WestStay:["西看台斜拉架","六座 A 形架的地面实拍","layers"],ChiltonCrown:["奇尔顿看台与王冠","白色三叶冠","arch"],WestTower:["西侧弧形梯塔","环弧玻璃后的楼梯","arch"],UpperWest:["西上层34与35号口","浅蓝色双入口","arch"],Cellular:["南顶蜂窝梁","实心梁翼缘","arch"],ChiltonGallery:["奇尔顿转播台","题名牌后方的小平台与梯栏","arch"],TigerStairs:["虎纹看台楼梯","建筑与结构细节","arch"],TigerGate:["虎头与虎纹侧板","右侧虎头和 1904 年份字","arch"],ControlBox:["北看台值班室","北侧大屏旁双间值班室","arch"],WestGallery:["西看台包厢侧廊","建筑与结构细节","arch"],HullEnd:["南看台席位拼字","南看台斜体 Hull 拼字","arch"]},points:24983,sections:53,cameras:81,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","Wishbone","ChiltonCrown","TigerGate","WestReception","ControlBox"],signature:{Wishbone:"双叉照明架",ChiltonCrown:"看台王冠",TigerGate:"虎纹侧板",WestReception:"西看台门厅",ControlBox:"北侧值班室"}},ips:{slug:"ips",club:"伊普斯维奇",title:"波特曼路球场",english:"Ipswich Town",name:"Portman Road",city:"伊普斯维奇",team:40,color:"1a4f9d",cap:30294,length:105,width:66,seed:[52.055,1.145],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=17",stands:["Cobbold Stand","Cobbold / Sir Alf Ramsey South","Sir Alf Ramsey South Stand","Sir Alf Ramsey South / West","West Stand","West / Sir Bobby Robson North","Sir Bobby Robson North Stand","Sir Bobby Robson North / Cobbold"],colors:["2443a8","f0f1ee","24378b","354faf"],feature:"球员从西南角出场。对面是科博尔德看台，转向南侧球门，可以看见半透明顶棚与角部大屏。",story:"球场西侧是三层看台，东侧老看台保留深蓝钢板、红砖和白色斜撑。南北两端外露的白色桁架上架着四座灯塔。北看台下层在 2026 年增设防护栏。",sources:[["Ipswich Town · stadium map","https://s3.eu-west-1.amazonaws.com/gc-media-assets.gc.ipswichtownfcservices.co.uk/c437f040-9b08-11f1-a736-bb7948c24418.pdf#page=5"],["Ipswich Town · stand layout","https://assetlibrary.itfc-app.co.uk/matchdaypricesv2.pdf#page=2"],["Football Ground Guide · 2026 works","https://footballgroundguide.com/news/portman-road-redevelopment-work-begins"],["Construction Anglia · west concourse","https://constructionanglia.com/news/construction-well-underway-on-west-stand-upgrades-at-ipswich-towns-portman-road/"],["Environment Agency · TM1540","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/TM1540"]],geo:[52.0549409,1.1453026,352.28],tunnel:"SW",rows:[[15,18],[19,31],[13,11,20],[20,30]],solar:[[-.58673623,-.37233703,.71910064],[-.90407039,.16642585,.39364853],[.93032407,-.10844188,.35033909]],suites:44,suite:[-48.63931560716383,-3.2889985453827624,2.83360888,1.571314556047638,6.577514984357413,2.94,3.8],railSeats:2058,rails:[[10,"VU3",1,18],[11,"VU2",1,18],[12,"VU1",1,18]],padded:950,turf:[38.09,58.93],referee:[-36.95100000000001,-16.717,1.5839999999999999],passage:[[-38.91696286602945,-63.486639288462996,2.741,1630,5270],[-40.16429813387912,-65.08948542255646,2.741,1630,5270],[-41.438655928457194,-66.72705594360224,2.741,1630,5270],[-40.793658142678524,-62.026194548459785,2.741,1630,5270],[-42.040993410528195,-63.62904068255325,2.741,1630,5270],[-43.31535120510627,-65.26661120359903,2.741,1630,5270]],seatVariant:"bench",riverLevel:-2.01,district:{blocks:417,terraces:872,houses:3442,halls:36,stacks:147,kerbs:452,columns:187,parked:393,yards:212,buildings:1316,trees:2723,routes:781},extras:{suffolk:["拉姆齐看台的檐口与标牌","由科博尔德一侧看南端","arch"],robson:["罗布森看台正立面","北端双塔","arch"],pioneer:["西看台 Q 区后排","贴近蓝钢柱与低挑斜桁架","arch"],clubname:["波特曼路檐口立体字","独立立体白字","arch"],easttruss:["科博尔德上层挑架","从东侧上层看向北端","layers"],cobbold:["科博尔德看台山墙","斜切深色折板","arch"],ramsey:["拉姆齐看台透光屋顶","前排黑色密梁与透光板","arch"],westgate:["西看台球迷区入口","深蓝门廊","arch"],lightframe:["波特曼南侧灯台","屋顶浅色灯塔","arch"]},points:30294,sections:46,cameras:75,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","clubname","robson","cobbold","easttruss","lightframe"],signature:{clubname:"檐口立体字",robson:"罗布森看台",cobbold:"东看台山墙",easttruss:"上层挑架",lightframe:"照明灯架"}},lee:{slug:"lee",club:"利兹联",title:"埃兰路球场",english:"Leeds United",name:"Elland Road",city:"利兹",team:2,color:"1b4c97",cap:37633,length:105,width:68,seed:[53.7778,-1.57222],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=18",stands:["Jack Charlton Stand","Jack Charlton / Norman Hunter","Norman Hunter Stand","Norman Hunter / John Charles","John Charles Stand","John Charles / Don Revie","Don Revie Stand","Don Revie / Jack Charlton"],colors:["4385c0","eeeee8","efc025","244e8b"],feature:"在西侧的低屋檐下望向东看台，浅蓝座区里有三道白色斜纹。球门后两端颜色不同，北面有白色拼字，东南弧角是一片黄色。",story:"东看台高出另外三座看台一倍左右，大型白色桁架跨过屋脊后方。沿着埃兰路走到东南角，可以看到弧形小屋顶与东看台的高山墙。西侧保留了扩建期间继续使用的旧看台。",sources:[["KSS · existing stadium and site survey","https://docs.planning.org.uk/20250710/205/SYVIS4JBK9B00/jbw6a7t3da0nu7l5.pdf#page=7"],["Leeds United · west stand works","https://www.leedsunited.com/en/news/west-stand-update-september-2026"],["Leeds United · north-east ticket office","https://www.leedsunited.com/en/news/west-stand-update-august-2026"],["Buro Happold · temporary lighting","https://docs.planning.org.uk/20250710/205/SYVIS4JBK9B00/8ydwywzji7h2fsd0.pdf#page=10"],["StadiumDB · Elland Road","https://stadiumdb.com/stadiums/eng/elland_road"],["Environment Agency · SE23se","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SE2530"]],geo:[53.7778017,-1.5721479,330.1],tunnel:"W",rows:[[41,32],[19,11],[42],[45]],solar:[[-.69943954,-.02869528,.71411547],[-.78025212,.48513638,.39477756],[.81528913,-.46076898,.35070725]],suite:[68.51011589643421,3.0104681005484872,10.376325605795122,-1.5706527915210666,6.020802488243639,2.919538375571336,3.8],suites:18,railSeats:7980,rails:[[22,"FA1",1,19],[23,"FA2",1,19],[24,"FA3",1,19],[25,"FA4",1,19],[26,"FA5",1,19],[27,"FA6",1,19],[28,"SS1",1,11],[29,"SS2",1,11],[30,"SS3",1,11],[31,"SS4",1,11],[32,"SS5",1,11],[33,"SS6",1,11],[53,"N1",12,18],[54,"N7",29,45],[55,"N2",12,18],[56,"N8",29,45],[57,"N3",12,18],[58,"N9",29,45],[59,"N4",12,18],[60,"N10",29,45],[61,"N5",12,18],[62,"N11",29,45],[63,"N6",12,18],[64,"N12",29,45]],padded:1066,turf:[39.18,57.7],referee:[-37.891,-16.717,1.5839999999999999],passage:[[-57.03,0,2.533,2050,4490],[-55.245,0,2.533,2050,4490],[-53.46,0,2.533,2050,4490],[-51.675,0,2.533,2050,4490],[-49.89,0,2.533,2050,4490],[-55.262,-1.474,1.896,926,5280],[-52.849,-1.474,1.896,926,5280],[-50.436,-1.474,1.896,926,5280],[-47.92,0,2.282,491,5200],[-44.595,0,2.282,491,5200]],seatVariant:"bench",district:{terraces:695,houses:3362,blocks:206,stacks:243,halls:68,kerbs:467,columns:163,parked:464,yards:389,buildings:957,trees:2723,routes:743},extras:{walkout:["埃兰路球员通道","深蓝墙面","arch"],OldPeacock:["老孔雀酒馆","对街奶油色酒馆","arch"],Lowfields:["洛菲尔兹路门厅","白色桁架与斜柱","arch"],Revie:["唐·里维看台北墙","通风百叶和蓝色圆窗","arch"],EllandRoad:["埃兰路南立面","南侧蓝白条带","arch"],RevieName:["唐·里维看台顶棚","反向蓝箭头","arch"],EastBalconies:["查尔顿看台露台","上层包厢的白窗","arch"],CharltonGable:["东看台南山墙","琉璃蓝五边形端板","arch"],ClubStore:["东南角俱乐部商店","双坡屋面","arch"],BremnerSquare:["布雷姆纳广场","纪念铜像","arch"],LowfieldsGates:["东看台 12 与 13 号门","深蓝木板门","arch"],LowfieldsAisle:["东看台出入口","蓝色弯扶手","arch"],WestMasts:["西看台临时灯架","彩钢屋顶","layers"],DirectorsBox:["西看台主席席","深蓝及白色软椅","arch"],EastRake:["东看台横向通道","沿浅蓝座椅之间的横向过道向北看","arch"],CharltonWindows:["东看台十五跨高窗","贴近草皮沿中线对正东看台","arch"]},points:37633,sections:68,cameras:81,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","OldPeacock","Lowfields","RevieName","WestMasts","BremnerSquare"],signature:{OldPeacock:"老孔雀酒馆",Lowfields:"东看台门厅",RevieName:"北看台屋檐",WestMasts:"照明桅杆",BremnerSquare:"布雷姆纳广场"}},liv:{slug:"liv",club:"利物浦",title:"安菲尔德球场",english:"Liverpool",name:"Anfield",city:"利物浦",team:14,color:"b30c28",cap:61276,length:101,width:68,seed:[53.4308,-2.96083],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=19",stands:["Sir Kenny Dalglish Stand","Sir Kenny Dalglish / The Kop","The Kop","The Kop / Main","Main Stand","Main / Anfield Road","Anfield Road Stand","Anfield Road / Sir Kenny Dalglish"],colors:["c51a2b","f1ede2","ae192b","262329"],feature:"从主看台望过去，达格利什看台的低檐下有三组白色渣打银行标志。右边是 Kop 的 L.F.C. 拼字，左边是扩建后的安菲尔德路看台与白色三斜纹。",story:"四座各自成形的屋顶记录了安菲尔德分期扩建的过程。主看台把长达 140 米的钢桁架露在屋顶上方，砖柱之间的玻璃门厅面向阿尔罗伊路。另一端，香克利大门紧邻安菲尔德路。",sources:[["Liverpool FC · stadium plan, p. 5","https://backend.liverpoolfc.com/sites/default/files/2026-01/LFC_Visiting_Fans_Booklet_be6a8654d01a9d32e6362c4ee2d2bd30.pdf#page=5"],["Anfield · 2026/27 blocks","https://www.thisisanfield.com/clubinfo/anfield/anfield-stadium-seating-plan/"],["Liverpool FC · current aerial","https://www.liverpoolfc.com/news/anfield-crowned-uks-best-landmark-remarkable-venue-awards-2024"],["KSS · Main Stand","https://www.kssgroup.com/projects/main-stand-liverpool"],["KSS · Anfield Road Stand","https://www.kssgroup.com/projects/anfield-road-expansion-liverpool-2"],["New Steel Construction · 140 m roof","https://www.newsteelconstruction.com/wp/anfield-opens-its-new-main-stand/"],["Environment Agency · SJ39se","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SJ3590"]],geo:[53.4308164,-2.96083,39.52],tunnel:"W",rows:[[34,24],[76],[44,14,35],[41,48]],solar:[[-.49131515,-.64299389,.58751024],[-.72996731,-.55808176,.39457885],[.71659858,.60293036,.3506586]],suites:54,suite:[-69.52731232681555,-3.471273859050438,11.081411113090908,1.5710808598111177,6.942282814353601,2.3782003623189256,3.8],railSeats:19060,rails:[[19,"109",2,10],[20,"108",1,33],[21,"208",34,76],[22,"107",1,33],[23,"207",34,76],[24,"106",1,33],[25,"206",34,52],[26,"306",53,76],[27,"105",1,33],[28,"205",34,52],[29,"305",53,76],[30,"104",1,33],[31,"204",34,52],[32,"304",53,76],[33,"103",1,33],[34,"203",34,76],[35,"102",1,33],[36,"202",34,76],[37,"102",3,10],[73,"AL9",1,41],[74,"AL8",1,41],[75,"AL7",1,41],[76,"AL6",1,41],[77,"AL5",1,41],[78,"AL4",1,41],[79,"AL3",1,41],[80,"AL2",1,41]],padded:1891,turf:[38.28,55.400000000000006],referee:[-37.031,-16.717,1.5839999999999999],passage:[[-52.423,-.725,3.305,2360,3500],[-52.423,.725,3.305,2360,3500],[-55.31,-.973,3.259,2180,3790],[-55.31,.973,3.259,2180,3790],[-58.02,-.73,3.256,2260,3690],[-58.02,.73,3.256,2260,3690],[-50.12,0,2.246,1370,3600],[-48.29,0,2.246,1370,3600],[-46.63,0,2.246,1370,3600]],seatVariant:"bench",district:{terraces:1455,houses:8522,blocks:227,halls:16,stacks:794,kerbs:457,columns:216,parked:647,yards:1088,buildings:1569,trees:2722,routes:1055},extras:{walkout:["安菲尔德球员通道","建筑与结构细节","arch"],Shankly:["香克利铁门","黑色直楣框与镂空金色字","arch"],Paisley:["佩斯利大门与 Kop","双坡门额","arch"],MainTruss:["主看台屋顶桁架","建筑与结构细节","layers"],MainCrest:["主看台砖塔与盾徽","红色折板包覆台阶及入口基座","arch"],KopMosaic:["Kop 拼字与盾徽","细黑色投影","arch"],Dalglish:["达格利什看台","中间三组白座渣打结带","arch"],MatchClock:["Kop 转角计分屏","建筑与结构细节","arch"],RoadCanopy:["安菲尔德路新看台","倾斜的透光檐","arch"],MainGlass:["主看台折檐与透光窗","中央平直的透明檐口和下折的两翼","arch"],KopLanding:["Kop 205 区分流平台","从 205 区后几排朝北","arch"],KopGates:["Kop 中央入口与拼字","以斜视角检查白色拼字与黑色阴影","arch"],KopSteps:["Kop 中央踏步低视角","贴近防滑条和两侧折叠座椅","arch"],AnfieldExit:["Kop 前排疏散门","从 Kop 105 区朝北","arch"],TvDeck:["主看台转播平台","建筑与结构细节","arch"],KopLattice:["Kop 双弦桁架","建筑与结构细节","arch"],RoadArray:["安菲尔德路光伏屋面","实拍为旧赞助标志时期","arch"]},points:61276,sections:97,cameras:82,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","Shankly","KopMosaic","MainCrest","MainTruss","Paisley"],signature:{Shankly:"香克利铁门",KopMosaic:"Kop 拼字",MainCrest:"砖塔盾徽",MainTruss:"主看台桁架",Paisley:"佩斯利大门"}},mci:{slug:"mci",club:"曼城",title:"伊蒂哈德球场",english:"Manchester City",name:"Etihad Stadium",city:"曼彻斯特",team:43,color:"60acda",cap:61038,length:105,width:68,seed:[53.4831,-2.2004],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=20",stands:["East Stand","South East","South Stand","South West","Colin Bell Stand","North West","Pep Guardiola Stand","North East"],colors:["358bde","fffffc","1d354e","2a81c6"],feature:"沿环形检修步道抬头看，白色桅杆牵起张拉索，蓝色座椅沿草地两侧起伏。",story:"八座螺旋坡道塔环绕场馆，索网把屋顶的荷载传给外侧桅杆。镜头转向北端，可以看到扩建后的瓜迪奥拉看台和广场一侧的折板幕墙。",geo:[53.48312,-2.20031,349.86],turf:[41,60.5],tunnel:"W",sources:[["Manchester City · The Pep Guardiola Stand","https://www.mancity.com/ticketing-and-hospitality/the-pep-guardiola-stand"],["Arup · The Etihad Stadium","https://www.arup.com/en-us/projects/etihad-stadium/"],["City · Redevelopment","https://www.mancity.com/etihad-stadium-consultation"]],hospitalitySky:!0,solar:[[-.64170122,-.2379768,.72909984],[-.89796655,.19477998,.39460973],[.92337725,-.15622831,.35066676]],wheelchair:272,district:{terraces:857,houses:3513,blocks:135,halls:23,stacks:264,kerbs:190,columns:127,parked:200,rails:17,yards:248,buildings:997,trees:2679,routes:837},padded:2168,railSeats:6308,rails:[[14,"14",1,30],[15,"15",1,30],[16,"16",1,30],[17,"17",1,30],[233,"233",24,59],[234,"234",46,59],[235,"235",46,59],[236,"236",46,58],[237,"237",46,58],[238,"238",46,59],[239,"239",46,59],[240,"240",24,59]],referee:[-39.258,-16.717,1.585],pitchCabinets:393,extras:{},points:61038,sections:104,cameras:124,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","overhead","corner","goal","bench","pitch","detail","cables","spiral","northbox","southdeck","gallery","dew","cabinetLatch","tunnelGlass","tv"],signature:{dew:"草叶水珠",cabinetLatch:"灯箱锁扣",tunnelGlass:"通道玻璃",tv:"场内大屏"}},mun:{slug:"mun",club:"曼联",title:"老特拉福德球场",english:"Manchester United",name:"Old Trafford",city:"曼彻斯特",team:1,color:"be0a21",cap:74158,length:105,width:68,seed:[53.4631,-2.2913],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=21",stands:["Sir Alex Ferguson Stand","Sir Alex Ferguson / East","East Stand","East / Sir Bobby Charlton","Sir Bobby Charlton Stand","Sir Bobby Charlton / Stretford End","Stretford End","Stretford End / Sir Alex Ferguson"],colors:["ca101f","f7f6ee","231e22","71091b"],feature:"从查尔顿看台望向对面的三层看台，可以看见红座椅之间用白椅拼出的 MANCHESTER UNITED。",story:"铁路紧贴查尔顿看台，限制了这侧屋面的高度。对面的弗格森看台升至三层，两端的白色悬臂桁架伸入转角。巴斯比爵士大道一侧，玻璃幕墙前是曼联三圣像。",sources:[["Manchester United · Old Trafford","https://www.manutd.com/en/visit-old-trafford"],["William Hare · Old Trafford Quadrants","https://hare.com/projects/old-trafford-quadrants/"],["AS Roma · Old Trafford plan","https://media.asroma.com/prod/files/file/gm-082b3325-ff0a-4489-a0f0-f28070f146b5-flyer-ga-manchester-unted-fc-as-roma-031126.pdf#page=4"],["Environment Agency · SJ8095","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SJ8095"]],geo:[53.4630485,-2.29132556,250.2459],tunnel:"NW",rows:[[52,32,19],[52,37],[51],[52,37]],solar:[[-.65558931,-.14006611,.74201357],[.34214503,.85277738,.39459792],[-.30813298,-.88435799,.35066366]],suite:[77.47379989263295,2.7992717672234178,12.119826675999999,-1.5701175022289895,5.597912159766724,2.94,3.8],suites:36,railSeats:8927,rails:[[50,"E132",1,52],[51,"E131",1,52],[52,"E130",1,52],[63,"W107",2,52],[64,"W108",13,52],[65,"W109",2,52],[66,"W101",32,52],[67,"W102",32,52],[68,"W103",32,52],[69,"W104",32,52],[70,"W105",32,52],[71,"W106",32,52]],padded:938,turf:[38.980000000000004,57],referee:[-37.13,-15.974,1.6192],seatVariant:"charlton",pressScreens:54,passage:[[-39.15033627422823,54.713132947792886,2.107,428,3890],[-41.82109121286276,57.402216073648106,2.107,319,3280],[-44.14020849598842,59.73724841327594,2.107,1359,4450],[-45.682763261336966,61.290389036626095,2.107,1745,4400],[-47.531282499356436,63.73341433872018,2.107,1870,4330],[-49.49101059548906,65.70659116537014,2.107,1494,4260],[-36.757832764892136,57.0893296900292,2.107,428,3890],[-39.42858770352667,59.77841281588442,2.107,319,3280],[-41.74770498665232,62.11344515551226,2.107,1359,4450],[-43.29025975200087,63.66658577886241,2.107,1745,4400],[-45.72058589323968,65.53176964304613,2.107,1870,4330],[-47.6803139893723,67.5049464696961,2.107,1494,4260]],riverLevel:-2.48,district:{blocks:182,terraces:420,houses:1753,halls:52,stacks:253,kerbs:269,columns:151,parked:348,rails:92,yards:522,buildings:627,trees:2717,routes:684},extras:{sirAlex:["弗格森爵士看台","从北侧人行桥回望博物馆","arch"],tourCentre:["俱乐部博物馆","红色立体字和两道自动门","arch"],northSuite:["包厢接待入口","玻璃门和外侧的弧形塔楼","arch"],northBronze:["北看台铜像","幕墙前方的花岗石基座","arch"],canalPath:["布里奇沃特运河","沿纤道望过人行桥","arch"],bridgeDeck:["红色人行桥","钢制桥梁与铝板扶手","arch"],redCanvas:["红色伸缩篷","球员出口与折叠支撑","arch"],redHinge:["伸缩篷铰链","钢制剪刀撑和滚轮","arch"],redDressing:["更衣室外的通道","锯齿形灯带与两队的分岔口","arch"],redHome:["曼联主队入口","嵌入式门框和金属拉手","arch"],redPassage:["从更衣室一侧进场","头顶队徽与黑红墙面","arch"],neon:["曼联立体红字","逐字独立的支架与侧边","arch"],eastglass:["东看台玻璃幕墙","玻璃拼缝与支撑件","arch"],megastore:["球迷商店","入口雨棚与落地门","arch"],trussjoint:["桁架节点","白色钢架与连接板","layers"],munichclock:["慕尼黑纪念钟","波纹金属墙上的纪念钟","arch"],timepiece:["纪念钟特写","刻度","arch"],busbyway:["巴斯比爵士大道","从广场仰望东看台","arch"],trinity:["曼联三圣雕像","广场上的铜像与花岗岩基座","arch"]},points:74158,sections:86,cameras:92,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","pressFeed","brickwork","munichclock","headset","bridgeDeck"],signature:{pressFeed:"转播监视器",brickwork:"红砖入口",munichclock:"慕尼黑时钟",headset:"解说耳机",bridgeDeck:"红色人行桥"}},new:{slug:"new",club:"纽卡斯尔联",title:"圣詹姆斯公园球场",english:"Newcastle United",name:"St. James’ Park",city:"纽卡斯尔",team:4,color:"25282a",cap:52729,length:105,width:68,seed:[54.9756,-1.62175],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=22",stands:["East Stand","East / Gallowgate End","Gallowgate End","Gallowgate End / Milburn","Milburn Stand","Milburn / Leazes End","Leazes End","Leazes End / East"],colors:["808589","ebebe6","33383c","acafb0"],feature:"从米尔本看台望去，东看台低矮的白色檐口露出城景。沿左侧屋架抬头，可以看到利泽斯看台上方的角屏。",story:"米尔本与利泽斯两侧在西北角连成一片大悬挑屋顶。沿巴拉克路走到圆弧玻璃门厅前，能看见背索把钢桁架拉回外墙支柱。东侧的联排石屋紧贴球场。",sources:[["Newcastle United · stadium and access plans","https://assets.ctfassets.net/9ec6988xevcz/rSnpAY1Lteb7yOOkZxh9I/6243bf613608a71a5c4a2a5e56d1934b/Access_Statement_August_25.pdf"],["Newcastle United · seating categories","https://assets.ctfassets.net/9ec6988xevcz/CMRWByepkgK97u0vzvHhV/fcd1e3499bf74001852f8d3fcdcda4b4/Seating_Categories.pdf"],["TU Wien · cantilevers, p. 121","https://repositum.tuwien.at/bitstream/20.500.12708/12747/2/Bader%20Thomas%20Karl%20-%202007%20-%20Adaptability%20and%20structural%20design%20of%20stadia.pdf#page=128"],["Hathaway · façade construction","https://www.hathaway-roofing.co.uk/projects/leisure-stadia/st-james-park-newcastle/"],["ITV · north-east screen","https://www.itv.com/news/tyne-tees/story/2014-10-18/match-delayed-because-of-loose-screen/"],["Environment Agency · NZ26sw","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/NZ2060"]],geo:[54.9755377,-1.6216009,330.58],tunnel:"W",rows:[[34],[36,21],[37,11,34],[37,11,33]],solar:[[-.74001669,-.1368126,.65852685],[-.7883458,.47138895,.3953522],[.81551891,-.46030951,.35077637]],suite:[-68.10555377409025,1.8176426276635897,10.976290509383377,1.5706828672483675,3.6351795344280053,2.165,3.8],suites:22,railSeats:4170,rails:[[13,"A",1,15],[14,"C",18,35],[15,"D",18,35],[16,"B",1,15],[17,"E",18,35],[18,"F",18,35],[111,"L7C",5,34],[113,"L7D",5,34],[115,"L7E",5,34]],padded:1459,turf:[38.53,58.800000000000004],referee:[-37.221000000000004,-16.717,1.5839999999999999],passage:[[-60.91,0,3.823,3500,3990],[-58.24,0,3.823,3500,3990],[-55.61,0,3.823,3500,3990],[-52.89,0,3.823,3500,3990],[-49.93,0,1.283,2340,4420],[-47.31,0,1.283,2340,4420],[-44.94,0,1.283,2340,4420],[-43.16,-1.08,-.31,806,4900],[-43.16,1.08,-.31,806,4900]],seatVariant:"bench",eastLamps:[[64.167,56.89275,14.031,1800,3020],[64.167,44.90375,14.031,1800,3020],[64.167,32.91475,14.031,1800,3020],[64.167,20.92575,14.031,1800,3020],[64.167,8.93675,14.031,1800,3020],[64.167,-3.0522500000000043,14.031,1800,3020],[64.167,-15.041249999999998,14.031,1800,3020],[64.167,-27.030250000000002,14.031,1800,3020],[64.167,-39.01925,14.031,1800,3020],[64.167,-51.00825,14.031,1800,3020]],district:{blocks:334,terraces:270,houses:1710,halls:31,stacks:55,kerbs:333,columns:154,parked:385,yards:71,buildings:632,trees:2723,routes:1074},extras:{walkout:["米尔本球员通道","下沉的黑色楼梯间","arch"],Milburn:["米尔本玻璃门厅","砂岩基座跟随半圆门厅分缝","arch"],EastStand:["东看台白色檐口","低檐上的独立投光灯","arch"],MilburnRoof:["米尔本高架背索","建筑与结构细节","layers"],GallowgateFrame:["加洛盖特外撑","背檐外伸檩架","arch"],Shearers:["希勒酒吧","沿街蓝色手写灯字","arch"],Magpies:["喜鹊商店","大玻璃橱窗","arch"],StrawberryPlace:["草莓街转角","南端侧面的浅色肋板","arch"],LeazesRoof:["利泽斯扇形屋架","西北角连续透明双坡面板逐层分叉","layers"],LeazesScreen:["东北巨屏与风挡","黑框显示屏在高位屋檐下方","arch"],EastAisles:["东看台中线","沿草地中线贴近地面向东看","arch"],EastCorner:["东北转角黑白横幅","弧形角看台后方的球迷黑白横幅","arch"],LeazesCorner:["七层西北角风挡与斜拉杆","沿黄色台阶看向近端角旗","arch"]},points:52729,sections:164,cameras:78,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","Milburn","GallowgateFrame","Shearers","LeazesRoof","EastCorner"],signature:{Milburn:"玻璃门厅",GallowgateFrame:"外侧支撑",Shearers:"希勒酒吧",LeazesRoof:"北看台屋面",EastCorner:"东看台转角"}},nfo:{slug:"nfo",club:"诺丁汉森林",title:"城市球场",english:"Nottingham Forest",name:"The City Ground",city:"西布里奇福德",team:17,color:"c81824",cap:31212,length:105,width:68,seed:[52.94,-1.1328],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=23",stands:["Brian Clough Stand","Brian Clough / John Robertson","John Robertson Stand","John Robertson / Peter Taylor","Peter Taylor Stand","Peter Taylor / Trent End","Trent End","Trent End / Brian Clough"],colors:["c8222a","f3efdf","831724","d73a39"],feature:"坐在彼得·泰勒看台，左手是特伦特河。对面上层的白色 FOREST 字样两端各有一棵树。",story:"靠河的特伦特看台用一道红色空间桁架跨过球门。另一端的屋顶向住宅一侧降低。原布里奇福德看台在 2026 年更名，纪念约翰·罗伯逊。",sources:[["Forest · blocks and gates","https://s3.eu-west-1.amazonaws.com/gc-media-assets.gc.nffcservices.co.uk/cabdbb00-3d29-11ef-bfd2-03e3081fa373.pdf#page=11"],["Nottingham Forest · John Robertson Stand","https://www.nottinghamforest.co.uk/news/2026/may/19/forest-to-honour-john-robertson-with-stand-renaming-at-sunday-s-season-finale/"],["Forest · ground plan","https://s3.eu-west-1.amazonaws.com/gc-media-assets.gc.nffcservices.co.uk/7ce78290-c97f-11ed-860c-330d3ce1d4db.pdf#page=1"],["Benoy · Trent End hospitality","https://docs.planning.org.uk/20231215/64/S58E3DNLILF00/mv6s1j5zctncoqvi.pdf#page=7"],["Historic England · Trent Bridge","https://historicengland.org.uk/listing/the-list/list-entry/1254550"],["Environment Agency · SK5535","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/SK5535"]],geo:[52.9398796,-1.1328996,293.21],tunnel:"W",rows:[[20,30],[25,23],[31],[19,34]],solar:[[-.72014335,-.06270797,.69098572],[-.32751656,.85865111,.39427298],[.3801819,-.8558995,.35056779]],suite:[55.90890996996389,3.4816647930501463,5.226951811023623,-1.570437285907041,6.962995408801115,2.165,3.8],suites:16,railSeats:3311,rails:[[15,"X1",14,25],[16,"X2",14,25],[17,"Y1",14,25],[18,"Y2",14,25],[19,"Z",14,25],[20,"U2",1,23],[21,"V1",1,23]],padded:528,turf:[39.79,58.63],referee:[-38.672,-16.717,1.5839999999999999],passage:[[-47.129,-1.19,2.537,1970,3840],[-47.129,1.19,2.537,1970,3840],[-48.291,-1.19,2.537,1970,3840],[-48.291,1.19,2.537,1970,3840],[-45.727,0,2.961,1750,3910]],seatVariant:"bench",riverLevel:-2.1,district:{terraces:1079,houses:4222,blocks:385,halls:43,stacks:244,kerbs:409,columns:142,parked:318,yards:456,buildings:1485,trees:2721,routes:616},extras:{trentside:["特伦特玻璃观赛廊","建筑与结构细节","arch"],clough:["克拉夫看台场边视角","沿中线贴近草皮","arch"],horns:["东南转角号角喇叭","象牙色压型板下的黑钢梁","arch"],stepdown:["罗伯逊看台折顶","红色两段檐板","arch"],taylor:["彼得·泰勒接待处","低矮砖屋","arch"],riverside:["特伦特看台临河面","横贯上层的玻璃墙","arch"],lattice:["特伦特端外梯与灯塔","浅色山墙","arch"],spandrel:["特伦特桥铸铁拱肩","蓝色铁拱","arch"]},points:31212,sections:56,cameras:75,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","riverside","trentside","stepdown","horns","taylor"],signature:{riverside:"临河立面",trentside:"玻璃观赛廊",stepdown:"折线屋顶",horns:"号角喇叭",taylor:"接待处"}},sun:{slug:"sun",club:"桑德兰",title:"光明球场",english:"Sunderland",name:"Stadium of Light",city:"桑德兰",team:56,color:"cb1732",cap:48095,length:105,width:68,seed:[54.9144,-1.38815],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=24",stands:["East Stand","East / The Roker End","The Roker End","The Roker End / Jimmy Montgomery","Jimmy Montgomery Stand","Jimmy Montgomery / North","North Stand","North / East"],colors:["bf172c","e4e4de","21202b","e9ad2e"],feature:"东看台用四种颜色的座椅拼出盾徽和两侧的黑猫。左边球门后有两行白色助威语，顺着上层看台可以看到延伸至西北角的高屋架。",story:"光明球场坐落在蒙克威尔茅斯煤矿旧址上。低矮的东、南看台由银白色折面包围，西侧和北侧扩建段的白色桁架高出一截。矿灯、红色绞盘轮与旧球场的菱形钢栏都保留着本地记忆。",sources:[["Sunderland AFC · 2026/27 visitor plan","https://images.gc.safcservices.com/b02edda0-b036-11f1-b9c9-81e4cccf481b.pdf#page=7"],["Sunderland AFC · site plan","https://images.gc.safcservices.com/51146560-87bb-11ef-be35-a91a2fedf24c.pdf#page=6"],["Seating blocks · Stadium of Light","https://stadiumsguide.com/football/stadium-of-light-sunderland-england/"],["Roker End · 2026/27 licensed standing","https://help.asksafc.com/hc/en-us/articles/27546575282961-Safer-Standing-Supporter-Code-of-Conduct"],["Foundation of Light · north seating","https://foundationoflight.co.uk/news/stadium-of-light-set-to-host-celebrity-football-match/"],["East Stand · seat pattern","https://www.computerweekly.com/feature/Connectivity-kicks-in-for-Sunderland-at-the-Stadium-of-Light"],["Historic England · West Stand supports","https://historicengland.org.uk/images-books/photos/item/PLA01/05/0042"],["Environment Agency · NZ35ne","https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_first_return_dsm/2022/1/NZ3555"]],geo:[54.9144153,-1.3881587,331.68],tunnel:"W",rows:[[46],[46],[42,25],[42,20]],solar:[[-.46289148,-.83800557,.28892585],[-.79704991,.45653912,.39532705],[.8243829,-.44423939,.35077656]],suite:[-72.57808010367387,2.0790390842560376,11.079111323599998,1.5707011393411558,4.157989472642375,2.94,3.8],suites:18,railSeats:6797,rails:[[27,"U14",18,46],[29,"U37",18,46],[31,"U38",18,46],[33,"U39",18,46],[35,"U40",18,44],[36,"U15",18,44],[38,"U16",18,44],[39,"U17",18,44],[100,"P27",4,5],[101,"P28",13,20],[102,"P29",4,5],[103,"P30",13,20],[104,"P31",4,5],[105,"P32",13,20],[106,"P33",4,5],[107,"P34",13,20],[108,"P35",4,5],[109,"P36",13,20],[110,"P37",4,5],[111,"P38",13,20]],padded:1074,turf:[40,59.5],referee:[-40.24100000000001,-16.717,1.554],passage:[[-62.49,0,3.877,2590,3610],[-58.862,0,3.882,2580,3480],[-56.89,-.807,2.808,1580,3490],[-56.89,.807,2.808,1580,3490],[-54.31,-.807,2.808,1580,3490],[-54.31,.807,2.808,1580,3490],[-51.246,-.807,2.808,1580,3490],[-51.246,.807,2.808,1580,3490],[-50.397,0,2.182,734,3930],[-48.042,.07,2.133,1030,4190]],seatVariant:"bench",riverLevel:-25.48,district:{blocks:274,terraces:458,houses:2923,halls:47,stacks:146,kerbs:404,columns:151,parked:468,rails:37,yards:67,buildings:763,trees:2723,routes:898},extras:{walkout:["光明球场球员通道","红色柔性门楣","arch"],Montgomery:["蒙哥马利看台正门","建筑与结构细节","arch"],WearGateway:["东南转角欢迎牌","压型铝板转角外沿的两行红黑槽形字","arch"],Monkwearmouth:["蒙克威尔茅斯矿井绞盘","退役矿井提升机的红色绞盘","arch"],DavyLamp:["矿工安全灯","弧状砖砌基座","arch"],MurrayGates:["默里铁门","接待广场两端的浅色石墩","arch"],BlackCatHouse:["黑猫之家","原售票大楼的长窗","arch"],MontgomeryMast:["蒙哥马利看台外撑","外撑出墙的竖向圆管","layers"],RokerScreen:["洛克看台悬吊大屏","南看台透光带后方悬吊大屏的欢迎语","arch"],MontgomeryName:["吉米·蒙哥马利看台铭牌","白色屋架前的红色凸字","arch"],PremierWalk:["西看台横向通道","过道后侧的混凝土矮墙与金属网栏","arch"],BlackCats:["双猫盾徽","东看台中间九块的红底座椅图案","arch"],RokerAisle:["洛克看台球门后","由南向北看两排白字与北侧屏幕","arch"],NorthMosaic:["北看台两行白字","从南侧球门口直视北看台","arch"]},points:48095,sections:118,cameras:79,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","Monkwearmouth","DavyLamp","NorthMosaic","MurrayGates","RokerScreen"],signature:{Monkwearmouth:"矿井绞盘",DavyLamp:"矿工灯",NorthMosaic:"看台拼字",MurrayGates:"默里铁门",RokerScreen:"南看台大屏"}},tot:{slug:"tot",club:"托特纳姆热刺",title:"托特纳姆热刺球场",english:"Tottenham Hotspur",name:"Tottenham Hotspur Stadium",city:"伦敦",team:6,color:"152542",cap:62850,length:105,width:68,seed:[51.60428,-.06615],reference:"https://resources.premierleague.pulselive.com/premierleague/document/2026/12/22/2449e8a1-f9d5-43ee-a23e-4fcf16d2f0e8/TM2040_PL-Handbook-and-Collateral-2026-27_17.12.pdf#page=25",stands:["East Stand","East / South","South Stand","South / West","West Stand","West / North","North Stand","North / East"],colors:["212943","26334c","1e2945","607083"],feature:"南看台从球门后方连续升到三十多米高。抬头可见双层拉索、悬挂的灯组和分处四角的大屏。",story:"银灰色穿孔钢板在入口和南看台前方抬升，露出玻璃中庭。南端屋顶的玻璃步道通向约 4.5 米高的金色公鸡。",sources:[["Tottenham Hotspur · Stadium guide","https://www.tottenhamhotspur.com/the-stadium/"],["Populous · Design and tiers","https://populous.com/uploads/2020/09/POPULOUS_THFC_Media-Kit_Digital.pdf"],["Populous · 4,801 facade panels","https://populous.com/article/facade-design-at-tottenham-hotspur-stadium"],["SBP · Cable roof engineering","https://www.sbp.de/en/project/tottenham-hotspur-stadium/"],["RIBA Journal · Roof details","https://www.ribaj.com/buildings/spurs-fc-london-stadium-roof-tottenham-pip-july-august-2019/"],["Tottenham Hotspur · Golden Cockerel","https://www.tottenhamhotspur.com/news/982719/golden-cockerel-returns-home"]],geo:[51.6042121,-.066268,356.366],tunnel:"W",rows:[[28,6,9,32],[82],[28,6,9,32],[29,15,27]],solar:[[-.38178574,-.75778527,.52915133],[-.91343471,.10467357,.39329438],[.93586093,-.03912729,.35019048]],suites:196,suite:[-62.751269223848894,-2.0554895995868074,8.371392887999999,1.5726214628299464,4.109285017595367,2.94,3.8],railSeats:5444,rails:[[45,"248",1,34],[46,"249",1,34],[47,"250",1,34],[48,"251",1,34],[49,"252",1,34],[50,"254",1,34],[51,"256",1,34],[52,"257",1,34],[53,"258",1,34],[54,"259",1,34],[55,"260",1,34],[128,"116",1,28]],padded:840,turf:[39.230000000000004,56.93],referee:[-38.901,-16.717,1.554],passage:[[-48.472,-1.12,2.577,1670,3310],[-48.472,0,2.577,1670,3310],[-48.472,1.12,2.577,1670,3310],[-50.07,-1.63,2.568,1430,3620],[-50.07,1.63,2.568,1430,3620],[-52.875,-1.63,2.568,1430,3620],[-52.875,1.63,2.568,1430,3620],[-55.89,-1.63,2.568,1430,3620],[-55.89,1.63,2.568,1430,3620]],seatVariant:"bench",lightRooms:[[86.53382611792728,50.88470746672152,37.167,.21851381561471972,-.9758338549084554,1.9318505955554268,4.719,2.594000000000001,1,0,2],[86.95447872374582,48.99822050890537,37.167,.21676099643833482,-.9762247028338609,1.933785015257431,4.719,2.594000000000001,1,2,1],[87.37216445843295,47.1090900693332,37.167,.2150109973565275,-.9766116275243458,1.9357256497880015,4.719,2.594000000000001,1,3,2],[87.78688333579828,45.21731616062708,37.167,.21326382880697786,-.9769946465168516,1.937672480480182,4.719,2.594000000000001,1,5,2],[88.19863536968549,43.32289879529003,37.167,.2115195010614838,-.9773737773598702,1.9396254886874431,4.719,2.594000000000001,1,7,1],[88.60742057397152,41.42583798570618,37.167,.2097780242274778,-.9777490376120122,1.9415846557744998,4.719,2.594000000000001,1,8,2],[89.01323896256565,39.5261337441423,37.167,.2080394082483265,-.9781204448408621,1.9435499631247095,4.719,2.594000000000001,1,10,2],[89.4160905494088,37.62378608274585,37.167,.2063036629040403,-.9784880166217551,1.9455213921406775,4.719,2.594000000000001,1,12,1],[89.81597534847262,35.71879501354609,37.167,.20457079781269907,-.9788517705364157,1.9474989242384633,4.719,2.594000000000001,1,13,2],[90.21289337375867,33.811160548455376,37.167,.20284082243073773,-.9792117241718575,1.9494825408542813,4.719,2.594000000000001,1,15,2],[90.60684463929769,31.90088269926713,37.167,.20111374605370447,-.979567895119193,1.9514722234450481,4.719,2.594000000000001,1,17,1],[90.99782915914872,29.987961477657464,37.167,.1993895778177632,-.9799203009723056,1.953467953481854,4.719,2.594000000000001,1,18,2],[91.3858469473983,28.072396895185328,37.167,.19766832669967987,-.9802689593268517,1.9554697124602427,4.719,2.594000000000001,1,20,2],[91.77089801815978,26.154188963291247,37.167,.19595000151826228,-.9806138877789733,1.9574774818936986,4.719,2.594000000000001,1,22,1],[92.15298238557237,24.233337693299674,37.167,.194234610935248,-.9809551039241464,1.9594912433140395,4.719,2.594000000000001,1,23,2],[92.38095178472106,22.30344667769719,37.167,.03885246823763133,-.9992449578115689,1.9390731770365115,4.719,2.594000000000001,1,25,2],[92.43419514959449,20.364885959128905,37.167,.016058126417750746,-.9998710599752108,1.9397624551742205,4.719,2.594000000000001,1,27,1],[92.46386081815338,18.425373534308775,37.167,.014529120869823922,-.9998944467526311,1.9397172509399159,4.719,2.594000000000001,1,28,2],[92.49055992201862,16.485860952416257,37.167,.013000013392575015,-.9999154962554551,1.9396765662329833,4.719,2.594000000000001,1,30,2],[92.51429246050758,14.546348229970146,37.167,.01147081470581485,-.9999342080407015,1.9396404013346291,4.719,2.594000000000001,1,32,1],[92.53505843301335,12.60683538349522,37.167,.009941535532537885,-.9999505817145442,1.9396087564967666,4.719,2.594000000000001,1,33,2],[92.55285783900486,10.667322429519889,37.167,.008412186598582684,-.9999646169323345,1.939581631941221,4.719,2.594000000000001,1,35,2],[92.56769067802682,8.727809384575652,37.167,.006882778632207681,-.9999763133986224,1.9395590278569197,4.719,2.594000000000001,1,37,1],[92.57955694969978,6.788296265197897,37.167,.005353322363762821,-.9999856708671728,1.9395409443999458,4.719,2.594000000000001,1,38,2],[92.58845665372016,4.848783087925314,37.167,.003823828525275386,-.9999926891409804,1.93952738169629,4.719,2.594000000000001,1,40,2],[92.59438978986026,2.909269869297585,37.167,.0022943078500952036,-.9999973680722811,1.9395183398424996,4.719,2.594000000000001,1,42,1],[92.59735635796825,.9697566258561878,37.167,.0007647710725384558,-.9999997075625605,1.9395138188988306,4.719,2.594000000000001,1,43,2],[92.59735635796825,-.9697566258561835,37.167,-.0007647710725384593,-.9999997075625605,1.939513818898822,4.719,2.594000000000001,1,45,2],[92.59438978986026,-2.909269869297585,37.167,-.00229430785010251,-.9999973680722809,1.9395183398425169,4.719,2.594000000000001,1,47,1],[92.58845665372016,-4.848783087925318,37.167,-.0038238285252680756,-.9999926891409803,1.9395273816962812,4.719,2.594000000000001,1,48,2],[92.57955694969978,-6.788296265197897,37.167,-.005353322363762821,-.9999856708671728,1.9395409443999458,4.719,2.594000000000001,1,50,2],[92.56769067802682,-8.72780938457565,37.167,-.006882778632207694,-.9999763133986225,1.9395590278569161,4.719,2.594000000000001,1,52,1],[92.55285783900486,-10.667322429519889,37.167,-.00841218659858266,-.9999646169323345,1.9395816319412265,4.719,2.594000000000001,1,53,2],[92.53505843301335,-12.60683538349522,37.167,-.009941535532537894,-.9999505817145442,1.9396087564967648,4.719,2.594000000000001,1,55,2],[92.51429246050758,-14.546348229970146,37.167,-.01147081470581485,-.9999342080407015,1.9396404013346291,4.719,2.594000000000001,1,57,1],[92.49055992201862,-16.485860952416253,37.167,-.013000013392575062,-.9999154962554551,1.9396765662329762,4.719,2.594000000000001,1,58,2],[92.46386081815338,-18.425373534308775,37.167,-.014529120869823789,-.999894446752631,1.9397172509399339,4.719,2.594000000000001,1,60,2],[92.43419514959449,-20.364885959128912,37.167,-.016058126417750836,-.9998710599752109,1.9397624551742099,4.719,2.594000000000001,1,62,1],[92.3780073372379,-22.30331074447466,37.167,-.04189016439153609,-.9991222218163553,1.9390392749090886,4.719,2.594000000000001,1,63,2],[92.12255642325219,-24.231827326464863,37.167,-.218420297685797,-.975854791226055,1.967194251341608,4.719,2.594000000000001,1,65,2],[91.69139791142587,-26.15001280430576,37.167,-.22018546682759108,-.9754580258514026,1.9648974834819957,4.719,2.594000000000001,1,67,1],[91.25727267571656,-28.065177362230564,37.167,-.22195404732952262,-.9750571269797704,1.9626071567102865,4.719,2.594000000000001,1,68,2],[90.82018069973236,-29.977320990755842,37.167,-.22372603113568335,-.9746520727891955,1.9603232935943669,4.719,2.594000000000001,1,70,2],[90.38012196708954,-31.8864436802691,37.167,-.22550140999845303,-.9742428414357017,1.9580459167415063,4.719,2.594000000000001,1,72,1],[89.93709646141366,-33.79254542102619,37.167,-.22728017547724888,-.9738294110546422,1.9557750487980443,4.719,2.594000000000001,1,73,2],[89.49110416634025,-35.6956262031523,37.167,-.22906231893630805,-.9734117597622913,1.9535107124555564,4.719,2.594000000000001,1,75,2],[89.04214506551571,-37.59568601664155,37.167,-.23084783154445865,-.9729898656569972,1.9512529304410542,4.719,2.594000000000001,1,77,1],[88.59021914259819,-39.49272485135524,37.167,-.23263670427295147,-.9725637068208023,1.9490017255229197,4.719,2.594000000000001,1,78,2],[88.13532638125841,-41.386742697023465,37.167,-.234428927894136,-.9721332613208984,1.9467571205106806,4.719,2.594000000000001,1,80,2],[87.67746676518054,-43.2777395432437,37.167,-.23622449298082235,-.9716985072109319,1.9445191382480769,4.719,2.594000000000001,1,82,1],[87.2166402780631,-45.16571537947938,37.167,-.2380233899041244,-.9712594225326977,1.9422878016188365,4.719,2.594000000000001,1,83,2],[86.75284690361977,-47.05067019506163,37.167,-.23982560883236353,-.9708159853176019,1.940063133546069,4.719,2.594000000000001,1,85,2],[86.28608662558035,-48.93260397918746,37.167,-.24163113973021913,-.9703681735880847,1.9378451569847448,4.719,2.594000000000001,1,87,1],[85.81635942769168,-50.811516720919435,37.167,-.24343997235659354,-.9699159653593815,1.9356338949307905,4.719,2.594000000000001,1,88,2],[-85.81635942769168,-50.811516720919435,37.167,-.24343997235659354,.9699159653593815,1.9356338949307905,4.719,2.594000000000001,1,90,2],[-86.28608662558035,-48.93260397918747,37.167,-.24163113973021996,.9703681735880844,1.937845156984738,4.719,2.594000000000001,1,92,1],[-86.75284690361977,-47.05067019506163,37.167,-.23982560883236265,.970815985317602,1.9400631335460758,4.719,2.594000000000001,1,93,2],[-87.2166402780631,-45.16571537947938,37.167,-.2380233899041244,.9712594225326977,1.9422878016188365,4.719,2.594000000000001,1,95,2],[-87.67746676518054,-43.2777395432437,37.167,-.23622449298082235,.9716985072109319,1.9445191382480769,4.719,2.594000000000001,1,97,1],[-88.13532638125841,-41.386742697023465,37.167,-.234428927894136,.9721332613208984,1.9467571205106806,4.719,2.594000000000001,1,98,2],[-88.59021914259819,-39.49272485135524,37.167,-.23263670427295147,.9725637068208023,1.9490017255229197,4.719,2.594000000000001,1,100,2],[-89.04214506551571,-37.59568601664155,37.167,-.23084783154445865,.9729898656569972,1.9512529304410542,4.719,2.594000000000001,1,102,1],[-89.49110416634025,-35.6956262031523,37.167,-.22906231893630805,.9734117597622913,1.9535107124555564,4.719,2.594000000000001,1,103,2],[-89.93709646141366,-33.7925454210262,37.167,-.22728017547724352,.9738294110546432,1.9557750487980274,4.719,2.594000000000001,1,105,2],[-90.38012196708954,-31.886443680269107,37.167,-.22550140999845827,.9742428414357003,1.9580459167415234,4.719,2.594000000000001,1,107,1],[-90.82018069973236,-29.977320990755842,37.167,-.22372603113568335,.9746520727891955,1.9603232935943669,4.719,2.594000000000001,1,108,2],[-91.25727267571656,-28.065177362230564,37.167,-.22195404732952262,.9750571269797704,1.9626071567102865,4.719,2.594000000000001,1,110,2],[-91.69139791142587,-26.150012804305764,37.167,-.22018546682759144,.9754580258514025,1.9648974834819921,4.719,2.594000000000001,1,112,1],[-92.12255642325219,-24.231827326464867,37.167,-.21842029768579665,.9758547912260553,1.9671942513416114,4.719,2.594000000000001,1,113,2],[-92.3780073372379,-22.30331074447466,37.167,-.04189016439153609,.9991222218163553,1.9390392749090886,4.719,2.594000000000001,1,115,2],[-92.43419514959449,-20.364885959128905,37.167,-.016058126417750746,.9998710599752108,1.9397624551742205,4.719,2.594000000000001,1,117,1],[-92.46386081815338,-18.425373534308775,37.167,-.014529120869823922,.9998944467526311,1.9397172509399159,4.719,2.594000000000001,1,118,2],[-92.49055992201862,-16.485860952416257,37.167,-.013000013392575015,.9999154962554551,1.9396765662329833,4.719,2.594000000000001,1,120,2],[-92.51429246050758,-14.546348229970146,37.167,-.01147081470581485,.9999342080407015,1.9396404013346291,4.719,2.594000000000001,1,122,1],[-92.53505843301335,-12.60683538349522,37.167,-.009941535532537885,.9999505817145442,1.9396087564967666,4.719,2.594000000000001,1,123,2],[-92.55285783900486,-10.667322429519889,37.167,-.008412186598582684,.9999646169323345,1.939581631941221,4.719,2.594000000000001,1,125,2],[-92.56769067802682,-8.727809384575652,37.167,-.006882778632207681,.9999763133986224,1.9395590278569197,4.719,2.594000000000001,1,127,1],[-92.57955694969978,-6.788296265197897,37.167,-.005353322363762821,.9999856708671728,1.9395409443999458,4.719,2.594000000000001,1,128,2],[-92.58845665372016,-4.848783087925314,37.167,-.003823828525275386,.9999926891409804,1.93952738169629,4.719,2.594000000000001,1,130,2],[-92.59438978986026,-2.909269869297585,37.167,-.0022943078500952036,.9999973680722811,1.9395183398424996,4.719,2.594000000000001,1,132,1],[-92.59735635796825,-.9697566258561878,37.167,-.0007647710725384558,.9999997075625605,1.9395138188988306,4.719,2.594000000000001,1,133,2],[-92.59735635796825,.9697566258561835,37.167,.0007647710725384593,.9999997075625605,1.939513818898822,4.719,2.594000000000001,1,135,2],[-92.59438978986026,2.909269869297585,37.167,.00229430785010251,.9999973680722809,1.9395183398425169,4.719,2.594000000000001,1,137,1],[-92.58845665372016,4.848783087925318,37.167,.0038238285252680756,.9999926891409803,1.9395273816962812,4.719,2.594000000000001,1,138,2],[-92.57955694969978,6.788296265197897,37.167,.005353322363762821,.9999856708671728,1.9395409443999458,4.719,2.594000000000001,1,140,2],[-92.56769067802682,8.72780938457565,37.167,.006882778632207694,.9999763133986225,1.9395590278569161,4.719,2.594000000000001,1,142,1],[-92.55285783900486,10.667322429519889,37.167,.00841218659858266,.9999646169323345,1.9395816319412265,4.719,2.594000000000001,1,143,2],[-92.53505843301335,12.60683538349522,37.167,.009941535532537894,.9999505817145442,1.9396087564967648,4.719,2.594000000000001,1,145,2],[-92.51429246050758,14.546348229970146,37.167,.01147081470581485,.9999342080407015,1.9396404013346291,4.719,2.594000000000001,1,147,1],[-92.49055992201862,16.485860952416253,37.167,.013000013392575062,.9999154962554551,1.9396765662329762,4.719,2.594000000000001,1,148,2],[-92.46386081815338,18.425373534308775,37.167,.014529120869823789,.999894446752631,1.9397172509399339,4.719,2.594000000000001,1,150,2],[-92.43419514959449,20.364885959128912,37.167,.016058126417750836,.9998710599752109,1.9397624551742099,4.719,2.594000000000001,1,152,1],[-92.38095178472106,22.30344667769719,37.167,.03885246823763133,.9992449578115689,1.9390731770365115,4.719,2.594000000000001,1,153,2],[-92.15298238557237,24.233337693299674,37.167,.194234610935248,.9809551039241464,1.9594912433140395,4.719,2.594000000000001,1,155,2],[-91.77089801815978,26.154188963291247,37.167,.19595000151826228,.9806138877789733,1.9574774818936986,4.719,2.594000000000001,1,157,1],[-91.3858469473983,28.072396895185328,37.167,.19766832669967987,.9802689593268517,1.9554697124602427,4.719,2.594000000000001,1,158,2],[-90.99782915914872,29.987961477657464,37.167,.1993895778177632,.9799203009723056,1.953467953481854,4.719,2.594000000000001,1,160,2],[-90.60684463929769,31.90088269926712,37.167,.2011137460536982,.9795678951191942,1.9514722234450383,4.719,2.594000000000001,1,162,1],[-90.21289337375867,33.81116054845537,37.167,.20284082243074397,.9792117241718561,1.9494825408542913,4.719,2.594000000000001,1,163,2],[-89.81597534847262,35.71879501354609,37.167,.20457079781269907,.9788517705364157,1.9474989242384633,4.719,2.594000000000001,1,165,2],[-89.4160905494088,37.62378608274585,37.167,.2063036629040403,.9784880166217551,1.9455213921406775,4.719,2.594000000000001,1,167,1],[-89.01323896256565,39.5261337441423,37.167,.2080394082483265,.9781204448408621,1.9435499631247095,4.719,2.594000000000001,1,168,2],[-88.60742057397152,41.42583798570618,37.167,.2097780242274778,.9777490376120122,1.9415846557744998,4.719,2.594000000000001,1,170,2],[-88.19863536968549,43.32289879529003,37.167,.2115195010614838,.9773737773598702,1.9396254886874431,4.719,2.594000000000001,1,172,1],[-87.78688333579828,45.21731616062708,37.167,.21326382880697786,.9769946465168516,1.937672480480182,4.719,2.594000000000001,1,173,2],[-87.37216445843295,47.109090069333206,37.167,.21501099735652673,.9766116275243458,1.9357256497880087,4.719,2.594000000000001,1,175,2],[-86.95447872374582,48.998220508905376,37.167,.21676099643833566,.976224702833861,1.9337850152574239,4.719,2.594000000000001,1,177,1],[-86.53382611792728,50.88470746672152,37.167,.21851381561471972,.9758338549084554,1.9318505955554268,4.719,2.594000000000001,1,178,2],[65.32547052711482,-51.50407621535594,13.438,.37891590565915084,-.9254311084238014,1.3960080337882719,3.621,4.365,1,180,2],[67.39352477541294,-51.71814221573161,18.369,.35423395603297675,-.9351568341156618,1.5590031254924457,3.621,2.8381475050164973,1,182,2],[65.83310925013421,-52.7847690397307,13.438,.3580077232974895,-.9337186246719877,1.3956885320747532,3.621,4.365,1,184,2],[67.92618075684635,-53.16653468342845,18.369,.3360452368407934,-.9418458466206744,1.5588460986342996,3.621,3.132180178388893,1,186,1],[66.31092765028893,-54.075392976240686,13.438,.3363197918153822,-.9417478418521902,1.3942462977641883,3.621,4.365,1,187,1],[68.42977550890349,-54.623853807852406,18.369,.3171354109587784,-.9483802671481554,1.5573164223369718,3.621,3.4280146432109397,1,188,2],[67.55169273371413,-57.992221744149205,13.438,.2662063577919848,-.9639160622539318,1.3838720344157007,3.621,4.365,1,190,2],[69.75138277293236,-59.03344419911624,18.369,.2557524616056465,-.9667423019515863,1.5450408352510352,3.621,3.7580000000000027,1,192,1],[67.89672335844281,-59.30790347555618,13.438,.24103664738633365,-.9705160146111739,1.3786486093653871,3.621,4.365,1,193,1],[70.12418659993885,-60.510450998704236,18.369,.23362823305751618,-.9723259991990458,1.5386007605969003,3.621,3.7580000000000027,1,194,2],[68.20545114353426,-60.626150672540454,13.438,.2149163262190993,-.9766324655286069,1.3726758479752128,3.621,4.365,1,196,2],[70.46092936316167,-61.988295436561835,18.369,.210616446347801,-.977568776367077,1.5311069565231652,3.621,3.7580000000000027,1,198,2],[71.24284187588943,-66.41027479785406,18.369,.13594042545445628,-.9907170134439307,1.503111340954674,3.621,3.7580000000000027,1,200,2],[71.42371685134025,-67.87486123359088,18.369,.1090737389402078,-.9940336611370881,1.4922271242338723,3.621,3.7580000000000027,1,202,2],[71.56305212912444,-69.33195547695992,18.369,.08118031651306526,-.9966994312283111,1.4807158967890535,3.621,3.7580000000000027,1,204,2],[71.72329960361776,-73.64147523666371,18.369,-.008803860199373412,-.9999612452718304,1.4433483694330203,3.621,3.7580000000000027,1,206,2],[73.89521553599945,-75.88111713213667,22.693,.006900704816900569,-.9999761898530536,1.5624414268603168,3.621,3.1138257078159732,1,208,2],[71.68832971565739,-75.05177141344566,18.369,-.040915689102520365,-.9991626025754095,1.4302618865167631,3.621,3.7580000000000027,1,210,2],[73.88308207764415,-77.41099980910683,22.693,-.022922158948449494,-.9997372527965246,1.5458417510268267,3.621,3.4348852529331637,1,212,1],[71.60812688807295,-76.44614049806054,18.369,-.0740739952400214,-.9972527479175886,1.4170180756861417,3.621,3.7580000000000027,1,213,1],[73.8251474851408,-78.92211407643893,22.693,-.05386374411358793,-.9985482948110552,1.528890282477046,3.621,3.526,1,214,2],[73.37119617797768,-83.3248738306483,22.693,-.1533691621839407,-.9881689633311684,1.4770363846706678,3.621,3.526,1,216,1],[73.12514371354389,-84.74296403745838,22.693,-.18869838419194357,-.9820350909225951,1.459794685246748,3.621,3.526,1,217,2],[72.83126775114118,-86.13333510431151,22.693,-.225040543339296,-.9743494002941423,1.4427638456726044,3.621,3.526,1,219,2],[71.8574334242281,-90.24991655270719,22.693,-.2881693409672733,-.9575794645492807,1.40272730467922,3.621,3.526,1,221,2],[71.43419969235191,-91.53532559644671,22.693,-.33737000085927843,-.9413721275458555,1.3882997506083388,3.621,3.526,1,223,2],[70.94875368364517,-92.78183268331856,22.693,-.38837805312699203,-.9215001290554915,1.3763779560157878,3.621,3.526,1,225,2],[-65.32547052711485,-51.504076215355965,13.438,.3789159056591476,.9254311084238025,1.3960080337882086,3.621,4.365,1,227,2],[-67.39352477541297,-51.71814221573167,18.369,.354233956032969,.9351568341156645,1.5590031254923196,3.621,2.8381475050164973,1,229,2],[-65.83310925013421,-52.784769039730726,13.438,.3580077232974847,.9337186246719896,1.3956885320748114,3.621,4.365,1,231,2],[-67.92618075684638,-53.166534683428516,18.369,.33604523684079746,.941845846620673,1.5588460986344077,3.621,3.132180178388893,1,233,1],[-66.31092765028893,-54.07539297624074,13.438,.3363197918153732,.9417478418521936,1.3942462977641834,3.621,4.365,1,234,1],[-68.42977550890352,-54.62385380785247,18.369,.31713541095876757,.9483802671481592,1.5573164223368907,3.621,3.4280146432109397,1,235,2],[-67.55169273371415,-57.99222174414919,13.438,.26620635779200497,.9639160622539263,1.3838720344156497,3.621,4.365,1,237,2],[-69.75138277293237,-59.03344419911626,18.369,.25575246160567344,.9667423019515792,1.5450408352510392,3.621,3.7580000000000027,1,239,1],[-67.89672335844281,-59.307903475556124,13.438,.24103664738630817,.9705160146111801,1.378648609365415,3.621,4.365,1,240,1],[-70.12418659993885,-60.51045099870418,18.369,.2336282330574809,.9723259991990542,1.5386007605968286,3.621,3.7580000000000027,1,241,2],[-68.20545114353426,-60.62615067254046,13.438,.2149163262191005,.9766324655286067,1.3726758479752714,3.621,4.365,1,243,2],[-70.46092936316168,-61.988295436561884,18.369,.2106164463478224,.9775687763670723,1.5311069565233468,3.621,3.7580000000000027,1,245,2],[-71.24284187588944,-66.41027479785411,18.369,.1359404254544559,.9907170134439306,1.5031113409545735,3.621,3.7580000000000027,1,247,2],[-71.42371685134029,-67.87486123359082,18.369,.10907373894028918,.9940336611370794,1.492227124233671,3.621,3.7580000000000027,1,249,2],[-71.56305212912447,-69.33195547695975,18.369,.08118031651298688,.9966994312283174,1.480715896789258,3.621,3.7580000000000027,1,251,2],[-71.72329960361759,-73.64147523666408,18.369,-.00880386019961243,.9999612452718283,1.4433483694341886,3.621,3.7580000000000027,1,253,2],[-73.89521553599933,-75.88111713213716,22.693,.006900704816740432,.9999761898530545,1.5624414268615658,3.621,3.1138257078159732,1,255,2],[-71.6883297156572,-75.05177141344643,18.369,-.040915689102304885,.9991626025754183,1.4302618865156127,3.621,3.7580000000000027,1,257,2],[-73.88308207764403,-77.4109998091076,22.693,-.022922158948310994,.9997372527965277,1.545841751025628,3.621,3.4348852529331637,1,259,1],[-71.60812688807295,-76.44614049806067,18.369,-.07407399524001175,.9972527479175892,1.417018075686326,3.621,3.7580000000000027,1,260,1],[-73.82514748514082,-78.92211407643924,22.693,-.05386374411355289,.998548294811057,1.528890282477513,3.621,3.526,1,261,2],[-73.37119617797767,-83.32487383064853,22.693,-.1533691621839172,.988168963331172,1.4770363846710794,3.621,3.526,1,263,1],[-73.1251437135439,-84.74296403745853,22.693,-.18869838419198073,.982035090922588,1.45979468524631,3.621,3.526,1,264,2],[-72.83126775114118,-86.13333510431148,22.693,-.22504054333929166,.9743494002941432,1.4427638456726322,3.621,3.526,1,266,2],[-71.8574334242283,-90.24991655270705,22.693,-.2881693409670582,.9575794645493456,1.4027273046784423,3.621,3.526,1,268,2],[-71.43419969235201,-91.53532559644641,22.693,-.337370000859683,.9413721275457106,1.3882997506100017,3.621,3.526,1,270,2],[-70.94875368364481,-92.78183268331901,22.693,-.3883780531268095,.9215001290555684,1.3763779560148248,3.621,3.526,1,272,2]],district:{blocks:394,halls:51,terraces:845,houses:5558,stacks:549,kerbs:406,columns:193,parked:581,yards:407,buildings:1226,trees:2722,routes:797},extras:{entry:["南看台广场","弧形玻璃里层","arch"],detail:["屋顶金色公鸡","头","arch"],skywalk:["玻璃天际步道","半圆悬挑步道的玻璃拼缝与安全网","layers"],turnstiles:["南看台闸机","18 至 23 号入口","arch"],cablering:["屋盖拉索节点","下弦索鞍","layers"],highroad:["高街玻璃门厅","外挑弧形钢框门厅和背后折板","arch"],walkout:["球员通道","场内外亮度","arch"],linearray:["白色弧形线阵和下索夹","白色曲线箱体","arch"],skybridge:["北看台空中连桥","通往弧形桥身的玻璃走廊","layers"],stratus:["东侧 Stratus 观景廊","球场侧的通长白色吧台","arch"],parklane:["南看台与东看台交界","连续斜排在三层玻璃前向下收口","arch"]},points:62850,sections:133,cameras:74,stills:["home","entry","aerial","night","gold","grass","photo","walkout","post","chairs","end","opposite","overhead","upper","corner","goal","bench","pitch","detail","skywalk","stratus","turnstiles","cablering","highroad"],signature:{skywalk:"天际步道",stratus:"东侧观景廊",turnstiles:"入场闸机",cablering:"屋盖拉索",highroad:"高街门厅"}}};var di=globalThis.pgShell,on=document.body,zt=ce("scene"),Ts=ce("drawer"),As=ce("gallery"),wi=ce("content"),Mu=ce("dock"),bu=ce("poster"),J0=n=>document.querySelector(n),wa=(n,e)=>{try{return localStorage.getItem("grounds.2."+n)??e}catch{return e}},sc=(n,e)=>{try{localStorage.setItem("grounds.2."+n,e)}catch{}},rc=matchMedia("(prefers-reduced-motion: reduce)").matches,re=null,ie=null,xu=null,ht=null,gt="mci",_t=gr.mci,at="day",Ss=null,Ht=!1,xi=0,$0=0,Es=0,Mi="",yu=null,j0,Z0,ya,vt=!1,Ui="home",Ql=!1,zi=wa("quality","auto"),ac=wa("motion",rc?"0":"1")==="1",tc=wa("wind",rc?"0":"1")==="1",ba=wa("led",rc?"0":"1")==="1",ui=0,_a=null,vx=performance.now(),xx=0;["auto","low","high"].includes(zi)||(zi="auto");gc(ce("stage"));function Si(n,e=2250){clearTimeout(j0),ce("hint").textContent=n,ce("hint").classList.add("visible"),j0=setTimeout(()=>ce("hint").classList.remove("visible"),e)}function vr(n){clearTimeout(Z0);let e=ce("guidance");e.innerHTML=n?st("hand")+n:"",n&&(Z0=setTimeout(()=>e.innerHTML="",4400))}function xr(){vx=performance.now(),vr("")}var Su=()=>on.classList.contains("clean");function Kn(){on.classList.remove("clean")}function It(n=!0,e=!1){!di.active()||!Ht||!ie||ht?.active||ie.tween||(clearTimeout(ya),ya=setTimeout(()=>{if(!di.active()||!Ht||!ie||ht?.active)return;let t=Kl(gt,ie,at,ui,n);if(t!==location.hash)try{history[e?"pushState":"replaceState"](null,"",t)}catch{}},e?0:265))}function mt(){!di.active()||!Ht||!re||!ie||vt||document.hidden||(clearTimeout(Es),xi||(xi=requestAnimationFrame(yx)))}function K0(){let n=ie.id;return re.seating.pans.size>0&&(["chairs","clubSeat","fixing","bobbyRow","chairRun","haynesTimber","haynesPin","skySeat","skyRows","northLine","skylineRow"].includes(n)||n==="detail"&&_t.slug==="mci")&&Number.isInteger(re.data.spots[n]?.anchor)}function yx(n){if(xi=0,!di.active()||!Ht||!re||!ie||vt||document.hidden)return;let e=Math.min(.075,Math.max(.001,(n-$0)*.001));$0=n;let t=ht?.tick(n),i=Qn.tick(e),s=ie.tween;ie.update(n),!Mi&&tc&&(re.uniforms.clockTime.value=n*.001),Mi?re.water.last=0:(re.boards.advance(n),re.water.advance(n));let r=ie.seat&&!ie.standing&&!(ie.seat.flags&8)?ie.seat.index:ie.pan===ie.id&&K0()?re.data.spots[ie.id].anchor:-1,a=re.seating.fold(r,e,!ac);if(re.inMotion=!!(ie.tween||i||a),re.draw(),xx=n,!ht?.active&&!Su()&&gu(ie),s&&!ie.tween&&It(!1),re.inMotion&&(Es=setTimeout(mt,105)),ie.tween||i||a||ht?.active&&!ht.hold||!Mi&&re.water.running&&re.water.mist?.visible&&!ht?.hold)mt();else if(!Mi&&(re.boards.active&&ba||tc&&ie.eye.y<3.1)&&!ht?.hold){let o=ie.id==="grass"||ie.eye.y<1.95,l=re.quality==="low"?148:o?64:99;Es=setTimeout(mt,l)}}function ni(){if(!ie||ht?.active)return;let n=ie.id,e=ie.seat,t=re.data,i=e&&t.parts.get(e.id),s=n==="seat"?"seat":n==="home"?"home":ie.mode==="orbit"?"aerial":"cameras";Mu.querySelectorAll("button").forEach(h=>{let d=h.dataset.nav===s;h.classList.toggle("on",d),h.setAttribute("aria-pressed",d)});let r=_s(_t,n);ce("place").textContent=e?_n(_t,e.side):r[0];let a=e||t.locations[t.spots[n]?.anchor];ce("position").textContent=a?Ln(t.parts.get(a.id))+" 区 · "+a.row+" 排 "+a.no+" 座":r[1];let o=ce("modebar"),l="",c=(h,d,u,m="",v="")=>`<button data-action="${h}" aria-label="${u}" class="${v}">${st(d)}${m}</button>`;if(e)l=c("left","previous","左边的座位","","micro")+c("right","next","右边的座位","","micro")+c("forward","up","前一排","","micro")+c("back","down","后一排","","micro")+c("stand",ie.standing?"seat":"walk",ie.standing?"坐下":"站起",ie.standing?"坐下":"站起","pill"),e.limited&&(l+=c("sight","info","视线提示","","micro on"));else if(K0()){let h=ie.pan===n;l=c("fold",h?"up":"down",h?"收起座板":"放下座板",h?"收起座板":"放下座板","pill")+c("take","seat","坐到这个位置","坐到这里","pill")}else if(ie.mode==="orbit")l=c("aerial","orbit","环绕","环绕",n==="aerial"?"on":"")+c("overhead","map","俯视选座","俯视",n==="overhead"?"on":"")+c("roof","roof","显示或隐藏屋顶",re.roof?"隐藏屋顶":"显示屋顶");else if(n==="pitch")l='<button id="joystick" aria-label="拖动摇杆在球场上行走"><b>'+st("walk")+'</b></button><span class="walkTip">'+(re.compact?"拖动摇杆行走":"W A S D 行走")+"</span>";else if(pa.includes(n)||n==="dew"){let h=re.water;h.mode==="spray"?l=c("prevZone","previous","上一个喷灌区","","micro")+c("freeze",h.paused?"play":"pause",h.paused?"继续洒水":"定格水滴","第 "+(h.zone+1)+" 区","pill")+c("nextZone","next","下一个喷灌区","","micro"):l=c("waterOn","drop","开启洒水","开始洒水","pill"),l+=c("waterMode","tuning","设置草坪状态","草坪","pill")}else(bn(n)||["broadcast","led","ledTV","ledSteps","pixel"].includes(n))&&re.boards.title&&(l=c("prevAd","previous","上一条广告","","micro")+c("holdAd",re.boards.active?"pause":"play","暂停或播放广告",'<span id="adName">'+Rt(re.boards.title)+"</span>")+c("nextAd","next","下一条广告","","micro"));o.innerHTML=l,ce("joystick")&&Qn.joystick(ce("joystick")),n!=="home"&&vr(""),Qn.hide()}function Tu(){if(!ie?.opticalReturn)return;let n=ie.opticalReturn;ie.opticalReturn=null,ui=n.ev,at=n.time,re.uniforms.exposure.value=ui,re.setTime(at,n.instant),Nn()}function oc(n,e=!1){if(!ie||!Ht)return;Kt(),xr(),ht?.stop(),ie.stop();let t=ga(gt,n);t?(ie.opticalReturn??={ev:ui,time:at,instant:re.observation},ui=t.ev,at=t.time,re.uniforms.exposure.value=ui,re.setTime(at),Nn()):Tu(),n==="spray"&&!re.observation&&at==="day"&&wu("gold"),gt==="mci"&&bn(n)&&wu(bn(n)),ie.go(n,e),ni(),ie.mode==="orbit"&&vr(""),It(!1)}function _u(n){!n||!ie||(Kt(),xr(),ht?.stop(),ie.stop(),Tu(),ie.standing=!1,ie.sit(n),ni(),n.limited&135&&Si(Zl(n)),It(!1))}function xa(n,e){ie?.seat&&(ie.stop(),ie.changePlace(n,e)||Si(e?"已到这一分区的边界":"这一侧是过道",1270),It(!1))}function bx(){di.active()&&(Mi?Kt():ht?.active?ht.stop():Su()?Kn():ie?.seat&&oc("home"))}var Qn=W0(zt,{nav:()=>Ht&&di.active()?ie:null,tour:()=>ht,clean:Su,show:Kn,escape:bx,record:It,go:oc,draw:mt,touch:xr,change:xa,seat:_u,modal:()=>!!Mi||!di.active(),isBusy:()=>!!Mi||!!ht?.active||!Ht});function Au(n){for(let e of["top","foot","zoom","modebar","scene","restore","tourTransport"])ce(e).inert=!!n;if(n)yu??=document.activeElement,Qn.clear(),vr("");else{let e=yu;yu=null,e?.isConnected&&e!==on&&e.focus({preventScroll:!0}),mt()}}function Kt(){if(Mi){_a?.(),_a=null,Ts.hidden=!0,As.hidden=!0,ce("curtain").hidden=!0,ce("find").blur(),Mi="",wi.innerHTML="";for(let n of document.querySelectorAll("[aria-expanded=true]"))n.setAttribute("aria-expanded","false");Au(!1)}}function es(n,e,t,i,s=!1){_a?.(),_a=null,xr(),ht?.stop(),Au(!0),Mi=n,ce("eyebrow").textContent=t,ce("drawerTitle").textContent=e,Ts.classList.toggle("left",s),Ts.dataset.kind=n,wi.innerHTML=i,wi.scrollTop=0,gc(wi),ce("curtain").hidden=!1,As.hidden=!0,Ts.hidden=!1,Ts.querySelector(".heading button").focus({preventScroll:!0}),document.querySelector('[data-nav="'+n+'"]')?.setAttribute("aria-expanded","true")}function Nn(){document.title=_t.title+" · "+_t.club+" | 英超主场 2026/27",ce("name").textContent=_t.name,ce("badge").src=fu(gt),ce("badge").alt=_t.club+"队徽",ce("byline").innerHTML=Rt(_t.club)+"<b></b>"+Rt(_t.title),ce("light").querySelector("span").textContent=Ht&&re?.observation?ss(re.observation.minutes):wn[at][0],Mr(ce("light").firstElementChild,wn[at][2]),ce("light").firstElementChild.style.color=wn[at][3]}function Eu(n="home"){let e=Ms(gt,n);Ui=n,bu.style.backgroundImage='url("'+e+'")',bu.style.opacity=1}function lc(n="home"){Ht=!0,vt=!0,on.classList.remove("loading"),on.classList.add("flat"),Eu(n),ce("staticInfo").hidden=!1,ce("staticInfo").innerHTML='模型图片模式 · <button data-action="album">看完整图集</button><button data-action="retry">重试三维</button>';for(let e of Mu.querySelectorAll("[data-nav]"))e.disabled=["seat","tour"].includes(e.dataset.nav),e.classList.toggle("on",e.dataset.nav===n);ce("saveView").disabled=ce("share").disabled=!0}function va(n){let e=Math.round(100*Math.min(1,n))+"%";ce("progress").firstElementChild.style.width=e,ce("pg-pct").textContent=e,ce("progressLabel").textContent=n<.42?"正在进入"+_t.title:n<.69?"正在加载看台与草地":n<.9?"正在展开球场材质":"正在计算光线"}async function Q0(n){try{await n.setQuality(zi),!n.disposed&&n===re&&(mt(),zi==="high"&&Si("高清材质已就绪"))}catch{n.disposed||Si("高清材质读取失败，当前使用标准材质")}}async function cc(n,e=!1){let t=gt;Ss&&Ss.abort(),Ss=new AbortController;let{signal:i}=Ss;Kt(),Kn(),ht?.stop(),Qn.clear(),Ht=!1,vt=!1,clearTimeout(ya),clearTimeout(Es),xi&&(cancelAnimationFrame(xi),xi=0),gt=n.slug,_t=gr[gt],at=n.time||"day",ui=n.ev||0,ce("staticInfo").hidden=!0,on.classList.remove("flat"),on.classList.add("loading"),ce("saveView").disabled=ce("share").disabled=!1;for(let s of Mu.querySelectorAll("[data-nav]"))s.disabled=!1;ce("viewWhileLoading").href="#album/"+gt+"/"+(at==="night"||at==="gold"?at:_t.stills.includes(n.id)?n.id:"home"),va(.03),Eu(at==="night"?"night":at==="gold"?"gold":"home"),Nn(),re&&re.destroy(),t!==gt&&A0(t),re=ie=ht=null;try{await dr(),i.throwIfAborted(),xu??=iu(zt);let s=0,r=0,a=()=>{i.aborted||va(.035+s*.974+r*.224)},[o,l]=await Promise.all([C0(gt,_t,h=>{s=h,a()},i),nu(gt,xu,i,h=>{r=h,a()})]);i.throwIfAborted(),va(.9),await dr(),i.throwIfAborted();let c=await U0(zt,o,h=>{i.aborted||va(h)},xu,i,zi,at,n.instant,l);if(i.aborted){c.destroy();return}if(re=c,_t=o.club,at=c.timeOfDay,c.boards.active=!!c.boards.title&&ba,c.boards.onchange=h=>{ce("adName")&&(ce("adName").textContent=h)},c.uniforms.exposure.value=ui,ie=new $l(re,()=>{Ht&&ni()},mt),ie.reduced=!ac,vu(ie,n),mu(ce("mini"),o),ht=new Jl(ie,mt,()=>{ni(),It()}),re.boards.advance(performance.now()),re.draw(),va(1),await dr(),i.aborted)return;Ht=!0,di.seen(gt),Nn(),ni(),gu(ie),mt(),on.classList.remove("loading"),bu.style.opacity=0,It(!!n.view?.[2],e),zi==="high"&&Q0(c),!wa("guided","")&&ie.id==="home"&&(vr(re.compact?"滑动环顾，双指缩放，轻点座椅入座":"拖动环顾，滚轮缩放，点选座椅入座"),sc("guided","1"))}catch{if(i.aborted)return;Ss.abort(),re&&re.destroy(),re=ie=ht=null,lc(n.id!=="home"&&_t.stills.includes(n.id)?n.id:at==="night"||at==="gold"?at:"home"),Si("三维场景暂时无法打开，可以浏览预渲染机位",4600)}}function hc(){let n=ce("find").value.trim().toLocaleLowerCase().split(/\s+/),e=Object.values(gr).filter(i=>{let s=[i.name,i.title,i.slug,i.english,i.club,i.city,uu[i.slug]].join(" ").toLocaleLowerCase();return n.every(r=>s.includes(r))}),t=ce("order").value;e.sort((i,s)=>(t==="size"?s.cap-i.cap:t==="city"?i.city.localeCompare(s.city,"zh-CN"):0)||i.english.localeCompare(s.english,"en")),J0("#galleryTitle span").textContent=e.length===20?"20 座球场":e.length+" / "+Object.keys(gr).length,ce("shelfBody").innerHTML=e.map(i=>`<button class="cover${gt===i.slug?" selected":""}" data-slug="${i.slug}" aria-current="${gt===i.slug}" aria-label="${Rt(i.club+" "+i.title)}">
 <div class="thumb"><img src="${Ms(i.slug,"card")}" alt="" decoding="async" loading="lazy">${gt===i.slug?"<span>"+st("check")+"当前球场</span>":""}<em>${ws(i.cap)} 席</em></div>
 <div class="coverName"><img src="${fu(i.slug)}" width="40" height="40" alt=""><div><strong>${Rt(i.club)}</strong><small>${Rt(i.title)}</small></div>${st("next")}</div></button>`).join("")||`<div class="empty">${st("search")}<p>没有匹配的球场</p><button data-action="clear">清空搜索</button></div>`}function _x(){xr(),ht?.stop(),Kn(),Au(!0),Mi="gallery",ce("curtain").hidden=!0,Ts.hidden=!0,As.hidden=!1,ce("find").value="",hc(),As.scrollTop=0,ce("closeGallery").focus({preventScroll:!0})}function wx(){let n=_t.stills||["home","entry","aerial","night","gold","grass"],e=vt?n:Object.keys(re.data.spots),t=Object.values(du).flat(),i=e.filter(w=>!t.includes(w)),s=vt?{预渲染机位:e}:{本场特色:i,...du},r=Object.entries(s).map(([w,M])=>[w,M.filter(x=>e.includes(x))]).filter(([,w])=>w.length),o=["photo",Object.keys(_t.signature)[0],"home","pitch","walkout","aerial","grass","goal","entry","detail","corner","chairs","overhead","end","opposite","bench","upper","post","spiral","gallery"].filter(w=>n.includes(w)&&e.includes(w)),l=vt?[]:o.slice(0,6),c={看台与座椅:"看台座椅",球场内景:"场内",场地细节:"场边",建筑与街区:"建筑街区",屏幕与设备:"屏幕",英超比赛日:"比赛日"},h=w=>w==="night"||w==="gold"?wn[w]:_s(_t,w);function d(w,M=!1){let[x,g,_]=h(w),R=(vt?Ui:ie.id)===w;return`<button class="cam${R?" active":""}${M?" shotCard":""}" data-shot="${w}" aria-pressed="${R}">
    ${M?'<img width="144" height="76" src="'+Ms(gt,w)+'" alt="" loading="lazy" decoding="async">':st(_)}
    <span><strong>${Rt(x)}</strong><small>${Rt(g)}</small></span></button>`}let u=["全部",...r.map(([w])=>w)],m="全部",v=`<div class="shotControls">
  <label>${st("search")}<input type="search" autocomplete="off" id="shotQuery" aria-label="搜索机位" placeholder="${vt?"搜索照片":"搜索机位，如草叶、包厢、球门"}"></label>
  ${vt?"":`<div id="shotTabs" role="group" aria-label="机位分类">${u.map(w=>`<button data-category="${w}" aria-pressed="${m===w}">${c[w]||w}</button>`).join("")}</div>`}</div>`;es("cameras",vt?"浏览模型照片":"选择机位",e.length+" VIEWS",v+'<div id="shotList"></div>',!0);let b=ce("shotQuery"),p=ce("shotList");function f(){let w=b.value.trim().toLocaleLowerCase(),M=!w&&m==="全部"?l:[],x=new Set(M),g=[];M.length&&g.push('<div class="cameras heroShots">'+M.map(_=>d(_,!0)).join("")+"</div>");for(let[_,R]of r){if(m!=="全部"&&_!==m)continue;let A=R.filter(I=>!x.has(I)&&[...h(I).slice(0,2),I,_].join(" ").toLocaleLowerCase().includes(w));A.length&&(A.forEach(I=>x.add(I)),g.push(`<h3>${_}<span>${A.length}</span></h3><div class="cameras">${A.map(I=>d(I,vt)).join("")}</div>`))}p.innerHTML=g.join("")||'<div class="noShot">没有匹配的机位<button id="allShots">查看全部</button></div>',ce("eyebrow").textContent=x.size+" VIEWS",wi.scrollTop=0}function y(w){m=w,b.value="";for(let M of wi.querySelectorAll("[data-category]"))M.setAttribute("aria-pressed",String(M.dataset.category===w));f()}b.oninput=()=>{if(m!=="全部"){let w=b.value;y("全部"),b.value=w}f()},b.onkeydown=w=>{w.key==="Enter"&&!w.isComposing&&p.querySelector("[data-shot]")?.click()},p.onclick=w=>{w.target.id==="allShots"&&y("全部")};let S=ce("shotTabs");S&&(S.onclick=w=>{let M=w.target.closest("[data-category]");if(!M)return;y(M.dataset.category);let x=M.getBoundingClientRect().left-S.getBoundingClientRect().left;S.scrollBy({left:x-S.clientWidth/2+M.clientWidth/2,behavior:rc?"instant":"smooth"})},S.addEventListener("wheel",w=>{if(Math.abs(w.deltaX)>Math.abs(w.deltaY))return;let M=S.scrollLeft;S.scrollLeft+=w.deltaY,M!==S.scrollLeft&&w.preventDefault()},{passive:!1})),f()}function Mx(){!Ht||vt||!re||(ie.stop(),ie.opticalReturn=null,es("dial","日照模拟","LOCAL TIME",Xu()),_a=Yu(re,(n,e)=>{let t=re.setTime(n.key,n,e);re.lastSolar=t,at=t.key,Nn(),mt(),e||It()}))}function Sx(){let n=re?.observation,e=!vt&&n?"calendar":vt?Ui==="gold"||Ui==="night"?Ui:"day":at;es("light","光线与时段","LIGHT",Object.entries(wn).filter(([t])=>!vt||["day","night","gold"].includes(t)).map(([t,[i,s,r,a]])=>`<button data-day="${t}" aria-pressed="${e===t}" class="choice${e===t?" active":""}"><i style="color:${a}">${st(r)}</i><span><strong>${i}</strong><small>${s}</small></span>${t===e?st("check"):""}</button>`).join("")+(vt?"":`<button class="choice${n?" active":""}" data-action="sundial"><i>${st("clock")}</i><span><strong>日照模拟</strong><small>${n?Aa(n):"选择日期与英国当地时间"}</small></span>${st("next")}</button><div class="adjust"><label for="exposure">曝光补偿</label><button data-action="clearEV" aria-label="重置曝光"><span id="evNumber">${ui.toFixed(1)}</span> EV</button></div><input aria-label="曝光补偿" type="range" id="exposure" min="-1" max="1" step=".1" value="${ui}">`)),vt||(ce("exposure").oninput=t=>ep(Number(t.target.value)))}function ep(n){ie&&(ie.opticalReturn=null),ui=n,re.uniforms.exposure.value=n,ce("evNumber").textContent=n.toFixed(1),ce("exposure").value=n,mt(),It()}function wu(n){if(ie&&(ie.opticalReturn=null),Kt(),at=n,vt){Nn(),Eu(n==="day"?"home":n);return}re.setTime(n),Nn(),mt(),It()}var ec=(n,e)=>`<a class="source" href="${Rt(e)}" target="_blank" rel="noopener noreferrer">${st("open")}${Rt(n)}</a>`;function Tx(){let n=_t,e=[[ws(n.cap),"公布容量 · 席"],[n.length+" × "+n.width,"草地尺寸 · 米"],[ws(n.sections),"模型分区"],[ws(n.cameras),"预设机位"]],t=`<img class="hero" src="${Ms(gt,"aerial")}" alt="${Rt(n.title)}的模型航拍"><p>${Rt(n.feature)}</p><p>${Rt(n.story)}</p>
 <div class="facts">${e.map(([i,s])=>`<span><strong>${i}</strong>${s}</span>`).join("")}</div>
 <p class="small">${Rt(n.english)} · ${Rt(n.city)} · 2026/27<br>这是一座可自由探索的三维重建。看台结构、座号、幕墙、广告内容和周边街区包含推算。入场和选票请向俱乐部核实。</p>
 <details><summary>建筑与场馆资料</summary>
 ${ec("英超官方手册 · "+n.english,n.reference)}${(n.sources||[]).map(([i,s])=>ec(i,s)).join("")}
 </details>
 <details><summary>影像制作与授权</summary><p class="small">独立制作的空场建筑研究。使用 Blender 与 Three.js，按公开建筑资料、场馆照片与地理数据建模。队徽、商标及名称归各自权利人所有。</p>
 <p class="small" lang="en">Contains OS data © Crown copyright and database right 2026. © Environment Agency copyright and/or database right 2022. All rights reserved.</p>${ec("Open Government Licence v3.0","https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/")}${ec("完整资料与开源许可","credits.txt")}</details>
 <button class="primary" data-action="browse">${st("grid")}浏览全部主场</button>`;es("about",n.title,n.club+" · "+n.city,t,!0)}function ic(n,e,t=!1){let i=re.water;if(i.set(n,e,t?0:i.seconds),ni(),mt(),It(),Mi==="settings"){let s=wi.scrollTop;nc(),wi.scrollTop=s,wi.querySelector(t?'[data-zone="'+i.zone+'"]':'[data-water="'+n+'"]')?.focus({preventScroll:!0})}}function Ax(n){let e=re?.water;if(!e?.supported)return"";let t=(i,s,r)=>'<div class="segmented">'+r.map(([a,o])=>"<button data-"+i+'="'+a+'" aria-pressed="'+(s===a)+'" class="'+(s===a?"active":"")+'">'+o+"</button>").join("")+"</div>";return"<h3>草坪状态</h3>"+t("water",e.mode,[["dry","干燥"],["spray","洒水"],["damp","湿润"]])+(e.mode==="spray"?"<h3>喷灌分区</h3>"+t("zone",e.zone,[[0,"一区"],[1,"二区"],[2,"三区"],[3,"四区"]])+n("freeze","定格水滴","暂停喷头转动和水滴运动",e.paused):"")}function nc(){let n=(t,i,s,r)=>`<label class="setting"><span>${i}<small>${s}</small></span><input data-setting="${t}" type="checkbox" role="switch"${r?" checked":""}></label>`,e=(t,i,s)=>`<button class="support" data-action="${t}">${st(i)}${s}${st("next")}</button>`;es("settings","浏览设置","SETTINGS",(vt?"":`<h3>画质</h3><div class="segmented">${[["low","流畅"],["auto","自适应"],["high","高清"]].map(([t,i])=>`<button data-level="${t}" aria-pressed="${zi===t}" class="${zi===t?"active":""}">${i}</button>`).join("")}</div>
 <p class="small">高清模式加载高分辨率纹理与更细的阴影。手机发热时可切换到流畅模式。</p>
 ${Ax(n)}
 ${n("motion","镜头过渡","入座时平滑移动，导览时镜头缓慢推进",ac)}
 ${n("wind","草叶随风摆动","在贴地机位观察草叶",tc)}
 ${V0(re,n)}
 <div class="setting"><button data-action="photo">${st("camera")}保存照片</button><button data-action="share">${st("share")}分享视角</button></div>
 <div class="setting"><button data-action="hide">${st("hide")}隐藏界面</button><button data-action="full">${st("full")}全屏浏览</button></div>`)+e("album","album","球场图集")+e("saved","heart","我的收藏")+e("help","hand","操作说明")+e("about","info","关于"+_t.title)+e("browse","grid","切换球场"))}function Ex(){es("help","操作说明","CONTROLS",`<p>拖动屏幕就能环顾四周。想看某个位置的视野，打开选座图，或直接点画面中的座椅。</p>
 <p>在「光线与时段」里选「日照模拟」，可以用英国当地时间看屋顶的影子怎样移过草皮。点日出、正午或日落可以直接跳到相应的时间。</p>
 <p>在「机位」里找到「赛前洒水」，能近看水滴、喷头和湿草。在「浏览设置」里切换草坪状态或分区，选「干燥」可收起喷头。</p>
 <p>在「机位」中选择「中圈」，用摇杆或键盘在草地上行走。点「鸟瞰」后可以隐藏屋顶，从上方挑选看台。</p><hr>
 ${[["拖动 / 单指滑动","环顾四周"],["滚轮 / 双指缩放","拉近或拉远"],["点击座椅","从此座位观赛"],["方向键","环顾或切换相邻座位"],["右键拖动 / 双指平移","鸟瞰时移动中心"],["W A S D","走入草地，按住 Shift 加速"],["1 2 3 4 5","切换底部五项功能"],["G / L","选择球场或光线"],["P / H","保存照片或隐藏界面"],["R / Esc","复位或退出当前模式"]].map(([e,t])=>`<div class="legend"><kbd>${e}</kbd><span>${t}</span></div>`).join("")}
 <button class="primary" data-action="close">知道了</button>`)}function Cx(){if(!ie||!Ht||vt)return;Kt(),ht?.stop(),ie.stop(),ie.update(performance.now());let n=Kl(gt,ie,at,ui),e=ie.seat?Ln(re.data.parts.get(ie.seat.id))+" 区 · "+ie.seat.row+" 排 "+ie.seat.no+" 座":_s(_t,ie.id)[0],t;try{re.draw();let i=document.createElement("canvas"),s=i.getContext("2d"),r=i.width=466,a=i.height=260,o=Math.max(r/zt.width,a/zt.height);s.drawImage(zt,(r-o*zt.width)*.5,(a-o*zt.height)*.5,zt.width*o,zt.height*o),t=i.toDataURL("image/jpeg",.801)}catch{}It(),Si(di.savePosition({hash:n,snap:t,name:e,light:re.observation?Aa(re.observation):wn[at][0]})),mt()}function Rx(){if(!ie)return;ie.stop(),ie.update(performance.now()),It();let n=Kl(gt,ie,at,ui),e=vi?globalThis.PG_PUBLIC_URL||"":location.href.split("#")[0],t=e+n,i=ie.seat?Ln(re.data.parts.get(ie.seat.id))+" 区 · "+ie.seat.row+" 排 "+ie.seat.no+" 座":_s(_t,ie.id)[0];es("share","分享此视角","SHARE VIEW",`<p>${Rt(_t.title)} · ${Rt(i)} · ${re.observation?Aa(re.observation):wn[at][0]}</p><p class="small">${e?"朋友打开链接会直接来到这个位置，保留朝向、缩放和光线。":"复制这段视角代码，接收者可在离线网页网址末尾粘贴。"}</p>
 <input id="shareUrl" aria-label="分享链接" readonly value="${Rt(t)}"><button class="primary" data-action="copy">${st("copy")}${e?"复制链接":"复制视角代码"}</button><button class="support" data-action="saveView">${st("notebook")}收藏此视角${st("next")}</button><button class="support" data-action="saved">${st("heart")}我的收藏${st("next")}</button>${navigator.share&&e?'<button class="support" data-action="send">'+st("share")+"系统分享"+st("next")+"</button>":""}`),ce("shareUrl").onclick=s=>s.target.select()}async function Ix(){let n=ce("shareUrl"),e=n.value,t=!1;try{await navigator.clipboard.writeText(e),t=!0}catch{n.focus(),n.select();try{t=document.execCommand("copy")}catch{}}t?(Kt(),Si("已复制此视角")):(n.focus(),n.select(),Si("链接已选中，可手动复制"))}function Px(){if(!Ht)return;Kt(),Qn.hide();let n=r=>{let a=document.createElement("a");a.download=_t.name.replace(/[\/:]/g,"")+" - "+(vt?Ui:ie.id)+" - "+at+(vt&&Ms(gt,Ui).split("?")[0].endsWith(".webp")?".webp":".jpg"),a.href=r,document.body.appendChild(a),a.click(),a.remove()};if(vt){n(Ms(gt,Ui));return}ie.stop(),ie.update(performance.now());let e=re,t=ie.id,i=e.renderer.getPixelRatio(),s=Math.min(3.2,Math.max(i,2560/Math.max(zt.clientWidth,zt.clientHeight)),Math.sqrt(87e5/(zt.clientWidth*zt.clientHeight)));try{e.renderer.setPixelRatio(s),e.draw();let r=zt.width,a=zt.height,o=zt.toDataURL("image/jpeg",.966);if(o.length<300)throw Error("Frame");n(o),Si("已生成照片 · "+r+" × "+a)}catch{Si("照片生成失败，请尝试切换画质")}finally{e.renderer.setPixelRatio(i),mt()}}async function Dx(){Kt();try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();else throw Error("Unsupported")}catch{on.classList.add("clean"),Si("已隐藏界面，轻点画面即可恢复")}}function Lx(n){if(n==="close")return Kt();if(n==="saveView")return Cx();if(n==="atlas"||n==="saved"||n==="portal"||n==="portalBack")return di.jump(n==="atlas"?"#map/"+gt:n==="saved"?"#saved":"#home");if(n==="clear"){ce("find").value="",hc(),ce("find").focus();return}if(n==="browse")return _x();if(n==="about")return Tx();if(n==="help")return Ex();if(n==="album")return di.jump("#album/"+gt+"/"+(vt?Ui:_t.stills.includes(ie?.id)?ie.id:"home"));if(n==="retry")return cc({slug:gt,id:["gold","night"].includes(Ui)?"home":Ui,time:["gold","night"].includes(Ui)?Ui:at});if(n==="settings")return nc();if(n==="photo")return Px();if(n==="full")return Dx();if(n==="cameras")return wx();if(n==="light")return Sx();if(n==="sundial")return Mx();if(vt){n==="hide"&&on.classList.add("clean"),n==="restore"&&Kn(),["home","aerial"].includes(n)&&lc(n);return}if(!(!Ht||!ie))switch(xr(),n){case"waterMode":nc();break;case"waterOn":ic("spray",0,!0);break;case"freeze":re.water.paused=!re.water.paused,re.water.last=0,mt(),ni(),It();break;case"prevZone":case"nextZone":ic("spray",(re.water.zone+(n==="nextZone"?1:3))%4,!0);break;case"seat":X0(re.data,ie,es,_u);break;case"fold":ie.pan=ie.pan===ie.id?null:ie.id,ni(),mt(),It(!1);break;case"take":_u(re.data.locations[re.data.spots[ie.id]?.anchor]);break;case"stand":{ie.stop();let e=ie.seat,t=ie.pose();if(!e)break;ie.standing=!ie.standing,ie.sit(e,!0),ie.az=t.az,ie.tilt=t.tilt,ie.fov=t.fov,ni(),mt(),It();break}case"sight":Si(Zl(ie.seat),4100);break;case"left":xa(-1,0);break;case"right":xa(1,0);break;case"forward":xa(0,-1);break;case"back":xa(0,1);break;case"home":case"aerial":case"overhead":oc(n);break;case"roof":re.setRoof(!re.roof),mt(),ni(),It();break;case"prevAd":case"nextAd":re.boards.change(n==="prevAd"?-1:1),mt(),ni();break;case"holdAd":re.boards.active=!re.boards.active,ba=re.boards.active,sc("led",+ba),mt(),ni();break;case"tour":Kt(),Kn(),Tu(),ht.start();break;case"plus":case"minus":ie.zoom(n==="plus"?-.186:.186),It();break;case"reset":ie.reset(),It(!1);break;case"clearEV":ep(0);break;case"hide":Kt(),on.classList.add("clean"),Qn.hide(),ce("restore").focus({preventScroll:!0});break;case"restore":Kn(),zt.focus({preventScroll:!0});break;case"copy":Ix();break;case"share":Rx();break;case"send":navigator.share({title:_t.title+" · 英超主场",url:ce("shareUrl").value}).catch(()=>{});break}}ce("find").addEventListener("input",hc);ce("find").addEventListener("keydown",n=>{n.key==="Enter"&&J0("#shelfBody [data-slug]")?.click()});ce("order").addEventListener("change",hc);ce("curtain").onclick=Kt;As.addEventListener("click",n=>{n.target===As&&Kt()});ce("stage").addEventListener("click",n=>{if(!di.active())return;let e=n.target.closest("button");if(!e||e.disabled)return;let t=e.dataset;if(t.slug){if(t.slug===gt&&!vt){Kt();return}cc({slug:t.slug,id:"home",time:at,ev:ui,instant:re?.observation},!0);return}if(t.shot){Kt(),vt?lc(t.shot):oc(t.shot);return}if(t.day)return wu(t.day);if(t.media){ma(re,t.media),mt(),ni(),It();let s=wi.scrollTop;nc(),wi.scrollTop=s,wi.querySelector('[data-media="'+t.media+'"]')?.focus({preventScroll:!0});return}if(t.water)return ic(t.water,re.water.zone);if(t.zone!=null)return ic("spray",+t.zone,!0);if(t.level){zi=t.level,sc("quality",zi);for(let s of wi.querySelectorAll("[data-level]")){let r=s.dataset.level===zi;s.classList.toggle("active",r),s.setAttribute("aria-pressed",r)}zi==="high"&&!re.enhanced&&Si("正在加载高清材质"),Q0(re);return}if(ce("tourTransport").contains(e))return;let i={location:"seat",closeGallery:"close",team:"about",tune:"settings"}[e.id]||e.id;Lx(t.action||t.nav||i)});wi.addEventListener("change",n=>{let e=n.target.dataset.setting;if(!e)return;let t=n.target.checked;if(e==="practice"){pr(re,t),mt(),ni(),It();return}if(e==="pinAd"){re.boards.lock(t),mt(),ni(),It();return}if(e==="tv"){re.wall.active=t,re.wall.key="",mt(),It();return}if(e==="freeze"){re.water.paused=t,re.water.last=0,ni(),mt(),It();return}e==="wind"&&(tc=t),e==="led"&&(ba=t,re.boards.active=t),e==="motion"&&(ac=t,ie.reduced=!t),sc(e,+t),mt()});document.addEventListener("keydown",n=>{if(n.key==="Tab"&&Mi){let t=[...(Mi==="gallery"?As:Ts).querySelectorAll("button:not([disabled]),select,input,a[href],summary")].filter(i=>i.getClientRects().length);if(!t.length)return;n.shiftKey&&document.activeElement===t[0]?(n.preventDefault(),t.at(-1).focus()):!n.shiftKey&&document.activeElement===t.at(-1)&&(n.preventDefault(),t[0].focus())}});document.addEventListener("fullscreenchange",()=>Mr(ce("full"),document.fullscreenElement?"exit":"full"));function Nx(){if(!di.active()||!re||!ie||!Ht)return;let n=re.camera.aspect<1,e=ie.preset(ie.id).fov;re.size(),!ie.seat&&n!==re.camera.aspect<1&&Math.abs(ie.fov-e)<.08&&!ht?.active&&ie.go(ie.id,!0,!1),mt()}new ResizeObserver(Nx).observe(zt);document.addEventListener("visibilitychange",()=>{re?.water&&(re.water.last=0),document.hidden?(xi&&cancelAnimationFrame(xi),xi=0,clearTimeout(Es),Ql=ht?.active&&!ht.hold,Ql&&ht.toggle()):(Ql&&ht?.active&&ht.toggle(),Ql=!1,mt())});zt.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ss?.abort(),ht?.stop(),Ht=!1,xi&&cancelAnimationFrame(xi),xi=0,Si("显存不足，正在切换到照片浏览"),lc()});zt.addEventListener("webglcontextrestored",()=>{zi="low",di.active()&&cc({slug:gt,time:at,id:"home"})});function Fx(){let n=Y0(gr);if(!Ht||n.slug!==gt||vt)return cc(n);Kt(),ht.stop(),ie.stop(),ui=n.ev,re.uniforms.exposure.value=ui,(at!==n.time||wr(n.instant)!==wr(re.observation))&&(re.setTime(n.time,n.instant),at=re.timeOfDay,Nn()),re.size(),Nn(),vu(ie,n),ni(),mt(),di.seen(gt)}function kx(){clearTimeout(ya),clearTimeout(Es),Kt(),ht?.stop(),Qn.clear(),Kn(),vr(""),Ht||Ss?.abort(),clearTimeout(ya),clearTimeout(Es),xi&&(cancelAnimationFrame(xi),xi=0),re?.water&&(re.water.last=0),re?.boards&&(re.boards.last=0)}di.connect({start:Fx,pause:kx});})();
