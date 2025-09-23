// UNGC Questionnaire Script

// Principles → Indicators → Questions
const ungcTree = {
  'Principle 1 & 2: Human Rights': {
    'Human Rights Policy & Governance': [
      'Does your organization have a formal Human Rights policy aligned with international standards (e.g., UN Guiding Principles on Business and Human Rights)?',
      'How is this policy communicated internally (employees, contractors) and externally (suppliers, customers, communities)?',
      'Who is responsible at the management/board level for oversight of human rights issues?'
    ],
    'Due Diligence & Risk Assessment': [
      'Do you conduct human rights impact assessments across operations and supply chains?',
      'Please describe the process for identifying, preventing, and mitigating human rights risks.',
      'Provide examples of actions taken to address any identified human rights risks.'
    ],
    'Reporting & Incidents': [
      'In the reporting period, were there any reported cases of human rights violations linked to your business operations or supply chain? If yes, describe the incidents and actions taken.',
      'Do you track and publicly disclose human rights performance indicators (e.g., grievance cases resolved, trainings conducted)?',
      { table: {
          title: 'Human Rights Incidents Summary',
          columns: ['Category','Number of Cases Reported','Number Resolved','Status of Resolution','Notes'],
          rows: [ ['Employee-related','','','',''], ['Supply chain','','','',''], ['Community-related','','','',''] ]
        }}
    ]
  },
  'Principle 3, 4 & 5: Labour Standards': {
    'Freedom of Association & Collective Bargaining': [
      'Does the company recognize and respect the right of employees to form or join trade unions?',
      'What proportion of your workforce is covered by collective bargaining agreements?',
      { table: {
          title: 'Collective Bargaining Coverage',
          columns: ['Region / Unit','Total Employees','Covered by Agreements','% Covered'],
          rows: [['Example','','',''],['Total','','','']]
        }},
      'Describe any worker engagement forums or grievance mechanisms available.'
    ],
    'Elimination of Forced & Compulsory Labour': [
      'Do you have policies prohibiting forced, bonded, or compulsory labour?',
      'How do you monitor compliance across your operations and supply chain?',
      'Were there any reported cases of forced labour during the reporting year?'
    ],
    'Abolition of Child Labour': [
      'What policies and due diligence mechanisms are in place to prevent child labour in your operations and supply chain?',
      'Do you require suppliers to certify compliance with child labour regulations?',
      'Were any instances of child labour identified in the reporting period?'
    ],
    'Non-Discrimination and Equal Opportunity': [
      'What is your policy on non-discrimination, diversity, and equal opportunity?',
      { table: {
          title: 'Workforce Composition by Category',
          columns: ['Category','Male (%)','Female (%)','Other / Not Disclosed (%)','Notes'],
          rows: [['Senior management','','','',''],['Middle management','','','',''],['Technical staff','','','',''],['Total workforce','','','','']]
        }},
      { table: {
          title: 'Age Group Distribution',
          columns: ['Age Group','% of Workforce'],
          rows: [['<30 years',''],['30–50 years',''],['>50 years','']]
        }},
      'Describe measures taken to promote workplace diversity and inclusion.'
    ]
  },
  'Principle 7, 8 & 9: Environment': {
    'Environmental Policy & Oversight': [
      'Do you have an environmental policy aligned with global standards (e.g., ISO 14001, GRI, SASB)?',
      'Who in the organization has oversight responsibility for environmental performance (e.g., Board, ESG committee)?'
    ],
    'Environmental Risk & Impact Management': [
      'Have you conducted an environmental risk assessment across operations?',
      'Describe how you apply the precautionary principle in decision-making (e.g., new projects, expansions).',
      'Provide details of your environmental management systems (EMS) in place.'
    ],
    'Resource Use & Emissions': [
      'Provide data on energy consumption, water use, waste generation, and GHG emissions.',
      { table: {
          title: 'Resource & Emissions Summary',
          columns: ['Indicator','Unit','Current Year','Previous Year','Target','Notes'],
          rows: [
            ['Energy consumption','MWh','','','',''],
            ['Water withdrawal','m³','','','',''],
            ['Waste generated','tonnes','','','',''],
            ['Scope 1 GHG emissions','tCO₂e','','','',''],
            ['Scope 2 GHG emissions','tCO₂e','','','',''],
            ['Scope 3 GHG emissions (if available)','tCO₂e','','','','']
          ]
        }},
      'What progress has been made toward achieving these targets?'
    ],
    'Environmental Initiatives & Technology': [
      'Describe any initiatives taken to promote environmental responsibility among employees, suppliers, and communities.',
      'Provide examples of clean technologies, renewable energy, or circular economy practices adopted in your operations.'
    ]
  },
  'Principle 10: Anti-Corruption': {
    'Anti-Corruption Policy & Practices': [
      'Do you have a formal anti-corruption or anti-bribery policy?',
      'How is the policy communicated and enforced across the organization and supply chain?',
      'Are employees required to undergo anti-corruption training? Provide participation rates if available.',
      { table: {
          title: 'Anti-Corruption Training Coverage',
          columns: ['Category','Total Employees','Trained','% Coverage'],
          rows: [['Senior management','','',''],['Middle management','','',''],['All employees','','','']]
        }}
    ],
    'Monitoring & Reporting': [
      'Do you have mechanisms for whistleblowing and anonymous reporting of unethical practices?',
      'In the reporting year, were there any confirmed incidents of corruption or bribery?',
      { table: {
          title: 'Corruption Incidents',
          columns: ['Year','No. of Cases Reported','No. Substantiated','Corrective Actions Taken','Notes'],
          rows: [['','','','','']]
        }},
      'Describe any corrective actions taken in response to such incidents.'
    ],
    'External Engagement': [
      'Is your organization a member of any collective action initiatives against corruption (e.g., Transparency International)?',
      'How do you evaluate suppliers and partners for compliance with anti-corruption standards?'
    ]
  }
};

let answers = {}; // key -> value
let customQuestions = [];
let currentContext = { type: null, principle: null, indicator: null };

function goBackToDataUpload(){ window.location.href = 'data-upload.html'; }

document.addEventListener('DOMContentLoaded', () => {
  // Load saved state
  try {
    const a = localStorage.getItem('ungc-answers');
    const c = localStorage.getItem('ungc-custom-questions');
    if (a) answers = JSON.parse(a);
    if (c) customQuestions = JSON.parse(c);
  } catch {}
  renderPrinciples();
});

function renderPrinciples(){
  const container = document.getElementById('ungc-sections');
  container.innerHTML = '';
  Object.keys(ungcTree).forEach(principle => {
    const section = document.createElement('div');
    section.className = 'sasb-section';
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `<div class="section-icon">&#128194;</div><span>${principle}</span><div class="expand-icon">▼</div>`;
    const sub = document.createElement('div');
    sub.className = 'sub-standards';
    sub.style.display='none';
    header.onclick = () => { sub.style.display = sub.style.display==='none'?'block':'none'; header.classList.toggle('expanded'); showPrinciple(principle); };
    Object.keys(ungcTree[principle]).forEach(indicator => {
      const row = document.createElement('div');
      row.className = 'disclosure-type';
      row.textContent = indicator;
      row.onclick = (e)=>{ e.stopPropagation(); showIndicator(principle, indicator); };
      sub.appendChild(row);
    });
    section.appendChild(header); section.appendChild(sub);
    container.appendChild(section);
  });
}

function showPrinciple(principle){
  currentContext = { type: 'principle', principle, indicator: null };
  document.getElementById('content-title').textContent = principle;
  document.getElementById('content-description').textContent = 'Add notes or custom questions for this principle, or pick an indicator on the left.';
  const container = document.getElementById('questions-container');
  container.innerHTML = '';
  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToPrinciples()">Back to Principles</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function showIndicator(principle, indicator){
  currentContext = { type: 'indicator', principle, indicator };
  document.getElementById('content-title').textContent = `${indicator}`;
  document.getElementById('content-description').textContent = `${principle}`;
  const container = document.getElementById('questions-container');
  container.innerHTML = '';

  const items = ungcTree[principle][indicator];
  console.log('Items for', principle, indicator, ':', items);
  items.forEach((item, idx) => {
    console.log('Processing item', idx, ':', item);
    if (typeof item === 'string') {
      console.log('Creating question block for:', item);
      container.appendChild(createQuestionBlock(principle, indicator, idx, item));
    } else if (item.table) {
      console.log('Creating table block for:', item.table);
      container.appendChild(createTableBlock(principle, indicator, idx, item.table));
    }
  });

  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToPrinciples()">Back to Principles</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function createQuestionBlock(principle, indicator, idx, text){
  const code = `${principle} / ${indicator}`;
  const id = `${btoa(code)}-${idx}`;
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `question-${id}`;
  const saved = answers[id] || '';
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">${indicator}</div>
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

function createTableBlock(principle, indicator, idx, table){
  console.log('createTableBlock called with:', principle, indicator, idx, table);
  const code = `${principle} / ${indicator}`;
  const id = `${btoa(code)}-table-${idx}`;
  console.log('Generated ID:', id);
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `table-${id}`;
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">${indicator}</div>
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
  console.log('About to render table with ID:', `tbl-${id}`);
  // Use setTimeout to ensure DOM is updated
  setTimeout(() => {
    renderTable(`tbl-${id}`, table.columns, table.rows);
  }, 10);
  console.log('Table block created:', wrap);
  return wrap;
}

function renderTable(tid, columns, rows){
  console.log('renderTable called with ID:', tid, 'columns:', columns, 'rows:', rows);
  const t = document.getElementById(tid);
  console.log('Found table element:', t);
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
  console.log('Table rendered successfully');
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
  const node = createQuestionBlock(entry.context.principle || 'Custom', entry.context.indicator || 'Custom', Date.now(), txt.trim());
  node.querySelector('.question-code').textContent = entry.context.indicator ? 'CUSTOM' : 'PRINCIPLE';
  container.insertBefore(node, actions);
}

function saveAnswers(){
  document.querySelectorAll('.answer-input').forEach(el=>{ const qid = el.getAttribute('data-question-id'); if(qid) answers[qid]=el.value; });
  localStorage.setItem('ungc-answers', JSON.stringify(answers));
  localStorage.setItem('ungc-custom-questions', JSON.stringify(customQuestions));
  alert('Answers saved successfully!');
}

function backToPrinciples(){
  const c=document.getElementById('questions-container');
  c.innerHTML = `<div class="welcome-message"><div class="welcome-icon"></div><h3>Select a principle to begin</h3></div>`;
  document.getElementById('content-title').textContent='Select a principle to begin';
  document.getElementById('content-description').textContent='Left: principles & indicators • Right: questions & tables';
}

