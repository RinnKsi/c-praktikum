// Последовательный тест. Прежние ID и накопленные результаты остаются в app.js.
const testSessionKey='c-practice-test-session-v1';
let testSession=(()=>{try{return JSON.parse(localStorage.getItem(testSessionKey))||null}catch{return null}})();
function saveTestSession(){try{localStorage.setItem(testSessionKey,JSON.stringify(testSession))}catch{}}
function testQuestions(i){return tasks.filter(t=>t.i===i)}
function testStart(i){const qs=testQuestions(i);if(!qs.length)return;testSession={chapter:i,ids:qs.map(t=>t.id),answers:{},pos:0};saveTestSession();location.hash='#tests/'+i+'/0';render()}
function testSessionValid(i){
 if(testSession?.chapter!==i||!Array.isArray(testSession.ids)||!testSession.ids.length||!testSession.answers||!testSession.ids.every(id=>tasks.some(t=>t.id===id&&t.i===i)))return false;
 // Append newly added questions to an existing session without losing its answers.
 const missing=testQuestions(i).map(t=>t.id).filter(id=>!testSession.ids.includes(id));
 if(missing.length){testSession.ids.push(...missing);saveTestSession()}
 return true;
}
function testPage(a,b){
 const valid=a!==undefined&&/^\d+$/.test(a)&&chapters[Number(a)];
 const i=valid?Number(a):-1;
 if(!valid||b===undefined){
 return '<h1>Тесты</h1><div class="list">'+chapterOrder.map(({c,i:j})=>{
  const qs=testQuestions(j),right=qs.filter(q=>solved[q.id]).length,active=j===i;
  return '<section class="card test-topic"><a class="topic" href="#tests'+(active?'':'/'+j)+'"><div class="grow"><strong>Модуль '+esc(c.n)+' — '+esc(c.title)+'</strong><span class="meta">'+qs.length+' вопросов · '+right+' решено</span></div><span class="quiet">'+(active?'−':'+')+'</span></a>'+(active?'<div class="actions"><button class="btn primary" data-test-start="'+j+'">Пройти тест</button>'+(testSessionValid(j)?'<a class="btn" href="#tests/'+j+'/'+Math.min(testSession.pos,testSession.ids.length)+'">Продолжить</a>':'')+'</div>':'')+'</section>';
 }).join('')+'</div>';
 }
 if(!testSessionValid(i))return '<h1>'+esc(chapters[i].title)+'</h1><p>Начни тест по этой теме.</p><button class="btn primary" data-test-start="'+i+'">Пройти тест</button> <a class="btn" href="#tests/'+i+'">К темам</a>';
 const n=testSession.ids.length, raw=Number(b), p=Number.isInteger(raw)?Math.min(Math.max(0,raw),n):0;
 const answeredCount=Object.keys(testSession.answers).length,firstUnanswered=testSession.ids.findIndex(id=>!Object.hasOwn(testSession.answers,id));
 const pos=firstUnanswered<0?p:Math.min(p,firstUnanswered);
 testSession.pos=pos;saveTestSession();
 const top='<a class="quiet" href="#tests/'+i+'">‹ К списку тем</a><h1>'+esc(chapters[i].title)+'</h1>';
 if(pos===n){const right=testSession.ids.filter(id=>testSession.answers[id]?.correct).length;return top+'<section class="card"><h2>Тест завершён</h2><p><strong>'+right+' из '+n+' правильных ответов</strong></p>'+bar(right,n)+'<div class="actions"><button class="btn primary" data-test-start="'+i+'">Пройти ещё раз</button><a class="btn" href="#tests">Все темы</a></div></section>'}
 const q=tasks.find(t=>t.id===testSession.ids[pos]), previous=testSession.answers[q.id],locked=!!previous,disabled=locked?' disabled':'';
 const opts=Array.isArray(q.opts)?'<div class="options">'+q.opts.map(o=>'<label class="option"><input type="radio" name="ans" value="'+esc(o)+'"'+(locked&&previous.answer===o?' checked':'')+disabled+' required><span>'+esc(o)+'</span></label>').join('')+'</div>':'<input class="answer" name="ans" value="'+esc(previous?.answer||'')+'" autocomplete="off" placeholder="Введи ответ" aria-label="Ответ" required'+disabled+'>';
 return top+'<div class="article"><p class="meta">Вопрос '+(pos+1)+' из '+n+'</p>'+bar(answeredCount,n)+'<section class="quiz"><p class="meta">'+esc(q.title)+'</p>'+markButtons('quiz',q.id)+'<h3>'+esc(q.q)+'</h3>'+(q.code?'<pre><code>'+esc(q.code)+'</code></pre>':'')+'<form class="sequentialQuiz" data-id="'+esc(q.id)+'">'+opts+(!locked?'<button class="btn primary" type="submit">Проверить ответ</button>':'<div class="feedback '+(previous.correct?'good':'bad')+'" aria-live="polite">'+(previous.correct?'Верно! ':'Неверно. Правильный ответ: '+esc(q.correct)+'. ')+esc(q.why)+'</div>')+'</form><div class="actions next">'+(pos>0?'<a class="btn" href="#tests/'+i+'/'+(pos-1)+'">Предыдущий вопрос</a>':'<span></span>')+(locked?'<a class="btn primary" href="#tests/'+i+'/'+(pos+1)+'">'+(pos===n-1?'Завершить тест':'Следующий вопрос')+'</a>':'')+'</div></section></div>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-test-start]');if(!b)return;testStart(Number(b.dataset.testStart))});
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches('.sequentialQuiz'))return;e.preventDefault();const q=tasks.find(t=>t.id===f.dataset.id);if(!q||!testSessionValid(q.i)||testSession.answers[q.id])return;const answer=new FormData(f).get('ans');if(answer===null)return;const correct=compare(answer,q.correct);testSession.answers[q.id]={answer,correct};attempts[q.id]??={right:0,wrong:0};if(correct){attempts[q.id].right++;solved[q.id]=true}else attempts[q.id].wrong++;save();saveTestSession();render()});
