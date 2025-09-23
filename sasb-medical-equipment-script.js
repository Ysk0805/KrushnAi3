// SASB Medical Equipment & Supplies Questionnaire Script

// SASB Standards Data for Medical Equipment & Supplies
const sasbStandards = {
    "Affordability & Pricing": {
        "HC-MS-240a.1 — Ratio of weighted average rate of net price increases (for all products) to the annual increase in the U.S. Consumer Price Index": {
            questions: [
                "Report the ratio of the weighted average rate of net price increases (all products) to the annual increase in the U.S. CPI for the reporting period (state numerator, denominator and currency).",
                "Provide the same ratio for the two prior reporting periods and explain any material methodology changes.",
                "Describe the methodology used to calculate weighted average net price (weighting basis, inclusions/exclusions, rebates/discounts/timelines)."
            ]
        },
        "HC-MS-240a.2 — Description of how price information for each product is disclosed to customers or to their agents": {
            questions: [
                "Describe how price information for each product is disclosed to customers or their agents (channels, format, level of detail).",
                "Identify which products or customer groups (e.g., hospitals, distributors, direct-to-consumer) receive itemized pricing and any legal/regulatory restrictions that apply.",
                "Provide examples or links (if public) to the formats used for pricing disclosure (price lists, catalogues, contracts, portal screenshots)."
            ]
        },
        "HC-MS-240a.3 — Percentage change in: (1) weighted average list price and (2) weighted average net price across product portfolio compared to previous reporting period": {
            questions: [
                "Report % change in weighted average list price (all products) vs. prior reporting period and state the methodology.",
                "Report % change in weighted average net price (all products) vs. prior reporting period and state the methodology.",
                "Explain material drivers of the largest changes (e.g., portfolio mix, new product launches, reimbursement shifts)."
            ]
        }
    },
    "Product Safety": {
        "HC-MS-250a.1 — Number of recalls issued; total units recalled": {
            questions: [
                "State the number of product recalls issued during the reporting period (provide date range).",
                "State the total units recalled during the reporting period (specify unit of measure and product categories).",
                "Break down recalls by regulatory class/level (e.g., Class I/II/III or equivalent) and by region/country.",
                "For each recall, provide: product identifier (product name/part number), recall date, recall reason, remedial action taken, and current status."
            ]
        },
        "HC-MS-250a.2 — Products listed in any public medical product safety or adverse-event alert database": {
            questions: [
                "List products that appeared in public safety/adverse-event alert databases (e.g., FDA MedWatch, EMA safety alerts) during the reporting period.",
                "For each product listed, provide the authority, date, summary of the alert, and corrective actions taken.",
                "Describe internal processes to monitor public safety alerts and how product listings are escalated and remediated."
            ]
        },
        "HC-MS-250a.3 — Number of fatalities associated with products": {
            questions: [
                "Report the number of fatalities associated with your products during the reporting period (state data sources and scope).",
                "For each reported fatality, provide product identifier, date, jurisdiction, and a brief summary of the incident and status of any investigations."
            ]
        },
        "HC-MS-250a.4 — Number of enforcement actions taken in response to violations of current Good Manufacturing Practices (cGMP) or equivalent standards, by type": {
            questions: [
                "Report the number of enforcement actions taken during the reporting period in response to cGMP (or equivalent) violations.",
                "Break down by type (e.g., warning letters, import alerts, consent decrees, seizures, fines) and by jurisdiction.",
                "For each material enforcement action, provide date, facility/location affected, summary of findings, corrective action plan, and remediation status.",
                "Describe your internal audit and CAPA process used to prevent recurrence."
            ]
        }
    },
    "Ethical Marketing (Selling Practices & Product Labeling)": {
        "HC-MS-270a.1 — Total amount of monetary losses as a result of legal proceedings associated with false marketing claims": {
            questions: [
                "Report the total amount of monetary losses (currency and amount) recognized during the reporting period due to legal proceedings associated with false marketing claims.",
                "For each material legal proceeding, provide: brief description, jurisdiction, period, and resolution status.",
                "Describe controls to prevent false/misleading marketing and how alleged violations are investigated."
            ]
        },
        "HC-MS-270a.2 — Description of code of ethics governing promotion of off-label use of products": {
            questions: [
                "Provide the textual reference or summary of the company code/policy governing off-label promotion.",
                "Describe monitoring, training, and disciplinary measures related to off-label promotion.",
                "Describe how promotional materials and scientific exchange are approved and audited."
            ]
        }
    },
    "Product Design & Lifecycle Management": {
        "HC-MS-410a.1 — Discussion of process to assess and manage environmental and human health considerations associated with chemicals in products, and meet demand for sustainable products": {
            questions: [
                "Discuss your process to assess and manage environmental and human-health considerations associated with chemicals used in products (governance, screening tools, hazard lists used).",
                "State whether and how you integrate environmental considerations into product design (e.g., material substitution, reduced hazardous substances, end-of-life considerations).",
                "What percentage of revenue (or product SKUs) has environmental or human-health considerations formally integrated into product design? Describe the calculation.",
                "List standards/third-party frameworks used (e.g., REACH, RoHS, EPEAT, ISO) and how compliance is verified."
            ]
        },
        "HC-MS-410a.2 — Total amount of products accepted for take-back and reused, recycled, or donated, broken down by: (1) devices and equipment and (2) supplies": {
            questions: [
                "Report the total weight (metric tonnes) of products accepted for take-back during the reporting period.",
                "Break down the total by (a) devices & equipment and (b) supplies and by final disposition: reused/refurbished, recycled, donated, disposed.",
                "Describe take-back program types (consumer take-back, hospital returns, manufacturer/refurbisher programs) and geographic scope.",
                "Explain exclusions (if any) and methodology for weight accounting."
            ]
        }
    },
    "Supply Chain Management": {
        "HC-MS-430a.1 — Percentage of (1) entity's facilities and (2) Tier-1 suppliers' facilities participating in third-party audit programs for manufacturing and product quality": {
            questions: [
                "Report the percentage of your manufacturing facilities that participated in third-party audit programs for product quality during the reporting period (specify programs and audit standards).",
                "Report the percentage of Tier-1 supplier facilities that participated in third-party audit programs (define Tier-1).",
                "Describe criteria for audit equivalency, audit frequency, and follow-up/remediation processes for non-conformances.",
                "Provide examples of the third-party audit programs used (e.g., ISO audits, Rx-360, OEM supplier audits)."
            ]
        },
        "HC-MS-430a.2 — Description of efforts to maintain traceability within the distribution chain and prevent counterfeiting/diversion": {
            questions: [
                "Describe traceability technologies and processes used (e.g., serialization, GS1, EPCIS, RFID, aggregation) and where they are implemented in the distribution chain.",
                "State the percentage coverage of serialization/track-and-trace across your product portfolio (by units or revenue) and the timelines for coverage expansion.",
                "Describe actions taken when authenticity issues are detected (segregation, customer notification, recall, law-enforcement escalation).",
                "Explain how you verify traceability effectiveness (KPIs, audits, exception rates)."
            ]
        },
        "HC-MS-430a.3 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials used in your products (list by material and product applications).",
                "Describe your risk management approach for critical materials (sourcing diversification, substitution, recycling/reclamation, supplier due diligence).",
                "Explain how supplier risk (conflict minerals, human-rights exposure, country risk) is assessed and mitigated.",
                "Provide KPIs or targets related to critical-material risk reduction (e.g., % certified/recycled content)."
            ]
        }
    },
    "Business Ethics": {
        "HC-MS-510a.1 — Total amount of monetary losses as a result of legal proceedings associated with bribery or corruption": {
            questions: [
                "Report the total monetary losses (currency and amount) recognized during the reporting period from legal proceedings related to bribery or corruption.",
                "For each material proceeding, provide: brief description, jurisdiction, date, amount, and remediation actions.",
                "Describe your anti-corruption program (policies, third-party due diligence, training, monitoring)."
            ]
        },
        "HC-MS-510a.2 — Description of code of ethics governing interactions with health care professionals (HCPs)": {
            questions: [
                "Provide a summary of the company code of ethics/policy governing interactions with HCPs (transfers of value, consulting, sponsorships).",
                "Describe how transfers of value are recorded, reported (e.g., Sunshine Act reporting), and audited.",
                "Provide training coverage (% of relevant employees trained) and monitoring/enforcement mechanisms."
            ]
        }
    },
    "Activity Metrics": {
        "HC-MS-000.A — Number of units sold by product category (Quantitative)": {
            questions: [
                "Report the number of units sold during the reporting period, broken down by product category (define categories used).",
                "Provide the same breakdown for the two prior reporting periods (if available).",
                "Define counting methodology (units vs. packs vs. DDDs vs. revenue weighting) and any material exclusions (e.g., products sold via distributors where unit data not tracked).",
                "If unit data is commercially sensitive and not disclosed, state the reason and provide available alternative activity measures (e.g., revenue by product category)."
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
    console.log('Medical Equipment & Supplies questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'health-care' || industryName !== 'Medical Equipment & Supplies') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Health Care > Medical Equipment & Supplies<br>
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
                    Health Care > Medical Equipment & Supplies<br>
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
    localStorage.setItem('medical-equipment-answers', JSON.stringify(answers));
    localStorage.setItem('medical-equipment-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('medical-equipment-answers');
    const savedCustomQuestions = localStorage.getItem('medical-equipment-custom-questions');
    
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
            <h3>Welcome to the SASB Medical Equipment & Supplies Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Medical Equipment & Supplies sector. Click on any section in the left sidebar to begin answering questions.</p>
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
