"use client";

import { useEffect } from "react";

// Handles all animations: hero letters, marquee, typing code, network canvas,
// scroll reveal, tilt effects, counters and the theme toggle.
export default function Effects() {
  useEffect(() => {

  var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  // hero letters
  var k=0;["n1","n2"].forEach(function(id){var el=document.getElementById(id),t=el.textContent;el.textContent="";
    for(var i=0;i<t.length;i++){var s=document.createElement("span");s.className="ch";s.style.setProperty("--i",k++);s.textContent=t[i];el.appendChild(s);}});
  // name parallax
  var rws=[].slice.call(document.querySelectorAll(".hero h1 .row"));
  if(!rm&&matchMedia("(hover:hover)").matches)addEventListener("mousemove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;rws.forEach(function(r,i){var k=i?1:-1;r.style.translate=(x*18*k)+"px "+(y*8*k)+"px";});});
  // robot companion
  var bot=document.getElementById("bot");
  if(bot&&!rm&&matchMedia("(hover:hover)").matches){
    var eyes=bot.querySelector(".bot-eyes"),inn=bot.querySelector(".bot-in"),bx=innerWidth-130,by=innerHeight-150,tx=bx,ty=by,lx=bx,px=innerWidth/2,py=innerHeight/2,lm=performance.now();
    bot.style.transform="translate("+bx+"px,"+by+"px)";bot.classList.add("on","wave");
    addEventListener("mousemove",function(e){px=e.clientX;py=e.clientY;lm=performance.now();
      tx=e.clientX>innerWidth-120?e.clientX-96:e.clientX+26;ty=e.clientY>innerHeight-130?e.clientY-110:e.clientY+22;
      bot.classList.add("on");bot.classList.remove("wave");});
    addEventListener("mousedown",function(){bot.classList.add("jump");setTimeout(function(){bot.classList.remove("jump");},520);});
    document.addEventListener("mouseleave",function(){bot.classList.remove("on");});
    (function loop(t){
      bx+=(tx-bx)*.085;by+=(ty-by)*.085;var vx=bx-lx;lx=bx;
      bot.style.transform="translate("+bx.toFixed(1)+"px,"+by.toFixed(1)+"px)";
      inn.style.rotate=Math.max(-16,Math.min(16,vx*1.6))+"deg";
      var dx=px-(bx+38),dy=py-(by+27),d=Math.sqrt(dx*dx+dy*dy)||1,k=Math.min(1,d/200);
      eyes.setAttribute("transform","translate("+(dx/d*k*5).toFixed(2)+" "+(dy/d*k*3).toFixed(2)+")");
      if(t-lm>1800)bot.classList.add("wave");
      requestAnimationFrame(loop);})(performance.now());
  }
  // marquee
  var w=["C#","ASP.NET Core","React","Node.js","MongoDB","PostgreSQL","Docker","AWS","REST APIs","Shopify","Angular","TypeScript"],h="";
  for(var r=0;r<2;r++)w.forEach(function(x){h+="<span>"+x+"</span><span><em>/</em></span>";});
  document.getElementById("mq").innerHTML=h+h;
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.15});
  document.querySelectorAll(".rv").forEach(function(e){io.observe(e);});
  // timeline fill
  var tl=document.getElementById("tl"),fl=document.getElementById("fl");
  function upd(){var b=tl.getBoundingClientRect(),p=(innerHeight*.6-b.top)/b.height;fl.style.height=Math.max(0,Math.min(1,p))*b.height+"px";}
  addEventListener("scroll",upd,{passive:true});upd();
  // accordion
  document.querySelectorAll(".proj button").forEach(function(b){b.addEventListener("click",function(){
    var p=b.parentElement,o=p.classList.toggle("open");b.setAttribute("aria-expanded",o);});});
  // glow cursor + magnetic buttons
  var g=document.getElementById("glow"),tx=innerWidth/2,ty=innerHeight/3,cx=tx,cy=ty;
  if(!rm&&matchMedia("(hover:hover)").matches){
    addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;});
    (function loop(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;g.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(loop);})();
    document.querySelectorAll(".mag").forEach(function(m){
      m.addEventListener("mousemove",function(e){var r=m.getBoundingClientRect();m.style.transform="translate("+(e.clientX-r.left-r.width/2)*.25+"px,"+(e.clientY-r.top-r.height/2)*.35+"px)";});
      m.addEventListener("mouseleave",function(){m.style.transform="";});});
  }else g.style.display="none";
  // typing code
  var pre=document.getElementById("code"),txt="public async Task Sync() {\n  var stock = await retailPro.GetStock();\n  await shopify.UpdateInventory(stock);\n  log.Info(\"Inventory synced\");\n}",ci=0;
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function hl(s){return esc(s).replace(/\b(public|async|Task|var|await)\b/g,"<span class='k'>$1</span>").replace(/"[^"]*"/g,function(m){return "<span class='s'>"+m+"</span>";});}
  function typ(){ci++;pre.innerHTML=hl(txt.slice(0,ci))+"<i class='cur'></i>";if(ci<txt.length)setTimeout(typ,rm?0:42);else setTimeout(function(){ci=0;typ();},4200);}
  if(rm){pre.innerHTML=hl(txt);}else setTimeout(typ,1400);
  // network canvas
  var cv=document.getElementById("net"),cc=cv.getContext("2d"),P=[],W=0,H=0,mx=-999,my=-999;
  function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=[];var n=Math.min(80,Math.floor(W/16));for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5});}
  rs();addEventListener("resize",rs);
  addEventListener("mousemove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  function draw(){cc.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i],dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy);
      if(d<160){p.vx+=dx/d*.03;p.vy+=dy/d*.03;}
      p.vx*=.995;p.vy*=.995;p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      cc.fillStyle="rgba(192,192,192,.55)";cc.beginPath();cc.arc(p.x,p.y,1.6,0,6.3);cc.fill();
      for(var j=i+1;j<P.length;j++){var q=P[j],ex=p.x-q.x,ey=p.y-q.y,l=Math.sqrt(ex*ex+ey*ey);
        if(l<130){cc.strokeStyle="rgba(163,32,58,"+(1-l/130)*.7+")";cc.lineWidth=1;cc.beginPath();cc.moveTo(p.x,p.y);cc.lineTo(q.x,q.y);cc.stroke();}}}
    if(!rm)requestAnimationFrame(draw);}
  draw();
  // terminal tilt
  var tm=document.getElementById("term");
  if(!rm&&matchMedia("(hover:hover)").matches)addEventListener("mousemove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;tm.style.transform="rotateY("+x*-18+"deg) rotateX("+y*14+"deg)";});
  // scroll progress
  var pg=document.createElement("div");pg.id="pg";document.body.appendChild(pg);
  addEventListener("scroll",function(){pg.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+"%";},{passive:true});
  // count up
  document.querySelectorAll(".stat b").forEach(function(b){var to=parseInt(b.textContent),sf=b.textContent.replace(/[0-9]/g,""),o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(to*(1-Math.pow(1-k,3)))+sf;if(k<1)requestAnimationFrame(f);})(t0);}});if(!rm)o.observe(b);});
  // card spotlight and tilt
  document.querySelectorAll(".pc").forEach(function(c){
    c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");
      if(!rm)c.style.transform="perspective(900px) rotateY("+(x-.5)*7+"deg) rotateX("+(.5-y)*7+"deg) translateY(-6px)";});
    c.addEventListener("mouseleave",function(){c.style.transform="";});});
  // theme
  var root=document.documentElement,tb=document.getElementById("theme");
  tb.addEventListener("click",function(){
    var cur=root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:light)").matches?"light":"dark");
    root.setAttribute("data-theme",cur==="dark"?"light":"dark");});

  }, []);
  return null;
}
