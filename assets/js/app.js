(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  function reveal(){
    var els=$$(".r");
    if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }

  function header(){
    var h=$(".hd");
    if(!h) return;
    var on=function(){h.classList.toggle("scrolled",window.scrollY>20)};
    on(); addEventListener("scroll",on,{passive:true});
  }

  function menu(){
    var b=$(".bg"), m=$(".mnav");
    if(!b||!m) return;
    b.addEventListener("click",function(){
      var open=m.classList.toggle("on");
      b.setAttribute("aria-expanded",open?"true":"false");
      document.body.style.overflow=open?"hidden":"";
    });
    $$("a",m).forEach(function(a){a.addEventListener("click",function(){m.classList.remove("on");document.body.style.overflow=""})});
  }

  function forms(){
    $$("form[data-wa]").forEach(function(f){
      f.addEventListener("submit",function(e){
        e.preventDefault();
        var num=f.getAttribute("data-wa");
        var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
        var lines=["Заявка с сайта — прокол под дорогой (ГНБ), ммм.бел"];
        if(val("name")) lines.push("Имя: "+val("name"));
        if(val("phone")) lines.push("Телефон: "+val("phone"));
        if(val("what")) lines.push("Коммуникация: "+val("what"));
        if(val("len")) lines.push("Длина прокола: "+val("len"));
        if(val("place")) lines.push("Где объект: "+val("place"));
        if(val("msg")) lines.push("Комментарий: "+val("msg"));
        var url="https://wa.me/"+num+"?text="+encodeURIComponent(lines.join("\n"));
        window.open(url,"_blank","noopener");
        var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
      });
    });
  }


  function stages(){
    var svg=$("#cutSvg");
    if(!svg) return;
    var cap=$("#cutCap");
    var texts={
      "1":"Пилотная скважина: буровая головка идёт под дорогой по заданной траектории, машина стоит сбоку — асфальт не трогаем.",
      "2":"Расширение: обратным ходом расширитель увеличивает скважину до нужного диаметра под трубу или кабель.",
      "3":"Протаскивание: труба или кабель затягивается в готовую скважину. Дорога всё это время остаётся целой."
    };
    $$(".cut__tabs button").forEach(function(b){
      b.addEventListener("click",function(){
        $$(".cut__tabs button").forEach(function(x){x.classList.remove("on")});
        b.classList.add("on");
        var st=b.getAttribute("data-s");
        svg.setAttribute("data-stage",st);
        if(cap) cap.textContent=texts[st]||"";
      });
    });
  }

  function anchors(){
    $$('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(e){
        var id=a.getAttribute("href");
        if(id.length<2) return;
        var t=document.getElementById(id.slice(1));
        if(!t) return;
        e.preventDefault();
        t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      });
    });
  }

  function nav(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a").forEach(function(a){
      var href=a.getAttribute("href");
      if(href===here) a.classList.add("on");
    });
  }

  document.addEventListener("DOMContentLoaded",function(){
    reveal();header();menu();forms();anchors();nav();stages();
  });
})();
