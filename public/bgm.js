// 全站背景音乐：localStorage 保存曲目+进度+播放状态，切换页面后恢复同一首同一位置续播
(function(){
  if(window.__bgmLoaded) return; window.__bgmLoaded=true;
      {t:'Gymnopedie No 2 · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No%202.mp3'},
    {t:'Silent Night · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Silent%20Night.mp3'},
    {t:'Winter Chimes · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Winter%20Chimes.mp3'},
    {t:'Eternal Hope · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Eternal%20Hope.mp3'},
    {t:'Calmant · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Calmant.mp3'},
    {t:'Peaceful Desolation · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Peaceful%20Desolation.mp3'},
    {t:'Reminiscing · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Reminiscing.mp3'},
    {t:'Water Lily · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Water%20Lily.mp3'},
    {t:'Fresh Air · Kevin MacLeod',u:'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Fresh%20Air.mp3'},
    {t:'Laid Back Guitars · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/b/bd/Laid_Back_Guitars_(ISRC_USUAN1100181).mp3'},
    {t:'Meditation Impromptu 01 · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/4/44/Meditation_Impromptu_01_(ISRC_USUAN1100163).mp3'},
    {t:'Gymnopedie No 1 · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/2/2a/Gymnopedie_No._1_(ISRC_USUAN1100787).mp3'},
    {t:'Windswept · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/d/d2/Windswept_(ISRC_USUAN1100757).mp3'},
    {t:'Meditation Impromptu 02 · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/0/09/Meditation_Impromptu_02_(ISRC_USUAN1100162).mp3'},
    {t:'Gymnopedie No 3 · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/1/18/Gymnopedie_No._3_(ISRC_USUAN1100785).mp3'},
    {t:'Prelude in C · Kevin MacLeod',u:'https://upload.wikimedia.org/wikipedia/commons/a/ac/Prelude_in_C_(BWV_846)_(ISRC_USUAN1100689).mp3'}
  ];
  var style=document.createElement('style');
  style.textContent='#disc{position:fixed;right:22px;bottom:22px;width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;z-index:1000;background:radial-gradient(circle,#111 28%,#333 29%,#111 62%,#444 63%,#111 100%);color:#fff;font-size:20px;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}'
    +'#disc.spin{animation:bgmspin 3.5s linear infinite}@keyframes bgmspin{to{transform:rotate(360deg)}}'
    +'#nowplaying{position:fixed;right:88px;bottom:36px;z-index:1000;background:rgba(255,255,255,.72);backdrop-filter:blur(8px);padding:6px 14px;border-radius:999px;font-size:13px;color:#1f2937;display:none;max-width:60vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
  document.head.appendChild(style);
  var disc=document.createElement('button'); disc.id='disc'; disc.title='播放/暂停（双击切歌）'; disc.textContent='♪';
  var np=document.createElement('div'); np.id='nowplaying';
  document.body.appendChild(disc); document.body.appendChild(np);

  var audio=new Audio(); audio.volume=.55; audio.preload='auto';
  var savedI=parseInt(localStorage.getItem('bgm_i')||'',10);
  var i=(savedI>=0&&savedI<tracks.length)?savedI:Math.floor(Math.random()*tracks.length);
  var wasPlaying=localStorage.getItem('bgm_playing')==='1';
  var everStarted=localStorage.getItem('bgm_started')==='1';
  var started=false, loaded=false;

  function save(){
    try{
      localStorage.setItem('bgm_i',i);
      if(loaded) localStorage.setItem('bgm_t',audio.currentTime);
      localStorage.setItem('bgm_ts',Date.now());
      localStorage.setItem('bgm_playing',(!audio.paused&&started)?'1':'0');
      if(started) localStorage.setItem('bgm_started','1');
    }catch(e){}
  }
  function resumeTime(){
    var t=parseFloat(localStorage.getItem('bgm_t')||'0')||0;
    var ts=parseInt(localStorage.getItem('bgm_ts')||'0',10);
    if(wasPlaying&&ts){ var gap=(Date.now()-ts)/1000; if(gap>0&&gap<30) t+=gap; }
    return t;
  }
  function load(seek){
    loaded=false;
    audio.src=tracks[i].u;
    audio.addEventListener('loadedmetadata',function h(){
      audio.removeEventListener('loadedmetadata',h);
      loaded=true;
      if(seek>1&&seek<audio.duration-1){ try{audio.currentTime=seek;}catch(e){} }
    });
  }
  function play(){
    if(!audio.src) load(resumeTime());
    return audio.play().then(function(){
      started=true; disc.classList.add('spin');
      np.style.display='block'; np.textContent='♪ '+tracks[i].t;
      save();
    }).catch(function(){ /* 自动播放被浏览器拦截，等首次交互再续播 */ });
  }
  function pause(){ audio.pause(); disc.classList.remove('spin'); save(); }
  function next(){
    var n; do{n=Math.floor(Math.random()*tracks.length);}while(n===i&&tracks.length>1);
    i=n; localStorage.setItem('bgm_t','0'); load(0); play();
  }
  audio.addEventListener('ended',next);
  audio.addEventListener('pause',function(){ if(started){disc.classList.remove('spin'); save();} });
  audio.addEventListener('play',function(){ started=true; disc.classList.add('spin'); save(); });
  var lastSave=0;
  audio.addEventListener('timeupdate',function(){
    var now=Date.now(); if(now-lastSave>1000){ lastSave=now; save(); }
  });
  addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',function(){ if(document.hidden) save(); });
  document.querySelectorAll('video').forEach(function(v){
    v.addEventListener('play',function(){ if(!audio.paused) pause(); });
  });

  var clickTimer=null;
  disc.addEventListener('click',function(e){
    e.stopPropagation();
    if(clickTimer){ clearTimeout(clickTimer); clickTimer=null; next(); return; }
    clickTimer=setTimeout(function(){
      clickTimer=null;
      if(audio.paused) play(); else pause();
    },280);
  });

  // 恢复续播：上一页在播就立刻尝试（同站跳转后浏览器通常放行），被拦截则等首次点按/按键无缝续上
  if(wasPlaying){
    load(resumeTime());
    np.style.display='block'; np.textContent='♪ '+tracks[i].t;
    play();
    var retry=function(){
      if(audio.paused&&localStorage.getItem('bgm_playing')==='1') play();
      removeEventListener('pointerdown',retry); removeEventListener('keydown',retry);
    };
    addEventListener('pointerdown',retry); addEventListener('keydown',retry);
  }else if(!everStarted){
    // 首次访问：首次交互开始播放（浏览器不允许无交互自动播放）
    var once=function(){ if(!started) play(); removeEventListener('pointerdown',once); };
    addEventListener('pointerdown',once);
  }else{
    // 上次主动暂停：保持安静，显示曲名，点唱片继续同一首
    load(resumeTime());
    np.style.display='block'; np.textContent='♪ '+tracks[i].t;
  }
})();
