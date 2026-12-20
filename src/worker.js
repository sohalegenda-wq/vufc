let fighters=[{"id":1,"name":"Jon Jones","nickname":"Bones","division":"Тяжёлый","record":"28–1–0","style":"Универсал"},{"id":2,"name":"Alex Pereira","nickname":"Poatan","division":"Полутяжёлый","record":"12–3–0","style":"Ударник"},{"id":3,"name":"Islam Makhachev","nickname":"","division":"Полусредний","record":"27–1–0","style":"Борец"},{"id":4,"name":"Ilia Topuria","nickname":"El Matador","division":"Лёгкий","record":"17–0–0","style":"Универсал"},{"id":5,"name":"Max Holloway","nickname":"Blessed","division":"Лёгкий","record":"27–8–0","style":"Ударник"},{"id":6,"name":"Valentina Shevchenko","nickname":"Bullet","division":"Наилегчайший","record":"25–4–1","style":"Универсал"},{"id":7,"name":"Tom Aspinall","nickname":"","division":"Тяжёлый","record":"15–3–0","style":"Ударник"},{"id":8,"name":"Khamzat Chimaev","nickname":"Borz","division":"Средний","record":"14–0–0","style":"Борец"},{"id":9,"name":"Alexandre Pantoja","nickname":"The Cannibal","division":"Наилегчайший","record":"29–5–0","style":"Грэпплер"},{"id":10,"name":"Dustin Poirier","nickname":"The Diamond","division":"Лёгкий","record":"30–9–0","style":"Ударник"},{"id":11,"name":"Merab Dvalishvili","nickname":"The Machine","division":"Легчайший","record":"20–4–0","style":"Борец"},{"id":12,"name":"Dricus du Plessis","nickname":"Stillknocks","division":"Средний","record":"22–2–0","style":"Универсал"}];
const html = `<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#090c12"><title>VUFC</title><script src="https://telegram.org/js/telegram-web-app.js"></script><style>
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{--bg:#090c12;--panel:#141a24;--panel2:#1b2431;--line:#293242;--gold:#eab84b;--red:#e44d55;--muted:#8e9aab;--white:#f5f7fb;--cyan:#4fc6b4}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 80% -10%,#20283a,transparent 40%),var(--bg);color:var(--white);font-family:Manrope,system-ui,sans-serif;min-height:100vh}button{font:inherit;color:inherit;border:0;cursor:pointer}.app{max-width:760px;margin:auto;padding:0 16px 100px}.top{height:66px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff12}.brand{font:900 28px 'Barlow Condensed';letter-spacing:2px}.brand span{color:var(--gold)}.right{display:flex;gap:8px;align-items:center}.pill,.icon{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-weight:800;font-size:12px}.pill b{color:var(--gold)}.head{margin:26px 0 16px}.eyebrow{font-size:10px;letter-spacing:2px;color:var(--gold);font-weight:800;text-transform:uppercase}.head h1{font:800 36px 'Barlow Condensed';text-transform:uppercase;margin:4px 0}.sub,small{color:var(--muted)}.sub{font-size:12px}.hero,.card,.tile,.fighter{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:15px}.hero{background:linear-gradient(125deg,#202a3a,#121823 70%);padding:19px}.herohead{display:flex;gap:14px;align-items:center}.portrait{width:78px;height:90px;border-radius:10px;background:linear-gradient(145deg,#394658,#111720);display:grid;place-items:center;font:900 36px 'Barlow Condensed'}.hero h2{font:800 25px 'Barlow Condensed';margin:4px 0}.tags{display:flex;gap:6px;flex-wrap:wrap}.tag{font-size:9px;padding:5px 7px;border-radius:5px;background:#ffffff12;color:#dce3ed;font-weight:800}.gold{color:var(--gold)}.metrics,.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}.metric{background:#080b1180;border:1px solid #ffffff0d;border-radius:9px;padding:10px}.metric small{font-size:9px;display:block}.metric b{font:700 18px 'Barlow Condensed'}.primary{width:100%;background:var(--gold);color:#17130a;padding:13px;border-radius:9px;font-weight:900;font-size:11px;margin-top:13px}.section{margin-top:22px}.sectitle{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.sectitle h3{font:800 20px 'Barlow Condensed';margin:0;text-transform:uppercase}.grid{grid-template-columns:1fr 1fr;margin-top:0}.tile strong{display:block;font-size:12px;margin:7px 0 3px}.tile small{font-size:10px}.num{font:800 20px 'Barlow Condensed';color:var(--gold)}.event{display:flex;gap:12px;align-items:center}.date{font:800 22px 'Barlow Condensed';border-right:1px solid var(--line);padding-right:12px}.event b{font-size:12px}.event small{display:block;font-size:10px;margin-top:4px}.tabs{display:flex;gap:6px;overflow:auto;padding:2px 0 12px;scrollbar-width:none}.tabs button{white-space:nowrap;background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:8px 11px;font-size:10px;color:var(--muted);font-weight:800}.tabs .active{color:var(--gold);border-color:#a77d2e;background:#eab84b18}.fighters{display:grid;grid-template-columns:1fr 1fr;gap:9px}.fighter{text-align:left}.avatar{height:78px;border-radius:8px;background:linear-gradient(145deg,#344153,#151b25);display:grid;place-items:center;font:800 30px 'Barlow Condensed';margin-bottom:9px}.fighter b{display:block;font-size:12px}.fighter small{font-size:10px;display:block;margin-top:4px}.status{display:block;color:var(--cyan);font-size:9px;font-weight:800;margin-top:8px}.notice{margin-top:14px;background:#eab84b12;border:1px solid #eab84b35;padding:11px;border-radius:9px;color:#d9c18a;font-size:10px;line-height:1.5}.dock{position:fixed;bottom:0;left:0;right:0;background:#0c111bed;border-top:1px solid #ffffff12;backdrop-filter:blur(16px);padding:9px 5px calc(9px + env(safe-area-inset-bottom));display:flex;justify-content:center}.dockin{width:min(760px,100%);display:grid;grid-template-columns:repeat(5,1fr)}.nav{background:none;color:#718094;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;font-weight:800}.nav span{font:800 18px 'Barlow Condensed'}.nav.active{color:var(--gold)}.empty{text-align:center;color:var(--muted);padding:28px 8px;font-size:12px}.modalback{position:fixed;inset:0;background:#000a;display:flex;align-items:end;z-index:5}.modal{background:#151d29;border:1px solid var(--line);border-radius:18px 18px 0 0;padding:20px;width:100%;max-width:760px;margin:auto}.modal h2{font:800 26px 'Barlow Condensed'}.close{float:right;background:#ffffff12;padding:6px 10px;border-radius:7px}
@media(min-width:620px){.fighters{grid-template-columns:repeat(3,1fr)}}
</style></head><body><div class="app"><header class="top"><div class="brand">VU<span>FC</span></div><div class="right"><button class="icon" id="theme">◐</button><div class="pill">$ <b>10 000</b></div></div></header><main id="view"></main></div><nav class="dock"><div class="dockin"><button class="nav active" data-page="athlete"><span>01</span>АТЛЕТ</button><button class="nav" data-page="divisions"><span>02</span>РЕЙТИНГ</button><button class="nav" data-page="events"><span>03</span>ТУРНИРЫ</button><button class="nav" data-page="live"><span>04</span>LIVE</button><button class="nav" data-page="press"><span>05</span>МЕДИА</button></div></nav><div id="modal"></div><script>const tg=window.Telegram&&window.Telegram.WebApp;
if(tg){tg.ready();tg.expand();}
let page='athlete',division='Все',fighters=[];
const $=s=>document.querySelector(s);
const title=(a,b,c)=>'<div class="head"><div class="eyebrow">'+a+'</div><h1>'+b+'</h1><div class="sub">'+c+'</div></div>';
async function loadData(){
 try{
  const r=await fetch('/api/fighters',{cache:'no-store'});
  if(!r.ok)throw new Error('Не удалось загрузить ростер');
  const d=await r.json();
  fighters=(d.fighters||[]).map(f=>({id:f.id,name:f.first_name+' '+f.last_name,nickname:f.nickname||'',division:f.weight_class,record:f.wins+'–'+f.losses+'–'+f.draws,style:f.style_archetype||'Не указан'}));
 }catch(e){console.error(e);$('#view').innerHTML='<div class="empty">Не удалось загрузить данные. Обнови страницу.</div>'}
}
function athlete(){
 return title('VUFC / CAREER','АТЛЕТ','Личный штаб и подготовка к следующему бою')+
 '<section class="hero"><div class="herohead"><div class="portrait">VU</div><div><div class="eyebrow">КОНТРАКТ НЕ ПОДПИСАН</div><h2>Выбери своего бойца</h2><div class="tags"><span class="tag gold">ROSTER UFC</span><span class="tag">8 ДИВИЗИОНОВ</span></div></div></div><div class="metrics"><div class="metric"><small>БАЛАНС</small><b>$10 000</b></div><div class="metric"><small>ФОРМА</small><b>—</b></div><div class="metric"><small>ЭНЕРГИЯ</small><b>—</b></div></div><button class="primary" data-action="roster">ОТКРЫТЬ КОНТРАКТНЫЙ ДЕПАРТАМЕНТ</button></section>'+
 '<section class="section"><div class="sectitle"><h3>Штаб бойца</h3><span class="eyebrow">CAMP SYSTEM</span></div><div class="grid"><div class="tile"><span class="num">01</span><strong>Тренировочный лагерь</strong><small>Модули подготовки</small></div><div class="tile"><span class="num">02</span><strong>Weight Lab</strong><small>Вес и контроль</small></div><div class="tile"><span class="num">03</span><strong>Тактический план</strong><small>Подготовка к бою</small></div><div class="tile"><span class="num">04</span><strong>Медкарта</strong><small>Восстановление</small></div></div></section>'+
 '<section class="section"><div class="sectitle"><h3>Ближайший турнир</h3><span class="eyebrow">VUFC CARD</span></div><div class="card event"><div class="date">—</div><div><b>Кард пока не объявлен</b><small>Турнир появится после публикации администратором</small></div></div></section><div class="notice">В VUFC доступны только реальные бойцы UFC. Создавать собственных бойцов нельзя.</div>';
}
function roster(){
 const ds=['Все','Наилегчайший','Легчайший','Полулёгкий','Лёгкий','Полусредний','Средний','Полутяжёлый','Тяжёлый'];
 return title('VUFC / CONTRACTS','РОСТЕР UFC','Выбери реального бойца для контракта')+
 '<div class="tabs">'+ds.map(d=>'<button class="'+(d===division?'active':'')+'" data-division="'+d+'">'+d+'</button>').join('')+'</div>'+
 '<div class="fighters">'+fighters.filter(f=>division==='Все'||f.division===division).map(f=>'<button class="fighter" data-fighter="'+f.id+'"><div class="avatar">'+f.name.split(' ').map(x=>x[0]).slice(0,2).join('')+'</div><b>'+f.name+'</b><small>'+f.division+' · '+f.record+'</small><span class="status">'+f.style.toUpperCase()+'</span></button>').join('')+'</div>';
}
function profile(id){
 const f=fighters.find(x=>x.id===id);if(!f)return;
 $('#modal').innerHTML='<div class="modalback" data-action="close"><div class="modal"><button class="close" data-action="close">Закрыть</button><div class="eyebrow">ДОСЬЕ UFC</div><h2>'+f.name+'</h2><p>'+f.nickname+' · '+f.division+' · '+f.record+'</p><p>Стиль: '+f.style+'</p><button class="primary" data-contract="'+f.id+'">ЗАПРОСИТЬ КОНТРАКТ</button></div></div>';
}
function closeModal(){$('#modal').innerHTML=''}
async function requestContract(id){
 try{
  const r=await fetch('/api/requests',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({initData:tg&&tg.initData||'',request_type:'contract',fighter_id:id})});
  const d=await r.json();if(!r.ok)throw new Error(d.error||'Не удалось отправить запрос');
  alert('Запрос на контракт отправлен.');closeModal();
 }catch(e){alert(e.message)}
}
function divisions(){return title('VUFC / RANKINGS','ДИВИЗИОНЫ','Чемпионы и рейтинги лиги')+'<div class="card"><div class="eyebrow">P4P / TOP 15</div><div class="empty">Рейтинг появится после первых официальных результатов VUFC.</div></div>'}
function events(){return title('VUFC / SCHEDULE','ТУРНИРЫ','Fight Night · PPV · Grand Prix')+'<div class="card"><div class="empty">Кард формируется.</div></div>'}
function live(){return title('VUFC / BROADCAST','ОКТАГОН LIVE','Раунды, эпизоды и команды углу')+'<div class="card"><div class="empty">Сейчас нет активных трансляций.</div></div>'}
function press(){return title('VUFC / MEDIA','ПРЕСС-ЦЕНТР','Новости, вызовы и интервью')+'<div class="card"><div class="empty">Публикации пока отсутствуют.</div></div>'}
function render(){
 const pages={athlete,roster,divisions,events,live,press};
 $('#view').innerHTML=pages[page]();
 document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page));
}
document.addEventListener('click',e=>{
 const nav=e.target.closest('[data-page]');
 if(nav){page=nav.dataset.page;render();return}
 const action=e.target.closest('[data-action]');
 if(action){if(action.dataset.action==='roster'){page='roster';render()}else if(action.dataset.action==='close')closeModal();return}
 const filter=e.target.closest('[data-division]');
 if(filter){division=filter.dataset.division;render();return}
 const fighter=e.target.closest('[data-fighter]');
 if(fighter){profile(Number(fighter.dataset.fighter));return}
 const contract=e.target.closest('[data-contract]');
 if(contract){requestContract(Number(contract.dataset.contract));return}
});
$('#theme').addEventListener('click',()=>document.body.classList.toggle('light'));
render();
loadData().then(()=>{if(page==='roster')render()});
</script></body></html>`;
async function telegramUser(initData, botToken) {
  if (!initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return null;
  params.delete("hash");
  const check = [...params.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>k+"="+v).join("\n");
  const enc = new TextEncoder();
  const material = await crypto.subtle.importKey("raw",enc.encode("WebAppData"),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const secret = await crypto.subtle.sign("HMAC",material,enc.encode(botToken));
  const key = await crypto.subtle.importKey("raw",secret,{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC",key,enc.encode(check)));
  const actual = [...signature].map(x=>x.toString(16).padStart(2,"0")).join("");
  if (actual !== hash) return null;
  const authDate = Number(params.get("auth_date")||0);
  if (!authDate || Date.now()/1000-authDate > 86400 || authDate > Date.now()/1000+60) return null;
  try { return JSON.parse(params.get("user")||"{}"); } catch { return null; }
}
export default {async fetch(request,env){
  const u=new URL(request.url);
  if(u.pathname==="/api/health")return Response.json({ok:true,service:"VUFC",database:!!env.DB});
  if(u.pathname==="/api/fighters"){
    const {results=[]}=await env.DB.prepare("SELECT id,first_name,last_name,nickname,weight_class,wins,losses,draws,style_archetype,status,rank,is_champion FROM fighters ORDER BY weight_class,rank IS NULL,rank,id").all();
    return Response.json({fighters:results});
  }
  if(u.pathname==="/api/events"){
    const {results=[]}=await env.DB.prepare("SELECT id,title,event_type,starts_at,status,poster_url FROM events WHERE status!='cancelled' ORDER BY starts_at").all();
    return Response.json({events:results});
  }
  if(u.pathname==="/api/requests"&&request.method==="POST"){
    if(!env.BOT_TOKEN)return Response.json({error:"Авторизация Telegram ещё не настроена."},{status:503});
    let body;try{body=await request.json()}catch{return Response.json({error:"Некорректный запрос."},{status:400})}
    const user=await telegramUser(body.initData,env.BOT_TOKEN);
    if(!user?.id)return Response.json({error:"Откройте приложение через Telegram."},{status:401});
    if(body.request_type!=="contract"||!Number.isInteger(Number(body.fighter_id)))return Response.json({error:"Некорректный тип запроса."},{status:400});
    const fighter=await env.DB.prepare("SELECT id FROM fighters WHERE id=?").bind(Number(body.fighter_id)).first();
    if(!fighter)return Response.json({error:"Боец не найден."},{status:404});
    await env.DB.prepare("INSERT INTO users (id,username,first_name) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET username=excluded.username,first_name=excluded.first_name").bind(user.id,user.username||null,user.first_name||"Игрок").run();
    const existing=await env.DB.prepare("SELECT id FROM admin_requests WHERE user_id=? AND fighter_id=? AND request_type='contract' AND status='pending'").bind(user.id,Number(body.fighter_id)).first();
    if(existing)return Response.json({ok:true,request_id:existing.id,duplicate:true});
    const result=await env.DB.prepare("INSERT INTO admin_requests (user_id,fighter_id,request_type,payload) VALUES (?,?,?,?)").bind(user.id,Number(body.fighter_id),"contract",JSON.stringify({fighter_id:Number(body.fighter_id)})).run();
    return Response.json({ok:true,request_id:result.meta?.last_row_id});
  }
  if(u.pathname.startsWith("/api/"))return Response.json({error:"Not found"},{status:404});
  return new Response(html,{headers:{"content-type":"text/html;charset=UTF-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin"}});
}};
