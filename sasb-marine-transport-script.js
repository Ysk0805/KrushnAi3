// SASB Marine Transportation Questionnaire Script

// SASB Standards Data for Marine Transportation
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "TR-MT-110a.1 — Gross global Scope 1 emissions": {
            questions: [
                "Report gross global Scope 1 GHG emissions (metric tonnes CO2e) for the reporting period. Specify consolidation approach (financial control, operational control, or equity share) per GHG Protocol and key calculation factors/methods used."
            ]
        },
        "TR-MT-110a.2 — Strategy/targets to manage Scope 1 emissions": {
            questions: [
                "Describe your short- and long-term strategy or plan to manage Scope 1 emissions, including emission-reduction targets, timelines, and progress against those targets during the reporting period."
            ]
        },
        "TR-MT-110a.3 — Total energy consumed; % from heavy fuel; energy from renewable/low-carbon sources": {
            questions: [
                "Disclose total energy consumed (GJ) for vessel operations, the percentage from heavy fuel oil, and the energy from renewable/low-carbon sources (GJ). State methods and organizational boundaries."
            ]
        },
        "TR-MT-110a.4 — Average Energy Efficiency Design Index (EEDI) for new ships": {
            questions: [
                "Provide the average EEDI (g CO2 per tonne-nautical mile) for new ships delivered during the reporting period, including vessel categories and calculation approach."
            ]
        }
    },
    "Air Quality": {
        "TR-MT-120a.1 — Air emissions of NOx, SOx, and particulate matter (PM)": {
            questions: [
                "Report emissions of (1) NOx (excluding N2O), (2) SOx, and (3) particulate matter from vessel operations during the reporting period (metric tonnes), with estimation/measurement methods."
            ]
        }
    },
    "Ecological Impacts": {
        "TR-MT-160a.1 — Shipping duration in marine protected or conservation areas": {
            questions: [
                "State total shipping duration (travel days) within marine protected areas or areas of protected conservation status during the reporting period and identify the sources used to determine such areas."
            ]
        },
        "TR-MT-160a.2 — Implementation of ballast water exchange and treatment": {
            questions: [
                "Disclose the percentage of total ballast water operations using (a) exchange and (b) treatment systems during the reporting period. Note applicable conventions (e.g., IMO BWM) and system types."
            ]
        },
        "TR-MT-160a.3 — Spills and releases to the environment": {
            questions: [
                "Report the (1) number and (2) aggregate volume (m³) of marine spills and releases to the environment during the reporting period, including definitions, thresholds, and categories used."
            ]
        }
    },
    "Business Ethics": {
        "TR-MT-510a.1 — Port calls in countries with the 20 lowest CPI rankings": {
            questions: [
                "Provide the number of port calls made in countries ranking in the bottom 20 of Transparency International's Corruption Perceptions Index during the reporting period, and describe screening/controls applied."
            ]
        },
        "TR-MT-510a.2 — Monetary losses from bribery/corruption legal proceedings": {
            questions: [
                "Disclose total monetary losses from legal proceedings associated with bribery or corruption concluded during the reporting period, with brief case descriptions where applicable."
            ]
        }
    },
    "Employee Health & Safety": {
        "TR-MT-320a.1 — Lost time incident rate (LTIR)": {
            questions: [
                "Provide the LTIR for the reporting period, calculated as lost time incidents per 1,000,000 hours worked. Clarify scope (employees/contractors) and definitions applied."
            ]
        }
    },
    "Accident & Safety Management": {
        "TR-MT-540a.1 — Marine casualties; % very serious (IMO)": {
            questions: [
                "Report (a) number of marine casualties and (b) percentage classified as \"very serious\" per IMO definitions during the reporting period. Summarize root causes and corrective actions where relevant."
            ]
        },
        "TR-MT-540a.2 — Conditions of class or recommendations": {
            questions: [
                "Disclose the number of conditions of class or class recommendations issued during the reporting period and describe underlying causes/themes if material."
            ]
        },
        "TR-MT-540a.3 — Port State Control deficiencies and detentions": {
            questions: [
                "Provide the rate of Port State Control deficiencies and the number of detentions during the reporting period. Include methodology for rate calculation and key improvement actions."
            ]
        }
    },
    "Activity Metrics": {
        "TR-MT-000.A — Number of shipboard personnel": {
            questions: [
                "Report the total number of shipboard personnel during the reporting period and define the counting method (e.g., average or year-end headcount)."
            ]
        },
        "TR-MT-000.B — Total distance travelled by vessels": {
            questions: [
                "Disclose the total distance travelled by vessels during the reporting period (nautical miles), with scope (owned/operated/chartered-in) and data sources."
            ]
        },
        "TR-MT-000.C — Operating days": {
            questions: [
                "Report total operating days for the fleet during the reporting period and how operating days are defined/calculated."
            ]
        },
        "TR-MT-000.D — Deadweight tonnage (DWT)": {
            questions: [
                "Provide total deadweight tonnage of the fleet as of the reporting date and note changes due to acquisitions, sales, or newbuild deliveries."
            ]
        },
        "TR-MT-000.E — Number of assets in fleet": {
            questions: [
                "Disclose the number of assets in the fleet as of the reporting date, by vessel type if available."
            ]
        },
        "TR-MT-000.F — Number of vessel port calls": {
            questions: [
                "Report the number of vessel port calls during the reporting period and provide scope notes (owned/operated/chartered-in)."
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
    console.log('Initializing SASB Marine Transportation Questionnaire...');
    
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
    showValidationMessage('Valid industry selection: Marine Transportation', 'success');
    
    // Load saved answers
    loadAnswers();
    
    // Setup SASB sections
    renderSasbSections();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('SASB Marine Transportation Questionnaire initialized successfully');
}

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    // Check if user has selected the correct path
    if (selectedSasbCategory !== 'transportation') {
        return {
            isValid: false,
            message: 'Invalid SASB category selected. This questionnaire is only for Transportation sector.',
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
        if (industryData.industryName !== 'Marine Transportation') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Marine Transportation" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    localStorage.setItem('marine-transport-answers', JSON.stringify(answers));
    localStorage.setItem('marine-transport-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('marine-transport-answers');
    const savedCustomQuestions = localStorage.getItem('marine-transport-custom-questions');
    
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
            <h3>Welcome to the SASB Marine Transportation Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Marine Transportation sector. Click on any section in the left sidebar to begin answering questions.</p>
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
