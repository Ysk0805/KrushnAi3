// SASB Electrical & Electronic Equipment Questionnaire Script

// SASB Standards Data for Electrical & Electronic Equipment
const sasbStandards = {
    "Energy Management": {
        "RT-EE-130a.1 — (1) Total energy consumed; (2) percentage grid electricity; (3) percentage renewable": {
            questions: [
                "State total energy consumed in the reporting period (GJ); specify organizational boundary (owned/controlled sites), consolidation approach, and energy sources included (electricity, fuels, steam).",
                "Provide the percentage of total energy sourced from the grid; describe how grid electricity was metered/estimated and any exclusions.",
                "Provide the percentage of total energy from renewable sources; distinguish between on-site generation vs. off-site procurement (e.g., PPAs, green tariffs, EACs/RECs) and disclose the market vs. location method used.",
                "Break down total energy by source (e.g., electricity, natural gas, diesel, LPG, others) and by region/facility type (manufacturing, labs, offices, data centers).",
                "Describe methods, emission factors, and conversion factors used to convert kWh or fuel volumes to GJ; identify any estimation techniques.",
                "Disclose on-site generation installed capacity (MW) and output (GJ) by technology (solar, wind, CHP, biomass) and whether output is consumed on-site or exported.",
                "Explain governance, targets, and programs to reduce energy consumption (e.g., ISO 50001, retrofits, process optimization); quantify realized/expected savings (GJ) for the period.",
                "Provide energy intensity metrics relevant to your products/operations (e.g., GJ per unit produced, GJ per $ revenue) and explain trends year-over-year.",
                "Disclose any material changes (acquisitions, divestitures, operational changes) affecting comparability of energy data; provide restatements if applicable."
            ]
        }
    },
    "Hazardous Waste Management": {
        "RT-EE-150a.1 — Amount of hazardous waste generated; percentage recycled": {
            questions: [
                "Report total hazardous waste generated (metric tons) for the period; define \"hazardous\" per applicable regulations and list jurisdictions referenced.",
                "Provide the percentage of hazardous waste recycled; break down hazardous waste treatment by method (recycled, reused, recovered, incinerated with/without energy recovery, landfilled, other) and by region.",
                "Describe waste identification, segregation, storage, and tracking controls (e.g., manifests, digital tracking); include third-party qualifications and audit cadence.",
                "Explain material streams driving hazardous waste (e.g., solvents, plating baths, photoresists, batteries); quantify top five streams and reduction initiatives.",
                "Disclose data collection and assurance processes (site self-reporting, centralized EHS systems, internal/external assurance) and any estimation.",
                "Provide targets, investments, and results for hazardous waste minimization and circularity (e.g., closed-loop solvents, take-back programs), with quantitative outcomes."
            ]
        },
        "RT-EE-150a.2 — Number and aggregate quantity of reportable spills; quantity recovered": {
            questions: [
                "State the number of reportable spills; define \"reportable\" thresholds/regulatory triggers used across jurisdictions.",
                "Quantify aggregate quantity released (kg) and quantity recovered (kg), by substance type (e.g., acids, alkalis, fuels, oils, solvents) and location.",
                "Describe root causes, corrective and preventive actions (CAPA), remediation completed/ongoing, and agency notifications/penalties if any.",
                "Explain prevention and emergency response programs (e.g., secondary containment, inspections, spill kits, training, drills); provide coverage (% sites) and frequency.",
                "Disclose lessons learned and system changes implemented to prevent recurrence; indicate verification of effectiveness."
            ]
        }
    },
    "Product Safety": {
        "RT-EE-250a.1 — Number of recalls issued; total units recalled": {
            questions: [
                "Report the number of recalls issued during the period and the total units recalled; specify voluntary vs. mandatory and jurisdictions/authorities involved.",
                "For each recall, summarize affected product lines/models, defect/hazard description, discovery method, and time from detection to public notice.",
                "Describe customer notification, remedy/repair/replacement logistics, and completion rates achieved to date.",
                "Provide governance of product safety (policy, design FMEA, certification/standards, supplier quality controls, software/firmware update safety) and compliance testing cadence.",
                "Explain how product safety performance and lessons learned are fed back into design, supplier qualification, and manufacturing process controls."
            ]
        },
        "RT-EE-250a.2 — Total amount of monetary losses as a result of legal proceedings associated with product safety": {
            questions: [
                "Disclose total monetary losses (reporting currency) from legal proceedings related to product safety (settlements, judgments, fines); describe cases, status, and accounting treatment.",
                "Explain insurance coverage, reserves, and any material contingent liabilities related to product safety matters.",
                "Describe trends in claims/complaints and key risk mitigations implemented during the period."
            ]
        }
    },
    "Product Lifecycle Management": {
        "RT-EE-410a.1 — Percentage of products by revenue that contain IEC 62474 declarable substances": {
            questions: [
                "Provide the percentage of products (by revenue) that contain IEC 62474 declarable substances; describe product revenue mapping methodology and treatment of multi-component systems.",
                "List data sources and verification approaches for substance content (e.g., IPC-1752A declarations, supplier CMRT/EMRT, lab testing); indicate sampling/testing frequency.",
                "Identify top declarable substances present by mass/use case; describe substitution plans, design-for-compliance controls, and timelines to eliminate/reduce them.",
                "Explain how IEC 62474 compliance aligns with other regimes (e.g., EU RoHS, REACH SVHCs, China RoHS, California Prop 65); highlight overlaps and differences.",
                "Describe governance for product compliance (roles, systems of record, change control, supplier requirements, MOC for BOM changes) and escalation protocols."
            ]
        },
        "RT-EE-410a.2 — Percentage of eligible products, by revenue, certified to an energy efficiency certification": {
            questions: [
                "Identify product categories with applicable energy-efficiency certification schemes in each selling jurisdiction (e.g., ENERGY STAR®, EU Energy Label, MEPS); list the schemes applied.",
                "Provide the percentage of revenue from eligible products that are certified, presented by certification program and product category; explain eligibility screening and denominator.",
                "Describe test procedures/standards used, laboratories (internal/external), version control (current vs. legacy certification), and re-certification cadence.",
                "Explain product design strategies to achieve higher efficiency tiers (e.g., motors, controls, power electronics, standby loads); quantify efficiency improvements vs. prior models.",
                "Disclose barriers to certification (technical, cost, market) and planned actions/timelines to increase certified mix."
            ]
        },
        "RT-EE-410a.3 — Revenue from renewable energy-related and energy efficiency-related products": {
            questions: [
                "Report total revenue from renewable energy-related and energy-efficiency-related products; define taxonomy/criteria used for classification and provide examples of in-scope products.",
                "Provide revenue breakdown by product line, region, customer segment, and end-market (e.g., grid integration, storage, building efficiency, industrial process efficiency).",
                "Describe governance for sustainable revenue classification (controls, audit trails, product catalog tagging) and any third-party assurance.",
                "Explain strategy and R&D pipeline to expand these offerings; indicate expected commercial timing and target geographies."
            ]
        }
    },
    "Materials Sourcing": {
        "RT-EE-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials relevant to your products (e.g., rare earths, cobalt, lithium, nickel, tin, tantalum, tungsten, gold, platinum group metals); map to key components/uses.",
                "Describe risk assessment methodology for critical materials (supply concentration, geopolitical, ESG/human rights, price volatility); summarize results and top risks.",
                "Explain governance and due-diligence processes for critical materials (policies, supplier codes, contractual clauses, traceability, audits); cite frameworks used (e.g., OECD Due Diligence Guidance, RMI).",
                "Detail mitigation strategies (dual sourcing, long-term contracts, stockpiles, material substitution, design-for-thrift, recycling/re-manufacture, closed-loop programs).",
                "Provide quantitative indicators evidencing progress (e.g., % suppliers risk-assessed, % certified/validated smelters/refiners, % recycled/recovered content by material, take-back volumes).",
                "Describe grievance mechanisms, incident management, and remediation outcomes related to critical-material sourcing; disclose any salient human-rights issues and responses.",
                "Explain alignment with applicable regulations/standards (e.g., conflict minerals rules, EU Battery Regulation where relevant, extended due-diligence laws) and any conformance assurance."
            ]
        }
    },
    "Business Ethics": {
        "RT-EE-510a.1 — Description of policies and practices for prevention of: (1) corruption and bribery; and (2) anti-competitive behavior": {
            questions: [
                "Describe your anti-corruption and anti-bribery program (policy scope, risk assessments, training coverage, third-party due diligence, gifts/hospitality, books-and-records controls).",
                "Describe your antitrust/competition law compliance program (policy, risk mapping, training, dawn-raid protocols, pricing/market-sharing safeguards).",
                "Provide program governance (Board/management oversight, internal audit, hotline and case management, investigation procedures) and KPIs (training completion, cases closed, disciplinary actions).",
                "Explain third-party management (agents, distributors, JV partners, suppliers): screening tiers, contract clauses, monitoring, and audit outcomes.",
                "Disclose material improvements made during the period (policy updates, system enhancements, targeted training) and coverage across high-risk markets."
            ]
        },
        "RT-EE-510a.2 — Total amount of monetary losses as a result of legal proceedings associated with bribery or corruption": {
            questions: [
                "Report total monetary losses (reporting currency) from legal proceedings associated with bribery or corruption; summarize cases, jurisdictions, stages, and outcomes.",
                "Describe remediation steps taken (discipline, control changes, third-party termination) and any ongoing monitorship/assurance."
            ]
        },
        "RT-EE-510a.3 — Total amount of monetary losses as a result of legal proceedings associated with anti-competitive behavior regulations": {
            questions: [
                "Report total monetary losses (reporting currency) from legal proceedings associated with anti-competitive behavior; summarize cases, jurisdictions, stages, and outcomes.",
                "Describe remediation steps (governance changes, pricing/market conduct controls, audits) implemented as a result of these matters."
            ]
        }
    },
    "Activity Metrics": {
        "RT-EE-000.A — Number of units produced by product category": {
            questions: [
                "Provide the total number of units produced in the period by product category; define categories used and explain any changes from prior period.",
                "Reconcile units produced to internal production/ERP records; explain treatment of contract manufacturing, JV output, prototypes, and refurbished/remanufactured units.",
                "Provide geographic breakdown of production volume by region/country and major manufacturing sites."
            ]
        },
        "RT-EE-000.B — Number of employees": {
            questions: [
                "Report the number of employees at period end (headcount) and average FTE during the period; include breakdown by region, employment type (permanent/temporary), and function (manufacturing, R&D, SG&A).",
                "Explain scope (owned/controlled entities), inclusion/exclusion of contractors, and any significant changes due to acquisitions/divestitures or restructurings."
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
    console.log('Electrical & Electronic Equipment questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'resource-transformation' || industryName !== 'Electrical & Electronic Equipment') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Resource Transformation > Electrical & Electronic Equipment<br>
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
                    Resource Transformation > Electrical & Electronic Equipment<br>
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
    localStorage.setItem('electrical-electronic-equipment-answers', JSON.stringify(answers));
    localStorage.setItem('electrical-electronic-equipment-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('electrical-electronic-equipment-answers');
    const savedCustomQuestions = localStorage.getItem('electrical-electronic-equipment-custom-questions');
    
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
            <h3>Welcome to the SASB Electrical & Electronic Equipment Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Electrical & Electronic Equipment sector. Click on any section in the left sidebar to begin answering questions.</p>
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
