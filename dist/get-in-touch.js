const today = new Date();
today.setHours(0,0,0,0);
const view = new Date(today.getFullYear(),today.getMonth(),1);
let selected=new Date(today), chosenTime=null, twelve=false;
const timezone=Intl.DateTimeFormat().resolvedOptions().timeZone;
zone.textContent=timezone;
function renderTimes(){
  dayTitle.textContent=format(selected);
  slots.replaceChildren();
  for(let minutes=9*60;minutes<=21*60+30;minutes+=30){
    const at=new Date(selected);at.setMinutes(minutes);
    if(at<=new Date())continue;
    const button=document.createElement('button');
    button.type='button';
    button.textContent=at.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',hour12:twelve});
    button.setAttribute('aria-pressed',String(+at===+chosenTime));
    button.onclick=()=>{chosenTime=at;renderTimes();slots.querySelector('[aria-pressed=true]').focus();};
    slots.append(button);
  }
  if(!slots.children.length)slots.textContent='Choose another day for a later time.';
  picked.textContent=chosenTime?'Preferred call · '+chosenTime.toLocaleString()+' · '+timezone:'Choose a day and time to include a call preference.';
}
clockMode.onclick=()=>{twelve=!twelve;clockMode.textContent=twelve?'Switch to 24h':'Switch to 12h';renderTimes();};
const format = date => date.toLocaleDateString(undefined,{dateStyle:'long'});
function draw(){
  month.textContent=view.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  prev.disabled=view.getFullYear()===today.getFullYear() && view.getMonth()===today.getMonth();
  days.replaceChildren();
  for(const name of ['Su','Mo','Tu','We','Th','Fr','Sa']){
    const label=document.createElement('small');label.textContent=name;days.append(label);
  }
  for(let i=0;i<view.getDay();i++)days.append(document.createElement('span'));
  for(let date=new Date(view);date.getMonth()===view.getMonth();date.setDate(date.getDate()+1)){
    const day=new Date(date),button=document.createElement('button');
    button.type='button';button.textContent=day.getDate();button.disabled=day<today;
    button.setAttribute('aria-label',format(day));button.setAttribute('aria-pressed',String(+day===+selected));
    button.onclick=()=>{selected=day;chosenTime=null;renderTimes();draw();days.querySelector('[aria-pressed=true]').focus();};
    days.append(button);
  }
}
prev.onclick=()=>{view.setMonth(view.getMonth()-1);draw();};
nextMonth.onclick=()=>{view.setMonth(view.getMonth()+1);draw();};
draw();renderTimes();
if (document.referrer) {
  const previous = new URL(document.referrer);
  const contactPage = /\/(contact|get-in-touch)(\.html)?\/?$/.test(previous.pathname);
  if (previous.origin === location.origin && !contactPage) closeTouch.href = previous.href;
}
document.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const body=[data.get('name'),data.get('email'),data.get('service'),data.get('brief'),chosenTime?'Preferred call: '+chosenTime.toLocaleString()+' · '+timezone:''].join('\n');
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([body],{type:'text/plain'}));
  link.download='dencrypton-enquiry.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
