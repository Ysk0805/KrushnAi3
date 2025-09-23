// SASB Home Builders Questionnaire Script

// SASB Standards Data for Home Builders
const sasbStandards = {
    "Land Use & Ecological Impacts": {
        "IF-HB-160a.1 — Number of (1) lots and (2) homes delivered on redevelopment sites": {
            questions: [
                "How many controlled lots located on redevelopment sites did you hold as of the reporting period end? (Define \"controlled lots\" and state accounting basis.)",
                "How many homes were delivered during the reporting period that were constructed on redevelopment sites?",
                "Provide a jurisdictional breakdown (country/state/region) for the lots and homes reported above.",
                "State the definitions used for \"redevelopment site\", \"brownfield\", and \"greyfield\" and cite any jurisdictional definitions applied.",
                "Describe the methodology and data sources used to identify and count redevelopment lots and homes."
            ]
        },
        "IF-HB-160a.2 — Number of (1) lots and (2) homes delivered in regions with High or Extremely High Baseline Water Stress": {
            questions: [
                "How many controlled lots were located in regions classified as High or Extremely High Baseline Water Stress? (Specify the baseline water-stress dataset and version used.)",
                "How many homes delivered during the reporting period were located in such high water-stress regions?",
                "Provide a jurisdictional breakdown and describe the geospatial method used to map lots/homes to water-stress areas.",
                "Describe any mitigation measures you apply for projects in high water-stress regions (e.g., water-efficient design, reuse, off-site offsets)."
            ]
        },
        "IF-HB-160a.3 — Total amount of monetary losses as a result of legal proceedings associated with environmental regulations": {
            questions: [
                "State the total monetary losses (currency and amount) recognised during the reporting period resulting from legal proceedings associated with environmental regulations.",
                "For each material monetary loss, provide: (a) short description (e.g., permitting violation), (b) jurisdiction, (c) date, (d) amount, and (e) corrective actions implemented.",
                "Confirm whether the scope excludes legal and other defence fees (state what was/excluded)."
            ]
        },
        "IF-HB-160a.4 — Discussion of process to integrate environmental considerations into site selection, site design and site development and construction": {
            questions: [
                "Describe your process to integrate environmental considerations into site selection (ecological sensitivity assessments, screening criteria, use of site classifications such as greenfield/greyfield/brownfield/infill).",
                "Describe how environmental considerations are incorporated into site design (minimising slope/disturbance, stormwater management, habitat protection).",
                "Describe controls used during site development and construction to manage runoff, erosion, waste, hazardous materials, and biodiversity impacts.",
                "Describe stakeholder engagement processes used in site selection/design (community, regulators, NGOs) and how input is integrated.",
                "List the codes, standards or guidance you apply (e.g., local regulations, IFC, ISO, other) and how adherence is verified."
            ]
        }
    },
    "Workforce Health & Safety": {
        "IF-HB-320a.1 — Metric: (1) Total recordable incident rate (TRIR); (2) Fatality rate for (a) direct employees and (b) contract employees.": {
            questions: [
                "Report the Total Recordable Incident Rate (TRIR) for direct employees for the reporting period. State the formula and denominator (hours worked).",
                "Report the TRIR for contract employees for the reporting period. State the formula and denominator.",
                "Report the fatality count and fatality rate for direct employees for the reporting period (show numerator, denominator and rate calculation).",
                "Report the fatality count and fatality rate for contract employees for the reporting period (show numerator, denominator and rate calculation).",
                "Provide the total hours worked used as denominators for (a) direct employees and (b) contract employees.",
                "Provide three-year trend data (current year and two prior years) for TRIR and fatality rates for both direct and contract employees.",
                "Define the counting rules used for recordable incidents and fatalities (reference OSHA or local equivalent definitions and any company-specific adjustments).",
                "Report the Near-Miss Frequency Rate (NMFR) for (a) direct employees and (b) contract employees for the reporting period and provide the formula used.",
                "List material safety incidents during the reporting period (project/location, date, brief description, root cause, corrective actions, status).",
                "Describe your safety management system and key practices (incident investigation & root-cause analysis, permit-to-work, lockout/tagout, H&S training hours per employee, contractor management, behaviour-based safety).",
                "Provide KPIs on safety program coverage (e.g., % of workforce completing H&S training, % of projects with documented safety plans, frequency of H&S audits) and values for the reporting period."
            ]
        }
    },
    "Design for Resource Efficiency": {
        "IF-HB-410a.1 — (1) Number of homes that obtained a certified residential energy efficiency rating and (2) average rating": {
            questions: [
                "How many homes delivered in the reporting period obtained a certified, standardised residential energy-efficiency rating? (State the rating system(s) used.)",
                "What was the simple average rating of all homes that obtained such a rating during the reporting period? Show calculation.",
                "Provide the above broken down by jurisdiction and by housing type (single-family detached, attached, multi-family).",
                "State the scope (which homes are included — controlled homes, stage of construction, sales stage)."
            ]
        },
        "IF-HB-410a.2 — Percentage of installed water fixtures certified to a water efficiency standard": {
            questions: [
                "What percentage of installed water fixtures in homes delivered during the reporting period are certified to a jurisdictional water-efficiency standard (specify standard(s), e.g., WaterSense)?",
                "Define \"water fixture\" used for this metric and describe data collection methods and exclusions."
            ]
        },
        "IF-HB-410a.3 — Number of homes delivered certified to a third-party multi-attribute green building standard": {
            questions: [
                "How many homes delivered during the reporting period were certified to a third-party multi-attribute green building standard (list standard(s) and certification level where applicable)?",
                "For each standard, provide project examples (project name, location, your role) and the number of homes per project."
            ]
        },
        "IF-HB-410a.4 — Description of risks and opportunities related to incorporating resource efficiency into home design, and how benefits are communicated to customers": {
            questions: [
                "Describe risks and opportunities associated with incorporating resource efficiency (e.g., cost/price impacts, buyer demand, supply chain constraints).",
                "Describe how you communicate benefits of resource-efficient features to buyers (sales materials, estimated utility cost savings, certifications).",
                "Provide evidence of benefits delivered (e.g., post-occupancy energy/water use comparisons, customer feedback, resale premium data) if available."
            ]
        }
    },
    "Community Impacts of New Developments": {
        "IF-HB-410b.1 — Metric: Description of how proximity and access to infrastructure, services, and economic centers affect site selection and development decisions.": {
            questions: [
                "Describe how proximity to infrastructure, services and economic centres (public transport, schools, healthcare, retail, employment centres) is considered in your site-selection process.",
                "Explain criteria, thresholds or scoring used to evaluate access (e.g., max distance to transit, walkability scores, travel time thresholds) and how results affect land-acquisition decisions.",
                "Describe how local planning, community needs, and stakeholder engagement (e.g., municipal authorities, community groups) are incorporated into site selection and design decisions.",
                "Provide examples of development decisions changed due to proximity/access considerations (project name, decision, rationale).",
                "Describe how you assess and mitigate potential negative community impacts (traffic, school capacity, local services strain, visual/landscape impacts) during planning and approvals."
            ]
        },
        "IF-HB-410b.2 — Metric: Number of (1) lots and (2) homes delivered on infill sites.": {
            questions: [
                "Report the number of controlled lots located on infill sites as of the reporting date (define \"infill\" used).",
                "Report the number of homes delivered during the reporting period that were located on infill sites (by jurisdiction where material).",
                "Describe the methodology and geospatial data sources used to classify and count infill lots and homes."
            ]
        },
        "IF-HB-410b.3 — Metric: (1) Number of homes delivered in compact developments and (2) average density of those developments.": {
            questions: [
                "Report the number of homes delivered during the reporting period in compact developments (define \"compact development\" used).",
                "Report the average density of those compact developments (e.g., units per acre or units per hectare) and show the calculation method.",
                "Provide the above broken down by housing type (single-family detached, attached, multi-family) and by jurisdiction where material.",
                "Describe your criteria for classifying a development as \"compact\" and any incentives or design approaches used to achieve higher density (e.g., reduced setbacks, shared amenity spaces, transit-oriented design)."
            ]
        }
    },
    "Climate Change Adaptation": {
        "IF-HB-420a.1 — Number of lots located in 100-year flood zones": {
            questions: [
                "How many controlled lots were located in 100-year flood zones as of the reporting date? (Specify flood mapping source(s) used, e.g., FEMA, national equivalent, and map version/date.)",
                "Provide a jurisdictional breakdown and identify lots in other hazard zones (coastal storm surge, wildfire-prone zones) if assessed.",
                "For lots in flood or other hazard zones, describe mitigation/adaptation measures applied (e.g., elevation, drainage systems, building standards, resilience design)."
            ]
        },
        "IF-HB-420a.2 — Description of climate change risk exposure analysis, degree of systematic portfolio exposure, and strategies for mitigating risks": {
            questions: [
                "Describe your climate-risk exposure analysis (methodologies, time horizons, scenarios used) and summarise portfolio-level exposure (share of lots/homes in highest-risk zones).",
                "Describe strategies and actions to mitigate identified climate risks across site selection, design, and post-construction (e.g., relocations, design changes, insurance strategies).",
                "Describe governance and escalation (who owns climate risk, how decisions are made) and whether climate risks are reflected in capital/expenditure planning."
            ]
        }
    },
    "Activity Metrics": {
        "IF-HB-000.A — Number of controlled lots": {
            questions: [
                "How many controlled lots (see definition note) did you have as of the reporting date? Provide the definition/scope used.",
                "Provide a regional breakdown and include prior-year comparatives (two prior years)."
            ]
        },
        "IF-HB-000.B — Number of homes delivered": {
            questions: [
                "How many homes were delivered during the reporting period (include single-family detached, attached, multi-family as defined)? Provide definition/scope used.",
                "Provide the number of homes delivered for the two prior reporting periods for trend analysis and by jurisdiction."
            ]
        },
        "IF-HB-000.C — Number of active selling communities": {
            questions: [
                "How many active selling communities were open for sales as of the reporting date (define \"active selling community\" used — e.g., ≥5 homes/lots remaining)?",
                "Provide a regional breakdown and any material changes versus prior periods."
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
    console.log('Home Builders questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Home Builders') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Home Builders<br>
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
                    Infrastructure > Home Builders<br>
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
    localStorage.setItem('home-builders-answers', JSON.stringify(answers));
    localStorage.setItem('home-builders-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('home-builders-answers');
    const savedCustomQuestions = localStorage.getItem('home-builders-custom-questions');
    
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
            <h3>Welcome to the SASB Home Builders Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Home Builders sector. Click on any section in the left sidebar to begin answering questions.</p>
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
