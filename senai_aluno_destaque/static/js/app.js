/* ============================================================
   SENAI – Aluno Destaque | JavaScript Principal
   ============================================================ */

'use strict';

// ---- DADOS DOS CURSOS ----
const COURSES_DATA = {
  eletrica: {
    name: 'Eletricista Industrial',
    students: [
      { name: 'Ana Paula Ferreira',   nota: 9.8,  presenca: 98 },
      { name: 'Carlos Eduardo Lima',  nota: 8.5,  presenca: 92 },
      { name: 'Mariana Souza',        nota: 9.2,  presenca: 95 },
      { name: 'João Pedro Alves',     nota: 7.4,  presenca: 80 },
      { name: 'Fernanda Costa',       nota: 6.8,  presenca: 75 },
      { name: 'Rafael Mendes',        nota: 9.5,  presenca: 97 },
      { name: 'Beatriz Oliveira',     nota: 8.0,  presenca: 88 },
      { name: 'Lucas Rodrigues',      nota: 5.5,  presenca: 65 },
    ]
  },
  mecanica: {
    name: 'Mecânica de Precisão',
    students: [
      { name: 'Thiago Barbosa',       nota: 9.1,  presenca: 96 },
      { name: 'Camila Pereira',       nota: 8.7,  presenca: 90 },
      { name: 'Diego Santos',         nota: 7.9,  presenca: 83 },
      { name: 'Larissa Nunes',        nota: 9.6,  presenca: 99 },
      { name: 'Vinícius Carvalho',    nota: 6.2,  presenca: 70 },
      { name: 'Priscila Martins',     nota: 8.3,  presenca: 87 },
    ]
  },
  informatica: {
    name: 'Técnico em Informática',
    students: [
      { name: 'Gabriel Araújo',       nota: 9.9,  presenca: 100 },
      { name: 'Isabela Moreira',      nota: 9.3,  presenca: 94 },
      { name: 'Henrique Gomes',       nota: 8.1,  presenca: 85 },
      { name: 'Natália Freitas',      nota: 7.5,  presenca: 79 },
      { name: 'Rodrigo Teixeira',     nota: 6.0,  presenca: 68 },
      { name: 'Amanda Ribeiro',       nota: 8.8,  presenca: 91 },
      { name: 'Felipe Nascimento',    nota: 9.0,  presenca: 93 },
    ]
  },
  logistica: {
    name: 'Logística',
    students: [
      { name: 'Patrícia Lopes',       nota: 8.4,  presenca: 89 },
      { name: 'Marcelo Dias',         nota: 7.8,  presenca: 82 },
      { name: 'Juliana Castro',       nota: 9.4,  presenca: 97 },
      { name: 'Anderson Rocha',       nota: 6.5,  presenca: 72 },
      { name: 'Vanessa Correia',      nota: 8.9,  presenca: 92 },
    ]
  },
  costura: {
    name: 'Costura Industrial',
    students: [
      { name: 'Simone Andrade',       nota: 9.7,  presenca: 98 },
      { name: 'Renata Cardoso',       nota: 8.6,  presenca: 91 },
      { name: 'Elaine Monteiro',      nota: 7.3,  presenca: 78 },
      { name: 'Cristiane Pinto',      nota: 9.0,  presenca: 95 },
      { name: 'Adriana Ramos',        nota: 6.9,  presenca: 74 },
      { name: 'Fátima Silveira',      nota: 8.2,  presenca: 86 },
    ]
  }
};

// ---- USUÁRIOS (simulado) ----
let users = [
  { login: 'admin', senha: '1234', nome: 'Administrador SENAI' }
];

// ---- INSTÂNCIAS DE GRÁFICOS ----
let chartNotas = null;
let chartPresenca = null;
let chartDistribuicao = null;

// ============================================================
// NAVEGAÇÃO ENTRE TELAS
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    updateNavLinks(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateNavLinks(screenId) {
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  
  if (screenId === 'screen-hero') {
    const heroNav = document.querySelector('#screen-hero .nav-link:nth-child(1)');
    if (heroNav) heroNav.classList.add('active');
  } else if (screenId === 'screen-main') {
    const mainNav = document.querySelector('#screen-main .nav-link:nth-child(2)');
    if (mainNav) mainNav.classList.add('active');
  } else if (screenId === 'screen-login') {
    // Login não tem link ativo destacado
  } else if (screenId === 'screen-register') {
    // Cadastro não tem link ativo destacado
  }
}

// ============================================================
// LOGIN
// ============================================================
function doLogin() {
  const login = document.getElementById('login-user').value.trim();
  const senha = document.getElementById('login-pass').value.trim();
  const errEl = document.getElementById('login-error');

  if (!login || !senha) {
    errEl.textContent = 'Preencha todos os campos.';
    errEl.classList.remove('hidden');
    return;
  }

  const found = users.find(u => u.login === login && u.senha === senha);
  if (found) {
    errEl.classList.add('hidden');
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
    showScreen('screen-main');
  } else {
    errEl.textContent = 'Usuário ou senha incorretos.';
    errEl.classList.remove('hidden');
    shakeCard();
  }
}

function shakeCard() {
  const card = document.querySelector('#screen-login .auth-card');
  card.style.animation = 'none';
  card.offsetHeight; // reflow
  card.style.animation = 'shake 0.4s ease';
}

// Adicionar animação de shake ao CSS dinamicamente
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-6px); }
    80%       { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

// ============================================================
// CADASTRO
// ============================================================
function doRegister() {
  const nome  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-pass').value.trim();
  const pass2 = document.getElementById('reg-pass2').value.trim();
  const errEl = document.getElementById('reg-error');
  const sucEl = document.getElementById('reg-success');

  errEl.classList.add('hidden');
  sucEl.classList.add('hidden');

  if (!nome || !email || !pass || !pass2) {
    errEl.textContent = 'Preencha todos os campos.';
    errEl.classList.remove('hidden');
    return;
  }

  if (pass !== pass2) {
    errEl.textContent = 'As senhas não coincidem.';
    errEl.classList.remove('hidden');
    return;
  }

  if (pass.length < 4) {
    errEl.textContent = 'A senha deve ter pelo menos 4 caracteres.';
    errEl.classList.remove('hidden');
    return;
  }

  // Registrar usuário
  const loginGerado = email.split('@')[0];
  users.push({ login: loginGerado, senha: pass, nome });

  sucEl.textContent = `Cadastro realizado! Seu login é: ${loginGerado}`;
  sucEl.classList.remove('hidden');

  // Limpar campos
  ['reg-name','reg-email','reg-pass','reg-pass2'].forEach(id => {
    document.getElementById(id).value = '';
  });

  setTimeout(() => showScreen('screen-login'), 2000);
}

// ============================================================
// CARREGAR CURSO E RENDERIZAR TABELA + GRÁFICOS
// ============================================================
function loadCourse() {
  const sel = document.getElementById('course-select');
  const key = sel.value;
  const panel = document.getElementById('results-panel');

  if (!key) {
    panel.classList.add('hidden');
    return;
  }

  const course = COURSES_DATA[key];
  if (!course) return;

  document.getElementById('results-course-name').textContent = course.name;
  panel.classList.remove('hidden');

  renderTable(course.students);
  renderStats(course.students);
  renderCharts(course.students);
}

// ---- TABELA ----
function renderTable(students) {
  const tbody = document.getElementById('table-body');

  // Loading state
  tbody.innerHTML = `
    <tr class="loading-row">
      <td colspan="4"><span class="spinner"></span> Carregando dados...</td>
    </tr>`;

  setTimeout(() => {
    const maxNota = Math.max(...students.map(s => s.nota));

    tbody.innerHTML = students
      .slice()
      .sort((a, b) => b.nota - a.nota)
      .map((s, i) => {
        const isDestaque = s.nota === maxNota;
        const aprovado   = s.nota >= 7.0 && s.presenca >= 75;
        const statusBadge = isDestaque
          ? '<span class="badge-destaque">&#9733; Destaque</span>'
          : aprovado
            ? '<span class="badge-aprovado">Aprovado</span>'
            : '<span class="badge-reprovado">Reprovado</span>';

        const barColor = s.nota >= 9 ? '#28A745' : s.nota >= 7 ? '#FFC107' : '#E30613';
        const barWidth = (s.nota / 10 * 100).toFixed(0);

        return `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:36px;height:36px;border-radius:50%;background:${isDestaque ? '#FFD700' : '#E30613'};
                  color:white;display:flex;align-items:center;justify-content:center;
                  font-weight:800;font-size:13px;flex-shrink:0;">
                  ${i + 1}
                </div>
                <span style="font-weight:${isDestaque ? '700' : '400'}">${s.name}</span>
              </div>
            </td>
            <td>
              <div class="nota-bar">
                <strong>${s.nota.toFixed(1)}</strong>
                <div class="nota-bar-bg">
                  <div class="nota-bar-fill" style="width:${barWidth}%;background:${barColor};"></div>
                </div>
              </div>
            </td>
            <td>
              <span style="font-weight:600;color:${s.presenca >= 75 ? '#28A745' : '#E30613'}">
                ${s.presenca}%
              </span>
            </td>
            <td>${statusBadge}</td>
          </tr>`;
      })
      .join('');
  }, 400);
}

// ---- ESTATÍSTICAS ----
function renderStats(students) {
  const total     = students.length;
  const media     = (students.reduce((a, s) => a + s.nota, 0) / total).toFixed(1);
  const aprovados = students.filter(s => s.nota >= 7.0 && s.presenca >= 75).length;
  const destaque  = students.reduce((a, b) => a.nota > b.nota ? a : b);

  document.getElementById('stat-total').textContent     = total;
  document.getElementById('stat-media').textContent     = media;
  document.getElementById('stat-aprovados').textContent = aprovados;
  document.getElementById('stat-destaque').textContent  = destaque.name.split(' ')[0];
}

// ---- GRÁFICOS ----
function renderCharts(students) {
  const sorted = students.slice().sort((a, b) => b.nota - a.nota);
  const names  = sorted.map(s => s.name.split(' ')[0]);
  const notas  = sorted.map(s => s.nota);
  const presencas = sorted.map(s => s.presenca);

  const SENAI_RED  = 'rgba(227, 6, 19, 0.85)';
  const SENAI_RED2 = 'rgba(227, 6, 19, 0.2)';
  const GOLD       = 'rgba(255, 215, 0, 0.85)';
  const GREEN      = 'rgba(40, 167, 69, 0.85)';
  const BLUE       = 'rgba(0, 123, 255, 0.85)';

  // Destruir gráficos anteriores
  if (chartNotas)        { chartNotas.destroy(); }
  if (chartPresenca)     { chartPresenca.destroy(); }
  if (chartDistribuicao) { chartDistribuicao.destroy(); }

  // Gráfico de Notas (barras)
  chartNotas = new Chart(document.getElementById('chart-notas'), {
    type: 'bar',
    data: {
      labels: names,
      datasets: [{
        label: 'Nota',
        data: notas,
        backgroundColor: notas.map(n =>
          n >= 9 ? GOLD : n >= 7 ? GREEN : SENAI_RED
        ),
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` Nota: ${ctx.parsed.y.toFixed(1)}`
          }
        }
      },
      scales: {
        y: {
          min: 0, max: 10,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { font: { size: 12 } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 } }
        }
      },
      animation: { duration: 800, easing: 'easeOutQuart' }
    }
  });

  // Gráfico de Presença (linha)
  chartPresenca = new Chart(document.getElementById('chart-presenca'), {
    type: 'line',
    data: {
      labels: names,
      datasets: [{
        label: 'Presença (%)',
        data: presencas,
        borderColor: SENAI_RED,
        backgroundColor: SENAI_RED2,
        borderWidth: 2.5,
        pointBackgroundColor: SENAI_RED,
        pointRadius: 5,
        pointHoverRadius: 7,
        fill: true,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` Presença: ${ctx.parsed.y}%`
          }
        }
      },
      scales: {
        y: {
          min: 0, max: 100,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: {
            font: { size: 12 },
            callback: v => v + '%'
          }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 } }
        }
      },
      animation: { duration: 800, easing: 'easeOutQuart' }
    }
  });

  // Gráfico de Distribuição (rosca)
  const destaque  = students.filter(s => s.nota >= 9.0).length;
  const aprovados = students.filter(s => s.nota >= 7.0 && s.nota < 9.0).length;
  const reprovados = students.filter(s => s.nota < 7.0).length;

  chartDistribuicao = new Chart(document.getElementById('chart-distribuicao'), {
    type: 'doughnut',
    data: {
      labels: ['Destaque (≥9.0)', 'Aprovado (7.0–8.9)', 'Reprovado (<7.0)'],
      datasets: [{
        data: [destaque, aprovados, reprovados],
        backgroundColor: [GOLD, GREEN, SENAI_RED],
        borderWidth: 3,
        borderColor: '#fff',
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            font: { size: 13 },
            padding: 16,
            usePointStyle: true,
          }
        },
        tooltip: {
          callbacks: {
            label: ctx => {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              const pct   = total > 0 ? ((ctx.parsed / total) * 100).toFixed(0) : 0;
              return ` ${ctx.label}: ${ctx.parsed} aluno(s) (${pct}%)`;
            }
          }
        }
      },
      animation: { duration: 800, easing: 'easeOutQuart' }
    }
  });
}

// ============================================================
// EXPORTAR CSV
// ============================================================
function exportCSV() {
  const sel = document.getElementById('course-select');
  const key = sel.value;
  if (!key) return;

  const course = COURSES_DATA[key];
  const rows   = [['Aluno', 'Nota', 'Presença (%)', 'Status']];

  course.students
    .slice()
    .sort((a, b) => b.nota - a.nota)
    .forEach(s => {
      const status = s.nota >= 9 ? 'Destaque'
                   : (s.nota >= 7 && s.presenca >= 75) ? 'Aprovado'
                   : 'Reprovado';
      rows.push([s.name, s.nota.toFixed(1), s.presenca, status]);
    });

  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `SENAI_${course.name.replace(/\s+/g, '_')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ============================================================
// BUSCA
// ============================================================
function toggleSearch() {
  const overlay = document.getElementById('search-overlay');
  overlay.classList.toggle('hidden');
  if (!overlay.classList.contains('hidden')) {
    document.getElementById('search-input').focus();
    document.getElementById('search-results').innerHTML = '';
  }
}

function doSearch() {
  const query   = document.getElementById('search-input').value.toLowerCase().trim();
  const results = document.getElementById('search-results');

  if (!query) { results.innerHTML = ''; return; }

  const matches = [];

  Object.values(COURSES_DATA).forEach(course => {
    course.students.forEach(s => {
      if (s.name.toLowerCase().includes(query) || course.name.toLowerCase().includes(query)) {
        matches.push({ student: s, course: course.name });
      }
    });
  });

  if (matches.length === 0) {
    results.innerHTML = '<div class="search-result-item">Nenhum resultado encontrado.</div>';
    return;
  }

  results.innerHTML = matches.slice(0, 8).map(m => `
    <div class="search-result-item">
      <strong>${highlight(m.student.name, query)}</strong>
      <span style="color:#888;font-size:13px;margin-left:8px;">${m.course}</span>
      <span style="float:right;font-weight:700;">Nota: ${m.student.nota.toFixed(1)}</span>
    </div>
  `).join('');
}

function highlight(text, query) {
  const re = new RegExp(`(${query})`, 'gi');
  return text.replace(re, '<mark style="background:#FFE0E0;border-radius:2px;">$1</mark>');
}

// Fechar busca com ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('search-overlay');
    if (!overlay.classList.contains('hidden')) toggleSearch();
  }
});

// ============================================================
// ENTER no login
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('login-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
  document.getElementById('login-user').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
});
