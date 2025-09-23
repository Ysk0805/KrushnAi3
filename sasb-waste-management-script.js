// SASB Waste Management Questionnaire Script

// SASB Standards Data for Waste Management
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "IF-WM-110a.1 — Gross global Scope 1 emissions; % covered under emissions-limiting regulation; % covered under emissions-reporting regulation": {
            questions: [
                "State total gross global Scope 1 GHG emissions for the reporting period (metric tons CO₂e).",
                "What percentage (%) of Scope 1 emissions is covered under emissions-limiting regulations? List jurisdictions.",
                "What percentage (%) of Scope 1 emissions is covered under emissions-reporting regulations? List jurisdictions.",
                "Describe consolidation approach (equity share, financial control, or operational control) and calculation methodologies used."
            ]
        },
        "IF-WM-110a.2 — Total landfill gas generated": {
            questions: [
                "Report total landfill gas generated during the reporting period (MMBtu or equivalent).",
                "Identify whether this represents collected gas or generated gas (specify basis) and list data sources and conversion factors."
            ]
        },
        "IF-WM-110a.3 — Discussion of strategy to manage Scope 1 and lifecycle emissions; targets; performance vs targets": {
            questions: [
                "Describe short- and long-term strategies to reduce Scope 1 and lifecycle emissions (e.g., methane capture, RNG, electrification).",
                "Disclose GHG reduction targets (scope, baseline year, target year, intensity vs absolute).",
                "Report performance against targets this period and explain variance and corrective actions."
            ]
        }
    },
    "Fleet Fuel Management": {
        "IF-WM-110b.1 — Fleet fuel consumed; % natural gas; % renewable": {
            questions: [
                "Report total fleet fuel consumed (diesel, gasoline, CNG/LNG, electricity, other) for the reporting period (GJ or liters).",
                "What percentage (%) of fleet fuel was natural gas?",
                "What percentage (%) of fleet fuel was renewable (e.g., RNG, biodiesel)? Define renewables included.",
                "Provide methodology for fuel data capture (meters, telematics, invoices) and any estimation."
            ]
        },
        "IF-WM-110b.2 — Percentage of alternative energy vehicles in fleet": {
            questions: [
                "What percentage (%) of the fleet consists of alternative energy vehicles (e.g., CNG/LNG/RNG, hybrid, electric)?",
                "Provide fleet counts by drivetrain type and note procurement/retirement plans for next reporting period."
            ]
        }
    },
    "Air Quality": {
        "IF-WM-120a.1 — Air emissions of: (1) NOx (excluding N₂O), (2) SOx, (3) VOCs": {
            questions: [
                "Report NOx (excluding N₂O) emissions for the reporting period (metric tons).",
                "Report SOx emissions for the reporting period (metric tons).",
                "Report volatile organic compounds (VOCs) emissions for the reporting period (metric tons).",
                "Summarize measurement/estimation methods and facilities/sources included."
            ]
        },
        "IF-WM-120a.2 — Number of facilities in or near areas of dense population": {
            questions: [
                "Report the number of facilities located in or near areas of dense population (define screening criteria and sources, e.g., population within specified radius).",
                "Provide a breakdown by facility type (landfills, MRFs, transfer stations, WTE, others)."
            ]
        },
        "IF-WM-120a.3 — Number of incidents of non-compliance associated with air emissions": {
            questions: [
                "Report the number of air-emissions non-compliance incidents during the reporting period.",
                "Describe the nature of incidents, enforcement actions, and corrective actions completed."
            ]
        }
    },
    "Management of Leachate & Hazardous Waste": {
        "IF-WM-150a.1 — Total TRI releases; % of TRI releases to water": {
            questions: [
                "Report total TRI releases for the reporting period (metric tons), categorized by environmental medium (air, water, land, underground injection, off-site transfer).",
                "What percentage (%) of TRI releases was to water?",
                "Describe inventory scope (sites included), estimation methods, and any material exclusions."
            ]
        },
        "IF-WM-150a.2 — Number of corrective actions implemented for landfill releases": {
            questions: [
                "Report the number of corrective actions implemented for landfill releases during the reporting period.",
                "Briefly describe each corrective action (site, trigger, scope of remediation, status/outcome)."
            ]
        },
        "IF-WM-150a.3 — Number of incidents of non-compliance associated with environmental impacts": {
            questions: [
                "Report the number of environmental non-compliance incidents (beyond air) during the reporting period.",
                "Describe incident categories (e.g., leachate, groundwater, spills), enforcement outcomes, and remediation measures."
            ]
        }
    },
    "Labor Practices": {
        "IF-WM-310a.1 — Percentage of active workforce covered under collective bargaining agreements": {
            questions: [
                "Report the percentage (%) of active workforce covered by collective bargaining agreements (include temporary/seasonal policy).",
                "List major unions and geographies represented."
            ]
        },
        "IF-WM-310a.2 — Number of work stoppages": {
            questions: [
                "Report the number of work stoppages (strikes and lockouts) during the reporting period.",
                "Provide total days idle and brief context for each stoppage."
            ]
        }
    },
    "Workforce Health & Safety": {
        "IF-WM-320a.1 — Total recordable injury rate (TRIR)": {
            questions: [
                "Report TRIR for the reporting period (state OSHA/other standard used), including employee and contractor treatment.",
                "Provide additional safety rates if tracked (lost-time case rate, DART, fatality rate)."
            ]
        },
        "IF-WM-320a.2 — Safety Measurement System (SMS) BASIC percentiles": {
            questions: [
                "Report SMS BASIC percentiles for: (1) Unsafe Driving, (2) Hours-of-Service Compliance, (3) Driver Fitness, (4) Controlled Substances/Alcohol, (5) Vehicle Maintenance, (6) Hazardous Materials Compliance.",
                "Describe data source and applicability (e.g., U.S. FMCSA scope) and how results inform safety programs."
            ]
        },
        "IF-WM-320a.3 — Number of vehicle accidents and incidents": {
            questions: [
                "Report the number of vehicle accidents and incidents during the reporting period (define accident/incident criteria).",
                "Provide severity breakdowns (e.g., preventable, DOT-recordable, injuries/fatalities) and corrective actions."
            ]
        }
    },
    "Recycling & Resource Recovery": {
        "IF-WM-420a.1 — Amount of waste incinerated at owned/operated facilities; % hazardous; % for energy recovery": {
            questions: [
                "Report amount of waste incinerated at owned and operated facilities (metric tons).",
                "What percentage (%) of incinerated waste was hazardous?",
                "What percentage (%) of incinerated waste was used for energy recovery?",
                "Describe waste acceptance controls and facility types included."
            ]
        },
        "IF-WM-420a.2 — % of customers receiving (1) recycling services, by customer type; (2) composting services, by customer type": {
            questions: [
                "Report the percentage (%) of customers receiving recycling services by customer category (municipal, commercial, industrial, residential).",
                "Report the percentage (%) of customers receiving composting services by customer category.",
                "Define \"customer\" and basis for calculation (accounts, contracts, or households)."
            ]
        },
        "IF-WM-420a.3 — Amount of material (1) recycled, (2) composted, (3) processed as waste-to-energy": {
            questions: [
                "Report amount of material recycled (metric tons).",
                "Report amount of material composted (metric tons).",
                "Report amount of material processed as waste-to-energy (metric tons).",
                "Describe material categories, contamination thresholds, and accounting boundaries (owned vs third-party facilities)."
            ]
        },
        "IF-WM-420a.4 — Amount of electronic waste collected; % recovered through recycling": {
            questions: [
                "Report amount of electronic waste (e-waste) collected (metric tons).",
                "What percentage (%) of collected e-waste was recovered through recycling?",
                "Describe e-waste processing/chain-of-custody controls and certifications (e.g., e-Stewards, R2)."
            ]
        }
    },
    "Activity Metrics": {
        "IF-WM-000.A — Number of customers by category: (1) municipal, (2) commercial, (3) industrial, (4) residential": {
            questions: [
                "Report number of customers by category: municipal, commercial, industrial, residential (state definition and counting method).",
                "Explain any regional differences in customer classification."
            ]
        },
        "IF-WM-000.B — Vehicle fleet size": {
            questions: [
                "Report total vehicle fleet size (number) and split by vehicle class/type (collection, transfer, roll-off, support, other).",
                "Provide counts by drivetrain (diesel, CNG/LNG/RNG, electric, hybrid, other)."
            ]
        },
        "IF-WM-000.C — Number of: (1) landfills, (2) transfer stations, (3) recycling centers, (4) composting centers, (5) incinerators, (6) all other facilities": {
            questions: [
                "Report the number of facilities by type: landfills, transfer stations, recycling centers, composting centers, incinerators, all other facilities.",
                "Define \"owned and operated\" vs \"operated only\" and indicate which are included."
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
    console.log('Waste Management questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Waste Management') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Waste Management<br>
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
                    Infrastructure > Waste Management<br>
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
    localStorage.setItem('waste-management-answers', JSON.stringify(answers));
    localStorage.setItem('waste-management-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('waste-management-answers');
    const savedCustomQuestions = localStorage.getItem('waste-management-custom-questions');
    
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
            <h3>Welcome to the SASB Waste Management Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Waste Management sector. Click on any section in the left sidebar to begin answering questions.</p>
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
