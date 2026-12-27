// C runs through the dedicated Cloudflare Worker and JDoodle sandbox.
const runnerDefault='https://solitary-violet-8bf3.akari1234321.workers.dev';
const runnerAccessKey='c-praktikum-compiler-access-v1';
let runnerAccess=(()=>{try{return localStorage.getItem(runnerAccessKey)||''}catch{return ''}})();
let runnerRemembered=Boolean(runnerAccess);
function runnerAccessFeedback(message){const label=document.getElementById('runner-access-state');if(label)label.textContent=message;const field=document.getElementById('runner-access');if(field)field.placeholder=runnerAccess?'Код уже введён':'Введи COMPILER_ACCESS_CODE';}
function runnerForgetAccess(){runnerAccess='';runnerRemembered=false;try{localStorage.removeItem(runnerAccessKey)}catch{}const field=document.getElementById('runner-access');if(field)field.value='';runnerAccessFeedback('Сохранённый код удалён.');}
function runnerRememberAccess(){const field=document.getElementById('runner-access');if(field?.value)runnerAccess=field.value.trim();if(!runnerAccess){runnerAccessFeedback('Сначала введи код доступа.');field?.focus();return;}try{localStorage.setItem(runnerAccessKey,runnerAccess);runnerRemembered=true;if(field)field.value='';runnerAccessFeedback('Код сохранён на этом устройстве.');}catch{runnerAccessFeedback('Не удалось сохранить код в браузере. До обновления страницы он действует.');}}

const runnerSettingsKey='c-practice-runner-config-v1';
let runnerConfig=(()=>{try{return JSON.parse(localStorage.getItem(runnerSettingsKey))||{}}catch{return {}}})();
let runnerDrafts=(()=>{try{return JSON.parse(localStorage.getItem('c-practice-code-v1'))||{}}catch{return {}}})();
let runnerCurrent='max',runnerEditor=null,runnerBusy=false,runnerGeneration=0,runnerLast=[];
const starterCode='#include <stdio.h>\n\nint main(void) {\n    // Напиши решение\n    return 0;\n}\n';
const runnerBasics=[
 {id:'max',name:'Максимум двух чисел',condition:'Считай два целых числа и выведи большее.',tests:[['5 10','10'],['10 5','10'],['7 7','7'],['-5 -2','-2'],['0 -1','0']],hint:'Сравни оба числа; отдельно проверь равенство и отрицательные значения.'},
 {id:'sum-array',name:'Сумма массива',condition:'Считай N (1 ≤ N ≤ 1000), затем N целых чисел от −10000 до 10000. Выведи сумму.',tests:[['4\n1 2 3 4','10'],['1\n-7','-7'],['5\n-2 2 0 7 -3','4']],hint:'Начальное значение аккумулятора должно быть нулём. Проверь границы цикла.'},
 {id:'gcd',name:'Наибольший общий делитель',condition:'Считай два положительных целых числа от 1 до 10⁹. Выведи их НОД.',tests:[['12 42','6'],['17 13','1'],['8 8','8'],['1 100','1']],hint:'Остаток от деления помогает уменьшить задачу. Проверь равные числа.'},
 {id:'reverse',name:'Разворот строки',condition:'Считай непустую строку из латинских букв без пробелов длиной не более 1000. Выведи её в обратном порядке.',tests:[['abcd','dcba'],['a','a'],['abba','abba']],hint:'Помни про нулевой терминатор и индекс последнего символа.'}
];
const moreTests={
 A:[['1\n999999','54'],['3\n10\n10001\n123','9'],['2\n909\n111','21']],
 B:[['0\n2 1\n3','3.00 0 1.00000\n3.00 1 1.00000\n3.00 2 1.00000'],['0.5\n0 2\n-2\n1','-2.00 0 1.00000\n1.00 0 1.00000']],
 C:[['4 2\n1 2 4 8\n1 2\n-1 1','14'],['3 1\n5 7 9\n0 2','0']],
 D:[['2\n2 3\n1 2\n2 10\n1 5\n2 0\n2 6','1 3\n2 6'],['1\n1\n1 42','1 42']],
 E:[['1 3 5\n6\n6 7 1 6 5 4','2 1'],['1 1 1\n2\n10 10','2 0']]
};
const groupHints={
 A:'Числа могут быть очень длинными: подумай о строковом представлении и обработке каждой цифры.',
 B:'Проверь начальную сумму при n=0 и то, что каждая строка соответствует своему α и n.',
 C:'Проверь первое перемещение от индекса 0 и переход через левую и правую границы массива.',
 D:'Для чётного количества сотрудников проверь среднее двух центральных значений и отбрасывание дроби.',
 E:'Флаг ставится один раз на датчик в кадре. Проверь строгое сравнение с Q и сброс флагов между кадрами.'
};
function runnerTasks(){
 const contest=kr7Groups.flatMap(g=>g.tasks.map(t=>({id:t[0],name:t[0]+' · '+t[1],condition:g.statement+'\n'+t[2]+'\nВвод: '+g.input+'\nВывод: '+g.output,tests:[[g.exampleIn,g.exampleOut],...(moreTests[t[0][0]]||[])],hint:groupHints[t[0][0]],mode:t[0][0],tag:t[3]})));
 const labs=kr7PracticeGroups.flatMap(g=>g.tasks.map(t=>({id:t[0],name:t[0]+' · '+t[1],condition:t[2],tests:[],hint:'Проверь требования задания, затем самостоятельно задай входные данные. Для задач без строгого формата вывода автоматическая проверка не настроена.',tag:g.title.includes('OpenMP')?'OpenMP':'POSIX threads'})));
 return [...runnerBasics,...contest,...labs,...universityTasks,{id:'custom',name:'Свободный запуск',condition:'Введи произвольный код C17 и свои входные данные.',tests:[],hint:'Сравни свой вывод с ожидаемым вручную.'}];
}
const runnerGet=id=>runnerTasks().find(t=>t.id===id)||runnerTasks()[0];
const runnerLink=id=>'<a class="btn" href="#problem/'+esc(id)+'">Писать код</a>';
function runnerSave(){try{localStorage.setItem('c-practice-code-v1',JSON.stringify(runnerDrafts));localStorage.setItem(runnerSettingsKey,JSON.stringify(runnerConfig));}catch{}}
function runnerReadEditor(){return runnerEditor?runnerEditor.getValue():document.getElementById('c-source')?.value||'';}
function runnerPage(id){
 const t=runnerGet(id||'max');runnerCurrent=t.id;runnerEditor=null;runnerLast=[];
 return '<div class="problem-workspace"><section class="runner-challenge'+(getStatus(t.id)==='done'?' is-solved':'')+'"><h1>'+esc(t.name)+'</h1><p style="white-space:pre-line">'+esc(t.condition)+'</p>'+(t.url?'<div class="actions"><a class="btn" href="'+esc(t.url)+'" target="_blank" rel="noopener noreferrer">Решить на стороннем сайте ('+esc(t.source)+')</a></div><p class="meta">После принятия решения отметь статус здесь.</p>':'')+'<span class="meta">'+(t.tests.length?t.tests.length+' открытых тестов · проверка вывода':'Только произвольный запуск')+'</span>'+markButtons(kr7Items.includes(t.id)?'kr7':'runner',t.id)+(t.tests.length?'<hr><h3>Пример</h3><div class="meta">Ввод</div><pre>'+esc(t.tests[0][0])+'</pre><div class="meta">Вывод</div><pre>'+esc(t.tests[0][1])+'</pre>':'')+'</section><div class="runner-grid"><section class="runner-panel"><div class="actions"><strong>main.c</strong><span class="meta">C17 · GCC 15.2.1 / JDoodle</span></div><textarea id="c-source" spellcheck="false" aria-label="Исходный код C">'+esc(runnerDrafts[t.id]??starterCode)+'</textarea><label for="runner-access">Код доступа к компилятору</label><input id="runner-access" type="password" autocomplete="off" placeholder="'+(runnerAccess?'Код уже введён':'Введи COMPILER_ACCESS_CODE')+'"><p class="meta">20 кредитов в день на весь аккаунт · один запуск = один кредит. Код доступа по умолчанию действует до обновления страницы.</p><div class="runner-actions"><button class="btn" id="runner-remember-access">Запомнить на этом устройстве</button><button class="btn" id="runner-forget-access">Забыть код</button></div><p class="meta" id="runner-access-state" aria-live="polite">'+(runnerRemembered?'Код сохранён на этом устройстве.':'Сохраняй код только на личном устройстве.')+'</p><div class="runner-actions"><button class="btn primary" id="runner-run">Запустить</button><button class="btn" id="runner-check" '+(!t.tests.length?'disabled':'')+'>Проверить тесты'+(t.tests.length?' · '+t.tests.length+' запусков':'')+'</button><button class="btn" id="runner-reset">Очистить код</button></div><label for="runner-stdin">Входные данные (stdin)</label><textarea id="runner-stdin" spellcheck="false">'+esc(t.tests[0]?.[0]||'')+'</textarea><details><summary>Настройки среды</summary><p class="meta">Сервис запуска: JDoodle через Cloudflare Worker. Ключи JDoodle хранятся на сервере.</p><label for="runner-mentor-url">Адрес собственного API наставника (необязательно)</label><input id="runner-mentor-url" type="url" value="'+esc(runnerConfig.mentor||'')+'" placeholder="https://your-backend.example"><button class="btn" id="runner-save-settings">Сохранить настройки</button><p class="meta">Не вводи API-ключи в браузер. Для подключения платных сервисов используй свой сервер. Код и ввод передаются компилятору при запуске; при запросе анализа — выбранному API наставника.</p></details></section><section class="runner-panel"><h3>Результат выполнения</h3><div id="runner-output" aria-live="polite"><p class="meta">Результаты появятся после запуска.</p></div><h3 style="margin-top:22px">Наставник</h3><div class="runner-actions"><button class="btn" data-mentor-mode="hint">Лёгкая подсказка</button><button class="btn" data-mentor-mode="error">Найти ошибку</button><button class="btn" data-mentor-mode="review">Ревью кода</button><button class="btn" data-mentor-mode="optimize">Оптимизация</button><button class="btn" data-mentor-mode="full">Полный разбор</button></div><div id="runner-mentor" aria-live="polite"><p class="meta">Без внешнего API доступны локальные подсказки; ИИ-ревью требует настроенного сервера.</p></div><details><summary>О проверке</summary><p>JDoodle возвращает объединённый вывод и диагностику, без надёжного отдельного статуса программы. Совпадение открытых тестов не гарантирует корректность алгоритма, успешное завершение или отсутствие гонок. При совпадении всех открытых тестов задача автоматически отмечается решённой. Тесты доступны в клиенте; скрытые тесты требуют собственного сервера. Для POSIX threads и OpenMP передаются соответствующие флаги, если сервис разрешает.</p></details></section></div></div>';
}
function runnerPrepare(){
 const source=document.getElementById('c-source');if(!source)return;
 if(typeof CodeMirror!=='undefined'){
  runnerEditor=CodeMirror.fromTextArea(source,{lineNumbers:true,mode:'text/x-csrc',theme:document.body.classList.contains('dark')?'material-darker':'default',indentUnit:4,tabSize:4,indentWithTabs:false});
  runnerEditor.on('change',()=>{runnerDrafts[runnerCurrent]=runnerEditor.getValue();runnerSave();});
 }else if(!source.dataset.tabFallback){source.dataset.tabFallback='1';source.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const p=source.selectionStart;source.setRangeText('    ',p,source.selectionEnd,'end');runnerDrafts[runnerCurrent]=source.value;runnerSave();}});}
}
function runnerURL(x){const u=new URL(x);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('Нужен HTTPS-адрес.');return u.href.replace(/\/$/,'');}
function runnerB64(s){const bytes=new TextEncoder().encode(s);let b='';for(const x of bytes)b+=String.fromCharCode(x);return btoa(b);}
function runnerDecode(s){if(!s)return '';return new TextDecoder().decode(Uint8Array.from(atob(s),x=>x.charCodeAt(0)));}
async function runnerFetch(base,path,init){const r=await fetch(base+path,{...init,signal:AbortSignal.timeout(20000),headers:{...(init?.headers||{}),'Accept':'application/json'}});const raw=await r.text();let j;try{j=JSON.parse(raw)}catch{j={message:raw.slice(0,200)}}if(!r.ok)throw Error('HTTP '+r.status+': '+(j.error||j.message||'сервер отклонил запрос'));return j;}
async function runnerSubmit(code,input,t){
 if(!runnerAccess)throw Error('Введи свой код COMPILER_ACCESS_CODE, заданный в Cloudflare.');
 const mode=t.tag?.includes('OpenMP')||t.name.includes('OpenMP')?'openmp':/POSIX|Mutex|Atomic|threads/i.test(t.tag||'')||/POSIX|pthread/.test(t.name)?'pthread':'plain';
 const response=await fetch(runnerDefault+'/run',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+runnerAccess},body:JSON.stringify({code,stdin:input,mode}),signal:AbortSignal.timeout(32000),redirect:'error',cache:'no-store'});
 let result;try{result=await response.json()}catch{throw Error('Компилятор вернул некорректный ответ (HTTP '+response.status+').');}
 if(response.status===401){runnerForgetAccess();throw Error('Неверный код доступа. Введи COMPILER_ACCESS_CODE из Cloudflare.');}
 if(!response.ok||Number(result.statusCode)!==200)throw Error('Ошибка сервиса (HTTP '+response.status+'). Возможно, исчерпаны 20 дневных кредитов или JDoodle недоступен.');
 if(typeof result.output!=='string')throw Error('Компилятор не вернул вывод.');
 return {status:{id:3},stdout:result.output,time:result.cpuTime,memory:result.memory,combined:true};
}
const outTokens=s=>String(s??'').trim().split(/\s+/).filter(Boolean);
function runnerCompare(actual, expected,mode){
 if(mode==='D'||mode==='B'){
  const parse=s=>String(s??'').trim().split(/\r?\n/).filter(l=>l.trim()).map(l=>outTokens(l)).sort((a,b)=>Number(a[0])-Number(b[0])||Number(a[1])-Number(b[1]));
  const a=parse(actual),b=parse(expected);if(a.length!==b.length)return false;
  return a.every((r,i)=>r.length===b[i].length&&r.every((v,j)=>{if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v))return false; return mode==='B'&&j===2?Math.abs(Number(v)-Number(b[i][j]))<=0.00005+1e-10:Number(v)===Number(b[i][j]);}));
 }
 return outTokens(actual).join(' ')===outTokens(expected).join(' ');
}
const runnerStatuses={3:'Выполнено',4:'Неверный ответ',5:'Превышено время',6:'Ошибка компиляции',7:'Ошибка выполнения',8:'Ошибка выполнения',9:'Ошибка выполнения',10:'Ошибка выполнения',11:'Ошибка выполнения',12:'Ошибка выполнения',13:'Внутренняя ошибка сервиса',14:'Ошибка запуска'};
function runnerResult(r,input,expected,index,mode){
 const ok=r.status?.id===3&&expected!==null&&runnerCompare(r.stdout,expected,mode);
 const label=expected!==null&&r.status?.id===3?(ok?'Вывод совпал':'Вывод не совпал'):(r.combined?'Ответ компилятора':runnerStatuses[r.status?.id]||r.status?.description||'Ошибка');
 return '<div class="runner-result"><h3 class="'+(expected===null?'':ok?'runner-ok':'runner-bad')+'">'+(index===null?'':('Тест '+(index+1)+' · '))+esc(label)+'</h3><p class="meta">'+esc(r.time||'—')+' с · '+esc(r.memory||'—')+' КБ</p><div class="meta">Ввод</div><pre>'+esc(input||'(пусто)')+'</pre>'+(expected!==null?'<div class="meta">Ожидалось</div><pre>'+esc(expected)+'</pre>':'')+'<div class="meta">Вывод / диагностика</div><pre>'+esc(r.stdout||'(пусто)')+'</pre>'+((r.compile_output||r.stderr||r.message)?'<div class="meta">Диагностика</div><pre>'+esc([r.compile_output,r.stderr,r.message].filter(Boolean).join('\n'))+'</pre>':'')+'</div>';
}
async function runnerExecute(check){
 if(runnerBusy)return;const t=runnerGet(runnerCurrent), code=runnerReadEditor(), container=document.getElementById('runner-output');if(!code.trim()){container.textContent='Введи код.';return;}
 const field=document.getElementById('runner-access');if(field?.value)runnerAccess=field.value.trim();if(!runnerAccess){container.textContent='Введи код доступа к компилятору (COMPILER_ACCESS_CODE).';field?.focus();return;}
 const generation=++runnerGeneration;runnerBusy=true;runnerLast=[];
 const jobs=check?t.tests.map(([input,expected])=>({input,expected})):[{input:document.getElementById('runner-stdin').value,expected:null}];
 if(!jobs.length){runnerBusy=false;return;}
 document.getElementById('runner-run').disabled=true;document.getElementById('runner-check').disabled=true;container.textContent='Отправляю код в JDoodle…';
 try{
  let pass=0,html='';
  for(let i=0;i<jobs.length;i++){
   if(generation!==runnerGeneration)break;
   const {input,expected}=jobs[i],r=await runnerSubmit(code,input,t);
   if(generation!==runnerGeneration)break;
   const ok=r.status?.id===3&&(expected===null||runnerCompare(r.stdout,expected,t.mode));if(ok)pass++;
   runnerLast.push({input,expected,status:r.status?.id,output:r.stdout,diagnostic:[r.compile_output,r.stderr,r.message].filter(Boolean).join('\n'),ok});
   html+=runnerResult(r,input,expected,check?i:null,t.mode);
   container.innerHTML=(check?'<p class="meta">Совпало '+pass+' из '+jobs.length+' открытых тестов</p>':'')+html;
   if(r.status?.id===6||r.status?.id===13||r.status?.id===14)break;
  }
  if(generation===runnerGeneration&&check&&jobs.length>0&&pass===jobs.length){setStatus(t.id,'done');container.insertAdjacentHTML('beforeend','<p class="runner-ok">✓ Все открытые тесты прошли. Задача отмечена решённой.</p>');}
 }catch(e){if(generation===runnerGeneration)container.innerHTML='<p class="runner-bad">'+esc(String(e.message||e))+'</p><p>Проверь код доступа, остаток кредитов в JDoodle или повтори позже. Черновик сохранён.</p>';}
 finally{if(generation===runnerGeneration){runnerBusy=false;const a=document.getElementById('runner-run'),b=document.getElementById('runner-check');if(a)a.disabled=false;if(b)b.disabled=!t.tests.length;}}
}
async function runnerMentor(mode){
 const t=runnerGet(runnerCurrent),box=document.getElementById('runner-mentor');const code=runnerReadEditor();
 const generic={hint:t.hint,error:runnerLast.find(x=>x.diagnostic)?.diagnostic?'Посмотри первую строку диагностического сообщения компилятора выше, затем проверь соответствующую строку кода.':runnerLast.some(x=>!x.ok)?'Сравни первый непройденный тест: вход, ожидаемый и фактический вывод. Проверь формат, границы и условия.':'Сначала запусти код; без диагностики нельзя надёжно указать конкретную ошибку.',review:'Проверь соответствие формата ввода/вывода, обработку граничных случаев, инициализацию и проверки ошибок. Для многопоточности проверь жизненный цикл потоков и синхронизацию.',optimize:'Оцени число итераций и объём памяти относительно ограничений. Избегай повторных вычислений и лишней синхронизации, но сначала добейся корректности.',full:'Полный персональный разбор доступен после подключения серверного ИИ-наставника. Локальная подсказка: '+t.hint};
 if(!runnerConfig.mentor){box.textContent=generic[mode];return;}
 box.textContent='Анализирую решение на настроенном сервере…';
 try{const r=await runnerFetch(runnerURL(runnerConfig.mentor),'/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,code,task:t.condition,results:runnerLast})});box.textContent=r.text||'Сервер не вернул объяснение.';}catch(e){box.textContent='ИИ-наставник недоступен: '+e.message+'\n'+generic[mode];}
}
document.addEventListener('input',e=>{if(e.target.id==='runner-access'){runnerAccess=e.target.value.trim();if(runnerRemembered){try{localStorage.removeItem(runnerAccessKey)}catch{}runnerRemembered=false;}runnerAccessFeedback('Новый код не сохранён.');}if(e.target.id==='c-source'){runnerDrafts[runnerCurrent]=e.target.value;runnerSave();}});
document.addEventListener('change',e=>{if(e.target.id==='runner-task'){runnerDrafts[runnerCurrent]=runnerReadEditor();runnerSave();location.hash='#problem/'+e.target.value;}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='runner-remember-access')runnerRememberAccess();
 else if(b.id==='runner-forget-access')runnerForgetAccess();
 else if(b.id==='runner-run')runnerExecute(false);
 else if(b.id==='runner-check')runnerExecute(true);
 else if(b.id==='runner-reset'){if(confirm('Очистить только текущий черновик кода?')){runnerDrafts[runnerCurrent]=starterCode;if(runnerEditor)runnerEditor.setValue(starterCode);else document.getElementById('c-source').value=starterCode;runnerSave();}}
 else if(b.id==='runner-save-settings'){try{delete runnerConfig.url;const mentor=document.getElementById('runner-mentor-url').value.trim();runnerConfig.mentor=mentor?runnerURL(mentor):'';runnerSave();document.getElementById('runner-output').textContent='Настройки сохранены. Проверь подключение запуском.';}catch(e){document.getElementById('runner-output').textContent=e.message;}}
 else if(b.dataset.mentorMode)runnerMentor(b.dataset.mentorMode);
});

