const enquiryNames=["Website Development", "SEO", "Performance Marketing", "SMM", "Creative & Video Production", "Business Technology & Automation"];
const enquiryRoutes=["website-development.html", "seo.html", "performance-marketing.html", "smm.html", "creative-video-production.html", "business-technology-automation.html"];
{
const chooser=document.querySelector('.chooser'), form=document.querySelector('form');
let choice=Math.max(0,enquiryRoutes.indexOf(location.pathname.split('/').pop().replace(/(?:\.html)?$/,'.html')));
const buttons=[];
const labels=['Websites','SEO','Paid ads','Social media','Film & photography','Automation'];
for(const indices of [[0,1,2],[3,4,5]]){
  const row=document.createElement('div');
  row.className='pillrow';
  indices.forEach(i=>{
    const b=document.createElement('button');
    b.textContent=labels[i]; b.setAttribute('aria-label',enquiryNames[i]);
    b.onclick=()=>{choice=i;buttons.forEach((button,n)=>button.setAttribute('aria-pressed',n===i));};
    b.setAttribute('aria-pressed',choice===i);row.append(b);buttons.push(b);
  });
  chooser.querySelector('.pillrows').append(row);
}
document.getElementById('next').onclick=()=>{chooser.hidden=true;form.hidden=false;document.getElementById('chosen').textContent=enquiryNames[choice];form.elements.name.focus();};
document.getElementById('back').onclick=()=>{form.hidden=true;chooser.hidden=false;buttons[choice].focus();};
form.onsubmit=e=>{
  e.preventDefault();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([[enquiryNames[choice],form.elements.name.value,form.elements.email.value,form.elements.brief.value].join('\n')],{type:'text/plain'}));
  a.download='dencrypton-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  form.querySelector('[role=status]').textContent='Your brief is ready to save. No enquiry has been sent.';
};
}
