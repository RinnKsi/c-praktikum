// КР №7: самостоятельная практика. Условия пересказаны по предоставленным материалам.
const kr7Groups = [
  {
    title: 'A. Сумма всех цифр',
    statement: 'Даны N длинных положительных целых чисел. Найдите сумму всех цифр всех этих чисел.',
    input: 'Первая строка — N (1 ≤ N ≤ 10). Следующие N строк — по одному целому числу X (1 ≤ X ≤ 10¹⁰⁰⁰⁰).',
    output: 'Одно целое число — общая сумма цифр.',
    exampleIn: '2\n26\n203023',
    exampleOut: '18',
    tasks: [
      ['A1', 'Сумма всех цифр', 'Последовательная версия.', 'Последовательная'],
      ['A2', 'Сумма всех цифр (POSIX threads, mutex)', 'Используйте POSIX threads: N рабочих потоков, по одной входной строке на поток. Синхронизация доступа к общим данным — с помощью мьютекса.', 'Mutex'],
      ['A3', 'Сумма всех цифр (POSIX threads, atomic)', 'Используйте POSIX threads: N рабочих потоков, по одной входной строке на поток. Для доступа к общим данным при необходимости применяйте атомарные переменные или операции.', 'Atomic'],
      ['A4', 'Сумма всех цифр (OpenMP)', 'Используйте OpenMP: N потоков, по одной входной строке на поток. Объединяйте результаты с помощью редукции.', 'OpenMP']
    ]
  },
  {
    title: 'B. Выбор нужной точности разложения',
    statement: 'Для заданных x и нескольких значений α вычислите приближённые значения (1 + x)ᵅ при всех n от 0 до N. Используйте частичные суммы биномиального ряда: 1 + αx/1! + α(α−1)x²/2! + … + α(α−1)…(α−n+1)xⁿ/n!. При n = 0 сумма равна 1. Требуется именно приближение по ряду, а не точное значение функции.',
    input: 'Первая строка — вещественное x (−1 < x < 1). Вторая — целые N (0 ≤ N ≤ 10) и M (1 ≤ M ≤ 100). Далее M строк с различными вещественными α (−5 ≤ α ≤ 5).',
    output: 'M × (N + 1) строк: α с двумя знаками после запятой, n, приближённое значение с точностью до четырёх знаков после запятой (рекомендуется печатать пять, как в примере). Порядок строк произвольный.',
    exampleIn: '-0.5\n4 2\n2.0\n-1.0',
    exampleOut: '2.00 0 1.00000\n2.00 1 0.00000\n2.00 2 0.25000\n2.00 3 0.25000\n2.00 4 0.25000\n-1.00 0 1.00000\n-1.00 1 1.50000\n-1.00 2 1.75000\n-1.00 3 1.87500\n-1.00 4 1.93750',
    tasks: [
      ['B1', 'Выбор нужной точности разложения', 'Последовательная версия.', 'Последовательная'],
      ['B2', 'Выбор нужной точности разложения (POSIX threads)', 'Используйте POSIX threads. Количество рабочих потоков — min(M, 4). Распределите вычисления между потоками максимально равномерно.', 'POSIX threads']
    ]
  },
  {
    title: 'C. Генерация секретного ключа',
    statement: 'Дан циклический массив длины L. Для каждой пары (S, N) начните с позиции 0, сделайте N шагов величины S и объедините операцией XOR значения элементов, на которые попали после каждого шага. При выходе за границы переходите на противоположный конец массива. Отрицательный S задаёт обход в обратном направлении. Искомый ключ — XOR результатов для всех K пар.',
    input: 'Первая строка — L (1 ≤ L ≤ 1000) и K (1 ≤ K ≤ 10). Во второй — L целых Aᵢ (0 ≤ Aᵢ ≤ 2³¹ − 1). Далее K строк с парами S и N (|S| < L, 1 ≤ N ≤ 10⁴). Индексация с нуля.',
    output: 'Одно неотрицательное целое число — итоговый ключ.',
    exampleIn: '10 3\n1 2 4 8 16 32 64 128 256 512\n3 5\n4 6\n-7 2',
    exampleOut: '865',
    tasks: [
      ['C1', 'Генерация секретного ключа', 'Последовательная версия.', 'Последовательная'],
      ['C2', 'Генерация секретного ключа (POSIX threads, mutex)', 'Используйте POSIX threads: K рабочих потоков, каждый обрабатывает одну пару (S, N). Синхронизируйте работу с общими данными мьютексом.', 'Mutex'],
      ['C3', 'Генерация секретного ключа (POSIX threads, atomic)', 'Используйте POSIX threads: K рабочих потоков, по одной паре (S, N) на поток. Для доступа к общим данным при необходимости используйте атомарные переменные или операции.', 'Atomic'],
      ['C4', 'Генерация секретного ключа (OpenMP)', 'Используйте OpenMP: K потоков, каждый обрабатывает одну пару (S, N). Объединение результатов — с помощью редукции.', 'OpenMP']
    ]
  }
];
const kr7Items = kr7Groups.flatMap(g => g.tasks.map(t => t[0]));
const kr7Storage = 'c-practice-kr7-v1';
let kr7Marks = (() => { try { const v = JSON.parse(localStorage.getItem(kr7Storage)); return v && typeof v === 'object' ? v : {}; } catch { return {}; } })();
const kr7Options = [['todo','Не решена'], ['working','В процессе'], ['done','Решена'], ['review','Повторить']];
let kr7Filter = 'all';
const kr7Done = () => kr7Items.filter(id => kr7Marks[id] === 'done').length;
function kr7Save() { try { localStorage.setItem(kr7Storage, JSON.stringify(kr7Marks)); } catch {} }
function kr7Reset() { kr7Marks = {}; kr7Save(); }
function kr7Teaser() {
  return '<section class="resume"><div><h3>КР №7 · Самостоятельная практика</h3><p>10 задач по многопоточности: условия, примеры и отметки о решении. Решено '+kr7Done()+' из 10.</p></div><a class="btn primary" href="#kr7">Открыть задачи</a></section>';
}
function kr7Card(g,t) {
  const [id,title,requirement,tag] = t;
  const status = kr7Marks[id] || 'todo';
  return '<article class="kr7-task" data-kr7-task="'+id+'"><div class="kr7-task-head"><span class="num">'+id+'</span><div class="kr7-name"><h3>'+esc(title)+'</h3><span class="meta">'+esc(tag)+' · C17</span></div><label class="kr7-status-label"><span class="meta">Статус</span><select class="kr7-status" data-kr7-status="'+id+'" aria-label="Статус задачи '+id+'">'+kr7Options.map(([v,l])=>'<option value="'+v+'"'+(v===status?' selected':'')+'>'+l+'</option>').join('')+'</select></label></div><details><summary>Условие и пример</summary><div class="kr7-body"><p class="meta">1 секунда · 256 МБ · стандартный ввод/вывод</p><p>'+esc(g.statement)+'</p><div class="note"><strong>Требование к реализации</strong><br>'+esc(requirement)+'</div><h4>Формат ввода</h4><p>'+esc(g.input)+'</p><h4>Формат вывода</h4><p>'+esc(g.output)+'</p><h4>Пример</h4><div class="kr7-examples"><div><span class="meta">Ввод</span><pre>'+esc(g.exampleIn)+'</pre></div><div><span class="meta">Вывод</span><pre>'+esc(g.exampleOut)+'</pre></div></div><a class="btn" target="_blank" rel="noopener noreferrer" href="https://official.contest.yandex.ru/contest/105743/problems/'+id+'/">Оригинал в Яндекс Контесте ↗</a></div></details></article>';
}
function kr7Page() {
  const count = kr7Done();
  return '<div class="eyebrow">МОДУЛЬ 7 · МНОГОПОТОЧНОСТЬ</div><h1>Задачи КР №7</h1><p class="intro">Решай самостоятельно: сначала последовательная версия, затем POSIX threads и OpenMP. Отметки сохраняются в этом браузере. Автоматической проверки кода здесь нет.</p><div class="kr7-overview stat"><strong id="kr7-count">'+count+' / 10</strong><span class="meta">Задач решено</span><div id="kr7-bar">'+bar(count,10)+'</div></div><div class="tabs">'+[['all','Все'],['todo','Не решены'],['working','В процессе'],['done','Решены'],['review','Повторить']].map(([v,l])=>'<button class="tab '+(kr7Filter===v?'selected':'')+'" data-kr7-filter="'+v+'">'+l+'</button>').join('')+'</div><p class="meta">Условия доступны здесь; оригинальный контест может требовать входа или быть закрыт.</p>'+kr7Groups.map(g=>{const visible=g.tasks.filter(t=>kr7Filter==='all'||(kr7Marks[t[0]]||'todo')===kr7Filter);return visible.length?'<section class="kr7-group"><h2>'+esc(g.title)+'</h2>'+visible.map(t=>kr7Card(g,t)).join('')+'</section>':''}).join('')+(!kr7Groups.some(g=>g.tasks.some(t=>kr7Filter==='all'||(kr7Marks[t[0]]||'todo')===kr7Filter))?'<div class="empty">В этой категории пока нет задач.</div>':'');
}
document.addEventListener('change',e=>{
  const id=e.target.dataset.kr7Status;
  if(!kr7Items.includes(id)||!kr7Options.some(([v])=>v===e.target.value))return;
  kr7Marks[id]=e.target.value; kr7Save();
  if(kr7Filter!=='all') { render(); return; }
  document.getElementById('kr7-count').textContent=kr7Done()+' / 10';
  document.getElementById('kr7-bar').innerHTML=bar(kr7Done(),10);
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-kr7-filter]');
  if(b){kr7Filter=b.dataset.kr7Filter; render();}
});
