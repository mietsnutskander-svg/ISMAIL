const countries=[
  {code:"sa",name:"السعودية",flag:"🇸🇦"},{code:"ae",name:"الإمارات",flag:"🇦🇪"},
  {code:"eg",name:"مصر",flag:"🇪🇬"},{code:"kw",name:"الكويت",flag:"🇰🇼"},
  {code:"qa",name:"قطر",flag:"🇶🇦"},{code:"bh",name:"البحرين",flag:"🇧🇭"},
  {code:"om",name:"عمان",flag:"🇴🇲"},{code:"jo",name:"الأردن",flag:"🇯🇴"},
  {code:"iq",name:"العراق",flag:"🇮🇶"},{code:"lb",name:"لبنان",flag:"🇱🇧"},
  {code:"sy",name:"سوريا",flag:"🇸🇾"},{code:"ps",name:"فلسطين",flag:"🇵🇸"},
  {code:"dz",name:"الجزائر",flag:"🇩🇿"},{code:"ma",name:"المغرب",flag:"🇲🇦"},
  {code:"tn",name:"تونس",flag:"🇹🇳"},{code:"ly",name:"ليبيا",flag:"🇱🇾"},
  {code:"sd",name:"السودان",flag:"🇸🇩"},{code:"so",name:"الصومال",flag:"🇸🇴"},
  {code:"dj",name:"جيبوتي",flag:"🇩🇯"},{code:"mr",name:"موريتانيا",flag:"🇲🇷"},
  {code:"ye",name:"اليمن",flag:"🇾🇪"},{code:"us",name:"أمريكا",flag:"🇺🇸"},
  {code:"gb",name:"بريطانيا",flag:"🇬🇧"},{code:"fr",name:"فرنسا",flag:"🇫🇷"},
  {code:"de",name:"ألمانيا",flag:"🇩🇪"},{code:"tr",name:"تركيا",flag:"🇹🇷"},
  {code:"ir",name:"إيران",flag:"🇮🇷"},{code:"pk",name:"باكستان",flag:"🇵🇰"},
  {code:"in",name:"الهند",flag:"🇮🇳"},{code:"id",name:"إندونيسيا",flag:"🇮🇩"},
  {code:"my",name:"ماليزيا",flag:"🇲🇾"}
];

const stationsData={
  sa:[
    {name:"إذاعة القرآن الكريم",genre:"ديني",url:"https://Qurango.net/radio/taraweeh",icon:"📿"},
    {name:"إذاعة الرياض",genre:"إخباري",url:"https://stream.radiojar.com/4ewefm3k8xquv",icon:"🎙️"},
    {name:"إذاعة جدة",genre:"عام",url:"https://stream.radiojar.com/0tpy1h0hbzzuv",icon:"🎵"},
    {name:"MBC FM",genre:"موسيقى",url:"https://stream.radiojar.com/5k7t0x3n5qruv",icon:"🎧"},
    {name:"Mix FM",genre:"موسيقى",url:"https://stream.radiojar.com/7n28wdw4k5zuv",icon:"🎶"},
    {name:"إذاعة UFM",genre:"رياضة",url:"https://stream.radiojar.com/s1n3n3s8q4zuv",icon:"⚽"}
  ],
  ae:[
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/ahmed_alajmi",icon:"📿"},
    {name:"إذاعة دبي",genre:"عام",url:"https://stream.radiojar.com/8s1t3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة أبوظبي",genre:"إخباري",url:"https://stream.radiojar.com/1t3n3s8q4zuv",icon:"📰"},
    {name:"Radio 1 UAE",genre:"موسيقى",url:"https://stream.radiojar.com/2t3n3s8q4zuv",icon:"🎵"},
    {name:"Virgin Radio Dubai",genre:"بوب",url:"https://stream.radiojar.com/3t3n3s8q4zuv",icon:"🎧"}
  ],
  eg:[
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/mahmoud_khalil_alhussary",icon:"📿"},
    {name:"إذاعة البرنامج العام",genre:"عام",url:"https://stream.radiojar.com/4t3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة الشباب والرياضة",genre:"رياضة",url:"https://stream.radiojar.com/5t3n3s8q4zuv",icon:"⚽"},
    {name:"إذاعة الأغاني",genre:"موسيقى",url:"https://stream.radiojar.com/6t3n3s8q4zuv",icon:"🎵"},
    {name:"نغم FM",genre:"موسيقى",url:"https://stream.radiojar.com/7t3n3s8q4zuv",icon:"🎶"}
  ],
  kw:[
    {name:"إذاعة الكويت",genre:"عام",url:"https://stream.radiojar.com/8t3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/fares_abbad",icon:"📿"},
    {name:"Marina FM",genre:"موسيقى",url:"https://stream.radiojar.com/9t3n3s8q4zuv",icon:"🎧"}
  ],
  qa:[
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/alafasy",icon:"📿"},
    {name:"إذاعة قطر",genre:"عام",url:"https://stream.radiojar.com/1u3n3s8q4zuv",icon:"🎙️"},
    {name:"Oryx FM",genre:"موسيقى",url:"https://stream.radiojar.com/2u3n3s8q4zuv",icon:"🎵"}
  ],
  bh:[
    {name:"إذاعة البحرين",genre:"عام",url:"https://stream.radiojar.com/3u3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/maher_almueaqly",icon:"📿"}
  ],
  om:[
    {name:"إذاعة سلطنة عمان",genre:"عام",url:"https://stream.radiojar.com/4u3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة الشباب",genre:"رياضة",url:"https://stream.radiojar.com/5u3n3s8q4zuv",icon:"⚽"}
  ],
  jo:[
    {name:"إذاعة الأردن",genre:"عام",url:"https://stream.radiojar.com/6u3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/saad_alghamdi",icon:"📿"}
  ],
  iq:[
    {name:"إذاعة العراق",genre:"عام",url:"https://stream.radiojar.com/7u3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/mishary_alafasi",icon:"📿"}
  ],
  lb:[
    {name:"إذاعة لبنان",genre:"عام",url:"https://stream.radiojar.com/8u3n3s8q4zuv",icon:"🎙️"},
    {name:"Radio One Lebanon",genre:"موسيقى",url:"https://stream.radiojar.com/9u3n3s8q4zuv",icon:"🎵"},
    {name:"Mix FM Lebanon",genre:"بوب",url:"https://stream.radiojar.com/1v3n3s8q4zuv",icon:"🎧"}
  ],
  sy:[
    {name:"إذاعة سوريا",genre:"عام",url:"https://stream.radiojar.com/2v3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/abdulbasit",icon:"📿"}
  ],
  ps:[
    {name:"إذاعة فلسطين",genre:"عام",url:"https://stream.radiojar.com/3v3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القدس",genre:"ديني",url:"https://Qurango.net/radio/maher",icon:"📿"}
  ],
  dz:[
    {name:"إذاعة الجزائر",genre:"عام",url:"https://stream.radiojar.com/4v3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/minshawi",icon:"📿"}
  ],
  ma:[
    {name:"إذاعة المغرب",genre:"عام",url:"https://stream.radiojar.com/5v3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/abdulrahman_alsudaes",icon:"📿"},
    {name:"Med Radio",genre:"موسيقى",url:"https://stream.radiojar.com/6v3n3s8q4zuv",icon:"🎵"}
  ],
  tn:[
    {name:"إذاعة تونس",genre:"عام",url:"https://stream.radiojar.com/7v3n3s8q4zuv",icon:"🎙️"},
    {name:"إذاعة القرآن",genre:"ديني",url:"https://Qurango.net/radio/almuqri",icon:"📿"}
  ],
  ly:[{name:"إذاعة ليبيا",genre:"عام",url:"https://stream.radiojar.com/8v3n3s8q4zuv",icon:"🎙️"}],
  sd:[{name:"إذاعة السودان",genre:"عام",url:"https://stream.radiojar.com/9v3n3s8q4zuv",icon:"🎙️"}],
  so:[{name:"إذاعة الصومال",genre:"عام",url:"https://stream.radiojar.com/1w3n3s8q4zuv",icon:"🎙️"}],
  dj:[{name:"إذاعة جيبوتي",genre:"عام",url:"https://stream.radiojar.com/2w3n3s8q4zuv",icon:"🎙️"}],
  mr:[{name:"إذاعة موريتانيا",genre:"عام",url:"https://stream.radiojar.com/3w3n3s8q4zuv",icon:"🎙️"}],
  ye:[{name:"إذاعة اليمن",genre:"عام",url:"https://stream.radiojar.com/4w3n3s8q4zuv",icon:"🎙️"}],
  us:[
    {name:"NPR News",genre:"إخباري",url:"https://npr-ice.streamguys1.com/live.mp3",icon:"📰"},
    {name:"CNN Radio",genre:"إخباري",url:"https://tunein.streamguys1.com/cnn",icon:"📺"},
    {name:"iHeartRadio",genre:"موسيقى",url:"https://stream.revma.ihrhls.com/zc1369",icon:"🎵"},
    {name:"Jazz24",genre:"جاز",url:"https://live.wostreaming.net/direct/ppm-jazz24mp3-ibc1",icon:"🎷"}
  ],
  gb:[
    {name:"BBC World Service",genre:"إخباري",url:"https://stream.live.vc.bbcmedia.co.uk/bbc_world_service",icon:"📰"},
    {name:"BBC Radio 1",genre:"موسيقى",url:"https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one",icon:"🎵"},
    {name:"LBC Radio",genre:"حواري",url:"https://media-ssl.musicradio.com/LBCUK",icon:"🎙️"}
  ],
  fr:[
    {name:"France Info",genre:"إخباري",url:"https://icecast.radiofrance.fr/franceinfo-midfi.mp3",icon:"📰"},
    {name:"France Inter",genre:"عام",url:"https://icecast.radiofrance.fr/franceinter-midfi.mp3",icon:"🎙️"},
    {name:"NRJ France",genre:"موسيقى",url:"https://cdn.nrjaudio.fm/audio1/fr/30001/mp3_128.mp3",icon:"🎧"}
  ],
  de:[
    {name:"Deutsche Welle",genre:"إخباري",url:"https://dw.audiostream.io/dw/1",icon:"📰"},
    {name:"Bayern 3",genre:"موسيقى",url:"https://br-br3-live.cast.addradio.de/br/br3/live/mp3/128/stream.mp3",icon:"🎵"}
  ],
  tr:[
    {name:"TRT Radyo 1",genre:"عام",url:"https://trt.radyotvonline.com/",icon:"🎙️"},
    {name:"Alem FM",genre:"موسيقى",url:"https://turkmedya.radyotvonline.net/alemfmaac",icon:"🎵"}
  ],
  ir:[{name:"IRIB Radio",genre:"عام",url:"https://s1.radio.iranseda.ir:8000/radio-iran",icon:"🎙️"}],
  pk:[{name:"Radio Pakistan",genre:"عام",url:"https://s3.radio.co/s8d9f5c8f8/listen",icon:"🎙️"}],
  in:[
    {name:"All India Radio",genre:"عام",url:"https://airhlspush.pc.cdn.bitgravity.com/airhlspush/",icon:"🎙️"},
    {name:"Radio Mirchi",genre:"موسيقى",url:"https://stream.radiojar.com/2v3n3s8q4zuv",icon:"🎵"}
  ],
  id:[{name:"RRI Pro 1",genre:"عام",url:"https://stream.radiojar.com/3v3n3s8q4zuv",icon:"🎙️"}],
  my:[
    {name:"Suria FM",genre:"موسيقى",url:"https://stream.radiojar.com/4v3n3s8q4zuv",icon:"🎵"},
    {name:"IKIM FM",genre:"ديني",url:"https://stream.radiojar.com/5v3n3s8q4zuv",icon:"📿"}
  ]
};

let currentCountry=null;
let currentStationIndex=0;
let audio=new Audio();
let isPlaying=false;
let currentStations=[];
let isCarPlay=false;
let cpCurrentScreen="countries";

function renderCountries(filter="") {
  const grid=document.getElementById("countryGrid");
  const cpGrid=document.getElementById("cpCountryGrid");
  const list=countries.filter(c=>c.name.includes(filter));
  const html=list.map(c=>`<div class="country-card" onclick="selectCountry('${c.code}')">
    <span class="flag">${c.flag}</span>
    <span class="name">${c.name}</span>
  </div>`).join("");
  if(grid) grid.innerHTML=html;
  if(cpGrid) cpGrid.innerHTML=list.map(c=>`<div class="cp-country" onclick="selectCountry('${c.code}')">
    <span class="flag">${c.flag}</span>
    <span class="name">${c.name}</span>
  </div>`).join("");
}

function filterCountries() {
  const val=document.getElementById("searchInput").value;
  renderCountries(val);
}

function cpFilterCountries() {
  const val=document.getElementById("cpSearchInput").value;
  renderCountries(val);
}

function selectCountry(code) {
  currentCountry=code;
  const country=countries.find(c=>c.code===code);
  currentStations=stationsData[code]||[];
  document.getElementById("phoneCountryTitle").textContent="📻 محطات "+country.name;
  document.getElementById("phoneCountrySection").style.display="none";
  document.getElementById("phoneStationsSection").style.display="block";
  renderStations();
  if(isCarPlay){
    cpShowScreen("stations");
    document.getElementById("cpTitle").textContent=country.name;
    document.getElementById("cpNavStations").disabled=false;
    cpCurrentScreen="stations";
  }
}

function showPhoneCountries() {
  document.getElementById("phoneCountrySection").style.display="block";
  document.getElementById("phoneStationsSection").style.display="none";
}

function renderStations() {
  const list=document.getElementById("phoneStationsList");
  const cpList=document.getElementById("cpStationsList");
  const html=currentStations.map((s,i)=>{
    const isActive=i===currentStationIndex&&isPlaying;
    return `<div class="station-item ${isActive?'active':''}" onclick="playStation(${i})" id="station-${i}">
      <div class="station-icon">${s.icon}</div>
      <div class="station-info">
        <h4>${s.name}</h4>
        <p>${s.genre}</p>
      </div>
      <span class="station-status">${isActive?'<span class="online">مباشر</span>':'متوقف'}</span>
      <button class="station-play">${isActive?'⏸':'▶'}</button>
    </div>`;
  }).join("");
  if(list) list.innerHTML=html;
  if(cpList) cpList.innerHTML=currentStations.map((s,i)=>{
    const isActive=i===currentStationIndex&&isPlaying;
    return `<div class="cp-station ${isActive?'active':''}" onclick="playStation(${i})">
      <div class="icon">${s.icon}</div>
      <div class="info">
        <h3>${s.name}</h3>
        <p>${s.genre}</p>
      </div>
      <div class="play-icon">${isActive?'⏸':'▶'}</div>
    </div>`;
  }).join("");
}

function playStation(index) {
  if(!currentStations.length) return;
  currentStationIndex=index;
  const station=currentStations[index];
  const country=countries.find(c=>c.code===currentCountry);
  audio.src=station.url;
  audio.play().then(()=>{
    isPlaying=true;
    updatePlayerUI(station,country);
    renderStations();
    if(isCarPlay) updateCpNowPlaying(station,country);
  }).catch(e=>{
    showToast("⚠️ تعذر تشغيل المحطة");
  });
}

function updatePlayerUI(station,country) {
  document.getElementById("phonePlayer").style.display="flex";
  document.getElementById("phonePlayerName").textContent=station.name;
  document.getElementById("phonePlayerCountry").textContent=country.name;
  document.getElementById("phonePlayerIcon").textContent=station.icon;
  const btn=document.getElementById("phonePlayBtn");
  btn.innerHTML=isPlaying
    ?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
    :'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
}

function updateCpNowPlaying(station,country) {
  document.getElementById("cpStationName").textContent=station.name;
  document.getElementById("cpStationCountry").textContent=country.name;
  document.getElementById("cpArt").textContent=station.icon;
  const btn=document.getElementById("cpPlayBtn");
  btn.textContent=isPlaying?"⏸":"▶";
}

function togglePlay() {
  if(!currentStations.length) return;
  if(isPlaying){
    audio.pause();
    isPlaying=false;
  }else{
    if(!audio.src) playStation(currentStationIndex);
    else audio.play();
    isPlaying=true;
  }
  const station=currentStations[currentStationIndex];
  const country=countries.find(c=>c.code===currentCountry);
  updatePlayerUI(station,country);
  renderStations();
  if(isCarPlay) updateCpNowPlaying(station,country);
}

function prevStation() {
  if(!currentStations.length) return;
  let idx=currentStationIndex-1;
  if(idx<0) idx=currentStations.length-1;
  playStation(idx);
}

function nextStation() {
  if(!currentStations.length) return;
  let idx=currentStationIndex+1;
  if(idx>=currentStations.length) idx=0;
  playStation(idx);
}

function toggleMode() {
  isCarPlay=!isCarPlay;
  const phone=document.getElementById("phoneMode");
  const cp=document.getElementById("carplayMode");
  const btn=document.getElementById("modeToggle");
  if(isCarPlay){
    phone.style.display="none";
    cp.style.display="flex";
    btn.textContent="📱 وضع الهاتف";
    startClock();
  }else{
    phone.style.display="block";
    cp.style.display="none";
    btn.textContent="🚗 وضع القيادة";
    stopClock();
  }
}

function startClock() {
  updateClock();
  window.clockInterval=setInterval(updateClock,1000);
}

function stopClock() {
  clearInterval(window.clockInterval);
}

function updateClock() {
  const now=new Date();
  const h=String(now.getHours()).padStart(2,"0");
  const m=String(now.getMinutes()).padStart(2,"0");
  const el=document.getElementById("cpClock");
  if(el) el.textContent=`${h}:${m}`;
}

function cpShowScreen(screen) {
  document.getElementById("cpScreenCountries").style.display="none";
  document.getElementById("cpScreenStations").style.display="none";
  document.getElementById("cpScreenNowPlaying").style.display="none";
  document.getElementById("cpNavCountries").classList.remove("active");
  document.getElementById("cpNavStations").classList.remove("active");
  document.getElementById("cpNavNowPlaying").classList.remove("active");
  if(screen==="countries"){
    document.getElementById("cpScreenCountries").style.display="block";
    document.getElementById("cpNavCountries").classList.add("active");
    document.getElementById("cpTitle").textContent="الدول";
    document.getElementById("cpBackBtn").style.visibility="hidden";
  }else if(screen==="stations"){
    document.getElementById("cpScreenStations").style.display="block";
    document.getElementById("cpNavStations").classList.add("active");
    document.getElementById("cpTitle").textContent=currentCountry?countries.find(c=>c.code===currentCountry).name:"المحطات";
    document.getElementById("cpBackBtn").style.visibility="visible";
  }else if(screen==="nowplaying"){
    document.getElementById("cpScreenNowPlaying").style.display="flex";
    document.getElementById("cpNavNowPlaying").classList.add("active");
    document.getElementById("cpTitle").textContent="المشغل";
    document.getElementById("cpBackBtn").style.visibility="visible";
  }
  cpCurrentScreen=screen;
}

function cpNav(screen) {
  cpShowScreen(screen);
}

function cpGoBack() {
  if(cpCurrentScreen==="stations") cpShowScreen("countries");
  else if(cpCurrentScreen==="nowplaying") cpShowScreen("stations");
}

function showToast(msg) {
  const t=document.getElementById("toast");
  t.textContent=msg;
  t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),3000);
}

audio.addEventListener("error",()=>{
  showToast("⚠️ خطأ في البث، جرب محطة أخرى");
  isPlaying=false;
  renderStations();
});

audio.addEventListener("ended",()=>{
  isPlaying=false;
  const station=currentStations[currentStationIndex];
  const country=countries.find(c=>c.code===currentCountry);
  updatePlayerUI(station,country);
  renderStations();
  if(isCarPlay) updateCpNowPlaying(station,country);
});

renderCountries();
cpShowScreen("countries");
document.getElementById("cpBackBtn").style.visibility="hidden";
