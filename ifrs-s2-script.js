// IFRS S2 Questionnaire Script

// Sections → Reference Numbers → Questions
const ifrsS2Tree = {
  'Governance': {
    'IFRS S26 (a)': [
      'Which board, committee, or individual in your organization is responsible for looking after climate-related risks and opportunities?',
      'How are these responsibilities written into official documents (e.g., role descriptions, policies, or committee mandates)?',
      'How do you make sure that this board/committee/individual has (or develops) the right skills and knowledge to oversee climate-related strategies?',
      'How and how often do they receive updates on climate-related risks and opportunities?',
      'When making big decisions (like strategy, major transactions, or risk management policies), how do they consider climate-related risks and opportunities, including any trade-offs involved?',
      'How does this board/committee/individual set climate-related targets and track progress? Are performance measures linked to staff or leadership remuneration (pay/bonus)?'
    ],
    'IFRS S26 (b)': [
      'What is the Management\'s role in the governance processes, controls and procedures used to monitor, manage and oversee climate related risks and opportunities?',
      'Describe whether the role is delegated to a specific management level position or management-level committee and how oversight is exercised over that position or committee.',
      'Describe whether management uses controls and procedures to support the oversight of climate-related risks and opportunities and, if so, how these controls and procedures are integrated with other internal functions.'
    ]
  },
  'Strategy': {
    'IFRS S29 (a)': [
      'What are the climate-related risks and opportunities that could reasonably be expected to affect the entity\'s prospects?'
    ],
    'IFRS S29 (b)': [
      'What are the current and anticipated effects of those climate-related risks and opportunities on the entity\'s business model and value chain?'
    ],
    'IFRS S29 (c)': [
      'Provide information on the effects of those climate-related risks and opportunities on the entity\'s strategy and decision-making, including information about its climate-related transition plan.'
    ],
    'IFRS S29 (d)': [
      'What are the effects of those climate-related risks and opportunities on the entity\'s financial position, financial performance and cash flows for the reporting period, and their anticipated effects on the entity\'s financial position, financial performance and cash flows over the short, medium, and long-term, taking into consideration how those climate-related risks and opportunities have been factored into the entity\'s financial planning'
    ],
    'IFRS S29 (e)': [
      'Describe the climate resilience of the entity\'s strategy and its business model to climate-related changes, developments and uncertainties, taking into consideration the entity\'s identified climate-related risks and opportunities.'
    ],
    'IFRS S2 10 (a)': [
      'What are the climate-related risks and opportunities that could reasonably be expected to affect the entity\'s prospects?'
    ],
    'IFRS S2 10 (b)': [
      'Provide information for each climate related risk the entity has identified, whether the entity considers the risk to be a climate-related physical risk or climate-related transition risk.'
    ],
    'IFRS S2 10 (c)': [
      'Provide information for each climate-related risk and opportunity the entity has identified, over which time horizons—short , medium , and long term—the effects of each climate related risk and opportunity could reasonably be expected to occur.'
    ],
    'IFRS S2 10 (d)': [
      'How does the entity define \'short term\', \'medium term\' and \'long term\' and how these definitions are linked to the planning horizons used by the entity for strategic decision-making?'
    ],
    'IFRS S2 13(a)': [
      'Give a detailed description of the current and anticipated effects of climate -related risks and opportunities on the entity\'s business model and value chain.'
    ],
    'IFRS S2 13(b)': [
      'Give a detailed description of where in the entity\'s business model and value chain climate-related risks and opportunities are concentrated (for example, geographical areas, facilities and types of assets.'
    ],
    'IFRS S2 14(a)': [
      'Provide information about how the entity has responded to, and plans to respond to, climate related risks and opportunities in its strategy and decision making, including how the entity plans to achieve any climate related targets it has set and any targets it is required to meet by law or regulation.',
      'What are the current and anticipated changes to the entity\'s business model, including its resource allocation, to address climate related risks and opportunities (for example, these changes could include plans to manage or decommission carbon , energy – or water intensive operations; resource allocations resulting from demand or supply-chain changes; resource allocations arising from business development through capital expenditure or additional expenditure on research and development; and acquisitions or divestments)?',
      'What are the current and anticipated direct mitigation and adaptation efforts (for example, through changes in production processes or equipment, relocation of facilities, workforce adjustments, and changes in product specifications)?',
      'What are the current and anticipated indirect mitigation and adaptation efforts (for example, through working with customers and supply chains)?',
      'Describe any climate related transition plan the entity has, including information about key assumptions used in developing its transition plan, and dependencies on which the entity\'s transition plan relies.',
      'How does the entity plan to achieve any climate related targets, including any greenhouse gas emissions targets?'
    ],
    'IFRS S2 14(b)': [
      'Explain the process on how the entity is resourcing, and plans to resource, the activities disclosed in accordance with 14(a).'
    ],
    'IFRS S2 14(c)': [
      'Explain the process on how the entity is resourcing, and plans to resource, the activities disclosed in accordance with 14(a).'
    ],
    'IFRS S2 15(a)': [
      'What are the effects of climate related risks and opportunities on the entity\'s financial position, financial performance and cash flows for the reporting period (current financial effects)?'
    ],
    'IFRS S2 15(b)': [
      'What are the anticipated effects of climate related risks and opportunities on the entity\'s financial position, financial performance and cash flows over the short , medium , and long term, taking into consideration how climate related risks and opportunities are included in the entity\'s financial planning (anticipated financial effects)?'
    ],
    'IFRS S2 16(a)': [
      'How climate related risks and opportunities have affected its financial position, financial performance and cash flows for the reporting period?'
    ],
    'IFRS S2 16(b)': [
      'What are the climate related risks and opportunities identified in paragraph 16(a) for which there is a significant risk of a material adjustment within the next annual reporting period to the carrying amounts of assets and liabilities reported in the related financial statements?'
    ],
    'IFRS S2 16(c)': [
      'How does the entity expect its financial position to change over the short , medium , and long term, given its strategy to manage climate related risks and opportunities, taking into consideration its climate related risks and opportunities, taking into consideration: (i) Its investment and disposal plans (for example, plans for capital expenditure, major acquisitions and divestments, joint ventures, business transformation, innovation, new business areas, and asset retirements), including plans the entity is not contractually committed to. (ii) Its planned sources of funding to implement its strategy.'
    ],
    'IFRS S2 16 (d)': [
      'How does the entity expect its financial performance and cash flows to change over the short , medium, and long term, given its strategy to manage climate-related risks and opportunities (for example, increased revenue from products and services aligned with a lower-carbon economy; costs arising from physical damage to assets from climate events; and expenses associated with climate adaptation or mitigation)?'
    ],
    'IFRS S2 22 (a)': [
      'Describe in brief the entity\'s assessment of its climate resilience as at the reporting date,',
      'What are the implications, if any, of the entity\'s assessment for its strategy and business model, including how the entity would need to respond to the effects identified in the climate -related scenario analysis?',
      'What are the significant areas of uncertainty considered in the entity\'s assessment of its climate resilience?',
      'Describe the entity\'s capacity to adjust or adapt its strategy and business model to climate change over the short , medium and long term, including; a. The availability of, and flexibility in, the entity\'s existing financial resources to respond to the effects identified in the climate related scenario analysis, including to address climate-related risks and to take advantage of climate-related opportunities. b. The entity\'s ability to redeploy, repurpose, upgrade or decommission existing assets. c. The effect of the entity\'s current and planned investments in climate related mitigation, adaptation and opportunities for climate resilience.'
    ],
    'IFRS S2 22(b)': [
      'How and when was the climate-related scenario analysis carried out',
      'What inputs did the entity used, including: a. Which climate related scenarios did the entity use for the analysis and the sources of those scenarios? b. Whether the analysis included a diverse range of climate-related scenarios? c. Whether the climate related scenarios used for the analysis are associated with climate-related transition risks or climate-related physical risks? d. Whether the entity used, among its scenarios, a climate-related scenario aligned with the latest international agreement on climate change? e. Why did the entity decide that its chosen climate related scenarios are relevant to assessing its resilience to climate related changes, developments or uncertainties? f. Which time horizons did the entity use in the analysis? g. What scope of operations did the entity use in the analysis (for example, the operating locations and business units used in the analysis)?',
      'What key assumptions did the entity make in the analysis, including assumptions about: a. Climate related policies in the jurisdictions in which the entity operates b. Macro-economic trends c. National – or regional level variables (for example, local weather patterns, demographics, land use, infrastructure and availability of natural resources) d. Energy usage and mix e. Developments in technology',
      'What was the reporting period in which the climate related scenario analysis was carried out?'
    ]
  },
  'Risk management': {
    'IFRS S2 25(a)': [
      'Describe the processes and related policies that the entity uses to identify, assess, prioritise and monitor climate related risks',
      'What are the inputs and parameters the entity uses (for example, information about data sources and the scope of operations covered in the processes)?',
      'Whether and how does the entity use climate related scenario analysis to inform its identification of climate related risks?',
      'How does the entity assess the nature, likelihood and magnitude of the effects of those risks (for example, whether the entity considers qualitative factors, quantitative thresholds or other criteria)?',
      'Whether and how does the entity prioritise climate related risks relative to other types of risk?',
      'How does the entity monitor climate-related risks?',
      'Whether and how the entity has changed the processes it uses compared with the previous reporting period?'
    ],
    'IFRS S2 25(b)': [
      'Describe the processes the entity uses to identify, assess, prioritise and monitor climate related opportunities, including information about whether and how the entity uses climate-related scenario analysis to inform its identification of climate related opportunities.'
    ],
    'IFRS S2 25(c)': [
      'Describe the extent to which, and how, the processes for identifying, assessing, prioritising and monitoring climate related risks and opportunities are integrated into and inform the entity\'s overall risk management process.'
    ]
  },
  'Metrics and targets': {
    'IFRS S2 29(a)': [
      'What are the absolute gross greenhouse gas emissions generated during the reporting period, expressed as metric tonnes of CO 2 equivalent, classified as: a. Scope 1 greenhouse gas emissions b. Scope 2 greenhouse gas emissions c. Scope 3 greenhouse gas emissions',
      'How does the entity measure its greenhouse gas emissions in accordance with the Greenhouse Gas Protocol: A Corporate Accounting and Reporting Standard (2004) unless required by a jurisdictional authority or an exchange on which the entity is listed to use a different method for measuring its greenhouse gas emissions?',
      'What is the approach used to measure greenhouse gas emissions including: a. The measurement approach, inputs and assumptions the entity uses to measure its greenhouse gas emissions. b. The reason why the entity has chosen the measurement approach, inputs and assumptions it uses to measure its greenhouse gas emissions. c. Any changes the entity made to the measurement approach, inputs and assumptions during the reporting period and the reasons for those changes.',
      'For Scope 1 and Scope 2 greenhouse gas emissions disclosed in accordance with paragraph 29(a)(i)(1)–(2), disaggregate emissions between a. The consolidated accounting group. b. Other investees excluded from paragraph 29(a)(iv)(1) (for example, for an entity applying IFRS Accounting Standards, these investees would include associates, joint ventures and unconsolidated subsidiaries).',
      'Provide information regarding location based Scope 2 greenhouse gas emissions, and the information about any contractual instruments that is necessary to inform users\' understanding of the entity\'s Scope 2 greenhouse gas emissions.',
      'For Scope 3 greenhouse gas emissions disclosed in accordance with paragraph 29(a)(i)(3), and with reference to paragraphs B32–B57, provide information regarding: a. The categories included within the entity\'s measure of Scope 3 greenhouse gas emissions, in accordance with the Scope 3 categories described in the Greenhouse Gas Protocol Corporate Value Chain (Scope 3) Accounting and Reporting Standard (2011). b. Additional information about the entity\'s Category 15 greenhouse gas emissions or those associated with its investments (financed emissions), if the entity\'s activities include asset management, commercial banking or insurance.'
    ],
    'IFRS S2 29(b)': [
      'Describe climate-related transition risks—the amount and percentage of assets or business activities vulnerable to climate-related transition risks.'
    ],
    'IFRS S2 29 (c)': [
      'Describe climate-related physical risks—the amount and percentage of assets or business activities vulnerable to climate-related physical risks.'
    ],
    'IFRS S2 29(d)': [
      'Describe climate-related opportunities—the amount and percentage of assets or business activities aligned with climate-related opportunities'
    ],
    'IFRS S2 29(e)': [
      'What is the capital deployment—the amount of capital expenditure, financing or investment deployed towards climate related risks and opportunities?'
    ],
    'IFRS S2 29(f)': [
      'Provide an explanation of whether and how the entity is applying a carbon price in decision making (for example, investment decisions, transfer pricing and scenario analysis).',
      'What is the price for each metric tonne of greenhouse gas emissions the entity uses to assess the costs of its greenhouse gas emissions?'
    ],
    'IFRS S2 29(g)': [
      'Provide a description of whether and how climate related considerations are factored into executive remuneration (see also paragraph 6(a)(v)).',
      'Provide the percentage of executive management remuneration recognised in the current period that is linked to climate related considerations.'
    ],
    'IFRS S2 33(a)': [
      'What are the metric used to set the target?'
    ],
    'IFRS S2 33(b)': [
      'What is the objective of the target (for example, mitigation, adaptation or conformance with science-based initiatives)?'
    ],
    'IFRS S2 33(c)': [
      'Provide information on the part of the entity to which the target applies (for example, whether the target applies to the entity in its entirety or only a part of the entity, such as a specific business unit or specific geographical region).'
    ],
    'IFRS S2 33(d)': [
      'Provide information on the period over which the target applies.'
    ],
    'IFRS S2 33(e)': [
      'Provide information on the base period from which progress is measured.'
    ],
    'IFRS S2 33(g)': [
      'Provide information on whether the target is quantitative, whether it is an absolute target or an intensity target.'
    ],
    'IFRS S2 33(h)': [
      'How does the latest international agreement on climate change, including jurisdictional commitments that arise from that agreement, has informed the target?'
    ],
    'IFRS S2 34(a)': [
      'Provide information on whether the target and the methodology for setting the target has been validated by a third-party.'
    ],
    'IFRS S2 34(b)': [
      'Provide information on the entity\'s processes for reviewing the target.'
    ],
    'IFRS S2 34(c)': [
      'Provide information on the metrics used to monitor progress towards reaching the target.'
    ],
    'IFRS S2 34(d)': [
      'Provide information on any revisions made to the target and provide an explanation for those revisions.'
    ],
    'IFRS S2 35': [
      'Provide information about entity\'s performance against each climate-related target and an analysis of trends or changes in the entity\'s performance.'
    ],
    'IFRS S2 36(a)': [
      'Provide information on the which greenhouse gases are covered by the target.'
    ],
    'IFRS S2 36(b)': [
      'Provide information on the whether Scope 1, Scope 2 or Scope 3 greenhouse gas emissions are covered by the target.'
    ],
    'IFRS S2 36(c)': [
      'Provide information on the whether the target is a gross greenhouse gas emissions target or net greenhouse gas emissions target. If the entity discloses a net greenhouse gas emissions target, the entity is also required to separately disclose its associated gross greenhouse gas emissions target.'
    ],
    'IFRS S2 36(d)': [
      'Provide information on the whether the target was derived using a sectoral decarbonisation approach.'
    ],
    'IFRS S2 36(e)': [
      'What is the entity\'s planned use of carbon credits to offset greenhouse gas emissions to achieve any net greenhouse gas emissions target',
      'What is the extent to which, and how, achieving any net greenhouse gas emissions target relies on the use of carbon credits?',
      'Provide information on the which third party scheme(s) will verify or certify the carbon credits.',
      'What type of carbon credit, including whether the underlying offset will be nature based or based on technological carbon removals, and whether the underlying offset is achieved through carbon reduction or removal.',
      'Explain any other factors necessary for users of general-purpose financial reports to understand the credibility and integrity of the carbon credits the entity plans to use (for example, assumptions regarding the permanence of the carbon offset).'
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
    const a = localStorage.getItem('ifrs-s2-answers');
    const c = localStorage.getItem('ifrs-s2-custom-questions');
    if (a) answers = JSON.parse(a);
    if (c) customQuestions = JSON.parse(c);
  } catch {}
  renderSections();
});

function renderSections(){
  const container = document.getElementById('ifrs-s2-sections');
  container.innerHTML = '';
  Object.keys(ifrsS2Tree).forEach(section => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `<div class="section-icon">📋</div><span>${section}</span><div class="expand-icon">▼</div>`;
    const sub = document.createElement('div');
    sub.className = 'sub-standards';
    sub.style.display='none';
    header.onclick = () => { sub.style.display = sub.style.display==='none'?'block':'none'; header.classList.toggle('expanded'); showSection(section); };
    Object.keys(ifrsS2Tree[section]).forEach(reference => {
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

  const questions = ifrsS2Tree[section][reference];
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
  localStorage.setItem('ifrs-s2-answers', JSON.stringify(answers));
  localStorage.setItem('ifrs-s2-custom-questions', JSON.stringify(customQuestions));
  alert('Answers saved successfully!');
}

function backToSections(){
  const c=document.getElementById('questions-container');
  c.innerHTML = `<div class="welcome-message"><div class="welcome-icon"></div><h3>Select a section to begin</h3></div>`;
  document.getElementById('content-title').textContent='Select a section to begin';
  document.getElementById('content-description').textContent='Left: sections & reference numbers • Right: questions & answers';
}
