const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand =document.querySelector(".second");

function setClock (){
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();
const secondAngle = seconds * 6;
const minuteAngle = minutes * 6 + seconds * 0.1;
const hourAngle = (hours % 12) * 30 + minutes * 0.5;
secondHand.style.transform = `translate(-50%, -100%) rotate(${secondAngle}deg)`;
minuteHand.style.transform =`translate(-50%, -100%) rotate(${minuteAngle}deg)`;
hourHand.style.transform =`translate(-50%, -100%) rotate(${hourAngle}deg)`;
console.log(hourAngle, minuteAngle, secondAngle);
}
setInterval(setClock, 1000);
setClock()