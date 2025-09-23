// IFRS S1 Questionnaire Script

// Sections → Reference Numbers → Questions
const ifrsS1Tree = {
  'Governance': {
    'IFRS S127 (a)': [
      'How are sustainability responsibilities included in the roles, mandates, or policies of the people or committees overseeing them?',
      'How do you make sure the people overseeing sustainability have (or can build) the right skills and knowledge?',
      'How and how often do those responsible get updates on sustainability risks and opportunities?',
      'How do decision-makers consider sustainability risks and opportunities when shaping strategy, approving major transactions, or managing risks?',
      'How do leaders set sustainability targets, track progress, and link performance on these targets to compensation (if applicable)?'
    ],
    'IFRS S127 (b)': [
      'What is the management\'s role in the governance processes? Is the role delegated to a specific management level position or management-level committee and how oversight is exercised over that position or committee?',
      'What are the controls and procedures used to monitor, manage and oversee sustainability related risks and opportunities? Provide information on whether management uses controls and procedures to support the oversight of sustainability-related risks and opportunities and, if so, how are these controls and procedures integrated with other internal functions?'
    ]
  },
  'Strategy': {
    'IFRS S130 (a)': [
      'Provide the list of sustainability-related risks and opportunities that could reasonably be expected to affect the entity\'s prospects.'
    ],
    'IFRS S130 (b)': [
      'What are the time horizons (short, medium or long term) over which the effects of each of those sustainability related risks and opportunities could reasonably be expected to occur?'
    ],
    'IFRS S130 (c)': [
      'What are the definitions of \'short-term\', \'medium-term\' and \'long-term\' and how these definitions are linked to the planning horizons used by the entity for strategic decision-making?'
    ],
    'IFRS S132 (a)': [
      'Provide a description of the current and anticipated effects of sustainability-related risks and opportunities on the entity\'s business model and value chain.'
    ],
    'IFRS S133 (b)': [
      'Provide a description of where in the entity\'s business model and value chain sustainability-related risks and opportunities are concentrated (for example, geographical areas, facilities and types of assets).'
    ],
    'IFRS S131 (a)': [
      'How did the entity respond to, and plans to respond to, sustainability-related risks and opportunities in its strategy and decision-making?'
    ],
    'IFRS S131 (b)': [
      'State the progress against plans that the entity has disclosed in previous reporting periods, including quantitative and qualitative information.'
    ],
    'IFRS S131 (c)': [
      'What are the trade-offs between sustainability-related risks and opportunities that the entity considered (for example, in making a decision on the location of new operations, an entity might have considered the environmental impacts of those operations and the employment opportunities they would create in a community)?'
    ],
    'IFRS S134 (a)': [
      'What are the effects of sustainability-related risks and opportunities on the entity\'s financial position, financial performance and cash flows for the reporting period (current financial effects)?'
    ],
    'IFRS S134 (b)': [
      'What are the anticipated effects of sustainability-related risks and opportunities on the entity\'s financial position, financial performance and cash flows over the short, medium and long-term, taking into consideration how sustainability-related risks and opportunities are included in the entity\'s financial planning (anticipated financial effects)?'
    ],
    'IFRS S135 (a)': [
      'How sustainability-related risks and opportunities have affected company\'s financial position, financial performance and cash flows for the reporting period?'
    ],
    'IFRS S135 (b)': [
      'What are the sustainability-related risks and opportunities for which there is a significant risk of a material adjustment within the next annual reporting period to the carrying amounts of assets and liabilities reported in the related financial statements?'
    ],
    'IFRS S135 (c)': [
      'Provide quantitative and qualitative information about how the entity expects its financial position to change over the short, medium and long-term, given its strategy to manage sustainability-related risks and opportunities, taking into consideration a. Its investment and disposal plans (for example, plans for capital expenditure, major acquisitions and divestments, joint ventures, business transformation, innovation, new business areas, and asset retirements), including plans the entity is not contractually committed to b. Its planned sources of funding to implement its strategy'
    ],
    'IFRS S135 (d)': [
      'Provide quantitative and qualitative information about how the entity expects its financial performance and cash flows to change over the short, medium, and long-term, given its strategy to manage sustainability-related risks and opportunities.'
    ],
    'IFRS S141': [
      'Provide a qualitative and quantitative (if applicable) assessment of the resilience of its strategy and business model in relation to its sustainability-related risks, including information about how the assessment was carried out and its time horizon.'
    ]
  },
  'Risk management': {
    'IFRS S144 (a)': [
      'What are the processes and related policies the entity uses to identify, assess, prioritise and monitor sustainability-related risks, including information about the inputs and parameters the entity uses (for example, information about data sources and the scope of operations covered in the processes)?',
      'State whether and how the entity uses scenario analysis to inform its identification of sustainability-related risks.',
      'Provide information on how the entity assesses the nature, likelihood and magnitude of the effects of those risks (for example, whether the entity considers qualitative factors, quantitative thresholds or other criteria).',
      'State whether and how the entity prioritises sustainability-related risks relative to other types of risk.',
      'How does the entity monitor sustainability-related risks?',
      'State whether and how the entity has changed the processes it uses compared with the previous reporting period.'
    ],
    'IFRS S144 (b)': [
      'What are the processes the entity uses to identify, assess, prioritise and monitor sustainability-related opportunities?',
      'State the extent to which, and how, the processes for identifying, assessing, prioritising and monitoring sustainability-related risks and opportunities are integrated into.',
      'Give information on the entity\'s overall risk management process.'
    ]
  },
  'Metrics and targets': {
    'IFRS S146 (a)': [
      'Provide metrics required by an applicable IFRS Sustainability Disclosure Standard for each sustainability-related risk and opportunity that could reasonably be expected to affect the entity\'s prospects.'
    ],
    'IFRS S146 (b)': [
      'What metrics do the entity use to measure and monitor that sustainability-related risk or opportunity and its performance in relation to that sustainability-related risk or opportunity, including progress towards any targets the entity has set, and any targets it is required to meet by law or regulation.'
    ],
    'IFRS S151 (a)': [
      'Provide information on the metric used to set the target and to monitor progress towards reaching the target.'
    ],
    'IFRS S151 (b)': [
      'Provide information on the specific quantitative or qualitative target the entity has set or is required to meet.'
    ],
    'IFRS S151 (c)': [
      'Provide information on the period over which the target applies.'
    ],
    'IFRS S151 (d)': [
      'Provide information on the base period from which progress is measured.'
    ],
    'IFRS S151 (e)': [
      'Provide information on any milestones and interim targets.'
    ],
    'IFRS S151 (f)': [
      'Provide information on the performance against each target and an analysis of trends or changes in the entity\'s performance.'
    ],
    'IFRS S151 (g)': [
      'Provide information on any revisions to the target and an explanation for those revisions.'
    ]
  }
};

let answers = {}; // key -> value
let customQuestions = [];
let currentContext = { type: null, section: null, reference: null };

function goBackToDataUpload(){ window.location.href = 'data-upload.html'; }

document.addEventListener('DOMContentLoaded', () => {
  // Load saved state
  try {
    const a = localStorage.getItem('ifrs-s1-answers');
    const c = localStorage.getItem('ifrs-s1-custom-questions');
    if (a) answers = JSON.parse(a);
    if (c) customQuestions = JSON.parse(c);
  } catch {}
  renderSections();
});

function renderSections(){
  const container = document.getElementById('ifrs-s1-sections');
  container.innerHTML = '';
  Object.keys(ifrsS1Tree).forEach(section => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `<div class="section-icon">📋</div><span>${section}</span><div class="expand-icon">▼</div>`;
    const sub = document.createElement('div');
    sub.className = 'sub-standards';
    sub.style.display='none';
    header.onclick = () => { sub.style.display = sub.style.display==='none'?'block':'none'; header.classList.toggle('expanded'); showSection(section); };
    Object.keys(ifrsS1Tree[section]).forEach(reference => {
      const row = document.createElement('div');
      row.className = 'disclosure-type';
      row.textContent = reference;
      row.onclick = (e)=>{ e.stopPropagation(); showReference(section, reference); };
      sub.appendChild(row);
    });
    sectionDiv.appendChild(header); sectionDiv.appendChild(sub);
    container.appendChild(sectionDiv);
  });
}

function showSection(section){
  currentContext = { type: 'section', section, reference: null };
  document.getElementById('content-title').textContent = section;
  document.getElementById('content-description').textContent = 'Add notes or custom questions for this section, or pick a reference number on the left.';
  const container = document.getElementById('questions-container');
  container.innerHTML = '';
  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToSections()">Back to Sections</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function showReference(section, reference){
  currentContext = { type: 'reference', section, reference };
  document.getElementById('content-title').textContent = `${reference}`;
  document.getElementById('content-description').textContent = `${section}`;
  const container = document.getElementById('questions-container');
  container.innerHTML = '';

  const questions = ifrsS1Tree[section][reference];
  questions.forEach((question, idx) => {
    container.appendChild(createQuestionBlock(section, reference, idx, question));
  });

  const actions = document.createElement('div');
  actions.className = 'section-actions';
  actions.innerHTML = `
    <button class="btn btn-secondary" onclick="backToSections()">Back to Sections</button>
    <div style="display:flex;gap:1rem;">
      <button class="btn-add-question" onclick="addCustomQuestion()">Add Question</button>
      <button class="btn btn-primary" onclick="saveAnswers()">Save</button>
    </div>`;
  container.appendChild(actions);
}

function createQuestionBlock(section, reference, idx, text){
  const code = `${section} / ${reference}`;
  const id = `${btoa(code)}-${idx}`;
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `question-${id}`;
  const saved = answers[id] || '';
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">${reference}</div>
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

function editQuestion(id){ 
  const el=document.getElementById(`question-${id}`); 
  const qt=el.querySelector('.question-text'); 
  const cur=qt.textContent; 
  const next=prompt('Edit question text:', cur); 
  if(next && next.trim()!==cur){ 
    qt.textContent=next.trim(); 
    answers[`${id}-edited`]=next.trim(); 
    saveAnswers(); 
  } 
}

function markNotRelevant(id){ 
  const el=document.getElementById(`question-${id}`); 
  const input=el.querySelector('.answer-input'); 
  input.value='Not Relevant'; 
  input.style.backgroundColor='#f8f9fa'; 
  input.style.color='#6c757d'; 
  input.disabled=true; 
  answers[id]='Not Relevant'; 
  saveAnswers(); 
}

function addCustomQuestion(){
  const txt = prompt('Enter your custom question:');
  if(!txt || !txt.trim()) return;
  const container = document.getElementById('questions-container');
  const actions = container.querySelector('.section-actions');
  const entry = { id: `custom-${Date.now()}`, text: txt.trim(), context: { ...currentContext } };
  customQuestions.push(entry);
  const node = createQuestionBlock(entry.context.section || 'Custom', entry.context.reference || 'Custom', Date.now(), txt.trim());
  node.querySelector('.question-code').textContent = entry.context.reference ? 'CUSTOM' : 'SECTION';
  container.insertBefore(node, actions);
}

function saveAnswers(){
  document.querySelectorAll('.answer-input').forEach(el=>{ const qid = el.getAttribute('data-question-id'); if(qid) answers[qid]=el.value; });
  localStorage.setItem('ifrs-s1-answers', JSON.stringify(answers));
  localStorage.setItem('ifrs-s1-custom-questions', JSON.stringify(customQuestions));
  alert('Answers saved successfully!');
}

function backToSections(){
  const c=document.getElementById('questions-container');
  c.innerHTML = `<div class="welcome-message"><div class="welcome-icon"></div><h3>Select a section to begin</h3></div>`;
  document.getElementById('content-title').textContent='Select a section to begin';
  document.getElementById('content-description').textContent='Left: sections & reference numbers • Right: questions & answers';
}
