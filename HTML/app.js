(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){
    var o=m.classList.toggle('open');
    b.setAttribute('aria-expanded',o);
  });
  var chips=[].slice.call(document.querySelectorAll('.chip')),items=[].slice.call(document.querySelectorAll('[data-k]'));
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.dataset.f;
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
    items.forEach(function(it){it.hidden=!(f==='all'||it.dataset.k.split(' ').indexOf(f)>-1)});
  })});
  /* ===== Form -> Google Sheets ===== */
  var WA_NUMBER='6282307065885';
  var SHEET_URL='https://script.google.com/macros/s/AKfycbzrLxFr_2XTXyLg9baKAvieeh-tuZAB4p8r3HQX87A4THOtmAeVIRu3tLuwp0ZDfHK66w/exec';
  var st=document.createElement('style');
  st.textContent='.fnote{margin-top:14px;padding:12px 16px;border-radius:14px;font-weight:600;font-size:.95rem}.fnote.ok{background:#e3f5dc;color:#1f5d12}.fnote.err{background:#fde0dc;color:#8a1d10}.fnote a{color:inherit;text-decoration:underline}';
  document.head.appendChild(st);
  function waLink(f){
    var t=f.dataset.wa+'\n'+[].slice.call(f.elements).filter(function(x){return x.name&&x.name.charAt(0)!=='_'}).map(function(x){return x.name+': '+x.value}).join('\n');
    return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t);
  }
  [].slice.call(document.querySelectorAll('form[data-wa]')).forEach(function(f){
    var note=document.createElement('div');note.className='fnote';note.setAttribute('role','status');note.hidden=true;f.appendChild(note);
    var hp=document.createElement('input');hp.type='text';hp.name='_hp';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;opacity:0';f.appendChild(hp);
    function show(cls,html){note.className='fnote '+cls;note.innerHTML=html;note.hidden=false}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(SHEET_URL.indexOf('PASTE_')===0){window.open(waLink(f),'_blank');return} // cadangan: belum disetel
      var btn=f.querySelector('button[type=submit]'),label=btn.textContent;
      btn.disabled=true;btn.textContent='Mengirim...';note.hidden=true;
      var data=new URLSearchParams(new FormData(f));
      data.append('_tab',f.dataset.tab||'Kontak');
      var link=waLink(f);
      fetch(SHEET_URL,{method:'POST',mode:'no-cors',body:data}).then(function(){
        var kontak=(f.dataset.tab||'Kontak')==='Kontak';
        show('ok','Terima kasih, pesan kamu sudah terkirim!'+(kontak?' Mau balasan lebih cepat? <a href="'+link+'" target="_blank" rel="noopener">Lanjut chat WhatsApp</a>':''));
        f.reset();
      }).catch(function(){
        show('err','Gagal mengirim. Periksa koneksi internet lalu coba lagi, atau <a href="'+link+'" target="_blank" rel="noopener">kirim lewat WhatsApp</a>.');
      }).then(function(){btn.disabled=false;btn.textContent=label});
    });
  });
})();

/* Tutup menu HP saat tap di luar atau tekan Esc */
(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  if(!b||!m)return;
  function close(){m.classList.remove('open');b.setAttribute('aria-expanded','false')}
  document.addEventListener('click',function(e){if(m.classList.contains('open')&&!m.contains(e.target)&&!b.contains(e.target))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
