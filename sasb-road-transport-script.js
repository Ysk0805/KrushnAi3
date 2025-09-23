// SASB Road Transportation Questionnaire Script

// SASB Standards Data for Road Transportation
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "TR-RO-110a.1 — Gross global Scope 1 emissions (metric tons CO₂-e)": {
            questions: [
                "Report the entity's gross global Scope 1 greenhouse gas (GHG) emissions for [Reporting Year] in metric tons CO₂-equivalent. Specify which GHGs are included, the organizational boundary and consolidation approach (operational control, financial control, or equity share), GWP factors used, emissions factors and calculation methods, and whether figures are stated before or after offsets/removals."
            ]
        },
        "TR-RO-110a.2 — Discussion of long- and short-term strategy to manage Scope 1 emissions; targets and performance": {
            questions: [
                "Describe your short- and long-term strategy or plan to manage Scope 1 emissions. For each disclosed emission-reduction target provide: base year, target year(s), whether the target is absolute or intensity-based (and denominator), coverage (% of emissions), interim milestones, and an assessment of performance vs. target for [Reporting Year]. Describe governance, internal incentives, and any reliance on offsets or credits."
            ]
        },
        "TR-RO-110a.3 — Total fuel consumed; percentage natural gas; percentage renewable (GJ; %)": {
            questions: [
                "For [Reporting Year], provide total fuel consumed for road transport operations in gigajoules (GJ), broken down by fuel type where material (e.g., diesel, gasoline, CNG/LNG, biodiesel/renewable fuels). State the percentage (%) of total fuel that was natural gas and the percentage (%) that was renewable (by energy content). Specify conversion factors and whether biofuels' biogenic CO₂ are included or excluded."
            ]
        }
    },
    "Air Quality": {
        "TR-RO-120a.1 — Air emissions of NOx (excluding N₂O), SOx, and particulate matter (PM10) (metric tons)": {
            questions: [
                "Report emissions (metric tons) for the reporting period of: (a) NOx (excluding N₂O), (b) SOx, and (c) particulate matter (PM10). State measurement or estimation methods, emission factors used, data sources, and any emissions-control technologies or fuel quality standards applied."
            ]
        }
    },
    "Driver Working Conditions / Employee Health & Safety": {
        "TR-RO-320a.1 — Total recordable incident rate (TRIR) and fatality rate for (a) direct employees and (b) contract employees (rate)": {
            questions: [
                "For [Reporting Year], disclose: (a) Total Recordable Incident Rate (TRIR) for (i) direct employees and (ii) contract employees; and (b) fatality rate for (i) direct employees and (ii) contract employees. Include definitions, counting rules, exposure hours (denominator) and whether rates are presented per 200,000 work hours or another standard basis."
            ]
        },
        "TR-RO-320a.2 — Voluntary and involuntary turnover rate for all employees (rate)": {
            questions: [
                "Report employee turnover rates for [Reporting Year]: (a) voluntary turnover rate (%) and (b) involuntary turnover rate (%), for the full workforce. State the counting method and time period (e.g., rolling 12 months) and indicate whether contractors are included or excluded."
            ]
        },
        "TR-RO-320a.3 — Description of approach to managing short-term and long-term driver health risks": {
            questions: [
                "Describe your policies and programs to manage short-term and long-term driver health risks (e.g., hours-of-service rules, fatigue management, sleep-apnoea screening, occupational health monitoring, mental-health support, ELD/EOBR usage). Explain oversight, KPIs tracked, and any material changes during [Reporting Year]."
            ]
        }
    },
    "Accident & Safety Management": {
        "TR-RO-540a.1 — Number of road accidents and incidents (Number)": {
            questions: [
                "Report the total number of road accidents and incidents (Number) during [Reporting Period]. Specify the definitions and thresholds used (e.g., DOT/FMCSA reportable accidents), and provide a breakdown by severity/type (fatal, serious injury, minor injury, property damage only, HAZMAT) and, where material, by jurisdiction."
            ]
        },
        "TR-RO-540a.2 — Safety Measurement System BASIC percentiles for: Unsafe Driving; Hours-of-Service; Driver Fitness; Controlled Substances/Alcohol; Vehicle Maintenance; Hazardous Materials Compliance (Percentiles)": {
            questions: [
                "For [Reporting Year] (or most recent measurement dates), provide Safety Measurement System (SMS/BASIC) or equivalent percentile scores for the following categories: (1) Unsafe Driving; (2) Hours-of-Service Compliance; (3) Driver Fitness; (4) Controlled Substances/Alcohol; (5) Vehicle Maintenance; and (6) Hazardous Materials Compliance. State the measurement system, jurisdiction (e.g., FMCSA), and the date(s) used."
            ]
        },
        "TR-RO-540a.3 — Number and aggregate volume of spills and releases to the environment (Number; m³)": {
            questions: [
                "Report (1) the number and (2) the aggregate volume (m³) of spills and releases to the environment attributable to your operations during [Reporting Period]. For each event category disclose materials released, definitions/thresholds applied, jurisdictions affected, remedial actions taken, and any fines or enforcement outcomes."
            ]
        }
    },
    "Activity Metrics": {
        "TR-RO-000.A — Revenue ton-miles (RTM)": {
            questions: [
                "Report total revenue ton-miles (RTM) for [Reporting Period]. Define the RTM calculation used (one ton of revenue traffic transported one mile), state units, and note any scope limitations (owned fleet vs. contracted carriers)."
            ]
        },
        "TR-RO-000.B — Load factor": {
            questions: [
                "Report load factor for [Reporting Period] and show the formula used (cargo distance travelled ÷ total distance travelled). Provide any regional or service-type adjustments applied."
            ]
        },
        "TR-RO-000.C — Number of employees; number of truck drivers": {
            questions: [
                "Report the number of employees as of [Reporting Date] (or average headcount for the year) and the number of truck drivers. Indicate whether contractors/third-party drivers are included and provide regional breakdowns if material."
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
    console.log('Initializing SASB Road Transportation Questionnaire...');
    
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
    showValidationMessage('Valid industry selection: Road Transportation', 'success');
    
    // Load saved answers
    loadAnswers();
    
    // Setup SASB sections
    renderSasbSections();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('SASB Road Transportation Questionnaire initialized successfully');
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
        if (industryData.industryName !== 'Road Transportation') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Road Transportation" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    localStorage.setItem('road-transport-answers', JSON.stringify(answers));
    localStorage.setItem('road-transport-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('road-transport-answers');
    const savedCustomQuestions = localStorage.getItem('road-transport-custom-questions');
    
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
            <h3>Welcome to the SASB Road Transportation Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Road Transportation sector. Click on any section in the left sidebar to begin answering questions.</p>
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