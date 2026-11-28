const startBtn=document.getElementById('start');
const star=document.getElementById('star');
const area=document.getElementById('playArea');
const scoreEl=document.getElementById('score');
const message=document.getElementById('message');
let score=0, remaining=20, timer=null, playing=false;
function moveStar(){const maxX=area.clientWidth-42,maxY=area.clientHeight-45;star.style.left=Math.max(4,Math.random()*maxX)+'px';star.style.top=Math.max(4,Math.random()*maxY)+'px';}
function finish(){playing=false;clearInterval(timer);star.style.display='none';startBtn.disabled=false;startBtn.textContent='다시 하기';message.textContent=`게임 종료! ${score}점을 모았어요. 다시 도전해 보세요.`;}
startBtn.addEventListener('click',()=>{clearInterval(timer);score=0;remaining=20;playing=true;scoreEl.textContent=score;message.textContent='별을 찾아보세요!';star.style.display='block';startBtn.disabled=true;startBtn.textContent='게임 진행 중';moveStar();timer=setInterval(()=>{remaining--;if(remaining<=0)finish();},1000);});
star.addEventListener('click',()=>{if(!playing)return;score++;scoreEl.textContent=score;moveStar();});
