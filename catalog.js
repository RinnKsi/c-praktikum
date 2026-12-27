const universityTasks=[];
function uniGroup(prefix,name,condition,example,variants,topic='7.1'){
 variants.forEach(([suffix,tag,req])=>universityTasks.push({id:'U7-'+prefix+suffix,name:name+(tag==='C'?'':' ('+tag+')'),condition:condition+'\n\n'+req+'\n\nПример:\n'+example,tag,topic:tag==='OpenMP'?'7.2':topic,source:'Практикум 7',tests:[],hint:'Проверь требования к реализации и сравни результат с примером.',project:false}));
}
uniGroup('A','Вывод приветствий','На каждом из M входов табло по очереди показывает N различных имён гостей. Табло работают одновременно, общий монитор отображает сообщения всех табло в допустимом чередовании. В input.txt: M, N, длительность показа в мс; далее N имён из 1–10 латинских букв. В output.txt вывести M × N имён: порядок имён каждого отдельного табло сохраняется, порядок между табло произвольный. Параметр длительности в параллельных вариантах не используется.','Ввод:\n2 3 1\nPolycarp\njjQQr\nkoMikoid\nВывод (один из допустимых):\nPolycarp\nPolycarp\njjQQr\njjQQr\nkoMikoid\nkoMikoid',[['1','C','Последовательная версия.'],['2','POSIX threads','Создай M потоков.'],['3','OpenMP','Создай M потоков; меняй последовательный код только директивами и функциями OpenMP.']]);
uniGroup('B','Коммутатор светофоров','Даны двоичные матрицы A размера N×K и B размера K×M. Вычисли C размера N×M: C[i][j] = сумма A[i][k]·B[k][j] по всем k по модулю 2. Ввод: N K M, затем строки A и B. Вывод: N строк по M двоичных элементов. Матрицы хранятся в динамической памяти; функция вычисления не использует глобальные переменные. Числовые ограничения в предоставленном документе не отображались.','Ввод:\n2 2 2\n1 0\n1 1\n1 1\n0 1\nВывод:\n1 1\n1 0',[['1','C','Последовательная версия.'],['2','POSIX threads','Один поток на элемент результата; все параметры передавай аргументом.'],['3','OpenMP','В parallel используй более одного потока.']]);
uniGroup('C','Касса супермаркета','В input.txt: N записей и K категорий, затем число T потоков (в последовательной версии игнорировать); далее N троек: категория, количество, цена единицы. Категории вне диапазона 1…K относятся к категории 0. В result.txt выведи K+1 суммарных количеств, затем K+1 суммарных стоимостей с четырьмя знаками после точки, начиная с категории 0.','Ввод:\n6 4\n3\n2 7 3.34\n3 1 2.23\n1 1 0.56\n7 2 9.244\n2 1 0.99\n2 82 8.01\nВывод:\n2 1 90 1 0\n18.4880 0.5600 681.1900 2.2300 0.0000',[['1','C','Последовательная версия.'],['2','POSIX threads, mutex','T потоков, равномерная нагрузка; мьютексы.'],['3','POSIX threads, atomic','T потоков, равномерная нагрузка; атомарные операции.'],['4','OpenMP','Более одного потока, равномерная нагрузка, синхронизация OpenMP.']]);
const projectRules='C, консольная программа; main.c и не менее двух отдельных модулей с .h. Не менее двух пользовательских структур и одного массива. Не используй глобальные переменные кроме const. Выдели и освободи динамическую память. Латиница в тексте. Компиляция с -Wall -Wextra без предупреждений, функции до 30–40 строк, комментарии к модулям, функциям, типам и константам. Дополнительно: проверка ввода.\n\nA: собери приложение в Code::Blocks и CMake, подготовь 1–2 входных теста. B: раздели проект на библиотеку заданного преподавателем типа и клиент; собери оба в Code::Blocks и CMake.';
universityTasks.push({id:'U8-V1',name:'Регистратура',topic:'8.1',source:'КР 8 · вариант 1',tag:'Многофайловый проект',project:true,tests:[],hint:'Раздели интерфейс, работу с пациентом и список.',condition:'Введи максимальную вместимость записи. Пациент: фамилия (до 10 латинских букв), положительный год рождения. Храни вместимость, текущее количество и динамический массив записей. Меню: 0 — выход с освобождением памяти; 1 — добавить фамилию и год в конец списка; 2 — найти пациента по фамилии и вывести номер (с 1); 3 — вывести список: номер, фамилия, год. После каждой команды, кроме 0, снова предложить ввод. Дополнительная проверка: длина фамилии, диапазон года, номер команды, наличие пациента.\n\n'+projectRules});
universityTasks.push({id:'U8-V2',name:'Плейлист',topic:'8.1',source:'КР 8 · вариант 2',tag:'Многофайловый проект',project:true,tests:[],hint:'Отдели структуру трека, операции с массивом и меню.',condition:'Введи N > 0, затем N строк: название (1–10 латинских букв без пробелов, повторения допустимы) и положительная длительность в секундах. Изначально порядок равен порядку ввода. Меню: 0 — завершение и освобождение памяти; 1 — вывести позицию, название, длительность каждого трека и общую длительность; 2 — обменять треки по двум позициям (1…N), не выводить ничего; 3 — вывести время начала трека на заданной позиции (с начала плейлиста, первая позиция — 0). Повторяй меню. Дополнительная проверка входа. Пример: Intro 30, Rain 90, Echo 60; общая длительность 180; после обмена первого и третьего Rain начинается на 60-й секунде.\n\n'+projectRules});
const codeStatusKey='c-practice-code-status-v1';
let codeStatus=(()=>{try{return JSON.parse(localStorage.getItem(codeStatusKey))||{}}catch{return {}}})();
function getStatus(id){return kr7Items.includes(id)?(kr7Marks[id]||'todo'):(codeStatus[id]||'todo')}
function setStatus(id,value){if(kr7Items.includes(id)){kr7Marks[id]=value;kr7Save()}else{codeStatus[id]=value;try{localStorage.setItem(codeStatusKey,JSON.stringify(codeStatus))}catch{}}const select=document.getElementById('problem-status');if(select?.dataset?.id===id){select.value=value;document.querySelector('.runner-challenge, .project-condition')?.classList.toggle('is-solved',value==='done');}}

function taskKind(id){return kr7Items.includes(id)?'kr7':'runner'}
function taskTopic(t){if(t.topic)return t.topic;if(t.id.startsWith('P73-')||t.tag?.includes('OpenMP'))return '7.2';if(kr7Items.includes(t.id))return '7.1';return {max:'1.3','sum-array':'2',gcd:'4',reverse:'3'}[t.id]||'1.1'}
function taskModuleLabel(t){return 'Модуль '+taskTopic(t)}
function taskTag(t){return t.tag&&!/^Модуль\s*\d+(?:\.\d+)?$/i.test(t.tag)&&t.tag!==String(taskTopic(t))?t.tag:''}
function taskSource(t){return t.source||(kr7ContestItems.includes(t.id)?'КР 7':kr7PracticeItems.includes(t.id)?'Практика / ДЗ 7':'Тренировка')}
function allCodeTasks(){return runnerTasks().filter(t=>t.id!=='custom')}
let catalogFilter='all',catalogQuery='';
function catalogRows(items){return '<div class="problem-table-wrap"><table class="problem-table"><thead><tr><th>Статус</th><th>Задача</th><th>Модуль</th><th>Источник</th><th>Отметки</th></tr></thead><tbody>'+items.map(t=>{const state=getStatus(t.id);return '<tr><td><span class="status-pip '+state+'" title="'+esc(kr7Options.find(x=>x[0]===state)?.[1]||'Не решена')+'">'+({done:'✓',working:'◐',review:'↻',todo:'○'}[state]||'○')+'</span></td><td><a class="problem-name" href="#problem/'+esc(t.id)+'">'+esc(t.name)+'</a></td><td><span class="problem-tag">'+esc(taskModuleLabel(t))+'</span>'+(taskTag(t)?'<div class="meta">'+esc(taskTag(t))+'</div>':'')+'</td><td class="meta">'+esc(taskSource(t))+'</td><td>'+markButtons(taskKind(t.id),t.id)+'</td></tr>'}).join('')+'</tbody></table></div>'}
function catalogPage(a){
 let selected=a==='7'?'7':a==='8'?'8':a===undefined||a==='all'?'all':a.startsWith('ch-')?chapters[Number(a.slice(3))]?.n||'all':a;
 const all=allCodeTasks(),matchTopic=t=>selected==='all'||(String(selected).includes('.')?(String(taskTopic(t))===String(selected)):String(taskTopic(t)).split('.')[0]===String(selected));
 const items=all.filter(t=>matchTopic(t)&&(catalogFilter==='all'||(['favorite','hard'].includes(catalogFilter)?isMarked(taskKind(t.id),t.id,catalogFilter):getStatus(t.id)===catalogFilter))&&(!catalogQuery||[t.name,t.tag,taskModuleLabel(t),taskSource(t)].join(' ').toLowerCase().includes(catalogQuery.toLowerCase())));
 return '<div class="pagehead"><h1>Практика</h1><span class="meta">'+all.filter(t=>getStatus(t.id)==='done').length+' / '+all.length+' решено</span></div><div class="catalog-controls"><label>Модуль<select id="catalog-topic"><option value="all">Все модули</option>'+[1,2,3,4,5,6,7,8].map(n=>'<option value="'+n+'" '+(String(selected)===String(n)?'selected':'')+'>Модуль '+n+' · '+all.filter(t=>String(taskTopic(t)).split('.')[0]===String(n)).length+' задач</option>').join('')+chapterOrder.filter(({c})=>String(c.n).includes('.')).map(({c})=>'<option value="'+esc(c.n)+'" '+(selected===c.n?'selected':'')+'>'+esc('Модуль '+c.n+' — '+c.title)+'</option>').join('')+'</select></label><label>Статус<select id="catalog-status">'+[['all','Все'],...kr7Options,['favorite','Избранные'],['hard','Сложные']].map(([v,l])=>'<option value="'+v+'" '+(catalogFilter===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label><label class="catalog-search">Поиск<input id="catalog-query" value="'+esc(catalogQuery)+'" placeholder="Название задачи"></label></div><div id="catalog-results">'+(items.length?catalogRows(items):'<div class="empty">Нет задач с выбранными параметрами.</div>')+'</div>';
}
function problemPage(id){
 const t=allCodeTasks().find(x=>x.id===id);if(!t)return catalogPage();
 const state=getStatus(id);const nav='<div class="problem-top"><a class="quiet" href="#practice">‹ Все задачи</a><span class="problem-tag">'+esc(taskModuleLabel(t))+'</span><span class="problem-tag">'+esc(taskSource(t))+'</span>'+(taskTag(t)?'<span class="meta">'+esc(taskTag(t))+'</span>':'')+'<label>Статус <select id="problem-status" data-id="'+esc(id)+'">'+kr7Options.map(([v,l])=>'<option value="'+v+'" '+(state===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label></div>';
 if(t.project)return nav+'<h1>'+esc(t.name)+'</h1>'+markButtons(taskKind(id),id)+'<article class="project-condition'+(state==='done'?' is-solved':'')+'"><h2>Условие и требования</h2><p style="white-space:pre-line">'+esc(t.condition)+'</p><p class="meta">Многофайловая работа: проверяй сборку локально. Статус можно отметить вручную.</p></article>';
 return nav+runnerPage(id);
}
document.addEventListener('change',e=>{if(e.target.id==='catalog-topic'){location.hash='#practice/'+e.target.value;render()}else if(e.target.id==='catalog-status'){catalogFilter=e.target.value;render()}else if(e.target.id==='problem-status'){setStatus(e.target.dataset.id,e.target.value)}});
document.addEventListener('input',e=>{if(e.target.id==='catalog-query'){catalogQuery=e.target.value;const a=location.hash.split('/')[1];const temp=document.createElement('div');temp.innerHTML=catalogPage(a);document.getElementById('catalog-results').innerHTML=temp.querySelector('#catalog-results').innerHTML;}});


// Imported numbered practice tasks; existing IDs and storage keys are unchanged.
universityTasks.push(...[
  {
    "id": "EXT-M3-1",
    "name": "ACMP №6 — Шахматы",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=6\n\nТребование к реализации: Разбор координат через const char *.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=6",
    "tests": [],
    "hint": "Разбор координат через const char *.",
    "project": false
  },
  {
    "id": "EXT-M3-2",
    "name": "ACMP №13 — Быки и коровы",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=13\n\nТребование к реализации: Передача двух строк в функцию.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=13",
    "tests": [],
    "hint": "Передача двух строк в функцию.",
    "project": false
  },
  {
    "id": "EXT-M3-3",
    "name": "ACMP №44 — Стрелки",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=44\n\nТребование к реализации: Перемещение указателя по строке.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=44",
    "tests": [],
    "hint": "Перемещение указателя по строке.",
    "project": false
  },
  {
    "id": "EXT-M3-4",
    "name": "ACMP №50 — Строки",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=50\n\nТребование к реализации: Обработка строк отдельными функциями.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=50",
    "tests": [],
    "hint": "Обработка строк отдельными функциями.",
    "project": false
  },
  {
    "id": "EXT-M3-5",
    "name": "ACMP №7 — Золото племени АББА",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=7\n\nТребование к реализации: Сравнение длинных чисел как строк.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=7",
    "tests": [],
    "hint": "Сравнение длинных чисел как строк.",
    "project": false
  },
  {
    "id": "EXT-M3-6",
    "name": "ACMP №34 — Секретное сообщение",
    "topic": "3",
    "source": "ACMP",
    "tag": "Модуль 3",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=34\n\nТребование к реализации: Работа с буфером и указателями.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=34",
    "tests": [],
    "hint": "Работа с буфером и указателями.",
    "project": false
  },
  {
    "id": "EXT-M3-7",
    "name": "CF 71A — Way Too Long Words",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/71/A\n\nТребование к реализации: обход строки указателем.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/71/A",
    "tests": [],
    "hint": "обход строки указателем.",
    "project": false
  },
  {
    "id": "EXT-M3-8",
    "name": "CF 112A — Petya and Strings",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/112/A\n\nТребование к реализации: сравнение строк через const char *.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/112/A",
    "tests": [],
    "hint": "сравнение строк через const char *.",
    "project": false
  },
  {
    "id": "EXT-M3-9",
    "name": "CF 281A — Word Capitalization",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/281/A\n\nТребование к реализации: изменение символа через указатель.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/281/A",
    "tests": [],
    "hint": "изменение символа через указатель.",
    "project": false
  },
  {
    "id": "EXT-M3-10",
    "name": "CF 59A — Word",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/59/A\n\nТребование к реализации: подсчет регистра.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/59/A",
    "tests": [],
    "hint": "подсчет регистра.",
    "project": false
  },
  {
    "id": "EXT-M3-11",
    "name": "CF 266A — Stones on the Table",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/266/A\n\nТребование к реализации: соседние символы через указатели.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/266/A",
    "tests": [],
    "hint": "соседние символы через указатели.",
    "project": false
  },
  {
    "id": "EXT-M3-12",
    "name": "CF 236A — Boy or Girl",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/236/A\n\nТребование к реализации: таблица встреченных символов.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/236/A",
    "tests": [],
    "hint": "таблица встреченных символов.",
    "project": false
  },
  {
    "id": "EXT-M3-13",
    "name": "CF 339A — Helpful Maths",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/339/A\n\nТребование к реализации: разбор и сортировка символов.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/339/A",
    "tests": [],
    "hint": "разбор и сортировка символов.",
    "project": false
  },
  {
    "id": "EXT-M3-14",
    "name": "CF 118A — String Task",
    "topic": "3",
    "source": "Codeforces",
    "tag": "Модуль 3",
    "condition": "Условие: https://codeforces.com/problemset/problem/118/A\n\nТребование к реализации: два указателя чтения и записи.\n\nПо возможности обходи строки указателями без индексации.",
    "url": "https://codeforces.com/problemset/problem/118/A",
    "tests": [],
    "hint": "два указателя чтения и записи.",
    "project": false
  },
  {
    "id": "EXT-M4-1",
    "name": "ACMP №14 — НОК",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=14\n\nТребование к реализации: Отдельная функция НОД.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=14",
    "tests": [],
    "hint": "Отдельная функция НОД.",
    "project": false
  },
  {
    "id": "EXT-M4-2",
    "name": "ACMP №45 — Произведение цифр",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=45\n\nТребование к реализации: Функция обработки числа.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=45",
    "tests": [],
    "hint": "Функция обработки числа.",
    "project": false
  },
  {
    "id": "EXT-M4-3",
    "name": "ACMP №47 — Наилучший делитель",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=47\n\nТребование к реализации: Функция сравнения делителей.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=47",
    "tests": [],
    "hint": "Функция сравнения делителей.",
    "project": false
  },
  {
    "id": "EXT-M4-4",
    "name": "ACMP №48 — Наихудший делитель",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=48\n\nТребование к реализации: Переиспользование функций.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=48",
    "tests": [],
    "hint": "Переиспользование функций.",
    "project": false
  },
  {
    "id": "EXT-M4-5",
    "name": "ACMP №16 — Лесенка",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=16\n\nТребование к реализации: Рекурсия с мемоизацией.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=16",
    "tests": [],
    "hint": "Рекурсия с мемоизацией.",
    "project": false
  },
  {
    "id": "EXT-M4-6",
    "name": "ACMP №24 — Вырубка деревьев",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=24\n\nТребование к реализации: Разделение алгоритма на функции.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=24",
    "tests": [],
    "hint": "Разделение алгоритма на функции.",
    "project": false
  },
  {
    "id": "EXT-M4-7",
    "name": "ACMP №31 — Неподвижные точки",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=31\n\nТребование к реализации: Рекурсивный перебор.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=31",
    "tests": [],
    "hint": "Рекурсивный перебор.",
    "project": false
  },
  {
    "id": "EXT-M4-8",
    "name": "ACMP №345 — Рекурсия",
    "topic": "4",
    "source": "ACMP",
    "tag": "Модуль 4",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=345\n\nТребование к реализации: Обход графа вызовов.\n\nВыноси алгоритм из main.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=345",
    "tests": [],
    "hint": "Обход графа вызовов.",
    "project": false
  },
  {
    "id": "EXT-M4-9",
    "name": "CF 4A — Watermelon",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/4/A\n\nТребование к реализации: функция проверки.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/4/A",
    "tests": [],
    "hint": "функция проверки.",
    "project": false
  },
  {
    "id": "EXT-M4-10",
    "name": "CF 231A — Team",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/231/A\n\nТребование к реализации: функция обработки тройки.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/231/A",
    "tests": [],
    "hint": "функция обработки тройки.",
    "project": false
  },
  {
    "id": "EXT-M4-11",
    "name": "CF 617A — Elephant",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/617/A\n\nТребование к реализации: функция вычисления.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/617/A",
    "tests": [],
    "hint": "функция вычисления.",
    "project": false
  },
  {
    "id": "EXT-M4-12",
    "name": "CF 110A — Nearly Lucky Number",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/110/A\n\nТребование к реализации: две функции проверки.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/110/A",
    "tests": [],
    "hint": "две функции проверки.",
    "project": false
  },
  {
    "id": "EXT-M4-13",
    "name": "CF 136A — Presents",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/136/A\n\nТребование к реализации: функция с указателями на массивы.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/136/A",
    "tests": [],
    "hint": "функция с указателями на массивы.",
    "project": false
  },
  {
    "id": "EXT-M4-14",
    "name": "CF 230A — Dragons",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/230/A\n\nТребование к реализации: функция сравнения для qsort.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/230/A",
    "tests": [],
    "hint": "функция сравнения для qsort.",
    "project": false
  },
  {
    "id": "EXT-M4-15",
    "name": "CF 580C — Kefa and Park",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/580/C\n\nТребование к реализации: рекурсивный DFS.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/580/C",
    "tests": [],
    "hint": "рекурсивный DFS.",
    "project": false
  },
  {
    "id": "EXT-M4-16",
    "name": "CF 339B — Xenia and Ringroad",
    "topic": "4",
    "source": "Codeforces",
    "tag": "Модуль 4",
    "condition": "Условие: https://codeforces.com/problemset/problem/339/B\n\nТребование к реализации: функция расчета расстояния.\n\nВыноси алгоритм из main.",
    "url": "https://codeforces.com/problemset/problem/339/B",
    "tests": [],
    "hint": "функция расчета расстояния.",
    "project": false
  },
  {
    "id": "EXT-M5-1",
    "name": "ACMP №1 — A+B",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=1\n\nТребование к реализации: fopen, fscanf, fprintf, fclose.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=1",
    "tests": [],
    "hint": "fopen, fscanf, fprintf, fclose.",
    "project": false
  },
  {
    "id": "EXT-M5-2",
    "name": "ACMP №2 — Сумма",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=2\n\nТребование к реализации: Проверка результата fscanf.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=2",
    "tests": [],
    "hint": "Проверка результата fscanf.",
    "project": false
  },
  {
    "id": "EXT-M5-3",
    "name": "ACMP №3 — Пятью пять — двадцать пять!",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=3\n\nТребование к реализации: Чтение и запись чисел.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=3",
    "tests": [],
    "hint": "Чтение и запись чисел.",
    "project": false
  },
  {
    "id": "EXT-M5-4",
    "name": "ACMP №5 — Статистика",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=5\n\nТребование к реализации: Запись нескольких строк.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=5",
    "tests": [],
    "hint": "Запись нескольких строк.",
    "project": false
  },
  {
    "id": "EXT-M5-5",
    "name": "ACMP №9 — Домашнее задание",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=9\n\nТребование к реализации: Чтение массива из файла.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=9",
    "tests": [],
    "hint": "Чтение массива из файла.",
    "project": false
  },
  {
    "id": "EXT-M5-6",
    "name": "ACMP №21 — Зарплата",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=21\n\nТребование к реализации: Обработка числовых записей.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=21",
    "tests": [],
    "hint": "Обработка числовых записей.",
    "project": false
  },
  {
    "id": "EXT-M5-7",
    "name": "ACMP №22 — Единицы",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=22\n\nТребование к реализации: Файловый ввод и вывод.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=22",
    "tests": [],
    "hint": "Файловый ввод и вывод.",
    "project": false
  },
  {
    "id": "EXT-M5-8",
    "name": "ACMP №32 — Годовой баланс",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=32\n\nТребование к реализации: Обработка последовательности из файла.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=32",
    "tests": [],
    "hint": "Обработка последовательности из файла.",
    "project": false
  },
  {
    "id": "EXT-M5-9",
    "name": "ACMP №43 — Нули",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=43\n\nТребование к реализации: Чтение и обработка входных данных.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=43",
    "tests": [],
    "hint": "Чтение и обработка входных данных.",
    "project": false
  },
  {
    "id": "EXT-M5-10",
    "name": "ACMP №46 — Число E",
    "topic": "5",
    "source": "ACMP",
    "tag": "Модуль 5",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=46\n\nТребование к реализации: Точное форматирование вывода.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=46",
    "tests": [],
    "hint": "Точное форматирование вывода.",
    "project": false
  },
  {
    "id": "EXT-M5-11",
    "name": "CF 158A — Next Round",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/158/A\n\nТребование к реализации: чтение списка чисел.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/158/A",
    "tests": [],
    "hint": "чтение списка чисел.",
    "project": false
  },
  {
    "id": "EXT-M5-12",
    "name": "CF 282A — Bit++",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/282/A\n\nТребование к реализации: чтение команд построчно.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/282/A",
    "tests": [],
    "hint": "чтение команд построчно.",
    "project": false
  },
  {
    "id": "EXT-M5-13",
    "name": "CF 69A — Young Physicist",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/69/A\n\nТребование к реализации: чтение трех столбцов.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/69/A",
    "tests": [],
    "hint": "чтение трех столбцов.",
    "project": false
  },
  {
    "id": "EXT-M5-14",
    "name": "CF 263A — Beautiful Matrix",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/263/A\n\nТребование к реализации: чтение матрицы.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/263/A",
    "tests": [],
    "hint": "чтение матрицы.",
    "project": false
  },
  {
    "id": "EXT-M5-15",
    "name": "CF 734A — Anton and Danik",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/734/A\n\nТребование к реализации: чтение строки из файла.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/734/A",
    "tests": [],
    "hint": "чтение строки из файла.",
    "project": false
  },
  {
    "id": "EXT-M5-16",
    "name": "CF 405A — Gravity Flip",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/405/A\n\nТребование к реализации: запись отсортированного массива.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/405/A",
    "tests": [],
    "hint": "запись отсортированного массива.",
    "project": false
  },
  {
    "id": "EXT-M5-17",
    "name": "CF 43A — Football",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/43/A\n\nТребование к реализации: чтение текстовых записей.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/43/A",
    "tests": [],
    "hint": "чтение текстовых записей.",
    "project": false
  },
  {
    "id": "EXT-M5-18",
    "name": "CF 34A — Reconnaissance 2",
    "topic": "5",
    "source": "Codeforces",
    "tag": "Модуль 5",
    "condition": "Условие: https://codeforces.com/problemset/problem/34/A\n\nТребование к реализации: чтение последовательности и запись пары индексов.\n\nПроверяй fopen и операции чтения/записи, закрывай файлы. Для Codeforces адаптируй ввод/вывод к stdin/stdout.",
    "url": "https://codeforces.com/problemset/problem/34/A",
    "tests": [],
    "hint": "чтение последовательности и запись пары индексов.",
    "project": false
  },
  {
    "id": "EXT-M6-1",
    "name": "ACMP №17 — Поле чудес",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=17\n\nТребование к реализации: Динамическое хранение последовательности.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=17",
    "tests": [],
    "hint": "Динамическое хранение последовательности.",
    "project": false
  },
  {
    "id": "EXT-M6-2",
    "name": "ACMP №20 — Пилообразная последовательность",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=20\n\nТребование к реализации: malloc и free для массива.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=20",
    "tests": [],
    "hint": "malloc и free для массива.",
    "project": false
  },
  {
    "id": "EXT-M6-3",
    "name": "ACMP №27 — Художник",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=27\n\nТребование к реализации: Динамическая матрица.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=27",
    "tests": [],
    "hint": "Динамическая матрица.",
    "project": false
  },
  {
    "id": "EXT-M6-4",
    "name": "ACMP №15 — Дороги",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=15\n\nТребование к реализации: Динамическая матрица смежности.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=15",
    "tests": [],
    "hint": "Динамическая матрица смежности.",
    "project": false
  },
  {
    "id": "EXT-M6-5",
    "name": "ACMP №41 — Сортировка подсчетом",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=41\n\nТребование к реализации: calloc для счетчиков.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=41",
    "tests": [],
    "hint": "calloc для счетчиков.",
    "project": false
  },
  {
    "id": "EXT-M6-6",
    "name": "ACMP №18 — Факториал",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=18\n\nТребование к реализации: Динамический буфер длинного числа.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=18",
    "tests": [],
    "hint": "Динамический буфер длинного числа.",
    "project": false
  },
  {
    "id": "EXT-M6-7",
    "name": "ACMP №40 — 2^N",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=40\n\nТребование к реализации: Расширение буфера через realloc.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=40",
    "tests": [],
    "hint": "Расширение буфера через realloc.",
    "project": false
  },
  {
    "id": "EXT-M6-8",
    "name": "ACMP №29 — Компьютерная игра",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=29\n\nТребование к реализации: Динамическое выделение таблицы.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=29",
    "tests": [],
    "hint": "Динамическое выделение таблицы.",
    "project": false
  },
  {
    "id": "EXT-M6-9",
    "name": "ACMP №38 — Игра — 2",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=38\n\nТребование к реализации: Динамическая таблица состояний.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=38",
    "tests": [],
    "hint": "Динамическая таблица состояний.",
    "project": false
  },
  {
    "id": "EXT-M6-10",
    "name": "ACMP №11 — Зайчик",
    "topic": "6.3",
    "source": "ACMP",
    "tag": "Модуль 6",
    "condition": "Условие: https://acmp.ru/index.asp?main=task&id_task=11\n\nТребование к реализации: Выделение массива для промежуточных результатов.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://acmp.ru/index.asp?main=task&id_task=11",
    "tests": [],
    "hint": "Выделение массива для промежуточных результатов.",
    "project": false
  },
  {
    "id": "EXT-M6-11",
    "name": "CF 160A — Twins",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/160/A\n\nТребование к реализации: malloc и qsort.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/160/A",
    "tests": [],
    "hint": "malloc и qsort.",
    "project": false
  },
  {
    "id": "EXT-M6-12",
    "name": "CF 469A — I Wanna Be the Guy",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/469/A\n\nТребование к реализации: calloc для отметок.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/469/A",
    "tests": [],
    "hint": "calloc для отметок.",
    "project": false
  },
  {
    "id": "EXT-M6-13",
    "name": "CF 228A — Is your horseshoe on the other hoof?",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/228/A\n\nТребование к реализации: динамический массив и сортировка.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/228/A",
    "tests": [],
    "hint": "динамический массив и сортировка.",
    "project": false
  },
  {
    "id": "EXT-M6-14",
    "name": "CF 337A — Puzzles",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/337/A\n\nТребование к реализации: malloc для массива переменной длины.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/337/A",
    "tests": [],
    "hint": "malloc для массива переменной длины.",
    "project": false
  },
  {
    "id": "EXT-M6-15",
    "name": "CF 474B — Worms",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/474/B\n\nТребование к реализации: динамический массив префиксных сумм.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/474/B",
    "tests": [],
    "hint": "динамический массив префиксных сумм.",
    "project": false
  },
  {
    "id": "EXT-M6-16",
    "name": "CF 520B — Two Buttons",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/520/B\n\nТребование к реализации: динамическая очередь и массив посещений.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/520/B",
    "tests": [],
    "hint": "динамическая очередь и массив посещений.",
    "project": false
  },
  {
    "id": "EXT-M6-17",
    "name": "CF 4C — Registration System",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/4/C\n\nТребование к реализации: динамическая хеш-таблица и строки.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/4/C",
    "tests": [],
    "hint": "динамическая хеш-таблица и строки.",
    "project": false
  },
  {
    "id": "EXT-M6-18",
    "name": "CF 545C — Woodcutters",
    "topic": "6.3",
    "source": "Codeforces",
    "tag": "Модуль 6",
    "condition": "Условие: https://codeforces.com/problemset/problem/545/C\n\nТребование к реализации: динамический массив структур.\n\nПроверяй выделение памяти, сохраняй исходный указатель при realloc, освобождай память. Проверяй AddressSanitizer или Valgrind.",
    "url": "https://codeforces.com/problemset/problem/545/C",
    "tests": [],
    "hint": "динамический массив структур.",
    "project": false
  },
  {
    "id": "EXT-M7-1",
    "name": "CF 546A — Soldier and Bananas",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/546/A\n\nТребование к реализации: параллельная редукция суммы.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/546/A",
    "tests": [],
    "hint": "параллельная редукция суммы.",
    "project": false
  },
  {
    "id": "EXT-M7-2",
    "name": "CF 144A — Arrival of the General",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/144/A\n\nТребование к реализации: поиск экстремумов с учетом индексов.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/144/A",
    "tests": [],
    "hint": "поиск экстремумов с учетом индексов.",
    "project": false
  },
  {
    "id": "EXT-M7-3",
    "name": "CF 200B — Drinks",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/200/B\n\nТребование к реализации: редукция среднего.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/200/B",
    "tests": [],
    "hint": "редукция среднего.",
    "project": false
  },
  {
    "id": "EXT-M7-4",
    "name": "CF 467A — George and Accommodation",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/467/A\n\nТребование к реализации: параллельный подсчет.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/467/A",
    "tests": [],
    "hint": "параллельный подсчет.",
    "project": false
  },
  {
    "id": "EXT-M7-5",
    "name": "CF 479A — Expression",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/479/A\n\nТребование к реализации: независимое вычисление выражений.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/479/A",
    "tests": [],
    "hint": "независимое вычисление выражений.",
    "project": false
  },
  {
    "id": "EXT-M7-6",
    "name": "CF 492B — Vanya and Lanterns",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/492/B\n\nТребование к реализации: поиск максимального промежутка после сортировки.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/492/B",
    "tests": [],
    "hint": "поиск максимального промежутка после сортировки.",
    "project": false
  },
  {
    "id": "EXT-M7-7",
    "name": "CF 706B — Interesting drink",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/706/B\n\nТребование к реализации: независимая обработка запросов.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/706/B",
    "tests": [],
    "hint": "независимая обработка запросов.",
    "project": false
  },
  {
    "id": "EXT-M7-8",
    "name": "CF 313B — Ilya and Queries",
    "topic": "7.1",
    "source": "Codeforces",
    "tag": "Модуль 7",
    "condition": "Условие: https://codeforces.com/problemset/problem/313/B\n\nТребование к реализации: независимые запросы после подготовки массива.\n\nРеализуй параллельную версию локально, сравни с последовательной и проверь санитайзерами. На Codeforces отправляй последовательную версию.",
    "url": "https://codeforces.com/problemset/problem/313/B",
    "tests": [],
    "hint": "независимые запросы после подготовки массива.",
    "project": false
  },
  {
    "id": "EXT-M8-1",
    "name": "CF 25A — IQ test",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/25/A\n\nТребование к реализации: модули ввода и анализа.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/25/A",
    "tests": [],
    "hint": "модули ввода и анализа.",
    "project": false
  },
  {
    "id": "EXT-M8-2",
    "name": "CF 141A — Amusing Joke",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/141/A\n\nТребование к реализации: библиотека подсчета символов.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/141/A",
    "tests": [],
    "hint": "библиотека подсчета символов.",
    "project": false
  },
  {
    "id": "EXT-M8-3",
    "name": "CF 268A — Games",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/268/A\n\nТребование к реализации: модуль обработки структур.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/268/A",
    "tests": [],
    "hint": "модуль обработки структур.",
    "project": false
  },
  {
    "id": "EXT-M8-4",
    "name": "CF 466A — Cheap Travel",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/466/A\n\nТребование к реализации: библиотека расчета стоимости.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/466/A",
    "tests": [],
    "hint": "библиотека расчета стоимости.",
    "project": false
  },
  {
    "id": "EXT-M8-5",
    "name": "CF 381A — Sereja and Dima",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/381/A\n\nТребование к реализации: модуль игровой логики.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/381/A",
    "tests": [],
    "hint": "модуль игровой логики.",
    "project": false
  },
  {
    "id": "EXT-M8-6",
    "name": "CF 451B — Sort the Array",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/451/B\n\nТребование к реализации: модуль проверки и сортировки.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/451/B",
    "tests": [],
    "hint": "модуль проверки и сортировки.",
    "project": false
  },
  {
    "id": "EXT-M8-7",
    "name": "CF 279B — Books",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/279/B\n\nТребование к реализации: библиотека обработки последовательностей.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/279/B",
    "tests": [],
    "hint": "библиотека обработки последовательностей.",
    "project": false
  },
  {
    "id": "EXT-M8-8",
    "name": "CF 158B — Taxi",
    "topic": "8.2",
    "source": "Codeforces",
    "tag": "Модуль 8",
    "condition": "Условие: https://codeforces.com/problemset/problem/158/B\n\nТребование к реализации: отдельные модули подсчета и распределения.\n\nРаздели решение на .c/.h, собери CMake и проверь CTest. На Codeforces отправляй объединённый исходник.",
    "url": "https://codeforces.com/problemset/problem/158/B",
    "tests": [],
    "hint": "отдельные модули подсчета и распределения.",
    "project": false
  }
]);



universityTasks.push(...[
  {
    id: 'PTR-1', name: 'HackerRank — Pointers in C', topic: '2', source: 'HackerRank', tag: 'Указатели',
    condition: 'В функции update получены указатели на два целых числа. Измени значения по адресам: первое должно стать суммой исходных чисел, второе — их абсолютной разностью.',
    url: 'https://www.hackerrank.com/challenges/pointer-in-c/problem', tests: [],
    hint: 'Сохрани исходные значения до изменения объектов.', project: false
  },
  {
    id: 'PTR-2', name: 'HackerRank — Students Marks Sum', topic: '2', source: 'HackerRank', tag: 'Указатель на массив',
    condition: 'Дан массив оценок, переданный в функцию как указатель. Просуммируй оценки выбранной группы студентов.',
    url: 'https://www.hackerrank.com/challenges/students-marks-sum/problem', tests: [],
    hint: 'Имя массива в параметре функции указывает на его первый элемент.', project: false
  },
  {
    id: 'PTR-3', name: 'HackerRank — 1D Arrays in C', topic: '2', source: 'HackerRank', tag: 'Массив и указатель',
    condition: 'Считай длину массива и его элементы. Создай массив динамически, найди сумму элементов и освободи выделенную память.',
    url: 'https://www.hackerrank.com/challenges/1d-arrays-in-c/problem', tests: [],
    hint: 'После malloc проверь выделение памяти; для обхода попробуй двигать указатель.', project: false
  },
  {
    id: 'PTR-4', name: 'Metanit — вывод массива через указатель', topic: '2', source: 'Metanit', tag: 'Арифметика указателей',
    condition: 'Создай массив целых чисел и выведи его элементы, проходя по массиву указателем. Для обхода используй разыменование и перемещение указателя.',
    url: 'https://metanit.com/c/practice/7.php', tests: [],
    hint: 'Начни с указателя на первый элемент и двигай его на один элемент за итерацию.', project: false
  },
  {
    id: 'PTR-5', name: 'Metanit — указатель на строку', topic: '2', source: 'Metanit', tag: 'Указатели и строки',
    condition: 'Объяви указатель на строковый литерал и выведи строку. Затем попробуй вывести её посимвольно, передвигая указатель до нулевого символа.',
    url: 'https://metanit.com/c/practice/7.php', tests: [],
    hint: 'Строка в C заканчивается символом \\0.', project: false
  },
  {
    id: 'PTR-6', name: 'Metanit — доступ к элементам массива', topic: '2', source: 'Metanit', tag: 'Арифметика указателей',
    condition: 'Для массива {3, 4, 5, 6, 7} получи третий и четвёртый элементы с помощью арифметики указателей и выведи их.',
    url: 'https://metanit.com/c/practice/7.php', tests: [],
    hint: 'Сравни выражения p + k и адрес элемента с индексом k.', project: false
  },
  {
    id: 'PTR-7', name: 'The Work Gym — Rotate three values', topic: '2', source: 'The Work Gym', tag: 'Указатели в функции',
    condition: 'Напиши функцию rotate3 с тремя указателями на целые числа. Переставь значения так, чтобы первое получило старое значение второго, второе — третьего, а третье — первого.',
    url: 'https://theworkgym.com/cpp/c-pointers-practice/', tests: [],
    hint: 'До присваиваний сохрани значение, которое иначе будет потеряно.', project: false
  },
  {
    id: 'PTR-8', name: 'The Work Gym — Add to every element', topic: '2', source: 'The Work Gym', tag: 'Указатель на массив',
    condition: 'Реализуй add_all: прибавь delta к каждому элементу диапазона [begin, end), обходя его указателем. Верни количество изменённых элементов.',
    url: 'https://theworkgym.com/cpp/c-pointers-practice/', tests: [],
    hint: 'Диапазон полуоткрытый: end уже не входит в него.', project: false
  },
  {
    id: 'PTR-9', name: 'The Work Gym — Parse a price', topic: '2', source: 'The Work Gym', tag: 'Выходные параметры',
    condition: 'Напиши parse_price для строки формата «12.05». Запиши целую часть и копейки через два выходных указателя. При неверном формате верни 0 и не меняй значения результатов.',
    url: 'https://theworkgym.com/cpp/c-pointers-practice/', tests: [],
    hint: 'Проверь точку и наличие ровно двух цифр после неё до записи выходных значений.', project: false
  },
  {
    id: 'PTR-10', name: 'The Work Gym — Last nonzero position', topic: '2', source: 'The Work Gym', tag: 'Обход массива указателем',
    condition: 'Найди индекс последнего ненулевого элемента массива. Если массив пуст или все элементы равны нулю, верни -1. Выполни поиск с конца.',
    url: 'https://theworkgym.com/cpp/c-pointers-practice/', tests: [],
    hint: 'Для обратного обхода начни с адреса последнего элемента и двигайся к началу.', project: false
  }
]);

// Заменяем только прежнюю текстовую ссылку, сохраняя требования и ID.
for(const task of universityTasks){const m=/^EXT-M(\d+)-(\d+)$/.exec(task.id);if(!m)continue;const condition=externalConditions[m[1]]?.[Number(m[2])-1];if(condition){const requirements=task.condition.replace(/^Условие: [^\n]+\n\n/, '');task.condition=condition+'\n\n'+(task.source==='ACMP'?'Формат оригинальной проверки: INPUT.TXT / OUTPUT.TXT.\n\n':'Формат оригинальной проверки: стандартный ввод и вывод.\n\n')+requirements;}}
