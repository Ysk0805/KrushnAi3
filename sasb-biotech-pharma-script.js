// SASB Biotechnology & Pharmaceuticals Questionnaire Script

// SASB Standards Data for Biotechnology & Pharmaceuticals
const sasbStandards = {
    "Safety of Clinical Trial Participants": {
        "HC-BP-210a.1 – Discussion, by region, of processes to ensure quality and patient safety during clinical trials": {
            questions: [
                "Describe your processes to ensure clinical trial quality and patient safety, by world region.",
                "Summarize governance and oversight for Good Clinical Practice (GCP), including policies, SOPs, audits, and training.",
                "Explain how you monitor trial sites and CROs, including risk-based monitoring and data integrity controls.",
                "Describe your adverse event reporting and safety signal detection processes during trials."
            ]
        },
        "HC-BP-210a.2 – Inspections related to clinical trial management and pharmacovigilance resulting in (1) voluntary remediation or (2) regulatory/administrative actions": {
            questions: [
                "Report the number of inspections related to clinical trial management and pharmacovigilance during the reporting period.",
                "Of these, how many resulted in voluntary remediation by the entity?",
                "How many resulted in regulatory or administrative actions against the entity?",
                "Provide a regional breakdown and brief description of key findings (if applicable)."
            ]
        },
        "HC-BP-210a.3 – Total monetary losses from legal proceedings associated with clinical trials in developing countries": {
            questions: [
                "State the total monetary losses (currency, amount) from legal proceedings associated with clinical trials in developing countries.",
                "Briefly describe the nature of proceedings and status/outcome (if disclosable)."
            ]
        }
    },
    "Access to Medicines": {
        "HC-BP-240a.1 – Description of actions and initiatives to promote access to healthcare products for priority diseases/countries (Access to Medicine Index)": {
            questions: [
                "Describe programs and initiatives to improve access to your products in priority diseases and priority countries (as defined by the Access to Medicine Index).",
                "Explain pricing approaches (e.g., differential pricing, patient assistance, donations, tender strategies) and eligibility criteria.",
                "Summarize partnerships (e.g., with NGOs, multilaterals, governments) and performance indicators used to evaluate impact."
            ]
        },
        "HC-BP-240a.2 – List of products on the WHO List of Prequalified Medicinal Products (PQP)": {
            questions: [
                "Provide a list of products on the WHO Prequalification of Medicines Programme (PQP) during the reporting period.",
                "For each listed product, provide INN/brand, dosage form/strength, and prequalification status/date.",
                "Note any changes versus the prior period (additions/removals)."
            ]
        }
    },
    "Affordability & Pricing": {
        "HC-BP-240b.2 – % change in weighted average list price and weighted average net price across the product portfolio vs. prior period": {
            questions: [
                "Disclose the percentage change in weighted average list price across the product portfolio vs. the previous reporting period (specify geographic scope and methodology).",
                "Disclose the percentage change in weighted average net price across the product portfolio vs. the previous reporting period (specify geographic scope and methodology).",
                "Provide a brief method summary (e.g., weighting basis, inclusions/exclusions, rebating/discount approach)."
            ]
        },
        "HC-BP-240b.3 – % change in list price and net price of the product with the largest increase vs. prior period": {
            questions: [
                "Identify the product with the largest price increase in the period and disclose the % change in list price.",
                "Disclose the % change in net price for the same product.",
                "Provide a brief explanation of drivers (e.g., launch lifecycle, supply constraints, portfolio strategy), if disclosable."
            ]
        }
    },
    "Drug Safety": {
        "HC-BP-250a.1 – Products listed in any public medical product safety or adverse-event alert database": {
            questions: [
                "List any products appearing in public safety/adverse-event alert databases (e.g., FDA, EMA, MHRA, other national agencies) during the reporting period.",
                "For each, provide date, authority/database, and a brief reason/summary of the alert.",
                "Note any corrective actions taken."
            ]
        },
        "HC-BP-250a.2 – Number of fatalities associated with products": {
            questions: [
                "Report the number of fatalities associated with your products during the reporting period (specify data sources and scope).",
                "Provide context on signal assessment, causality, and mitigations where appropriate."
            ]
        },
        "HC-BP-250a.3 – (1) Number of recalls issued, (2) total units recalled": {
            questions: [
                "State the number of product recalls issued in the reporting period.",
                "Provide the total units recalled.",
                "Break down recalls by regulatory class/type and region.",
                "Summarize root causes and corrective/preventive actions (CAPA)."
            ]
        },
        "HC-BP-250a.4 – Total amount of product accepted for takeback, reuse, or disposal": {
            questions: [
                "Disclose the total quantity of product accepted for takeback, reuse, or disposal (specify units and program types).",
                "Provide a brief description of takeback schemes and coverage."
            ]
        },
        "HC-BP-250a.5 – Number of enforcement actions in response to GMP (or equivalent) violations, by type": {
            questions: [
                "Report the number of enforcement actions related to GMP/equivalent standards in the reporting period.",
                "Break down by type (e.g., warning letters, import alerts, consent decrees, licence suspensions, other).",
                "Provide a short summary of issues and remediation status (if disclosable)."
            ]
        }
    },
    "Counterfeit Drugs": {
        "HC-BP-260a.1 – Methods/technologies to maintain traceability and prevent counterfeiting": {
            questions: [
                "Describe serialization/track-and-trace systems (e.g., DSCSA, FMD) and tamper-evident/anti-counterfeit features used.",
                "Summarize supplier and distribution controls to protect ingredients and finished goods integrity.",
                "Explain governance, testing, and continuous improvement for anti-counterfeit programs."
            ]
        },
        "HC-BP-260a.2 – Process to alert customers and partners to potential/known counterfeit risks": {
            questions: [
                "Describe your notification and escalation process when counterfeit risks are identified.",
                "Indicate timelines, channels (e.g., portals, field safety notices), and coordination with authorities/business partners.",
                "Provide examples of alerts issued and associated actions (if any)."
            ]
        },
        "HC-BP-260a.3 – Number of actions leading to raids, seizures, arrests, or criminal charges related to counterfeit products": {
            questions: [
                "Report the number of enforcement-support actions (raids, seizures, arrests, or filings) you initiated or materially supported.",
                "Provide regional breakdown and case types (if disclosable)."
            ]
        }
    },
    "Ethical Marketing": {
        "HC-BP-270a.1 – Monetary losses from legal proceedings associated with false marketing claims": {
            questions: [
                "Disclose total monetary losses from false marketing claim legal proceedings (currency and amount).",
                "Provide brief context (matter type/status) if disclosable."
            ]
        },
        "HC-BP-270a.2 – Code of ethics governing promotion of off-label use": {
            questions: [
                "Describe policies and code of ethics governing promotion and scientific exchange, including off-label restrictions.",
                "Summarize training, monitoring, and enforcement mechanisms (e.g., audits, discipline)."
            ]
        }
    },
    "Employee Recruitment, Development & Retention": {
        "HC-BP-330a.1 – Discussion of talent recruitment and retention for scientists and R&D personnel": {
            questions: [
                "Describe recruitment strategies for scientists/R&D talent, including diversity, university partnerships, and visa/sponsorship approaches.",
                "Explain retention and development programs (e.g., career paths, learning, recognition, mobility).",
                "Provide KPIs used to track R&D talent attraction/retention."
            ]
        },
        "HC-BP-330a.2 – (1) Voluntary and (2) involuntary turnover rates for: (a) executives/senior managers, (b) midlevel managers, (c) professionals, (d) all others": {
            questions: [
                "Report voluntary turnover rates for each category: (a) executives/senior managers, (b) midlevel managers, (c) professionals, (d) all others.",
                "Report involuntary turnover rates for each category above.",
                "Specify calculation method, scope, and geography used.",
                "Provide comparatives vs. prior year(s) and key drivers/initiatives."
            ]
        }
    },
    "Supply Chain Management": {
        "HC-BP-430a.1 – % of entity facilities and Tier I supplier facilities participating in Rx-360 or equivalent third-party quality/integrity audit programs": {
            questions: [
                "Report the percentage of your facilities participating in Rx-360 (or equivalent) third-party audit programs in the period.",
                "Report the percentage of Tier I supplier facilities participating in such audit programs.",
                "Describe criteria for equivalency, audit frequency, and follow-up/remediation processes."
            ]
        }
    },
    "Business Ethics": {
        "HC-BP-510a.1 – Monetary losses from legal proceedings associated with corruption and bribery": {
            questions: [
                "Disclose total monetary losses from legal proceedings associated with corruption and bribery (currency and amount).",
                "Provide brief context (matter type/status) if disclosable."
            ]
        },
        "HC-BP-510a.2 – Code of ethics governing interactions with health care professionals (HCPs)": {
            questions: [
                "Describe your code of ethics/policies governing HCP interactions (e.g., transfers of value, education, sponsorships).",
                "Summarize controls (e.g., approvals, monitoring, audits, disciplinary actions) and training coverage."
            ]
        }
    },
    "Activity Metrics": {
        "HC-BP-000.A – Number of patients treated": {
            questions: [
                "State the number of patients treated during the reporting period, with definition/scope (e.g., programs, geographies).",
                "Provide year-over-year comparison and key assumptions."
            ]
        },
        "HC-BP-000.B – Number of drugs (1) in portfolio and (2) in R&D (Phases 1–3)": {
            questions: [
                "Report the number of drugs in the commercial portfolio at period end (define inclusions/exclusions).",
                "Report the number of drug candidates in R&D by Phase 1, Phase 2, and Phase 3 at period end.",
                "Provide changes vs. prior period (launches, discontinuations, stage transitions)."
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
    console.log('Biotechnology & Pharmaceuticals questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'health-care' || industryName !== 'Biotechnology & Pharmaceuticals') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Health Care > Biotechnology & Pharmaceuticals<br>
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
                    Health Care > Biotechnology & Pharmaceuticals<br>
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
    
    // Extract code from the key (everything before the first " – ")
    const standardCode = standardKey.split(' – ')[0];
    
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
    localStorage.setItem('biotech-pharma-answers', JSON.stringify(answers));
    localStorage.setItem('biotech-pharma-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('biotech-pharma-answers');
    const savedCustomQuestions = localStorage.getItem('biotech-pharma-custom-questions');
    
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
            <h3>Welcome to the SASB Biotechnology & Pharmaceuticals Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Biotechnology & Pharmaceuticals sector. Click on any section in the left sidebar to begin answering questions.</p>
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
