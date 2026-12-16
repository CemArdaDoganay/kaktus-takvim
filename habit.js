(() => {
  /*
   * Bitkinin 8 büyüme aşaması ve kendi ürettiğin görseller.
   */
  const PLANT_STAGES = [
    {
      minStreak: 0,
      title: "Tohum",
      shortLabel: "0 gün",
      description: "Kaktüsün henüz toprak altında bekliyor. İlk gününü işaretleyerek büyümeyi başlat.",
      image: "stages/asama-1.png",
      alt: "Aşama 1: Saksıda bekleyen kaktüs tohumu teknik çizim illüstrasyonu",
    },
    {
      minStreak: 1,
      title: "Filiz",
      shortLabel: "1+ gün",
      description: "İlk filiz çıktı! Üst üste devam ettikçe kaktüsün hızla boy atacak.",
      image: "stages/asama-2.png",
      alt: "Aşama 2: Saksıdan çıkan küçük kaktüs filizi teknik çizim illüstrasyonu",
    },
    {
      minStreak: 7,
      title: "Genç Kaktüs",
      shortLabel: "7+ gün",
      description: "Bir haftayı tamamladın! Gövdesi güçleniyor ve ilk kolu belirmeye başladı.",
      image: "stages/asama-3.png",
      alt: "Aşama 3: Tek kollu genç kaktüs teknik çizim illüstrasyonu",
    },
    {
      minStreak: 15,
      title: "Olgun Kaktüs",
      shortLabel: "15+ gün",
      description: "15 günlük seriye ulaştın! İki kolu da büyüdü ve tepesinde çiçek tomurcuğu belirdi.",
      image: "stages/asama-4.png",
      alt: "Aşama 4: İki kollu ve tomurcuklu olgun kaktüs teknik çizim illüstrasyonu",
    },
    {
      minStreak: 30,
      title: "Çiçek Açan Kaktüs",
      shortLabel: "30+ gün",
      description: "Tebrikler! 30 günlük seriyle kaktüsün ilk çiçeklerini açtı.",
      image: "stages/asama-5.png",
      alt: "Aşama 5: Turuncu çiçek açmış tam gelişmiş kaktüs teknik çizim illüstrasyonu",
    },
    {minStreak:45, title:"Üçlü Çiçek", shortLabel:"45+ gün", description:"Sol kolda da bir çiçek açtı. Artık üç çiçeğin var!", image:"stages/asama-6.svg", alt:"Üç turuncu çiçekli kaktüs"},
    {minStreak:60, title:"Bahar Kaktüsü", shortLabel:"60+ gün", description:"İki aylık emeğinle yeni bir kol büyüdü, çiçekler çoğaldı.", image:"stages/asama-7.svg", alt:"Üç kollu, altı çiçekli kaktüs"},
    {minStreak:90, title:"Taçlı Kaktüs", shortLabel:"90+ gün", description:"90 gün üst üste! Altın tacı kazandın. Serin büyümeye devam ediyor.", image:"stages/asama-8.svg", alt:"Altın taçlı, yıldızlarla çevrili kaktüs"},
  ];

  const MONTH_NAMES = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];

  const STORAGE_DATES_KEY = "cem_habit_dates_v1" + orchard.suffix;
  const STORAGE_TITLE_KEY = "cem_habit_title_v1" + orchard.suffix;

  const calendarGrid = document.getElementById("calendar-grid");
  const monthLabel = document.getElementById("calendar-month-label");
  const prevMonthBtn = document.getElementById("prev-month");
  const nextMonthBtn = document.getElementById("next-month");
  const todayBtn = document.getElementById("today-btn");
  const demoBtn = document.getElementById("demo-streak-btn");
  const resetBtn = document.getElementById("reset-habit-btn");
  const streakEl = document.getElementById("streak-count");
  const totalEl = document.getElementById("total-count");
  const habitInput = document.getElementById("habit-title-input");

  const plantImg = document.getElementById("plant-image");
  const plantBadge = document.getElementById("plant-stage-badge");
  const plantNextHint = document.getElementById("plant-next-hint");
  const plantTitle = document.getElementById("plant-stage-title");
  const plantDesc = document.getElementById("plant-stage-desc");
  const stageStepsEl = document.getElementById("stage-steps");

  if (!calendarGrid || !monthLabel) return;

  function loadCheckedDates() {
    try {
      const raw = localStorage.getItem(STORAGE_DATES_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveCheckedDates(dateSet) {
    try {
      localStorage.setItem(STORAGE_DATES_KEY, JSON.stringify([...dateSet].sort()));
    } catch {
      document.querySelector("#storage").textContent = "Kayıt yapılamadı. Tarayıcı izinlerini kontrol et.";
    }
  }

  function loadHabitTitle() {
    try {
      return localStorage.getItem(STORAGE_TITLE_KEY);
    } catch {
      return null;
    }
  }

  function saveHabitTitle(title) {
    try {
      localStorage.setItem(STORAGE_TITLE_KEY, title);
    } catch {
      document.querySelector("#storage").textContent = "Kayıt yapılamadı. Tarayıcı izinlerini kontrol et.";
    }
  }

  function formatDateKey(year, monthIndex, day) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }

  function dateKeyToDayNumber(dateKey) {
    const parts = dateKey.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return Math.round(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
  }

  function calculateMaxConsecutiveStreak(dateSet) {
    if (dateSet.size === 0) return 0;
    const dayNumbers = [...dateSet]
      .map(dateKeyToDayNumber)
      .filter((n) => n !== null)
      .sort((a, b) => a - b);

    if (dayNumbers.length === 0) return 0;

    let best = 1;
    let current = 1;
    for (let i = 1; i < dayNumbers.length; i += 1) {
      if (dayNumbers[i] === dayNumbers[i - 1] + 1) {
        current += 1;
        if (current > best) best = current;
      } else if (dayNumbers[i] !== dayNumbers[i - 1]) {
        current = 1;
      }
    }
    return best;
  }

  function getStageForStreak(streak) {
    let stageIndex = 0;
    for (let i = 0; i < PLANT_STAGES.length; i += 1) {
      if (streak >= PLANT_STAGES[i].minStreak) {
        stageIndex = i;
      }
    }
    return stageIndex;
  }

  let today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const personal = new Set([...loadCheckedDates()].filter(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= todayKey));
  let checkedDates = personal;
  const demo = document.querySelector("#demo");
  const slider = demo.querySelector("input");

  const savedTitle = loadHabitTitle();
  if (habitInput && savedTitle !== null) {
    habitInput.value = savedTitle;
  }

  function renderPlant(streak) {
    const stageIdx = getStageForStreak(streak);
    const stage = PLANT_STAGES[stageIdx];
    const nextStage = PLANT_STAGES[stageIdx + 1];

    plantImg.closest(".art").dataset.stage = stageIdx + 1;
    if (plantImg.getAttribute("src") !== stage.image) plantImg.src = stage.image;
    plantImg.alt = stage.alt;
    plantBadge.textContent = `Aşama ${stageIdx + 1} / ${PLANT_STAGES.length}`;
    plantTitle.textContent = stage.title;
    plantDesc.textContent = stage.description;

    if (nextStage) {
      const remaining = nextStage.minStreak - streak;
      plantNextHint.textContent = `Sonraki aşamaya ${remaining} gün kaldı`;
    } else {
      plantNextHint.textContent = "En yüksek aşamaya ulaştın!";
    }

    stageStepsEl.innerHTML = "";
    PLANT_STAGES.forEach((item, idx) => {
      const step = document.createElement("div");
      step.className = "stage-step";
      if (idx <= stageIdx) step.classList.add("is-unlocked");
      if (idx === stageIdx) step.classList.add("is-current");

      const num = document.createElement("strong");
      num.textContent = `${idx + 1}. ${item.title.split(" ")[0]}`;
      const label = document.createElement("span");
      label.textContent = item.shortLabel;

      step.append(num, label);
      stageStepsEl.appendChild(step);
    });
  }

  const rewardKey = 'cactus_rewards_v1';
  const $ = id => document.getElementById(id);
  const readRewards = () => {
    try {return JSON.parse(localStorage.getItem(rewardKey)) || {last:'',count:0,used:{}}}
    catch {return {last:'',count:0,used:{}}}
  };
  const protectedDates = r => r.used[orchard.suffix] || [];
  function nextDate(key) {
    const date = new Date(key+'T00:00:00Z');
    date.setUTCDate(date.getUTCDate()+1);
    return date.toISOString().slice(0,10);
  }
  function updateRewards(){
    const r=readRewards();
    const claimed=r.last>=todayKey;
    $('claim').disabled=claimed || !demo.hidden;
    $('claim').textContent=claimed?'Bugünkü ödül alındı':'Ödülü al · +1 koruyucu';
    $('balance').textContent='Bahçede '+r.count+' koruyucu · Her gün +1';
    $('protect').hidden=!demo.hidden;
    const used=protectedDates(r);
    const sequence=new Set([...personal,...used]);
    const gaps=[...sequence].sort().reverse().map(nextDate).filter(d=>d<todayKey && !sequence.has(d));
    $('gap').replaceChildren(...gaps.map(d=>new Option(new Date(d+'T12:00:00').toLocaleDateString('tr-TR',{dateStyle:'long'}),d)));
    $('gap').hidden=$('useShield').hidden=!gaps.length;
    $('useShield').disabled=!r.count;
    $('shieldHelp').textContent=(gaps.length?'Bir gün seç. Korunan gün seriye eklenir, toplam işaretli gün sayısı değişmez.':'İşaretli bir günün ardından kaçırdığın tarihler burada görünür.')+
      (used.length?' Turkuaz güne dokunarak koruyucuyu geri alabilirsin.':'');
  }
  function changeReward(action){
    if(!demo.hidden)return;
    const r=readRewards();
    const msg=action(r);
    if(!msg)return updateRewards();
    try {localStorage.setItem(rewardKey,JSON.stringify(r))}
    catch {$('shieldStatus').textContent='Kaydedilemedi. Tarayıcı izinlerini kontrol et.';return}
    $('shieldStatus').textContent=msg;
    renderCalendar();
    renderStats();
  }
  $('claim').onclick=()=>changeReward(r=>{
    if(r.last>=todayKey)return;
    r.last=todayKey;r.count++;
    return 'Bahçene bir koruyucu eklendi.';
  });
  $('useShield').onclick=()=>changeReward(r=>{
    const day=$('gap').value;
    const used=protectedDates(r);
    if(!day || day>=todayKey || !r.count || personal.has(day) || used.includes(day))return;
    r.used[orchard.suffix]=[...used,day];r.count--;
    return 'Serin korundu.';
  });
  function refund(day){
    changeReward(r=>{
      const used=protectedDates(r);
      if(!used.includes(day))return;
      r.used[orchard.suffix]=used.filter(d=>d!==day);r.count++;
      return 'Koruyucu bahçene geri döndü.';
    });
  }
  window.addEventListener('storage',e=>{
    if(e.key===rewardKey){renderCalendar();renderStats()}
  });
  function checkDay(){
    const now=new Date();
    const key=formatDateKey(now.getFullYear(),now.getMonth(),now.getDate());
    if(key!==todayKey){
      today=now;todayKey=key;
      if(demo.hidden){renderCalendar();renderStats()}else preview();
    }
  }
  setInterval(checkDay,30000);
  document.addEventListener('visibilitychange',checkDay);

  let previousStage;
  function renderStats(water = false) {
    updateRewards();
    const streak = calculateMaxConsecutiveStreak(demo.hidden ? new Set([...personal,...protectedDates(readRewards())]) : checkedDates);
    streakEl.textContent = `${streak} gün`;
    totalEl.textContent = `${checkedDates.size} gün`;
    renderPlant(streak);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate()-1);
    const recent = checkedDates.has(formatDateKey(yesterday.getFullYear(),yesterday.getMonth(),yesterday.getDate()));
    const happy = checkedDates.has(todayKey);
    const lonely = !happy && !recent && checkedDates.size > 0;
    document.querySelector('#mouth').setAttribute('d', happy ? 'M11 23Q20 36 29 23' : lonely ? 'M13 28Q20 20 27 28' : 'M14 24Q20 28 26 24');
    document.querySelector('#voice').textContent = happy ? 'Mutluyum! Bugünkü hedefi tamamladık.' : lonely ? 'Seni özledim. Bugün yeniden başlayalım mı?' : recent ? 'Heyecanlıyım! Dünkü seriye devam edelim.' : 'Hazırım! İlk günümüzü bekliyorum.';
    if (demo.hidden) orchard.draw();
    const stage = getStageForStreak(streak);
    const growth = stage > previousStage;
    if (water || stage !== previousStage) {
      window.dispatchEvent(new CustomEvent("plant-change", {
        detail: { water, growth, bloom: growth && stage >= 4 }
      }));
    }
    previousStage = stage;
  }

  function renderCalendar() {
    monthLabel.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
    calendarGrid.innerHTML = "";

    const shields=new Set(demo.hidden?protectedDates(readRewards()):[]);
    const firstDay = new Date(viewYear, viewMonth, 1);
    const leadingEmpty = (firstDay.getDay() + 6) % 7; // Pazartesi başlangıçlı hafta
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < leadingEmpty; i += 1) {
      const spacer = document.createElement("div");
      spacer.className = "calendar-day-empty";
      spacer.setAttribute("aria-hidden", "true");
      calendarGrid.appendChild(spacer);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = formatDateKey(viewYear, viewMonth, day);
      const isChecked = checkedDates.has(dateKey);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = dateKey > todayKey || !demo.hidden;
      btn.className = "calendar-day";
      if (dateKey === todayKey) btn.classList.add("is-today");
      if (isChecked) btn.classList.add("is-checked");

      btn.textContent = String(day);
      btn.setAttribute("aria-pressed", String(isChecked));
      btn.setAttribute(
        "aria-label",
        `${day} ${MONTH_NAMES[viewMonth]} ${viewYear}${isChecked ? " (işaretli)" : ""}`
      );

      if(shields.has(dateKey)){
        btn.classList.add('protected');
        btn.setAttribute('aria-label',btn.getAttribute('aria-label')+' · Korundu, geri al');
      }
      btn.addEventListener("click", () => {
        if(shields.has(dateKey)){refund(dateKey);return}
        if (checkedDates.has(dateKey)) {
          checkedDates.delete(dateKey);
          // Return shields that no longer extend a completed day.
          if (shields.has(nextDate(dateKey))) {
            changeReward(r=>{
              const used=new Set(protectedDates(r));
              let cursor=nextDate(dateKey);
              while(used.delete(cursor)){r.count++;cursor=nextDate(cursor)}
              r.used[orchard.suffix]=[...used];
              return 'Bağlantısı kesilen koruyucular bahçene döndü.';
            });
          }
        } else {
          checkedDates.add(dateKey);
        }
        saveCheckedDates(checkedDates);
        renderCalendar();
        renderStats(!isChecked);
        calendarGrid.querySelectorAll("button")[day - 1].focus();
      });

      calendarGrid.appendChild(btn);
    }
  }

  prevMonthBtn.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderCalendar();
  });

  nextMonthBtn.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderCalendar();
  });

  todayBtn.addEventListener("click", () => {
    viewYear = today.getFullYear();
    viewMonth = today.getMonth();
    renderCalendar();
  });

  function preview() {
    checkedDates = new Set();
    for (let i = 0; i < Number(slider.value); i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      checkedDates.add(formatDateKey(d.getFullYear(), d.getMonth(), d.getDate()));
    }
    todayBtn.click();
    renderStats();
  }
  slider.addEventListener("input", preview);
  demoBtn.addEventListener("click", () => {
    demo.hidden = !demo.hidden;
    resetBtn.hidden = habitInput.disabled = !demo.hidden;
    demoBtn.textContent = demo.hidden ? "90 günlük demo" : "Demodan çık";
    if (!demo.hidden) {
      slider.value = slider.max;
      preview();
      slider.focus();
      return;
    }
    checkedDates = personal;
    todayBtn.click();
    renderStats();
  });

  resetBtn.addEventListener("click", () => {
    if (!confirm("Tüm işaretli günler silinsin mi?")) return;
    if(protectedDates(readRewards()).length){
      changeReward(r=>{
        r.count+=protectedDates(r).length;
        r.used[orchard.suffix]=[];
        return 'Koruyucular bahçene geri döndü.';
      });
    }
    checkedDates.clear();
    saveCheckedDates(checkedDates);
    renderCalendar();
    renderStats();
  });

  if (habitInput) {
    habitInput.addEventListener("input", () => {
      saveHabitTitle(habitInput.value);
      orchard.draw();
    });
  }

  renderCalendar();
  renderStats();
})();
