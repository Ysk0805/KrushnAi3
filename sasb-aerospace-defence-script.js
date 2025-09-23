// SASB Aerospace & Defence Questionnaire Script

// SASB Standards Data for Aerospace & Defence
const sasbStandards = {
    "Energy Management": {
        "RT-AE-130a.1 — (1) Total energy consumed; (2) Percentage grid electricity; (3) Percentage renewable": {
            questions: [
                "What is your total energy consumed during the reporting period (GJ)? Please include stationary and mobile energy sources.",
                "Of the total energy consumed, what percentage is sourced as purchased grid electricity? Please state consumption in MWh and the conversion factors used.",
                "Of the total energy consumed, what percentage is from renewable sources? Please specify renewable types (e.g., solar, wind, RECs, PPAs).",
                "Provide a breakdown of energy consumption (GJ) by site/region and by energy type (electricity, fuels, thermal).",
                "Describe energy-efficiency projects implemented, their scope, technology, and estimated annual energy saved (GJ).",
                "Disclose any exclusions or estimation methods used, and explain year-over-year changes ≥10%."
            ]
        }
    },
    "Hazardous Waste Management": {
        "RT-AE-150a.1 — (1) Amount of hazardous waste generated; (2) Percentage recycled": {
            questions: [
                "What is the total amount of hazardous waste generated (metric tons)? State the regulatory definitions used.",
                "What percentage of hazardous waste generated was recycled? List primary treatment/disposition methods and quantities.",
                "Provide hazardous waste generation and recycling data by waste stream and by major site/region.",
                "Describe waste minimization programs, substitution efforts, and vendor due-diligence controls."
            ]
        },
        "RT-AE-150a.2 — (1) Number and aggregate quantity of reportable spills; (2) Quantity recovered": {
            questions: [
                "How many reportable spills of hazardous materials occurred? Provide details (date, location, material, cause, corrective action, environmental impact).",
                "What was the aggregate quantity of material spilled and the total quantity recovered?",
                "Disclose penalties, fines, or enforcement actions related to hazardous waste or spills, and remediation status."
            ]
        }
    },
    "Data Security": {
        "RT-AE-230a.1 — (1) Number of data breaches; (2) Percentage involving confidential information": {
            questions: [
                "How many data breaches occurred during the reporting period?",
                "Of these, what percentage involved confidential/personal information, and approximately how many data subjects were affected?"
            ]
        },
        "RT-AE-230a.2 — Description of approach to identifying and addressing data security risks in (1) entity operations and (2) products": {
            questions: [
                "Describe your cybersecurity governance and risk management for entity operations.",
                "Describe your approach to product/system cybersecurity (secure development, patching, encryption, testing, compliance).",
                "How are lessons from incidents/testing integrated into improvements?",
                "Disclose any material legal, regulatory, or customer notifications related to data security."
            ]
        }
    },
    "Product Safety": {
        "RT-AE-250a.1 — (1) Number of recalls issued; (2) Total units recalled": {
            questions: [
                "How many product recalls were issued, and how many units were recalled? Provide details.",
                "Describe your recall governance (detection, investigation, corrective action)."
            ]
        },
        "RT-AE-250a.2 — Number of counterfeit parts detected; Percentage avoided": {
            questions: [
                "How many counterfeit parts were detected, and what percentage were avoided from entering products/supply?",
                "Describe controls to mitigate counterfeit part risk (standards, testing, supplier audits)."
            ]
        },
        "RT-AE-250a.3 — Number of Airworthiness Directives received; Total units affected": {
            questions: [
                "How many Airworthiness Directives were received, and how many units were affected? Provide AD identifiers and compliance status."
            ]
        },
        "RT-AE-250a.4 — Total amount of monetary losses as a result of legal proceedings associated with product safety": {
            questions: [
                "What were the total monetary losses (currency) from legal proceedings associated with product safety?",
                "Provide leading indicators used to manage product safety (e.g., field failure rates, reliability growth)."
            ]
        }
    },
    "Fuel Economy & Emissions in Use-phase": {
        "RT-AE-410a.1 — Revenue from alternative energy-related products": {
            questions: [
                "What was the revenue (currency) from alternative energy-related products? Define the products included.",
                "Provide a product-line breakdown of this revenue and discuss drivers of year-over-year change."
            ]
        },
        "RT-AE-410a.2 — Description of approach and strategy to address fuel economy and GHG emissions of products": {
            questions: [
                "Describe your strategy to improve product fuel economy and reduce use-phase GHG emissions.",
                "Summarize R&D programs and demonstration projects focused on improving fuel economy/GHG reductions.",
                "Explain how regulations, certification standards, and lifecycle assessments inform product design targets.",
                "Provide quantitative examples of product-level efficiency or emissions improvements."
            ]
        }
    },
    "Materials Sourcing": {
        "RT-AE-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Which critical materials are relevant to your products, and what are the key supply risks?",
                "Describe governance and due-diligence processes for critical materials sourcing.",
                "Explain strategies to mitigate critical material risks (e.g., substitution, recycling, alternative sourcing).",
                "Provide metrics that evidence progress (e.g., % alternative sources, % recycled content).",
                "Describe alignment with applicable regulations/standards (e.g., OECD Guidance, conflict minerals, EU regulations)."
            ]
        }
    },
    "Business Ethics": {
        "RT-AE-510a.1 — Total amount of monetary losses as a result of legal proceedings associated with incidents of corruption, bribery, and/or illicit international trade": {
            questions: [
                "What were the total monetary losses (currency) from legal proceedings related to corruption, bribery, or illicit trade?"
            ]
        },
        "RT-AE-510a.2 — Revenue from countries ranked in the \"E\" or \"F\" band of Transparency International's Government Defence Anti-Corruption Index": {
            questions: [
                "What was the revenue (currency) from countries ranked \"E\" or \"F\" in the Transparency International Defence Index? List countries included."
            ]
        },
        "RT-AE-510a.3 — Discussion of processes to manage business ethics risks throughout the value chain": {
            questions: [
                "Describe your anti-corruption and trade compliance program (policies, training, audits, due diligence).",
                "How are ethics risks managed throughout the value chain (supplier code, audits, contractual clauses)?",
                "How many substantiated ethics/compliance cases related to corruption/bribery/trade occurred, and what actions were taken?",
                "Describe board/management oversight of ethics and compliance, and how program effectiveness is assessed."
            ]
        }
    },
    "Activity Metrics": {
        "RT-AE-000.A — Production by reportable segment (Number)": {
            questions: [
                "What is production by reportable segment (units/appropriate count) for the reporting period? Define each segment.",
                "Provide a 3-year trend of production by segment, with explanations for significant changes (≥10%)."
            ]
        },
        "RT-AE-000.B — Number of employees (Number)": {
            questions: [
                "What is the number of employees at period end? Provide breakdowns by type, geography, and function.",
                "Describe the scope, consolidation method, and date of the headcount snapshot."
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
    console.log('Aerospace & Defence questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'resource-transformation' || industryName !== 'Aerospace & Defence') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Resource Transformation > Aerospace & Defence<br>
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
                    Resource Transformation > Aerospace & Defence<br>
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
    localStorage.setItem('aerospace-defence-answers', JSON.stringify(answers));
    localStorage.setItem('aerospace-defence-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('aerospace-defence-answers');
    const savedCustomQuestions = localStorage.getItem('aerospace-defence-custom-questions');
    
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
            <h3>Welcome to the SASB Aerospace & Defence Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Aerospace & Defence sector. Click on any section in the left sidebar to begin answering questions.</p>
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
