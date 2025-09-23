// SASB Health Care Delivery Questionnaire Script

// SASB Standards Data for Health Care Delivery
const sasbStandards = {
    "Energy Management": {
        "HC-DY-130a.1 — (1) Total energy consumed; (2) % grid electricity; (3) % renewable": {
            questions: [
                "Total energy consumed for the reporting period (MWh or GJ). List energy types included.",
                "Percentage of total energy from grid electricity.",
                "Percentage of total energy from renewable sources; specify on-site vs. off-site (e.g., PPAs/RECs).",
                "Define organizational/operational boundaries (e.g., floorspace or facility coverage).",
                "Explain calculation methods, emission/energy factors, exclusions, and estimations."
            ]
        }
    },
    "Waste Management": {
        "HC-DY-150a.1 — Total medical waste; % incinerated; recycled/treated; landfilled": {
            questions: [
                "Total medical waste: generated (metric tons), percentage incinerated, percentage recycled or treated, percentage landfilled.",
                "Describe waste reduction programs, vendor controls, and regulatory compliance.",
                "Define facilities and waste streams included."
            ]
        },
        "HC-DY-150a.2 — Hazardous vs nonhazardous pharmaceutical waste; % incinerated; recycled/treated; landfilled": {
            questions: [
                "Hazardous pharmaceutical waste (metric tons); % incinerated, recycled/treated, landfilled.",
                "Nonhazardous pharmaceutical waste (metric tons); same breakdown.",
                "Define classification criteria for hazardous vs nonhazardous.",
                "Explain data sources, measurement methods, and facility scope."
            ]
        }
    },
    "Patient Privacy & Electronic Health Records (EHR) / Data Security": {
        "HC-DY-230a.1 — % of patient records in EHR meeting \"meaningful use\" criteria": {
            questions: [
                "Percentage of records meeting \"meaningful use\" or Promoting Interoperability standards.",
                "Certification standard used and denominator scope.",
                "Controls to ensure ongoing compliance (e.g., audits, updates)."
            ]
        },
        "HC-DY-230a.2 — Policies/practices to secure PHI and PII": {
            questions: [
                "Governance overseeing cybersecurity/privacy (roles, committees).",
                "Administrative, technical, physical safeguards (e.g., encryption, access control, monitoring).",
                "Employee training, access management, third-party/vendor risk processes.",
                "Incident response and breach-notification protocols."
            ]
        },
        "HC-DY-230a.3 — Number of data breaches; % PII only vs PHI; number of affected individuals": {
            questions: [
                "Total data breaches during the period.",
                "Percentage involving only PII vs involving PHI.",
                "Number of affected individuals per category.",
                "Root causes and remediation actions."
            ]
        },
        "HC-DY-230a.4 — Monetary losses from legal proceedings related to data security/privacy": {
            questions: [
                "Total monetary losses (judgments, fines, settlements, legal fees).",
                "Describe material proceedings (context and period).",
                "Provide details of corrective actions taken."
            ]
        }
    },
    "Access for Low-Income Patients": {
        "HC-DY-240a.1 — Strategy to manage payer mix (by insurance status)": {
            questions: [
                "Strategy to manage payer mix (commercial, Medicare, Medicaid, self-pay/uninsured).",
                "Financial assistance and charity care policies; eligibility criteria.",
                "Initiatives to improve access for low-income/uninsured groups.",
                "Controls to prevent inappropriate billing of eligible patients."
            ]
        },
        "HC-DY-240a.2 — Medicare DSH adjustment payments received": {
            questions: [
                "Total DSH payments received (currency).",
                "Methodology, sources, and facilities included."
            ]
        },
        "HC-DY-240a.3 — Medicaid revenue in expansion vs non-expansion states": {
            questions: [
                "Medicaid revenue in states that expanded Medicaid (currency and % of total).",
                "Medicaid revenue in non-expansion states.",
                "List states included, and reporting period definitions."
            ]
        }
    },
    "Quality of Care & Patient Satisfaction": {
        "HC-DY-250a.1 — Average Hospital Value-Based Purchasing Total Performance Score and domain scores": {
            questions: [
                "Average TPS across facilities.",
                "Average domain scores (Clinical Outcomes, Safety, Person & Community Engagement, Efficiency & Cost Reduction).",
                "Facilities included/excluded; data reporting period."
            ]
        },
        "HC-DY-250a.2 — Number of Serious Reportable Events (SREs) as defined by NQF": {
            questions: [
                "Total number of SREs reported.",
                "Breakdown by SRE category (if available).",
                "Prevention programs and corrective actions."
            ]
        },
        "HC-DY-250a.3 — Hospital-Acquired Condition (HAC) Score per hospital": {
            questions: [
                "HAC Score for each hospital (list or table).",
                "Key drivers of performance and improvement steps."
            ]
        },
        "HC-DY-250a.4 — Excess readmission ratio per hospital": {
            questions: [
                "Excess readmission ratio for each hospital (list or table).",
                "Interventions to reduce readmissions."
            ]
        },
        "HC-DY-250a.5 — Magnitude of readmissions payment adjustment (HRRP penalty) per hospital": {
            questions: [
                "HRRP payment adjustment per hospital (list or table).",
                "Trends and mitigation actions taken."
            ]
        },
        "HC-DY-250a.6 — Number of unplanned and total readmissions per hospital": {
            questions: [
                "Number of unplanned readmissions per hospital (list or table).",
                "Number of total readmissions per hospital (list or table).",
                "Define classifications for unplanned vs planned readmissions; methodology used."
            ]
        }
    },
    "Management of Controlled Substances": {
        "HC-DY-260a.1 — Policies/practices managing controlled-substance prescriptions": {
            questions: [
                "Clinical policies or protocols (guidelines, tapering, alternative therapies).",
                "Prescriber education, audits, diversion-prevention programs.",
                "Patient risk assessments, consent, and monitoring practices."
            ]
        },
        "HC-DY-260a.2 — % of controlled-substance prescriptions for which a PDMP was queried": {
            questions: [
                "Percentage of controlled-substance prescriptions where PDMP was queried.",
                "Numerator/denominator definitions, states included, and exemptions.",
                "Systems and processes ensuring consistent use."
            ]
        }
    },
    "Pricing & Billing Transparency": {
        "HC-DY-270a.1 — Policies to inform patients of prices before procedures": {
            questions: [
                "Pre-service price disclosure practices (tools, timing, formats, languages).",
                "Good-faith estimate and financial counseling procedures."
            ]
        },
        "HC-DY-270a.2 — How pricing information is made publicly available": {
            questions: [
                "Locations/formats where pricing is published (e.g., website, machine-readable, shoppable tools).",
                "Update frequency, format accessibility (languages, ADA compliance)."
            ]
        },
        "HC-DY-270a.3 — Number of 25 most common services with price publicly available; % of total services by volume": {
            questions: [
                "Number of the 25 most common services with publicly available pricing.",
                "Percentage of total services (by volume) these 25 represent.",
                "List of services and pricing information sources."
            ]
        }
    },
    "Employee Health & Safety": {
        "HC-DY-320a.1 — (1) Total Recordable Incident Rate (TRIR); (2) Days Away, Restricted, or Transferred (DART) rate": {
            questions: [
                "TRIR for the period.",
                "DART rate for the period.",
                "Scope (employees, contingent workers) and total hours worked.",
                "Injury prevention initiatives and year-over-year trends."
            ]
        }
    },
    "Employee Recruitment, Development & Retention": {
        "HC-DY-330a.1 — Voluntary and involuntary turnover rate for (a) physicians, (b) non-physician practitioners, (c) all other employees": {
            questions: [
                "Voluntary and involuntary turnover for physicians.",
                "Voluntary and involuntary turnover for non-physician practitioners.",
                "Voluntary and involuntary turnover for all other employees.",
                "Turnover methodology, population scope, and timeframe."
            ]
        },
        "HC-DY-330a.2 — Talent recruitment and retention efforts for health care practitioners": {
            questions: [
                "Recruitment strategies (pipelines, residencies, sponsorships).",
                "Retention initiatives (compensation, well-being, development, diversity).",
                "Metrics or results measuring effectiveness."
            ]
        }
    },
    "Climate Change Impacts on Human Health & Infrastructure": {
        "HC-DY-450a.1 — Policies for (1) physical climate risks, (2) morbidity/mortality changes, (3) emergency preparedness": {
            questions: [
                "Adaptation strategies for physical climate risks (e.g., resiliency projects, facility upgrades).",
                "Approaches to address changing morbidity/mortality (e.g., infectious diseases, heatwaves, surge capacity).",
                "Emergency preparedness plans (drills, mutual aid, backup systems).",
                "Identify facilities or regions under highest risk and mitigation timelines."
            ]
        },
        "HC-DY-450a.2 — % of facilities compliant with CMS Emergency Preparedness Rule": {
            questions: [
                "Percentage of facilities in compliance.",
                "Numerator/denominator and facility types.",
                "Testing, training, and documentation supporting compliance."
            ]
        }
    },
    "Fraud & Unnecessary Procedures": {
        "HC-DY-510a.1 — Monetary losses from legal proceedings related to Medicare/Medicaid fraud under False Claims Act": {
            questions: [
                "Total monetary losses (settlements, judgments, legal fees).",
                "Brief description of material cases and remediation."
            ]
        }
    },
    "Activity Metrics": {
        "HC-DY-000.A — Number of facilities and beds by type": {
            questions: [
                "Number of facilities by type (e.g., acute, ambulatory, specialty).",
                "Number of beds by type (licensed, staffed, ICU, etc.).",
                "Definitions and scope of reporting."
            ]
        },
        "HC-DY-000.B — Number of inpatient admissions and outpatient visits": {
            questions: [
                "Number of inpatient admissions during the period.",
                "Number of outpatient visits during the period.",
                "Definitions, data sources, and scope details."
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
    console.log('Health Care Delivery questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'health-care' || industryName !== 'Health Care Delivery') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Health Care > Health Care Delivery<br>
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
                    Health Care > Health Care Delivery<br>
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
    localStorage.setItem('health-care-delivery-answers', JSON.stringify(answers));
    localStorage.setItem('health-care-delivery-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('health-care-delivery-answers');
    const savedCustomQuestions = localStorage.getItem('health-care-delivery-custom-questions');
    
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
            <h3>Welcome to the SASB Health Care Delivery Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Health Care Delivery sector. Click on any section in the left sidebar to begin answering questions.</p>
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
