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
  var WA_NUMBER=''; // isi nomor WhatsApp, contoh: '62812xxxxxxx'
  [].slice.call(document.querySelectorAll('form[data-wa]')).forEach(function(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var t=f.dataset.wa+'\n'+[].slice.call(f.elements).filter(function(x){return x.name}).map(function(x){return x.name+': '+x.value}).join('\n');
    window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t),'_blank');
  })});
})();
