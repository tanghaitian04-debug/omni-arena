import { questions } from './questions.js';

const $ = (id) => document.getElementById(id);
const playerKeys = [['a', 's', 'd', 'f'], ['j', 'k', 'l', ';']];
const letters = ['A', 'B', 'C', 'D'];
const names = ['赤焰', '霜刃'];
const costumes = ['red', 'blue'].map((color) => {
  const strike = new Image();
  strike.src = './assets/' + color + '-attack.webp';
  return { idle: './assets/' + color + '.webp', strike };
});
const specialNames = ['赤焰 · 燎原爆拳', '霜刃 · 极寒冲击'];
const stages = [
  { name: '热身赛', hp: 76, rate: .48, delay: 4800 },
  { name: '晋级赛', hp: 90, rate: .66, delay: 3800 },
  { name: '决胜赛', hp: 100, rate: .82, delay: 2900 },
];
const QUESTION_MS = 12000;
const QUESTION_LIMIT = 15;

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

let mode = 'solo';
let custom = readStorage('omni-fight-questions', []);
if (!Array.isArray(custom)) custom = [];
let soundOn = readStorage('omni-fight-sound', true);
let audio;
let master;
let match = null;
let timers = [];
let calloutTimer;

function after(delay, callback) {
  const timer = setTimeout(() => {
    timers = timers.filter((item) => item !== timer);
    callback();
  }, delay);
  timers.push(timer);
}

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function unlockSound() {
  if (!soundOn) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  if (!audio) {
    audio = new Audio();
    master = audio.createGain();
    master.gain.value = .38;
    master.connect(audio.destination);
  }
  if (audio.state === 'suspended') audio.resume().catch(() => {});
}

function playSound(kind) {
  if (!soundOn || !audio) return;
  const notes = {
    start: [[240, 450, .13, 0, 'square'], [420, 680, .18, .105, 'triangle']],
    wrong: [[190, 85, .15, 0, 'triangle']],
    hit: [[123, 39, .17, 0, 'triangle'], [470, 85, .095, .02, 'sawtooth']],
    big: [[380, 880, .16, 0, 'sawtooth'], [105, 33, .52, .16, 'triangle'], [620, 210, .27, .16, 'square']],
    win: [[330, 360, .15, 0, 'triangle'], [440, 470, .16, .12, 'triangle'], [660, 720, .28, .23, 'square']],
  };
  for (const [first, last, duration, offset, wave] of notes[kind]) {
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    const start = audio.currentTime + offset;
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(first, start);
    oscillator.frequency.exponentialRampToValueAtTime(last, start + duration);
    volume.gain.setValueAtTime(.001, start);
    volume.gain.exponentialRampToValueAtTime(.21, start + .016);
    volume.gain.exponentialRampToValueAtTime(.001, start + duration);
    oscillator.connect(volume);
    volume.connect(master);
    oscillator.start(start);
    oscillator.stop(start + duration + .01);
  }
}

function updateSound() {
  $('sound').setAttribute('aria-pressed', String(soundOn));
  $('sound-label').textContent = soundOn ? '音效开' : '静音';
  if (master) master.gain.value = soundOn ? .38 : 0;
}

function callout(title, subtitle = '', duration = 0) {
  clearTimeout(calloutTimer);
  const box = $('match-callout');
  box.querySelector('strong').textContent = title;
  box.querySelector('span').textContent = subtitle;
  box.classList.toggle('small', title.length > 3);
  box.classList.toggle('off', !title);
  if (duration) calloutTimer = setTimeout(() => box.classList.add('off'), duration);
}

function setFeedback(message) {
  $('feedback').textContent = message;
}

function renderFighters() {
  const sides = ['red', 'blue'];
  sides.forEach((side, index) => {
    const player = match?.players[index] ?? { hp: 100, max: 100, streak: 0 };
    $(side + '-hp').textContent = player.hp + ' / ' + player.max;
    $(side + '-health').style.width = (100 * player.hp / player.max) + '%';
    $(side + '-charge').style.width = ((player.streak % 3) / 3 * 100) + '%';
    $(side + '-combo').textContent = player.streak + ' 连击';
  });
}

function setControl(label, next, icon = '→') {
  $('start').replaceChildren(document.createTextNode(label + ' '), Object.assign(document.createElement('span'), { textContent: icon }));
  $('start').lastChild.setAttribute('aria-hidden', 'true');
  $('start').onclick = next;
}

function setMode(next) {
  mode = next;
  $('solo').setAttribute('aria-pressed', String(next === 'solo'));
  $('duo').setAttribute('aria-pressed', String(next === 'duo'));
  $('opponent').textContent = next === 'solo' ? 'CPU' : 'P2';
  $('mode-help').textContent = next === 'solo'
    ? '答对先出拳，连对三题自动放大招。'
    : '共用题目，各自答题。每人每题有一次机会。';
}

function setPlaying(playing) {
  $('solo').disabled = playing;
  $('duo').disabled = playing;
  $('bank').disabled = playing;
  document.querySelector('.console').classList.toggle('playing', playing);
}

function fighterElement(index) {
  return $(index === 0 ? 'red-fighter' : 'blue-fighter');
}

function clearImpact() {
  $('effects').replaceChildren();
  document.querySelector('.arena-world').classList.remove('shake', 'hit-stop');
}

function resetFighterPoses() {
  costumes.forEach(({ idle }, index) => {
    const fighter = fighterElement(index);
    fighter.classList.remove('attack', 'heavy', 'hurt', 'down');
    fighter.src = idle;
  });
}

function prepareStage(index) {
  clearTimers();
  unlockSound();
  const hp = mode === 'solo' ? stages[index].hp : 100;
  match = {
    mode, index, number: 0, phase: 'ready', seen: new Set(), picks: [null, null],
    players: [100, hp].map((max) => ({ max, hp: max, streak: 0, correct: 0, damage: 0 })),
    deck: shuffle(questions),
    customDeck: shuffle(custom),
  };
  resetFighterPoses();
  clearImpact();
  setPlaying(true);
  setControl('返回选模式', reset, '‹');
  $('round-tag').textContent = mode === 'solo' ? '第 ' + (index + 1) + ' 关' : '同屏 PK';
  renderFighters();
  playSound('start');
  callout('FIGHT!', mode === 'solo' ? stages[index].name : '同屏抢答', 850);
  nextQuestion();
}

function reset() {
  clearTimers();
  match = null;
  setPlaying(false);
  setControl('开始对战', () => prepareStage(0));
  clearImpact();
  resetFighterPoses();
  $('clock').textContent = '--';
  $('round-tag').textContent = '准备就绪';
  $('question').textContent = '先答对的人，先出拳。';
  $('category').textContent = '热身 · 百科';
  $('question-count').textContent = '对战预览';
  const preview = $('answers');
  preview.className = 'answers';
  preview.replaceChildren(...['生活常识', '影视与明星', '历史风云', '古诗词'].map((term, i) => buildOption(term, letters[i])));
  renderFighters();
  callout('VS', '知识即战力');
  setFeedback('选好模式，按下「开始对战」。');
}

function buildOption(label, shortcut, action) {
  const item = document.createElement(action ? 'button' : 'div');
  item.className = action ? 'answer' : 'preview-item';
  const key = document.createElement('kbd');
  key.textContent = shortcut;
  item.append(key, document.createTextNode(label));
  if (action) {
    item.type = 'button';
    item.onclick = action;
  }
  return item;
}

function renderAnswers() {
  const field = $('answers');
  const priorFocus = document.activeElement?.closest('.answer');
  const focusedSide = priorFocus?.dataset.side;
  const focusedIndex = priorFocus?.dataset.index;
  const sides = match.mode === 'duo' ? [0, 1] : [0];
  const lists = sides.map((side) => {
    const buttons = match.options.map((option, index) => {
      const button = buildOption(option.text, playerKeys[side][index].toUpperCase(), () => answer(side, index));
      button.dataset.side = side;
      button.dataset.index = index;
      button.disabled = match.phase !== 'question' || match.picks[side] !== null;
      if (match.phase !== 'question' && option.correct) button.classList.add('correct');
      if (match.picks[side] === index && !option.correct) button.classList.add('wrong');
      return button;
    });
    if (sides.length === 1) return buttons;
    const column = document.createElement('div');
    column.className = 'answer-side';
    const label = document.createElement('b');
    label.textContent = 'P' + (side + 1) + ' · ' + names[side];
    column.append(label, ...buttons);
    return [column];
  });
  field.className = sides.length === 1 ? 'answers' : 'dual-answers';
  field.replaceChildren(...lists.flat());
  if (focusedSide !== undefined) {
    field.querySelector('[data-side="' + focusedSide + '"][data-index="' + focusedIndex + '"]:not(:disabled)')?.focus({ preventScroll: true });
  }
}

function nextQuestion() {
  clearTimers();
  if (match.number >= QUESTION_LIMIT) {
    const [red, blue] = match.players;
    const margin = (red.hp - blue.hp) || (red.correct - blue.correct);
    finish(margin === 0 ? null : Number(margin < 0), '判定');
    return;
  }
  const fromCustom = match.customDeck.length > 0 && match.number % 4 === 0;
  const bank = fromCustom ? match.customDeck : match.deck;
  const distinct = bank.findIndex((item) => !match.seen.has(item.category));
  const [question] = bank.splice(Math.max(0, distinct), 1);
  match.seen.add(question.category);
  if (match.seen.size >= 5) match.seen.clear();
  match.number++;
  match.question = question;
  match.options = shuffle(question.options.map((text, index) => ({ text, correct: index === question.answer })));
  match.picks = [null, null];
  match.phase = 'question';
  match.deadline = performance.now() + QUESTION_MS;
  $('question').textContent = question.question;
  $('category').textContent = question.category;
  $('question-count').textContent = '第 ' + match.number + ' 题';
  setFeedback(match.mode === 'duo' ? '抢先答对的一方出招。' : '选出答案，抢在霜刃前出招。');
  renderAnswers();
  tick();
  if (match.mode === 'solo') {
    const { delay, rate } = stages[match.index];
    after(delay + Math.random() * 3000, () => {
      const correct = match.options.findIndex((option) => option.correct);
      const choice = Math.random() < rate ? correct : shuffle([0, 1, 2, 3].filter((i) => i !== correct))[0];
      answer(1, choice);
    });
  }
}

function tick() {
  if (match?.phase !== 'question') return;
  const left = Math.max(0, Math.ceil((match.deadline - performance.now()) / 1000));
  $('clock').textContent = String(left).padStart(2, '0');
  if (left) after(75, tick);
  else resolve(null, '时间到');
}

function answer(side, index) {
  if (match?.phase !== 'question' || match.picks[side] !== null) return;
  if (performance.now() >= match.deadline) {
    resolve(null, '时间到');
    return;
  }
  match.picks[side] = index;
  if (match.options[index].correct) {
    resolve(side);
    return;
  }
  match.players[side].streak = 0;
  playSound('wrong');
  if (match.picks.every((pick) => pick !== null)) {
    resolve(null, '双方答错');
    return;
  }
  renderFighters();
  renderAnswers();
  setFeedback(names[side] + '答错，另一方仍可作答。');
}

function resolve(winner, reason = '') {
  clearTimers();
  match.phase = 'reveal';
  const correct = match.options.find((option) => option.correct).text;
  const explanation = match.question.explanation ? ' · ' + match.question.explanation : '';
  if (winner === null) {
    match.players.forEach((player) => { player.streak = 0; });
    renderFighters();
    renderAnswers();
    setFeedback(reason + '。正确答案：' + correct + explanation);
    after(1750, nextQuestion);
    return;
  }
  const attacker = match.players[winner];
  const defender = match.players[1 - winner];
  attacker.streak++;
  attacker.correct++;
  defender.streak = 0;
  const heavy = attacker.streak % 3 === 0;
  const damage = heavy ? 35 : attacker.streak % 3 === 2 ? 19 : 14;
  const dealt = Math.min(defender.hp, damage);
  defender.hp -= dealt;
  attacker.damage += dealt;
  renderAnswers();
  setFeedback((heavy ? specialNames[winner] : names[winner] + '命中') + '！正确答案：' + correct + explanation);
  hit(winner, dealt, heavy);
  after(heavy ? 1850 : 1460, () => {
    if (!defender.hp) finish(winner, 'K.O.');
    else nextQuestion();
  });
}

function hit(winner, damage, heavy) {
  const attacker = fighterElement(winner);
  const defender = fighterElement(1 - winner);
  const world = document.querySelector('.arena-world');
  attacker.classList.add(heavy ? 'heavy' : 'attack');
  defender.classList.add('hurt');
  after(145, () => {
    const { strike } = costumes[winner];
    if (strike.complete && strike.naturalWidth) attacker.src = strike.src;
  });
  after(560, () => { attacker.src = costumes[winner].idle; });
  if (heavy) callout(specialNames[winner], '三连击 · 必杀', 1080);
  if (heavy) playSound('big');

  after(heavy ? 240 : 210, () => {
    world.classList.add('shake', 'hit-stop');
    after(heavy ? 100 : 46, () => world.classList.remove('hit-stop'));
    if (!heavy) playSound('hit');
    renderFighters();
    const effect = document.createElement('div');
    effect.className = heavy ? 'impact big' : 'impact';
    effect.style.left = winner === 0 ? '65%' : '35%';
    effect.style.setProperty('--slash-angle', winner === 0 ? '-23deg' : '23deg');
    effect.style.setProperty('--effect', winner === 0 ? '#ff884d' : '#60fff0');
    for (const type of ['shock', 'slash', 'damage']) {
      const node = document.createElement('span');
      node.className = type;
      if (type === 'damage') node.textContent = '−' + damage;
      effect.append(node);
    }
    const count = heavy ? 27 : 14;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('i');
      spark.className = 'spark';
      spark.style.setProperty('--angle', ((360 * i / count) + Math.random() * 15) + 'deg');
      spark.style.setProperty('--distance', (25 + Math.random() * (heavy ? 130 : 70)) + 'px');
      spark.style.setProperty('--size', (9 + Math.random() * (heavy ? 28 : 16)) + 'px');
      spark.style.setProperty('--delay', (Math.random() * .07) + 's');
      effect.append(spark);
    }
    $('effects').append(effect);
    after(900, () => effect.remove());
    after(340, () => world.classList.remove('shake'));
  });
  after(800, () => {
    attacker.classList.remove('attack', 'heavy');
    defender.classList.remove('hurt');
  });
}

function finish(winner, reason) {
  clearTimers();
  match.phase = 'result';
  setPlaying(false);
  const advance = match.mode === 'solo' && winner === 0 && match.index < stages.length - 1;
  const title = winner === null ? '平局' : names[winner] + '获胜';
  const summary = match.mode === 'solo' && winner === 0 && !advance ? '三关通关' : title;
  const currentStage = match.index;
  if (reason === 'K.O.') fighterElement(1 - winner).classList.add('down');
  callout(reason, summary);
  playSound('win');
  $('category').textContent = '结算';
  $('question').textContent = summary;
  setFeedback('赤焰答对 ' + match.players[0].correct + ' 题 · 霜刃答对 ' + match.players[1].correct + ' 题');
  setControl(advance ? '挑战下一关' : '再来一局', () => prepareStage(advance ? currentStage + 1 : 0));
  if (advance) {
    $('mode-help').textContent = '下一关，霜刃答得更快。';
  } else {
    $('mode-help').textContent = '可以切换模式，再开一局。';
  }
}

const bankDialog = $('bank-dialog');
function showBank() {
  $('bank-count').textContent = questions.length + ' 道内置题 · ' + custom.length + ' 道自定义题。自定义题保存在当前浏览器。';
  $('custom-list').replaceChildren(...custom.map((item, index) => {
    const row = document.createElement('li');
    row.append(document.createTextNode(item.question));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '删除';
    remove.setAttribute('aria-label', '删除 ' + item.question);
    remove.onclick = () => {
      custom.splice(index, 1);
      $('bank-message').textContent = saveStorage('omni-fight-questions', custom) ? '已删除。' : '浏览器存储不可用，本次删除仅在当前页面生效。';
      showBank();
    };
    row.append(remove);
    return row;
  }));
}

$('question-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const field = (name) => data.get(name).trim();
  const entry = {
    question: field('prompt'), category: field('category'),
    options: ['a', 'b', 'c', 'd'].map(field), answer: Number(data.get('correct')),
    explanation: field('explanation'),
  };
  if (!entry.question || !entry.category || entry.options.includes('') || new Set(entry.options).size !== 4) {
    $('bank-message').textContent = '请填写题目、分类和四个不同的选项。';
    return;
  }
  if ([...questions, ...custom].some((question) => question.question === entry.question)) {
    $('bank-message').textContent = '这道题已经在题库里了。';
    return;
  }
  custom.push(entry);
  $('bank-message').textContent = saveStorage('omni-fight-questions', custom) ? '已保存，会在新对局中加入题目。' : '浏览器存储不可用，这道题仅在当前页面可用。';
  event.currentTarget.reset();
  showBank();
});

$('bank').onclick = () => {
  $('bank-message').textContent = '';
  showBank();
  bankDialog.showModal();
};
$('close-bank').onclick = () => bankDialog.close();
$('solo').onclick = () => { reset(); setMode('solo'); };
$('duo').onclick = () => { reset(); setMode('duo'); };
$('sound').onclick = () => {
  soundOn = !soundOn;
  saveStorage('omni-fight-sound', soundOn);
  unlockSound();
  updateSound();
};
document.addEventListener('keydown', (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || bankDialog.open || match?.phase !== 'question') return;
  const key = event.key.toLowerCase();
  const side = playerKeys.findIndex((keys) => keys.includes(key));
  if (side === -1 || (side === 1 && match.mode !== 'duo')) return;
  event.preventDefault();
  answer(side, playerKeys[side].indexOf(key));
});

updateSound();
setMode(mode);
reset();
