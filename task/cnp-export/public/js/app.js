const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
const SECS = {
  summary: 'Summary',
  experience: 'Experience',
  projects: 'Projects',
  education: 'Education',
  skills: 'Skills',
  certs: 'Certifications',
  ach: 'Achievements & activities',
};
const SK = {
  lang: 'Programming languages',
  fe: 'Frontend',
  be: 'Backend',
  db: 'Databases',
  ai: 'AI & machine learning',
  cloud: 'Cloud & DevOps',
  tools: 'Development tools',
  soft: 'Soft & other skills',
};
const ORD_S = ['summary', 'education', 'projects', 'experience', 'skills', 'certs', 'ach'],
  ORD_E = ['summary', 'experience', 'projects', 'skills', 'education', 'certs', 'ach'],
  ORD_T = ['summary', 'skills', 'experience', 'projects', 'education', 'certs', 'ach'];
const FM = {
  sans: 'Arial,Helvetica,sans-serif',
  serif: 'Georgia,"Times New Roman",serif',
  hum: '"Segoe UI",Calibri,sans-serif',
  mono: 'Consolas,"Courier New",monospace',
};
const TPL = [
  {
    n: 'Executive Pro',
    s: 'Corporate professional',
    tg: ['Corporate'],
    lay: 'band',
    f: FM.serif,
    hd: 'bar',
    kpi: 1,
  },
  {
    n: 'Minimalist',
    s: 'Clean and minimal',
    tg: ['Corporate'],
    lay: 'single',
    f: '"Helvetica Neue",Arial,sans-serif',
    hd: 'plain',
  },
  {
    n: 'Modern Tech',
    s: 'Software developer',
    tg: ['Developer'],
    lay: 'single',
    f: FM.hum,
    hd: 'mono',
    chips: 1,
  },
  {
    n: 'ATS Classic',
    s: 'ATS-friendly structure',
    tg: ['ATS-friendly'],
    lay: 'single',
    f: FM.sans,
    hd: 'caps',
  },
  {
    n: 'Harvard Professional',
    s: 'Academic and corporate',
    tg: ['Academic', 'ATS-friendly'],
    lay: 'center',
    f: '"Times New Roman",Times,serif',
    hd: 'caps',
    pref: ORD_S,
  },
  {
    n: 'Creative Edge',
    s: 'Creative professional',
    tg: ['Creative'],
    lay: 'sr',
    f: FM.hum,
    hd: 'box',
    chips: 1,
    photo: 1,
  },
  {
    n: 'NextGen Developer',
    s: 'IT and engineering',
    tg: ['Developer'],
    lay: 'single',
    f: FM.hum,
    hd: 'rule',
    chips: 1,
    pref: ORD_T,
  },
  {
    n: 'Career Starter',
    s: 'Students and freshers',
    tg: ['Student'],
    lay: 'band',
    f: FM.hum,
    hd: 'rule',
    chips: 1,
    pref: ORD_S,
  },
  {
    n: 'Elite Professional',
    s: 'Premium two-column',
    tg: ['Corporate'],
    lay: 'sl',
    f: FM.hum,
    hd: 'rule',
    photo: 1,
    chips: 1,
  },
  {
    n: 'Global Standard',
    s: 'International corporate',
    tg: ['Corporate', 'ATS-friendly'],
    lay: 'grid',
    f: 'Calibri,Arial,sans-serif',
    hd: 'plain',
  },
];
const ROLES = {
  'Frontend developer': [
    ['fe', 'React'],
    ['fe', 'TypeScript'],
    ['fe', 'HTML5'],
    ['fe', 'CSS3'],
    ['fe', 'Responsive design'],
    ['tools', 'Git'],
    ['tools', 'Jest'],
    ['tools', 'Figma'],
  ],
  'Backend developer': [
    ['be', 'Node.js'],
    ['be', 'REST APIs'],
    ['be', 'Microservices'],
    ['db', 'PostgreSQL'],
    ['db', 'Redis'],
    ['cloud', 'Docker'],
    ['tools', 'Postman'],
  ],
  'Full-stack developer': [
    ['fe', 'React'],
    ['be', 'Node.js'],
    ['db', 'MongoDB'],
    ['db', 'SQL'],
    ['be', 'REST APIs'],
    ['cloud', 'CI/CD'],
    ['tools', 'Git'],
  ],
  'Data / ML engineer': [
    ['lang', 'Python'],
    ['ai', 'Machine learning'],
    ['ai', 'scikit-learn'],
    ['ai', 'TensorFlow'],
    ['ai', 'Pandas'],
    ['ai', 'NumPy'],
    ['db', 'SQL'],
  ],
  'DevOps / cloud engineer': [
    ['cloud', 'AWS'],
    ['cloud', 'Docker'],
    ['cloud', 'Kubernetes'],
    ['cloud', 'Terraform'],
    ['cloud', 'CI/CD'],
    ['cloud', 'Linux'],
    ['tools', 'Git'],
  ],
  'Mobile developer': [
    ['lang', 'Kotlin'],
    ['lang', 'Swift'],
    ['fe', 'React Native'],
    ['tools', 'Android Studio'],
    ['be', 'Firebase'],
    ['tools', 'Git'],
  ],
};
const PERS = {
  student: 'Student',
  fresher: 'Fresher',
  experienced: 'Experienced professional',
  freelancer: 'Freelancer',
  entrepreneur: 'Entrepreneur',
};
const SAMPLE = {
  tpl: 0,
  font: '',
  accent: '#2f6fed',
  persona: 'fresher',
  order: ORD_S,
  hidden: [],
  p: {
    name: 'Aarav Sharma',
    head: 'Full-stack developer',
    email: 'aarav.sample@example.com',
    phone: '+91 98765 43210',
    loc: 'Bengaluru, India',
    li: 'linkedin.com/in/aarav-sample',
    gh: 'github.com/aarav-sample',
    pf: 'aarav-sample.dev',
    web: '',
    sum: 'Computer science graduate who builds web applications with React and Node.js. Completed an internship and two projects.',
  },
  edu: [
    {
      school: 'Sample Institute of Technology',
      degree: 'B.Tech',
      dept: 'Computer Science',
      yr: 'Final year',
      start: '2021',
      end: '2025',
      gpa: '8.4 CGPA',
      course: 'Data structures, DBMS, Operating systems',
      ach: 'Dean’s list, 2023',
    },
  ],
  sk: {
    lang: 'JavaScript, Python, SQL',
    fe: 'React, HTML, CSS',
    be: 'Node.js, Express',
    db: 'MongoDB, PostgreSQL',
    ai: '',
    cloud: 'Docker, Git',
    tools: 'VS Code, Postman',
    soft: 'Teamwork, Communication',
  },
  pr: [
    {
      name: 'Campus Events Portal',
      role: 'Team lead',
      dur: 'Jan–Apr 2024',
      desc: 'Web app for students to discover and register for campus events.',
      tech: 'React, Node.js, MongoDB',
      contrib: 'Built the registration API\nDesigned the responsive UI',
      out: 'Used by 300 students during one semester',
      gh: 'github.com/aarav-sample/events',
      live: '',
    },
  ],
  ex: [
    {
      title: 'Web Development Intern',
      co: 'Example Labs',
      type: 'Intern',
      start: 'Jun 2024',
      end: 'Aug 2024',
      cur: false,
      resp: 'Worked on dashboard features\nFixed UI bugs',
      contrib: '',
      ach: '',
      tech: 'React, REST APIs',
    },
  ],
  ce: [
    {
      name: 'Sample Web Development Certificate',
      org: 'Example Academy',
      date: '2024',
      cid: '',
      url: '',
    },
  ],
  ac: [{ type: 'Hackathon', text: 'Finalist, Sample College Hackathon 2024' }],
};
const blank = () => ({
  tpl: 0,
  font: '',
  accent: '#2f6fed',
  persona: 'fresher',
  order: [...ORD_S],
  hidden: [],
  p: {},
  edu: [],
  sk: {},
  pr: [],
  ex: [],
  ce: [],
  ac: [],
});
const uid = () => Math.random().toString(36).slice(2, 9);
let DB;
try {
  DB = JSON.parse(localStorage.getItem('cnp.v1'));
} catch (e) {}
if (!DB || !DB.list?.length) {
  const id = uid();
  DB = { list: [{ id, name: 'Untitled resume', data: blank(), upd: Date.now() }], cur: id, jd: '' };
}
const CUR = () => DB.list.find((x) => x.id == DB.cur) || DB.list[0],
  R = () => CUR().data;
let svT;
function saveSoon() {
  $('#st').textContent = 'Saving…';
  clearTimeout(svT);
  svT = setTimeout(() => {
    CUR().upd = Date.now();
    try {
      localStorage.setItem('cnp.v1', JSON.stringify(DB));
      $('#st').textContent =
        'Saved ' +
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
        (CL ? ' – synced' : '');
      cloudPush();
    } catch (e) {
      $('#st').textContent = 'Not saved (storage unavailable)';
    }
  }, 300);
}
function toast(t) {
  const e = $('#toast');
  e.textContent = t;
  e.style.display = 'block';
  clearTimeout(e._t);
  e._t = setTimeout(() => (e.style.display = 'none'), 2600);
}
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o),
  set = (o, p, v) => {
    const k = p.split('.');
    let c = o;
    k.slice(0, -1).forEach((x, i) => {
      c[x] ??= /^\d+$/.test(k[i + 1]) ? [] : {};
      c = c[x];
    });
    c[k.at(-1)] = v;
  };
const L = (s) =>
    (s || '')
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean),
  C = (s) =>
    (s || '')
      .split(/[,;\n]/)
      .map((x) => x.trim())
      .filter(Boolean),
  U = (u) => (u ? (/^(https?:|mailto:)/i.test(u) ? u : 'https://' + u) : '');
/* ---------- model: one source for preview, TXT, DOCX, PDF ---------- */
function contacts(r) {
  const p = r.p,
    a = [];
  [
    [p.email, p.email && 'mailto:' + p.email],
    [p.phone],
    [p.loc],
    ['LinkedIn', U(p.li)],
    ['GitHub', U(p.gh)],
    ['Portfolio', U(p.pf)],
    ['Website', U(p.web)],
  ].forEach(([t, u]) => {
    if (t && ((t != 'LinkedIn' && t != 'GitHub' && t != 'Portfolio' && t != 'Website') || u))
      a.push({ t, u });
  });
  return a;
}
function model(r) {
  const S = {},
    p = r.p,
    lk = (a, b) =>
      [a && { t: 'GitHub', u: U(a) }, b && { t: 'Live demo', u: U(b) }].filter(Boolean);
  if (p.sum) S.summary = [{ t: p.sum }];
  S.experience = r.ex
    .filter((e) => e.title || e.co)
    .map((e) => ({
      h: e.title,
      s: [e.co, e.type].filter(Boolean).join(' – '),
      d: [e.start, e.cur ? 'Present' : e.end].filter(Boolean).join(' – '),
      b: [...L(e.resp), ...L(e.contrib), ...L(e.ach)],
      tags: C(e.tech),
    }));
  S.projects = r.pr
    .filter((x) => x.name)
    .map((x) => ({
      h: x.name,
      s: x.role,
      d: x.dur,
      t: x.desc,
      b: [...L(x.contrib), ...L(x.out)],
      tags: C(x.tech),
      l: [x.gh && { t: 'GitHub', u: U(x.gh) }, x.live && { t: 'Live demo', u: U(x.live) }].filter(
        Boolean,
      ),
    }));
  S.education = r.edu
    .filter((e) => e.school || e.degree)
    .map((e) => ({
      h: [e.degree, e.dept].filter(Boolean).join(', '),
      s: e.school,
      d: [e.start, e.end].filter(Boolean).join(' – '),
      t: [
        e.gpa && 'Score: ' + e.gpa,
        e.yr && 'Current: ' + e.yr,
        e.course && 'Coursework: ' + C(e.course).join(', '),
      ]
        .filter(Boolean)
        .join(' | '),
      b: L(e.ach),
    }));
  S.skills = Object.keys(SK)
    .filter((k) => C(r.sk[k]).length)
    .map((k) => ({ k: 1, h: SK[k], tags: C(r.sk[k]) }));
  S.certs = r.ce
    .filter((x) => x.name)
    .map((x) => ({
      h: x.name,
      s: x.org,
      d: x.date,
      t: x.cid && 'Credential ID: ' + x.cid,
      l: x.url ? [{ t: 'Verify', u: U(x.url) }] : [],
    }));
  S.ach = r.ac.filter((x) => x.text).map((x) => ({ h: x.type, t: x.text }));
  return r.order
    .filter((k) => !r.hidden.includes(k) && S[k]?.length)
    .map((k) => ({ k, title: SECS[k], items: S[k] }));
}
const fontOf = (r) => (r.font ? FM[r.font] : TPL[r.tpl].f);
function prev(r, pv) {
  const T = TPL[r.tpl],
    m = model(r),
    p = r.p,
    side = T.lay == 'sr' || T.lay == 'sl',
    ct = contacts(r)
      .map((c) => (c.u ? `<a href="${esc(c.u)}">${esc(c.t)}</a>` : `<span>${esc(c.t)}</span>`))
      .join(''),
    ph = T.photo && p.photo ? `<img class="ph" src="${p.photo}" alt="">` : '';
  const it = (x) =>
    x.k
      ? `<div class="sk"><b>${esc(x.h)}</b><span>${esc(x.tags.join(', '))}</span></div>`
      : `<div class="it">${x.h || x.d ? `<div class="r1"><b>${esc(x.h)}</b><em>${esc(x.d || '')}</em></div>` : ''}${x.s ? `<div class="sb">${esc(x.s)}</div>` : ''}${x.t ? `<p>${esc(x.t)}</p>` : ''}${x.b?.length ? `<ul>${x.b.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}${x.tags?.length ? (T.chips ? `<div class="tg">${x.tags.map((g) => `<span>${esc(g)}</span>`).join('')}</div>` : `<div class="tx">${esc(x.tags.join(', '))}</div>`) : ''}${x.l?.length ? `<div class="lk">${x.l.map((l) => `<a href="${esc(l.u)}">${esc(l.t)}</a>`).join('')}</div>` : ''}</div>`;
  const sec = (s) =>
    `<section class="sec"><h3>${esc(s.title)}</h3><div>${s.items.map(it).join('')}</div></section>`;
  const hd = `<header class="hd">${side ? '' : ph}<h1>${esc(p.name || 'Your Name')}</h1><div class="hl">${esc(p.head || '')}</div>${side ? '' : `<div class="ct">${ct}</div>`}</header>`;
  let kp = '';
  if (T.kpi) {
    const k = [
      ...r.ex.flatMap((e) => L(e.ach).slice(0, 1)),
      ...r.pr.flatMap((x) => L(x.out).slice(0, 1)),
    ].slice(0, 3);
    if (k.length) kp = `<div class="kp">${k.map((x) => `<div>${esc(x)}</div>`).join('')}</div>`;
  }
  let body;
  if (side) {
    const A = ['skills', 'education', 'certs'];
    body = `<div class="cols"><main>${hd}${m
      .filter((s) => !A.includes(s.k))
      .map(sec)
      .join('')}</main><aside>${ph}<div class="ct col">${ct}</div>${m
      .filter((s) => A.includes(s.k))
      .map(sec)
      .join('')}</aside></div>`;
  } else body = hd + `<div class="bdy">${kp}${m.map(sec).join('')}</div>`;
  return `<div class="rs t${r.tpl} L-${T.lay}${side ? ' L-side' : ''} h-${T.hd}${pv ? ' pv' : ''}" style="--a:${r.accent};--f:${fontOf(r)}">${body}</div>`;
}
function fit(b) {
  const e = b.firstElementChild;
  if (!e) return;
  const s = Math.min(1, b.clientWidth / 794);
  e.style.transform = `scale(${s})`;
  e.style.transformOrigin = '0 0';
  b.style.height = e.offsetHeight * s + 'px';
}
const fitAll = () => document.querySelectorAll('.pbx').forEach(fit);
addEventListener('resize', fitAll);
const box = (r, pv) => `<div class="pbx">${prev(r, pv)}</div>`,
  hasData = (r) => r.p.name || r.edu.length || r.ex.length || r.pr.length,
  show = (r) =>
    hasData(r)
      ? r
      : { ...SAMPLE, tpl: r.tpl, font: r.font, accent: r.accent, order: r.order, hidden: r.hidden };
/* ---------- form ---------- */
let CTX = {};
const fld = (p, l, o = {}) => {
  const v = get(R(), p) ?? '',
    t = o.t || 'text';
  if (t == 'chk')
    return `<label class="f"><span>${l}</span><input type="checkbox" data-p="${p}" ${v ? 'checked' : ''}></label>`;
  return `<label class="f ${o.w || ''}"><span>${l}</span>${t == 'area' ? `<textarea data-p="${p}" rows="${o.r || 3}" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>` : t == 'sel' ? `<select data-p="${p}">${o.o.map((x) => `<option ${x == v ? 'selected' : ''}>${x}</option>`).join('')}</select>` : `<input data-p="${p}" data-v="${t}" value="${esc(v)}" placeholder="${esc(o.ph || '')}">`}<small></small></label>`;
};
const AR = {
  edu: [
    'Education',
    (f) => [
      fld(f + 'school', 'College / university', { w: 'w2' }),
      fld(f + 'degree', 'Degree / course'),
      fld(f + 'dept', 'Department / specialization'),
      fld(f + 'yr', 'Current year / semester'),
      fld(f + 'start', 'Start year'),
      fld(f + 'end', 'End year'),
      fld(f + 'gpa', 'CGPA / percentage'),
      fld(f + 'course', 'Relevant coursework', { t: 'area', w: 'w2', r: 2 }),
      fld(f + 'ach', 'Academic achievements (one per line)', { t: 'area', w: 'w2', r: 2 }),
    ],
    'degree',
  ],
  pr: [
    'Project',
    (f) => [
      fld(f + 'name', 'Project name'),
      fld(f + 'role', 'Your role'),
      fld(f + 'dur', 'Duration'),
      fld(f + 'tech', 'Technologies used'),
      fld(f + 'desc', 'Description', { t: 'area', w: 'w2', r: 2 }),
      fld(f + 'contrib', 'Key contributions (one per line)', { t: 'area', w: 'w2' }),
      fld(f + 'out', 'Measurable outcomes (only if true)', { t: 'area', w: 'w2', r: 2 }),
      fld(f + 'gh', 'GitHub repository URL', { t: 'url' }),
      fld(f + 'live', 'Live project URL', { t: 'url' }),
    ],
    'name',
  ],
  ex: [
    'Experience',
    (f) => [
      fld(f + 'title', 'Job title'),
      fld(f + 'co', 'Company'),
      fld(f + 'type', 'Employment type', {
        t: 'sel',
        o: [
          'Intern',
          'Full-time',
          'Part-time',
          'Contract',
          'Freelance',
          'Entrepreneur / founder',
          'Fresher trainee',
        ],
      }),
      fld(f + 'tech', 'Technologies used'),
      fld(f + 'start', 'Start date'),
      fld(f + 'end', 'End date'),
      fld(f + 'cur', 'I currently work here', { t: 'chk' }),
      fld(f + 'resp', 'Responsibilities (one per line)', { t: 'area', w: 'w2' }),
      fld(f + 'contrib', 'Key contributions (one per line)', { t: 'area', w: 'w2', r: 2 }),
      fld(f + 'ach', 'Achievements (one per line)', { t: 'area', w: 'w2', r: 2 }),
    ],
    'title',
  ],
  ce: [
    'Certification',
    (f) => [
      fld(f + 'name', 'Certification name'),
      fld(f + 'org', 'Issuing organization'),
      fld(f + 'date', 'Issue date'),
      fld(f + 'cid', 'Credential ID'),
      fld(f + 'url', 'Credential URL', { t: 'url' }),
    ],
    'name',
  ],
  ac: [
    'Achievement or activity',
    (f) => [
      fld(f + 'type', 'Type', {
        t: 'sel',
        o: ['Hackathon', 'Award', 'Recognition', 'Publication', 'Leadership', 'Extracurricular'],
      }),
      fld(f + 'text', 'Details', { t: 'area', w: 'w2', r: 2 }),
    ],
    'type',
  ],
};
function formHTML() {
  const r = R(),
    p = r.p;
  const arr = (k) => {
    const [t, f, h] = AR[k];
    return `<section class="card" id="s-${k}"><h2>${k == 'ex' ? 'Internships & work experience' : k == 'ce' ? 'Certifications' : t == 'Project' ? 'Projects' : t == 'Education' ? 'Education' : 'Achievements & activities'}</h2>${r[k].map((x, i) => `<div class="ent"><div class="eh"><b>${esc(x[h] || t + ' ' + (i + 1))}</b><span><button class="btn sm" data-act="up" data-k="${k}" data-i="${i}" aria-label="Move up">↑</button><button class="btn sm" data-act="dn" data-k="${k}" data-i="${i}" aria-label="Move down">↓</button><button class="btn sm dng" data-act="rm" data-k="${k}" data-i="${i}">Remove</button></span></div><div class="g">${f(`${k}.${i}.`)}</div></div>`).join('')}<button class="btn" data-act="add" data-k="${k}">Add ${t.toLowerCase()}</button></section>`;
  };
  return `<section class="card" id="s-p"><h2>Personal profile</h2><div class="g">${fld('persona', 'I am a…', { t: 'sel', o: Object.keys(PERS) }).replace(/<option( selected)?>(\w+)/g, (m, s, v) => `<option value="${v}"${s || ''}>${PERS[v]}`)}${fld('p.name', 'Full name')}${fld('p.head', 'Professional headline')}${fld('p.email', 'Email', { t: 'email' })}${fld('p.phone', 'Phone', { t: 'tel' })}${fld('p.loc', 'Current location')}${fld('p.li', 'LinkedIn URL', { t: 'url' })}${fld('p.gh', 'GitHub URL', { t: 'url' })}${fld('p.pf', 'Portfolio URL', { t: 'url' })}${fld('p.web', 'Personal website', { t: 'url' })}${fld('p.sum', 'Professional summary', { t: 'area', w: 'w2', r: 4 })}<div class="f w2"><span>Profile photo (optional; used by templates with photos)</span><div class="row">${p.photo ? `<img src="${p.photo}" width="48" height="48" style="border-radius:50%" alt=""><button class="btn sm" data-act="phrm">Remove photo</button>` : ''}<input type="file" id="phf" accept="image/*" style="width:auto"></div></div></div></section>${arr('edu')}
<section class="card" id="s-sk"><h2>Skills</h2><p style="color:var(--mut);margin-top:0">Separate skills with commas. Only list skills you actually have.</p><div class="g">${Object.keys(
    SK,
  )
    .map((k) => fld('sk.' + k, SK[k], { w: 'w2' }))
    .join(
      '',
    )}</div><div class="f" style="margin-top:12px"><span>Role-based keyword ideas (click to add one you have)</span><select id="role">${Object.keys(
    ROLES,
  )
    .map((x) => `<option>${x}</option>`)
    .join(
      '',
    )}</select><div id="kws"></div></div></section>${arr('pr')}${arr('ex')}${arr('ce')}${arr('ac')}`;
}
function kwChips() {
  const e = $('#kws');
  if (!e) return;
  const r = R();
  e.innerHTML = ROLES[$('#role').value]
    .map(
      ([c, k]) =>
        `<button class="chip ${C(r.sk[c]).some((x) => x.toLowerCase() == k.toLowerCase()) ? 'on' : ''}" data-act="kw" data-c="${c}" data-k="${esc(k)}">${esc(k)}</button>`,
    )
    .join('');
}
function bindForm() {
  $('#role') && (($('#role').onchange = kwChips), kwChips());
  const f = $('#phf');
  f &&
    (f.onchange = () => {
      const fl = f.files[0];
      if (!fl) return;
      const rd = new FileReader();
      rd.onload = () => {
        const im = new Image();
        im.onload = () => {
          const s = Math.min(im.width, im.height),
            c = document.createElement('canvas');
          c.width = c.height = 240;
          c.getContext('2d').drawImage(
            im,
            (im.width - s) / 2,
            (im.height - s) / 2,
            s,
            s,
            0,
            0,
            240,
            240,
          );
          R().p.photo = c.toDataURL('image/jpeg', 0.85);
          saveSoon();
          CTX.rf();
        };
        im.onerror = () => toast('That image could not be read.');
        im.src = rd.result;
      };
      rd.readAsDataURL(fl);
    });
}
const VAL = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
  tel: (v) => /^[+\d][\d\s().-]{6,}$/.test(v) || 'Enter a valid phone number',
  url: (v) => /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v) || 'Enter a valid web address',
};
document.addEventListener('input', (ev) => {
  const e = ev.target;
  if (!e.dataset?.p) return;
  const v = e.type == 'checkbox' ? e.checked : e.value;
  set(R(), e.dataset.p, v);
  const chk = VAL[e.dataset.v],
    m = v && chk ? chk(v) : true;
  e.classList.toggle('bad', m !== true);
  const sm = e.parentNode.querySelector('small');
  if (sm) sm.textContent = m === true ? '' : m;
  if (e.dataset.p == 'persona' && !R().p.name)
    R().order = [...(v == 'student' || v == 'fresher' ? ORD_S : ORD_E)];
  saveSoon();
  CTX.up?.();
});
document.addEventListener('change', (ev) => {
  if (ev.target.type == 'checkbox' || ev.target.tagName == 'SELECT')
    ev.target.dispatchEvent(new Event('input', { bubbles: true }));
});
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act,
    k = b.dataset.k,
    i = +b.dataset.i,
    r = R();
  if (a == 'add')
    r[k].push(
      k == 'ac'
        ? { type: 'Hackathon' }
        : k == 'ex'
          ? { type: r.persona == 'student' || r.persona == 'fresher' ? 'Intern' : 'Full-time' }
          : {},
    );
  else if (a == 'rm') r[k].splice(i, 1);
  else if (a == 'up' && i > 0) [r[k][i - 1], r[k][i]] = [r[k][i], r[k][i - 1]];
  else if (a == 'dn' && i < r[k].length - 1) [r[k][i + 1], r[k][i]] = [r[k][i], r[k][i + 1]];
  else if (a == 'phrm') delete r.p.photo;
  else if (a == 'kw') {
    const l = C(r.sk[b.dataset.c]);
    if (!l.some((x) => x.toLowerCase() == k.toLowerCase())) {
      l.push(k);
      r.sk[b.dataset.c] = l.join(', ');
    }
  } else return;
  saveSoon();
  CTX.rf?.();
});
/* ---------- REST backend sync (same-origin /api) ---------- */
let TK = null;
try {
  TK = localStorage.getItem('cnp.tok');
} catch (e) {}
let CL = null;
async function api(m, u, body) {
  const r = await fetch(u, {
    method: m,
    headers: {
      'content-type': 'application/json',
      ...(TK ? { authorization: 'Bearer ' + TK } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let j = {};
  try {
    j = await r.json();
  } catch (e) {}
  if (r.status == 401 && TK && !u.startsWith('/api/auth')) signOut(true);
  if (!r.ok) throw Error(j.error || 'Request failed (' + r.status + ')');
  return j;
}
const putR = (x) => api('PUT', '/api/resumes/' + x.id, { name: x.name, data: x.data });
function cloudPush() {
  if (!CL) return;
  putR(CUR()).catch(() => {
    $('#st').textContent = 'Saved locally (sync failed)';
  });
}
async function syncDown() {
  const list = await api('GET', '/api/resumes'),
    have = new Set(list.map((x) => x.id));
  let ch = 0;
  for (const s of list) {
    const l = DB.list.find((x) => x.id == s.id);
    if (!l || s.updated > l.upd) {
      const f = await api('GET', '/api/resumes/' + s.id);
      if (l) Object.assign(l, { name: f.name, data: f.data, upd: f.updated });
      else DB.list.push({ id: f.id, name: f.name, data: f.data, upd: f.updated });
      ch = 1;
    }
  }
  if (ch) {
    const k = DB.list.filter((x) => hasData(x.data));
    if (k.length) DB.list = k;
  }
  if (!DB.list.some((x) => x.id == DB.cur)) DB.cur = DB.list[0].id;
  for (const x of DB.list) if (!have.has(x.id) && hasData(x.data)) await putR(x).catch(() => {});
  try {
    localStorage.setItem('cnp.v1', JSON.stringify(DB));
  } catch (e) {}
  return ch;
}
const updAcct = () => {
  const b = $('#acct');
  if (b) b.textContent = TK ? 'Account' : 'Sign in';
};
async function startCloud() {
  CL = { doc: (id) => ({ delete: () => api('DELETE', '/api/resumes/' + id) }) };
  updAcct();
  const ch = await syncDown();
  $('#st').textContent = 'Synced with server';
  if (ch && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) route();
}
function signOut(expired) {
  TK = null;
  CL = null;
  try {
    localStorage.removeItem('cnp.tok');
  } catch (e) {}
  updAcct();
  $('#st').textContent = '';
  toast(
    expired
      ? 'Session expired. Sign in again to sync.'
      : 'Signed out. Resumes stay in this browser.',
  );
}
function acctUI() {
  const o = document.createElement('div');
  o.style.cssText =
    'position:fixed;inset:0;background:#000a;z-index:60;display:grid;place-items:center;padding:16px';
  o.innerHTML = TK
    ? `<div class="card" style="max-width:380px;width:100%;margin:0"><h3>Account</h3><p style="color:var(--mut)">Your resumes sync to this server.</p><div class="row"><button class="btn" id="ao">Sign out</button><button class="btn dng" id="ad">Delete account</button><button class="btn" id="ax">Close</button></div></div>`
    : `<div class="card" style="max-width:380px;width:100%;margin:0"><h3>Sign in to sync</h3><label class="f"><span>Email</span><input id="ae" type="email" autocomplete="email"></label><label class="f" style="margin-top:8px"><span>Password (8+ characters)</span><input id="ap" type="password" autocomplete="current-password"></label><p class="note" id="am"></p><div class="row"><button class="btn pri" id="al">Sign in</button><button class="btn" id="ar">Create account</button><button class="btn" id="ax">Close</button></div></div>`;
  document.body.appendChild(o);
  const X = () => o.remove(),
    q = (s) => o.querySelector(s);
  q('#ax').onclick = X;
  const go = async (p) => {
    try {
      const j = await api('POST', '/api/auth/' + p, {
        email: q('#ae').value,
        password: q('#ap').value,
      });
      TK = j.token;
      try {
        localStorage.setItem('cnp.tok', TK);
      } catch (e) {}
      X();
      await startCloud();
      toast('Signed in. Resumes synced.');
    } catch (e) {
      q('#am').textContent = e.message;
    }
  };
  if (q('#al')) {
    q('#al').onclick = () => go('login');
    q('#ar').onclick = () => go('register');
  }
  if (q('#ao'))
    q('#ao').onclick = () => {
      signOut();
      X();
    };
  if (q('#ad'))
    q('#ad').onclick = async function () {
      if (!this._c) {
        this._c = 1;
        this.textContent = 'Confirm: erase account and server copies';
        return;
      }
      try {
        await api('DELETE', '/api/me');
      } catch (e) {
        toast(e.message);
        return;
      }
      signOut();
      X();
      toast('Account deleted from the server');
    };
}
/* ---------- pages ---------- */
const app = () => $('#app');
let TM;
const PAGES = [
  ['create', 'Create'],
  ['form', 'Form'],
  ['templates', 'Templates'],
  ['editor', 'Editor'],
  ['ai-optimizer', 'AI optimizer'],
  ['jd-analyzer', 'Job match'],
  ['resumes', 'My resumes'],
  ['export', 'Export'],
  ['about', 'About'],
];
$('#nav').innerHTML = PAGES.map(([h, n]) => `<a href="#${h}" data-h="${h}">${n}</a>`).join('');
const pg = (h, wide) => {
  app().innerHTML = `<main class="pg${wide ? ' wide' : ''}">${h}</main>`;
};
function selTpl(i) {
  const r = R();
  r.tpl = i;
  if (TPL[i].pref && !r.p.name) r.order = [...TPL[i].pref];
  saveSoon();
}
function home() {
  const r = SAMPLE;
  pg(`<section class="hero"><div><h1>Build your resume. Export your future.</h1><p>Enter your details once, choose from ten distinct templates, tighten the wording with suggestions you control, and download a clean PDF, Word, text or HTML file.</p><div class="row" style="margin:22px 0"><a class="btn pri" href="#create">Create resume</a><a class="btn" href="#templates">Browse templates</a></div><p style="font-size:13px">CodenProfit</p></div><div class="demo"><div id="dm">${box({ ...r, tpl: 0 })}</div><div class="cap" id="dc">Executive Pro, sample content</div></div></section>
<h2>From details to download in four steps</h2><div class="steps"><div><b>1</b>Add your profile, education, skills, projects and experience.</div><div><b>2</b>Pick a template. Switching never loses data.</div><div><b>3</b>Review wording and match a job description.</div><div><b>4</b>Export to PDF, DOCX, TXT or HTML.</div></div>
<h2 style="margin-top:44px">Templates with different structure, not just different colors</h2><div class="g3 gal">${[2, 8, 5].map((i) => `<div class="tc">${box({ ...SAMPLE, tpl: i })}<h3>${TPL[i].n}</h3><p>${TPL[i].s}</p></div>`).join('')}</div><p><a href="#templates">See all 10 templates</a></p>
<h2 style="margin-top:44px">Suggestions that never invent facts</h2><div class="g3"><div class="card"><h3>Job match</h3><p style="color:var(--mut)">Paste a job description. See which of its keywords your resume already covers, which are thin, and which are missing.</p><span class="chip ok">React</span><span class="chip warn">REST APIs</span><span class="chip bad">Kubernetes</span></div><div class="card"><h3>Wording help</h3><p style="color:var(--mut)">Weak openers like “worked on” get a stronger verb. Every change is editable and only applies when you accept it.</p><del style="color:var(--mut)">Worked on login page</del><br>Developed login page</div></div>`);
  let i = 0;
  TM = setInterval(() => {
    i = (i + 1) % 10;
    const d = $('#dm');
    if (!d) return;
    d.style.opacity = 0;
    setTimeout(() => {
      d.innerHTML = box({ ...SAMPLE, tpl: i });
      $('#dc').textContent = TPL[i].n + ', sample content';
      fitAll();
      d.style.opacity = 1;
    }, 300);
  }, 3600);
}
function create() {
  const r = R();
  pg(`<h1>Start your resume</h1><p style="color:var(--mut)">Pick the path that fits. You can change everything later.</p><div class="card"><h3>I am a…</h3><div class="row">${Object.entries(
    PERS,
  )
    .map(
      ([k, v]) =>
        `<button class="chip ${r.persona == k ? 'on' : ''}" data-pers="${k}">${v}</button>`,
    )
    .join(
      '',
    )}</div><p style="color:var(--mut);font-size:13px">This sets which sections come first. Students and freshers lead with education and projects; others lead with experience.</p></div>
<div class="g3"><div class="card"><h3>Start from scratch</h3><p style="color:var(--mut)">Answer a guided form, section by section.</p><a class="btn pri" href="#form">Open the form</a></div><div class="card"><h3>Choose a template first</h3><p style="color:var(--mut)">See all ten designs, then fill in your details.</p><a class="btn" href="#templates">Browse templates</a></div><div class="card"><h3>Try with sample data</h3><p style="color:var(--mut)">Fill a fictional profile to explore templates and exports.</p><button class="btn" id="smp">${hasData(r) ? 'Replace with sample data' : 'Load sample data'}</button></div><div class="card"><h3>Continue a saved resume</h3><p style="color:var(--mut)">${DB.list.length} saved on this device.</p><a class="btn" href="#resumes">My resumes</a></div></div>`);
  document.querySelectorAll('[data-pers]').forEach(
    (b) =>
      (b.onclick = () => {
        const k = b.dataset.pers;
        r.persona = k;
        if (!r.p.name) r.order = [...(k == 'student' || k == 'fresher' ? ORD_S : ORD_E)];
        saveSoon();
        create();
      }),
  );
  $('#smp').onclick = () => {
    const d = JSON.parse(JSON.stringify(SAMPLE));
    d.tpl = r.tpl;
    CUR().data = d;
    saveSoon();
    toast('Sample data loaded');
    location.hash = '#editor';
  };
}
function form() {
  const nxt = ['templates'];
  pg(
    `<h1>Your information</h1><p style="color:var(--mut)">Everything saves automatically as you type.</p><div id="fm">${formHTML()}</div><div class="row"><a class="btn" href="#templates">Choose template</a><a class="btn pri" href="#editor">Open editor</a></div>`,
  );
  CTX = {
    rf() {
      const s = scrollY;
      $('#fm').innerHTML = formHTML();
      bindForm();
      scrollTo(0, s);
    },
    up: null,
  };
  bindForm();
}
function templates() {
  const r = R(),
    tags = ['All', 'ATS-friendly', 'Corporate', 'Developer', 'Student', 'Creative', 'Academic'];
  let f = 'All';
  const draw = () => {
    $('#tg').innerHTML = TPL.map((t, i) => ({ t, i }))
      .filter(({ t }) => f == 'All' || t.tg.includes(f))
      .map(
        ({ t, i }) =>
          `<div class="tc">${box({ ...show(r), tpl: i })}<h3>${String(i + 1).padStart(2, '0')} ${t.n}</h3><p>${t.s}</p><div class="row"><button class="btn ${r.tpl == i ? '' : 'pri'} sm" data-sel="${i}">${r.tpl == i ? 'Selected' : 'Select template'}</button><span>${t.tg.map((x) => `<span class="chip" style="cursor:default">${x}</span>`).join('')}</span></div></div>`,
      )
      .join('');
    fitAll();
    document.querySelectorAll('[data-sel]').forEach(
      (b) =>
        (b.onclick = () => {
          selTpl(+b.dataset.sel);
          toast(TPL[+b.dataset.sel].n + ' selected. Your data is unchanged.');
          draw();
        }),
    );
  };
  pg(
    `<h1>Template gallery</h1><p style="color:var(--mut)">${hasData(r) ? 'Previews use your data.' : 'Previews use sample content until you add yours.'} Selecting a template keeps everything you entered.</p><div id="fl" class="row" style="margin-bottom:16px">${tags.map((t) => `<button class="chip ${t == 'All' ? 'on' : ''}" data-f="${t}">${t}</button>`).join('')}</div><div class="g3 gal" id="tg"></div><p><a class="btn pri" href="#editor">Continue to editor</a></p>`,
  );
  document.querySelectorAll('[data-f]').forEach(
    (b) =>
      (b.onclick = () => {
        f = b.dataset.f;
        document.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('on', x == b));
        draw();
      }),
  );
  draw();
}
function editor() {
  const r = R();
  app().innerHTML = `<div class="mtabs"><button class="btn sm pri" id="tl">Edit</button><button class="btn sm" id="tr">Preview</button></div><div class="ed sh-l"><div class="lf"><div class="card"><h3>Design</h3><div class="g"><label class="f"><span>Template</span><select id="dt">${TPL.map((t, i) => `<option value="${i}">${t.n}</option>`).join('')}</select></label><label class="f"><span>Font</span><select id="df"><option value="">Template default</option><option value="sans">Sans (Arial)</option><option value="serif">Serif (Georgia)</option><option value="hum">Humanist (Segoe UI)</option><option value="mono">Mono (Consolas)</option></select></label><label class="f"><span>Accent color</span><input type="color" id="da"></label></div><div style="margin-top:8px">${['#2f6fed', '#0f9d8a', '#c2410c', '#7c3aed', '#be185d', '#111827'].map((c) => `<button class="chip" data-ac="${c}" style="background:${c};width:28px;height:22px;padding:0" aria-label="Accent ${c}"></button>`).join('')}</div><h3 style="margin-top:16px">Sections</h3><p style="color:var(--mut);font-size:13px;margin:0 0 8px">Drag to reorder, or use the arrows. Untick to hide.</p><div id="sl"></div></div><div id="fm">${formHTML()}</div></div><div class="rt"><div class="pbar"><button class="btn sm" id="pp">Prev page</button><span id="pc"></span><button class="btn sm" id="pn">Next page</button></div><div id="pb"></div></div></div>`;
  $('#dt').value = r.tpl;
  $('#df').value = r.font || '';
  $('#da').value = r.accent;
  let raf;
  const up = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      $('#pb').innerHTML = box(r, 1);
      fit($('#pb').firstChild);
      const h = $('#pb .rs').offsetHeight;
      pgs = Math.max(1, Math.ceil(h / 1123));
      cp = Math.min(cp, pgs);
      $('#pc').textContent = `${pgs} page${pgs > 1 ? 's' : ''} (A4)`;
    });
  };
  let pgs = 1,
    cp = 1;
  const sl = () => {
    $('#sl').innerHTML = r.order
      .map(
        (k, i) =>
          `<div class="sl ${r.hidden.includes(k) ? 'off' : ''}" draggable="true" data-i="${i}"><span aria-hidden="true">⋮⋮</span><b>${SECS[k]}</b><input type="checkbox" data-tg="${k}" ${r.hidden.includes(k) ? '' : 'checked'} aria-label="Show ${SECS[k]}"><button class="btn sm" data-mv="${i},-1" aria-label="Move up">↑</button><button class="btn sm" data-mv="${i},1" aria-label="Move down">↓</button></div>`,
      )
      .join('');
    $('#sl')
      .querySelectorAll('[data-mv]')
      .forEach(
        (b) =>
          (b.onclick = () => {
            const [i, d] = b.dataset.mv.split(',').map(Number);
            if (r.order[i + d]) {
              [r.order[i], r.order[i + d]] = [r.order[i + d], r.order[i]];
              saveSoon();
              sl();
              up();
            }
          }),
      );
    $('#sl')
      .querySelectorAll('[data-tg]')
      .forEach(
        (c) =>
          (c.onchange = () => {
            const k = c.dataset.tg;
            r.hidden = c.checked ? r.hidden.filter((x) => x != k) : [...r.hidden, k];
            saveSoon();
            sl();
            up();
          }),
      );
    let dr;
    $('#sl')
      .querySelectorAll('.sl')
      .forEach((e) => {
        e.ondragstart = () => (dr = +e.dataset.i);
        e.ondragover = (v) => v.preventDefault();
        e.ondrop = () => {
          const t = +e.dataset.i,
            [x] = r.order.splice(dr, 1);
          r.order.splice(t, 0, x);
          saveSoon();
          sl();
          up();
        };
      });
  };
  CTX = {
    rf() {
      const s = $('.lf').scrollTop;
      $('#fm').innerHTML = formHTML();
      bindForm();
      $('.lf').scrollTop = s;
      up();
    },
    up,
  };
  $('#dt').onchange = (e) => {
    selTpl(+e.target.value);
    up();
  };
  $('#df').onchange = (e) => {
    r.font = e.target.value;
    saveSoon();
    up();
  };
  $('#da').oninput = (e) => {
    r.accent = e.target.value;
    saveSoon();
    up();
  };
  document.querySelectorAll('[data-ac]').forEach(
    (b) =>
      (b.onclick = () => {
        r.accent = b.dataset.ac;
        $('#da').value = r.accent;
        saveSoon();
        up();
      }),
  );
  const goP = (d) => {
    cp = Math.min(pgs, Math.max(1, cp + d));
    const e = $('#pb .rs');
    $('.rt').scrollTo({
      top: $('#pb').offsetTop + (cp - 1) * 1123 * Math.min(1, $('#pb').clientWidth / 794) - 10,
      behavior: 'smooth',
    });
    $('#pc').textContent = `Page ${cp} of ${pgs}`;
  };
  $('#pp').onclick = () => goP(-1);
  $('#pn').onclick = () => goP(1);
  const tab = (s) => {
    $('.ed').className = 'ed sh-' + s;
    $('#tl').classList.toggle('pri', s == 'l');
    $('#tr').classList.toggle('pri', s == 'r');
    fitAll();
  };
  $('#tl').onclick = () => tab('l');
  $('#tr').onclick = () => tab('r');
  bindForm();
  sl();
  up();
}
/* ---------- AI optimizer (local heuristics) ---------- */
const VERBS =
  'Developed Built Designed Implemented Led Managed Created Optimized Improved Delivered Automated Analyzed Collaborated Maintained Integrated Tested Deployed Launched Reduced Increased Architected Coordinated Presented Researched Mentored Supported Executed Contributed'.split(
    ' ',
  );
const MAPV = [
  [/^(was |were )?responsible for /i, 'Managed '],
  [/^worked on /i, 'Developed '],
  [/^helped (to )?/i, 'Supported '],
  [/^made /i, 'Built '],
  [/^did /i, 'Executed '],
  [/^handled /i, 'Managed '],
  [/^involved in /i, 'Contributed to '],
  [/^assisted (in|with) /i, 'Supported '],
];
const polish = (s) => {
  s = s
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\bi\b/g, 'I')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/\bteh\b/gi, 'the');
  return s ? s[0].toUpperCase() + s.slice(1) : s;
};
function bul(s) {
  let o = polish(s);
  for (const [a, b] of MAPV)
    if (a.test(o)) {
      o = o.replace(a, b);
      break;
    }
  o = polish(o).replace(/\.$/, '');
  const w = o.split(' ')[0],
    fl = [];
  if (!VERBS.includes(w) && !/ed$/.test(w)) fl.push('Start with an action verb');
  if (!/\d|%/.test(o)) fl.push('Add a measurable result, only if you have a real one');
  return { o, fl };
}
function sumSug(r) {
  const p = r.p,
    e = r.edu[0],
    sk = C(Object.values(r.sk).join(',')).slice(0, 6),
    pj = r.pr.filter((x) => x.name);
  let s = p.head || PERS[r.persona];
  if (e?.degree)
    s += ` with a ${e.degree}${e.dept ? ' in ' + e.dept : ''}${e.school ? ' from ' + e.school : ''}`;
  if (sk.length) s += `, skilled in ${sk.join(', ')}`;
  s += '.';
  if (pj.length)
    s += ` Built ${pj.length} project${pj.length > 1 ? 's' : ''}, including ${pj
      .slice(0, 2)
      .map((x) => x.name)
      .join(' and ')}.`;
  const x = r.ex.find((e) => e.co);
  if (x) s += ` Experience as ${x.title || 'a team member'} at ${x.co}.`;
  return s;
}
function ai() {
  const r = R(),
    sg = [];
  r.ex.forEach((e, i) =>
    ['resp', 'contrib', 'ach'].forEach((f) =>
      L(e[f]).forEach((l, j) =>
        sg.push({ p: `ex.${i}.${f}`, j, orig: l, ...bul(l), w: e.title || e.co || 'Experience' }),
      ),
    ),
  );
  r.pr.forEach((x, i) =>
    ['desc', 'contrib', 'out'].forEach((f) =>
      L(x[f]).forEach((l, j) =>
        sg.push({ p: `pr.${i}.${f}`, j, orig: l, ...bul(l), w: x.name || 'Project' }),
      ),
    ),
  );
  const list = sg.filter((s) => s.o != s.orig || s.fl.length),
    ss = sumSug(r),
    m = model(r),
    w = (r.p.sum || '').split(/\s+/).filter(Boolean).length;
  const ck = [
    [r.p.name, 'Name is present'],
    [r.p.email && VAL.email(r.p.email) === true, 'A valid email is listed'],
    [r.p.phone, 'Phone number is listed'],
    [r.p.head, 'A professional headline is set'],
    [r.p.li || r.p.gh || r.p.pf, 'At least one profile link (LinkedIn, GitHub or portfolio)'],
    [w >= 30 && w <= 90, `Summary length is 30 to 90 words (now ${w})`],
    [
      !(TPL[r.tpl].photo && r.p.photo),
      'No photo in the layout (some parsers handle photos poorly)',
    ],
    [
      TPL[r.tpl].lay == 'single' || TPL[r.tpl].lay == 'center',
      `Single-column layout parses most reliably (now ${TPL[r.tpl].n})`,
    ],
  ];
  const miss = Object.keys(SECS).filter((k) => !m.some((s) => s.k == k));
  pg(`<h1>AI resume optimizer</h1><p style="color:var(--mut);max-width:70ch">These suggestions are built only from what you entered. They run on this device. Nothing changes until you press Apply, and you can edit any suggestion first.</p>
<div class="card"><h3>Professional summary</h3>${r.p.sum ? `<p>Current: ${esc(r.p.sum)}</p>` : ''}${hasData(r) ? `<textarea id="ss" rows="3">${esc(ss)}</textarea><div class="row" style="margin-top:8px"><button class="btn pri" id="sa">Apply as my summary</button></div><p class="note">Check this against your real background before applying.</p>` : '<p class="empty">Add details in the form first.</p>'}</div>
<div class="card"><h3>Bullet wording</h3>${list.length ? list.map((s, n) => `<div class="sug"><b style="font-size:13px;color:var(--mut)">${esc(s.w)}</b>${s.o != s.orig ? `<del>${esc(s.orig)}</del>` : `<div style="margin:4px 0">${esc(s.orig)}</div>`}<textarea rows="2" data-n="${n}">${esc(s.o)}</textarea>${s.fl.map((f) => `<div class="note">${f}</div>`).join('')}<button class="btn sm pri" data-ap="${n}" style="margin-top:6px">Apply</button></div>`).join('') : '<p class="empty">No bullets to improve yet. Add responsibilities or project contributions in the form.</p>'}</div>
<div class="card"><h3>ATS readability checks</h3>${ck.map(([ok, t]) => `<div class="ck ${ok ? 'pass' : 'warnr'}"><i>${ok ? '✓' : '!'}</i>${esc(t)}</div>`).join('')}</div>
<div class="card"><h3>Missing sections</h3>${miss.length ? miss.map((k) => `<span class="chip warn">${SECS[k]}</span>`).join('') + '<p style="color:var(--mut)">Add these if they apply to you. Empty sections are left out of exports.</p>' : '<p>Every section has content.</p>'}</div>
<div class="card"><h3>Role keyword ideas</h3><div class="f"><select id="role">${Object.keys(ROLES)
    .map((x) => `<option>${x}</option>`)
    .join(
      '',
    )}</select><div id="kws"></div></div><p style="color:var(--mut);font-size:13px">Click a keyword only if it is a real skill of yours.</p></div>`);
  CTX = { rf: ai };
  bindForm();
  $('#sa') &&
    ($('#sa').onclick = () => {
      r.p.sum = $('#ss').value.trim();
      saveSoon();
      toast('Summary applied');
      ai();
    });
  document.querySelectorAll('[data-ap]').forEach(
    (b) =>
      (b.onclick = () => {
        const s = list[+b.dataset.ap],
          v = $(`[data-n="${b.dataset.ap}"]`).value.trim(),
          l = L(get(r, s.p));
        l[s.j] = v;
        set(r, s.p, l.join('\n'));
        saveSoon();
        toast('Applied');
        ai();
      }),
  );
}
/* ---------- job description analyzer ---------- */
const DICT = {
  lang: 'python,java,javascript,typescript,c++,c#,golang,rust,kotlin,swift,php,ruby,sql,scala',
  fe: 'react,angular,vue,html,css,sass,tailwind,redux,next.js,webpack,responsive design',
  be: 'node.js,express,django,flask,spring,fastapi,rest,graphql,microservices,.net,laravel,apis',
  db: 'mysql,postgresql,mongodb,redis,sqlite,oracle,dynamodb,elasticsearch,nosql',
  ai: 'machine learning,deep learning,tensorflow,pytorch,nlp,scikit-learn,pandas,numpy,llm,computer vision',
  cloud: 'aws,azure,gcp,docker,kubernetes,terraform,jenkins,ci/cd,linux,github actions,devops',
  tools: 'git,jira,figma,postman,agile,scrum,testing,jest,selenium,unit testing',
};
const STOP = new Set(
  'experience ability work team skills will with that have this from your their strong working knowledge required preferred years role including ensure using should must about other more able good plus also such into across within candidate position company responsibilities requirements looking'.split(
    ' ',
  ),
);
const rx = (k) =>
    new RegExp('(?<![\\w+#.])' + k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '(?![\\w+#])', 'gi'),
  cnt = (t, k) => (t.match(rx(k)) || []).length;
function jd() {
  const r = R();
  pg(
    `<h1>Job description analyzer</h1><p style="color:var(--mut);max-width:70ch">Paste a job description. We compare its keywords with your resume text and show what is covered, thin, or missing.</p><div class="card"><textarea id="jt" rows="9" placeholder="Paste the job description here">${esc(DB.jd || '')}</textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="go">Analyze</button></div></div><div id="out"></div>`,
  );
  const run = () => {
    const t = $('#jt').value;
    DB.jd = t;
    saveSoon();
    if (t.trim().length < 30) {
      $('#out').innerHTML = '<p class="empty">Paste a longer job description to analyze.</p>';
      return;
    }
    const corpus = (
        model(r)
          .flatMap((s) =>
            s.items.flatMap((x) => [x.h, x.s, x.t, ...(x.b || []), ...(x.tags || [])]),
          )
          .join(' ') +
        ' ' +
        Object.values(r.sk).join(' ')
      ).toLowerCase(),
      found = [];
    Object.entries(DICT).forEach(([c, s]) =>
      s.split(',').forEach((k) => {
        const n = cnt(t, k);
        if (n) found.push({ k, c, n });
      }),
    );
    const w = {};
    (t.toLowerCase().match(/[a-z][a-z+#.-]{3,}/g) || []).forEach((x) => {
      x = x.replace(/[.-]+$/, '');
      if (!STOP.has(x) && !found.some((f) => f.k == x)) w[x] = (w[x] || 0) + 1;
    });
    Object.entries(w)
      .filter(([, n]) => n >= 3)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .forEach(([k, n]) => found.push({ k, c: 'soft', n, o: 1 }));
    found.forEach((f) => {
      f.r = cnt(corpus, f.k);
      f.s = f.r == 0 ? 'bad' : f.n >= 2 && f.r == 1 ? 'warn' : 'ok';
    });
    const tech = found.filter((f) => !f.o),
      sc = tech.length ? Math.round((100 * tech.filter((f) => f.r).length) / tech.length) : 0,
      grp = (s) => found.filter((f) => f.s == s);
    const chips = (a) =>
      a
        .map(
          (f) =>
            `<span class="chip ${f.s}" style="cursor:default">${esc(f.k)} (${f.n} in job)</span>`,
        )
        .join('') || '<span style="color:var(--mut)">None</span>';
    $('#out').innerHTML =
      `<div class="card"><h3>Technical keyword match: ${sc}%</h3><p style="color:var(--mut)">${tech.filter((f) => f.r).length} of ${tech.length} recognized technical terms appear in your resume.</p><h3 style="font-size:15px">Covered</h3>${chips(grp('ok'))}<h3 style="font-size:15px;margin-top:12px">Underrepresented</h3>${chips(grp('warn'))}<h3 style="font-size:15px;margin-top:12px">Missing</h3>${chips(grp('bad'))}</div>
<div class="card"><h3>Suggested additions</h3><p style="color:var(--mut)">Only add a term you have genuinely used. Pressing the button adds it to your skills.</p>${[...grp('bad'), ...grp('warn')].map((f, i) => `<div class="sug"><b>${esc(f.k)}</b><p style="margin:4px 0;font-size:14px;color:var(--mut)">${f.s == 'bad' ? 'Not on your resume.' : 'Mentioned once.'} If it fits your experience, try a bullet such as: “Used ${esc(f.k)} to [what you built or improved], resulting in [outcome].” Fill the brackets with your real details.</p><button class="btn sm pri" data-ad="${i}">I have this skill: add to skills</button></div>`).join('') || '<p class="empty">Nothing missing. Your resume covers the recognized keywords.</p>'}</div>`;
    const ad = [...grp('bad'), ...grp('warn')];
    document.querySelectorAll('[data-ad]').forEach(
      (b) =>
        (b.onclick = () => {
          const f = ad[+b.dataset.ad],
            l = C(r.sk[f.c == 'soft' ? 'tools' : f.c]);
          l.push(f.k);
          r.sk[f.c == 'soft' ? 'tools' : f.c] = l.join(', ');
          saveSoon();
          toast(f.k + ' added to skills');
          run();
        }),
    );
  };
  $('#go').onclick = run;
  if (DB.jd) run();
}
/* ---------- resumes ---------- */
function resumes() {
  const draw = () => {
    $('#rl').innerHTML = DB.list
      .map(
        (x) =>
          `<div class="card"><div class="pbx" style="max-height:220px;pointer-events:none;margin-bottom:12px">${prev(show(x.data))}</div><input data-nm="${x.id}" value="${esc(x.name)}" aria-label="Resume name"><p style="color:var(--mut);font-size:13px">${TPL[x.data.tpl].n}, edited ${new Date(x.upd).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}${x.id == DB.cur ? ' (active)' : ''}</p><div class="row"><button class="btn sm pri" data-o="${x.id}|editor">Open in editor</button><button class="btn sm" data-o="${x.id}|form">Form</button><button class="btn sm" data-o="${x.id}|export">Export</button><button class="btn sm" data-dup="${x.id}">Duplicate</button><button class="btn sm dng" data-del="${x.id}">Delete</button></div></div>`,
      )
      .join('');
    fitAll();
    document.querySelectorAll('[data-nm]').forEach(
      (i) =>
        (i.oninput = () => {
          DB.list.find((x) => x.id == i.dataset.nm).name = i.value;
          saveSoon();
        }),
    );
    document.querySelectorAll('[data-o]').forEach(
      (b) =>
        (b.onclick = () => {
          const [i, h] = b.dataset.o.split('|');
          DB.cur = i;
          saveSoon();
          location.hash = '#' + h;
        }),
    );
    document.querySelectorAll('[data-dup]').forEach(
      (b) =>
        (b.onclick = () => {
          const x = DB.list.find((y) => y.id == b.dataset.dup),
            id = uid();
          DB.list.push({
            id,
            name: x.name + ' (copy)',
            data: JSON.parse(JSON.stringify(x.data)),
            upd: Date.now(),
          });
          saveSoon();
          draw();
        }),
    );
    document.querySelectorAll('[data-del]').forEach(
      (b) =>
        (b.onclick = () => {
          if (!b._c) {
            b._c = 1;
            b.textContent = 'Confirm delete';
            return;
          }
          CL?.doc(b.dataset.del)
            .delete()
            .catch(() => {});
          DB.list = DB.list.filter((x) => x.id != b.dataset.del);
          if (!DB.list.length) {
            const id = uid();
            DB.list.push({ id, name: 'Untitled resume', data: blank(), upd: Date.now() });
          }
          if (!DB.list.some((x) => x.id == DB.cur)) DB.cur = DB.list[0].id;
          saveSoon();
          draw();
        }),
    );
  };
  pg(
    `<div class="row" style="justify-content:space-between"><h1>My resumes</h1><button class="btn pri" id="nw">New resume</button></div><p style="color:var(--mut)">Saved in this browser and synced to your account on this server when signed in.</p><div class="g3" id="rl"></div>`,
  );
  $('#nw').onclick = () => {
    const id = uid();
    DB.list.push({ id, name: 'Untitled resume', data: blank(), upd: Date.now() });
    DB.cur = id;
    saveSoon();
    location.hash = '#create';
  };
  draw();
}
/* ---------- exports ---------- */
const slug = (r) =>
    (r.p.name || 'resume')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'resume',
  famOf = (r) => fontOf(r).split(',')[0].replace(/"/g, ''),
  hex = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
function mkTXT(r) {
  const m = model(r),
    p = r.p,
    o = [
      p.name || '',
      p.head || '',
      contacts(r)
        .map((c) => (c.u && !c.u.startsWith('mailto') ? `${c.t}: ${c.u}` : c.t))
        .join(' | '),
      '',
    ];
  m.forEach((s) => {
    o.push(s.title.toUpperCase(), '-'.repeat(s.title.length));
    s.items.forEach((x) => {
      if (x.k) {
        o.push(`${x.h}: ${x.tags.join(', ')}`);
        return;
      }
      o.push([x.h, x.s, x.d].filter(Boolean).join(' | '));
      x.t && o.push(x.t);
      (x.b || []).forEach((b) => o.push('  - ' + b));
      x.tags?.length && o.push('  Technologies: ' + x.tags.join(', '));
      x.l?.forEach((l) => o.push(`  ${l.t}: ${l.u}`));
      o.push('');
    });
    o.push('');
  });
  return new Blob([o.join('\n')], { type: 'text/plain' });
}
function mkHTML(r) {
  return new Blob(
    [
      `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(r.p.name || 'Resume')} – Resume</title><style>@page{size:A4;margin:0}body{margin:0;background:#e9edf5}.rs{margin:0 auto}@media print{body{background:#fff}}@media(max-width:820px){.rs{zoom:.45}}${$('#rs').textContent}</style></head><body>${prev(r)}</body></html>`,
    ],
    { type: 'text/html' },
  );
}
function mkPDF(r) {
  const { jsPDF } = window.jspdf,
    m = model(r),
    p = r.p,
    fm = FM[r.font] || fontOf(r),
    fam = /Georgia|Times/.test(fm)
      ? 'times'
      : /Consolas|Courier/.test(fm)
        ? 'courier'
        : 'helvetica',
    ac = hex(r.accent),
    d = new jsPDF({ unit: 'pt', format: 'a4' }),
    M = 44,
    W = 595,
    CW = W - 2 * M;
  let y = M;
  const chk = (h) => {
      if (y + h > 842 - M) {
        d.addPage();
        y = M;
      }
    },
    tx = (s, o = {}) => {
      const { size = 10, b = 0, c = [35, 40, 52], x = M, w = CW - (x - M), u } = o;
      d.setFont(fam, b ? 'bold' : 'normal')
        .setFontSize(size)
        .setTextColor(...c);
      d.splitTextToSize(String(s), w).forEach((l) => {
        chk(size * 1.4);
        u ? d.textWithLink(l, x, y + size, { url: u }) : d.text(l, x, y + size);
        y += size * 1.38;
      });
    },
    lr = (a) => {
      let x = M;
      a.forEach((c) => {
        d.setFont(fam, 'normal').setFontSize(9.5);
        const w = d.getTextWidth(c.t) + 14;
        if (x + w > W - M) {
          y += 13;
          x = M;
          chk(14);
        }
        d.setTextColor(...(c.u ? ac : [70, 75, 90]));
        c.u ? d.textWithLink(c.t, x, y + 9, { url: c.u }) : d.text(c.t, x, y + 9);
        x += w;
      });
      y += 15;
    };
  tx(p.name || 'Your Name', { size: 22, b: 1, c: ac });
  p.head && tx(p.head, { size: 11.5, c: [85, 90, 105] });
  y += 3;
  lr(contacts(r));
  m.forEach((s) => {
    chk(50);
    y += 8;
    tx(s.title, { size: 11.5, b: 1, c: ac });
    d.setDrawColor(...ac)
      .setLineWidth(0.8)
      .line(M, y, W - M, y);
    y += 6;
    s.items.forEach((x) => {
      if (x.k) {
        tx(`${x.h}: ${x.tags.join(', ')}`);
        return;
      }
      chk(42);
      const y0 = y;
      if (x.h) tx(x.h, { b: 1, w: CW - 110 });
      if (x.d)
        d.setFont(fam, 'normal')
          .setFontSize(9.5)
          .setTextColor(100, 105, 120)
          .text(x.d, W - M, y0 + 10, { align: 'right' });
      x.s && tx(x.s, { c: [75, 80, 95] });
      x.t && tx(x.t);
      (x.b || []).forEach((b) => {
        chk(14);
        d.setFont(fam, 'normal')
          .setFontSize(10)
          .setTextColor(35, 40, 52)
          .text('•', M + 3, y + 10);
        tx(b, { x: M + 13 });
      });
      x.tags?.length && tx('Technologies: ' + x.tags.join(', '), { size: 9, c: [75, 80, 95] });
      x.l?.length && lr(x.l);
      y += 5;
    });
  });
  return d.output('blob');
}
const mkDOCX = (r) => {
  const D = window.docx,
    m = model(r),
    p = r.p,
    ac = r.accent.slice(1),
    F = famOf(r),
    T = (t, o = {}) => new D.TextRun({ text: t, font: F, ...o }),
    lnk = (l) =>
      new D.ExternalHyperlink({
        link: l.u,
        children: [T(l.t, { color: '0563C1', underline: {} })],
      }),
    ch = [new D.Paragraph({ children: [T(p.name || '', { bold: true, size: 44, color: ac })] })];
  p.head && ch.push(new D.Paragraph({ children: [T(p.head, { size: 24, color: '555555' })] }));
  ch.push(
    new D.Paragraph({
      spacing: { after: 120 },
      children: contacts(r).flatMap((c, i) => [...(i ? [T('   ')] : []), c.u ? lnk(c) : T(c.t)]),
    }),
  );
  m.forEach((s) => {
    ch.push(
      new D.Paragraph({
        keepNext: true,
        spacing: { before: 240, after: 100 },
        border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: ac, space: 1 } },
        children: [T(s.title, { bold: true, size: 24, color: ac })],
      }),
    );
    s.items.forEach((x) => {
      if (x.k) {
        ch.push(
          new D.Paragraph({ children: [T(x.h + ': ', { bold: true }), T(x.tags.join(', '))] }),
        );
        return;
      }
      (x.h || x.d) &&
        ch.push(
          new D.Paragraph({
            keepNext: true,
            tabStops: [{ type: D.TabStopType.RIGHT, position: 10400 }],
            children: [
              T(x.h || '', { bold: true }),
              T('\t' + (x.d || ''), { color: '666666', size: 19 }),
            ],
          }),
        );
      x.s && ch.push(new D.Paragraph({ children: [T(x.s, { italics: true, color: '444444' })] }));
      x.t && ch.push(new D.Paragraph({ children: [T(x.t)] }));
      (x.b || []).forEach((b) =>
        ch.push(new D.Paragraph({ bullet: { level: 0 }, children: [T(b)] })),
      );
      x.tags?.length &&
        ch.push(
          new D.Paragraph({
            children: [
              T('Technologies: ', { bold: true, size: 20 }),
              T(x.tags.join(', '), { size: 20 }),
            ],
          }),
        );
      x.l?.length &&
        ch.push(
          new D.Paragraph({
            spacing: { after: 80 },
            children: x.l.flatMap((l, i) => [...(i ? [T('   ')] : []), lnk(l)]),
          }),
        );
    });
  });
  return D.Packer.toBlob(
    new D.Document({
      sections: [
        {
          properties: {
            page: {
              size: { width: 11906, height: 16838 },
              margin: { top: 720, bottom: 720, left: 720, right: 720 },
            },
          },
          children: ch,
        },
      ],
    }),
  );
};
async function save(name, blob) {
  try {
    if (!blob.size) throw Error('File is empty');
    const dl = await window.claude?.use?.('downloads');
    if (dl) {
      await dl.save({ filename: name, data: blob });
      toast('Saved ' + name);
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      toast('Downloaded ' + name);
    }
  } catch (e) {
    toast(e.code == 'declined' ? 'Download cancelled' : 'Download failed: ' + (e.message || e));
  }
}
function exp() {
  const r = R(),
    m = model(r),
    links = contacts(r).filter((c) => c.u && !c.u.startsWith('mailto')),
    words = mkTXT_words(r);
  const ck = [
    [r.p.name ? 1 : 0, 'Name is present', 'Add your name'],
    [r.p.email && VAL.email(r.p.email) === true ? 1 : 0, 'Valid email', 'Add a valid email'],
    [
      m.length ? 1 : 0,
      `${m.length} section${m.length == 1 ? '' : 's'} will export`,
      'No content to export yet',
    ],
    [
      links.length ? 1 : 0,
      `${links.length} link${links.length == 1 ? '' : 's'} will be clickable`,
      'No profile links listed',
    ],
    [words > 150 ? 1 : 0.5, `${words} words`, 'Very short; consider adding detail'],
  ];
  pg(
    `<h1>Export & download</h1><p style="color:var(--mut)">Review the preview, check the list, then download.</p><div class="g3" style="align-items:start"><div id="xp"></div><div><div class="card"><h3>Quality check</h3>${ck.map(([s, a, b]) => `<div class="ck ${s == 1 ? 'pass' : s ? 'warnr' : 'fail'}"><i>${s == 1 ? '✓' : '!'}</i>${s == 1 ? a : b}</div>`).join('')}<div class="ck" id="pgc"></div></div><div class="card"><h3>Download</h3><div class="row"><button class="btn pri" data-x="pdf">PDF</button><button class="btn pri" data-x="docx">DOCX</button><button class="btn" data-x="txt">TXT</button><button class="btn" data-x="html">HTML</button></div><p style="color:var(--mut);font-size:13px">PDF and DOCX use A4 pages with selectable text and clickable links. The PDF keeps your template’s accent color and font style, with a simplified single-column layout. The HTML file keeps the full template design.</p></div><div class="card"><h3>Your data</h3><div class="row"><button class="btn" id="bk">Download backup (JSON)</button><button class="btn dng" id="clr">Clear all data</button></div></div></div></div>`,
  );
  $('#xp').innerHTML = box(r, 1);
  fit($('#xp').firstChild);
  const h = $('#xp .rs').offsetHeight;
  $('#pgc').className = 'ck ' + (h > 1123 * 3 ? 'warnr' : 'pass');
  $('#pgc').innerHTML =
    `<i>${h > 1123 * 3 ? '!' : '✓'}</i>About ${Math.ceil(h / 1123)} page${h > 1123 ? 's' : ''} in the template preview`;
  document.querySelectorAll('[data-x]').forEach(
    (b) =>
      (b.onclick = async () => {
        const t = b.dataset.x,
          n = slug(r) + '.' + t;
        b.disabled = true;
        try {
          await save(
            n,
            t == 'pdf'
              ? mkPDF(r)
              : t == 'docx'
                ? await mkDOCX(r)
                : t == 'txt'
                  ? mkTXT(r)
                  : mkHTML(r),
          );
        } catch (e) {
          toast('Export failed: ' + (e.message || e));
        }
        b.disabled = false;
      }),
  );
  $('#bk').onclick = () =>
    save('cnp-export-backup.json', new Blob([JSON.stringify(DB)], { type: 'application/json' }));
  $('#clr').onclick = function () {
    if (!this._c) {
      this._c = 1;
      this.textContent = 'Confirm: delete everything';
      return;
    }
    DB.list.forEach((x) =>
      CL?.doc(x.id)
        .delete()
        .catch(() => {}),
    );
    try {
      localStorage.removeItem('cnp.v1');
    } catch (e) {}
    const id = uid();
    DB = {
      list: [{ id, name: 'Untitled resume', data: blank(), upd: Date.now() }],
      cur: id,
      jd: '',
    };
    toast('All data cleared');
    location.hash = '#home';
  };
}
const mkTXT_words = (r) =>
  model(r)
    .flatMap((s) => s.items.flatMap((x) => [x.h, x.s, x.t, ...(x.b || []), ...(x.tags || [])]))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
function about() {
  pg(
    `<h1>About CNP EXPORT</h1><div class="g3"><div class="card"><h3>Mission</h3><p>Make a professional, ATS-friendly resume easy for students, freshers, developers, freelancers, entrepreneurs and experienced professionals.</p></div><div class="card"><h3>CodenProfit Technologies</h3><p>CNP EXPORT is a product of CodenProfit Technologies. It is structured as a self-contained module that can join the wider CodenProfit developer ecosystem.</p></div><div class="card"><h3>ATS and export standards</h3><p>Exports use A4 pages, real text (not images), standard section headings and live hyperlinks. For strict applicant tracking systems, choose ATS Classic, Harvard Professional or Global Standard and skip the photo.</p></div><div class="card"><h3>Privacy</h3><p>Your resumes are stored in this browser and, when you sign in, in the database of the server hosting this site. Suggestions are generated on your device and sent nowhere. Use Export, then Your data, to download a backup or erase everything.</p></div><div class="card"><h3>Integrity</h3><p>Suggestions use only what you entered, never add companies, skills, or numbers on their own, and apply only after you confirm.</p></div></div><p style="color:var(--mut)">Your Profile. Your Skills. Your Next Opportunity.</p>`,
  );
}
const PG = {
  home,
  create,
  form,
  templates,
  editor,
  'ai-optimizer': ai,
  'jd-analyzer': jd,
  resumes,
  export: exp,
  about,
};
function route() {
  clearInterval(TM);
  CTX = {};
  const h = (location.hash || '#home').slice(1),
    f = PG[h] || home;
  try {
    f();
  } catch (e) {
    app().innerHTML = `<main class="pg"><div class="card"><h2>Something went wrong</h2><p>${esc(e.message)}</p><a class="btn" href="#home">Back to start</a></div></main>`;
  }
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.h == h));
  scrollTo(0, 0);
  requestAnimationFrame(fitAll);
}
addEventListener('hashchange', route);
$('#acct').onclick = acctUI;
route();
if (TK) startCloud().catch((e) => toast('Could not reach the server: ' + e.message));
updAcct();
