// SASB Hardware Questionnaire Script

// SASB Standards Data for Hardware
const sasbStandards = {
    "Product Security": {
        "TC-HW-230a.1 — Description of approach to identifying and addressing data security risks in products": {
            questions: [
                "Describe governance, policies, and processes used to identify and address data security risks in products.",
                "Describe the product vulnerability disclosure program (policy, intake channels, coordinated disclosure, PSIRT/CSIRT).",
                "Describe product security testing and validation practices (e.g., penetration testing, fuzzing, third-party certifications).",
                "Describe your approach to security updates and patch management for products in the field.",
                "Explain how customer data handled by products is protected by default (e.g., encryption, access controls)."
            ]
        }
    },
    "Employee Engagement, Diversity & Inclusion": {
        "TC-HW-330a.1 — Percentage of gender and racial/ethnic group representation for (1) management, (2) technical staff, and (3) all other employees": {
            questions: [
                "Report gender representation percentages for (1) management, (2) technical staff, and (3) all other employees.",
                "Report racial/ethnic group representation percentages for (1) management, (2) technical staff, and (3) all other employees.",
                "Define how \"management,\" \"technical staff,\" and racial/ethnic categories are determined and disclose the reporting boundary."
            ]
        }
    },
    "Product Lifecycle Management": {
        "TC-HW-410a.1 — Percentage of products by revenue that contain IEC 62474 declarable substances": {
            questions: [
                "Report the percentage of products by revenue that contain IEC 62474 declarable substances.",
                "List declarable substances present above thresholds and how eligibility was determined.",
                "Describe monitoring and compliance processes for declarable substances."
            ]
        },
        "TC-HW-410a.2 — Percentage of eligible products, by revenue, meeting the requirements for EPEAT registration or equivalent": {
            questions: [
                "Report the percentage of eligible products, by revenue, meeting EPEAT or equivalent requirements.",
                "Identify eligible product categories and exclusions.",
                "Provide a breakdown by EPEAT rating level (Bronze/Silver/Gold) if applicable."
            ]
        },
        "TC-HW-410a.3 — Percentage of eligible products, by revenue, meeting ENERGY STAR® criteria": {
            questions: [
                "Report the percentage of eligible products, by revenue, meeting ENERGY STAR criteria.",
                "Identify eligible product categories and exclusions; specify program versions.",
                "Describe methods used to determine eligibility and revenue allocation."
            ]
        },
        "TC-HW-410a.4 — Weight of end-of-life products and e-waste recovered; percentage recycled": {
            questions: [
                "Report the total weight of end-of-life products and e-waste recovered (metric tons).",
                "Report the percentage of recovered material reused, recycled, or otherwise disposed.",
                "Identify e-waste recycling standards/certifications used (e.g., R2, e-Stewards).",
                "Indicate the geographic scope and whether compliance schemes or only company programs are included."
            ]
        }
    },
    "Supply Chain Management": {
        "TC-HW-430a.1 — Percentage of Tier 1 supplier facilities audited under RBA VAP or equivalent, by (a) all facilities and (b) high-risk facilities": {
            questions: [
                "Report the percentage of Tier 1 supplier facilities audited under RBA VAP or equivalent for (a) all facilities and (b) high-risk facilities.",
                "Define how \"Tier 1\" and \"high-risk facilities\" are identified.",
                "Describe audit frequency and corrective action follow-up process."
            ]
        },
        "TC-HW-430a.2 — Tier 1 suppliers' nonconformance and corrective action rates under RBA VAP or equivalent": {
            questions: [
                "Report nonconformance rates for Tier 1 suppliers: (a) priority nonconformance, (b) other nonconformance.",
                "Report corrective action closure rates for priority and other nonconformances, and typical closure timeframe.",
                "Summarize common nonconformance categories and corrective measures."
            ]
        }
    },
    "Materials Sourcing": {
        "TC-HW-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials used in products and related risks (supply, human rights, geopolitical, environmental).",
                "Describe your due diligence framework (e.g., OECD-aligned), supplier engagement, and third-party assurance.",
                "Describe substitution, recycling/reuse, and circular design strategies to reduce dependency.",
                "Provide KPIs to track effectiveness (e.g., % conformant smelters/refiners, % suppliers completing CMRT/EMRT)."
            ]
        }
    },
    "Activity Metrics": {
        "TC-HW-000.A — Number of units produced by product category": {
            questions: [
                "Report the total number of units produced by product category."
            ]
        },
        "TC-HW-000.B — Area of manufacturing facilities": {
            questions: [
                "Report the total area of manufacturing facilities (m²)."
            ]
        },
        "TC-HW-000.C — Percentage of production from owned facilities": {
            questions: [
                "Report the percentage of production from owned facilities."
            ]
        }
    }
};

// Global variables
let currentSection = null;
let currentStandard = null;
let answers = {};
let customQuestions = [];

// Initialize the questionnaire
function initializeQuestionnaire() {
    console.log('Initializing SASB Hardware Questionnaire...');
    
    // Validate user selection
    const validation = validateUserSelection();
    if (!validation.isValid) {
        showValidationMessage(validation.message, 'error');
        setTimeout(() => {
            window.location.href = validation.redirectUrl;
        }, 3000);
        return;
    }
    
    // Show validation success message
    showValidationMessage('Valid industry selection: Hardware', 'success');
    
    // Load saved answers
    loadAnswers();
    
    // Setup SASB sections
    renderSasbSections();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('SASB Hardware Questionnaire initialized successfully');
}

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    // Check if user has selected the correct path
    if (selectedSasbCategory !== 'technology-communication') {
        return {
            isValid: false,
            message: 'Invalid SASB category selected. This questionnaire is only for Technology & Communications sector.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    if (!selectedSasbIndustry) {
        return {
            isValid: false,
            message: 'No SASB industry selected. Please select an industry first.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    try {
        const industryData = JSON.parse(selectedSasbIndustry);
        if (industryData.industryName !== 'Hardware') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Hardware" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
                redirectUrl: 'data-upload.html'
            };
        }
    } catch (error) {
        return {
            isValid: false,
            message: 'Invalid industry selection data. Please select an industry again.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    return { isValid: true };
}

// Show validation message
function showValidationMessage(message, type) {
    const validationHeader = document.getElementById('validation-header');
    if (!validationHeader) return;
    
    const messageClass = type === 'success' ? 'success' : 'error';
    validationHeader.innerHTML = `
        <div class="validation-message ${messageClass}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${type === 'success' 
                    ? '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                    : '<path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                }
            </svg>
            ${message}
        </div>
    `;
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
    
    // Clear and populate questions container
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
                Save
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
            <div class="question-actions">
                <button class="btn-edit" onclick="editQuestion('${standardCode}-${questionIndex}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit
                </button>
                <button class="btn-not-relevant" onclick="markNotRelevant('${standardCode}-${questionIndex}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Not Relevant
                </button>
            </div>
        </div>
        <div class="question-content">
            <div class="question-text">${questionText}</div>
            <textarea class="answer-input" data-question-id="${answerKey}" placeholder="Enter your answer here...">${savedAnswer}</textarea>
        </div>
    `;
    
    return questionDiv;
}

// Edit question functionality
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
    localStorage.setItem('hardware-answers', JSON.stringify(answers));
    localStorage.setItem('hardware-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('hardware-answers');
    const savedCustomQuestions = localStorage.getItem('hardware-custom-questions');
    
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
    }
    
    if (savedCustomQuestions) {
        customQuestions = JSON.parse(savedCustomQuestions);
    }
}

// Back to sections
function backToSections() {
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Hardware Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Hardware sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
    
    // Reset content header
    document.getElementById('content-title').textContent = 'Select a section to begin';
    document.getElementById('content-description').textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    // Reset current section
    currentSection = null;
    currentStandard = null;
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeQuestionnaire);
