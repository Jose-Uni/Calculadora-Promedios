const STORAGE_KEY = 'calculadora_promedios_ing_software_v4';

/* =========================================================================
   CONFIGURACIÓN DE ENLACES DE DRIVE (LAS FIJAS)
   - Escribe los nombres en minúsculas y sin tildes.
   - Si un curso no está en DRIVE_LINKS_BY_COURSE, usará el enlace de su ciclo.
   - Si tampoco coincide el ciclo, usará DEFAULT_DRIVE_URL.
   ========================================================================= */
const DEFAULT_DRIVE_URL = 'https://drive.google.com/drive/folders/CARPETA_GENERAL_ING_SOFTWARE';

const DRIVE_LINKS_BY_CYCLE = {
  'ciclo 1': 'https://drive.google.com/drive/folders/CARPETA_CICLO_1',
  'ciclo 2': 'https://drive.google.com/drive/folders/CARPETA_CICLO_2',
  'ciclo 3': 'https://drive.google.com/drive/folders/CARPETA_CICLO_3'
};

const DRIVE_LINKS_BY_COURSE = {
  'calculo i': 'https://drive.google.com/drive/folders/FIJAS_CALCULO_1',
  'introduccion a la programacion': 'https://drive.google.com/drive/folders/FIJAS_INTRO_PROG',
  'algoritmos y estructuras de datos': 'https://drive.google.com/drive/folders/FIJAS_ALGORITMOS',
  'matematica discreta': 'https://drive.google.com/drive/folders/FIJAS_MATE_DISCRETA'
};

function normalizeText(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function resolveDriveLink(course, cycle) {
  if (course?.driveUrl && course.driveUrl.trim() !== '') {
    return course.driveUrl.trim();
  }

  const courseKey = normalizeText(course?.name);
  if (courseKey && DRIVE_LINKS_BY_COURSE[courseKey]) {
    return DRIVE_LINKS_BY_COURSE[courseKey];
  }

  const cycleKey = normalizeText(cycle?.name);
  if (cycleKey && DRIVE_LINKS_BY_CYCLE[cycleKey]) {
    return DRIVE_LINKS_BY_CYCLE[cycleKey];
  }

  return DEFAULT_DRIVE_URL;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function getPreferredTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function createDefaultState() {
  return {
    theme: getPreferredTheme(),
    maxGrade: 20,
    passingGrade: 13,
    activeCycleId: null, // null = Página principal (vista de ciclos)
    cycles: [
      {
        id: 'ciclo-1',
        name: 'Ciclo 1',
        courses: [
          {
            id: 'c1-1',
            name: 'Aprendizaje Estratégico y Liderazgo',
            credits: '3',
            isOpen: true,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c1-2',
            name: 'Critica y Comunicación',
            credits: '3',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c1-3',
            name: 'Introducción a los Algoritmos',
            credits: '3',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c1-4',
            name: 'Matemática Básica',
            credits: '6',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '15' },
              { id: 'i2', name: 'DD2', grade: '0', weight: '25' },
              { id: 'i3', name: 'DD3', grade: '0', weight: '30' },
              { id: 'i4', name: 'ZB1', grade: '0', weight: '30' }
            ]
          },
          {
            id: 'c1-5',
            name: 'Pensamiento Critico Aplicado',
            credits: '3',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c1-6',
            name: 'Sistemas y Sociedad',
            credits: '3',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          }
        ]
      },
      {
        id: 'ciclo-2',
        name: 'Ciclo 2',
        courses: [
          {
            id: 'c2-1',
            name: 'Algoritmos',
            credits: '6',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c2-2',
            name: 'Organización y Dirección de Empresas',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c2-3',
            name: 'Aplicaciones de Ingenería de Software',
            credits: '2',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c2-4',
            name: 'Cálculo I',
            credits: '7',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '15' },
              { id: 'i2', name: 'DD2', grade: '0', weight: '25' },
              { id: 'i3', name: 'DD3', grade: '0', weight: '30' },
              { id: 'i4', name: 'ZB1', grade: '0', weight: '30' }
            ]
          },
          {
            id: 'c2-5',
            name: 'Seminario de Investigación Académica I',
            credits: '2',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          }
        ]
      },
      {
        id: 'ciclo-4',
        name: 'Ciclo 4',
        courses: [
          {
            id: 'c4-1',
            name: 'Matemática Computacional',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '13' },
              { id: 'i2', name: 'DD2', grade: '0', weight: '17' },
              { id: 'i3', name: 'DD3', grade: '0', weight: '25' },
              { id: 'i3', name: 'TB1', grade: '0', weight: '15' },
              { id: 'i4', name: 'ZB1', grade: '0', weight: '30' }
            ]
          },
          {
            id: 'c4-2',
            name: 'Fisica II',
            credits: '6',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '30' },
              { id: 'i2', name: 'LB1', grade: '0', weight: '20' },
              { id: 'i3', name: 'ZB1', grade: '0', weight: '50' }
            ]
          },
          {
            id: 'c4-3',
            name: 'Arquitectura de Computadoras',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c4-4',
            name: 'HCI for UX Design',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Control de Lectura', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c4-5',
            name: 'Base de Datos',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          }
        ]
      },
      {
        id: 'ciclo-3',
        name: 'Ciclo 3',
        courses: [
          {
            id: 'c3-1',
            name: 'Matemática Discreta',
            credits: '6',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '13' },
              { id: 'i2', name: 'DD2', grade: '0', weight: '17' },
              { id: 'i3', name: 'DD3', grade: '0', weight: '25' },
              { id: 'i3', name: 'TB1', grade: '0', weight: '15' },
              { id: 'i4', name: 'ZB1', grade: '0', weight: '30' }
            ]
          },
          {
            id: 'c3-2',
            name: 'Fisica I',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'DD1', grade: '0', weight: '30' },
              { id: 'i2', name: 'LB1', grade: '0', weight: '20' },
              { id: 'i3', name: 'ZB1', grade: '0', weight: '50' }
            ]
          },
          {
            id: 'c3-3',
            name: 'Ingenería de Requisitos',
            credits: '3',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c3-4',
            name: 'Estructura de Datos Avanzadas',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          },
          {
            id: 'c3-5',
            name: 'Diseño y Patrones de Software',
            credits: '4',
            isOpen: false,
            items: [
              { id: 'i1', name: 'Trabajo 2', grade: '0', weight: '15' },
              { id: 'i2', name: 'Evaluación Final', grade: '0', weight: '20' },
              { id: 'i3', name: 'Practica Calificada 1', grade: '0', weight: '10' },
              { id: 'i4', name: 'Trabajo 1', grade: '0', weight: '15' },
              { id: 'i5', name: 'Examen Parcial', grade: '0', weight: '15' },
              { id: 'i6', name: 'Practica Calificada 2', grade: '0', weight: '10' },
              { id: 'i7', name: 'Evaluación de Desempeño', grade: '0', weight: '15' }
            ]
          }
        ]
      }
    ]
  };
}

// Referencias compartidas
const themeToggleBtn = document.getElementById('theme-toggle');
const backHomeBtn = document.getElementById('back-home-btn');
const homeView = document.getElementById('home-view');
const cycleView = document.getElementById('cycle-view');

// Referencias vista principal (Ciclos)
const accumulatedAverageEl = document.getElementById('accumulated-average');
const accumulatedFormulaHintEl = document.getElementById('accumulated-formula-hint');
const cyclesCountEl = document.getElementById('cycles-count');
const homeCoursesCountEl = document.getElementById('home-courses-count');
const homeCreditsCountEl = document.getElementById('home-credits-count');
const cyclesContainer = document.getElementById('cycles-container');
const addCycleBtn = document.getElementById('add-cycle-btn');
const exportJsonBtn = document.getElementById('export-json-btn');
const importJsonBtn = document.getElementById('import-json-btn');
const importFileInput = document.getElementById('import-file-input');

// Referencias subpágina de ciclo (Cursos)
const cyclePageTitleEl = document.getElementById('cycle-page-title');
const cycleAverageEl = document.getElementById('cycle-average');
const evaluatedCreditsEl = document.getElementById('evaluated-credits');
const totalCreditsEl = document.getElementById('total-credits');
const coursesCountEl = document.getElementById('courses-count');
const cycleWarningEl = document.getElementById('cycle-warning');
const cycleNameInput = document.getElementById('cycle-name-input');
const maxGradeInput = document.getElementById('max-grade');
const passingGradeInput = document.getElementById('passing-grade');
const coursesContainer = document.getElementById('courses-container');
const addCourseBtn = document.getElementById('add-course-btn');
const toggleAllBtn = document.getElementById('toggle-all-btn');

// Referencias ventana emergente (Las Fijas)
const helpModal = document.getElementById('help-modal');
const helpModalTitle = document.getElementById('help-modal-title');
const helpModalText = document.getElementById('help-modal-text');
const driveFijasLink = document.getElementById('drive-fijas-link');
const closeHelpModalBtn = document.getElementById('close-help-modal');
const dismissHelpModalBtn = document.getElementById('dismiss-help-modal');

const dismissedHelpCourses = new Set();
let helpModalTimer = null;
let currentModalCourseId = null;

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createDefaultState();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.cycles)) return createDefaultState();
    if (typeof parsed.passingGrade !== 'number') parsed.passingGrade = 13;
    if (typeof parsed.maxGrade !== 'number') parsed.maxGrade = 20;
    return parsed;
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar si el navegador restringe localStorage
  }
}

function getActiveCycle() {
  if (!state.activeCycleId) return null;
  return state.cycles.find((c) => c.id === state.activeCycleId) || null;
}

/* ---------- Tema oscuro / claro ---------- */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  themeToggleBtn.textContent = isDark ? '☀️ Claro' : '🌙 Oscuro';
  themeToggleBtn.setAttribute('aria-pressed', String(isDark));
}

themeToggleBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(state.theme);
  saveState();
});
function roundUniversityGrade(value) {
  // 1. Redondea primero a 2 decimales (Number.EPSILON evita errores binarios como 1.005)
  const twoDecimals = Math.round((value + Number.EPSILON) * 100) / 100;
  // 2. Luego redondea a entero (.5 sube al siguiente entero)
  return Math.round(twoDecimals);
}
/* ---------- Cálculos ---------- */
function computeCourseStats(course) {
  let weightedSum = 0;
  let evaluatedWeight = 0;
  let totalDeclaredWeight = 0;
  let hasOutOfRange = false;

  course.items.forEach((item) => {
    const hasGrade = String(item.grade).trim() !== '';
    const hasWeight = String(item.weight).trim() !== '';
    const grade = Number(item.grade);
    const weight = Number(item.weight);

    if (hasWeight && !Number.isNaN(weight) && weight > 0) {
      totalDeclaredWeight += weight;
    }

    if (hasGrade && hasWeight && !Number.isNaN(grade) && !Number.isNaN(weight)) {
      if (grade < 0 || grade > state.maxGrade || weight < 0) {
        hasOutOfRange = true;
        return;
      }
      if (weight > 0) {
        weightedSum += grade * weight;
        evaluatedWeight += weight;
      }
    }
  });

  const creditsNum = Number(course.credits);
  const validCredits =
    String(course.credits).trim() !== '' && !Number.isNaN(creditsNum) && creditsNum > 0
      ? creditsNum
      : 0;

  const rawAverage = evaluatedWeight > 0 ? weightedSum / evaluatedWeight : 0;
  const average = evaluatedWeight > 0 ? roundUniversityGrade(rawAverage) : 0;

  return {
    average,      // Nota entera redondeada (la que usa el ciclo)
    rawAverage,   // Promedio exacto sin redondear (por si quieres verlo)
    evaluatedWeight,
    totalDeclaredWeight,
    hasOutOfRange,
    credits: validCredits,
    hasGrades: evaluatedWeight > 0
  };
}

function computeCycleStats(cycle) {
  let weightedCreditsSum = 0;
  let evaluatedCredits = 0;
  let totalCredits = 0;
  let missingCreditsCount = 0;

  cycle.courses.forEach((course) => {
    const stats = computeCourseStats(course);
    if (stats.credits > 0) {
      totalCredits += stats.credits;
      if (stats.hasGrades) {
        weightedCreditsSum += stats.average * stats.credits;
        evaluatedCredits += stats.credits;
      }
    } else {
      missingCreditsCount += 1;
    }
  });

  const average = evaluatedCredits > 0 ? weightedCreditsSum / evaluatedCredits : 0;

  return {
    average,
    evaluatedCredits,
    totalCredits,
    coursesCount: cycle.courses.length,
    missingCreditsCount
  };
}

function validateInput(inputEl, min, max, strictPositive = false) {
  const raw = inputEl.value.trim();
  if (raw === '') {
    inputEl.classList.remove('invalid');
    return;
  }
  const num = Number(raw);
  const belowMin = strictPositive ? num <= min : num < min;
  const aboveMax = max !== null && num > max;
  inputEl.classList.toggle('invalid', Number.isNaN(num) || belowMin || aboveMax);
}

/* ---------- Ventana emergente: ¿Necesitas las Fijas? ---------- */
function closeHelpModal() {
  if (currentModalCourseId) {
    dismissedHelpCourses.add(currentModalCourseId);
  }
  helpModal.hidden = true;
  currentModalCourseId = null;
}

const MIN_EVALUATED_WEIGHT = 40; // Porcentaje mínimo evaluado para mostrar "Las Fijas"

function scheduleHelpModalCheck(course, cycle) {
  clearTimeout(helpModalTimer);

  const stats = computeCourseStats(course);
  const riskThreshold = state.passingGrade + 0.5;
  const isAtRisk = stats.hasGrades && stats.average <= riskThreshold;

  // Cuenta cuántas evaluaciones siguen sin nota
  const validItems = course.items.filter(
    (item) => String(item.weight).trim() !== '' || String(item.name).trim() !== ''
  );
  const missingCount = validItems.filter(
    (item) => String(item.grade).trim() === ''
  ).length;

  // Salta solo si ya se evaluó al menos 30%, aún no llega al 100% y faltan notas por ingresar
  const isRightMoment =
    stats.evaluatedWeight >= MIN_EVALUATED_WEIGHT &&
    stats.evaluatedWeight < 100 &&
    missingCount >= 1;

  if (!isAtRisk || !isRightMoment) {
    if (!isAtRisk) dismissedHelpCourses.delete(course.id);
    return;
  }

  if (dismissedHelpCourses.has(course.id)) return;

  helpModalTimer = setTimeout(() => {
    const latestStats = computeCourseStats(course);
    if (
      !latestStats.hasGrades ||
      latestStats.average > riskThreshold ||
      latestStats.evaluatedWeight < MIN_EVALUATED_WEIGHT ||
      latestStats.evaluatedWeight >= 100
    ) {
      return;
    }

    currentModalCourseId = course.id;
    const courseLabel = course.name.trim() || 'este curso';
    const isFailing = latestStats.average < state.passingGrade;

    // Funciona tanto si ya aplicaste el redondeo entero (rawAverage) como si aún usas decimales
    const displayAvg = typeof latestStats.rawAverage === 'number'
      ? `${latestStats.average} (${latestStats.rawAverage.toFixed(2)})`
      : latestStats.average.toFixed(2);

    const remainingWeight = Math.max(0, 100 - latestStats.evaluatedWeight);

    helpModalTitle.textContent = isFailing
      ? '¿Se te dificulta el curso?'
      : '¿Necesitas las fijas?';

    helpModalText.textContent = isFailing
      ? `En ${courseLabel} llevas ${displayAvg} y aún queda un ${remainingWeight}% por evaluar. Revisa las fijas para remontar.`
      : `En ${courseLabel} estás al límite con ${displayAvg} y aún queda un ${remainingWeight}% por evaluar. Dale una mirada a las fijas para asegurar.`;

    driveFijasLink.href = resolveDriveLink(course, cycle);
    driveFijasLink.textContent = `Ver fijas de ${courseLabel} →`;
    helpModal.hidden = false;
  }, 900);
}

closeHelpModalBtn.addEventListener('click', closeHelpModal);
dismissHelpModalBtn.addEventListener('click', closeHelpModal);

helpModal.addEventListener('click', (e) => {
  if (e.target === helpModal) closeHelpModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !helpModal.hidden) {
    closeHelpModal();
  }
});

/* ---------- Navegación entre vistas ---------- */
function openCycle(cycleId) {
  state.activeCycleId = cycleId;
  saveState();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  clearTimeout(helpModalTimer);
  helpModal.hidden = true;
  state.activeCycleId = null;
  saveState();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

backHomeBtn.addEventListener('click', goHome);

/* ---------- Respaldo Exportar / Importar (.json) ---------- */
exportJsonBtn.addEventListener('click', () => {
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'respaldo-promedios.json';
  link.click();

  URL.revokeObjectURL(url);
});

importJsonBtn.addEventListener('click', () => {
  importFileInput.click();
});

importFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || !Array.isArray(parsed.cycles)) {
        alert('El archivo no tiene el formato válido de la calculadora.');
        return;
      }

      state = {
        ...state,
        ...parsed,
        activeCycleId: null
      };
      saveState();
      applyTheme(state.theme);
      renderApp();
      alert('¡Respaldo importado correctamente!');
    } catch {
      alert('No se pudo leer el archivo .json. Verifica que no esté dañado.');
    } finally {
      importFileInput.value = '';
    }
  };
  reader.readAsText(file);
});

/* ---------- Renderizado: Página Principal (Ciclos) ---------- */
function renderHomeView() {
  let sumCycleAverages = 0;
  let totalCourses = 0;
  let totalCredits = 0;

  cyclesContainer.innerHTML = '';

  if (state.cycles.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'Aún no has agregado ningún ciclo. Pulsa "+ Agregar ciclo" para comenzar.';
    cyclesContainer.appendChild(empty);
  } else {
    state.cycles.forEach((cycle) => {
      const stats = computeCycleStats(cycle);
      sumCycleAverages += stats.average;
      totalCourses += stats.coursesCount;
      totalCredits += stats.totalCredits;

      const card = document.createElement('article');
      card.className = 'cycle-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      const left = document.createElement('div');
      left.className = 'cycle-card-left';

      const nameEl = document.createElement('div');
      nameEl.className = 'cycle-name';
      nameEl.textContent = cycle.name.trim() || 'Ciclo sin nombre';

      const submetaEl = document.createElement('div');
      submetaEl.className = 'cycle-submeta';
      const cursosTxt = `${stats.coursesCount} ${stats.coursesCount === 1 ? 'curso' : 'cursos'}`;
      const creditosTxt = `${Number(stats.totalCredits.toFixed(2))} créditos`;
      submetaEl.textContent = `${cursosTxt} · ${creditosTxt}`;

      left.append(nameEl, submetaEl);

      const right = document.createElement('div');
      right.className = 'cycle-card-right';

      const avgPill = document.createElement('span');
      avgPill.className = 'cycle-avg-pill';
      avgPill.textContent = stats.average.toFixed(2);

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn-delete';
      deleteBtn.textContent = '×';
      deleteBtn.setAttribute('aria-label', `Eliminar ${nameEl.textContent}`);

      const arrow = document.createElement('span');
      arrow.className = 'cycle-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';

      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.cycles = state.cycles.filter((c) => c.id !== cycle.id);
        saveState();
        renderHomeView();
      });

      card.addEventListener('click', () => openCycle(cycle.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCycle(cycle.id);
        }
      });

      right.append(avgPill, deleteBtn, arrow);
      card.append(left, right);
      cyclesContainer.appendChild(card);
    });
  }

  // Promedio ponderado acumulado = suma de promedios por ciclo / cantidad de ciclos
  const count = state.cycles.length;
  const accumulated = count > 0 ? sumCycleAverages / count : 0;

  accumulatedAverageEl.textContent = accumulated.toFixed(2);
  cyclesCountEl.textContent = count;
  homeCoursesCountEl.textContent = totalCourses;
  homeCreditsCountEl.textContent = Number(totalCredits.toFixed(2));
  accumulatedFormulaHintEl.textContent =
    count > 0
      ? `Promedio de ${count} ${count === 1 ? 'ciclo agregado' : 'ciclos agregados'}`
      : 'Agrega al menos un ciclo para calcular tu acumulado';
}

addCycleBtn.addEventListener('click', () => {
  const nextNum = state.cycles.length + 1;
  const newCycle = {
    id: generateId(),
    name: `Ciclo ${nextNum}`,
    courses: [
      {
        id: generateId(),
        name: 'Curso 1',
        credits: '4',
        isOpen: true,
        items: [{ id: generateId(), name: '', grade: '', weight: '' }]
      }
    ]
  };
  state.cycles.push(newCycle);
  saveState();
  renderHomeView();
});

/* ---------- Renderizado: Subpágina de Ciclo (Cursos) ---------- */
function updateCycleSummary(cycle) {
  const stats = computeCycleStats(cycle);

  cyclePageTitleEl.textContent = cycle.name.trim() || 'Ciclo sin nombre';
  cycleAverageEl.textContent = stats.average.toFixed(2);
  evaluatedCreditsEl.textContent = Number(stats.evaluatedCredits.toFixed(2));
  totalCreditsEl.textContent = Number(stats.totalCredits.toFixed(2));
  coursesCountEl.textContent = stats.coursesCount;

  if (stats.missingCreditsCount > 0) {
    cycleWarningEl.textContent =
      stats.missingCreditsCount === 1
        ? 'Hay 1 curso sin créditos válidos; no se incluirá en el promedio del ciclo hasta asignarlos.'
        : `Hay ${stats.missingCreditsCount} cursos sin créditos válidos; no se incluirán en el promedio del ciclo hasta asignarlos.`;
    cycleWarningEl.hidden = false;
  } else {
    cycleWarningEl.hidden = true;
  }
}

function updateCourseCardSummary(cardEl, course) {
  const stats = computeCourseStats(course);

  const titleEl = cardEl.querySelector('.course-title-text');
  const creditPillEl = cardEl.querySelector('.credit-pill');
  const weightInfoEl = cardEl.querySelector('.course-weight-info');
  const avgEl = cardEl.querySelector('.course-avg-value');
  const badgeEl = cardEl.querySelector('.course-status-badge');
  const warningEl = cardEl.querySelector('.course-warning');

  titleEl.textContent = course.name.trim() || 'Curso sin nombre';
  creditPillEl.textContent =
    stats.credits > 0
      ? `${Number(stats.credits.toFixed(2))} ${stats.credits === 1 ? 'crédito' : 'créditos'}`
      : 'Sin créditos';

  weightInfoEl.textContent = `Evaluado: ${Number(stats.evaluatedWeight.toFixed(1))}% / ${Number(stats.totalDeclaredWeight.toFixed(1))}%`;
  avgEl.textContent = stats.hasGrades
  ? `${stats.average} (${stats.rawAverage.toFixed(2)})`
  : '0';

  // Badge de Aprobado / Desaprobado solo en cada curso
  badgeEl.className = 'badge course-status-badge';
  if (!stats.hasGrades) {
    badgeEl.textContent = 'Sin notas';
    badgeEl.classList.add('badge-neutral');
  } else if (stats.average >= state.passingGrade) {
    badgeEl.textContent = 'Aprobado';
    badgeEl.classList.add('badge-pass');
  } else {
    badgeEl.textContent = 'Desaprobado';
    badgeEl.classList.add('badge-fail');
  }

  const warnings = [];
  if (stats.hasOutOfRange) {
    warnings.push(`Hay notas fuera del rango permitido (0 a ${state.maxGrade}).`);
  }
  if (stats.totalDeclaredWeight > 100) {
    warnings.push(`Los pesos suman ${stats.totalDeclaredWeight.toFixed(1)}% (exceden el 100%).`);
  } else if (stats.totalDeclaredWeight > 0 && stats.totalDeclaredWeight < 100) {
    const restante = (100 - stats.totalDeclaredWeight).toFixed(1);
    warnings.push(`Falta asignar ${restante}% para completar el 100% del curso.`);
  }

  if (warnings.length > 0) {
    warningEl.textContent = warnings.join(' ');
    warningEl.hidden = false;
  } else {
    warningEl.hidden = true;
  }
}

function createRowElement(item, course, cardEl, cycle) {
  const row = document.createElement('div');
  row.className = 'grade-row';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'input-name';
  nameInput.placeholder = 'Ej. Examen parcial';
  nameInput.value = item.name;
  nameInput.setAttribute('aria-label', 'Nombre de la evaluación');

  const gradeInput = document.createElement('input');
  gradeInput.type = 'number';
  gradeInput.className = 'input-grade';
  gradeInput.placeholder = 'Nota';
  gradeInput.min = '0';
  gradeInput.step = 'any';
  gradeInput.value = item.grade;
  gradeInput.setAttribute('aria-label', 'Nota obtenida');

  const weightInput = document.createElement('input');
  weightInput.type = 'number';
  weightInput.className = 'input-weight';
  weightInput.placeholder = 'Peso %';
  weightInput.min = '0';
  weightInput.step = 'any';
  weightInput.value = item.weight;
  weightInput.setAttribute('aria-label', 'Porcentaje de peso');

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn-delete';
  deleteBtn.textContent = '×';
  deleteBtn.setAttribute('aria-label', 'Eliminar evaluación');

  validateInput(gradeInput, 0, state.maxGrade);
  validateInput(weightInput, 0, 100);

  nameInput.addEventListener('input', (e) => {
    item.name = e.target.value;
    saveState();
  });

  gradeInput.addEventListener('input', (e) => {
    item.grade = e.target.value;
    validateInput(gradeInput, 0, state.maxGrade);
    saveState();
    updateCourseCardSummary(cardEl, course);
    updateCycleSummary(cycle);
    scheduleHelpModalCheck(course, cycle);
  });

  weightInput.addEventListener('input', (e) => {
    item.weight = e.target.value;
    validateInput(weightInput, 0, 100);
    saveState();
    updateCourseCardSummary(cardEl, course);
    updateCycleSummary(cycle);
  });

  deleteBtn.addEventListener('click', () => {
    course.items = course.items.filter((i) => i.id !== item.id);
    if (course.items.length === 0) {
      course.items.push({ id: generateId(), name: '', grade: '', weight: '' });
    }
    saveState();
    renderCourseRows(cardEl, course, cycle);
    updateCourseCardSummary(cardEl, course);
    updateCycleSummary(cycle);
  });

  row.append(nameInput, gradeInput, weightInput, deleteBtn);
  return row;
}

function renderCourseRows(cardEl, course, cycle) {
  const rowsContainer = cardEl.querySelector('.rows-container');
  rowsContainer.innerHTML = '';
  course.items.forEach((item) => {
    rowsContainer.appendChild(createRowElement(item, course, cardEl, cycle));
  });
}

function createCourseCard(course, cycle) {
  const card = document.createElement('article');
  card.className = `course-card${course.isOpen ? ' open' : ''}`;
  card.dataset.courseId = course.id;

  const header = document.createElement('div');
  header.className = 'course-header';
  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');
  header.setAttribute('aria-expanded', String(course.isOpen));

  header.innerHTML = `
    <div class="course-header-left">
      <span class="chevron" aria-hidden="true">▶</span>
      <div class="course-title-group">
        <div class="course-title-text"></div>
        <div class="course-submeta">
          <span class="credit-pill"></span>
          <span class="course-weight-info"></span>
        </div>
      </div>
    </div>
    <div class="course-header-right">
      <div class="course-avg-box">
        <span class="course-avg-value">0.00</span>
        <span class="badge course-status-badge badge-neutral">Sin notas</span>
      </div>
      <button type="button" class="btn-delete btn-delete-course" aria-label="Eliminar curso">×</button>
    </div>
  `;

  const body = document.createElement('div');
  body.className = 'course-body';

  body.innerHTML = `
    <div class="course-meta-inputs">
      <div class="config-field">
        <label>Nombre del curso</label>
        <input type="text" class="input-course-name" placeholder="Ej. Cálculo I" />
      </div>
      <div class="config-field">
        <label>Créditos</label>
        <input type="number" class="input-course-credits" min="0.5" step="any" placeholder="Ej. 4" />
      </div>
    </div>

    <p class="warning-text course-warning" hidden></p>

    <div class="table-header" aria-hidden="true">
      <span>Evaluación</span>
      <span>Nota</span>
      <span>Peso (%)</span>
      <span></span>
    </div>

    <div class="rows-container"></div>

    <div class="actions">
      <button type="button" class="btn btn-primary btn-add-row">+ Agregar evaluación</button>
      <button type="button" class="btn btn-secondary btn-reset-course">Limpiar notas</button>
    </div>
  `;

  const courseNameInput = body.querySelector('.input-course-name');
  const courseCreditsInput = body.querySelector('.input-course-credits');
  const addRowBtn = body.querySelector('.btn-add-row');
  const resetCourseBtn = body.querySelector('.btn-reset-course');
  const deleteCourseBtn = header.querySelector('.btn-delete-course');

  courseNameInput.value = course.name;
  courseCreditsInput.value = course.credits;
  validateInput(courseCreditsInput, 0, null, true);

  const toggleCourse = () => {
    course.isOpen = !course.isOpen;
    card.classList.toggle('open', course.isOpen);
    header.setAttribute('aria-expanded', String(course.isOpen));
    saveState();
    updateToggleAllButton(cycle);
  };

  header.addEventListener('click', toggleCourse);
  header.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCourse();
    }
  });

  deleteCourseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cycle.courses = cycle.courses.filter((c) => c.id !== course.id);
    if (cycle.courses.length === 0) {
      cycle.courses.push({
        id: generateId(),
        name: 'Curso 1',
        credits: '3',
        isOpen: true,
        items: [{ id: generateId(), name: '', grade: '', weight: '' }]
      });
    }
    saveState();
    renderCycleView(cycle);
  });

  courseNameInput.addEventListener('input', (e) => {
    course.name = e.target.value;
    saveState();
    updateCourseCardSummary(card, course);
  });

  courseCreditsInput.addEventListener('input', (e) => {
    course.credits = e.target.value;
    validateInput(courseCreditsInput, 0, null, true);
    saveState();
    updateCourseCardSummary(card, course);
    updateCycleSummary(cycle);
  });

  addRowBtn.addEventListener('click', () => {
    course.items.push({ id: generateId(), name: '', grade: '', weight: '' });
    saveState();
    renderCourseRows(card, course, cycle);
    card.querySelector('.rows-container .grade-row:last-child .input-name')?.focus();
  });

  resetCourseBtn.addEventListener('click', () => {
    course.items = [{ id: generateId(), name: '', grade: '', weight: '' }];
    saveState();
    renderCourseRows(card, course, cycle);
    updateCourseCardSummary(card, course);
    updateCycleSummary(cycle);
  });

  card.append(header, body);
  renderCourseRows(card, course, cycle);
  updateCourseCardSummary(card, course);
  return card;
}

function updateToggleAllButton(cycle) {
  const anyOpen = cycle.courses.some((c) => c.isOpen);
  toggleAllBtn.textContent = anyOpen ? 'Contraer todos' : 'Expandir todos';
}

function renderCycleView(cycle) {
  cycleNameInput.value = cycle.name;
  maxGradeInput.value = state.maxGrade;
  passingGradeInput.value = state.passingGrade;

  coursesContainer.innerHTML = '';
  cycle.courses.forEach((course) => {
    coursesContainer.appendChild(createCourseCard(course, cycle));
  });

  updateToggleAllButton(cycle);
  updateCycleSummary(cycle);
}

/* ---------- Eventos de la subpágina de ciclo ---------- */
cycleNameInput.addEventListener('input', (e) => {
  const cycle = getActiveCycle();
  if (!cycle) return;
  cycle.name = e.target.value;
  cyclePageTitleEl.textContent = cycle.name.trim() || 'Ciclo sin nombre';
  saveState();
});

maxGradeInput.addEventListener('input', (e) => {
  const val = Number(e.target.value);
  const cycle = getActiveCycle();
  if (!Number.isNaN(val) && val > 0) {
    state.maxGrade = val;
    saveState();
    if (cycle) renderCycleView(cycle);
  }
});

passingGradeInput.addEventListener('input', (e) => {
  const val = Number(e.target.value);
  const cycle = getActiveCycle();
  if (!Number.isNaN(val) && val >= 0) {
    state.passingGrade = val;
    saveState();
    if (cycle) renderCycleView(cycle);
  }
});

addCourseBtn.addEventListener('click', () => {
  const cycle = getActiveCycle();
  if (!cycle) return;

  cycle.courses.push({
    id: generateId(),
    name: `Curso ${cycle.courses.length + 1}`,
    credits: '3',
    isOpen: true,
    items: [{ id: generateId(), name: '', grade: '', weight: '' }]
  });
  saveState();
  renderCycleView(cycle);

  const lastNameInput = coursesContainer.lastElementChild?.querySelector('.input-course-name');
  lastNameInput?.focus();
  lastNameInput?.select();
});

toggleAllBtn.addEventListener('click', () => {
  const cycle = getActiveCycle();
  if (!cycle) return;

  const anyOpen = cycle.courses.some((c) => c.isOpen);
  cycle.courses.forEach((c) => {
    c.isOpen = !anyOpen;
  });
  saveState();
  renderCycleView(cycle);
});

/* ---------- Controlador principal ---------- */
function renderApp() {
  const activeCycle = getActiveCycle();

  if (activeCycle) {
    homeView.hidden = true;
    cycleView.hidden = false;
    backHomeBtn.hidden = false;
    renderCycleView(activeCycle);
  } else {
    state.activeCycleId = null;
    homeView.hidden = false;
    cycleView.hidden = true;
    backHomeBtn.hidden = true;
    renderHomeView();
  }
}

// Inicialización
applyTheme(state.theme);
renderApp();