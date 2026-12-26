const markStore = 'c-practice-bookmarks-v1';
let studyMarks=(()=>{try{const x=JSON.parse(localStorage.getItem(markStore));return x&&typeof x==='object'?x:{};}catch{return {};}})();
let studyMode='favorite';
function markKey(kind,id){return kind+':'+id;}
function isMarked(kind,id,type){return !!studyMarks[markKey(kind,id)]?.[type];}
function markButtons(kind,id){
 return '<div class="mark-buttons">'+[['favorite','★','В избранное'],['hard','!','Сложная']].map(([type,icon,label])=>{
 const on=isMarked(kind,id,type);
 return '<button type="button" class="mark-btn '+(on?'marked':'')+'" data-study-kind="'+esc(kind)+'" data-study-id="'+esc(id)+'" data-study-type="'+type+'" aria-pressed="'+on+'" title="'+label+'">'+icon+' <span>'+label+'</span></button>';
 }).join('')+'</div>';
}
function studyPage(){
 const quizTasks=tasks.filter(x=>isMarked('quiz',x.id,studyMode));
 const contest=kr7Groups.map(g=>{const list=g.tasks.filter(t=>isMarked('kr7',t[0],studyMode));return list.length?'<h3>'+esc(g.title)+'</h3>'+list.map(t=>kr7Card(g,t)).join(''):''}).join('');
 const practice=kr7PracticeGroups.map(g=>{const list=g.tasks.filter(t=>isMarked('kr7',t[0],studyMode));return list.length?'<h3>'+esc(g.title)+'</h3>'+list.map(kr7PracticeCard).join(''):''}).join('');
 const codeTasks=runnerBasics.filter(t=>isMarked('runner',t.id,studyMode));
 const n=codeTasks.length+quizTasks.length+kr7Items.filter(id=>isMarked('kr7',id,studyMode)).length;
 return '<h1>Избранное и сложные задачи</h1><p>Собственная подборка для повторного решения. Отметки сохраняются в браузере.</p><div class="tabs">'+[['favorite','★ Избранное'],['hard','! Сложные']].map(([v,l])=>'<button class="tab '+(studyMode===v?'selected':'')+'" data-study-mode="'+v+'">'+l+'</button>').join('')+'</div><p class="meta">'+n+' заданий</p>'+(!n?'<div class="empty">Добавь задачи с помощью ★ или ! в практике.</div>':'')+(quizTasks.length?'<h2>Теоретические тесты</h2>'+quizTasks.map(x=>quiz(x.id,chapters[x.i].n+' · '+x.title,x.q,x.opts,x.correct,x.why,x.code||null)).join(''):'')+(codeTasks.length?'<h2>Задачи с компилятором</h2>'+codeTasks.map(t=>'<section class="quiz"><h3>'+esc(t.name)+'</h3>'+markButtons('runner',t.id)+'<p>'+esc(t.condition)+'</p>'+runnerLink(t.id)+'</section>').join(''):'')+(contest||practice?'<h2>Программирование · модуль 7</h2>'+contest+practice:'');
}
function studyReset(){studyMarks={};try{localStorage.removeItem(markStore)}catch{}}
document.addEventListener('click',e=>{
 const mode=e.target.closest('button[data-study-mode]');if(mode){studyMode=mode.dataset.studyMode;render();return;}
 const b=e.target.closest('button[data-study-type]');if(!b)return;
 const {studyKind:kind,studyId:id,studyType:type}=b.dataset;
 if(!['favorite','hard'].includes(type)||!['quiz','kr7','runner'].includes(kind))return;
 const key=markKey(kind,id);studyMarks[key]??={}; const on=studyMarks[key][type]=!isMarked(kind,id,type);
 try{localStorage.setItem(markStore,JSON.stringify(studyMarks))}catch{}
 if(location.hash.startsWith('#favorites')||(location.hash.startsWith('#practice')&&['favorite','hard'].includes(catalogFilter)||location.hash.startsWith('#tests')&&['favorite','hard'].includes(filter))||(location.hash.startsWith('#kr7')&&['favorite','hard'].includes(kr7Filter))){render();return;}
 for(const same of document.querySelectorAll('button[data-study-kind]'))if(same.dataset.studyKind===kind&&same.dataset.studyId===id&&same.dataset.studyType===type){same.classList.toggle('marked',on);same.setAttribute('aria-pressed',String(on));}
});
