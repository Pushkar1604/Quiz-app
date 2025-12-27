const questions = [
  {q:'2+2=?', opts:['3','4','5'], a:1},
  {q:'Capital of India?', opts:['Mumbai','Delhi','Kolkata'], a:1},
  {q:'HTML stands for?', opts:['Hypertext','Home','Hyperlink'], a:0}
];
const quiz = document.getElementById('quiz'), timerEl = document.getElementById('timer'), result = document.getElementById('result');
let current = 0, score=0, secs=60, t;
document.getElementById('start').addEventListener('click', start);
function start(){
  current=0; score=0; secs=60; renderQ(); clearInterval(t);
  t=setInterval(()=>{secs--; timerEl.textContent='Time: '+secs; if(secs<=0){clearInterval(t); finish()}},1000);
}
function renderQ(){
  const q = questions[current];
  quiz.innerHTML = `<h3>${q.q}</h3>` + q.opts.map((o,i)=>`<button onclick="answer(${i})">${o}</button>`).join('');
}
window.answer = i=>{
  if(i===questions[current].a) score++;
  current++;
  if(current>=questions.length) finish(); else renderQ();
}
function finish(){ clearInterval(t); quiz.innerHTML=''; result.textContent = `Score ${score}/${questions.length}`; }
