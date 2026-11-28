(function(){
var D=document,B=D.body.dataset.base||"",PG=D.body.dataset.pg,SLUG=D.body.dataset.slug||"";
var L=["ru","en","zh"],cur="ru",cat="all";
var $=function(s){return D.querySelector(s)},$$=function(s){return D.querySelectorAll(s)};
function tr(k){return T[k][L.indexOf(cur)]}
function pv(a){return a[L.indexOf(cur)]}
function find(id){return P.filter(function(x){return x.id==id})[0]}
function pic(p){return '<img src="'+B+'assets/img/products/'+p.id+'.'+(IMGEXT[p.id]||"jpg")+'" alt="'+pv(p.n)+'" loading="lazy"'+(p.id=="pleated-membrane"?' style="object-fit:cover"':'')+'>'}
function cn(p){return tr(p.c=="f"?"c1":"c2")}
function cards(){
 var q=($("#q").value||"").toLowerCase(),h="",n=0;
 P.forEach(function(p){var ok=cat=="all"||(cat=="w"?p.w:p.c==cat);
  if(ok&&q&&(pv(p.n)+pv(p.d)+pv(p.k)).toLowerCase().indexOf(q)<0)ok=false;
  if(!ok)return;n++;
  h+='<a class="product card" href="'+B+'products/'+p.id+'/"><div class="ph">'+pic(p)+'</div><div class="body"><small><span>'+cn(p)+'</span><span>'+pv(p.k)+'</span></small><h3>'+pv(p.n)+'</h3><p>'+pv(p.d)+'</p></div></a>'});
 $("#cards").innerHTML=h;$("#cnt").textContent=n+" "+tr("shown");$("#empty").hidden=n>0;
 $$(".tabs button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.c==cat)})}
function detail(){
 var p=find(SLUG);if(!p){location.href=B+"products/";return}
 var rows=p.rows||[["pc",T[p.c=="f"?"c1":"c2"]],["pf",p.k]];
 var t=rows.map(function(r){return "<tr><td>"+tr(r[0])+"</td><td>"+pv(r[1])+"</td></tr>"}).join("");
 $("#detail").innerHTML='<p class="crumb"><a href="'+B+'products/">'+tr("back")+'</a></p><div class="ph" style="max-width:520px;margin-bottom:28px">'+pic(p)+'</div><h1>'+pv(p.n)+'</h1><p class="tag">'+cn(p)+' · '+pv(p.k)+'</p><p>'+pv(p.L||p.d)+'</p><table class="params">'+t+'</table>'+(p.note?'<p class="note">'+pv(p.note)+'</p>':'')+'<a class="btn" href="'+B+'contact/?item='+p.id+'">'+tr("rq")+'</a>'}
function setLang(l){cur=l;var i=L.indexOf(l);D.documentElement.lang=l;
 $$("[data-i18n]").forEach(function(e){e.textContent=T[e.dataset.i18n][i]});
 $$("[data-i18n-ph]").forEach(function(e){e.placeholder=T[e.dataset.i18nPh][i]});
 $$(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===l)});
 try{localStorage.setItem("lang",l)}catch(e){}
 var p=find(SLUG),k={home:"nh",about:"n1",products:"n2",contact:"n4"}[PG];
 D.title=(PG=="product"&&p?pv(p.n):T[k||"nh"][i])+" · Jing Yong Da LLP";
 if(PG=="products")cards();if(PG=="product")detail()}
$$(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
$$("nav a").forEach(function(a){if(a.dataset.r==(PG=="product"?"products":PG))a.setAttribute("aria-current","page")});
var qs=new URLSearchParams(location.search);
if(PG=="products"){var c=qs.get("cat");if(/^[few]$/.test(c))cat=c;
 $$(".tabs button").forEach(function(b){b.onclick=function(){cat=b.dataset.c;try{history.replaceState(null,"",cat=="all"?location.pathname:"?cat="+cat)}catch(e){}cards()}});
 $("#q").oninput=cards}
var s=null;try{s=localStorage.getItem("lang")}catch(e){}
if(!s){var nl=(navigator.language||"ru").slice(0,2);s=nl=="zh"?"zh":nl=="en"?"en":"ru"}
setLang(s);
if(PG=="contact"){
 var it=find(qs.get("item"));if(it){$("#int").value=it.c=="f"?"filter":"equipment";$("#msg").value=tr("rqm")+pv(it.n)+"\n"}
 var f=$("#f"),st=$("#st");
 f.onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(f));d.lang=cur;st.textContent="";
  if(ENDPOINT){fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;f.reset();st.textContent=tr("ok")}).catch(function(){st.textContent=tr("err")})}
  else{var b=["Name: "+d.name,"Company: "+d.company,"Email: "+d.email,"Phone: "+d.phone,"Interest: "+d.interest,"",d.msg].join("\n");location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Project inquiry")+"&body="+encodeURIComponent(b)}}}
})();
