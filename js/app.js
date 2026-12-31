/* app.js — Main SPA controller: view routing, data loading, modal */
'use strict';

const App = (() => {
  let questionsData    = null;
  let simulationQuestionsData = null;
  let checkTestDataTakenaka = null;
  let checkTestData01  = null;
  let checkTestData02  = null;
  let checkTestData03  = null;
  let checkTestData04  = null;
  let checkTestData05  = null;
  let midtermTestData  = null;
  let checkTestData06  = null;
  let checkTestData07  = null;
  let checkTestData08  = null;
  let checkTestData09  = null;
  let checkTestData10  = null;
  let checkTestData11  = null;
  let checkTestData12  = null;
  let checkTestData13  = null;
  let checkTestData14  = null;
  let checkTestData15  = null;
  let checkTestData16  = null;
  let checkTestData17  = null;
  let checkTestData18  = null;
  let checkTestData19  = null;
  let checkTestData20  = null;
  let checkTestData21  = null;
  let checkTestData22  = null;
  let checkTestData23  = null;
  let checkTestData24  = null;
  let checkTestData25  = null;
  let checkTestData26  = null;
  let checkTestData27  = null;
  let checkTestData28  = null;
  let checkTestData29  = null;
  let checkTestData30  = null;
  let checkTestData31  = null;
  let checkTestData32  = null;
  let checkTestData33  = null;
  let checkTestData34  = null;
  let checkTestData35  = null;
  let checkTestData36  = null;
  let checkTestData37  = null;
  let checkTestData38  = null;
  let checkTestData39  = null;
  let checkTestData40  = null;
  let checkTestData41  = null;
  let checkTestData42  = null;
  let checkTestData43  = null;
  let checkTestData44  = null;
  let checkTestData45  = null;
  let checkTestData46  = null;
  let checkTestData47  = null;
  let checkTestData48  = null;
  let checkTestData49  = null;
  let checkTestData50  = null;
  let checkTestData51  = null;
  let checkTestData52  = null;
  let checkTestData53  = null;
  let checkTestData54  = null;
  let checkTestData55  = null;
  let checkTestData56  = null;
  let checkTestData57  = null;
  let checkTestData58  = null;
  let checkTestData59  = null;
  let checkTestData60  = null;
  let checkTestData61  = null;
  let checkTestData62  = null;
  let checkTestData63  = null;
  let checkTestData64  = null;
  let checkTestData65  = null;
  let checkTestData66  = null;
  let checkTestData67  = null;
  let checkTestData68  = null;
  let checkTestData69  = null;
  let checkTestData70  = null;
  let checkTestData71  = null;
  let checkTestData72  = null;
  let checkTestData73  = null;
  let checkTestData74  = null;
  let checkTestData75  = null;
  let checkTestData76  = null;
  let checkTestData77  = null;
  let checkTestData78  = null;
  let checkTestData79  = null;
  let checkTestData80  = null;
  let checkTestData81  = null;
  let checkTestData82  = null;
  let checkTestData83  = null;
  let checkTestData84  = null;
  let checkTestData85  = null;
  let checkTestData86  = null;
  let checkTestData87  = null;
  let checkTestData88  = null;
  let checkTestData89  = null;
  let checkTestData90  = null;
  let checkTestData91  = null;
  let checkTestData92  = null;
  let checkTestData93  = null;
  let checkTestData94  = null;
  let checkTestData95  = null;
  let checkTestData96  = null;
  let checkTestData97  = null;
  let checkTestData98  = null;
  let checkTestData99  = null;
  let checkTestData100  = null;
  let checkTestData101  = null;
  let checkTestData102  = null;
  let checkTestData103  = null;
  let checkTestData104  = null;
  let checkTestData105  = null;
  let checkTestData106  = null;
  let checkTestData107  = null;
  let checkTestData108  = null;
  let checkTestData109  = null;
  let checkTestData110  = null;
  let checkTestData111  = null;
  let checkTestData112  = null;
  let checkTestData113  = null;
  let checkTestData114  = null;
  let checkTestData115  = null;
  let checkTestData116  = null;
  let checkTestData117  = null;

  // ---- Random utilities ----
  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickRandomItems(arr, count) {
    return shuffleArr(arr).slice(0, count);
  }

  // ---- View management ----
  function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    const el = document.getElementById('view-' + id);
    if (el) el.classList.remove('hidden');
  }

  // ---- Data loading ----
  async function loadData() {
    if (questionsData) return questionsData;
    const res = await fetch('data/questions.json');
    if (!res.ok) throw new Error('Failed to load questions.json');
    questionsData = await res.json();
    return questionsData;
  }

  async function loadCheckTestData(n) {
    const map = {
      takenaka:  { cache: () => checkTestDataTakenaka, set: d => { checkTestDataTakenaka = d; }, file: 'check-test-takenaka.json' },
      1:         { cache: () => checkTestData01, set: d => { checkTestData01 = d; }, file: 'check-test-01.json' },
      2:         { cache: () => checkTestData02, set: d => { checkTestData02 = d; }, file: 'check-test-02.json' },
      3:         { cache: () => checkTestData03, set: d => { checkTestData03 = d; }, file: 'check-test-03.json' },
      4:         { cache: () => checkTestData04, set: d => { checkTestData04 = d; }, file: 'check-test-04.json' },
      5:         { cache: () => checkTestData05, set: d => { checkTestData05 = d; }, file: 'check-test-05.json' },
      midterm:   { cache: () => midtermTestData, set: d => { midtermTestData = d; }, file: 'midterm-test.json' },
      6:         { cache: () => checkTestData06, set: d => { checkTestData06 = d; }, file: 'check-test-06.json' },
      7:         { cache: () => checkTestData07, set: d => { checkTestData07 = d; }, file: 'check-test-07.json' },
      8:         { cache: () => checkTestData08, set: d => { checkTestData08 = d; }, file: 'check-test-08.json' },
      9:         { cache: () => checkTestData09, set: d => { checkTestData09 = d; }, file: 'check-test-09.json' },
      10:        { cache: () => checkTestData10, set: d => { checkTestData10 = d; }, file: 'check-test-10.json' },
      11:        { cache: () => checkTestData11, set: d => { checkTestData11 = d; }, file: 'check-test-11.json' },
      12:        { cache: () => checkTestData12, set: d => { checkTestData12 = d; }, file: 'check-test-12.json' },
      13:        { cache: () => checkTestData13, set: d => { checkTestData13 = d; }, file: 'check-test-13.json' },
      14:        { cache: () => checkTestData14, set: d => { checkTestData14 = d; }, file: 'check-test-14.json' },
      15:        { cache: () => checkTestData15, set: d => { checkTestData15 = d; }, file: 'check-test-15.json' },
      16:        { cache: () => checkTestData16, set: d => { checkTestData16 = d; }, file: 'check-test-16.json' },
      17:        { cache: () => checkTestData17, set: d => { checkTestData17 = d; }, file: 'check-test-17.json' },
      18:        { cache: () => checkTestData18, set: d => { checkTestData18 = d; }, file: 'check-test-18.json' },
      19:        { cache: () => checkTestData19, set: d => { checkTestData19 = d; }, file: 'check-test-19.json' },
      20:        { cache: () => checkTestData20, set: d => { checkTestData20 = d; }, file: 'check-test-20.json' },
      21:        { cache: () => checkTestData21, set: d => { checkTestData21 = d; }, file: 'check-test-21.json' },
      22:        { cache: () => checkTestData22, set: d => { checkTestData22 = d; }, file: 'check-test-22.json' },
      23:        { cache: () => checkTestData23, set: d => { checkTestData23 = d; }, file: 'check-test-23.json' },
      24:        { cache: () => checkTestData24, set: d => { checkTestData24 = d; }, file: 'check-test-24.json' },
      25:        { cache: () => checkTestData25, set: d => { checkTestData25 = d; }, file: 'check-test-25.json' },
      26:        { cache: () => checkTestData26, set: d => { checkTestData26 = d; }, file: 'check-test-26.json' },
      27:        { cache: () => checkTestData27, set: d => { checkTestData27 = d; }, file: 'check-test-27.json' },
      28:        { cache: () => checkTestData28, set: d => { checkTestData28 = d; }, file: 'check-test-28.json' },
      29:        { cache: () => checkTestData29, set: d => { checkTestData29 = d; }, file: 'check-test-29.json' },
      30:        { cache: () => checkTestData30, set: d => { checkTestData30 = d; }, file: 'check-test-30.json' },
      31:        { cache: () => checkTestData31, set: d => { checkTestData31 = d; }, file: 'check-test-31.json' },
      32:        { cache: () => checkTestData32, set: d => { checkTestData32 = d; }, file: 'check-test-32.json' },
      33:        { cache: () => checkTestData33, set: d => { checkTestData33 = d; }, file: 'check-test-33.json' },
      34:        { cache: () => checkTestData34, set: d => { checkTestData34 = d; }, file: 'check-test-34.json' },
      35:        { cache: () => checkTestData35, set: d => { checkTestData35 = d; }, file: 'check-test-35.json' },
      36:        { cache: () => checkTestData36, set: d => { checkTestData36 = d; }, file: 'check-test-36.json' },
      37:        { cache: () => checkTestData37, set: d => { checkTestData37 = d; }, file: 'check-test-37.json' },
      38:        { cache: () => checkTestData38, set: d => { checkTestData38 = d; }, file: 'check-test-38.json' },
      39:        { cache: () => checkTestData39, set: d => { checkTestData39 = d; }, file: 'check-test-39.json' },
      40:        { cache: () => checkTestData40, set: d => { checkTestData40 = d; }, file: 'check-test-40.json' },
      41:        { cache: () => checkTestData41, set: d => { checkTestData41 = d; }, file: 'check-test-41.json' },
      42:        { cache: () => checkTestData42, set: d => { checkTestData42 = d; }, file: 'check-test-42.json' },
      43:        { cache: () => checkTestData43, set: d => { checkTestData43 = d; }, file: 'check-test-43.json' },
      44:        { cache: () => checkTestData44, set: d => { checkTestData44 = d; }, file: 'check-test-44.json' },
      45:        { cache: () => checkTestData45, set: d => { checkTestData45 = d; }, file: 'check-test-45.json' },
      46:        { cache: () => checkTestData46, set: d => { checkTestData46 = d; }, file: 'check-test-46.json' },
      47:        { cache: () => checkTestData47, set: d => { checkTestData47 = d; }, file: 'check-test-47.json' },
      48:        { cache: () => checkTestData48, set: d => { checkTestData48 = d; }, file: 'check-test-48.json' },
      49:        { cache: () => checkTestData49, set: d => { checkTestData49 = d; }, file: 'check-test-49.json' },
      50:        { cache: () => checkTestData50, set: d => { checkTestData50 = d; }, file: 'check-test-50.json' },
      51:        { cache: () => checkTestData51, set: d => { checkTestData51 = d; }, file: 'check-test-51.json' },
      52:        { cache: () => checkTestData52, set: d => { checkTestData52 = d; }, file: 'check-test-52.json' },
      53:        { cache: () => checkTestData53, set: d => { checkTestData53 = d; }, file: 'check-test-53.json' },
      54:        { cache: () => checkTestData54, set: d => { checkTestData54 = d; }, file: 'check-test-54.json' },
      55:        { cache: () => checkTestData55, set: d => { checkTestData55 = d; }, file: 'check-test-55.json' },
      56:        { cache: () => checkTestData56, set: d => { checkTestData56 = d; }, file: 'check-test-56.json' },
      57:        { cache: () => checkTestData57, set: d => { checkTestData57 = d; }, file: 'check-test-57.json' },
      58:        { cache: () => checkTestData58, set: d => { checkTestData58 = d; }, file: 'check-test-58.json' },
      59:        { cache: () => checkTestData59, set: d => { checkTestData59 = d; }, file: 'check-test-59.json' },
      60:        { cache: () => checkTestData60, set: d => { checkTestData60 = d; }, file: 'check-test-60.json' },
      61:        { cache: () => checkTestData61, set: d => { checkTestData61 = d; }, file: 'check-test-61.json' },
      62:        { cache: () => checkTestData62, set: d => { checkTestData62 = d; }, file: 'check-test-62.json' },
      63:        { cache: () => checkTestData63, set: d => { checkTestData63 = d; }, file: 'check-test-63.json' },
      64:        { cache: () => checkTestData64, set: d => { checkTestData64 = d; }, file: 'check-test-64.json' },
      65:        { cache: () => checkTestData65, set: d => { checkTestData65 = d; }, file: 'check-test-65.json' },
      66:        { cache: () => checkTestData66, set: d => { checkTestData66 = d; }, file: 'check-test-66.json' },
      67:        { cache: () => checkTestData67, set: d => { checkTestData67 = d; }, file: 'check-test-67.json' },
      68:        { cache: () => checkTestData68, set: d => { checkTestData68 = d; }, file: 'check-test-68.json' },
      69:        { cache: () => checkTestData69, set: d => { checkTestData69 = d; }, file: 'check-test-69.json' },
      70:        { cache: () => checkTestData70, set: d => { checkTestData70 = d; }, file: 'check-test-70.json' },
      71:        { cache: () => checkTestData71, set: d => { checkTestData71 = d; }, file: 'check-test-71.json' },
      72:        { cache: () => checkTestData72, set: d => { checkTestData72 = d; }, file: 'check-test-72.json' },
      73:        { cache: () => checkTestData73, set: d => { checkTestData73 = d; }, file: 'check-test-73.json' },
      74:        { cache: () => checkTestData74, set: d => { checkTestData74 = d; }, file: 'check-test-74.json' },
      75:        { cache: () => checkTestData75, set: d => { checkTestData75 = d; }, file: 'check-test-75.json' },
      76:        { cache: () => checkTestData76, set: d => { checkTestData76 = d; }, file: 'check-test-76.json' },
      77:        { cache: () => checkTestData77, set: d => { checkTestData77 = d; }, file: 'check-test-77.json' },
      78:        { cache: () => checkTestData78, set: d => { checkTestData78 = d; }, file: 'check-test-78.json' },
      79:        { cache: () => checkTestData79, set: d => { checkTestData79 = d; }, file: 'check-test-79.json' },
      80:        { cache: () => checkTestData80, set: d => { checkTestData80 = d; }, file: 'check-test-80.json' },
      81:        { cache: () => checkTestData81, set: d => { checkTestData81 = d; }, file: 'check-test-81.json' },
      82:        { cache: () => checkTestData82, set: d => { checkTestData82 = d; }, file: 'check-test-82.json' },
      83:        { cache: () => checkTestData83, set: d => { checkTestData83 = d; }, file: 'check-test-83.json' },
      84:        { cache: () => checkTestData84, set: d => { checkTestData84 = d; }, file: 'check-test-84.json' },
      85:        { cache: () => checkTestData85, set: d => { checkTestData85 = d; }, file: 'check-test-85.json' },
      86:        { cache: () => checkTestData86, set: d => { checkTestData86 = d; }, file: 'check-test-86.json' },
      87:        { cache: () => checkTestData87, set: d => { checkTestData87 = d; }, file: 'check-test-87.json' },
      88:        { cache: () => checkTestData88, set: d => { checkTestData88 = d; }, file: 'check-test-88.json' },
      89:        { cache: () => checkTestData89, set: d => { checkTestData89 = d; }, file: 'check-test-89.json' },
      90:        { cache: () => checkTestData90, set: d => { checkTestData90 = d; }, file: 'check-test-90.json' },
      91:        { cache: () => checkTestData91, set: d => { checkTestData91 = d; }, file: 'check-test-91.json' },
      92:        { cache: () => checkTestData92, set: d => { checkTestData92 = d; }, file: 'check-test-92.json' },
      93:        { cache: () => checkTestData93, set: d => { checkTestData93 = d; }, file: 'check-test-93.json' },
      94:        { cache: () => checkTestData94, set: d => { checkTestData94 = d; }, file: 'check-test-94.json' },
      95:        { cache: () => checkTestData95, set: d => { checkTestData95 = d; }, file: 'check-test-95.json' },
      96:        { cache: () => checkTestData96, set: d => { checkTestData96 = d; }, file: 'check-test-96.json' },
      97:        { cache: () => checkTestData97, set: d => { checkTestData97 = d; }, file: 'check-test-97.json' },
      98:        { cache: () => checkTestData98, set: d => { checkTestData98 = d; }, file: 'check-test-98.json' },
      99:        { cache: () => checkTestData99, set: d => { checkTestData99 = d; }, file: 'check-test-99.json' },
      100:        { cache: () => checkTestData100, set: d => { checkTestData100 = d; }, file: 'check-test-100.json' },
      101:        { cache: () => checkTestData101, set: d => { checkTestData101 = d; }, file: 'check-test-101.json' },
      102:        { cache: () => checkTestData102, set: d => { checkTestData102 = d; }, file: 'check-test-102.json' },
      103:        { cache: () => checkTestData103, set: d => { checkTestData103 = d; }, file: 'check-test-103.json' },
      104:        { cache: () => checkTestData104, set: d => { checkTestData104 = d; }, file: 'check-test-104.json' },
      105:        { cache: () => checkTestData105, set: d => { checkTestData105 = d; }, file: 'check-test-105.json' },
      106:        { cache: () => checkTestData106, set: d => { checkTestData106 = d; }, file: 'check-test-106.json' },
      107:        { cache: () => checkTestData107, set: d => { checkTestData107 = d; }, file: 'check-test-107.json' },
      108:        { cache: () => checkTestData108, set: d => { checkTestData108 = d; }, file: 'check-test-108.json' },
      109:        { cache: () => checkTestData109, set: d => { checkTestData109 = d; }, file: 'check-test-109.json' },
      110:        { cache: () => checkTestData110, set: d => { checkTestData110 = d; }, file: 'check-test-110.json' },
      111:        { cache: () => checkTestData111, set: d => { checkTestData111 = d; }, file: 'check-test-111.json' },
      112:        { cache: () => checkTestData112, set: d => { checkTestData112 = d; }, file: 'check-test-112.json' },
      113:        { cache: () => checkTestData113, set: d => { checkTestData113 = d; }, file: 'check-test-113.json' },
      114:        { cache: () => checkTestData114, set: d => { checkTestData114 = d; }, file: 'check-test-114.json' },
      115:        { cache: () => checkTestData115, set: d => { checkTestData115 = d; }, file: 'check-test-115.json' },
      116:        { cache: () => checkTestData116, set: d => { checkTestData116 = d; }, file: 'check-test-116.json' },
      117:        { cache: () => checkTestData117, set: d => { checkTestData117 = d; }, file: 'check-test-117.json' },
    };
    const entry = map[n] || map[3];
    if (entry.cache()) return entry.cache();
    const res = await fetch('data/' + entry.file);
    if (!res.ok) throw new Error('Failed to load ' + entry.file);
    const data = await res.json();
    entry.set(data);
    return data;
  }

  async function loadSimulationData() {
    if (simulationQuestionsData) return simulationQuestionsData;
    const res = await fetch('data/simulation-questions.json');
    if (!res.ok) throw new Error('Failed to load simulation-questions.json');
    simulationQuestionsData = await res.json();
    return simulationQuestionsData;
  }

  function getData() { return questionsData; }

  // ---- Image modal ----
  function initModal() {
    const modal    = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    const closeBtn = document.getElementById('modal-close');
    const backdrop = document.getElementById('modal-backdrop');

    function openModal(src, alt) {
      modalImg.src = src;
      modalImg.alt = alt || '拡大画像';
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      modal.classList.add('hidden');
      modalImg.src = '';
      document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    window.openImageModal = openModal;
  }

  // ---- Portal stats ----
  function updatePortalStats() {
    const hist = Quiz.getHistory();
    const answeredCount = Object.keys(hist.answers || {}).length;
    const el = document.getElementById('quiz-stat-answered');
    if (el) el.textContent = answeredCount;

    const masteredEl = document.getElementById('quiz-stat-mastered');
    if (masteredEl) masteredEl.textContent = Quiz.getMasteredTotal();

    const dndHist = DndQuiz.getHistory();
    const dndAnswered = Object.keys(dndHist.answers || {}).length;
    const dndEl = document.getElementById('dnd-stat-answered');
    if (dndEl) dndEl.textContent = dndAnswered;

    if (typeof SimulationPractice !== 'undefined') {
      const simEl = document.getElementById('sim-stat-answered');
      if (simEl) simEl.textContent = SimulationPractice.getAnsweredCount();
    }

    const ctTakenakaFinalEl = document.getElementById('ct-takenaka-final-stat-history');
    if (ctTakenakaFinalEl) ctTakenakaFinalEl.textContent = `実施回数: ${CheckTest.getHistory('check-test-takenaka-final').length}回`;
    const ctTakenakaEl = document.getElementById('ct-takenaka-stat-history');
    if (ctTakenakaEl) ctTakenakaEl.textContent = `実施回数: ${CheckTest.getHistory('check-test-takenaka').length}回`;
    const ct01El = document.getElementById('ct01-stat-history');
    if (ct01El) ct01El.textContent = `実施回数: ${CheckTest.getHistory('check-test-01').length}回`;
    const ct02El = document.getElementById('ct02-stat-history');
    if (ct02El) ct02El.textContent = `実施回数: ${CheckTest.getHistory('check-test-02').length}回`;
    const ct03El = document.getElementById('ct03-stat-history');
    if (ct03El) ct03El.textContent = `実施回数: ${CheckTest.getHistory('check-test-03').length}回`;
    const ct04El = document.getElementById('ct04-stat-history');
    if (ct04El) ct04El.textContent = `実施回数: ${CheckTest.getHistory('check-test-04').length}回`;
    const ct05El = document.getElementById('ct05-stat-history');
    if (ct05El) ct05El.textContent = `実施回数: ${CheckTest.getHistory('check-test-05').length}回`;
    const midtermEl = document.getElementById('midterm-stat-history');
    if (midtermEl) midtermEl.textContent = `実施回数: ${CheckTest.getHistory('midterm-test').length}回`;
    const ct06El = document.getElementById('ct06-stat-history');
    if (ct06El) ct06El.textContent = `実施回数: ${CheckTest.getHistory('check-test-06').length}回`;
    const ct07El = document.getElementById('ct07-stat-history');
    if (ct07El) ct07El.textContent = `実施回数: ${CheckTest.getHistory('check-test-07').length}回`;
    const ct08El = document.getElementById('ct08-stat-history');
    if (ct08El) ct08El.textContent = `実施回数: ${CheckTest.getHistory('check-test-08').length}回`;
    const ct09El = document.getElementById('ct09-stat-history');
    if (ct09El) ct09El.textContent = `実施回数: ${CheckTest.getHistory('check-test-09').length}回`;
    const ct10El = document.getElementById('ct10-stat-history');
    if (ct10El) ct10El.textContent = `実施回数: ${CheckTest.getHistory('check-test-10').length}回`;
    const ct11El = document.getElementById('ct11-stat-history');
    if (ct11El) ct11El.textContent = `実施回数: ${CheckTest.getHistory('check-test-11').length}回`;
    const ct12El = document.getElementById('ct12-stat-history');
    if (ct12El) ct12El.textContent = `実施回数: ${CheckTest.getHistory('check-test-12').length}回`;
    const ct13El = document.getElementById('ct13-stat-history');
    if (ct13El) ct13El.textContent = `実施回数: ${CheckTest.getHistory('check-test-13').length}回`;
    const ct14El = document.getElementById('ct14-stat-history');
    if (ct14El) ct14El.textContent = `実施回数: ${CheckTest.getHistory('check-test-14').length}回`;
    const ct15El = document.getElementById('ct15-stat-history');
    if (ct15El) ct15El.textContent = `実施回数: ${CheckTest.getHistory('check-test-15').length}回`;
    const ct16El = document.getElementById('ct16-stat-history');
    if (ct16El) ct16El.textContent = `実施回数: ${CheckTest.getHistory('check-test-16').length}回`;
    const ct17El = document.getElementById('ct17-stat-history');
    if (ct17El) ct17El.textContent = `実施回数: ${CheckTest.getHistory('check-test-17').length}回`;
    const ct18El = document.getElementById('ct18-stat-history');
    if (ct18El) ct18El.textContent = `実施回数: ${CheckTest.getHistory('check-test-18').length}回`;
    const ct19El = document.getElementById('ct19-stat-history');
    if (ct19El) ct19El.textContent = `実施回数: ${CheckTest.getHistory('check-test-19').length}回`;
    const ct20El = document.getElementById('ct20-stat-history');
    if (ct20El) ct20El.textContent = `実施回数: ${CheckTest.getHistory('check-test-20').length}回`;
    const ct21El = document.getElementById('ct21-stat-history');
    if (ct21El) ct21El.textContent = `実施回数: ${CheckTest.getHistory('check-test-21').length}回`;
    const ct22El = document.getElementById('ct22-stat-history');
    if (ct22El) ct22El.textContent = `実施回数: ${CheckTest.getHistory('check-test-22').length}回`;
    const ct23El = document.getElementById('ct23-stat-history');
    if (ct23El) ct23El.textContent = `実施回数: ${CheckTest.getHistory('check-test-23').length}回`;
    const ct24El = document.getElementById('ct24-stat-history');
    if (ct24El) ct24El.textContent = `実施回数: ${CheckTest.getHistory('check-test-24').length}回`;
    const ct25El = document.getElementById('ct25-stat-history');
    if (ct25El) ct25El.textContent = `実施回数: ${CheckTest.getHistory('check-test-25').length}回`;
    const ct26El = document.getElementById('ct26-stat-history');
    if (ct26El) ct26El.textContent = `実施回数: ${CheckTest.getHistory('check-test-26').length}回`;
    const ct27El = document.getElementById('ct27-stat-history');
    if (ct27El) ct27El.textContent = `実施回数: ${CheckTest.getHistory('check-test-27').length}回`;
    const ct28El = document.getElementById('ct28-stat-history');
    if (ct28El) ct28El.textContent = `実施回数: ${CheckTest.getHistory('check-test-28').length}回`;
    const ct29El = document.getElementById('ct29-stat-history');
    if (ct29El) ct29El.textContent = `実施回数: ${CheckTest.getHistory('check-test-29').length}回`;
    const ct30El = document.getElementById('ct30-stat-history');
    if (ct30El) ct30El.textContent = `実施回数: ${CheckTest.getHistory('check-test-30').length}回`;
    const ct31El = document.getElementById('ct31-stat-history');
    if (ct31El) ct31El.textContent = `実施回数: ${CheckTest.getHistory('check-test-31').length}回`;
    const ct32El = document.getElementById('ct32-stat-history');
    if (ct32El) ct32El.textContent = `実施回数: ${CheckTest.getHistory('check-test-32').length}回`;
    const ct33El = document.getElementById('ct33-stat-history');
    if (ct33El) ct33El.textContent = `実施回数: ${CheckTest.getHistory('check-test-33').length}回`;
    const ct34El = document.getElementById('ct34-stat-history');
    if (ct34El) ct34El.textContent = `実施回数: ${CheckTest.getHistory('check-test-34').length}回`;
    const ct35El = document.getElementById('ct35-stat-history');
    if (ct35El) ct35El.textContent = `実施回数: ${CheckTest.getHistory('check-test-35').length}回`;
    const ct36El = document.getElementById('ct36-stat-history');
    if (ct36El) ct36El.textContent = `実施回数: ${CheckTest.getHistory('check-test-36').length}回`;
    const ct37El = document.getElementById('ct37-stat-history');
    if (ct37El) ct37El.textContent = `実施回数: ${CheckTest.getHistory('check-test-37').length}回`;
    const ct38El = document.getElementById('ct38-stat-history');
    if (ct38El) ct38El.textContent = `実施回数: ${CheckTest.getHistory('check-test-38').length}回`;
    const ct39El = document.getElementById('ct39-stat-history');
    if (ct39El) ct39El.textContent = `実施回数: ${CheckTest.getHistory('check-test-39').length}回`;
    const ct40El = document.getElementById('ct40-stat-history');
    if (ct40El) ct40El.textContent = `実施回数: ${CheckTest.getHistory('check-test-40').length}回`;
    const ct41El = document.getElementById('ct41-stat-history');
    if (ct41El) ct41El.textContent = `実施回数: ${CheckTest.getHistory('check-test-41').length}回`;
    const ct42El = document.getElementById('ct42-stat-history');
    if (ct42El) ct42El.textContent = `実施回数: ${CheckTest.getHistory('check-test-42').length}回`;
    const ct43El = document.getElementById('ct43-stat-history');
    if (ct43El) ct43El.textContent = `実施回数: ${CheckTest.getHistory('check-test-43').length}回`;
    const ct44El = document.getElementById('ct44-stat-history');
    if (ct44El) ct44El.textContent = `実施回数: ${CheckTest.getHistory('check-test-44').length}回`;
    const ct45El = document.getElementById('ct45-stat-history');
    if (ct45El) ct45El.textContent = `実施回数: ${CheckTest.getHistory('check-test-45').length}回`;
    const ct46El = document.getElementById('ct46-stat-history');
    if (ct46El) ct46El.textContent = `実施回数: ${CheckTest.getHistory('check-test-46').length}回`;
    const ct47El = document.getElementById('ct47-stat-history');
    if (ct47El) ct47El.textContent = `実施回数: ${CheckTest.getHistory('check-test-47').length}回`;
    const ct48El = document.getElementById('ct48-stat-history');
    if (ct48El) ct48El.textContent = `実施回数: ${CheckTest.getHistory('check-test-48').length}回`;
    const ct49El = document.getElementById('ct49-stat-history');
    if (ct49El) ct49El.textContent = `実施回数: ${CheckTest.getHistory('check-test-49').length}回`;
    const ct50El = document.getElementById('ct50-stat-history');
    if (ct50El) ct50El.textContent = `実施回数: ${CheckTest.getHistory('check-test-50').length}回`;
    const ct51El = document.getElementById('ct51-stat-history');
    if (ct51El) ct51El.textContent = `実施回数: ${CheckTest.getHistory('check-test-51').length}回`;
    const ct52El = document.getElementById('ct52-stat-history');
    if (ct52El) ct52El.textContent = `実施回数: ${CheckTest.getHistory('check-test-52').length}回`;
    const ct53El = document.getElementById('ct53-stat-history');
    if (ct53El) ct53El.textContent = `実施回数: ${CheckTest.getHistory('check-test-53').length}回`;
    const ct54El = document.getElementById('ct54-stat-history');
    if (ct54El) ct54El.textContent = `実施回数: ${CheckTest.getHistory('check-test-54').length}回`;
    const ct55El = document.getElementById('ct55-stat-history');
    if (ct55El) ct55El.textContent = `実施回数: ${CheckTest.getHistory('check-test-55').length}回`;
    const ct56El = document.getElementById('ct56-stat-history');
    if (ct56El) ct56El.textContent = `実施回数: ${CheckTest.getHistory('check-test-56').length}回`;
    const ct57El = document.getElementById('ct57-stat-history');
    if (ct57El) ct57El.textContent = `実施回数: ${CheckTest.getHistory('check-test-57').length}回`;
    const ct58El = document.getElementById('ct58-stat-history');
    if (ct58El) ct58El.textContent = `実施回数: ${CheckTest.getHistory('check-test-58').length}回`;
    const ct59El = document.getElementById('ct59-stat-history');
    if (ct59El) ct59El.textContent = `実施回数: ${CheckTest.getHistory('check-test-59').length}回`;
    const ct60El = document.getElementById('ct60-stat-history');
    if (ct60El) ct60El.textContent = `実施回数: ${CheckTest.getHistory('check-test-60').length}回`;
    const ct61El = document.getElementById('ct61-stat-history');
    if (ct61El) ct61El.textContent = `実施回数: ${CheckTest.getHistory('check-test-61').length}回`;
    const ct62El = document.getElementById('ct62-stat-history');
    if (ct62El) ct62El.textContent = `実施回数: ${CheckTest.getHistory('check-test-62').length}回`;
    const ct63El = document.getElementById('ct63-stat-history');
    if (ct63El) ct63El.textContent = `実施回数: ${CheckTest.getHistory('check-test-63').length}回`;
    const ct64El = document.getElementById('ct64-stat-history');
    if (ct64El) ct64El.textContent = `実施回数: ${CheckTest.getHistory('check-test-64').length}回`;
    const ct65El = document.getElementById('ct65-stat-history');
    if (ct65El) ct65El.textContent = `実施回数: ${CheckTest.getHistory('check-test-65').length}回`;
    const ct66El = document.getElementById('ct66-stat-history');
    if (ct66El) ct66El.textContent = `実施回数: ${CheckTest.getHistory('check-test-66').length}回`;
    const ct67El = document.getElementById('ct67-stat-history');
    if (ct67El) ct67El.textContent = `実施回数: ${CheckTest.getHistory('check-test-67').length}回`;
    const ct68El = document.getElementById('ct68-stat-history');
    if (ct68El) ct68El.textContent = `実施回数: ${CheckTest.getHistory('check-test-68').length}回`;
    const ct69El = document.getElementById('ct69-stat-history');
    if (ct69El) ct69El.textContent = `実施回数: ${CheckTest.getHistory('check-test-69').length}回`;
    const ct70El = document.getElementById('ct70-stat-history');
    if (ct70El) ct70El.textContent = `実施回数: ${CheckTest.getHistory('check-test-70').length}回`;
    const ct71El = document.getElementById('ct71-stat-history');
    if (ct71El) ct71El.textContent = `実施回数: ${CheckTest.getHistory('check-test-71').length}回`;
    const ct72El = document.getElementById('ct72-stat-history');
    if (ct72El) ct72El.textContent = `実施回数: ${CheckTest.getHistory('check-test-72').length}回`;
    const ct73El = document.getElementById('ct73-stat-history');
    if (ct73El) ct73El.textContent = `実施回数: ${CheckTest.getHistory('check-test-73').length}回`;
    const ct74El = document.getElementById('ct74-stat-history');
    if (ct74El) ct74El.textContent = `実施回数: ${CheckTest.getHistory('check-test-74').length}回`;
    const ct75El = document.getElementById('ct75-stat-history');
    if (ct75El) ct75El.textContent = `実施回数: ${CheckTest.getHistory('check-test-75').length}回`;
    const ct76El = document.getElementById('ct76-stat-history');
    if (ct76El) ct76El.textContent = `実施回数: ${CheckTest.getHistory('check-test-76').length}回`;
    const ct77El = document.getElementById('ct77-stat-history');
    if (ct77El) ct77El.textContent = `実施回数: ${CheckTest.getHistory('check-test-77').length}回`;
    const ct78El = document.getElementById('ct78-stat-history');
    if (ct78El) ct78El.textContent = `実施回数: ${CheckTest.getHistory('check-test-78').length}回`;
    const ct79El = document.getElementById('ct79-stat-history');
    if (ct79El) ct79El.textContent = `実施回数: ${CheckTest.getHistory('check-test-79').length}回`;
    const ct80El = document.getElementById('ct80-stat-history');
    if (ct80El) ct80El.textContent = `実施回数: ${CheckTest.getHistory('check-test-80').length}回`;
    const ct81El = document.getElementById('ct81-stat-history');
    if (ct81El) ct81El.textContent = `実施回数: ${CheckTest.getHistory('check-test-81').length}回`;
    const ct82El = document.getElementById('ct82-stat-history');
    if (ct82El) ct82El.textContent = `実施回数: ${CheckTest.getHistory('check-test-82').length}回`;
    const ct83El = document.getElementById('ct83-stat-history');
    if (ct83El) ct83El.textContent = `実施回数: ${CheckTest.getHistory('check-test-83').length}回`;
    const ct84El = document.getElementById('ct84-stat-history');
    if (ct84El) ct84El.textContent = `実施回数: ${CheckTest.getHistory('check-test-84').length}回`;
    const ct85El = document.getElementById('ct85-stat-history');
    if (ct85El) ct85El.textContent = `実施回数: ${CheckTest.getHistory('check-test-85').length}回`;
    const ct86El = document.getElementById('ct86-stat-history');
    if (ct86El) ct86El.textContent = `実施回数: ${CheckTest.getHistory('check-test-86').length}回`;
    const ct87El = document.getElementById('ct87-stat-history');
    if (ct87El) ct87El.textContent = `実施回数: ${CheckTest.getHistory('check-test-87').length}回`;
    const ct88El = document.getElementById('ct88-stat-history');
    if (ct88El) ct88El.textContent = `実施回数: ${CheckTest.getHistory('check-test-88').length}回`;
    const ct89El = document.getElementById('ct89-stat-history');
    if (ct89El) ct89El.textContent = `実施回数: ${CheckTest.getHistory('check-test-89').length}回`;
    const ct90El = document.getElementById('ct90-stat-history');
    if (ct90El) ct90El.textContent = `実施回数: ${CheckTest.getHistory('check-test-90').length}回`;
    const ct91El = document.getElementById('ct91-stat-history');
    if (ct91El) ct91El.textContent = `実施回数: ${CheckTest.getHistory('check-test-91').length}回`;
    const ct92El = document.getElementById('ct92-stat-history');
    if (ct92El) ct92El.textContent = `実施回数: ${CheckTest.getHistory('check-test-92').length}回`;
    const ct93El = document.getElementById('ct93-stat-history');
    if (ct93El) ct93El.textContent = `実施回数: ${CheckTest.getHistory('check-test-93').length}回`;
    const ct94El = document.getElementById('ct94-stat-history');
    if (ct94El) ct94El.textContent = `実施回数: ${CheckTest.getHistory('check-test-94').length}回`;
    const ct95El = document.getElementById('ct95-stat-history');
    if (ct95El) ct95El.textContent = `実施回数: ${CheckTest.getHistory('check-test-95').length}回`;
    const ct96El = document.getElementById('ct96-stat-history');
    if (ct96El) ct96El.textContent = `実施回数: ${CheckTest.getHistory('check-test-96').length}回`;
    const ct97El = document.getElementById('ct97-stat-history');
    if (ct97El) ct97El.textContent = `実施回数: ${CheckTest.getHistory('check-test-97').length}回`;
    const ct98El = document.getElementById('ct98-stat-history');
    if (ct98El) ct98El.textContent = `実施回数: ${CheckTest.getHistory('check-test-98').length}回`;
    const ct99El = document.getElementById('ct99-stat-history');
    if (ct99El) ct99El.textContent = `実施回数: ${CheckTest.getHistory('check-test-99').length}回`;
    const ct100El = document.getElementById('ct100-stat-history');
    if (ct100El) ct100El.textContent = `実施回数: ${CheckTest.getHistory('check-test-100').length}回`;
    const ct101El = document.getElementById('ct101-stat-history');
    if (ct101El) ct101El.textContent = `実施回数: ${CheckTest.getHistory('check-test-101').length}回`;
    const ct102El = document.getElementById('ct102-stat-history');
    if (ct102El) ct102El.textContent = `実施回数: ${CheckTest.getHistory('check-test-102').length}回`;
    const ct103El = document.getElementById('ct103-stat-history');
    if (ct103El) ct103El.textContent = `実施回数: ${CheckTest.getHistory('check-test-103').length}回`;
    const ct104El = document.getElementById('ct104-stat-history');
    if (ct104El) ct104El.textContent = `実施回数: ${CheckTest.getHistory('check-test-104').length}回`;
    const ct105El = document.getElementById('ct105-stat-history');
    if (ct105El) ct105El.textContent = `実施回数: ${CheckTest.getHistory('check-test-105').length}回`;
    const ct106El = document.getElementById('ct106-stat-history');
    if (ct106El) ct106El.textContent = `実施回数: ${CheckTest.getHistory('check-test-106').length}回`;
    const ct107El = document.getElementById('ct107-stat-history');
    if (ct107El) ct107El.textContent = `実施回数: ${CheckTest.getHistory('check-test-107').length}回`;
    const ct108El = document.getElementById('ct108-stat-history');
    if (ct108El) ct108El.textContent = `実施回数: ${CheckTest.getHistory('check-test-108').length}回`;
    const ct109El = document.getElementById('ct109-stat-history');
    if (ct109El) ct109El.textContent = `実施回数: ${CheckTest.getHistory('check-test-109').length}回`;
    const ct110El = document.getElementById('ct110-stat-history');
    if (ct110El) ct110El.textContent = `実施回数: ${CheckTest.getHistory('check-test-110').length}回`;
    const ct111El = document.getElementById('ct111-stat-history');
    if (ct111El) ct111El.textContent = `実施回数: ${CheckTest.getHistory('check-test-111').length}回`;
    const ct112El = document.getElementById('ct112-stat-history');
    if (ct112El) ct112El.textContent = `実施回数: ${CheckTest.getHistory('check-test-112').length}回`;
    const ct113El = document.getElementById('ct113-stat-history');
    if (ct113El) ct113El.textContent = `実施回数: ${CheckTest.getHistory('check-test-113').length}回`;
    const ct114El = document.getElementById('ct114-stat-history');
    if (ct114El) ct114El.textContent = `実施回数: ${CheckTest.getHistory('check-test-114').length}回`;
    const ct115El = document.getElementById('ct115-stat-history');
    if (ct115El) ct115El.textContent = `実施回数: ${CheckTest.getHistory('check-test-115').length}回`;
    const ct116El = document.getElementById('ct116-stat-history');
    if (ct116El) ct116El.textContent = `実施回数: ${CheckTest.getHistory('check-test-116').length}回`;
    const ct117El = document.getElementById('ct117-stat-history');
    if (ct117El) ct117El.textContent = `実施回数: ${CheckTest.getHistory('check-test-117').length}回`;
  }

  // ---- Logout handler ----
  function handleLogout() {
    Auth.logout();
    showView('login');
  }

  // ---- Bootstrap ----
  async function init() {
    initModal();

    // Wire up logout buttons
    ['logout-btn', 'quiz-logout', 'quiz-parts-logout', 'dnd-logout', 'ct-logout', 'ct-result-logout'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', handleLogout);
    });

    // Login form
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const id    = document.getElementById('login-id').value.trim();
      const pw    = document.getElementById('login-pw').value;
      const errEl = document.getElementById('login-error');
      if (Auth.login(id, pw)) {
        errEl.classList.add('hidden');
        goPortal();
      } else {
        errEl.classList.remove('hidden');
      }
    });

    // Portal card navigation
    document.getElementById('card-quiz').addEventListener('click', goQuizParts);
    document.getElementById('card-dnd').addEventListener('click', goDnd);
    const simCard = document.getElementById('card-simulation');
    if (simCard) simCard.addEventListener('click', goSimulationPractice);
    document.getElementById('card-check-test-takenaka-final').addEventListener('click', goCheckTestTakenakaFinal);
    document.getElementById('card-check-test-takenaka').addEventListener('click', () => goCheckTest('takenaka'));
    document.getElementById('card-check-test-01').addEventListener('click', () => goCheckTest(1));
    document.getElementById('card-check-test-02').addEventListener('click', () => goCheckTest(2));
    document.getElementById('card-check-test-03').addEventListener('click', () => goCheckTest(3));
    document.getElementById('card-check-test-04').addEventListener('click', () => goCheckTest(4));
    document.getElementById('card-check-test-05').addEventListener('click', () => goCheckTest(5));
    document.getElementById('card-midterm-test').addEventListener('click', () => goCheckTest('midterm'));
    document.getElementById('card-check-test-06').addEventListener('click', () => goCheckTest(6));
    document.getElementById('card-check-test-07').addEventListener('click', () => goCheckTest(7));
    document.getElementById('card-check-test-08').addEventListener('click', () => goCheckTest(8));
    document.getElementById('card-check-test-09').addEventListener('click', () => goCheckTest(9));
    document.getElementById('card-check-test-10').addEventListener('click', () => goCheckTest(10));
    document.getElementById('card-check-test-11').addEventListener('click', () => goCheckTest(11));
    document.getElementById('card-check-test-12').addEventListener('click', () => goCheckTest(12));
    document.getElementById('card-check-test-13').addEventListener('click', () => goCheckTest(13));
    document.getElementById('card-check-test-14').addEventListener('click', () => goCheckTest(14));
    document.getElementById('card-check-test-15').addEventListener('click', () => goCheckTest(15));
    document.getElementById('card-check-test-16').addEventListener('click', () => goCheckTest(16));
    document.getElementById('card-check-test-17').addEventListener('click', () => goCheckTest(17));
    document.getElementById('card-check-test-18').addEventListener('click', () => goCheckTest(18));
    document.getElementById('card-check-test-19').addEventListener('click', () => goCheckTest(19));
    document.getElementById('card-check-test-20').addEventListener('click', () => goCheckTest(20));
    document.getElementById('card-check-test-21').addEventListener('click', () => goCheckTest(21));
    document.getElementById('card-check-test-22').addEventListener('click', () => goCheckTest(22));
    document.getElementById('card-check-test-23').addEventListener('click', () => goCheckTest(23));
    document.getElementById('card-check-test-24').addEventListener('click', () => goCheckTest(24));
    document.getElementById('card-check-test-25').addEventListener('click', () => goCheckTest(25));
    document.getElementById('card-check-test-26').addEventListener('click', () => goCheckTest(26));
    document.getElementById('card-check-test-27').addEventListener('click', () => goCheckTest(27));
    document.getElementById('card-check-test-28').addEventListener('click', () => goCheckTest(28));
    document.getElementById('card-check-test-29').addEventListener('click', () => goCheckTest(29));
    document.getElementById('card-check-test-30').addEventListener('click', () => goCheckTest(30));
    document.getElementById('card-check-test-31').addEventListener('click', () => goCheckTest(31));
    document.getElementById('card-check-test-32').addEventListener('click', () => goCheckTest(32));
    document.getElementById('card-check-test-33').addEventListener('click', () => goCheckTest(33));
    document.getElementById('card-check-test-34').addEventListener('click', () => goCheckTest(34));
    document.getElementById('card-check-test-35').addEventListener('click', () => goCheckTest(35));
    document.getElementById('card-check-test-36').addEventListener('click', () => goCheckTest(36));
    document.getElementById('card-check-test-37').addEventListener('click', () => goCheckTest(37));
    document.getElementById('card-check-test-38').addEventListener('click', () => goCheckTest(38));
    document.getElementById('card-check-test-39').addEventListener('click', () => goCheckTest(39));
    document.getElementById('card-check-test-40').addEventListener('click', () => goCheckTest(40));
    document.getElementById('card-check-test-41').addEventListener('click', () => goCheckTest(41));
    document.getElementById('card-check-test-42').addEventListener('click', () => goCheckTest(42));
    document.getElementById('card-check-test-43').addEventListener('click', () => goCheckTest(43));
    document.getElementById('card-check-test-44').addEventListener('click', () => goCheckTest(44));
    document.getElementById('card-check-test-45').addEventListener('click', () => goCheckTest(45));
    document.getElementById('card-check-test-46').addEventListener('click', () => goCheckTest(46));
    document.getElementById('card-check-test-47').addEventListener('click', () => goCheckTest(47));
    document.getElementById('card-check-test-48').addEventListener('click', () => goCheckTest(48));
    document.getElementById('card-check-test-49').addEventListener('click', () => goCheckTest(49));
    document.getElementById('card-check-test-50').addEventListener('click', () => goCheckTest(50));
    document.getElementById('card-check-test-51').addEventListener('click', () => goCheckTest(51));
    document.getElementById('card-check-test-52').addEventListener('click', () => goCheckTest(52));
    document.getElementById('card-check-test-53').addEventListener('click', () => goCheckTest(53));
    document.getElementById('card-check-test-54').addEventListener('click', () => goCheckTest(54));
    document.getElementById('card-check-test-55').addEventListener('click', () => goCheckTest(55));
    document.getElementById('card-check-test-56').addEventListener('click', () => goCheckTest(56));
    document.getElementById('card-check-test-57').addEventListener('click', () => goCheckTest(57));
    document.getElementById('card-check-test-58').addEventListener('click', () => goCheckTest(58));
    document.getElementById('card-check-test-59').addEventListener('click', () => goCheckTest(59));
    document.getElementById('card-check-test-60').addEventListener('click', () => goCheckTest(60));
    document.getElementById('card-check-test-61').addEventListener('click', () => goCheckTest(61));
    document.getElementById('card-check-test-62').addEventListener('click', () => goCheckTest(62));
    document.getElementById('card-check-test-63').addEventListener('click', () => goCheckTest(63));
    document.getElementById('card-check-test-64').addEventListener('click', () => goCheckTest(64));
    document.getElementById('card-check-test-65').addEventListener('click', () => goCheckTest(65));
    document.getElementById('card-check-test-66').addEventListener('click', () => goCheckTest(66));
    document.getElementById('card-check-test-67').addEventListener('click', () => goCheckTest(67));
    document.getElementById('card-check-test-68').addEventListener('click', () => goCheckTest(68));
    document.getElementById('card-check-test-69').addEventListener('click', () => goCheckTest(69));
    document.getElementById('card-check-test-70').addEventListener('click', () => goCheckTest(70));
    document.getElementById('card-check-test-71').addEventListener('click', () => goCheckTest(71));
    document.getElementById('card-check-test-72').addEventListener('click', () => goCheckTest(72));
    document.getElementById('card-check-test-73').addEventListener('click', () => goCheckTest(73));
    document.getElementById('card-check-test-74').addEventListener('click', () => goCheckTest(74));
    document.getElementById('card-check-test-75').addEventListener('click', () => goCheckTest(75));
    document.getElementById('card-check-test-76').addEventListener('click', () => goCheckTest(76));
    document.getElementById('card-check-test-77').addEventListener('click', () => goCheckTest(77));
    document.getElementById('card-check-test-78').addEventListener('click', () => goCheckTest(78));
    document.getElementById('card-check-test-79').addEventListener('click', () => goCheckTest(79));
    document.getElementById('card-check-test-80').addEventListener('click', () => goCheckTest(80));
    document.getElementById('card-check-test-81').addEventListener('click', () => goCheckTest(81));
    document.getElementById('card-check-test-82').addEventListener('click', () => goCheckTest(82));
    document.getElementById('card-check-test-83').addEventListener('click', () => goCheckTest(83));
    document.getElementById('card-check-test-84').addEventListener('click', () => goCheckTest(84));
    document.getElementById('card-check-test-85').addEventListener('click', () => goCheckTest(85));
    document.getElementById('card-check-test-86').addEventListener('click', () => goCheckTest(86));
    document.getElementById('card-check-test-87').addEventListener('click', () => goCheckTest(87));
    document.getElementById('card-check-test-88').addEventListener('click', () => goCheckTest(88));
    document.getElementById('card-check-test-89').addEventListener('click', () => goCheckTest(89));
    document.getElementById('card-check-test-90').addEventListener('click', () => goCheckTest(90));
    document.getElementById('card-check-test-91').addEventListener('click', () => goCheckTest(91));
    document.getElementById('card-check-test-92').addEventListener('click', () => goCheckTest(92));
    document.getElementById('card-check-test-93').addEventListener('click', () => goCheckTest(93));
    document.getElementById('card-check-test-94').addEventListener('click', () => goCheckTest(94));
    document.getElementById('card-check-test-95').addEventListener('click', () => goCheckTest(95));
    document.getElementById('card-check-test-96').addEventListener('click', () => goCheckTest(96));
    document.getElementById('card-check-test-97').addEventListener('click', () => goCheckTest(97));
    document.getElementById('card-check-test-98').addEventListener('click', () => goCheckTest(98));
    document.getElementById('card-check-test-99').addEventListener('click', () => goCheckTest(99));
    document.getElementById('card-check-test-100').addEventListener('click', () => goCheckTest(100));
    document.getElementById('card-check-test-101').addEventListener('click', () => goCheckTest(101));
    document.getElementById('card-check-test-102').addEventListener('click', () => goCheckTest(102));
    document.getElementById('card-check-test-103').addEventListener('click', () => goCheckTest(103));
    document.getElementById('card-check-test-104').addEventListener('click', () => goCheckTest(104));
    document.getElementById('card-check-test-105').addEventListener('click', () => goCheckTest(105));
    document.getElementById('card-check-test-106').addEventListener('click', () => goCheckTest(106));
    document.getElementById('card-check-test-107').addEventListener('click', () => goCheckTest(107));
    document.getElementById('card-check-test-108').addEventListener('click', () => goCheckTest(108));
    document.getElementById('card-check-test-109').addEventListener('click', () => goCheckTest(109));
    document.getElementById('card-check-test-110').addEventListener('click', () => goCheckTest(110));
    document.getElementById('card-check-test-111').addEventListener('click', () => goCheckTest(111));
    document.getElementById('card-check-test-112').addEventListener('click', () => goCheckTest(112));
    document.getElementById('card-check-test-113').addEventListener('click', () => goCheckTest(113));
    document.getElementById('card-check-test-114').addEventListener('click', () => goCheckTest(114));
    document.getElementById('card-check-test-115').addEventListener('click', () => goCheckTest(115));
    document.getElementById('card-check-test-116').addEventListener('click', () => goCheckTest(116));
    document.getElementById('card-check-test-117').addEventListener('click', () => goCheckTest(117));

    // Back buttons
    document.getElementById('quiz-parts-back').addEventListener('click', goPortal);
    document.getElementById('quiz-back').addEventListener('click', goQuizParts);

    // Quiz parts — overall study buttons
    document.getElementById('qp-start-all').addEventListener('click', () =>
      goQuizWithOptions({ shuffle: true }));
    document.getElementById('qp-start-unmastered-all').addEventListener('click', () =>
      goQuizWithOptions({ unmastered: true, shuffle: true }));
    document.getElementById('dnd-back').addEventListener('click', () => {
      if (DndQuiz.isTestMode()) {
        if (!confirm('テスト中です。ポータルへ戻るとD&D結果が失われます。よろしいですか？')) return;
        DndQuiz.endTestMode();
        return;
      }
      goPortal();
    });
    document.getElementById('ct-back').addEventListener('click', goPortal);

    // Check test finish → D&D phase (test 5) or result
    document.getElementById('ct-finish-btn').addEventListener('click', () => {
      CheckTest.handleFinish();
    });

    // D&D test mode finish → combined result
    const dndTestFinishBtn = document.getElementById('dnd-test-finish-btn');
    if (dndTestFinishBtn) {
      dndTestFinishBtn.addEventListener('click', () => {
        DndQuiz.endTestMode();
      });
    }

    // Result view wiring
    CheckTest.initResultButtons();

    // ResultSubmitter pending check
    if (typeof ResultSubmitter !== 'undefined') {
      ResultSubmitter.initPendingCheck();
    }

    if (Auth.isLoggedIn()) {
      await goPortal();
    } else {
      showView('login');
    }
  }

  async function goPortal() {
    showView('portal');
    try {
      await loadData();
      updatePortalStats();
    } catch(e) {
      console.error('Data load error:', e);
    }
  }

  // 4択全体 (オプションなし) — 後方互換で残す
  async function goQuiz() {
    showView('quiz');
    try {
      const data = await loadData();
      Quiz.init(data.selection_questions);
    } catch(e) {
      console.error('Quiz init error:', e);
    }
  }

  // パート選択ビューを表示
  async function goQuizParts() {
    showView('quiz-parts');
    try {
      const data = await loadData();
      renderQuizPartCards(data.selection_questions);
    } catch(e) {
      console.error('QuizParts error:', e);
    }
  }

  // オプション付きで4択クイズを開始（パート別学習用）
  // options: { part?, unmastered?, wrong?, unanswered?, shuffle? }
  async function goQuizWithOptions(options) {
    showView('quiz');
    try {
      const data = await loadData();
      Quiz.init(data.selection_questions, options);
    } catch(e) {
      console.error('Quiz init error:', e);
    }
  }

  // パート別学習カードを描画
  function renderQuizPartCards(questions) {
    // ---- 全体統計 ----
    const totalQ         = questions.length;
    const masteredTotal  = Quiz.getMasteredTotal();
    const unmasteredAll  = totalQ - masteredTotal;
    const overallEl      = document.getElementById('quiz-overall-stats');
    if (overallEl) {
      overallEl.innerHTML =
        `<span class="qp-overall-stat">全問：<strong>${totalQ}問</strong></span>` +
        `<span class="qp-overall-stat qp-stat-mastered">&#11088; 習得済み：<strong>${masteredTotal}問</strong></span>` +
        `<span class="qp-overall-stat qp-stat-unmastered">未習得：<strong>${unmasteredAll}問</strong></span>`;
    }

    // ---- パートごとのカード ----
    const partMap = {};
    questions.forEach(q => {
      const key = q.part || '';
      if (!partMap[key]) partMap[key] = [];
      partMap[key].push(q);
    });

    const container = document.getElementById('quiz-part-cards');
    if (!container) return;
    container.innerHTML = '';

    Object.keys(partMap).sort().forEach(part => {
      const partQs      = partMap[part];
      const total       = partQs.length;
      const mastered    = Quiz.getMasteredCount(partQs);
      const unmastered  = total - mastered;
      const withImage   = partQs.filter(q => q.hasImage).length;
      const pct         = total > 0 ? Math.round(mastered / total * 100) : 0;
      const partDisplay = part.replace('part_', 'Part ');

      const card = document.createElement('div');
      card.className = 'qpc-card';
      card.innerHTML =
        `<div class="qpc-header">` +
          `<h3 class="qpc-title">${escQ(partDisplay)}</h3>` +
          `<span class="qpc-badge-total">${total}問</span>` +
        `</div>` +
        `<div class="qpc-stats-row">` +
          `<span class="qpc-stat qpc-stat-mastered">&#11088; 習得済み：<strong>${mastered}</strong></span>` +
          `<span class="qpc-stat qpc-stat-unmastered">未習得：<strong>${unmastered}</strong></span>` +
          (withImage > 0 ? `<span class="qpc-stat qpc-stat-image">&#128247; 画像付き：<strong>${withImage}</strong></span>` : '') +
        `</div>` +
        `<div class="qpc-progress-wrap"><div class="qpc-progress-bar" style="width:${pct}%"></div></div>` +
        `<p class="qpc-pct-label">習得率 ${pct}%</p>` +
        `<div class="qpc-buttons">` +
          `<button class="btn btn-sm btn-primary qpc-btn-all">全${total}問を学習</button>` +
          `<button class="btn btn-sm btn-outline qpc-btn-unmastered">未習得のみ（${unmastered}問）</button>` +
          `<button class="btn btn-xs btn-ghost qpc-btn-reset">習得リセット</button>` +
        `</div>`;

      card.querySelector('.qpc-btn-all').onclick = () =>
        goQuizWithOptions({ part, shuffle: true });

      card.querySelector('.qpc-btn-unmastered').onclick = () => {
        if (unmastered === 0) {
          alert(`${partDisplay} の未習得問題は0件です。\n習得リセット後、再度お試しください。`);
          return;
        }
        goQuizWithOptions({ part, unmastered: true, shuffle: true });
      };

      card.querySelector('.qpc-btn-reset').onclick = () => {
        if (confirm(`${partDisplay} の習得済みフラグをすべて解除します。よろしいですか？`)) {
          Quiz.resetMastered(partQs);
          renderQuizPartCards(questions);  // カードを再描画
        }
      };

      container.appendChild(card);
    });
  }

  function escQ(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  async function goDnd() {
    showView('dnd');
    try {
      const data = await loadData();
      DndQuiz.init(data.dd_questions);
    } catch(e) {
      console.error('DnD init error:', e);
    }
  }

  async function goSimulationPractice() {
    showView('simulation');
    try {
      const data = await loadSimulationData();
      SimulationPractice.start(data.questions, { shuffle: false });
    } catch(e) {
      console.error('SimulationPractice init error:', e);
    }
  }

  async function goCheckTest(n) {
    try {
      const data = await loadCheckTestData(n);
      CheckTest.start(data.questions, data.id, data.dd_questions, data.simulation_questions);
    } catch(e) {
      console.error('CheckTest init error:', e);
    }
  }

  // 竹中くん用・本番直前テスト: 固定JSONを使わず、開くたびにPart⑥・⑦のプールから
  // 100問を新規にランダム抽出する（選択順=出題順もそのままランダム化される）
  async function goCheckTestTakenakaFinal() {
    try {
      const data = await loadData();
      const pool = data.selection_questions.filter(q => q.part === 'part_⑥' || q.part === 'part_⑦');
      const sampled = pickRandomItems(pool, 100);
      CheckTest.start(sampled, 'check-test-takenaka-final', [], []);
    } catch(e) {
      console.error('CheckTest(takenaka-final) init error:', e);
    }
  }

  return { init, getData, showView, goPortal };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
