// SASB Electric Utilities & Power Generators Questionnaire Script

// SASB Standards Data for Electric Utilities & Power Generators
const sasbStandards = {
    "Greenhouse Gas Emissions & Energy Resource Planning": {
        "IF-EU-110a.1-(1) Gross Scope 1 GHG emissions; (2) % covered under emissions-limiting regulations; (3) % covered under emissions-reporting regulations": {
            questions: [
                "What were your gross global Scope 1 GHG emissions (metric tons CO₂-e) for the reporting year?",
                "What percentage of those emissions were covered under emissions-limiting regulations (identify the regulations and jurisdictions)?",
                "What percentage of those emissions were covered under emissions-reporting regulations (identify the reporting schemes and jurisdictions)?",
                "Describe your GHG boundary and consolidation method (e.g., equity share, operational control).",
                "Which GHG gases and GWP source (e.g., IPCC AR5) were included, and what were your calculation methods?"
            ]
        },
        "IF-EU-110a.2-GHG emissions associated with power deliveries": {
            questions: [
                "What were the GHG emissions (metric tons CO₂-e) associated with electricity delivered to retail customers?",
                "What boundary did you use for delivered emissions (owned generation, purchased power, exclusions)?",
                "Provide numerator and denominator definitions if reporting an emissions rate (e.g., emissions per MWh delivered)."
            ]
        },
        "IF-EU-110a.3-Strategy to manage Scope 1 emissions and performance vs targets": {
            questions: [
                "Describe your short-term (≤5 yrs) and long-term (>5 yrs) strategies for managing Scope 1 emissions.",
                "What quantitative emissions reduction targets do you have (baseline, target year, reduction amount/type)?",
                "How did you perform versus those targets (provide data/trajectory)?",
                "What governance and initiatives (e.g., fuel switching, CCUS, renewables) support these targets?"
            ]
        },
        "IF-EU-110a.4-Customers in RPS markets and % RPS fulfillment": {
            questions: [
                "For each market subject to RPS, how many customers were served (residential, commercial, industrial if available)?",
                "For each such market, what was the RPS target and the percentage fulfilled during the period?"
            ]
        }
    },
    "Air Quality": {
        "IF-EU-120a.1-Emissions of NOₓ, SOₓ, PM10, Pb, Hg; % in dense population areas": {
            questions: [
                "What were your annual emissions (metric tons) of NOₓ (excluding N₂O), SOₓ, PM10, lead (Pb), and mercury (Hg)?",
                "What percentage of each pollutant was emitted in or near densely populated areas (define your method)?",
                "What measurement or estimation techniques did you use (CEMS, tests, emission factors)?"
            ]
        }
    },
    "Water Management": {
        "IF-EU-140a.1- Water withdrawn and consumed; % in high-stress regions": {
            questions: [
                "What were the total water withdrawn and total water consumed (m³), broken down by source type?",
                "What percentage of each occurred in regions with High or Extremely High Water Stress?",
                "Provide your data collection methodology and assumptions."
            ]
        },
        "IF-EU-140a.2- Incidents of non-compliance with water permits": {
            questions: [
                "How many incidents of non-compliance with water permits or standards occurred?",
                "For each, describe date, nature of incident, regulatory action, and resolution status."
            ]
        },
        "IF-EU-140a.3- Water risk strategy and mitigation": {
            questions: [
                "What water-related risks does your organization face and which assets/regions are most exposed?",
                "What strategies or practices do you have to mitigate these risks?"
            ]
        }
    },
    "Coal Ash Management": {
        "IF-EU-150a.1- CCR generated and % recycled": {
            questions: [
                "How much coal combustion residuals (metric tons) were generated?",
                "What percentage was recycled?",
                "Provide a breakdown by CCR type (fly ash, bottom ash, etc.)."
            ]
        },
        "IF-EU-150a.2- CCR impoundments by hazard class and integrity": {
            questions: [
                "How many CCR impoundments do you operate, and for each, what is the hazard potential and latest structural integrity assessment?",
                "For high or significant hazard impoundments, what remedial actions are underway?"
            ]
        },
        "IF-EU-150a.3- CCR management policies for active/inactive sites": {
            questions: [
                "Describe your policies and procedures for active CCR management (storage, monitoring, groundwater checks).",
                "Describe procedures for inactive/closed CCR (closure, monitoring, post-closure care)."
            ]
        }
    },
    "Energy Affordability & Customer Support": {
        "IF-EU-240a.1- Average retail electric rate for (1) residential, (2) commercial, and (3) industrial customers": {
            questions: [
                "What was the average retail electric rate charged to residential customers during the reporting period (currency per kWh)?",
                "What was the average rate for commercial customers (currency per kWh)?",
                "What was the average rate for industrial customers (currency per kWh)?",
                "Describe the methodology used to calculate average rates, including definitions and any weighting by volume or service tier.",
                "Provide rates for the two prior reporting periods for comparison, and note any material changes."
            ]
        },
        "IF-EU-240a.3- (1) Number of residential customer electric disconnections for nonpayment, (2) percentage reconnected within 30 days": {
            questions: [
                "How many residential customers were disconnected for nonpayment during the reporting period?",
                "Of those disconnected, what percentage were reconnected within 30 days?",
                "Provide definitions used for disconnection and reconnection, and methodology (e.g., administrative rules, reconnection timeframe).",
                "Provide data for the two prior years for trend analysis.",
                "Describe any customer assistance or reconnection programs implemented and their impacts, if applicable."
            ]
        },
        "IF-EU-240a.4- Affordability impact and customer support programs": {
            questions: [
                "How have external factors (inflation, unemployment, price shocks) affected customer affordability?",
                "What programs or policies (e.g., payment plans, discounts, disconnection moratoria) do you have to support vulnerable customers, and how many customers were assisted?",
                "What were the residential disconnection rates (number and as % of customers)?"
            ]
        }
    },
    "Workforce Health & Safety": {
        "IF-EU-320a.1- TRIR, fatality rate, NMFR for direct vs contract employees": {
            questions: [
                "Provide TRIR, fatality rate, and near-miss frequency rate for (a) direct employees and (b) contract employees.",
                "Define how each metric is calculated and confirm if OSHA definitions were used.",
                "Describe key safety programs and trends over recent years."
            ]
        }
    },
    "End-Use Efficiency & Demand": {
        "IF-EU-420a.1- % revenue from decoupled rates and LRAM structures": {
            questions: [
                "What percentage of your regulated revenue comes from decoupled rate mechanisms?",
                "What percentage comes from LRAM-containing rate structures?"
            ]
        },
        "IF-EU-420a.2- % of electric load served by smart grid tech": {
            questions: [
                "What percentage of electric load (MWh basis) is served by smart grid technologies (e.g., AMI, automation)?",
                "What components are included, and what are your future deployment plans?"
            ]
        },
        "IF-EU-420a.3- Customer electricity savings from efficiency measures": {
            questions: [
                "How many MWh in customer savings were achieved through efficiency programs?",
                "Are these reported gross or net? Describe your EM&V approach."
            ]
        }
    },
    "Nuclear Safety & Emergency Management": {
        "IF-EU-540a.1- Nuclear units and independent safety review results": {
            questions: [
                "How many nuclear units do you own or operate? For each, what was the result of its most recent safety review?",
                "Which standards/regulatory frameworks were used in the review?"
            ]
        },
        "IF-EU-540a.2- Nuclear safety and emergency preparedness efforts": {
            questions: [
                "Describe your nuclear safety and emergency preparedness programs (training, drills, oversight).",
                "What KPIs do you track (e.g., audit results, drill performance)?"
            ]
        }
    },
    "Grid Resiliency": {
        "IF-EU-550a.1- Non-compliance incidents with physical/cybersecurity standards": {
            questions: [
                "How many non-compliance incidents occurred with physical or cyber standards/regulations?",
                "For each incident, describe impact, response, and remediation."
            ]
        },
        "IF-EU-550a.2- SAIDI, SAIFI, CAIDI including major event days": {
            questions: [
                "Provide SAIDI, SAIFI, and CAIDI values inclusive of major event days.",
                "Describe your major event threshold, notable events, and any resiliency investments or improvements."
            ]
        }
    },
    "Activity Metrics": {
        "IF-EU-000.A- Number of residential, commercial, industrial customers served": {
            questions: [
                "How many residential customers were served (metered)?",
                "How many commercial customers were served?",
                "How many industrial customers were served?"
            ]
        },
        "IF-EU-000.B- Electricity delivered by customer category and wholesale": {
            questions: [
                "MWh delivered to residential customers?",
                "MWh delivered to commercial customers?",
                "MWh delivered to industrial customers?",
                "MWh delivered to other retail customers?",
                "MWh delivered to wholesale customers?"
            ]
        },
        "IF-EU-000.C- Length of transmission and distribution lines (circuit-km)": {
            questions: [
                "What is the total circuit-km of transmission lines?",
                "What is the total circuit-km of distribution lines?"
            ]
        },
        "IF-EU-000.D- Electricity generated by source and regulated market percentage": {
            questions: [
                "What was your total electricity generation (MWh)?",
                "What percentage of this by generation source (coal, gas, nuclear, hydro, solar, wind, etc.)?",
                "What percentage of generation occurred in regulated markets?"
            ]
        },
        "IF-EU-000.E- Wholesale electricity purchased": {
            questions: [
                "What was the total MWh of wholesale electricity purchased?",
                "Provide breakdown by procurement type (e.g., firm, short-term, renewables)."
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
    console.log('Electric Utilities & Power Generators questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Electric Utilities & Power Generators') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Electric Utilities & Power Generators<br>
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
                    Infrastructure > Electric Utilities & Power Generators<br>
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
    
    // Extract code from the key (everything before the first "-")
    const standardCode = standardKey.split('-')[0] + '-' + standardKey.split('-')[1] + '-' + standardKey.split('-')[2];
    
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
    localStorage.setItem('electric-utilities-answers', JSON.stringify(answers));
    localStorage.setItem('electric-utilities-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('electric-utilities-answers');
    const savedCustomQuestions = localStorage.getItem('electric-utilities-custom-questions');
    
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
            <h3>Welcome to the SASB Electric Utilities & Power Generators Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Electric Utilities & Power Generators sector. Click on any section in the left sidebar to begin answering questions.</p>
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
