const $ = id => document.getElementById(id);

function updateProfile(){
  const name = $('nameInput').value.trim() || 'Student';
  $('welcomeName').textContent = name;
  localStorage.setItem('twinName', name);
  localStorage.setItem('twinCourse', $('courseInput').value);
  localStorage.setItem('twinFocus', $('focusInput').value);
}
$('editBtn').addEventListener('click', () => {
  $('nameInput').focus();
  updateProfile();
});
['nameInput','courseInput','focusInput'].forEach(id => $(id).addEventListener('change', updateProfile));

const savedName = localStorage.getItem('twinName');
if(savedName){ $('nameInput').value=savedName; $('welcomeName').textContent=savedName; }
if(localStorage.getItem('twinCourse')) $('courseInput').value=localStorage.getItem('twinCourse');
if(localStorage.getItem('twinFocus')) $('focusInput').value=localStorage.getItem('twinFocus');

function addListItem(inputId,listId,storageKey){
  const value=$(inputId).value.trim();
  if(!value) return;
  const li=document.createElement('li'); li.textContent=value;
  $(listId).appendChild(li); $(inputId).value='';
  const items=[...$(listId).children].map(item=>item.textContent);
  localStorage.setItem(storageKey,JSON.stringify(items));
  if(storageKey==='twinGoals') $('goalCount').textContent=items.length;
}
$('addGoal').addEventListener('click',()=>addListItem('goalInput','goalList','twinGoals'));
$('addActivity').addEventListener('click',()=>addListItem('activityInput','activityList','twinActivities'));
$('goalInput').addEventListener('keydown',e=>{if(e.key==='Enter') $('addGoal').click()});
$('activityInput').addEventListener('keydown',e=>{if(e.key==='Enter') $('addActivity').click()});

function restoreList(key,listId){
  const saved=JSON.parse(localStorage.getItem(key)||'null');
  if(saved){$(listId).innerHTML='';saved.forEach(value=>{const li=document.createElement('li');li.textContent=value;$(listId).appendChild(li)});}
}
restoreList('twinGoals','goalList'); restoreList('twinActivities','activityList');
$('goalCount').textContent=$('goalList').children.length;
$('skillCount').textContent='4';
$('progressBar').style.width='68%';

new Chart($('progressChart'),{
  type:'line',
  data:{labels:['Week 1','Week 2','Week 3','Week 4','Week 5'],datasets:[{label:'Learning progress',data:[20,32,45,54,68],borderWidth:3,tension:.35,fill:true}]},
  options:{responsive:true,scales:{y:{beginAtZero:true,max:100}},plugins:{legend:{display:false}}}
});
