// SASB Forestry Management Questionnaire Script

// SASB Standards Data for Forestry Management
const sasbStandards = {
    "Ecosystem Services & Impacts": {
        "RR-FM-160a.1 — Area of forestland certified to a third-party forest management standard; percentage certified to each standard": {
            questions: [
                "What is the total area of forestland certified to any third-party forest management standard (numeric + unit)?",
                "For each standard (e.g., FSC, PEFC, SFI, ATFS, other), provide the certified area and percentage of certified area.",
                "How many acres are certified to multiple schemes? List the overlapping certifications.",
                "For non-certified forestland, describe management practices in place (e.g., biodiversity protection, harvesting techniques, inspections).",
                "Were any certifications suspended or terminated during the reporting period? If yes, provide details.",
                "Has certification data been verified by a third party? Provide details."
            ]
        },
        "RR-FM-160a.2 — Area of forestland with protected conservation status": {
            questions: [
                "What is the total area of forestland with protected conservation status (numeric + unit)?",
                "What types of conservation designations apply (e.g., easements, Natura 2000, WDPA)? Provide breakdowns.",
                "Of the protected area, what portion is actively managed versus set aside?",
                "What percentage of protected areas are also certified to a forest management standard?",
                "What is the likelihood of changes in protected area status in the short- and medium-term?"
            ]
        },
        "RR-FM-160a.3 — Area of forestland in endangered species habitat": {
            questions: [
                "What is the total area of forestland located in endangered or threatened species habitat (numeric + unit)?",
                "Which species (and jurisdictional listings) are present on reported lands? Provide details.",
                "How much overlap exists between protected areas and endangered species habitat?",
                "What is the likelihood of changes in endangered species habitat area, and what operational impacts may result?"
            ]
        },
        "RR-FM-160a.4 — Description of approach to optimising opportunities from ecosystem services": {
            questions: [
                "Which ecosystem services are managed or influenced by your forestlands (e.g., carbon sequestration, water purification, recreation)?",
                "For each ecosystem service, describe management actions taken to protect or optimise it.",
                "For ecosystem services generating direct payments (e.g., carbon credits, payments for ecosystem services), disclose amounts received and contract details.",
                "For non-monetised ecosystem services, how are these monitored and managed?",
                "How are trade-offs between timber production and ecosystem services evaluated and governed?"
            ]
        }
    },
    "Rights of Indigenous Peoples": {
        "RR-FM-210a.1 — Area of forestland in Indigenous land": {
            questions: [
                "What is the total area of forestland located in Indigenous land (numeric + unit)?"
            ]
        },
        "RR-FM-210a.2 — Description of engagement processes and due diligence practices with respect to human rights, Indigenous rights, and the local community": {
            questions: [
                "Describe the engagement processes and due diligence practices related to human rights, Indigenous rights, and local community.",
                "Were Free, Prior and Informed Consent (FPIC) or similar tools used? If yes, describe how and in which areas.",
                "How are Indigenous Peoples' property, tenure, use rights, and traditional territories incorporated into forest management decisions?",
                "Describe any formal agreements, partnerships, or protocols with Indigenous communities (e.g., employment, training, cultural site protection, revenue sharing).",
                "Have there been any incidents or grievances related to Indigenous Peoples' rights during the reporting period? If yes, provide details and resolution steps."
            ]
        }
    },
    "Climate Change Adaptation": {
        "RR-FM-450a.1 — Description of strategy to manage opportunities for and risks to forest management and timber production presented by climate change": {
            questions: [
                "Provide the entity's strategy or plan for managing climate change adaptation in forestry operations.",
                "Identify key climate risks and opportunities (physical and transition) materially affecting forestlands.",
                "Who is responsible for governance and oversight of climate-related forest risks?",
                "What time horizons are used, and was scenario analysis performed? Provide key findings.",
                "What adaptation measures have been implemented or planned? Provide costs, timelines, and KPIs.",
                "What are the financial implications of climate-related risks and opportunities (revenues, costs, insurance, asset values)?",
                "How is the adaptation strategy monitored, reviewed, and integrated into enterprise risk processes?"
            ]
        }
    },
    "Activity Metrics": {
        "RR-FM-000.A — Area of forestland owned, leased, and/or managed by the entity": {
            questions: [
                "What is the total area of forestland owned, leased, and/or managed by the entity (numeric + unit)?",
                "Provide a breakdown of the area by ownership type (Owned / Leased / Managed).",
                "Provide a breakdown of the area by country/region/state.",
                "Describe the boundary used (e.g., whether only productive timberland is included).",
                "What measurement methodology was used (e.g., GIS, cadastral records, third-party verification)?"
            ]
        },
        "RR-FM-000.B — Aggregate standing timber inventory": {
            questions: [
                "What is the aggregate standing timber inventory (numeric + unit)?",
                "Provide a breakdown of the inventory by species group and/or region.",
                "What methodology was used to measure/estimate the inventory?",
                "Does the inventory reported include only merchantable timber? Please clarify assumptions."
            ]
        },
        "RR-FM-000.C — Timber harvest volume": {
            questions: [
                "What is the total timber harvest volume during the reporting period (numeric + unit)?",
                "Provide a breakdown of harvest volume by region.",
                "Provide a breakdown of harvest volume by harvest type (e.g., clearcut, selective harvest, thinning).",
                "What methodology was used to measure/estimate harvest volume?",
                "What percentage of harvested timber was certified to third-party standards?"
            ]
        }
    }
};

// Global variables
let currentSection = null;
let currentStandard = null;
let customQuestions = [];
let answers = {};

// Initialize the questionnaire
document.addEventListener('DOMContentLoaded', function() {
    console.log('Forestry Management questionnaire initialized');
    
    // Validate industry selection
    validateIndustrySelection();
    
    // Render SASB sections
    renderSasbSections();
    
    // Load saved answers
    loadAnswers();
    
    // Add event listeners
    setupEventListeners();
});

// Validate industry selection
function validateIndustrySelection() {
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    const validationHeader = document.getElementById('validation-header');
    
    // Parse the selectedSasbIndustry if it's a JSON string
    let industryName = selectedSasbIndustry;
    if (selectedSasbIndustry && selectedSasbIndustry.startsWith('{')) {
        try {
            const industryObj = JSON.parse(selectedSasbIndustry);
            industryName = industryObj.industryName || industryObj.industry;
        } catch (e) {
            console.error('Error parsing selectedSasbIndustry:', e);
        }
    }
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'renewable-resources' || industryName !== 'Forestry Management') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Renewable Resources & Alternative Energy > Forestry Management<br>
                    Found: ${selectedFramework} > ${selectedSasbCategory} > ${industryName || 'None'}<br>
                    <small>Please return to the selection page and choose the correct industry.</small>
                </div>
            </div>
        `;
        validationHeader.className = 'validation-header error';
    } else {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #28a745;">✅</span>
                <div>
                    <strong>Industry Selection Validated</strong><br>
                    Renewable Resources & Alternative Energy > Forestry Management<br>
                    <small>You are viewing the correct questionnaire for your selected industry.</small>
                </div>
            </div>
        `;
        validationHeader.className = 'validation-header';
    }
}

// Render SASB sections in sidebar
function renderSasbSections() {
    const sectionsContainer = document.getElementById('sasb-sections');
    
    // Clear loading message
    sectionsContainer.innerHTML = '';
    
    // Add disclosure topics
    const disclosureTopics = document.createElement('div');
    disclosureTopics.className = 'category-header';
    disclosureTopics.innerHTML = '<h4>Disclosure Topics</h4>';
    sectionsContainer.appendChild(disclosureTopics);
    
    Object.keys(sasbStandards).forEach(sectionName => {
        if (sectionName !== 'Activity Metrics') {
            const sectionElement = createSectionElement(sectionName);
            sectionsContainer.appendChild(sectionElement);
        }
    });
    
    // Add activity metrics
    const activityMetrics = document.createElement('div');
    activityMetrics.className = 'category-header';
    activityMetrics.innerHTML = '<h4>Activity Metrics</h4>';
    sectionsContainer.appendChild(activityMetrics);
    
    const activityMetricsSection = createSectionElement('Activity Metrics');
    sectionsContainer.appendChild(activityMetricsSection);
}

// Create section element
function createSectionElement(sectionName) {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    
    const sectionHeader = document.createElement('div');
    sectionHeader.className = 'section-header';
    sectionHeader.onclick = () => toggleSection(sectionName);
    
    sectionHeader.innerHTML = `
        <div class="section-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <span>${sectionName}</span>
        <div class="expand-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
    `;
    
    const subStandards = document.createElement('div');
    subStandards.className = 'sub-standards';
    subStandards.style.display = 'none';
    
    Object.keys(sasbStandards[sectionName]).forEach(standardKey => {
        const standard = sasbStandards[sectionName][standardKey];
        const disclosureDiv = document.createElement('div');
        disclosureDiv.className = 'disclosure-type';
        disclosureDiv.onclick = (e) => {
            e.stopPropagation();
            showQuestions(sectionName, standardKey, standard);
        };
        
        disclosureDiv.innerHTML = `
            <div class="disclosure-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <span>${standardKey}</span>
        `;
        
        subStandards.appendChild(disclosureDiv);
    });
    
    sectionDiv.appendChild(sectionHeader);
    sectionDiv.appendChild(subStandards);
    
    return sectionDiv;
}

// Toggle section expansion
function toggleSection(sectionName) {
    const sectionElement = event.currentTarget.closest('.sasb-section');
    const subStandards = sectionElement.querySelector('.sub-standards');
    const header = sectionElement.querySelector('.section-header');
    
    if (subStandards.style.display === 'none') {
        subStandards.style.display = 'block';
        header.classList.add('expanded');
    } else {
        subStandards.style.display = 'none';
        header.classList.remove('expanded');
    }
}

// Show questions for selected standard
function showQuestions(sectionName, standardKey, standard) {
    currentSection = sectionName;
    currentStandard = standardKey;
    
    // Extract code from the key (everything before the first " — ")
    const standardCode = standardKey.split(' — ')[0];
    
    // Update content header
    document.getElementById('content-title').textContent = standardKey;
    document.getElementById('content-description').textContent = `Answer the following questions for ${standardCode}`;
    
    // Render questions
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = '';
    
    standard.questions.forEach((question, index) => {
        const questionElement = createQuestionElement(standardCode, index, question);
        questionsContainer.appendChild(questionElement);
    });
    
    // Add section actions
    const sectionActions = document.createElement('div');
    sectionActions.className = 'section-actions';
    sectionActions.innerHTML = `
        <button class="btn btn-secondary" onclick="backToSections()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Back to Sections
        </button>
        <div style="display: flex; gap: 1rem;">
            <button class="btn-add-question" onclick="addCustomQuestion()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Add Question
            </button>
            <button class="btn btn-primary" onclick="saveAnswers()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16L21 8V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M17 21V13H7V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M7 3V8H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Save Answers
            </button>
        </div>
    `;
    questionsContainer.appendChild(sectionActions);
}

// Create question element
function createQuestionElement(standardCode, questionIndex, questionText) {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.id = `question-${standardCode}-${questionIndex}`;
    
    const answerKey = `${standardCode}-${questionIndex}`;
    const savedAnswer = answers[answerKey] || '';
    
    questionDiv.innerHTML = `
        <div class="question-header">
            <div class="question-code">${standardCode}</div>
            <div class="question-text">${questionText}</div>
        </div>
        <textarea 
            class="answer-input" 
            placeholder="Enter your answer here..."
            data-question-id="${answerKey}"
        >${savedAnswer}</textarea>
        <div class="question-actions">
            <button class="btn btn-outline" onclick="editQuestion('${answerKey}')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Edit
            </button>
            <button class="btn btn-secondary" onclick="markNotRelevant('${answerKey}')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Not Relevant
            </button>
        </div>
    `;
    
    return questionDiv;
}

// Edit question text
function editQuestion(questionId) {
    const questionElement = document.getElementById(`question-${questionId}`);
    const questionText = questionElement.querySelector('.question-text');
    const currentText = questionText.textContent;
    
    const newText = prompt('Edit question text:', currentText);
    if (newText && newText.trim() !== currentText) {
        questionText.textContent = newText.trim();
        // Save the edited question
        answers[`${questionId}-edited`] = newText.trim();
        saveAnswers();
    }
}

// Mark question as not relevant
function markNotRelevant(questionId) {
    const questionElement = document.getElementById(`question-${questionId}`);
    const answerInput = questionElement.querySelector('.answer-input');
    
    answerInput.value = 'Not Relevant';
    answerInput.style.backgroundColor = '#f8f9fa';
    answerInput.style.color = '#6c757d';
    answerInput.disabled = true;
    
    // Save the answer
    answers[questionId] = 'Not Relevant';
    saveAnswers();
}

// Add custom question
function addCustomQuestion() {
    const questionText = prompt('Enter your custom question:');
    if (questionText && questionText.trim()) {
        const customQuestionId = `custom-${Date.now()}`;
        customQuestions.push({
            id: customQuestionId,
            text: questionText.trim(),
            standard: currentStandard || 'Custom'
        });
        
        // Add to current questions display
        const questionsContainer = document.getElementById('questions-container');
        const sectionActions = questionsContainer.querySelector('.section-actions');
        
        const customQuestionElement = createQuestionElement('CUSTOM', customQuestions.length - 1, questionText.trim());
        customQuestionElement.id = `question-${customQuestionId}`;
        customQuestionElement.querySelector('.question-code').textContent = 'CUSTOM';
        
        questionsContainer.insertBefore(customQuestionElement, sectionActions);
    }
}

// Save answers
function saveAnswers() {
    // Collect all answers
    const answerInputs = document.querySelectorAll('.answer-input');
    answerInputs.forEach(input => {
        const questionId = input.getAttribute('data-question-id');
        if (questionId) {
            answers[questionId] = input.value;
        }
    });
    
    // Save to localStorage
    localStorage.setItem('forestry-management-answers', JSON.stringify(answers));
    localStorage.setItem('forestry-management-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('forestry-management-answers');
    const savedCustomQuestions = localStorage.getItem('forestry-management-custom-questions');
    
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
    }
    
    if (savedCustomQuestions) {
        customQuestions = JSON.parse(savedCustomQuestions);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Auto-save on input change
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('answer-input')) {
            const questionId = e.target.getAttribute('data-question-id');
            if (questionId) {
                answers[questionId] = e.target.value;
            }
        }
    });
}

// Back to sections (show welcome message)
function backToSections() {
    // Update content header
    document.getElementById('content-title').textContent = 'Select a section to begin';
    document.getElementById('content-description').textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    // Show welcome message
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Forestry Management Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Forestry Management sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
    
    // Reset current section
    currentSection = null;
    currentStandard = null;
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}
