const orchard = (() => {
  const el = id => document.getElementById(id);
  function read(key, fallback) {
    try {return JSON.parse(localStorage.getItem(key)) ?? fallback} catch {return fallback}
  }
  function write(key,value) {
    try {localStorage.setItem(key,JSON.stringify(value));return true}
    catch {el('storage').textContent='Kayıt yapılamadı. Tarayıcı ayarlarını kontrol et.';return false}
  }
  const ids = read('cacti_ids',['']);
  const suffix = read('cacti_current','');
  function select(id) {
    if (write('cacti_current',id)) {
      history.replaceState(null, '', '#takvim');
      location.reload();
    }
  }
  el('newPlant').onclick=()=>{
    el('create').hidden=!el('create').hidden;
    el('newPlant').textContent=el('create').hidden?'+ Kaktüs ekle':'Vazgeç';
    if(!el('create').hidden) el('goal').focus();
  };
  el('create').onsubmit=e=>{
    e.preventDefault();
    const title=el('goal').value.trim();
    if(!title)return;
    const id='_'+Date.now();
    try {
      localStorage.setItem('cem_habit_title_v1'+id,title);
      if(write('cacti_ids',[...ids,id])) select(id);
    } catch {el('storage').textContent='Kaktüs eklenemedi.'}
  };
  function draw(){
    el('plants').replaceChildren();
    for(const id of ids){
      let title;
      try {title=localStorage.getItem('cem_habit_title_v1'+id)} catch {}
      const dates=read('cem_habit_dates_v1'+id,[]);
      const days=Array.isArray(dates)?dates.filter(d=>typeof d==='string').map(d=>Date.parse(d)).sort((a,b)=>a-b):[];
      const protectedDays=read('cactus_rewards_v1',{}).used?.[id] || [];
      const sequence=[...new Set([...days,...protectedDays.map(d=>Date.parse(d))])].sort((a,b)=>a-b);
      let run=0,best=0;
      sequence.forEach((d,i)=>{run=d-sequence[i-1]===86400000?run+1:1;best=Math.max(best,run)});
      const stage=[0,1,7,15,30,45,60,90].filter(x=>x<=best).length;
      const b=document.createElement('button');
      b.setAttribute('aria-pressed',String(id===suffix));
      const img=new Image();img.alt='';img.src='stages/asama-'+stage+(stage>5?'.svg':'.png');
      const tag = document.createElement('span');
      tag.className = 'garden-tag';
      const name = document.createElement('strong');
      name.textContent = read('cem_garden_v1'+id,{}).nickname?.trim() || 'Kaktüsüm';
      const goal = document.createElement('span');
      goal.textContent = title || (id ? 'Hedef' : 'Günlük kodlama ve proje çalışması');
      const progress = document.createElement('small');
      progress.textContent = days.length + ' gün tamamlandı';
      tag.append(name, goal, progress);
      b.append(img, tag);
      b.onclick = () => {
        if (id !== suffix) select(id);
        else document.getElementById('takvim').scrollIntoView({block:'start'});
      };
      el('plants').append(b);
    }
  }
  const timer=read('focus_v1',{rest:false,left:1500,end:0,count:0});
  const save=()=>write('focus_v1',timer);
  function reset(){
    timer.end=0;timer.left=timer.rest?300:1500;save();tick();
  }
  function tick(){
    const left=timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left;
    if(!left){
      if(!timer.rest)timer.count++;
      timer.rest=!timer.rest;
      reset();return;
    }
    el('clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
    el('mode').textContent=timer.rest?'Mola · 5 dk':'Odak · 25 dk';
    el('run').textContent=timer.end?'Duraklat':timer.left<(timer.rest?300:1500)?'Devam':'Başlat';
    el('swap').textContent=timer.rest?'Odağa geç':'Molaya geç';
    const msg=timer.count+' odak seansı tamamlandı';
    if(el('sessions').textContent!==msg)el('sessions').textContent=msg;
  }
  el('run').onclick=()=>{
    if(timer.end){timer.left=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.end=0}
    else timer.end=Date.now()+timer.left*1000;
    save();tick();
  };
  el('restart').onclick=reset;
  el('swap').onclick=()=>{timer.rest=!timer.rest;reset()};
  tick();setInterval(tick,500);
  let place=read('weather_place',{name:'İstanbul',latitude:41.01,longitude:28.97});
  let request;
  async function weather(query){
    request?.abort();
    request=new AbortController();
    const signal=request.signal;
    const timeout=setTimeout(()=>signal.aborted||request.abort(),15000);
    const get=async url=>{
      const response=await fetch(url,{signal});
      if(!response.ok)throw Error();
      return response.json();
    };
    try{
      el('forecast').textContent='Hava durumu alınıyor…';
      let city=place;
      if(query){
        city=(await get('https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&name='+encodeURIComponent(query))).results?.[0];
        if(!city){el('forecast').textContent='Şehir bulunamadı. Adını kontrol et.';return}
      }
      const {current}=await get('https://api.open-meteo.com/v1/forecast?latitude='+city.latitude+'&longitude='+city.longitude+'&current=temperature_2m,weather_code');
      const c=current.weather_code;
      const type=c===0?'Açık':c<=3?'Bulutlu':c<=48?'Sisli':(c>=71&&c<=77)||c===85||c===86?'Karlı':c>=95?'Gök gürültülü':'Yağmurlu';
      document.body.dataset.weather=type;
      el('forecast').textContent=city.name+' · '+Math.round(current.temperature_2m)+' °C · '+type;
      place={name:city.name,latitude:city.latitude,longitude:city.longitude};
      if(query){write('weather_place',place);el('city').value=''}
    }catch{
      if(signal===request.signal){
        delete document.body.dataset.weather;
        el('forecast').textContent='Hava durumu alınamadı. Şehir girip yeniden dene.';
      }
    }finally{clearTimeout(timeout)}
  }
  el('locationForm').onsubmit=e=>{e.preventDefault();weather(el('city').value.trim())};
  weather();setInterval(()=>weather(),900000);
  return {suffix,draw};
})();
