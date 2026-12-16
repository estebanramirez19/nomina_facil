const $ = s => document.querySelector(s),
  app = $('#app'),
  modal = $('#modal'),
  I = (k, n = 19) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k] || icons.FileText}</svg>`,
  cash = n => '$' + Math.round(n).toLocaleString('es-CL'),
  esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", "&#39;"),
  btn = (t, a, i = '', c = '') => `<button type="button" class="${c}" onclick="${a}" aria-label="${t || i}">${i ? I(i, 17) : ''}${t}</button>`,
  link = (t, a) => btn(t, a, '', 'link'),
  tag = t => `<span class="tag ${['Pendiente', 'En revisión', 'Borrador', 'Abierto', 'Solicitada'].includes(t) ? 'orange' : ['Inactivo', 'Rechazada', 'Revocada', 'Cerrado'].includes(t) ? 'purple' : 'green'}">${t}</span>`,
  ico = (i, c = '') => `<span class="ico ${c}">${I(i, 21)}</span>`;
const brand = `<div class="brand"><svg viewBox="0 0 40 40" width="35" height="35"><rect width="40" height="40" fill="#225bec" rx="11"/><path d="M10 28V12L29 28V12" stroke="white" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="M10 28v-8" stroke="#98ceff" stroke-width="5" stroke-linecap="round"/></svg><span>Nómina <b>Fácil</b></span></div>`;
const art = `<svg class="art" viewBox="0 0 1100 210" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fog"><stop stop-color="#1748dc"/><stop offset=".49" stop-color="#2361f6" stop-opacity=".5"/><stop offset="1" stop-color="#91cbff" stop-opacity="0"/></linearGradient><linearGradient id="hill" x2="0" y2="1"><stop stop-color="#4277f1"/><stop offset="1" stop-color="#123cb7"/></linearGradient><linearGradient id="moon" x2="0" y2="1"><stop stop-color="#f1f8ff"/><stop offset="1" stop-color="#bed7ff"/></linearGradient></defs><circle cx="903" cy="82" r="54" fill="url(#moon)"/><path fill="#accfff" opacity=".47" d="M530 86q22-11 47-8q40-16 75 0l48 8M930 52q40-15 67-7q20-10 47 1l56 6M644 45q24-11 52-5l55 5"/><path fill="#91baff" d="M270 183L531 78 575 99 659 60 747 115 838 81 915 122 1036 56 1100 86V210H270"/><path fill="#6296ff" d="M300 199L562 102 599 116 715 56 739 63 795 26 838 57 848 56 936 122 1040 80 1100 60V210H300"/><path fill="#d7ebff" d="M628 102L715 56 739 63 795 26 838 57 848 56 897 94 849 71 861 87 820 62 813 67 794 46 780 67 774 57 741 80 747 68 713 64 687 85 690 76Z"/><path fill="#3973ed" d="M795 26L784 62 762 92 779 85 733 137 882 126 834 84 825 86 799 56Z"/><path fill="url(#hill)" d="M0 210L477 118 545 144 652 105 679 115 731 91 842 151 967 108 1017 123 1100 86V210Z"/><path fill="#1545c6" d="M350 210L602 145 691 173 811 132 899 151 1041 101 1100 133V210"/><path fill="#1138aa" d="M547 210L748 163 857 193 962 143 996 151 1100 104V210"/><path fill="#0a2b91" d="M786 210L947 177 985 180 1100 138V210"/><path fill="url(#fog)" d="M0 0H1100V210H0Z"/></svg>`;
const roles = ['RR. HH.', 'Gerencia', 'Trabajador', 'Auditoría'],
  users = ['Camila Torres', 'Diego Soto', 'Valentina Rojas', 'Andrea Lagos'],
  months = 'Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' '),
  names = ['Valentina Rojas', 'Tomás Muñoz', 'Isidora Pérez', 'Matías González', 'Camila Díaz', 'Manuel Castro', 'Paula Herrera', 'Daniel Vera', 'Felipe Reyes', 'María Silva', 'Francisco Jara', 'José Vargas', 'Fernanda Ruiz', 'Carolina Lagos', 'Andrés Soto', 'Ignacio Mora', 'Catalina Cruz', 'Rafael Castro', 'Sofía Silva', 'Juan González', 'Daniela Medina', 'José Castro', 'Ana Pino', 'Mauricio Prado'];
const people = names.map((name, i) => ({
  name,
  rut: 'DEMO-' + (100 + i),
  email: 'persona' + i + '@example.test',
  cargo: ['Analista', 'Diseñador', 'Ejecutiva', 'Supervisor'][i % 4],
  area: ['Operaciones', 'Diseño', 'Ventas', 'Logística'][i % 4],
  start: '2023-0' + (1 + i % 8) + '-01',
  type: i % 5 ? 'Indefinido' : 'Plazo fijo',
  end: i % 5 ? '' : '2027-04-30',
  hours: 40,
  base: 980000 + i % 6 * 173000,
  days: 15 - i % 9,
  bank: 'Banco Demo',
  num: '•••• ' + (4011 + i),
  kind: 'Corriente',
  active: true
}));
let role = 0,
  page = 'home',
  m = 11,
  maskAmount = false,
  business = 'Andes SpA',
  paid = {},
  params = {
    rate: 9500
  },
  events = [],
  incidents = [],
  records = [{
    id: 1,
    k: 'bank',
    state: 'Pendiente',
    bank: 'Banco Centro',
    num: '•••• 7821',
    kind: 'Vista',
    author: 0,
    m: 11
  }, {
    id: 2,
    k: 'leave',
    state: 'Pendiente',
    from: '2026-12-07',
    to: '2026-12-11',
    days: 5,
    file: 'certificado_demo.pdf',
    author: 0,
    m: 11
  }, {
    id: 3,
    k: 'vac',
    state: 'Pendiente',
    from: '2026-12-14',
    to: '2026-12-18',
    days: 5,
    author: 2,
    m: 11
  }, {
    id: 0,
    k: 'vac',
    state: 'Aprobada',
    from: '2026-10-12',
    to: '2026-10-16',
    days: 5,
    m: 9
  }],
  attendance = [{
    id: 0,
    date: '2026-12-11',
    start: '08:55',
    end: '18:01',
    m: 11
  }],
  sessions = [true, true, true, true],
  matrix = [['home', 'staff', 'contracts', 'attendance', 'extra', 'vac', 'leave', 'pay', 'tax', 'bank', 'end', 'requests', 'config'], ['home', 'reports', 'bank', 'accounts', 'business'], ['home', 'profile', 'pay', 'tax', 'attendance', 'vac', 'leave', 'bank', 'requests'], ['home', 'audit', 'accounts', 'sessions', 'incidents']],
  paydata = {},
  timer;
const pages = {
  home: ['Resumen general', 'LayoutDashboard'],
  staff: ['Trabajadores', 'Users'],
  contracts: ['Contratos', 'FileText'],
  attendance: ['Asistencia', 'Clock3'],
  extra: ['Horas extras', 'Timer'],
  vac: ['Vacaciones', 'TreePalm'],
  leave: ['Licencias médicas', 'HeartPulse'],
  pay: ['Remuneraciones', 'Wallet'],
  tax: ['Cotizaciones', 'Landmark'],
  bank: ['Cuentas bancarias', 'CreditCard'],
  end: ['Finiquitos', 'ScrollText'],
  requests: ['Solicitudes', 'Inbox'],
  config: ['Configuración', 'Settings'],
  profile: ['Mi ficha', 'CircleUserRound'],
  reports: ['Reportes', 'ChartNoAxesCombined'],
  accounts: ['Usuarios y roles', 'Users'],
  business: ['Empresa', 'Building2'],
  audit: ['Auditoría', 'History'],
  sessions: ['Sesiones', 'Monitor'],
  incidents: ['Incidentes', 'ShieldAlert']
};
const title = k => role === 2 && k === 'pay' ? 'Mis liquidaciones' : pages[k][0],
  period = () => months[m] + ' 2026',
  date = () => new Date().toLocaleString('es-CL'),
  log = (t, k = page) => events.unshift([date(), users[role], title(k), t]),
  toast = t => {
    clearTimeout(timer);
    $('#toast').textContent = t;
    timer = setTimeout(() => $('#toast').textContent = '', 3500);
  },
  options = (a, v) => a.map((t, i) => `<option value="${i}" ${i == v ? 'selected' : ''}>${esc(t)}</option>`).join('');

function go(k) {
  if (!matrix[role].includes(k)) return toast('Este perfil no tiene acceso');
  page = k;
  modal.close();
  document.body.className = '';
  render();
  scrollTo(0, 0);
}

function change(v) {
  if (!allowed[v]) {
    modal.close();
    if (document.querySelector('header')) render();
    return toast('Acceso suspendido por Gerencia');
  }
  role = +v;
  sessions[role] = true;
  log('Inicio de sesión simulado', 'sessions');
  go('home');
}

function finish(t) {
  log(t);
  modal.close();
  render();
  toast(t);
}

function pop(t, s) {
  modal.innerHTML = `<div class="between"><h2>${t}</h2>${btn('', 'modal.close()', 'X', 'plain')}</div>${s}`;
  if (!modal.open) modal.showModal();
}

function help() {
  pop('Nómina Fácil · Demo', `<p>Usa el selector superior para recorrer los cuatro perfiles. Los datos son ficticios y se restablecen al recargar.</p><div class="note">Prueba un cambio de cuenta en Trabajador, revísalo en Gerencia y consulta el evento en Auditoría.</div><p>El prototipo de la Sumativa 2 documenta validaciones de empleados, acceso a liquidaciones y cambios bancarios pendientes. Las demás pantallas representan el diseño de las historias de usuario.</p><p>Solo simulación visual. No ingreses datos reales. No hay autenticación real, envío de documentos, pagos ni cálculo legal de remuneraciones.</p>${btn('Restablecer demo', 'location.reload()', 'RefreshCw')}`);
}

function row(a, b) {
  return `<div class="between line"><span class="muted">${a}</span><b>${b}</b></div>`;
}
const active = () => people.map((p, i) => i).filter(i => people[i].start.slice(0, 7) <= ym() && (!people[i].ended || people[i].ended.slice(0, 7) >= ym())),
  ym = () => '2026-' + String(m + 1).padStart(2, '0'),
  ids = () => role === 2 ? [0] : active(),
  locked = () => m < 11 || paid[m];

function calc(i, j = m) {
  let p = people[i],
    x = paydata[i + '-' + j] ??= {
      base: p.base - (p.rut.startsWith('DEMO') ? (11 - j) * 12000 : 0),
      bonus: 55000 + (i + j) % 4 * 15000,
      assign: 40000,
      h: i % 4,
      ot: params.rate,
      other: 0,
      afp: 110000,
      health: 73000,
      afc: 7000,
      apv: 0,
      tax: 9000,
      loan: 0,
      reconciled: j < 11
    };
  let income = x.base + x.bonus + x.assign + x.h * x.ot,
    deduct = x.other + x.afp + x.health + x.afc + x.apv + x.tax + x.loan;
  return {
    ...x,
    income,
    deduct,
    net: income - deduct
  };
}
const sum = (k, j = m) => ids().reduce((v, i) => v + calc(i, j)[k], 0);
const pending = () => records.filter(r => r.state === 'Pendiente' && r.m === m && (role === 0 || role === 1 && r.k === 'bank' || role === 2 && r.id === 0));

function render() {
  let nav = '',
    sections = role === 0 ? {
      home: 'Principal',
      staff: 'Personas',
      pay: 'Nómina',
      requests: 'Gestión'
    } : {
      home: 'Principal',
      profile: 'Mi espacio',
      reports: 'Administración',
      audit: 'Seguridad'
    };
  matrix[role].forEach(k => {
    if (k === 'config') return;
    nav += (sections[k] ? `<small>${sections[k]}</small>` : '') + btn(title(k), `go('${k}')`, pages[k][1], 'nav ' + (page === k ? 'active' : ''));
  });
  let time = !['staff', 'contracts', 'profile', 'accounts', 'audit', 'sessions', 'incidents', 'business', 'config'].includes(page) && role !== 3;
  app.innerHTML = `<div class="shade" onclick="document.body.className=''"></div><aside>${brand}<nav>${nav}</nav><div class="bottom">${role === 0 ? btn('Configuración', "go('config')", 'Settings', 'nav') : ''}${btn('Guía de la demo', 'help()', 'CircleHelp', 'nav')}</div></aside><div class="shell"><header><div class="row">${btn('', "document.body.classList.toggle('open')", 'Menu', 'plain mobile')}<button class="company" onclick="company()">${ico('Building2')}${esc(business)} ${I('ChevronDown', 15)}</button></div><div class="row">${btn('', 'alerts()', 'Bell', 'plain ' + (pending().length ? 'bell' : ''))}<div class="user"><span class="avatar">${users[role].split(' ').map(x => x[0]).join('')}</span><div><strong>${users[role]}</strong><select aria-label="Cambiar perfil" onchange="change(this.value)">${options(roles, role)}</select></div></div>${btn('', 'logout()', 'LogOut', 'plain')}</div></header><main><div class="between title"><div><h1>${page === 'home' && role === 2 ? 'Mi portal' : title(page)}</h1><p>${page === 'home' ? ['Revisa el estado de tu nómina y las tareas pendientes.', 'Consulta los costos y las autorizaciones de la empresa.', 'Hola, Valentina. Consulta tus pagos y solicitudes.', 'Revisa los eventos de seguridad y accesos del equipo.'][role] : esc(business) + ' · ' + roles[role]}</p></div><div class="row">${time ? `<label class="menuSelect">${I('CalendarDays', 17)}<select aria-label="Período" onchange="m=+this.value;render()">${options(months.map(x => x + ' 2026'), m)}</select></label>` : ''}${page === 'home' && role < 2 ? btn('Exportar', 'exportPay()', 'Download', 'primary') : ''}</div></div><section id="view"></section><footer>Demo interactiva · Datos ficticios · ${link('Cómo usar la demo', 'help()')}</footer></main></div>`;
  $('#view').innerHTML = page === 'home' ? dashboard() : content();
  let current = $('.active');
  if (current) current.scrollIntoView({
    block: 'nearest'
  });
}

function company() {
  pop('Organización', row('Empresa', esc(business)) + row('Perfil', roles[role]) + row('Entorno', 'Demostración') + '<p>Para cambiar de perfil, selecciona un rol junto a tu avatar.</p>' + (role === 1 ? btn('Editar empresa', "go('business')", 'Pencil') : ''));
}

function logout() {
  sessions[role] = false;
  log('Sesión cerrada', 'sessions');
  document.body.className = '';
  app.innerHTML = `<div class="signin panel">${brand}<h2>Acceso de demostración</h2><p>Selecciona una identidad ficticia.</p><div class="forms"><select id="login" class="wide">${options(users.map((x, i) => x + ' · ' + roles[i]), role)}</select>${btn('Continuar', 'loginDemo()', 'ArrowRight', 'primary wide')}</div></div>`;
}

function loginDemo() {
  let v = $('#login').value;
  if (+v === 2) return change(v);
  form('Verificación simulada', [['pin', 'Código de ejemplo · 123456', 'text', '']], d => {
    if (d.pin !== '123456') throw Error('Código incorrecto');
    change(v);
  }, 'Verificar');
}

function metric(t, v, sub, i, c, n) {
  let color = ['#326ffc', '#8861ee', '#11a581'][n],
    line = ['M0 36L12 29 21 32 34 18 47 23 61 12 74 17 92 3', 'M0 36L12 31 22 14 33 26 44 20 55 29 70 11 81 16 92 4', 'M0 34L13 27 22 32 37 15 48 24 59 17 71 21 83 9 92 12'][n];
  return `<div class="panel metric"><div class="row">${ico(i, c)}${t}</div><div class="between"><div><strong>${v}</strong><small>${sub}</small></div><svg class="graphic" width="92" height="46" viewBox="0 0 94 46"><defs><linearGradient id="s${n}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${line}V45H0Z" fill="url(#s${n})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linejoin="round"/></svg></div></div>`;
}

function chart() {
  let list = months.slice(Math.max(0, m - 5), m + 1).map((x, i) => ({
      t: x.slice(0, 3),
      v: sum('net', Math.max(0, m - 5) + i)
    })),
    max = Math.max(...list.map(x => x.v), 1),
    step = Math.ceil(max / 4000000) * 1000000;
  if (role === 2) step = Math.max(step / 2, Math.ceil(max / 400000) * 100000);
  return `<div class="panel"><div class="between"><h2>Evolución de la nómina</h2><span class="legend"><b>●</b> Líquido</span></div><svg class="chart" viewBox="0 0 536 226">${Array.from({
    length: 5
  }, (_, j) => `<text x="0" y="${15 + j * 45}" font-size="12" fill="#7888a1">$${step * (4 - j) / 1e6}M</text><path d="M48 ${11 + j * 45}H532" stroke="#e3e9f3" stroke-dasharray="4 4"/>`).join('')}${list.map(({
    t,
    v
  }, j) => {
    let x = 48 + 484 / list.length * (j + .5),
      h = Math.max(0, v / step * 45);
    return `<g><rect x="${x - 19}" y="${191 - h}" width="38" height="${h}" rx="6" fill="${j === list.length - 1 ? '#2660ed' : '#aec9ff'}"><title>${t} · ${cash(v)}</title></rect><text x="${x}" y="216" text-anchor="middle" fill="#667793" font-size="13">${t}</text></g>`;
  }).join('')}</svg></div>`;
}

function tasks() {
  let a = pending(),
    rows = a.map(r => [r.k === 'bank' ? 'Cambio de cuenta bancaria' : title(r.k), people[r.id].name, `detail(${records.indexOf(r)})`, pages[r.k][1]]);
  if (!locked() && role === 0) rows.push(['Revisar remuneraciones', period(), "go('pay')", 'Wallet']);
  return `<div class="panel"><div class="between"><h2>${role === 2 ? 'Mis solicitudes' : 'Tareas pendientes'}</h2><b class="count">${rows.length}</b></div>${rows.map(([t, s, a, i], j) => `<button class="task" onclick="${a}">${ico(i, ['', 'purple', 'green', 'orange'][j % 4])}<div>${t}<small>${esc(s)}</small></div>${I('ChevronRight', 17)}</button>`).join('') || '<p>No hay solicitudes pendientes en este período.</p>'}</div>`;
}

function alerts() {
  pop('Notificaciones', role === 3 ? '<p>Incidentes abiertos · ' + incidents.filter(x => x.state === 'Abierto').length + '</p>' + link('Ver incidentes', "go('incidents')") : tasks());
}

function dashboard() {
  if (role === 3) return '<div class="grid">' + metric('Eventos', events.length, 'Durante la demo', 'History', '', 0) + metric('Sesiones', sessions.filter(Boolean).length, 'Perfiles activos', 'Monitor', 'purple', 1) + metric('Incidentes', incidents.filter(x => x.state === 'Abierto').length, 'Por resolver', 'ShieldAlert', 'green', 2) + '</div>' + audit();
  let mine = role === 2,
    a = ids(),
    num = a.filter(i => calc(i).reconciled).length;
  return `<div class="hero">${art}<div><div class="row">${mine ? 'Mi sueldo líquido' : 'Total líquido a pagar'} ${btn('', 'maskAmount=!maskAmount;render()', maskAmount ? 'EyeOff' : 'Eye', 'plain')}</div><h1>${maskAmount ? '••••••••' : cash(sum('net'))}</h1><div class="row"><button onclick="go('${role === 1 ? 'reports' : 'pay'}')">${mine ? 'Ver liquidaciones' : role === 1 ? 'Ver reporte' : 'Ver nómina'} ${I('ArrowRight', 16)}</button><span class="tag">${locked() ? 'Pagada' : 'En revisión'}</span></div></div></div><div class="grid">${mine ? metric('Vacaciones', people[0].days, 'Días disponibles', 'TreePalm', '', 0) + metric('Horas extras', calc(0).h, period(), 'Clock3', 'purple', 1) + metric('Solicitudes', pending().length, 'Pendientes', 'Inbox', 'green', 2) : metric('Trabajadores activos', a.filter(i => people[i].active || people[i].ended > ym() + '-31').length, 'En la empresa', 'Users', '', 0) + metric('Liquidaciones', a.length, locked() ? 'Pagadas' : 'En revisión', 'ReceiptText', 'purple', 1) + metric('Cotizaciones', a.length ? Math.round(num / a.length * 100) + ' %' : '—', num + ' de ' + a.length + ' conciliadas', 'Landmark', 'green', 2)}</div><div class="duo">${chart()}${tasks()}</div>${mine ? profile() : role === 1 ? report() : workers(true)}`;
}

function table(t, h, rows, actions = '', search = true) {
  return `<div class="panel"><div class="between tools"><h2>${t}</h2><div class="row">${search ? '<input placeholder="Buscar…" aria-label="Buscar en tabla" oninput="filterRows(this)">' : ''}${actions}</div></div><div class="table"><table><thead><tr>${h.split('|').map(x => '<th>' + x + '</th>').join('')}</tr></thead><tbody>${rows.map(r => '<tr>' + r.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('')}</tbody></table><p class="empty" style="padding:15px" ${rows.length ? 'hidden' : ''}>Sin registros para esta selección.</p></div></div>`;
}

function filterRows(el) {
  let p = el.closest('.panel'),
    n = 0;
  p.querySelectorAll('tbody tr').forEach(tr => {
    tr.hidden = !tr.textContent.toLowerCase().includes(el.value.toLowerCase());
    if (!tr.hidden) n++;
  });
  p.querySelector('.empty').hidden = n > 0;
}

function person(i) {
  let p = people[i];
  return `<div class="user"><span class="avatar">${esc(p.name.split(' ').map(x => x[0]).slice(0, 2).join(''))}</span><div><strong>${esc(p.name)}</strong><small>${esc(p.cargo)}</small></div></div>`;
}

function form(t, fields, save, submit = 'Guardar', intro = '') {
  pop(t, `<form id="editor">${intro}<div class="forms">${fields.map(([k, l, type = 'text', v = '', attr = '']) => `<label class="${['textarea', 'file'].includes(type) ? 'wide' : ''}">${l}${Array.isArray(type) ? `<select name="${k}">${type.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>` : type === 'textarea' ? `<textarea required name="${k}" maxlength="500"></textarea>` : `<input type="${type}" name="${k}" ${type === 'number' ? 'min="0" max="100000000"' : ''} ${attr.includes('optional') ? '' : 'required'} ${attr} value="${esc(v)}">`}</label>`).join('')}</div><p class="err"></p><div class="row">${btn('Cancelar', 'modal.close()')}<button class="primary">${submit}</button></div></form>`);
  $('#editor').onsubmit = e => {
    e.preventDefault();
    let d = {};
    try {
      for (let el of e.target.elements) {
        if (!el.name) continue;
        let v = el.type === 'file' ? el.files[0]?.name : el.value.trim();
        if (el.required && !v) throw Error('Completa los campos obligatorios.');
        d[el.name] = el.type === 'number' ? Number(v) : v;
      }
      save(d);
    } catch (err) {
      $('.err').textContent = err.message;
    }
  };
}

function workers(short = false) {
  let c = page === 'contracts';
  return table(short ? 'Trabajadores recientes' : c ? 'Contratos laborales' : 'Equipo', c ? 'Trabajador|Contrato|Inicio|Término|Jornada|Acción' : 'Trabajador|Identificador|Área|Estado|Acción', people.map((p, i) => c ? [person(i), p.type, p.start, p.ended || p.end || 'Sin fecha', p.hours + ' h', link('Ver contrato', `employee(${i})`)] : [person(i), esc(p.rut), esc(p.area), tag(p.active ? 'Activo' : 'Inactivo'), link('Ver ficha', `employee(${i})`)]).reverse().slice(0, short ? 4 : undefined), short ? link('Ver todos', "go('staff')") : btn('Nuevo trabajador', 'editPerson()', 'Plus', 'primary'), !short);
}

function employee(i) {
  let p = people[i];
  pop('Ficha laboral', profile(i) + (!p.active ? '' : btn('Editar ficha y contrato', `editPerson(${i})`, 'Pencil', 'primary')));
}

function profile(i = 0) {
  let p = people[i],
    n = Math.max(0, (2026 - Number(p.start.slice(0, 4))) * 12 + 12 - Number(p.start.slice(5, 7)));
  return `<div class="panel">${person(i)}${row('RUT / ID', esc(p.rut)) + row('Correo', esc(p.email)) + row('Área', esc(p.area)) + row('Contrato', p.type) + row('Ingreso', p.start) + row('Término', p.ended || p.end || 'Sin fecha') + row('Antigüedad a diciembre', Math.floor(n / 12) + ' años y ' + n % 12 + ' meses') + row('Jornada semanal', p.hours + ' h') + row('Sueldo base', cash(p.base)) + row('Cuenta', esc(p.bank + ' ' + p.num))}${role === 2 ? link('Actualizar correo', 'contact()') : ''}</div>`;
}

function contact() {
  form('Correo de contacto', [['email', 'Correo de ejemplo', 'email', people[0].email]], d => {
    Object.assign(people[0], d);
    finish('Contacto actualizado');
  });
}

function editPerson(i = -1) {
  let p = people[i] || {};
  form(i < 0 ? 'Nuevo trabajador' : 'Editar ficha y contrato', [['name', 'Nombre completo', 'text', p.name], ['rut', 'RUT o ID ficticio', 'text', p.rut], ['email', 'Correo', 'email', p.email], ['cargo', 'Cargo', 'text', p.cargo], ['area', 'Centro de costo', 'text', p.area], ['type', 'Contrato', ['Indefinido', 'Plazo fijo'], p.type], ['start', 'Fecha de ingreso', 'date', p.start || '2026-12-01', 'max="2026-12-31"'], ['end', 'Término (plazo fijo)', 'date', p.end, 'optional'], ['hours', 'Horas semanales', 'number', p.hours || 40], ['base', 'Sueldo base CLP', 'number', p.base]], d => {
    if (!d.base || !d.hours || d.hours > 168 || d.type === 'Plazo fijo' && !d.end || d.end && d.end < d.start) throw Error('Revisa sueldo, jornada y fechas del contrato.');
    if (people.some((q, j) => j !== i && q.rut.toLowerCase() === d.rut.toLowerCase())) throw Error('El identificador ya existe.');
    if (d.type === 'Indefinido') d.end = '';
    if (i < 0) people.push({
      ...d,
      days: 0,
      bank: 'Sin registrar',
      num: '',
      active: true
    });else {
      Object.assign(p, d);
      if (!paid[11] && paydata[i + '-11']) paydata[i + '-11'].base = d.base;
    }
    finish('Ficha y contrato guardados · ' + (i < 0 ? people.length : i + 1));
  });
}

function csv(name, rows) {
  let data = rows.map(r => r.map(x => '"' + String(x).replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"').join(';')).join('\r\n');
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF' + data], {
    type: 'text/csv;charset=utf-8'
  }));
  a.download = name + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  log('Exportación de ' + name);
  toast('Archivo CSV generado');
}

function exportPay() {
  csv('Nomina-' + ym(), [['Trabajador', 'Período', 'Haberes', 'Descuentos', 'Líquido'], ...ids().map(i => {
    let x = calc(i);
    return [people[i].name, period(), x.income, x.deduct, x.net];
  })]);
}
const labels = {
  base: 'Sueldo base',
  bonus: 'Bonos',
  assign: 'Asignaciones',
  h: 'Horas extras',
  ot: 'Valor por hora',
  other: 'Otros descuentos',
  afp: 'AFP',
  health: 'Salud',
  afc: 'AFC',
  apv: 'APV',
  tax: 'Impuesto de 2ª categoría',
  loan: 'Préstamos'
};

function slip(i) {
  if (role === 2 && i !== 0) return;
  let x = calc(i);
  log('Consulta de liquidación · ' + (i + 1), 'pay');
  pop('Liquidación · ' + period(), `<p>${esc(business)} · ${esc(people[i].name)} · ${locked() ? 'Pagada' : 'Borrador'}</p>${Object.entries(labels).map(([k, l]) => row(l, k === 'h' ? x[k] : cash(x[k]))).join('')}${row('Total haberes', cash(x.income)) + row('Total descuentos', cash(x.deduct)) + row('Líquido', cash(x.net))}<p>Ejemplo académico sin validez legal. Importes simulados.</p>${btn('Imprimir / Guardar PDF', 'window.print()', 'FileDown', 'primary')}`);
}

function editPay(i) {
  let x = calc(i),
    ks = page === 'extra' ? ['h', 'ot'] : page === 'tax' ? Object.keys(labels).slice(6) : Object.keys(labels).slice(0, 6);
  form(title(page) + ' · ' + esc(people[i].name), ks.map(k => [k, labels[k], 'number', x[k]]), d => {
    let y = {
      ...x,
      ...d
    };
    if (!y.base || y.base + y.bonus + y.assign + y.h * y.ot < y.other + y.afp + y.health + y.afc + y.apv + y.tax + y.loan) throw Error('Revisa el sueldo y los descuentos.');
    Object.assign(paydata[i + '-' + m], d, {
      reconciled: false
    });
    finish('Valores actualizados · ' + period() + ' · ficha ' + (i + 1));
  }, 'Guardar', '<p>Montos ficticios en CLP. Al modificar el período se deberá volver a conciliar.</p>');
}

function reconcile(i) {
  paydata[i + '-' + m].reconciled = true;
  finish('Cotizaciones conciliadas · ' + (i + 1));
}

function closePay() {
  if (ids().some(i => !calc(i).reconciled)) return pop('Falta conciliar', '<p>Revisa las cotizaciones pendientes antes de cerrar la nómina.</p>' + btn('Ir a cotizaciones', "go('tax')", 'Landmark', 'primary'));
  if (ids().some(i => !people[i].num)) return pop('Faltan cuentas', '<p>Registra las cuentas antes de simular el pago.</p>' + link('Ir a cuentas', "go('bank')"));
  pop('Confirmar pago simulado', row(period(), cash(sum('net'))) + '<p>El período quedará cerrado en esta demo. No se enviará dinero.</p>' + btn('Cerrar y simular pago', "paid[m]=true;finish('Pago simulado · '+period())", 'Check', 'primary'));
}

function payroll() {
  let tax = page === 'tax',
    ot = page === 'extra',
    editable = role === 0 && !locked();
  return table(period(), tax ? 'Trabajador|AFP|Salud|AFC|APV|Impuesto|Préstamo|Estado|Acción' : ot ? 'Trabajador|Horas|Tarifa|Total|Acción' : 'Trabajador|Haberes|Descuentos|Líquido|Estado|Acción', ids().map(i => {
    let x = calc(i),
      edit = editable ? link('Editar', `editPay(${i})`) : '';
    return [person(i), ...(tax ? [...[x.afp, x.health, x.afc, x.apv, x.tax, x.loan].map(cash), tag(x.reconciled ? 'Conciliada' : 'Pendiente'), edit + (editable && !x.reconciled ? link('Conciliar', `reconcile(${i})`) : '')] : ot ? [x.h, cash(x.ot), cash(x.h * x.ot), edit] : [cash(x.income), cash(x.deduct), cash(x.net), tag(locked() ? 'Pagada' : 'Borrador'), link('Liquidación', `slip(${i})`) + edit])];
  }), editable ? tax ? btn('Conciliar período', "ids().forEach(i=>paydata[i+'-'+m].reconciled=true);finish('Período conciliado')", 'Check', 'primary') : ot ? '' : btn('Simular pago', 'closePay()', 'Wallet', 'primary') : '', role !== 2) + '<div class="note">Cifras de ejemplo en pesos chilenos. Selecciona otro mes para consultar el historial. Los períodos pagados son de solo lectura.</div>';
}

function report() {
  return table('Costos por área', 'Centro de costo|Personas|Haberes|Descuentos|Líquido', [...new Set(ids().map(i => people[i].area))].map(area => {
    let a = ids().filter(i => people[i].area === area);
    return [esc(area), a.length, ...['income', 'deduct', 'net'].map(k => cash(a.reduce((s, i) => s + calc(i)[k], 0)))];
  }), link('Exportar CSV', 'exportPay()'));
}

function recordView() {
  let k = page,
    bank = k === 'bank',
    mine = role === 2,
    list = records.filter(r => (r.k === k || k === 'requests' && (!mine || ['Renuncia', 'Denuncia'].includes(r.type))) && r.m === m && (!mine || !r.id)),
    action = k === 'requests' ? mine ? btn('Enviar solicitud', 'requestForm()', 'Plus', 'primary') : '' : role === 1 || mine && k === 'leave' || m !== 11 ? '' : btn(bank ? 'Cambiar cuenta' : k === 'leave' ? 'Registrar licencia' : k === 'end' ? 'Registrar finiquito' : 'Solicitar vacaciones', 'requestForm()', 'Plus', 'primary');
  return (bank ? table('Cuentas vigentes', 'Titular|Banco|Tipo|Número', ids().map(i => {
    let p = people[i];
    return [person(i), esc(p.bank), p.kind || '—', esc(p.num)];
  }), action, !mine) + '<br>' : k === 'vac' ? table('Saldo de vacaciones', 'Trabajador|Días disponibles', ids().map(i => [person(i), people[i].days]), action, !mine) + '<br>' : '') + table(bank ? 'Historial de cambios' : period(), 'Trabajador|Trámite|Detalle|Estado|Acción', list.map(r => [person(r.id), r.type || title(r.k), esc(r.num || r.days && r.days + ' días' || r.from || period()), tag(r.state), link('Revisar', `detail(${records.indexOf(r)})`)]), bank || k === 'vac' ? '' : action, !mine);
}

function requestForm() {
  let k = page,
    mine = role === 2,
    a = ids().filter(i => people[i].active),
    fields = mine ? [] : [['person', 'Trabajador', a.map(i => people[i].name + ' · ' + people[i].rut)]];
  if (!a.length) return toast('No hay personas activas');
  if (k === 'bank') fields.push(['bank', 'Banco', ['Banco Centro', 'Banco Demo', 'Banco Sur']], ['kind', 'Tipo', ['Corriente', 'Vista', 'Ahorro']], ['num', 'Número ficticio', 'text', '', 'pattern="[0-9]{6,18}" placeholder="6 a 18 dígitos"']);else if (k === 'requests') fields.push(['type', 'Tipo', ['Denuncia', 'Renuncia']], ['text', 'Descripción ficticia', 'textarea']);else if (k === 'end') fields.push(['type', 'Causal', ['Renuncia', 'Despido', 'Fin de contrato']], ['from', 'Último día', 'date', '2026-12-31', 'min="2026-12-01" max="2026-12-31"'], ['amount', 'Finiquito simulado CLP', 'number']);else {
    fields.push(['from', 'Desde', 'date', '2026-12-14', 'min="2026-12-01" max="2026-12-31"'], ['to', 'Hasta', 'date', '2026-12-18', 'max="2027-12-31"']);
    if (k === 'leave') fields.push(['file', 'Certificado ficticio (solo nombre)', 'file', '', 'accept=".pdf,.jpg,.png"']);
  }
  form(title(k), fields, d => {
    let id = mine ? 0 : a[fields[0][2].indexOf(d.person)],
      p = people[id];
    if (d.num) {
      if (records.some(r => r.k === k && r.id === id && r.state === 'Pendiente')) throw Error('Ya hay una solicitud pendiente para este titular.');
      d.num = '•••• ' + d.num.slice(-4);
    }
    if (d.from && d.from < p.start) throw Error('Fecha anterior al ingreso.');
    if (d.to) {
      d.days = 1 + (Date.parse(d.to) - Date.parse(d.from)) / 86400000;
      if (d.days < 1 || k === 'vac' && d.days > p.days) throw Error('Revisa las fechas y el saldo disponible.');
      if (records.some(r => r.id === id && r.to && r.state !== 'Rechazada' && d.from <= r.to && d.to >= r.from)) throw Error('El período coincide con otra ausencia.');
    }
    if (k === 'end') {
      p.active = false;
      p.ended = d.from;
    }
    records.unshift({
      ...d,
      k,
      id,
      m,
      state: k === 'end' ? 'Cerrado' : 'Pendiente',
      author: role
    });
    finish('Registro guardado · ficha ' + (id + 1));
  }, k === 'end' ? 'Finalizar contrato' : 'Enviar', k === 'end' ? '<p>La ficha pasará a estado inactivo.</p>' : '<p>Usa solo datos ficticios. No se envían archivos ni solicitudes reales.</p>');
}

function detail(n) {
  let r = records[n],
    p = people[r.id],
    ok = r.state === 'Pendiente' && (r.k === 'bank' ? role === 1 && r.author !== role : role === 0);
  pop(r.type || title(r.k), row('Trabajador', esc(p.name)) + row('Estado', r.state) + (r.num ? row('Cuenta vigente', esc(p.num)) + row('Cuenta solicitada', esc(r.bank + ' · ' + r.kind + ' ' + r.num)) : '') + (r.from ? row('Fecha', r.from + (r.to ? ' al ' + r.to : '')) : '') + (r.days ? row('Días de ejemplo', r.days) : '') + (r.file ? row('Certificado', esc(r.file)) : '') + (r.amount != null ? row('Monto', cash(r.amount)) : '') + (r.text ? '<p>' + esc(r.text) + '</p>' : '') + row('Solicitante', roles[r.author ?? 2]) + (r.reviewer ? row('Revisión', r.reviewer) : '') + (r.k === 'bank' ? '<p>Solo Gerencia puede autorizar una cuenta solicitada por otro perfil.</p>' : '') + (ok ? `<div class="row" style="margin-top:18px">${btn('Rechazar', `review(${n},false)`)}${btn(r.k === 'requests' ? 'Marcar atendida' : 'Aprobar', `review(${n},true)`, 'Check', 'primary')}</div>` : ''));
}

function review(n, yes) {
  let r = records[n],
    p = people[r.id];
  if (r.state !== 'Pendiente' || (r.k === 'bank' ? role !== 1 || r.author === role : role !== 0)) return;
  if (yes && r.k === 'bank') Object.assign(p, {
    bank: r.bank,
    kind: r.kind,
    num: r.num
  });
  if (yes && r.k === 'vac') {
    if (r.days > p.days) return toast('Saldo insuficiente');
    p.days -= r.days;
  }
  r.state = yes ? r.k === 'requests' ? 'Atendida' : 'Aprobada' : 'Rechazada';
  r.reviewer = users[role];
  log(r.state + ' · ficha ' + (r.id + 1), r.k);
  modal.close();
  render();
  toast('Solicitud ' + r.state.toLowerCase());
}

function clock() {
  let now = new Date().toLocaleTimeString('es-CL'),
    a = attendance.find(x => !x.end && x.id === 0);
  if (a) a.end = now;else attendance.unshift({
    id: 0,
    date: new Date().toLocaleDateString('es-CL'),
    start: now,
    m: 11
  });
  finish(a ? 'Salida registrada' : 'Entrada registrada');
}

function audit() {
  return table('Historial de operaciones', 'Fecha y hora|Usuario|Módulo|Evento', events.map(a => a.map(esc)), link('Exportar CSV', "csv('Eventos',[['Fecha','Usuario','Módulo','Evento'],...events])"));
}

function incident() {
  form('Nuevo incidente', [['type', 'Clasificación', ['Acceso', 'Disponibilidad', 'Integridad']], ['level', 'Prioridad', ['P1', 'P2', 'P3', 'P4']], ['text', 'Descripción ficticia', 'textarea']], d => {
    incidents.unshift({
      ...d,
      state: 'Abierto'
    });
    finish('Incidente registrado');
  });
}

function rights(i) {
  pop(roles[i], '<p>Acceso de demostración para ' + users[i] + '</p>' + matrix[i].map(k => row(pages[k][0], I('Check'))).join('') + (role === 1 ? btn('Administrar acceso', `access(${i})`, 'KeyRound', 'primary') : ''));
}
let allowed = [true, true, true, true];

function access(i) {
  if (i === 1) return toast('No puedes revocar tu propio acceso');
  allowed[i] = !allowed[i];
  if (!allowed[i]) sessions[i] = false;
  finish('Acceso ' + (allowed[i] ? 'habilitado' : 'suspendido') + ' · ' + roles[i]);
}

function content() {
  switch (page) {
    case 'staff':
    case 'contracts':
      return workers();
    case 'pay':
    case 'tax':
    case 'extra':
      return payroll();
    case 'reports':
      return report() + '<br>' + chart();
    case 'profile':
      return profile();
    case 'attendance':
      return table('Registro de jornada', 'Trabajador|Fecha|Entrada|Salida', attendance.filter(x => x.m === m && (role === 0 || x.id === 0)).map(x => [person(x.id), x.date, x.start, x.end || 'En curso']), role === 2 && m === 11 ? btn(attendance.some(x => !x.end) ? 'Registrar salida' : 'Registrar entrada', 'clock()', 'Clock3', 'primary') : '');
    case 'audit':
      return audit();
    case 'sessions':
      return table('Accesos simulados', 'Usuario|Rol|Estado|Acción', users.map((x, i) => [x, roles[i], tag(sessions[i] ? 'Activa' : 'Revocada'), sessions[i] && role !== i ? link('Revocar', `sessions[${i}]=false;finish('Sesión revocada · '+roles[${i}])`) : '—']));
    case 'incidents':
      return table('Seguimiento', 'Tipo|Prioridad|Descripción|Estado|Acción', incidents.map((x, i) => [x.type, x.level, esc(x.text), tag(x.state), x.state === 'Abierto' ? link('Resolver', `incidents[${i}].state='Resuelto';finish('Incidente resuelto')`) : '—']), btn('Nuevo incidente', 'incident()', 'Plus', 'primary'));
    case 'accounts':
      return table('Perfiles de la empresa', 'Usuario|Rol|Acceso|Acción', users.map((x, i) => [x, roles[i], tag(allowed[i] ? 'Activo' : 'Inactivo'), link('Ver permisos', `rights(${i})`)]));
    case 'business':
      return '<div class="panel">' + row('Nombre', esc(business)) + row('Moneda', 'CLP') + link('Editar empresa', "form('Empresa',[['name','Nombre','text',business]],d=>{business=d.name;finish('Empresa actualizada')})") + '</div>';
    case 'config':
      return '<div class="panel">' + row('Tarifa de hora extra de ejemplo', cash(params.rate)) + link('Editar tarifa', "rateForm()") + row('Perfil', roles[role]) + link('Ver permisos', 'rights(0)') + link('Cerrar sesión', 'logout()') + '</div>';
    default:
      return recordView();
  }
}

function rateForm() {
  form('Tarifa para diciembre', [['rate', 'Valor CLP', 'number', params.rate]], d => {
    if (paid[11]) throw Error('El período está cerrado.');
    params.rate = d.rate;
    people.forEach((p, i) => {
      calc(i, 11);
      Object.assign(paydata[i + '-11'], {
        ot: d.rate,
        reconciled: false
      });
    });
    finish('Tarifa actualizada');
  });
}
events.push(['13-12-2026 09:10', users[0], 'Licencias médicas', 'Licencia registrada · ficha 3'], ['13-12-2026 08:45', users[0], 'Cuentas bancarias', 'Solicitud pendiente · ficha 2']);
people.forEach((p, i) => {
  calc(i);
  paydata[i + '-11'].reconciled = i < 18;
});
render();
