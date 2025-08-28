// DOM Elements
const sectionsContainer = document.querySelector('.gri-sections');
const questionsContainer = document.getElementById('questions-container');
const currentStandardTitle = document.getElementById('current-standard-title');
const reportTypeDisplay = document.getElementById('report-type-display');
const backButton = document.getElementById('back-to-data-upload');
const actionButtons = document.getElementById('action-buttons');
const addQuestionBtn = document.getElementById('add-question-btn');
const saveAnswersBtn = document.getElementById('save-answers-btn');

// State Management
let currentDisclosure = null;
let currentQuestions = [];
let questionCounter = 1;
let customQuestionCounter = 1;
let answersData = {};

// Load saved answers from localStorage
function loadSavedAnswers() {
    const saved = localStorage.getItem('griAnswers');
    if (saved) {
        answersData = JSON.parse(saved);
    }
}

// Save answers to localStorage
function saveAnswers() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
    showSaveConfirmation();
}

function showSaveConfirmation() {
    const originalText = saveAnswersBtn.innerHTML;
    saveAnswersBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Saved!
    `;
    saveAnswersBtn.style.background = '#10B981';
    
    setTimeout(() => {
        saveAnswersBtn.innerHTML = originalText;
        saveAnswersBtn.style.background = 'var(--primary-color)';
    }, 2000);
}

// Sample GRI Questions Database (parsed from markdown)
const griQuestionsDB = {
    'gri-201-management': [
        {
            id: 'gri-201-mgmt-1',
            question: 'Please describe the organization\'s policies and strategies related to economic performance.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-2', 
            question: 'How do these policies integrate with overall business strategy?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-3',
            question: 'Who is responsible for economic performance at the highest governance level?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-4',
            question: 'How is oversight of financial and economic risks conducted?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-5',
            question: 'What actions or programs has the organization undertaken to ensure economic sustainability and resilience (e.g., cost management, investments, diversification, sustainability integration)?',
            type: 'text',
            answer: ''
        }
    ],
    'gri-201-disclosures': [
        {
            id: 'gri-201-disc-1',
            question: 'Economic Value Generated - Please provide the following information for the reporting period:',
            type: 'table',
            tableHeaders: ['Component', 'Amount (Currency)', 'Notes/Comments'],
            tableRows: [
                ['Revenues', '', ''],
                ['Other income (e.g., investments, royalties)', '', ''],
                ['Total economic value generated', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-201-disc-2',
            question: 'Economic Value Distributed:',
            type: 'table',
            tableHeaders: ['Component', 'Amount (Currency)', 'Notes/Comments'],
            tableRows: [
                ['Operating costs', '', ''],
                ['Employee wages and benefits', '', ''],
                ['Payments to providers of capital', '', ''],
                ['Payments to government (taxes, duties)', '', ''],
                ['Community investments', '', ''],
                ['Total economic value distributed', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-201-disc-3',
            question: 'What are the significant financial risks the organization faces due to climate change (e.g., physical risks, transition risks, regulatory changes)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-disc-4',
            question: 'What is the estimated financial impact of these risks?',
            type: 'text', 
            answer: ''
        }
    ],
    'gri-202-management': [
        {
            id: 'gri-202-mgmt-1',
            question: 'List policies/commitments related to market presence (e.g., pay policy, local hiring, living wage policy, fair compensation, non-discrimination in pay, collective bargaining).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-202-mgmt-2',
            question: 'Who is accountable for this topic? (Board/committee, executives, HR/Compensation, plant/site leaders.) How often is performance reviewed?',
            type: 'table',
            tableHeaders: ['Function/Committee', 'Responsibilities', 'Review Frequency', 'Escalation/Reporting Line'],
            tableRows: [
                ['', '', '', '']
            ],
            answer: []
        }
    ],
    'gri-202-disclosures': [
        {
            id: 'gri-202-disc-1',
            question: 'What is the ratio of entry-level wage by gender compared to local minimum wage?',
            type: 'text',
            answer: ''
        }
    ],
    // Add more standards as needed...
    'gri-301-management': [
        {
            id: 'gri-301-mgmt-1',
            question: 'Does the organization have a policy on sustainable material sourcing and usage?',
            type: 'text',
            answer: ''
        }
    ],
    'gri-301-disclosures': [
        {
            id: 'gri-301-disc-1',
            question: 'Materials used by weight or volume during the reporting period.',
            type: 'text',
            answer: ''
        }
    ]
};

// Navigation Functions
function initializeNavigation() {
    // Setup section header clicks (GRI 200, 300, 400)
    document.querySelectorAll('.section-header[data-toggle]').forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = header.getAttribute('data-toggle');
            const section = header.closest('.gri-section');
            toggleSection(section, targetId);
        });
    });

    // Setup sub-standard header clicks (GRI 201, 202, etc.)
    document.querySelectorAll('.sub-standard-header[data-toggle]').forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = header.getAttribute('data-toggle');
            const subStandard = header.closest('.sub-standard');
            toggleSubStandard(subStandard, targetId);
        });
    });

    // Setup disclosure type clicks (Management Approach, Topic Disclosures)
    document.querySelectorAll('.disclosure-type[data-disclosure]').forEach(disclosure => {
        disclosure.addEventListener('click', (e) => {
            e.stopPropagation();
            const disclosureId = disclosure.getAttribute('data-disclosure');
            selectDisclosure(disclosure, disclosureId);
        });
    });
}

function toggleSection(section, sectionId) {
    const isExpanded = section.classList.contains('expanded');
    
    // Close all sections first
    document.querySelectorAll('.gri-section').forEach(sec => {
        sec.classList.remove('expanded');
    });

    // Open the clicked section if it wasn't already open
    if (!isExpanded) {
        section.classList.add('expanded');
    }
}

function toggleSubStandard(subStandard, standardId) {
    const isExpanded = subStandard.classList.contains('expanded');
    
    // Close all sub-standards in the same section first
    const parentSection = subStandard.closest('.gri-section');
    parentSection.querySelectorAll('.sub-standard').forEach(sub => {
        sub.classList.remove('expanded');
    });

    // Open the clicked sub-standard if it wasn't already open
    if (!isExpanded) {
        subStandard.classList.add('expanded');
    }
}

function selectDisclosure(disclosureElement, disclosureId) {
    // Remove active class from all disclosure types
    document.querySelectorAll('.disclosure-type').forEach(disc => {
        disc.classList.remove('active');
    });

    // Add active class to selected disclosure
    disclosureElement.classList.add('active');

    // Load questions for this disclosure
    loadQuestionsForDisclosure(disclosureId);
}

function loadQuestionsForDisclosure(disclosureId) {
    currentDisclosure = disclosureId;
    currentQuestions = griQuestionsDB[disclosureId] || [];
    
    // Update title
    const standardName = getStandardDisplayName(disclosureId);
    const disclosureType = disclosureId.includes('management') ? 'Topic Management Approach' : 'Topic Disclosures';
    currentStandardTitle.textContent = `${standardName} - ${disclosureType}`;
    
    // Show questions
    displayQuestions();
    
    // Show action buttons
    actionButtons.style.display = 'flex';
}

function getStandardDisplayName(disclosureId) {
    const standardMap = {
        'gri-201': 'GRI 201 – Economic Performance 2016',
        'gri-202': 'GRI 202 – Market Presence 2016',
        'gri-203': 'GRI 203 – Indirect Economic Impacts 2016',
        'gri-205': 'GRI 205 – Anti-corruption 2016',
        'gri-206': 'GRI 206 – Anti-competitive Behavior 2016',
        'gri-207': 'GRI 207 – Tax 2019',
        'gri-301': 'GRI 301 – Materials 2016',
        'gri-302': 'GRI 302 – Energy 2016',
        'gri-303': 'GRI 303 – Water and Effluents 2018',
        'gri-304': 'GRI 304 – Biodiversity 2016',
        'gri-305': 'GRI 305 – Emissions 2016',
        'gri-306': 'GRI 306 – Waste 2020',
        'gri-308': 'GRI 308 – Supplier Environmental Assessment 2016',
        'gri-401': 'GRI 401 – Employment 2016',
        'gri-403': 'GRI 403 – Occupational Health and Safety 2018',
        'gri-404': 'GRI 404 – Training and Education 2016',
        'gri-405': 'GRI 405 – Diversity and Equal Opportunity 2016',
        'gri-413': 'GRI 413 – Local Communities 2016',
        'gri-418': 'GRI 418 – Customer Privacy 2016'
    };
    
    for (const [key, value] of Object.entries(standardMap)) {
        if (disclosureId.includes(key)) {
            return value;
        }
    }
    return 'GRI Standard';
}

function displayQuestions() {
    questionsContainer.innerHTML = '';
    
    if (currentQuestions.length === 0) {
        questionsContainer.innerHTML = `
            <div class="no-questions">
                <div class="no-questions-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2"/>
                        <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </div>
                <h3>No questions available</h3>
                <p>Questions for this disclosure are being prepared. Please check back later or add custom questions using the "Add Question" button.</p>
            </div>
        `;
        return;
    }

    currentQuestions.forEach((questionData, index) => {
        const questionElement = createQuestionElement(questionData, index);
        questionsContainer.appendChild(questionElement);
    });
}

function createQuestionElement(questionData, index) {
    const savedAnswer = answersData[questionData.id] || questionData.answer;
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.dataset.questionId = questionData.id;
    
    if (questionData.type === 'table') {
        questionDiv.innerHTML = `
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-controls">
                    <button class="control-btn edit-btn" data-action="edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Edit
                    </button>
                    <button class="control-btn not-relevant-btn" data-action="not-relevant">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Not Relevant
                    </button>
                </div>
            </div>
            <div class="question-content">
                <div class="question-text" contenteditable="false">${questionData.question}</div>
                <div class="table-container">
                    ${createTableHTML(questionData, savedAnswer)}
                </div>
            </div>
        `;
    } else {
        questionDiv.innerHTML = `
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-controls">
                    <button class="control-btn edit-btn" data-action="edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Edit
                    </button>
                    <button class="control-btn not-relevant-btn" data-action="not-relevant">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Not Relevant
                    </button>
                </div>
            </div>
            <div class="question-content">
                <div class="question-text" contenteditable="false">${questionData.question}</div>
                <div class="answer-container">
                    <textarea class="answer-input" placeholder="Enter your answer here..." rows="4">${savedAnswer}</textarea>
                </div>
            </div>
        `;
    }

    // Add event listeners
    setupQuestionEventListeners(questionDiv, questionData);
    
    return questionDiv;
}

function createTableHTML(questionData, savedAnswer) {
    const tableData = savedAnswer && savedAnswer.length > 0 ? savedAnswer : questionData.tableRows;
    
    let tableHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    ${questionData.tableHeaders.map(header => `<th>${header}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${tableData.map((row, rowIndex) => `
                    <tr>
                        ${row.map((cell, cellIndex) => `
                            <td>
                                <input type="text" class="table-input" 
                                       data-row="${rowIndex}" 
                                       data-col="${cellIndex}" 
                                       value="${cell}" 
                                       placeholder="Enter ${questionData.tableHeaders[cellIndex].toLowerCase()}">
                            </td>
                        `).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    return tableHTML;
}

function setupQuestionEventListeners(questionElement, questionData) {
    const editBtn = questionElement.querySelector('.edit-btn');
    const notRelevantBtn = questionElement.querySelector('.not-relevant-btn');
    const questionText = questionElement.querySelector('.question-text');
    const answerInput = questionElement.querySelector('.answer-input');
    const tableInputs = questionElement.querySelectorAll('.table-input');

    // Edit button functionality
    editBtn.addEventListener('click', () => {
        const isEditing = questionText.contentEditable === 'true';
        
        if (isEditing) {
            // Save edit
            questionText.contentEditable = 'false';
            questionText.classList.remove('editing');
            editBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                </svg>
                Edit
            `;
            // Update question data
            questionData.question = questionText.textContent;
        } else {
            // Start editing
            questionText.contentEditable = 'true';
            questionText.classList.add('editing');
            questionText.focus();
            editBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Save
            `;
        }
    });

    // Not relevant button functionality
    notRelevantBtn.addEventListener('click', () => {
        const isNotRelevant = questionElement.classList.contains('not-relevant');
        
        if (isNotRelevant) {
            questionElement.classList.remove('not-relevant');
            notRelevantBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                    <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                </svg>
                Not Relevant
            `;
        } else {
            questionElement.classList.add('not-relevant');
            notRelevantBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Mark Relevant
            `;
        }
    });

    // Auto-save answers
    if (answerInput) {
        answerInput.addEventListener('input', debounce(() => {
            answersData[questionData.id] = answerInput.value;
            saveAnswersToStorage();
        }, 500));
    }

    // Auto-save table data
    tableInputs.forEach(input => {
        input.addEventListener('input', debounce(() => {
            const tableData = [];
            const table = input.closest('table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const rowData = [];
                row.querySelectorAll('input').forEach(cell => {
                    rowData.push(cell.value);
                });
                tableData.push(rowData);
            });
            
            answersData[questionData.id] = tableData;
            saveAnswersToStorage();
        }, 500));
    });
}

function saveAnswersToStorage() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
}

function addCustomQuestion() {
    const customQuestion = {
        id: `custom-${currentDisclosure}-${customQuestionCounter}`,
        question: 'Enter your custom question here...',
        type: 'text',
        answer: '',
        isCustom: true
    };
    
    currentQuestions.push(customQuestion);
    customQuestionCounter++;
    
    displayQuestions();
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Back button functionality
function setupBackButton() {
    backButton.addEventListener('click', () => {
        window.location.href = 'data-upload.html';
    });
}

// Add custom question button
function setupAddQuestionButton() {
    addQuestionBtn.addEventListener('click', addCustomQuestion);
}

// Save answers button
function setupSaveButton() {
    saveAnswersBtn.addEventListener('click', saveAnswers);
}

// Initialize the application
function initializeApp() {
    loadSavedAnswers();
    initializeNavigation();
    setupBackButton();
    setupAddQuestionButton();
    setupSaveButton();
    
    // Load report type from localStorage
    const reportType = localStorage.getItem('selectedReportType');
    if (reportType) {
        const displayNames = {
            'integrated-report': 'Integrated Report',
            'esg-sustainability-report': 'ESG/Sustainability Report',
            'brsr': 'Business Responsibility and Sustainability Report'
        };
        reportTypeDisplay.textContent = `${displayNames[reportType] || reportType} - Data Collection`;
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', initializeApp);
