const today = new Date();
today.setHours(0,0,0,0);
const view = new Date(today.getFullYear(),today.getMonth(),1);
let selected;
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
    button.onclick=()=>{selected=day;picked.textContent='Preferred date · '+format(day);draw();days.querySelector('[aria-pressed=true]').focus();};
    days.append(button);
  }
}
prev.onclick=()=>{view.setMonth(view.getMonth()-1);draw();};
nextMonth.onclick=()=>{view.setMonth(view.getMonth()+1);draw();};
draw();
if(document.referrer && new URL(document.referrer).origin===location.origin)closeTouch.href=document.referrer;
document.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const body=[data.get('name'),data.get('email'),data.get('brief'),selected?'Preferred date: '+format(selected):''].join('\n');
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([body],{type:'text/plain'}));
  link.download='dencrypton-enquiry.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
