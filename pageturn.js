/* 雙螢幕展開轉場：離開頁面時把右半邊複製成獨立圖層，與左半邊一起向外打開 */
(function(){
  if(!('onpageswap' in window)) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  addEventListener('pageswap',function(e){
    if(!e.viewTransition) return;
    try{
      var b=document.body, W=document.documentElement.clientWidth, H=innerHeight, sy=scrollY;
      var cs=getComputedStyle(b);
      var half=document.createElement('div');
      half.setAttribute('aria-hidden','true');
      half.style.cssText='position:fixed;top:0;left:'+(W/2)+'px;width:'+(W-W/2)+'px;height:'+H+'px;overflow:hidden;z-index:2147483647;pointer-events:none;view-transition-name:duo-right';
      var view=document.createElement('div');
      view.style.cssText='position:absolute;top:0;left:'+(-W/2)+'px;width:'+W+'px;height:'+H+'px;overflow:hidden;transform:translateZ(0);background:'+cs.background;
      var page=document.createElement('div');
      page.className=b.className;
      page.style.cssText='position:relative;margin:0;width:'+W+'px;top:'+(-sy)+'px;color:'+cs.color+';font:'+cs.font+';background:'+cs.background;
      var src=[].slice.call(b.children).filter(function(n){return n.tagName!=='SCRIPT'});
      src.forEach(function(n){page.appendChild(n.cloneNode(true))});
      page.querySelectorAll('iframe,video').forEach(function(f){var d=document.createElement('div');d.className=f.className;d.style.cssText='position:absolute;inset:0;background:#000';f.replaceWith(d)});
      var st=document.createElement('style');
      st.textContent='.duo-clone *{animation-delay:-60s!important;transition:none!important}';
      page.classList.add('duo-clone');
      view.appendChild(page); half.appendChild(view);
      var seamR=document.createElement('div');
      seamR.style.cssText='position:absolute;inset:0 auto 0 0;width:60px;background:linear-gradient(90deg,rgba(0,0,0,.35),transparent)';
      half.appendChild(seamR); half.appendChild(st);
      var seamL=document.createElement('div');
      seamL.setAttribute('aria-hidden','true');
      seamL.style.cssText='position:fixed;top:0;bottom:0;left:'+(W/2-60)+'px;width:60px;z-index:2147483646;pointer-events:none;background:linear-gradient(270deg,rgba(0,0,0,.35),transparent)';
      b.appendChild(seamL); b.appendChild(half);
      /* 讓 sticky / 捲動相關的元素停在目前看到的位置 */
      var flat=function(list){var a=[];list.forEach(function(n){a.push(n);a.push.apply(a,n.querySelectorAll('*'))});return a};
      var oo=flat(src), cc=flat([].slice.call(page.children));
      for(var i=0;i<oo.length&&i<cc.length;i++){
        if(getComputedStyle(oo[i]).position==='sticky'){
          cc[i].style.position='relative';cc[i].style.top='0px';
          cc[i].style.top=(oo[i].getBoundingClientRect().top-cc[i].getBoundingClientRect().top)+'px';
        }
        if(oo[i].scrollTop) cc[i].scrollTop=oo[i].scrollTop;
      }
    }catch(err){}
  });
})();
