// SASB Engineering & Construction Services Questionnaire Script

// SASB Standards Data for Engineering & Construction Services
const sasbStandards = {
    "Environmental Impacts of Project Development": {
        "IF-EN-160a.1 — Number of incidents of non-compliance with environmental permits, standards and regulations": {
            questions: [
                "How many incidents of non-compliance with environmental permits, standards or regulations occurred during the reporting period? (Provide date of each incident.)",
                "For each incident, identify: (a) project name/location, (b) legal/regulatory citation, (c) brief description of the non-compliance, (d) whether the incident involved a subcontractor under your direct supervision, (e) enforcement outcome (fine, warning, remediation), and (f) current status (open/closed).",
                "Confirm whether you include one-time violations, continuous discharges and non-continuous discharges and describe your counting methodology.",
                "Provide any supporting documentation or references (permit notices, enforcement letters, remediation plans)."
            ]
        },
        "IF-EN-160a.2 — Discussion of processes to assess and manage environmental risks associated with project design, siting and construction": {
            questions: [
                "Describe your processes to assess environmental risks at project siting and design (including baseline studies, environmental impact assessments, and screening).",
                "Describe how you evaluate feasible, environmentally preferable alternatives during project planning.",
                "Explain procedures for stakeholder engagement and how stakeholder input influences environmental risk management.",
                "Describe operational controls used during construction to minimise environmental impacts (e.g., erosion control, stormwater management, hazardous substances handling, habitat/biodiversity protection).",
                "List codes, standards or guidance used (e.g., BREEAM, IFC Performance Standards, LEED, ISO), and explain how you apply them across regions.",
                "Describe how you categorise project environmental risk severity (e.g., IFC Category A/B/C) and how processes differ for higher-risk projects."
            ]
        }
    },
    "Structural Integrity & Safety": {
        "IF-EN-250a.1 — Amount of defect- and safety-related rework costs": {
            questions: [
                "What was the total amount of defect- and safety-related rework costs incurred during the reporting period (currency)?",
                "For the amount above, provide a breakdown by (a) project, (b) type of rework (design error, construction defect, safety remediation), and (c) cost categories (labour, materials, subcontractor, equipment).",
                "For projects with material rework, describe root causes and corrective actions implemented.",
                "Confirm that you exclude client-driven change orders, scope revisions or design changes requested by the owner, and describe your approach to distinguishing rework from change orders.",
                "Describe controls/policies used to prevent rework (design QA/QC, inspection regimes, third-party verification)."
            ]
        },
        "IF-EN-250a.2 — Total amount of monetary losses as a result of legal proceedings associated with defect- and safety-related incidents": {
            questions: [
                "State the total monetary losses (currency) recognised during the reporting period resulting from legal proceedings associated with defect- and safety-related incidents.",
                "For each material legal proceeding, provide: (a) short description, (b) jurisdiction, (c) date, (d) amount, (e) status (settled, adjudicated, ongoing), and (f) corrective actions or remedial measures taken.",
                "Clarify whether monetary losses exclude legal defence fees and confirm the scope included (civil judgments, regulatory penalties, criminal fines, disgorgement, restitution)."
            ]
        }
    },
    "Workforce Health & Safety": {
        "IF-EN-320a.1 — (1) Total recordable incident rate (TRIR); (2) Fatality rate; (3) Near miss frequency rate (NMFR) for (a) direct employees and (b) contract employees": {
            questions: [
                "Report the Total Recordable Incident Rate (TRIR) for direct employees during the reporting period (value and unit; show formula used).",
                "Report the TRIR for contract employees during the reporting period (value and unit; show formula used).",
                "Report the fatality rate for direct employees during the reporting period (value, number of fatalities, and denominator used).",
                "Report the fatality rate for contract employees during the reporting period (value, number of fatalities, and denominator used).",
                "Report the Near Miss Frequency Rate (NMFR) for direct employees during the reporting period (value and formula).",
                "Report the NMFR for contract employees during the reporting period (value and formula).",
                "Provide the total hours worked (denominator) used to calculate TRIR/NMFR for (a) direct employees and (b) contract employees.",
                "Provide the definitions and counting rules used for (a) recordable incidents, (b) fatalities, and (c) near misses; state whether OSHA (or local equivalent) definitions were used.",
                "Provide three-year trend data (current year and two prior years) for TRIR, fatality rate, and NMFR for direct and contract employees.",
                "Describe your safety management system and key practices (incident investigation and root-cause analysis, leading indicators, behaviour-based safety, permit-to-work, contractor management).",
                "Provide KPIs and coverage for safety training and oversight: (a) average H&S training hours per direct employee, (b) average H&S training hours per contractor (or % of workforce trained), (c) % of projects with documented safety management plans.",
                "List material safety incidents in the reporting period (project name, date, brief description, root cause, corrective actions, status)."
            ]
        }
    },
    "Lifecycle Impacts of Buildings & Infrastructure": {
        "IF-EN-410a.1 — Number of (1) commissioned projects certified to a third-party multi-attribute sustainability standard and (2) active projects seeking such certification": {
            questions: [
                "During the reporting period, how many commissioned projects were certified to a third-party multi-attribute sustainability standard (provide standard name for each; e.g., LEED, BREEAM, Envision)?",
                "How many active projects at period end were actively seeking such certification (provide list and standard sought)?",
                "For each certified or seeking project, provide: project name, location, certification level (if applicable), and scope of your role (design, build, EPC, consultancy).",
                "Describe your internal process for pursuing and documenting project certification, and explain criteria for counting a project as \"active\" seeking certification."
            ]
        },
        "IF-EN-410a.2 — Discussion of process to incorporate operational-phase energy and water efficiency considerations into project planning and design": {
            questions: [
                "Describe your process for integrating operational-phase energy and water efficiency into design (e.g., modeling, lifecycle analysis, target setting).",
                "List codes, guidelines and standards used to design for operational efficiency (e.g., local building codes, ASHRAE standards, WHO guidance), and explain if/how your practices exceed code requirements.",
                "Describe how you evaluate trade-offs between upfront construction costs and lifecycle operational savings, including any tools or KPIs used.",
                "Provide examples of projects where operational efficiency considerations materially changed design, and quantify expected energy/water savings where available."
            ]
        }
    },
    "Climate Impacts of Business Mix": {
        "IF-EN-410b.1 — Amount of backlog for (1) hydrocarbon-related projects and (2) renewable energy projects": {
            questions: [
                "What was the amount of backlog (currency) at period end attributable to hydrocarbon-related projects? (Define scope/examples.)",
                "What was the amount of backlog (currency) at period end attributable to renewable energy projects? (Define scope/examples.)",
                "Provide methodology and definition of \"backlog\" used (e.g., contract value not yet recognised) and any adjustments."
            ]
        },
        "IF-EN-410b.2 — Amount of backlog cancellations associated with hydrocarbon-related projects": {
            questions: [
                "During the reporting period, what was the amount of backlog cancellations (currency) associated with hydrocarbon-related projects?",
                "For material cancellations, provide project examples, reasons for cancellation (regulatory, client decision, financing), and financial impact."
            ]
        },
        "IF-EN-410b.3 — Amount of backlog for non-energy projects associated with climate change mitigation": {
            questions: [
                "What was the amount of backlog (currency) for non-energy projects that are associated with climate change mitigation (e.g., mass transit, water infrastructure, adaptation projects)?",
                "Describe criteria used to classify a project as \"associated with climate change mitigation\" and list representative projects."
            ]
        }
    },
    "Business Ethics": {
        "IF-EN-510a.1 — Number of active projects and backlog in countries that have the 20 lowest rankings in Transparency International's Corruption Perception Index (CPI)": {
            questions: [
                "Report the number of active projects (count) in countries that rank among the 20 lowest in Transparency International's CPI (list countries considered and reporting date).",
                "Report the order backlog (currency) attributable to projects in those same low-CPI countries and provide the methodology/definition used for backlog.",
                "Provide a list of the active projects and backlog items counted above (project name, country, contract value included in backlog)."
            ]
        },
        "IF-EN-510a.2 — Total amount of monetary losses as a result of legal proceedings associated with charges of (1) bribery or corruption and (2) anticompetitive practices": {
            questions: [
                "Report the total monetary losses (currency and amount) recognized in the reporting period from legal proceedings associated with (a) bribery or corruption and (b) anticompetitive practices (provide amounts separately).",
                "For each material proceeding included above, provide: (a) short description of the allegation, (b) jurisdiction, (c) date(s), (d) amount, (e) outcome/status, and (f) remediation or corrective measures implemented."
            ]
        },
        "IF-EN-510a.3 — Description of policies and practices for prevention of (1) bribery and corruption, and (2) anti-competitive behavior in the project bidding processes": {
            questions: [
                "Provide a concise description of policies and practices to prevent bribery and corruption (code of conduct, anti-bribery policy, third-party due diligence, gifts & hospitality rules).",
                "Provide a concise description of policies and practices to prevent anti-competitive behaviour in project bidding (bid-rigging/ collusion controls, competitive tendering rules, supplier selection standards).",
                "Describe governance and oversight for these programs (board/committee ownership, compliance function, escalation paths).",
                "Describe monitoring and enforcement mechanisms (risk-based third-party screening, internal audits, whistleblower channels, investigations, disciplinary measures).",
                "Provide coverage and performance indicators: (a) % of relevant employees trained on anti-corruption/competition rules during the period, (b) number of third parties screened for corruption risk, (c) number of whistleblower reports related to bribery/anticompetitive behaviour and their outcomes (summarised)."
            ]
        }
    },
    "Activity Metrics": {
        "IF-EN-000.A — Number of active projects": {
            questions: [
                "How many active projects were you providing services to as of the reporting period close? (Define \"active\" as projects under development where you provided design/construction services; exclude projects commissioned during the period.)",
                "Provide a breakdown of active projects by segment (engineering services, infrastructure construction, non-residential building construction, building subcontractor services) and by geography."
            ]
        },
        "IF-EN-000.B — Number of commissioned projects": {
            questions: [
                "How many commissioned projects were completed and deemed ready for service during the reporting period (scope: projects you provided construction services to)?",
                "Provide a list of commissioned projects with project name, location, segment, and contract value."
            ]
        },
        "IF-EN-000.C — Total backlog": {
            questions: [
                "What was your total backlog (currency) at period end (define backlog and methodology consistent with your financial reporting)?",
                "Provide a segmental and regional breakdown of backlog (e.g., hydrocarbon vs renewable vs non-energy, by country/region).",
                "Identify any material factors affecting backlog comparability year-over-year (e.g., changes in contract recognition policy, major award or cancellation)."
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
    console.log('Engineering & Construction Services questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Engineering & Construction Services') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Engineering & Construction Services<br>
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
                    Infrastructure > Engineering & Construction Services<br>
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
    localStorage.setItem('engineering-construction-answers', JSON.stringify(answers));
    localStorage.setItem('engineering-construction-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('engineering-construction-answers');
    const savedCustomQuestions = localStorage.getItem('engineering-construction-custom-questions');
    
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
            <h3>Welcome to the SASB Engineering & Construction Services Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Engineering & Construction Services sector. Click on any section in the left sidebar to begin answering questions.</p>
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
