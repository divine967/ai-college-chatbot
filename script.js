// AI College Chatbot - logic (JavaScript)
// Developed by Krishna Kumar Bharti (BCA)
// Scratch se seekhne ke liye: data, calculations aur button actions yahin hain.
// Data browser ke LocalStorage me save hota hai, server ki zaroorat nahi.

function toast(m){let t=document.getElementById('toast');t.textContent=m;t.style.opacity=1;
setTimeout(()=>t.style.opacity=0,2600)}
function downloadCSV(name,rows){let csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download=name;a.click();toast('CSV file download ho gayi')}
function barChart(id,labels,vals,color){let c=document.getElementById(id);if(!c)return;
let x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
let max=Math.max(...vals,1),bw=c.width/(labels.length*1.6);
vals.forEach((v,i)=>{let h=v/max*(c.height-55),px=30+i*(bw*1.6);
x.fillStyle=color||'#4f46e5';x.beginPath();x.roundRect(px,c.height-32-h,bw,h,5);x.fill();
x.fillStyle='#1e293b';x.font='bold 13px Arial';x.fillText(v,px,c.height-38-h);
x.font='12px Arial';x.fillText(labels[i],px,c.height-12);});}

const INTENTS=[
{keys:['admission','apply','form','dakhila','नामांकन'],ans:'Admission ke liye college office se form lein ya website par online apply karein. Documents: 10th/12th marksheet, Aadhaar card, 4 photo.'},
{keys:['fee','fees','paisa','फीस','shulk'],ans:'BCA fees lagbhag Rs.15,000 per semester hai. 2 installment me de sakte hain. Late fees Rs.100/month hai.'},
{keys:['exam','pariksha','परीक्षा','date sheet'],ans:'Semester exam December aur May me hota hai. Date sheet exam se 15 din pehle notice board par lagti hai.'},
{keys:['library','book','kitab','पुस्तकालय'],ans:'Library subah 9 se shaam 5 baje tak khulti hai. Ek student 3 books 14 din ke liye le sakta hai. Late par Rs.5/day fine hai.'},
{keys:['hostel','छात्रावास'],ans:'Hostel boys aur girls dono ke liye hai. Monthly charge khana sahit lagbhag Rs.3,500 hai. Warden office se form milega.'},
{keys:['scholarship','chhatravritti','छात्रवृत्ति'],ans:'Bihar Post Matric Scholarship ke liye online apply karein. Income certificate aur caste certificate zaroori hai.'},
{keys:['course','bca','subject','syllabus'],ans:'BCA me Programming (C/Java), DBMS, Web Technology, Computer Network, Operating System jaise subjects hain.'},
{keys:['timing','time','kab khulta','samay'],ans:'College subah 9:30 se dopahar 3:30 tak chalta hai, Monday to Saturday.'},
{keys:['placement','job','naukri','नौकरी'],ans:'Final year me placement cell companies bulata hai. Pichhle saal students ko IT support aur data entry roles mile the.'},
{keys:['hello','hi','namaste','नमस्ते','hey'],ans:'Namaste! Main College AI Assistant hoon. Admission, fees, exam, library, hostel, scholarship ya placement ke baare me poochiye.'},
{keys:['thank','dhanyavaad','shukriya','धन्यवाद'],ans:'Dhanyavaad! Aur kuch jaanna ho to bina jhijhak poochiye.'}];
let history=[];
function bubble(text,me,conf){
 let d=document.createElement('div');
 d.style.cssText='max-width:80%;padding:11px 14px;border-radius:14px;margin:8px 0;line-height:1.45;'+
 (me?'background:#4f46e5;color:#fff;margin-left:auto;border-bottom-right-radius:4px'
    :'background:#eef2ff;border:1px solid #c7d2fe;border-bottom-left-radius:4px');
 d.innerHTML=text+(conf?'<br><small>Intent confidence: '+conf+'%</small>':'');
 chat.appendChild(d);chat.scrollTop=chat.scrollHeight;
 history.push((me?'You: ':'Bot: ')+text);}
function detect(q){
 q=q.toLowerCase();let best=null,bestScore=0;
 for(let it of INTENTS){
  let score=0;for(let k of it.keys)if(q.includes(k))score+=k.length;
  if(score>bestScore){bestScore=score;best=it}}
 if(!best)return{ans:'Maaf kijiye, ye samajh nahi aaya. Admission, fees, exam, library, hostel ya scholarship ke baare me poochiye.',conf:0};
 return{ans:best.ans,conf:Math.min(98,55+bestScore*4)};}
function ask(q){
 bubble(q,true);
 let typing=document.createElement('div');
 typing.style.cssText='max-width:80%;padding:11px 14px;border-radius:14px;margin:8px 0;background:#eef2ff';
 typing.textContent='Bot type kar raha hai...';chat.appendChild(typing);
 chat.scrollTop=chat.scrollHeight;
 setTimeout(()=>{typing.remove();let r=detect(q);bubble(r.ans,false,r.conf)},800);}
function send(){let v=msg.value.trim();if(!v)return;msg.value='';ask(v)}
function exportChat(){downloadCSV('chat-history.csv',history.map(h=>[h]))}
['Admission kaise lein?','Fees kitni hai?','Exam kab hai?','Library timing?','Scholarship kaise milegi?','Placement hota hai?']
.forEach(q=>{let b=document.createElement('button');b.className='gray';b.textContent=q;
 b.onclick=()=>ask(q);quick.appendChild(b);});
bubble('Namaste! Main <b>College AI Assistant</b> hoon. Hindi ya English, kisi me bhi sawal poochiye.',false);
