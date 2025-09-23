// TCFD Questionnaire Script

// Sections → Indicators → Questions
const tcfdTree = {
  'Governance': {
    'Board Oversight': [
      'Describe the board\'s role in overseeing climate-related risks and opportunities.',
      'How frequently does the board discuss climate-related issues?',
      'Are climate-related topics a standing agenda item in board meetings?',
      'Which board committees (if any) are responsible for climate-related matters?',
      'How does the board receive information on climate-related issues?',
      'What reports, dashboards, or metrics are shared with the board?',
      'How is the quality and frequency of information ensured?',
      'Provide details of any climate-related training provided to board members.'
    ],
    'Management\'s Role': [
      'Describe management\'s role in assessing and managing climate-related risks and opportunities.',
      'Which executive(s) or senior managers have climate-related responsibilities?',
      'Are climate-related performance metrics tied to management compensation or incentives?',
      'Explain how climate-related responsibilities are cascaded to business units or departments.'
    ]
  },
  'Strategy': {
    'Climate-Related Risks and Opportunities': [
      'Identify and describe the climate-related risks your organization faces:',
      '• Transition risks (e.g., policy/regulation, market shifts, technology changes, reputational risks).',
      '• Physical risks (e.g., extreme weather events, chronic changes like sea-level rise, temperature shifts).',
      'Identify and describe key climate-related opportunities (e.g., new products/services, resource efficiency, access to new markets or financing).',
      'Indicate the short-, medium-, and long-term time horizons used for climate risk and opportunity assessment.',
      'Define what each time horizon means for your business.'
    ],
    'Impact on Business, Strategy, and Financial Planning': [
      'Explain how climate-related risks and opportunities impact:',
      '• Your business operations and value chain.',
      '• Products and services.',
      '• Supply chain and/or distribution channels.',
      '• Research & development, investments, or capital expenditures.',
      '• Revenue streams and profitability.',
      'Describe any climate-related goals, initiatives, or strategic priorities your organization has adopted (e.g., low-carbon transition plans, product redesign, diversification).',
      'How are climate-related considerations integrated into financial planning (e.g., budgeting, investment decisions, insurance coverage)?'
    ],
    'Scenario Analysis': [
      'Have you conducted climate scenario analysis?',
      '• If yes, specify scenarios used (e.g., 1.5°C, 2°C, 4°C) and key assumptions.',
      '• Summarize key findings on resilience of strategy under these scenarios.',
      '• If no, describe plans or barriers to conducting such analysis.'
    ]
  },
  'Risk Management': {
    'Processes for Risk Identification and Assessment': [
      'Describe the processes used to identify and assess climate-related risks.',
      'Are these integrated into the overall enterprise risk management (ERM) framework?',
      'What tools, models, or external resources are used?',
      'How do you determine the relative significance of climate-related risks compared to other risks (e.g., financial materiality, probability, time horizon)?'
    ],
    'Risk Management Processes': [
      'Explain how identified climate-related risks are managed or mitigated.',
      'Provide examples of key risk controls, adaptation measures, or policies in place.',
      'Describe how decisions are made to accept, mitigate, transfer, or avoid climate-related risks.'
    ],
    'Integration into Overall Risk Management': [
      'How are climate-related risks integrated into your overall risk management processes?',
      'Are they included in regular risk reviews, risk registers, or board-level risk reporting?'
    ]
  },
  'Metrics & Targets': {
    'Metrics': [
      'Provide details of key metrics used to assess and manage climate-related risks and opportunities, such as:',
      '• Greenhouse gas (GHG) emissions (Scope 1, 2, and 3).',
      '• Energy consumption and mix (renewable vs. non-renewable).',
      '• Water usage and waste management.',
      '• Climate-related financial impacts (e.g., costs from extreme weather events, carbon pricing).',
      'Describe the methodology used to calculate these metrics (e.g., GHG Protocol).',
      'Explain how these metrics are monitored and reported internally and externally.'
    ],
    'Targets': [
      'Provide any climate-related targets your organization has set (e.g., net-zero, science-based targets, renewable energy share, energy efficiency).',
      'Specify baseline year, target year, and interim milestones.',
      'Indicate whether targets are science-based or aligned with external frameworks (e.g., SBTi, Paris Agreement).',
      'Outline progress made toward each target, including key achievements and challenges.'
    ]
  },
  'Additional Information': {
    'Additional Information': [
      'Provide any other relevant information on partnerships or collaborations (e.g., industry initiatives, climate coalitions).',
      'Provide any other relevant information on future plans to enhance climate-related disclosures.'
    ]
  }
};

let answers = {};
let customQuestions = [];
let currentContext = {};

function initializeQuestionnaire() {
  loadSavedData();
  renderSections();
}

function loadSavedData() {
  const savedAnswers = localStorage.getItem('tcfd-answers');
  if (savedAnswers) {
    answers = JSON.parse(savedAnswers);
  }
  
  const savedCustomQuestions = localStorage.getItem('tcfd-custom-questions');
  if (savedCustomQuestions) {
    customQuestions = JSON.parse(savedCustomQuestions);
  }
}

function renderSections() {
  const container = document.getElementById('tcfd-sections');
  container.innerHTML = '';
  
  Object.keys(tcfdTree).forEach(sectionName => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    
    sectionDiv.innerHTML = `
      <div class="section-header" onclick="toggleSection('${sectionName}')">
        <div class="section-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span>${sectionName}</span>
        <div class="expand-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
      <div class="sub-standards" id="sub-${sectionName}" style="display: none;">
        ${Object.keys(tcfdTree[sectionName]).map(indicator => `
          <div class="disclosure-type" data-section="${sectionName}" data-indicator="${indicator}">
            <div class="disclosure-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <span>${indicator}</span>
          </div>
        `).join('')}
      </div>
    `;
    
    container.appendChild(sectionDiv);
  });
  
  // Add event listeners for disclosure types
  setupDisclosureEventListeners();
}

function setupDisclosureEventListeners() {
  const disclosureTypes = document.querySelectorAll('.disclosure-type');
  disclosureTypes.forEach(element => {
    element.addEventListener('click', function() {
      const sectionName = this.getAttribute('data-section');
      const indicatorName = this.getAttribute('data-indicator');
      console.log('Event listener triggered for:', sectionName, indicatorName);
      showIndicator(sectionName, indicatorName);
    });
  });
}

function toggleSection(sectionName) {
  const subStandards = document.getElementById(`sub-${sectionName}`);
  const sectionHeader = event.currentTarget;
  
  if (subStandards.style.display === 'none') {
    subStandards.style.display = 'block';
    sectionHeader.classList.add('expanded');
  } else {
    subStandards.style.display = 'none';
    sectionHeader.classList.remove('expanded');
  }
}

function showIndicator(sectionName, indicatorName) {
  console.log('showIndicator called with:', sectionName, indicatorName);
  currentContext = { section: sectionName, indicator: indicatorName };
  
  const questions = tcfdTree[sectionName][indicatorName];
  console.log('Questions found:', questions);
  
  if (!questions) {
    console.error('No questions found for:', sectionName, indicatorName);
    return;
  }
  
  renderQuestions(questions, sectionName, indicatorName);
  
  // Update content header
  document.getElementById('content-title').textContent = `${sectionName} - ${indicatorName}`;
  document.getElementById('content-description').textContent = `Answer questions for ${indicatorName} in ${sectionName}`;
}

function renderQuestions(questions, sectionName, indicatorName) {
  console.log('renderQuestions called with:', questions, sectionName, indicatorName);
  const container = document.getElementById('questions-container');
  console.log('Container found:', container);
  container.innerHTML = '';

  questions.forEach((question, index) => {
    console.log('Processing question', index + 1, ':', question);
    const questionId = `${sectionName}-${indicatorName}-${index}`;
    const questionElement = createQuestionBlock(sectionName, indicatorName, questionId, question, index + 1);
    container.appendChild(questionElement);
  });

  // Add custom questions for this section/indicator
  const customQuestionsForContext = customQuestions.filter(q => 
    q.context.section === sectionName && q.context.indicator === indicatorName
  );
  
  customQuestionsForContext.forEach((customQ, index) => {
    const questionNumber = questions.length + index + 1;
    const questionElement = createQuestionBlock(sectionName, indicatorName, customQ.id, customQ.text, questionNumber);
    questionElement.querySelector('.question-code').textContent = 'CUSTOM';
    container.appendChild(questionElement);
  });

  // Add section actions
  addSectionActions(sectionName, indicatorName);
}

function createQuestionBlock(section, indicator, id, text, questionNumber) {
  const wrap = document.createElement('div');
  wrap.className = 'question-item';
  wrap.id = `question-${id}`;
  
  const saved = answers[id] || '';
  
  wrap.innerHTML = `
    <div class="question-header">
      <div class="question-code">Q${questionNumber}</div>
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
  
  // Count existing questions to get the next number
  const existingQuestions = container.querySelectorAll('.question-item:not(.section-actions)');
  const questionNumber = existingQuestions.length + 1;
  
  const node = createQuestionBlock(entry.context.section || 'Custom', entry.context.indicator || 'Custom', entry.id, txt.trim(), questionNumber);
  node.querySelector('.question-code').textContent = 'CUSTOM';
  container.insertBefore(node, actions);
}

function addSectionActions(sectionName, indicatorName) {
  const container = document.getElementById('questions-container');
  
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'section-actions';
  actionsDiv.innerHTML = `
    <button class="btn-add-question" onclick="addCustomQuestion()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Add Question
    </button>
    <button class="btn btn-primary" onclick="saveAnswers()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="17,21 17,13 7,13 7,21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="7,3 7,8 15,8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Save
    </button>
  `;
  
  container.appendChild(actionsDiv);
}

function saveAnswers(){
  document.querySelectorAll('.answer-input').forEach(el=>{ const qid = el.getAttribute('data-question-id'); if(qid) answers[qid]=el.value; });
  localStorage.setItem('tcfd-answers', JSON.stringify(answers));
  localStorage.setItem('tcfd-custom-questions', JSON.stringify(customQuestions));
  alert('Answers saved successfully!');
}

function backToSections(){
  const c=document.getElementById('questions-container');
  c.innerHTML = `<div class="welcome-message"><div class="welcome-icon">🌍</div><h3>Select a section to begin</h3><p>Left panel: sections & indicators. Right panel: questions and controls.</p></div>`;
  document.getElementById('content-title').textContent='Select a section to begin';
  document.getElementById('content-description').textContent='Left panel: sections & topics. Right panel: questions and tables.';
}

function goBackToDataUpload() {
  window.location.href = 'data-upload.html';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeQuestionnaire();
});