// SASB Solar Technology & Project Developers Questionnaire Script

// SASB Standards Data for Solar Technology & Project Developers
const sasbStandards = {
    "Energy Management in Manufacturing": {
        "RR-ST-130a.1 — (1) Total energy consumed; (2) percentage grid electricity; (3) percentage renewable": {
            questions: [
                "State total energy consumed for the reporting period (GJ). Provide the organizational boundary (sites/facilities included) and consolidation approach used.",
                "Of total energy consumed, state the percentage sourced from purchased grid electricity (%). Provide kWh and conversion factors used.",
                "Of total energy consumed, state the percentage sourced from renewable energy (%). Distinguish between self-generated vs. procured (e.g., PPAs, unbundled EACs/RECs/GOs).",
                "Break down total energy consumed by source (e.g., grid electricity, on-site electricity, natural gas, fuels, other) with GJ for each.",
                "Describe methods and assumptions for energy measurement and conversion (e.g., HHV/LHV basis, emission factors, treatment of onsite storage/backup).",
                "List material changes year-over-year affecting energy consumption (e.g., new lines, energy efficiency projects, major maintenance)."
            ]
        }
    },
    "Water Management in Manufacturing": {
        "RR-ST-140a.1 — (1) Total water withdrawn; (2) total water consumed; and the percentage of each in regions with High or Extremely High Baseline Water Stress": {
            questions: [
                "Report total water withdrawn during the period (m³) and primary sources (municipal, groundwater, surface water, third-party).",
                "Report total water consumed during the period (m³) (i.e., not returned to the source), and principal drivers of consumption.",
                "For both water withdrawn and consumed, state the percentage occurring in regions of High or Extremely High Baseline Water Stress (%). Include the list of facilities counted and the screening tool/reference used.",
                "Provide site-level water withdrawals and consumption (m³) for facilities located in High/Extremely High Water Stress regions."
            ]
        },
        "RR-ST-140a.2 — Description of water management risks and mitigation practices": {
            questions: [
                "Describe water-related risks to operations and supply chain (e.g., scarcity, quality, discharge limits, permitting, pricing). Include horizon (short/medium/long) and likelihood/impact.",
                "Describe strategies and practices to mitigate water risks (e.g., efficiency projects, recycling/closed-loop processes, alternative sources, treatment upgrades), with any targets and performance to date.",
                "Disclose significant regulatory or community constraints affecting water availability/quality at manufacturing sites and how they are managed."
            ]
        }
    },
    "Hazardous Waste Management": {
        "RR-ST-150a.1 — (1) Amount of hazardous waste generated; (2) percentage recycled": {
            questions: [
                "State total hazardous waste generated (metric tons) during the period. Specify the legal/regulatory frameworks used to define \"hazardous\" (by jurisdiction).",
                "Provide the percentage of hazardous waste recycled (%). Break down by treatment/disposal method (recycled, reused, recovered, incinerated, landfilled, other) with tons for each.",
                "List major hazardous waste streams (e.g., solvents, heavy-metal sludges, acids/alkalis, PV process wastes) with tons and primary handling vendors."
            ]
        },
        "RR-ST-150a.2 — (1) Number and aggregate quantity of reportable spills; (2) quantity recovered": {
            questions: [
                "Report the number of reportable hazardous spills during the period and aggregate quantity released (kg). Indicate authorities' thresholds used.",
                "For each reportable spill, provide: date, location, material, estimated volume, environmental receptor, root cause, corrective actions, and quantity recovered (kg).",
                "Describe improvements to hazardous materials handling, storage, and emergency response implemented during the period."
            ]
        }
    },
    "Ecological Impacts of Project Development": {
        "RR-ST-160a.1 — (1) Number and (2) duration of project delays related to ecological impacts": {
            questions: [
                "State the number of project delays attributable to ecological impacts during the period, and total duration (days). Provide a project-level table (project name, jurisdiction, trigger, days delayed).",
                "Describe principal ecological triggers causing delays (e.g., habitat disturbance, species surveys, cultural resources, wetland permitting), and stages impacted (development/construction/operations)."
            ]
        },
        "RR-ST-160a.2 — Description of efforts in solar energy system project development to address community and ecological impacts": {
            questions: [
                "Describe processes to identify and manage ecological and community impacts (screening tools, baseline studies, stakeholder engagement, avoidance/minimization/offset hierarchy).",
                "Provide examples from current or recent projects of design changes or mitigations adopted (e.g., micro-siting, fencing/wildlife corridors, vegetation management, glare & reflection controls).",
                "Summarize community engagement outcomes tied to ecological concerns (issues raised, commitments made, grievance mechanism usage, outcomes)."
            ]
        }
    },
    "Management of Energy Infrastructure Integration & Related Regulations": {
        "RR-ST-410a.1 — Description of risks associated with integration of solar energy into existing energy infrastructure and efforts to manage those risks": {
            questions: [
                "Describe technical and operational integration risks (e.g., interconnection queue delays, grid curtailment, congestion, voltage/frequency ride-through, inverter requirements, storage integration).",
                "Describe measures to manage these risks (e.g., grid studies, advanced inverters, co-located storage, flexible O&M, contractual curtailment protections) and evidence of effectiveness."
            ]
        },
        "RR-ST-410a.2 — Description of risks and opportunities associated with energy policy and its impact on integration into existing energy infrastructure": {
            questions: [
                "Identify key policies/regulations in core markets that materially affect integration (e.g., interconnection rules, net metering, RPS/RES, auctions, tax credits, local content, trade/tariff rules).",
                "Explain how current and expected policy changes create risks/opportunities for project pipeline, costs, and revenue models; include sensitivity or scenario insights where available.",
                "Provide examples from the period where policy or regulatory outcomes materially altered timelines, costs, or economics, and how the company responded."
            ]
        }
    },
    "Product End-of-Life Management": {
        "RR-ST-410b.1 — Percentage of products sold that are recyclable or reusable": {
            questions: [
                "Provide the percentage of products sold during the period that are recyclable or reusable (%). Clarify product scope (e.g., PV modules, inverters, trackers, BoS) and recyclability criteria applied."
            ]
        },
        "RR-ST-410b.2 — (1) Weight of end-of-life material recovered; (2) percentage recycled": {
            questions: [
                "Report total weight of end-of-life material recovered (metric tons) and the percentage recycled (%). Disaggregate by product category where possible.",
                "Describe take-back, reverse logistics, and vendor qualifications used to recover and process end-of-life products, including geographic coverage."
            ]
        },
        "RR-ST-410b.3 — Percentage of products by revenue that contain IEC 62474 declarable substances, arsenic compounds, antimony compounds, or beryllium compounds": {
            questions: [
                "State the percentage of products by revenue that contain IEC 62474 declarable substances and/or arsenic, antimony, or beryllium compounds (%). Identify substances present and applications.",
                "Describe controls to manage and reduce use of declarable substances (e.g., material substitution, supplier specifications, compliance testing)."
            ]
        },
        "RR-ST-410b.4 — Description of approach and strategies to design products for high-value recycling": {
            questions: [
                "Describe design strategies to enable high-value recycling (e.g., fastener standardization, material separation, glass/metal recovery rates, marking of plastics, documentation).",
                "Provide any targets, pilots, or partnerships to improve PV module and component recycling yields, with current performance against targets."
            ]
        }
    },
    "Materials Sourcing": {
        "RR-ST-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials relevant to your products/projects (e.g., silver, polysilicon, indium, tellurium, rare earths). Describe supply risks (scarcity, price volatility, geopolitical, human rights).",
                "Describe programs to manage critical-material risks (supplier diversification, long-term contracts, material efficiency, redesign/substitution, recycling or secondary sourcing)."
            ]
        },
        "RR-ST-440a.2 — Description of the management of environmental risks associated with the polysilicon supply chain": {
            questions: [
                "Describe due diligence and controls addressing environmental risks in the polysilicon supply chain (e.g., energy intensity, emissions, waste/by-products, traceability to smelter/ingot).",
                "Summarize supplier standards, audits, certifications, and performance monitoring specific to polysilicon (and corrective actions taken during the period).",
                "Provide examples where supplier environmental performance influenced sourcing decisions or contract terms."
            ]
        }
    },
    "Activity Metrics": {
        "RR-ST-000.A — Total capacity of photovoltaic (PV) solar modules produced (MW)": {
            questions: [
                "State total capacity of PV modules produced during the period (MW). Include technology types (e.g., mono-Si, multi-Si, thin film) and manufacturing locations."
            ]
        },
        "RR-ST-000.B — Total capacity of completed solar energy systems (MW)": {
            questions: [
                "State total capacity of completed solar energy systems during the period (MW). Define \"completed\" as used by the company and list major projects reaching completion."
            ]
        },
        "RR-ST-000.C — Total project development assets (reporting currency)": {
            questions: [
                "State total project development assets at period end (reporting currency). Provide a breakdown by development stage (e.g., early, mid, late, NTP/under construction) and region."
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
    console.log('Solar Technology & Project Developers questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'renewable-resources' || industryName !== 'Solar Technology & Project Developers') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Renewable Resources & Alternative Energy > Solar Technology & Project Developers<br>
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
                    Renewable Resources & Alternative Energy > Solar Technology & Project Developers<br>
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
    localStorage.setItem('solar-technology-answers', JSON.stringify(answers));
    localStorage.setItem('solar-technology-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('solar-technology-answers');
    const savedCustomQuestions = localStorage.getItem('solar-technology-custom-questions');
    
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
            <h3>Welcome to the SASB Solar Technology & Project Developers Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Solar Technology & Project Developers sector. Click on any section in the left sidebar to begin answering questions.</p>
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
