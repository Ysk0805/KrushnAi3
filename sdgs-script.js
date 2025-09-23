// SDGs Questionnaire Script

// Goals → Targets → Questions
const sdgsTree = {
  'SDG 1: No Poverty': {
    'Poverty Reduction Initiatives': [
      'Does your company have initiatives/programs that support poverty reduction (internally or in communities)?',
      'Do you provide a living wage to all employees?',
      'How do you assess suppliers for fair wages and labour conditions?',
      'Provide data on employees covered by wage policies.',
      { table: {
          title: 'Wage Coverage',
          columns: ['Category','Total Employees','Covered by Living Wage Policy','% Coverage','Notes'],
          rows: [ ['Direct Employees','','','',''], ['Contract Workers','','','',''], ['Supply Chain Workers','','','',''] ]
        }}
    ]
  },
  'SDG 2: Zero Hunger': {
    'Food Security and Nutrition': [
      'Do you support food security initiatives (donations, nutrition programs, community farming)?',
      'Do you source agricultural products responsibly (e.g., sustainable, certified supply)?',
      'Provide data on food/nutrition benefits provided to employees.'
    ]
  },
  'SDG 3: Good Health & Well-Being': {
    'Health and Safety Programs': [
      'Describe workplace health and safety policies.',
      'Report on occupational injury/illness rates.',
      'Do you offer employee wellness and mental health programs?',
      'Provide health insurance coverage details.',
      { table: {
          title: 'Health & Safety Performance',
          columns: ['Metric','Current Year','Previous Year','Target','Notes'],
          rows: [ ['Lost Time Injury Frequency Rate (LTIFR)','','','',''], ['Work-related fatalities','','','',''], ['Employees with health insurance (%)','','','',''] ]
        }}
    ]
  },
  'SDG 4: Quality Education': {
    'Education and Training': [
      'Do you invest in employee training & development (hours per FTE)?',
      'Do you support education initiatives in communities?',
      'Provide examples of partnerships with schools/universities.'
    ]
  },
  'SDG 5: Gender Equality': {
    'Gender Equality and Inclusion': [
      'What is your gender equality policy?',
      'Provide gender-disaggregated workforce data.',
      'Do you have targets for women in leadership?',
      { table: {
          title: 'Gender Representation',
          columns: ['Category','Male (%)','Female (%)','Other (%)','Notes'],
          rows: [ ['Board of Directors','','','',''], ['Senior Management','','','',''], ['Workforce Total','','','',''] ]
        }}
    ]
  },
  'SDG 6: Clean Water & Sanitation': {
    'Water Management': [
      'How much water does your company withdraw annually?',
      'Do you treat and recycle wastewater?',
      'Any community water/sanitation projects supported?'
    ]
  },
  'SDG 7: Affordable & Clean Energy': {
    'Clean Energy Transition': [
      'What % of your energy comes from renewable sources?',
      'Do you have targets for clean energy transition?',
      'Provide details of energy efficiency initiatives.',
      { table: {
          title: 'Energy Mix',
          columns: ['Energy Source','Consumption (MWh)','% of Total','Notes'],
          rows: [ ['Renewable','','',''], ['Non-renewable','','',''] ]
        }}
    ]
  },
  'SDG 8: Decent Work & Economic Growth': {
    'Decent Work and Job Creation': [
      'What is your policy on fair wages, safe work, and decent jobs?',
      'Provide job creation figures.',
      'Describe training programs and apprenticeships.'
    ]
  },
  'SDG 9: Industry, Innovation & Infrastructure': {
    'Innovation and Infrastructure': [
      'Do you invest in R&D for sustainable innovation?',
      'Describe infrastructure projects supported (internal & external).',
      'Provide data on patents, clean tech innovations, or digitalization projects.'
    ]
  },
  'SDG 10: Reduced Inequalities': {
    'Inequality Reduction': [
      'How do you address income inequality in your workforce?',
      'Provide pay ratio data (CEO-to-median worker).',
      'Describe policies for inclusion of marginalized groups.'
    ]
  },
  'SDG 11: Sustainable Cities & Communities': {
    'Sustainable Urban Development': [
      'Describe your contribution to sustainable urban development (e.g., housing, transport, waste).',
      'Any CSR initiatives for local community resilience?'
    ]
  },
  'SDG 12: Responsible Consumption & Production': {
    'Circular Economy and Waste Management': [
      'Do you track material use and waste generation?',
      'Provide waste diversion/recycling data.',
      'Describe initiatives to reduce consumption and promote circular economy.',
      { table: {
          title: 'Waste Management',
          columns: ['Waste Type','Generated (tonnes)','Recycled (%)','Disposed (%)','Notes'],
          rows: [ ['Hazardous Waste','','','',''], ['Non-hazardous Waste','','','',''], ['Electronic Waste','','','',''] ]
        }}
    ]
  },
  'SDG 13: Climate Action': {
    'Climate Change Mitigation and Adaptation': [
      'Provide Scope 1, 2, 3 emissions data.',
      'Do you have science-based GHG reduction targets?',
      'Describe adaptation/resilience strategies.'
    ]
  },
  'SDG 14: Life Below Water': {
    'Marine Ecosystem Protection': [
      'Do your operations affect marine ecosystems (spills, discharges)?',
      'Provide details of prevention measures.',
      'Any marine biodiversity protection projects supported?'
    ]
  },
  'SDG 15: Life on Land': {
    'Terrestrial Ecosystem Conservation': [
      'Do you assess biodiversity impacts of your operations?',
      'Provide land use/rehabilitation data.',
      'Describe partnerships for conservation.'
    ]
  },
  'SDG 16: Peace, Justice & Strong Institutions': {
    'Ethics and Governance': [
      'Do you have an anti-corruption policy and training?',
      'Provide data on corruption/anti-competitive cases.',
      'Describe grievance mechanisms and access to remedy.'
    ]
  },
  'SDG 17: Partnerships for the Goals': {
    'Multi-stakeholder Partnerships': [
      'List global/national partnerships (UNGC, PRI, GRI, SASB, SBTi).',
      'Do you participate in collective initiatives on sustainability?',
      'Provide examples of collaborations that advanced SDG outcomes.'
    ]
  }
};

let answers = {}; // key -> value
let customQuestions = [];
let currentContext = { type: null, goal: null, target: null };

function goBackToDataUpload(){ window.location.href = 'data-upload.html'; }

document.addEventListener('DOMContentLoaded', () => {
  // Load saved state
  try {
    const a = localStorage.getItem('sdgs-answers');
    const c = localStorage.getItem('sdgs-custom-questions');
    if (a) answers = JSON.parse(a);
    if (c) customQuestions = JSON.parse(c);
  } catch {}
  renderGoals();
});

function renderGoals(){
  const container = document.getElementById('sdgs-sections');
  container.innerHTML = '';
  Object.keys(sdgsTree).forEach(goal => {
    const section = document.createElement('div');
    section.className = 'sasb-section';
    const header = document.createElement('div');
    header.className = 'section-header';
    
    // Create relevance selection controls
    const relevanceControls = document.createElement('div');
    relevanceControls.className = 'relevance-controls';
    relevanceControls.innerHTML = `
      <div class="relevance-option">
        <input type="radio" id="relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}" name="relevance-${goal.replace(/[^a-zA-Z0-9]/g, '-')}" value="relevant" onchange="updateSDGRelevance('${goal}', 'relevant')">
        <label for="relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}">Relevant</label>
      </div>
      <div class="relevance-option">
        <input type="radio" id="not-relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}" name="relevance-${goal.replace(/[^a-zA-Z0-9]/g, '-')}" value="not-relevant" onchange="updateSDGRelevance('${goal}', 'not-relevant')">
        <label for="not-relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}">Not Relevant</label>
      </div>
      <div class="report-option">
        <input type="checkbox" id="report-${goal.replace(/[^a-zA-Z0-9]/g, '-')}" onchange="updateSDGReporting('${goal}', this.checked)">
        <label for="report-${goal.replace(/[^a-zA-Z0-9]/g, '-')}">Report</label>
      </div>
    `;
    
    header.innerHTML = `
      <div class="section-icon">🌍</div>
      <span>${goal}</span>
      <div class="expand-icon">▼</div>
    `;
    
    const sub = document.createElement('div');
    sub.className = 'sub-standards';
    sub.style.display='none';
    header.onclick = () => { sub.style.display = sub.style.display==='none'?'block':'none'; header.classList.toggle('expanded'); showGoal(goal); };
    
    Object.keys(sdgsTree[goal]).forEach(target => {
      const row = document.createElement('div');
      row.className = 'disclosure-type';
      row.textContent = target;
      row.onclick = (e)=>{ e.stopPropagation(); showTarget(goal, target); };
      sub.appendChild(row);
    });
    
    section.appendChild(header);
    section.appendChild(relevanceControls);
    section.appendChild(sub);
    container.appendChild(section);
  });
  
  // Load saved relevance and reporting preferences
  loadSDGPreferences();
}

// Function to update SDG relevance
function updateSDGRelevance(goal, relevance) {
  const sdgData = JSON.parse(localStorage.getItem('sdgData') || '{}');
  if (!sdgData[goal]) {
    sdgData[goal] = {};
  }
  sdgData[goal].relevance = relevance;
  localStorage.setItem('sdgData', JSON.stringify(sdgData));
  
  // Update visual state
  updateSDGVisualState(goal);
}

// Function to update SDG reporting preference
function updateSDGReporting(goal, shouldReport) {
  const sdgData = JSON.parse(localStorage.getItem('sdgData') || '{}');
  if (!sdgData[goal]) {
    sdgData[goal] = {};
  }
  sdgData[goal].reporting = shouldReport;
  localStorage.setItem('sdgData', JSON.stringify(sdgData));
  
  // Update visual state
  updateSDGVisualState(goal);
}

// Function to load saved SDG preferences
function loadSDGPreferences() {
  const sdgData = JSON.parse(localStorage.getItem('sdgData') || '{}');
  Object.keys(sdgsTree).forEach(goal => {
    const goalData = sdgData[goal];
    if (goalData) {
      // Set relevance
      if (goalData.relevance) {
        const relevanceInput = document.getElementById(`relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}`);
        const notRelevantInput = document.getElementById(`not-relevant-${goal.replace(/[^a-zA-Z0-9]/g, '-')}`);
        if (goalData.relevance === 'relevant' && relevanceInput) {
          relevanceInput.checked = true;
        } else if (goalData.relevance === 'not-relevant' && notRelevantInput) {
          notRelevantInput.checked = true;
        }
      }
      
      // Set reporting
      if (goalData.reporting !== undefined) {
        const reportInput = document.getElementById(`report-${goal.replace(/[^a-zA-Z0-9]/g, '-')}`);
        if (reportInput) {
          reportInput.checked = goalData.reporting;
        }
      }
    }
    updateSDGVisualState(goal);
  });
}

// Function to update visual state based on relevance and reporting
function updateSDGVisualState(goal) {
  const sdgData = JSON.parse(localStorage.getItem('sdgData') || '{}');
  const goalData = sdgData[goal] || {};
  
  // Find the section element
  const sections = document.querySelectorAll('.sasb-section');
  sections.forEach(section => {
    const header = section.querySelector('.section-header span');
    if (header && header.textContent === goal) {
      const sectionElement = section;
      
      // Remove existing state classes
      sectionElement.classList.remove('relevant', 'not-relevant', 'reporting', 'not-reporting');
      
      // Add appropriate state classes
      if (goalData.relevance === 'relevant') {
        sectionElement.classList.add('relevant');
      } else if (goalData.relevance === 'not-relevant') {
        sectionElement.classList.add('not-relevant');
      }
      
      if (goalData.reporting === true) {
        sectionElement.classList.add('reporting');
      } else if (goalData.reporting === false) {
        sectionElement.classList.add('not-reporting');
      }
    }
  });
}

function showGoal(goal){
  currentContext = { type: 'goal', goal, target: null };
  document.getElementById('content-title').textContent = goal;
  document.getElementById('content-description').textContent = 'Add notes or custom questions for this goal, or pick a target on the left.';
  const container = document.getElementById('questions-container');
  container.innerHTML = '';
  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToGoals()">Back to Goals</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function showTarget(goal, target){
  currentContext = { type: 'target', goal, target };
  document.getElementById('content-title').textContent = `${target}`;
  document.getElementById('content-description').textContent = `${goal}`;
  const container = document.getElementById('questions-container');
  container.innerHTML = '';

  const items = sdgsTree[goal][target];
  items.forEach((item, idx) => {
    if (typeof item === 'string') {
      container.appendChild(createQuestionBlock(goal, target, idx, item));
    } else if (item.table) {
      container.appendChild(createTableBlock(goal, target, idx, item.table));
    }
  });

  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToGoals()">Back to Goals</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function createQuestionBlock(goal, target, idx, text){
  const code = `${goal} / ${target}`;
  const id = `${btoa(code)}-${idx}`;
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `question-${id}`;
  const saved = answers[id] || '';
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">${target}</div>
      <div class="question-actions">
        <button class="btn-edit" onclick="editQuestion('${id}')">Edit</button>
        <button class="btn-not-relevant" onclick="markNotRelevant('${id}')">Not Relevant</button>
      </div>
    </div>
    <div class="question-content">
      <div class="question-text">${text}</div>
      <textarea class="answer-input" data-question-id="${id}" placeholder="Enter your answer here...">${saved}</textarea>
    </div>`;
  return wrap;
}

function createTableBlock(goal, target, idx, table){
  const code = `${goal} / ${target}`;
  const id = `${btoa(code)}-table-${idx}`;
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `table-${id}`;
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">${target}</div>
      <div class="question-actions">
        <button class="btn-edit" onclick="editTableTitle('${id}')">Edit</button>
      </div>
    </div>
    <div class="question-content">
      <div class="question-text" id="title-${id}">${table.title}</div>
      <div class="table-actions">
        <button class="table-btn" onclick="addRow('${id}')">Add Row</button>
        <button class="table-btn" onclick="addColumn('${id}')">Add Column</button>
        <button class="table-btn" onclick="deleteRow('${id}')">Delete Row</button>
        <button class="table-btn" onclick="deleteColumn('${id}')">Delete Column</button>
      </div>
      <table class="data-table" id="tbl-${id}"></table>
    </div>`;
  // render table
  setTimeout(() => {
    renderTable(`tbl-${id}`, table.columns, table.rows);
  }, 10);
  return wrap;
}

function renderTable(tid, columns, rows){
  const t = document.getElementById(tid);
  if (!t) {
    console.error('Table element not found with ID:', tid);
    return;
  }
  t.innerHTML = '';
  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  columns.forEach(c=>{ const th=document.createElement('th'); th.textContent=c; trh.appendChild(th); });
  thead.appendChild(trh); t.appendChild(thead);
  const tbody = document.createElement('tbody');
  rows.forEach(r=>{ const tr=document.createElement('tr'); r.forEach(cell=>{ const td=document.createElement('td'); td.contentEditable='true'; td.textContent=cell; tr.appendChild(td); }); tbody.appendChild(tr); });
  t.appendChild(tbody);
}

function addRow(id){ const t=document.getElementById(`tbl-${id}`); const cols=t.querySelector('thead tr').children.length; const tr=document.createElement('tr'); for(let i=0;i<cols;i++){ const td=document.createElement('td'); td.contentEditable='true'; tr.appendChild(td);} t.querySelector('tbody').appendChild(tr);} 
function deleteRow(id){ const tb=document.getElementById(`tbl-${id}`).querySelector('tbody'); if(tb.lastElementChild) tb.removeChild(tb.lastElementChild); }
function addColumn(id){ const t=document.getElementById(`tbl-${id}`); const th=document.createElement('th'); th.textContent=''; t.querySelector('thead tr').appendChild(th); t.querySelectorAll('tbody tr').forEach(tr=>{ const td=document.createElement('td'); td.contentEditable='true'; tr.appendChild(td); }); }
function deleteColumn(id){ const t=document.getElementById(`tbl-${id}`); const headerRow=t.querySelector('thead tr'); if(headerRow.children.length<=1) return; const colIndex=headerRow.children.length-1; headerRow.removeChild(headerRow.lastElementChild); t.querySelectorAll('tbody tr').forEach(tr=>{ tr.removeChild(tr.children[colIndex-0]); }); }
function editTableTitle(id){ const el=document.getElementById(`title-${id}`); const next=prompt('Edit table title:', el.textContent); if(next && next.trim()) el.textContent = next.trim(); }

function editQuestion(id){ const el=document.getElementById(`question-${id}`); const qt=el.querySelector('.question-text'); const cur=qt.textContent; const next=prompt('Edit question text:', cur); if(next && next.trim()!==cur){ qt.textContent=next.trim(); answers[`${id}-edited`]=next.trim(); saveAnswers(); } }
function markNotRelevant(id){ const el=document.getElementById(`question-${id}`); const input=el.querySelector('.answer-input'); input.value='Not Relevant'; input.style.backgroundColor='#f8f9fa'; input.style.color='#6c757d'; input.disabled=true; answers[id]='Not Relevant'; saveAnswers(); }

function addCustomQuestion(){
  const txt = prompt('Enter your custom question:');
  if(!txt || !txt.trim()) return;
  const container = document.getElementById('questions-container');
  const actions = container.querySelector('.section-actions');
  const entry = { id: `custom-${Date.now()}`, text: txt.trim(), context: { ...currentContext } };
  customQuestions.push(entry);
  const node = createQuestionBlock(entry.context.goal || 'Custom', entry.context.target || 'Custom', Date.now(), txt.trim());
  node.querySelector('.question-code').textContent = entry.context.target ? 'CUSTOM' : 'GOAL';
  container.insertBefore(node, actions);
}

function saveAnswers(){
  document.querySelectorAll('.answer-input').forEach(el=>{ const qid = el.getAttribute('data-question-id'); if(qid) answers[qid]=el.value; });
  localStorage.setItem('sdgs-answers', JSON.stringify(answers));
  localStorage.setItem('sdgs-custom-questions', JSON.stringify(customQuestions));
  alert('Answers saved successfully!');
}

function backToGoals(){
  const c=document.getElementById('questions-container');
  c.innerHTML = `<div class="welcome-message"><div class="welcome-icon"></div><h3>Select a goal to begin</h3></div>`;
  document.getElementById('content-title').textContent='Select a goal to begin';
  document.getElementById('content-description').textContent='Left: goals & targets • Right: questions & tables';
}
