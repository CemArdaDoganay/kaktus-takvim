(() => {
  const get = id => document.getElementById(id);
  const fields = ['sky','nickname','pot','color'].map(get);
  const key = 'cem_garden_v1' + orchard.suffix;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    for (const f of fields) {
      const value = saved?.[f.id];
      if (typeof value === 'string' && (!f.options || [...f.options].some(o=>o.value===value))) f.value=value.slice(0,22);
    }
  } catch {}
  function sky() {
    const hour = new Date().getHours();
    const auto = hour < 6 || hour >= 20 ? 'night' : hour >= 17 ? 'dusk' : 'day';
    document.body.dataset.sky = get('sky').value === 'auto' ? auto : get('sky').value;
  }
  function render() {
    sky();
    get('pet').textContent = get('nickname').value.trim() || 'Kaktüsüm';
    const pot = get('pot').value;
    get('shape').setAttribute('d',pot==='round' ? 'M7 12Q7 65 50 65H80Q123 65 123 12Z' : 'M7 12L19 60Q20 65 26 65H104Q110 65 111 60L123 12Z');
    get('motif').style.display = pot==='diamond'?'':'none';
    get('vessel').style.color = get('color').value;
    get('vessel').style.display = pot==='classic' && get('color').selectedIndex===0 ? 'none':'block';
  }
  get('edit').onclick=()=>{
    get('settings').hidden=!get('settings').hidden;
    get('edit').setAttribute('aria-expanded',String(!get('settings').hidden));
    get('edit').textContent=get('settings').hidden?'Özelleştir':'Kapat';
  };
  for (const f of fields) f.oninput=()=>{
    render();
    try { localStorage.setItem(key,JSON.stringify(Object.fromEntries(fields.map(x=>[x.id,x.value])))); }
    catch {get('storage').textContent='Ayarlar kaydedilemedi.'}
    orchard.draw();
  };
  render();
  setInterval(sky,60000);
})();
