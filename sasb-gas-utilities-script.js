// SASB Gas Utilities & Distributors Questionnaire Script

// SASB Standards Data for Gas Utilities & Distributors
const sasbStandards = {
    "Energy Affordability": {
        "IF-GU-240a.1 — Metric: Average retail gas rate for (1) residential, (2) commercial, (3) industrial customers, and (4) transportation services only": {
            questions: [
                "Provide the average retail gas rate charged during the reporting period for: (a) residential customers, (b) commercial customers, (c) industrial customers, and (d) transportation services only (state currency per unit: $/Mcf, $/Dth, $/therm, etc.).",
                "Describe the calculation method used for each average rate (e.g., billed revenue ÷ billed volume), including any weighting, seasonal adjustments, and whether rates are billed or effective.",
                "Provide the rates for the two prior reporting periods for comparison and note any material methodology or tariff changes.",
                "List the jurisdictions / rate schedules included and any exclusions (e.g., unregulated marketing sales)."
            ]
        },
        "IF-GU-240a.2 — Metric: Typical monthly gas bill for residential customers for (1) 50 MMBtu and (2) 100 MMBtu of gas delivered per year": {
            questions: [
                "Provide the typical annual bill (currency) for a residential customer consuming (a) 50 MMBtu/year and (b) 100 MMBtu/year, showing the components (commodity, distribution, fixed charges, taxes/fees).",
                "State the assumptions used (average distribution of usage across months, temperature normalization) and the jurisdiction(s) to which the typical bill applies.",
                "Provide comparable typical-bill figures for the two prior reporting periods."
            ]
        },
        "IF-GU-240a.3 — Metric: (1) Number of residential customer gas disconnections for non-payment; (2) percentage reconnected within 30 days": {
            questions: [
                "Report the number of residential customers disconnected for non-payment during the reporting period.",
                "Of those disconnected, report the percentage reconnected within 30 days.",
                "Define the terms and methodology used for counting disconnections and reconnections (e.g., administrative suspensions, seasonal moratoria, reconnections resulting from payment arrangements).",
                "Provide the same data for the two prior reporting periods and note any extraordinary policies (e.g., COVID moratoria) affecting comparability."
            ]
        },
        "IF-GU-240a.4 — Metric: Discussion of impact of external factors on customer affordability of gas, including economic conditions of the service territory": {
            questions: [
                "Describe how external factors (inflation, unemployment, energy price shocks, weather, regulatory changes) have impacted customer affordability during the reporting period.",
                "Describe programs and policies to support vulnerable customers (discount programs, payment plans, emergency assistance, energy-efficiency subsidies) and provide utilization metrics (number of customers assisted, $ value, MMBtu supported).",
                "Provide evidence of engagement with regulators or community stakeholders addressing affordability (e.g., filings, program approvals)."
            ]
        }
    },
    "End-Use Efficiency": {
        "IF-GU-420a.1 — Metric: Percentage of gas utility revenues from rate structures that (1) are decoupled and (2) contain a lost revenue adjustment mechanism (LRAM)": {
            questions: [
                "Report the percentage of gas utility revenues (by regulated revenue base) that are from rate structures that (a) are decoupled and (b) contain a lost revenue adjustment mechanism (LRAM) for the reporting period.",
                "Describe the revenue base used (total regulated distribution revenue, consolidated utility revenue) and the method for allocating revenues to the two categories.",
                "Provide the percentage(s) for the two prior reporting periods and explain regulatory or tariff changes that affect comparability."
            ]
        },
        "IF-GU-420a.2 — Metric: Customer gas savings from efficiency measures, by market (MMBtu)": {
            questions: [
                "Report the total gas savings delivered to customers from energy-efficiency measures during the reporting period, in MMBtu, by market (disaggregate by regulated market/jurisdiction).",
                "For each market listed, state whether savings are reported on a gross or net basis and describe the EM&V methodology used (jurisdictional EM&V rules or DOE/FEMP guidance).",
                "If the company purchases or retires efficiency savings credits, disclose the amounts, retirement evidence, and whether credits were retained or sold.",
                "Report any efficiency performance incentives received, including amounts and applicable markets.",
                "Provide the prior two periods' gas savings and discuss material drivers (program expansion, regulatory requirements)."
            ]
        }
    },
    "Integrity of Gas Delivery Infrastructure": {
        "IF-GU-540a.1 — Metric: Number of (1) reportable pipeline incidents, (2) Corrective Action Orders (CAOs) received, and (3) Notices of Probable Violation (NOPVs) of pipeline safety statutes": {
            questions: [
                "Report the number of reportable pipeline incidents in the reporting period (define the jurisdictional standard used to determine \"reportable\").",
                "Report the number of Corrective Action Orders (CAOs) or equivalent enforcement actions received during the period.",
                "Report the number of Notices of Probable Violation (NOPVs) or equivalent pipeline safety violations received.",
                "For each material incident/enforcement action, provide: date, location, number of customers affected, injury/fatality information (if any), cause (if known), regulatory outcome, and remediation actions taken.",
                "Provide prior-year trend data (two prior periods) and describe preventive measures implemented."
            ]
        },
        "IF-GU-540a.2 — Metric: Percentage of distribution pipeline that is (1) cast and/or wrought iron and (2) unprotected steel": {
            questions: [
                "Provide the percentage (by length) of your distribution pipeline that is (a) cast and/or wrought iron and (b) unprotected steel (state units used: km or miles and total pipeline length denominator).",
                "Describe the definitions and inspection/recording methodology used to classify pipe material and protection status.",
                "Describe pipeline replacement or mitigation programs (annual replacement rate, prioritization criteria, expected timeline to reduce legacy pipe types)."
            ]
        },
        "IF-GU-540a.3 — Metric: Percentage of gas (1) transmission and (2) distribution pipelines inspected": {
            questions: [
                "Report the percentage (by length) of: (a) transmission pipelines inspected and (b) distribution pipelines inspected during the reporting period (define the inspection types included: inline inspection (ILI), pressure testing, leak surveys, other).",
                "Describe the inspection frequency policy and the methods used (ILI, direct assessment, leak detection surveys), plus any differences by asset class.",
                "Provide trend data (e.g., multi-year inspection coverage) and any materially changed inspection practices or technologies."
            ]
        },
        "IF-GU-540a.4 — Metric: Description of efforts to manage the integrity of gas delivery infrastructure, including risks related to safety and emissions": {
            questions: [
                "Describe your programs and governance for managing pipeline integrity (asset management, risk-ranking, targeted replacement, cathodic protection, corrosion control).",
                "Describe actions to detect and reduce methane emissions (leak detection and repair (LDAR) programs, mobile/optical surveys, continuous monitoring, emission quantification methods) and provide performance metrics (leaks found, repairs made, estimated methane emissions and methodology).",
                "Describe contractor management and third-party excavation/strike prevention measures (public awareness, one-call programs, training).",
                "Provide capital and O&M expenditures (or ranges) dedicated to integrity and emissions reduction in the reporting period and planned near-term investments."
            ]
        }
    },
    "Activity Metrics": {
        "IF-GU-000.A — Metric: Number of: (1) residential, (2) commercial, and (3) industrial customers served": {
            questions: [
                "Report the number of residential customers served (number of meters billed) as of the reporting date.",
                "Report the number of commercial customers served and the number of industrial customers served (state definitions used, e.g., interruptible vs firm/transport customers).",
                "Provide the two prior reporting periods' counts for trend purposes."
            ]
        },
        "IF-GU-000.B — Metric: Amount of natural gas delivered to: (1) residential customers, (2) commercial customers, (3) industrial customers, and (4) transferred to a third party (MMBtu)": {
            questions: [
                "Report the amount of natural gas delivered (MMBtu) during the reporting period to: (a) residential customers, (b) commercial customers, (c) industrial customers, and (d) transferred to a third party or transportation customers.",
                "State whether deliveries are owned gas only, sold/owned plus third-party throughput, or another basis; disclose the basis and provide reconciliations if necessary.",
                "Provide the two prior reporting periods' delivery volumes and note any major changes in service mix."
            ]
        },
        "IF-GU-000.C — Metric: Length of natural gas (1) transmission and (2) distribution pipelines (km or miles)": {
            questions: [
                "Provide the length of natural gas transmission pipelines owned or operated (specify units: km or miles).",
                "Provide the length of natural gas distribution pipelines owned or operated.",
                "Describe the definition and boundary used for transmission vs distribution (reference any regulatory definitions used) and provide prior-year comparatives."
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
    console.log('Gas Utilities & Distributors questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Gas Utilities & Distributors') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Gas Utilities & Distributors<br>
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
                    Infrastructure > Gas Utilities & Distributors<br>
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
    localStorage.setItem('gas-utilities-answers', JSON.stringify(answers));
    localStorage.setItem('gas-utilities-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('gas-utilities-answers');
    const savedCustomQuestions = localStorage.getItem('gas-utilities-custom-questions');
    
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
            <h3>Welcome to the SASB Gas Utilities & Distributors Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Gas Utilities & Distributors sector. Click on any section in the left sidebar to begin answering questions.</p>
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
