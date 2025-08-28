// DOM Elements
const sectionsContainer = document.querySelector('.gri-sections');
const questionsContainer = document.getElementById('questions-container');
const currentStandardTitle = document.getElementById('current-standard-title');
const reportTypeDisplay = document.getElementById('report-type-display');
const backButton = document.getElementById('back-to-data-upload');

// State Management
let currentStandard = 'gri-2';
let currentQuestions = [];
let questionCounter = 1;
let customQuestionCounter = 1;

// GRI Questions Database
const griQuestions = {
    'gri-2': [
        {
            id: 'gri-2-1',
            question: 'Legal name of the organization, structure, and headquarters location.',
            answer: ''
        },
        {
            id: 'gri-2-2',
            question: 'Sectors of operation and key markets served.',
            answer: ''
        },
        {
            id: 'gri-2-3',
            question: 'Ownership structure and legal form of the organization.',
            answer: ''
        },
        {
            id: 'gri-2-4',
            question: 'Scale of the organization (total number of employees, operations, net revenues).',
            answer: ''
        },
        {
            id: 'gri-2-5',
            question: 'Information on employees and other workers.',
            answer: ''
        }
    ],
    'gri-301': [
        {
            id: 'gri-301-1',
            question: 'Materials used by weight or volume.',
            answer: ''
        },
        {
            id: 'gri-301-2',
            question: 'Recycled input materials used.',
            answer: ''
        },
        {
            id: 'gri-301-3',
            question: 'Reclaimed products and their packaging materials.',
            answer: ''
        }
    ],
    'gri-302': [
        {
            id: 'gri-302-1',
            question: 'Energy consumption within the organization.',
            answer: ''
        },
        {
            id: 'gri-302-2',
            question: 'Energy consumption outside of the organization.',
            answer: ''
        },
        {
            id: 'gri-302-3',
            question: 'Energy intensity.',
            answer: ''
        },
        {
            id: 'gri-302-4',
            question: 'Reduction of energy consumption.',
            answer: ''
        },
        {
            id: 'gri-302-5',
            question: 'Reductions in energy requirements of products and services.',
            answer: ''
        }
    ],
    'gri-303': [
        {
            id: 'gri-303-1',
            question: 'Interactions with water as a shared resource.',
            answer: ''
        },
        {
            id: 'gri-303-2',
            question: 'Management of water discharge-related impacts.',
            answer: ''
        },
        {
            id: 'gri-303-3',
            question: 'Water withdrawal.',
            answer: ''
        },
        {
            id: 'gri-303-4',
            question: 'Water discharge.',
            answer: ''
        },
        {
            id: 'gri-303-5',
            question: 'Water consumption.',
            answer: ''
        }
    ],
    'gri-401': [
        {
            id: 'gri-401-1',
            question: 'New employee hires and employee turnover.',
            answer: ''
        },
        {
            id: 'gri-401-2',
            question: 'Benefits provided to full-time employees that are not provided to temporary or part-time employees.',
            answer: ''
        },
        {
            id: 'gri-401-3',
            question: 'Parental leave.',
            answer: ''
        }
    ],
    'gri-403': [
        {
            id: 'gri-403-1',
            question: 'Occupational health and safety management system.',
            answer: ''
        },
        {
            id: 'gri-403-2',
            question: 'Hazard identification, risk assessment, and incident investigation.',
            answer: ''
        },
        {
            id: 'gri-403-3',
            question: 'Occupational health services.',
            answer: ''
        },
        {
            id: 'gri-403-4',
            question: 'Worker participation, consultation, and communication on occupational health and safety.',
            answer: ''
        },
        {
            id: 'gri-403-5',
            question: 'Worker training on occupational health and safety.',
            answer: ''
        },
        {
            id: 'gri-403-6',
            question: 'Promotion of worker health.',
            answer: ''
        },
        {
            id: 'gri-403-7',
            question: 'Prevention and mitigation of occupational health and safety impacts directly linked by business relationships.',
            answer: ''
        },
        {
            id: 'gri-403-8',
            question: 'Workers covered by an occupational health and safety management system.',
            answer: ''
        },
        {
            id: 'gri-403-9',
            question: 'Work-related injuries.',
            answer: ''
        },
        {
            id: 'gri-403-10',
            question: 'Work-related ill health.',
            answer: ''
        }
    ]
};

// Standard Display Names
const standardDisplayNames = {
    'gri-2': 'GRI 2 – General Disclosures',
    'gri-101': 'GRI 101 – Foundation 2016',
    'gri-102': 'GRI 102 – General Disclosures 2016',
    'gri-103': 'GRI 103 – Management Approach 2016',
    'gri-201': 'GRI 201 – Economic Performance 2016',
    'gri-202': 'GRI 202 – Market Presence 2016',
    'gri-203': 'GRI 203 – Indirect Economic Impacts 2016',
    'gri-204': 'GRI 204 – Procurement Practices 2016',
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
    'gri-402': 'GRI 402 – Labor/Management Relations 2016',
    'gri-403': 'GRI 403 – Occupational Health and Safety 2018',
    'gri-404': 'GRI 404 – Training and Education 2016',
    'gri-405': 'GRI 405 – Diversity and Equal Opportunity 2016',
    'gri-406': 'GRI 406 – Non-discrimination 2016',
    'gri-407': 'GRI 407 – Freedom of Association and Collective Bargaining 2016',
    'gri-408': 'GRI 408 – Child Labor 2016',
    'gri-409': 'GRI 409 – Forced or Compulsory Labor 2016',
    'gri-410': 'GRI 410 – Security Practices 2016',
    'gri-411': 'GRI 411 – Rights of Indigenous Peoples 2016',
    'gri-413': 'GRI 413 – Local Communities 2016',
    'gri-414': 'GRI 414 – Supplier Social Assessment 2016',
    'gri-415': 'GRI 415 – Public Policy 2016',
    'gri-416': 'GRI 416 – Customer Health and Safety 2016',
    'gri-417': 'GRI 417 – Marketing and Labeling 2016',
    'gri-418': 'GRI 418 – Customer Privacy 2016'
};

// Initialize Page
function initializePage() {
    // Load stored data
    loadStoredData();
    
    // Setup event listeners
    setupSidebarEvents();
    setupBackButton();
    
    // Load default questions
    loadQuestionsForStandard(currentStandard);
}

// Load stored data from localStorage
function loadStoredData() {
    const reportType = localStorage.getItem('selectedReportType');
    if (reportType) {
        const reportDisplayNames = {
            'integrated-report': 'Integrated Report',
            'esg-sustainability': 'ESG/Sustainability Report',
            'brsr': 'Business Responsibility and Sustainability Report'
        };
        reportTypeDisplay.textContent = `${reportDisplayNames[reportType] || reportType} - Data Collection`;
    }
}

// Setup sidebar event listeners
function setupSidebarEvents() {
    // Section toggle handlers
    const sectionHeaders = document.querySelectorAll('[data-toggle]');
    sectionHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            e.preventDefault();
            const section = header.closest('.gri-section');
            toggleSection(section);
        });
    });
    
    // Sub-standard click handlers
    const subStandards = document.querySelectorAll('.sub-standard');
    subStandards.forEach(subStandard => {
        subStandard.addEventListener('click', (e) => {
            e.preventDefault();
            const standardId = subStandard.dataset.standard;
            selectStandard(standardId);
        });
    });
    
    // GRI-2 click handler (special case - always active)
    const gri2Section = document.querySelector('[data-section="gri-2"]');
    if (gri2Section) {
        gri2Section.addEventListener('click', (e) => {
            e.preventDefault();
            selectStandard('gri-2');
        });
    }
}

// Toggle section expansion
function toggleSection(section) {
    const isExpanded = section.classList.contains('expanded');
    
    // Close all sections first
    document.querySelectorAll('.gri-section').forEach(s => {
        s.classList.remove('expanded');
    });
    
    // Open clicked section if it wasn't already open
    if (!isExpanded) {
        section.classList.add('expanded');
    }
}

// Select a standard and load its questions
function selectStandard(standardId) {
    // Update active states
    document.querySelectorAll('.gri-section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.sub-standard').forEach(sub => {
        sub.classList.remove('active');
    });
    
    // Set active standard
    if (standardId === 'gri-2') {
        document.querySelector('[data-section="gri-2"]').classList.add('active');
    } else {
        document.querySelector(`[data-standard="${standardId}"]`).classList.add('active');
    }
    
    currentStandard = standardId;
    currentStandardTitle.textContent = standardDisplayNames[standardId] || standardId;
    
    // Load questions for this standard
    loadQuestionsForStandard(standardId);
}

// Load questions for a specific standard
function loadQuestionsForStandard(standardId) {
    // Show loading state
    questionsContainer.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            Loading questions...
        </div>
    `;
    
    // Simulate loading delay
    setTimeout(() => {
        const questions = griQuestions[standardId] || [];
        currentQuestions = [...questions];
        questionCounter = questions.length + 1;
        renderQuestions();
    }, 500);
}

// Render all questions
function renderQuestions() {
    questionsContainer.innerHTML = '';
    
    // Render existing questions
    currentQuestions.forEach((question, index) => {
        const questionElement = createQuestionElement(question, index + 1);
        questionsContainer.appendChild(questionElement);
    });
    
    // Add "Add More" section
    const addMoreSection = createAddMoreSection();
    questionsContainer.appendChild(addMoreSection);
}

// Create a question element
function createQuestionElement(question, number, isCustom = false) {
    const questionDiv = document.createElement('div');
    questionDiv.className = `question-item ${isCustom ? 'custom-question' : ''}`;
    questionDiv.dataset.questionId = question.id;
    
    questionDiv.innerHTML = `
        <div class="question-header">
            <div class="question-number">${number}.</div>
            <div class="question-text">
                <textarea class="question-input read-only" readonly>${question.question}</textarea>
            </div>
            <div style="display: flex; gap: 8px; align-items: flex-start;">
                ${isCustom ? `
                    <div class="custom-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
                        </svg>
                        Custom
                    </div>
                    <button class="remove-question-button" onclick="removeCustomQuestion('${question.id}')">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Remove
                    </button>
                ` : ''}
                <button class="edit-button" onclick="toggleEditQuestion('${question.id}')">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit
                </button>
            </div>
        </div>
        <div class="answer-section">
            <label class="answer-label">Please provide your response here...</label>
            <textarea class="answer-input" placeholder="Enter your detailed response here..." data-question-id="${question.id}">${question.answer}</textarea>
        </div>
    `;
    
    // Add event listener for answer input
    const answerInput = questionDiv.querySelector('.answer-input');
    answerInput.addEventListener('input', (e) => {
        saveAnswer(question.id, e.target.value);
    });
    
    return questionDiv;
}

// Create add more section
function createAddMoreSection() {
    const addMoreDiv = document.createElement('div');
    addMoreDiv.className = 'add-more-section';
    addMoreDiv.innerHTML = `
        <button class="add-more-button" onclick="addCustomQuestion()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Add More Questions
        </button>
        <p class="add-more-text">Add your own custom questions if needed</p>
    `;
    return addMoreDiv;
}

// Toggle question edit mode
function toggleEditQuestion(questionId) {
    const questionElement = document.querySelector(`[data-question-id="${questionId}"]`);
    const questionInput = questionElement.querySelector('.question-input');
    const editButton = questionElement.querySelector('.edit-button');
    
    if (questionInput.classList.contains('read-only')) {
        // Enter edit mode
        questionInput.classList.remove('read-only');
        questionInput.removeAttribute('readonly');
        questionInput.focus();
        
        editButton.classList.add('save');
        editButton.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="20,6 9,17 4,12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Save
        `;
    } else {
        // Save and exit edit mode
        const newQuestion = questionInput.value.trim();
        if (newQuestion) {
            // Update question in data
            const questionIndex = currentQuestions.findIndex(q => q.id === questionId);
            if (questionIndex !== -1) {
                currentQuestions[questionIndex].question = newQuestion;
            }
            
            questionInput.classList.add('read-only');
            questionInput.setAttribute('readonly', true);
            
            editButton.classList.remove('save');
            editButton.innerHTML = `
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Edit
            `;
        }
    }
}

// Add custom question
function addCustomQuestion() {
    const customQuestion = {
        id: `custom-${currentStandard}-${customQuestionCounter}`,
        question: 'Enter your custom question here...',
        answer: '',
        isCustom: true
    };
    
    currentQuestions.push(customQuestion);
    customQuestionCounter++;
    
    // Re-render questions
    renderQuestions();
    
    // Focus on the new question for editing
    setTimeout(() => {
        toggleEditQuestion(customQuestion.id);
    }, 100);
}

// Remove custom question
function removeCustomQuestion(questionId) {
    if (confirm('Are you sure you want to remove this custom question?')) {
        currentQuestions = currentQuestions.filter(q => q.id !== questionId);
        renderQuestions();
    }
}

// Save answer
function saveAnswer(questionId, answer) {
    const questionIndex = currentQuestions.findIndex(q => q.id === questionId);
    if (questionIndex !== -1) {
        currentQuestions[questionIndex].answer = answer;
    }
    
    // Save to localStorage
    const allAnswers = JSON.parse(localStorage.getItem('griAnswers') || '{}');
    allAnswers[questionId] = answer;
    localStorage.setItem('griAnswers', JSON.stringify(allAnswers));
}

// Setup back button
function setupBackButton() {
    backButton.addEventListener('click', () => {
        window.location.href = 'data-upload.html';
    });
}

// Load saved answers
function loadSavedAnswers() {
    const savedAnswers = JSON.parse(localStorage.getItem('griAnswers') || '{}');
    
    // Update current questions with saved answers
    currentQuestions.forEach(question => {
        if (savedAnswers[question.id]) {
            question.answer = savedAnswers[question.id];
        }
    });
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializePage();
    loadSavedAnswers();
});

// Make functions globally available
window.toggleEditQuestion = toggleEditQuestion;
window.addCustomQuestion = addCustomQuestion;
window.removeCustomQuestion = removeCustomQuestion;
