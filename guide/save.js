(function(){
  var imgs=[].slice.call(document.querySelectorAll('main img')),n=imgs.length;
  var slug=location.pathname.split('/').filter(function(x){return x&&x!=='index.html'}).pop();
  var ua=navigator.userAgent||'';
  var android=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
  var inapp=/Instagram|FBAN|FBAV|; wv\)/i.test(ua);
  var box=document.createElement('div');box.className='save';
  var b=document.createElement('button'),p=document.createElement('p');b.type='button';
  box.appendChild(b);box.appendChild(p);
  document.querySelector('main .sub').insertAdjacentElement('afterend',box);
  function press(){b.style.display='none';p.textContent='사진을 길게 누르면 한 장씩 저장할 수 있어요.'}
  function name(i){return 'ayocoding_'+slug+'_'+(i+1)+'.jpg'}
  if(android&&inapp){
    b.textContent='크롬에서 열고 저장하기';p.textContent='크롬이 열리면 저장 버튼을 한 번 더 눌러 주세요.';
    b.onclick=function(){location.href='intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end'};
    return;
  }
  if(ios){
    var ok=false;
    try{ok=!!(navigator.canShare&&navigator.canShare({files:[new File(['.'],'a.jpg',{type:'image/jpeg'})]}))}catch(e){}
    if(!ok){press();return}
    b.disabled=true;b.textContent='사진 준비 중이에요';
    Promise.all(imgs.map(function(im,i){return fetch(im.getAttribute('src')).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(d){return new File([d],name(i),{type:'image/jpeg'})})}))
    .then(function(files){
      b.disabled=false;b.textContent='사진 '+n+'장 모두 저장';p.textContent='버튼을 누른 뒤 "이미지 저장"을 골라 주세요.';
      b.onclick=function(){navigator.share({files:files}).catch(function(e){if(e&&e.name!=='AbortError')press()})};
    }).catch(press);
    return;
  }
  b.textContent='사진 '+n+'장 모두 저장';p.textContent='여러 파일을 받겠냐고 물으면 "허용"을 눌러 주세요.';
  b.onclick=function(){imgs.forEach(function(im,i){setTimeout(function(){var a=document.createElement('a');a.href=im.getAttribute('src');a.download=name(i);document.body.appendChild(a);a.click();a.remove()},i*400)})};
})();
