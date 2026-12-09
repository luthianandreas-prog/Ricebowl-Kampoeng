(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){
    var o=m.classList.toggle('open');
    b.setAttribute('aria-expanded',o);
  });
  var chips=[].slice.call(document.querySelectorAll('.chip')),items=[].slice.call(document.querySelectorAll('.item[data-k]'));
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.dataset.f;
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
    items.forEach(function(it){it.hidden=!(f==='all'||it.dataset.k.split(' ').indexOf(f)>-1)});
  })});
})();
