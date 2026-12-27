let current=1, timer=null;
function go(n){if(timer){clearInterval(timer);timer=null}document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));document.getElementById('s'+n).classList.add('active');current=n;document.getElementById('pageLabel').textContent=String(n).padStart(2,'0')+' / 07';document.getElementById('progressFill').style.width=(n/7*100)+'%';window.scrollTo({top:0,behavior:'smooth'});if(n===3)fireworks()}
function startCountdown(){if(timer)return;let n=5;const num=document.getElementById('countNum'),hint=document.getElementById('countHint');document.getElementById('countButton').classList.add('counting');hint.textContent='Here comes a brand new beginning…';timer=setInterval(()=>{n--;if(n>0){num.textContent=n}else{clearInterval(timer);timer=null;go(3);confetti(100)}},850)}
const blessingData=[
  {title:'A YEAR FULL OF LOVE',label:'LOVE',message:'May your heart always feel cherished. May genuine love find you, beautiful friendships stay beside you, and every day remind you that you are worthy of kindness, care, and happiness.'},
  {title:'DREAMS TURN INTO SUCCESS',label:'SUCCESS',message:'May every effort bring you closer to your dreams. May new doors open, confidence guide your steps, and your hard work bloom into achievements bigger and brighter than you imagined.'},
  {title:'PEACE IN EVERY MOMENT',label:'PEACE',message:'May calm find you in busy days and hope stay with you through every challenge. May your home be warm, your mind be at ease, and your heart feel safe and grateful.'},
  {title:'ENDLESS LITTLE JOYS',label:'HAPPINESS',message:'May laughter fill your days, wonderful surprises find you, and countless little moments make life beautiful. May you keep smiling and sharing your light wherever you go.'}
];
function bless(i){
  const wish=blessingData[i];
  document.getElementById('detailLabel').textContent=wish.label+' · YOUR 2027 WISH';
  document.getElementById('detailTitle').textContent=wish.title;
  document.getElementById('detailMessage').textContent=wish.message;
  document.getElementById('blessingDetail').classList.add('open');
  document.querySelectorAll('.blessings button').forEach((b,j)=>b.classList.toggle('selected',i===j));
}
function closeBlessing(){
  document.getElementById('blessingDetail').classList.remove('open');
  document.querySelectorAll('.blessings button').forEach(b=>b.classList.remove('selected'));
}
function confetti(amount=65){const layer=document.getElementById('confetti');layer.innerHTML='';const colors=['#f5dca7','#fff3dd','#b87955','#d89b69','#f1c6a8'];for(let i=0;i<amount;i++){let e=document.createElement('i');e.className='confetti';e.style.left=Math.random()*100+'%';e.style.background=colors[i%colors.length];e.style.animationDuration=(3+Math.random()*4)+'s';e.style.animationDelay=Math.random()*1.5+'s';e.style.transform='rotate('+Math.random()*360+'deg)';layer.appendChild(e)}setTimeout(()=>layer.innerHTML='',8500)}
function fireworks(){confetti(115);const scene=document.getElementById('celebrationScene');if(scene){scene.classList.remove('celebrate');void scene.offsetWidth;scene.classList.add('celebrate')}}
function replay(){document.getElementById('countNum').textContent='5';document.getElementById('countHint').textContent='Make a wish before the new year begins.';closeBlessing();go(1)}
document.getElementById('progressFill').style.width='14.285%';
