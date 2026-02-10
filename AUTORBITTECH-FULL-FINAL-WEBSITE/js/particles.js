
const c=document.getElementById("particles"),x=c.getContext("2d");
c.width=innerWidth;c.height=innerHeight;
let p=[];for(let i=0;i<120;i++){p.push({x:Math.random()*c.width,y:Math.random()*c.height,
vx:(Math.random()-.5),vy:(Math.random()-.5)})}
function d(){x.clearRect(0,0,c.width,c.height);
p.forEach(a=>{a.x+=a.vx;a.y+=a.vy;
if(a.x<0||a.x>c.width)a.vx*=-1;if(a.y<0||a.y>c.height)a.vy*=-1;
x.fillStyle="#4fd1ff";x.beginPath();x.arc(a.x,a.y,2,0,Math.PI*2);x.fill()});
requestAnimationFrame(d)}d();
