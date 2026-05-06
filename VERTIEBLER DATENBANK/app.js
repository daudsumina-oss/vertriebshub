// ===== DATA & CONFIG =====
import { loadData, saveData } from "./jsonbin.js";
const CATEGORIES = [
  { key:'gespraechsfuehrung', label:'Gesprächsführung', icon:'📞' },
  { key:'produktwissen', label:'Produktwissen', icon:'📚' },
  { key:'einwandbehandlung', label:'Einwandbehandlung', icon:'💬' },
  { key:'abschlusssicherheit', label:'Abschlusssicherheit', icon:'🎯' },
  { key:'gesamteindruck', label:'Gesamteindruck', icon:'⭐' }
];

const POSITIONS = [
  { min:0,  max:5,  label:'Noch nicht bewertet', icon:'⏳', color:'var(--text3)',   css:'not-rated' },
  { min:5,  max:10, label:'Nicht geeignet',      icon:'❌', color:'var(--danger)',  css:'not-suited' },
  { min:11, max:15, label:'Trainee – Einarbeitung nötig', icon:'🟡', color:'var(--warning)', css:'trainee' },
  { min:16, max:20, label:'Vertriebler – Einsatzbereit',  icon:'🟢', color:'var(--success)', css:'ready' },
  { min:21, max:25, label:'Top-Vertriebler – Sofort einsetzbar', icon:'🏆', color:'var(--gold)', css:'top' }
];

const TEAMLEITER = { atilla:'Atilla', goekhan:'Gökhan' };
function tlName(key) { return TEAMLEITER[key]||'Nicht zugewiesen'; }

// ===== AUTH =====
const USERS = [
  { username:'admin',   password:'admin123',   role:'admin',      name:'Admin (Vertriebsleiter)', tlKey:'' },
  { username:'atilla',  password:'atilla123',  role:'teamleiter', name:'Atilla (Teamleiter)',      tlKey:'atilla' },
  { username:'goekhan', password:'goekhan123', role:'teamleiter', name:'Gökhan (Teamleiter)',      tlKey:'goekhan' }
];
let currentUser = null;

function doLogin(e) {
  e.preventDefault();
  const u=document.getElementById('login-user').value.trim().toLowerCase();
  const p=document.getElementById('login-pass').value;
  const user=USERS.find(x=>x.username===u && x.password===p);
  if(!user) { document.getElementById('login-error').textContent='Falscher Benutzername oder Passwort.'; return; }
  currentUser=user;
  localStorage.setItem('session', JSON.stringify({username:user.username}));
  showApp();
}
function doLogout() {
  currentUser=null;
  localStorage.removeItem('session');
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('app-sidebar').style.display='none';
  document.getElementById('app-main').style.display='none';
  document.body.classList.remove('role-admin','role-teamleiter');
  document.getElementById('login-user').value='';
  document.getElementById('login-pass').value='';
  document.getElementById('login-error').textContent='';
}
function checkSession() {
  try {
    const s=JSON.parse(localStorage.getItem('session'));
    if(s && s.username) { const u=USERS.find(x=>x.username===s.username); if(u){currentUser=u;showApp();return;} }
  } catch(e){}
}
function showApp() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-sidebar').style.display='flex';
  document.getElementById('app-main').style.display='block';
  document.body.classList.remove('role-admin','role-teamleiter');
  document.body.classList.add('role-'+currentUser.role);
  document.getElementById('user-info').innerHTML=`<strong>${currentUser.name}</strong><br><span style="color:var(--text3)">${currentUser.role==='admin'?'👑 Administrator':'👥 Teamleiter'}</span>`;
  load(); navigate('dashboard');
}
function isAdmin() { return currentUser && currentUser.role==='admin'; }
function getVisibleData() {
  if(!currentUser) return [];
  if(currentUser.role==='admin') return state.data;
  return state.data.filter(v=>v.teamleiter===currentUser.tlKey);
}

let state = { data:[], filter:'all', currentId:null, deleteId:null, xpId:null, ratingId:null, tempRatings:{} };

// ===== SEED DATA (aus vertriebler_liste_komplett.txt) =====
const SEED_DATA = [
  { firstName:'Rashid', lastName:'Mukhwana', phone:'+49 176 74222186' },
  { firstName:'Sebastian', lastName:'Coburger', phone:'+49 162 9866442' },
  { firstName:'Louis', lastName:'Bruni', phone:'+49 170 2090517' },
  { firstName:'Viet Anh', lastName:'Le', phone:'+49 176 55238489' },
  { firstName:'Julien', lastName:'Wagner', phone:'+49 152 25714829' },
  { firstName:'Amory', lastName:'Petzel', phone:'+49 157 82542444' },
  { firstName:'Michael', lastName:'Adam', phone:'+49 176 32626535' },
  { firstName:'Steffens', lastName:'Meyer', phone:'+49 173 3847397' },
  { firstName:'Marvin Nesim', lastName:'Krauß', phone:'+49 176 22058088' },
  { firstName:'Bismark', lastName:'Kunkel', phone:'+49 176 57920440' },
  { firstName:'Benjamin', lastName:'Neusser', phone:'+49 173 6131474' },
  { firstName:'Andreas', lastName:'Seidel', phone:'+49 155 63649285' },
  { firstName:'Matthias', lastName:'Jensch', phone:'+49 155 68825737' },
  { firstName:'Manuel', lastName:'An', phone:'+49 157 84447389' },
  { firstName:'Mark', lastName:'Tetzner', phone:'+49 178 4913160' },
  { firstName:'Lars', lastName:'Wegener', phone:'+49 176 73887214' }
];

// ===== STORAGE =====
async function load() {
  try {
    const data = await loadData();
    state.data = data || [];
  } catch (e) {
    console.error('Failed to load data from jsonbin', e);
    state.data = [];
  }
  if (state.data.length === 0) {
    seedData();
    // Save the seeded data back to jsonbin
    await saveData(state.data);
  }
}
function seedData() {
  const now = new Date().toISOString();
  state.data = SEED_DATA.map((s,i) => ({
    id: 'v_seed_'+i+'_'+Math.random().toString(36).substr(2,6),
    firstName: s.firstName, lastName: s.lastName,
    email: '', phone: s.phone, address: '',
    contractType: 'hgb84', teamleiter: '', startDate: '', notes: '',
    xp: 0, ratings: {}, xpHistory: [], ratingHistory: [],
    createdAt: now, updatedAt: now
  }));
  save();
}
async function save() {\n  try {\n    await saveData(state.data);\n  } catch (e) {\n    console.error('Failed to save data to jsonbin', e);\n  }\n}
function getById(id) { return state.data.find(v=>v.id===id); }


function getTotalScore(r) {
  if(!r) return 0;
  return CATEGORIES.reduce((sum,c) => sum + (r[c.key]||0), 0);
}
function getPosition(r) {
  const total = getTotalScore(r);
  if(total===0) return POSITIONS[0];
  for(let i=POSITIONS.length-1; i>=0; i--) { if(total>=POSITIONS[i].min) return POSITIONS[i]; }
  return POSITIONS[0];
}

// ===== NAVIGATION =====
function navigate(page, id) {
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const nav=document.querySelector(`[data-page="${page}"]`);
  if(nav) nav.classList.add('active');
  document.getElementById('section-'+page).classList.add('active');
  document.querySelector('.sidebar').classList.remove('open');

  if(page==='dashboard') renderDashboard();
  else if(page==='list') renderList();
  else if(page==='add') { resetForm(); document.getElementById('form-title').textContent='Neuen Vertriebler hinzufügen'; document.getElementById('form-subtitle').textContent='Erfassen Sie die Daten des neuen Vertriebsmitarbeiters'; }
  else if(page==='detail' && id) { state.currentId=id; renderDetail(id); }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const d=getVisibleData(), total=d.length;
  const rated=d.filter(v=>getTotalScore(v.ratings)>0);
  const topPerf=rated.length? [...rated].sort((a,b)=>getTotalScore(b.ratings)-getTotalScore(a.ratings))[0] : null;
  const readyCount=d.filter(v=>{ const p=getPosition(v.ratings); return p.css==='ready'||p.css==='top'; }).length;
  const notRated=d.filter(v=>getTotalScore(v.ratings)===0).length;

  document.getElementById('kpi-grid').innerHTML=`
    <div class="kpi-card purple"><div class="kpi-label">Gesamt Vertriebler</div><div class="kpi-value">${total}</div><div class="kpi-sub">${d.filter(v=>v.contractType==='einstellung').length} Einstellung · ${d.filter(v=>v.contractType==='hgb84').length} HGB §84</div></div>
    <div class="kpi-card green"><div class="kpi-label">Einsatzbereit</div><div class="kpi-value">${readyCount}</div><div class="kpi-sub">von ${total} Vertrieblern</div></div>
    <div class="kpi-card blue"><div class="kpi-label">Top-Performer</div><div class="kpi-value" style="font-size:1.3rem;">${topPerf?topPerf.firstName+' '+topPerf.lastName:'—'}</div><div class="kpi-sub">${topPerf?getTotalScore(topPerf.ratings)+'/25 Punkte':''}</div></div>
    <div class="kpi-card yellow"><div class="kpi-label">Noch nicht bewertet</div><div class="kpi-value">${notRated}</div><div class="kpi-sub">Bewertung ausstehend</div></div>`;

  // Position distribution
  const posColors=['var(--text3)','var(--danger)','var(--warning)','var(--success)','var(--gold)'];
  const dist=POSITIONS.map((p,i)=>({ ...p, count:d.filter(v=>getPosition(v.ratings).css===p.css).length, clr:posColors[i] }));
  document.getElementById('level-dist').innerHTML=dist.map(p=>`
    <div class="level-dist-row"><div class="level-dist-label">${p.icon} ${p.label.split('–')[0].trim()}</div>
    <div class="level-dist-bar"><div class="level-dist-fill" style="width:${total?Math.round(p.count/total*100):0}%;background:${p.clr}"></div></div>
    <div class="level-dist-count">${p.count}</div></div>`).join('');

  // Activities
  const allActs=[];
  d.forEach(v=>{ if(v.ratingHistory) v.ratingHistory.forEach(h=>allActs.push({date:h.date,name:v.firstName+' '+v.lastName,type:'rating',action:'Bewertet ('+getTotalScore(h.ratings)+'/25 Pkt.)'})); });
  d.forEach(v=>allActs.push({date:v.createdAt,name:v.firstName+' '+v.lastName,type:'new',action:'Neu aufgenommen'}));
  allActs.sort((a,b)=>new Date(b.date)-new Date(a.date));
  const recent=allActs.slice(0,8);
  document.getElementById('dashboard-activities').innerHTML=recent.length? recent.map(a=>`
    <div class="activity-item"><div class="activity-icon ${a.type}"><span>${a.type==='rating'?'⭐':'🆕'}</span></div>
    <div class="activity-text"><strong>${a.name}</strong> — ${a.action}</div>
    <div class="activity-date">${formatDate(a.date)}</div></div>`).join('')
    : '<div class="empty-state"><div class="icon">📋</div><p>Noch keine Aktivitäten</p></div>';
}

// ===== LIST =====
function setFilter(f, el) {
  state.filter=f;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  renderList();
}

function renderList() {
  const search=(document.getElementById('search-input').value||'').toLowerCase();
  let filtered=getVisibleData().filter(v=>{
    if(state.filter!=='all'&&v.contractType!==state.filter) return false;
    if(search&&!(v.firstName+' '+v.lastName).toLowerCase().includes(search)) return false;
    return true;
  });
  filtered.sort((a,b)=>getTotalScore(b.ratings)-getTotalScore(a.ratings));
  const grid=document.getElementById('vertriebler-grid');
  const empty=document.getElementById('empty-list');
  if(!filtered.length) { grid.innerHTML=''; empty.style.display='block'; return; }
  empty.style.display='none';
  grid.innerHTML=`<table class="v-table">
    <thead><tr>
      <th>#</th><th>Name</th><th>Telefon</th><th>Vertrag</th><th>Teamleiter</th><th>Punkte</th><th>Position</th><th></th>
    </tr></thead>
    <tbody>${filtered.map((v,i)=>{
      const pos=getPosition(v.ratings), score=getTotalScore(v.ratings);
      return `<tr class="v-row" onclick="navigate('detail','${v.id}')">
        <td class="row-nr">${i+1}</td>
        <td><div style="display:flex;align-items:center;gap:10px;">
          <div class="v-avatar" style="width:36px;height:36px;font-size:.8rem;">${v.firstName[0]}${v.lastName[0]}</div>
          <span class="v-name">${v.firstName} ${v.lastName}</span>${v.status==='neu'?'<span style="background:#6366f1;color:white;font-size:.6rem;padding:2px 7px;border-radius:10px;font-weight:700;margin-left:6px;">🆕 NEU</span>':''}</div></td>
        <td>${v.phone||'—'}</td>
        <td><span class="v-contract ${v.contractType}">${v.contractType==='einstellung'?'Einstellung':'HGB §84'}</span></td>
        <td>${v.teamleiter?'👥 '+tlName(v.teamleiter):'<span style="color:var(--text3)">—</span>'}</td>
        <td><strong>${score}</strong>/25</td>
        <td style="color:${pos.color};font-weight:600;">${pos.icon} ${pos.label.split('–')[0].trim()}</td>
        <td><button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();openRatingModal('${v.id}')">⭐</button></td>
      </tr>`;
    }).join('')}</tbody></table>`;
}

// ===== FORM =====
function resetForm() {
  document.getElementById('vertriebler-form').reset();
  document.getElementById('edit-id').value='';
  document.getElementById('startDate').value=new Date().toISOString().split('T')[0];
}

function editVertriebler(id) {
  const v=getById(id); if(!v) return;
  navigate('add');
  document.getElementById('form-title').textContent='Vertriebler bearbeiten';
  document.getElementById('form-subtitle').textContent=v.firstName+' '+v.lastName;
  document.getElementById('edit-id').value=v.id;
  document.getElementById('firstName').value=v.firstName;
  document.getElementById('lastName').value=v.lastName;
  document.getElementById('email').value=v.email||'';
  document.getElementById('phone').value=v.phone||'';
  document.getElementById('address').value=v.address||'';
  document.getElementById('contractType').value=v.contractType;
  document.getElementById('teamleiter').value=v.teamleiter||'';
  document.getElementById('startDate').value=v.startDate||'';
  document.getElementById('notes').value=v.notes||'';
}

function saveVertriebler(e) {
  e.preventDefault();
  const editId=document.getElementById('edit-id').value;
  const data={
    firstName:document.getElementById('firstName').value.trim(),
    lastName:document.getElementById('lastName').value.trim(),
    email:document.getElementById('email').value.trim(),
    phone:document.getElementById('phone').value.trim(),
    address:document.getElementById('address').value.trim(),
    contractType:document.getElementById('contractType').value,
    teamleiter:document.getElementById('teamleiter').value,
    startDate:document.getElementById('startDate').value,
    notes:document.getElementById('notes').value.trim()
  };
  if(editId) {
    const v=getById(editId); if(!v) return;
    Object.assign(v, data, { updatedAt:new Date().toISOString() });
    showToast('Vertriebler aktualisiert','success');
  } else {
    const newV={ id:generateId(), ...data, xp:0, ratings:{}, ratingHistory:[], createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() };
    state.data.push(newV);
    showToast('Vertriebler hinzugefügt','success');
  }
  save(); navigate('list');
}

// ===== DETAIL =====
function renderDetail(id) {
  const v=getById(id); if(!v) { navigate('list'); return; }
  const pos=getPosition(v.ratings), score=getTotalScore(v.ratings), pct=Math.round(score/25*100);
  const c=document.getElementById('detail-content');
  c.innerHTML=`
    <div class="detail-header">
      <div class="detail-avatar">${v.firstName[0]}${v.lastName[0]}</div>
      <div class="detail-info"><h3>${v.firstName} ${v.lastName}</h3>
        <span class="v-contract ${v.contractType}" style="margin-top:6px">${v.contractType==='einstellung'?'Einstellung (Festanstellung)':'HGB §84 (Handelsvertreter)'}</span>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary btn-sm" onclick="openRatingModal('${v.id}')">⭐ Bewerten</button>
        ${isAdmin()?`<button class="btn btn-secondary btn-sm" onclick="editVertriebler('${v.id}')">✏️ Bearbeiten</button>
        <button class="btn btn-danger btn-sm" onclick="openDeleteModal('${v.id}')">🗑️</button>`:''}
      </div>
    </div>
    <div class="detail-grid">
      <div class="card" style="grid-column:1/-1;">
        <h3 style="font-size:1.1rem;margin-bottom:20px;">📊 Positions-Auswertung</h3>
        <div style="display:flex;align-items:center;gap:24px;padding:20px;background:var(--bg2);border-radius:var(--radius-lg);border:2px solid ${pos.color}40;">
          <div style="font-size:3rem;">${pos.icon}</div>
          <div style="flex:1;">
            <div style="font-size:1.4rem;font-weight:800;color:${pos.color};">${pos.label}</div>
            <div style="font-size:.88rem;color:var(--text2);margin-top:4px;">${score} von 25 Punkten (${pct}%)</div>
            <div class="xp-bar" style="height:10px;margin-top:10px;"><div class="xp-bar-fill" style="width:${pct}%;background:${pos.color};"></div></div>
          </div>
        </div>
      </div>
      <div class="card">
        <h3 style="font-size:1rem;margin-bottom:16px;">📋 Persönliche Daten</h3>
        <div class="detail-field"><div class="label">Telefon</div><div class="value">${v.phone||'—'}</div></div>
        <div class="detail-field"><div class="label">E-Mail</div><div class="value">${v.email||'—'}</div></div>
        <div class="detail-field"><div class="label">Adresse</div><div class="value">${v.address||'—'}</div></div>
        <div class="detail-field"><div class="label">Vertrag</div><div class="value">${v.contractType==='einstellung'?'Einstellung':'HGB §84'}</div></div>
        <div class="detail-field"><div class="label">Startdatum</div><div class="value">${v.startDate?formatDate(v.startDate):'—'}</div></div>
        <div class="detail-field">
          <div class="label">👥 Teamleiter</div>
          <div class="value" style="display:flex;align-items:center;gap:10px;">
            ${isAdmin()?`<select id="detail-tl" onchange="assignTeamleiter('${v.id}',this.value)" style="background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius);padding:8px 12px;color:var(--text);font-size:.88rem;font-family:inherit;cursor:pointer;outline:none;">
              <option value="" ${!v.teamleiter?'selected':''}>— Nicht zugewiesen —</option>
              <option value="atilla" ${v.teamleiter==='atilla'?'selected':''}>Atilla</option>
              <option value="goekhan" ${v.teamleiter==='goekhan'?'selected':''}>Gökhan</option>
            </select>
            <span style="font-size:.78rem;color:var(--text3);">Änderung wird sofort gespeichert</span>`
            :`<strong>${tlName(v.teamleiter)}</strong>`}
          </div>
        </div>
        <div class="detail-field"><div class="label">Notizen</div><div class="value">${v.notes||'—'}</div></div>
      </div>
      <div class="card">
        <h3 style="font-size:1rem;margin-bottom:16px;">⭐ Bewertung (${score}/25 Punkte)</h3>
        ${CATEGORIES.map(cat=>{
          const val=v.ratings[cat.key]||0;
          return `<div class="rating-row"><span class="rating-label">${cat.icon} ${cat.label}</span><div class="stars-display">${starsHTML(val)}</div></div>`;
        }).join('')}
      </div>
      <div class="card" style="grid-column:1/-1;">
        <h3 style="font-size:1rem;margin-bottom:16px;">📊 Kompetenzprofil</h3>
        <div class="radar-container">${renderRadar(v.ratings)}</div>
      </div>
    </div>
    <div style="margin-top:16px"><button class="btn btn-secondary" onclick="navigate('list')">← Zurück zur Liste</button></div>`;
}

// ===== RADAR CHART =====
function renderRadar(ratings) {
  const size=220, cx=size/2, cy=size/2, r=80;
  const cats=CATEGORIES, n=cats.length;
  const angleStep=(2*Math.PI)/n, startAngle=-Math.PI/2;
  function polar(angle,radius) { return { x:cx+radius*Math.cos(angle), y:cy+radius*Math.sin(angle) }; }

  let svg=`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`;
  // Grid
  for(let s=1;s<=5;s++) {
    const pts=[]; for(let i=0;i<n;i++) { const p=polar(startAngle+i*angleStep,r*s/5); pts.push(`${p.x},${p.y}`); }
    svg+=`<polygon points="${pts.join(' ')}" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`;
  }
  // Axes
  for(let i=0;i<n;i++) { const p=polar(startAngle+i*angleStep,r); svg+=`<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`; }
  // Data
  const dataPts=[]; for(let i=0;i<n;i++) { const val=(ratings[cats[i].key]||0)/5; const p=polar(startAngle+i*angleStep,r*val); dataPts.push(`${p.x},${p.y}`); }
  svg+=`<polygon points="${dataPts.join(' ')}" fill="rgba(99,102,241,0.2)" stroke="var(--primary)" stroke-width="2"/>`;
  for(const pt of dataPts) { const[x,y]=pt.split(','); svg+=`<circle cx="${x}" cy="${y}" r="3" fill="var(--primary)"/>`; }
  // Labels
  for(let i=0;i<n;i++) { const p=polar(startAngle+i*angleStep,r+18); svg+=`<text x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle" fill="var(--text2)" font-size="10">${cats[i].icon}</text>`; }
  svg+=`</svg>`;
  return svg;
}


// ===== TEAMLEITER =====
function assignTeamleiter(id, tl) {
  const v=getById(id); if(!v) return;
  const oldTl=v.teamleiter;
  v.teamleiter=tl;
  v.updatedAt=new Date().toISOString();
  save();
  if(tl) showToast(`👥 ${v.firstName} an ${tlName(tl)} übergeben!`,'success');
  else showToast(`Teamleiter-Zuweisung entfernt`,'success');
}

// ===== RATING MODAL =====
function openRatingModal(id) {
  state.ratingId=id; const v=getById(id);
  state.tempRatings={...v.ratings};
  document.getElementById('rating-modal-name').textContent=`Für: ${v.firstName} ${v.lastName}`;
  renderRatingCategories();
  document.getElementById('modal-rating').classList.add('active');
}
function renderRatingCategories() {
  document.getElementById('rating-categories').innerHTML=CATEGORIES.map(cat=>{
    const val=state.tempRatings[cat.key]||0;
    return `<div class="rating-row"><span class="rating-label">${cat.icon} ${cat.label}</span>
      <div class="stars">${[1,2,3,4,5].map(s=>`<span class="star ${s<=val?'filled':''}" onclick="setTempRating('${cat.key}',${s})">★</span>`).join('')}</div></div>`;
  }).join('');
}
function setTempRating(key,val) { state.tempRatings[key]=val; renderRatingCategories(); }
function saveRating() {
  const v=getById(state.ratingId); if(!v) return;
  v.ratings={...state.tempRatings};
  if(!v.ratingHistory) v.ratingHistory=[];
  v.ratingHistory.push({ date:new Date().toISOString(), ratings:{...state.tempRatings} });
  save(); closeModal('modal-rating');
  showToast('Bewertung gespeichert!','success');
  renderDetail(v.id);
}

// ===== DELETE =====
function openDeleteModal(id) {
  state.deleteId=id; const v=getById(id);
  document.getElementById('delete-msg').innerHTML=`Möchten Sie <strong>${v.firstName} ${v.lastName}</strong> wirklich unwiderruflich löschen? Alle Daten, XP und Bewertungen gehen verloren.`;
  document.getElementById('modal-delete').classList.add('active');
}
function confirmDelete() {
  state.data=state.data.filter(v=>v.id!==state.deleteId);
  save(); closeModal('modal-delete');
  showToast('Vertriebler gelöscht','success');
  navigate('list');
}

// ===== HELPERS =====
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function generateId() { return 'v_'+Date.now()+'_'+Math.random().toString(36).substr(2,6); }
function formatDate(d) { if(!d) return '—'; try { return new Date(d).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}); } catch(e) { return d; } }
function starsHTML(val) { let h=''; for(let i=1;i<=5;i++) h+=`<span class="star ${i<=val?'filled':''}">★</span>`; return h; }
function showToast(msg, type='success') {
  const c=document.getElementById('toast-container');
  const t=document.createElement('div'); t.className='toast '+type;
  t.innerHTML=`<span>${type==='success'?'✅':'❌'}</span> ${msg}`;
  c.appendChild(t); setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(10px)'; t.style.transition='.3s'; setTimeout(()=>t.remove(),300); },3000);
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(m=>{
  m.addEventListener('click',e=>{ if(e.target===m) m.classList.remove('active'); });
});

// ===== INIT =====
checkSession();
// Ensure data is loaded before UI interactions
load();
