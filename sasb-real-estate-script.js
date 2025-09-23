// SASB Real Estate Questionnaire Script

// SASB Standards Data for Real Estate
const sasbStandards = {
    "Energy Management": {
        "IF-RE-130a.1 — Energy consumption data coverage as a percentage of total floor area, by property sector": {
            questions: [
                "What percentage (%) of your portfolio (by gross floor area; state units) has complete energy consumption data coverage for the reporting period?",
                "Provide that percentage separately by property sector (list sectors used).",
                "Define gross floor area (or leasable floor area if used) and confirm the portfolio boundary and reporting period.",
                "Describe which energy types are included (electricity, natural gas, district heating/cooling, fuel oil, other) and note any partial coverage or exclusions.",
                "Provide methodology and data sources used to determine coverage (metering, utility bills, tenant-provided data, estimations)."
            ]
        },
        "IF-RE-130a.2 — (1) Total energy consumed by portfolio area with data coverage, (2) % grid electricity, and (3) % renewable, by property sector": {
            questions: [
                "For the portfolio area with energy data coverage, report total energy consumed (in GJ) for the reporting period and provide that total by property sector.",
                "For the same portfolio area, state the percentage of total energy that was grid-supplied electricity (%).",
                "State the percentage of total energy from renewable sources (%) (distinguish on-site generation vs purchased instruments such as PPAs/RECs).",
                "Describe the boundary (Base Building vs Tenant Space vs Whole Building), consolidation method (operational control/equity share), and any emissions/Energy conversion factors used.",
                "Provide prior-year comparatives (at least one prior year) and note any material changes in scope or methodology."
            ]
        },
        "IF-RE-130a.3 — Like-for-like percentage change in energy consumption for the portfolio area with data coverage, by property sector": {
            questions: [
                "Provide the like-for-like % change in energy consumption for the portfolio area with data coverage for the reporting period versus the prior period, by property sector.",
                "Define your like-for-like methodology (which assets are included/excluded, treatment of acquisitions/dispositions, weather normalization, occupancy adjustments).",
                "Provide the underlying energy consumption figures used to calculate the like-for-like change."
            ]
        },
        "IF-RE-130a.4 — Percentage of eligible portfolio that (1) has an energy rating and (2) is certified to ENERGY STAR, by property sector": {
            questions: [
                "What percentage (by floor area) of the eligible portfolio has an energy rating (specify rating frameworks used and eligibility criteria)?",
                "What percentage (by floor area) of the eligible portfolio is certified to ENERGY STAR (or equivalent), by property sector?",
                "Define \"eligible portfolio\" for energy ratings and ENERGY STAR (e.g., jurisdictional eligibility, building types) and provide lists of rated/certified assets."
            ]
        },
        "IF-RE-130a.5 — Description of how building energy management considerations are integrated into property investment analysis and operational strategy": {
            questions: [
                "Describe how energy management (efficiency, benchmarking, on-site generation, electrification) is integrated into investment analysis (capex/opex assumptions, valuation adjustments, underwriting criteria).",
                "Describe how energy considerations are implemented in operational strategy (asset management plans, tenant engagement, retrofit prioritization, performance monitoring).",
                "Identify governance, KPIs, and incentives used to drive energy outcomes (who is accountable, performance targets, remuneration links)."
            ]
        }
    },
    "Water Management": {
        "IF-RE-140a.1 — Water withdrawal data coverage as a percentage of (1) total floor area and (2) floor area in regions with High or Extremely High Baseline Water Stress, by property sector": {
            questions: [
                "What percentage (%) of your portfolio (by gross/leasable floor area) has complete water withdrawal data coverage? Provide totals and by property sector.",
                "Of the floor area with water data coverage, what percentage (%) is located in regions classified as High or Extremely High Baseline Water Stress (specify WRI Aqueduct version or other source used)?",
                "Define water data coverage (types of water included — municipal, groundwater, surface, reclaimed) and the methodology for mapping assets to water-stress zones."
            ]
        },
        "IF-RE-140a.2 — (1) Total water withdrawn by portfolio area with data coverage and (2) percentage in regions with High or Extremely High Baseline Water Stress, by property sector": {
            questions: [
                "For the portfolio area with water data coverage, report total water withdrawn (thousand m³) for the reporting period, by property sector.",
                "For that water withdrawal total, state the percentage occurring in High or Extremely High Baseline Water Stress regions (by property sector).",
                "Provide prior period comparatives and describe any estimation or normalization approaches used."
            ]
        },
        "IF-RE-140a.3 — Like-for-like percentage change in water withdrawn for portfolio area with data coverage, by property sector": {
            questions: [
                "Provide the like-for-like % change in water withdrawn for the portfolio area with data coverage versus the prior period, by property sector.",
                "Describe the like-for-like methodology (asset inclusion rules, weather/occupancy adjustments)."
            ]
        },
        "IF-RE-140a.4 — Description of water management risks and discussion of strategies and practices to mitigate those risks": {
            questions: [
                "Describe material water-related risks to the portfolio (scarcity, regulatory constraints, service interruptions) and which assets are most exposed.",
                "Describe strategies and practices used to mitigate water risks (efficiency retrofits, drought contingency, alternative water sources, tenant engagement) and metrics of effectiveness."
            ]
        }
    },
    "Management of Tenant Sustainability Impacts": {
        "IF-RE-410a.1 — (1) Percentage of new leases that contain a cost recovery clause for resource efficiency-related capital improvements and (2) associated leased floor area, by property sector": {
            questions: [
                "What percentage (%) of new leases signed during the reporting period include a cost recovery clause (for resource-efficiency capital improvements)? Provide the percentage by floor area and by property sector.",
                "Provide the total leased floor area (m²) associated with those leases and a sample/canonical wording of the clause(s) used.",
                "Describe accounting/timing (how costs are recovered and reported) and any landlord-tenant governance used to implement improvements."
            ]
        },
        "IF-RE-410a.2 — Percentage of tenants that are separately metered or submetered for (1) grid electricity consumption and (2) water withdrawals, by property sector": {
            questions: [
                "What percentage (%) (by floor area) of tenants are separately metered or submetered for (a) grid electricity and (b) water withdrawals, by property sector?",
                "Describe the approach to metering (whole-building vs tenant submetering), timeline for installation, and any plans to expand metering coverage."
            ]
        },
        "IF-RE-410a.3 — Discussion of approach to measuring, incentivizing and improving sustainability impacts of tenants": {
            questions: [
                "Describe your approach to measuring tenant sustainability impacts and the data flows used (data collection, validation, tenant confidentiality).",
                "Describe incentives and programs to improve tenant sustainability performance (green leases, tenant audits, benchmarking, utility cost-share, tenant engagement programs).",
                "Provide KPIs and results used to assess tenant programs (e.g., energy/water savings attributed to tenant programs; participation rates)."
            ]
        }
    },
    "Climate Change Adaptation": {
        "IF-RE-450a.1 — Area of properties located in 100-year flood zones, by property sector": {
            questions: [
                "Report the total area (m²) of properties located in 100-year flood zones, by property sector (specify flood map source and version).",
                "Provide a breakdown of affected assets and any asset-level mitigations (elevation, flood barriers, insurance arrangements)."
            ]
        },
        "IF-RE-450a.2 — Description of climate change risk exposure analysis, degree of systematic portfolio exposure, and strategies for mitigating risks": {
            questions: [
                "Describe your climate-risk exposure analysis (methodologies, scenarios, time horizons) and quantify portfolio-level exposure (e.g., % floor area, asset value) to key climate hazards.",
                "Describe strategies for mitigating climate risks (site selection, asset-level adaptation, capex for resilience, insurance, tenant/resilience services) and how climate risk is integrated into investment decisions and capital planning.",
                "Provide governance information: who is accountable, frequency of reassessment, and whether results influence portfolio allocation."
            ]
        }
    },
    "Activity Metrics": {
        "IF-RE-000.A — Number of assets, by property sector": {
            questions: [
                "Provide the number of assets (count) in your portfolio by property sector (use the FTSE EPRA Nareit classification or state the classification used).",
                "Define counting rules for mixed-use assets (if counted in multiple sectors) and provide prior-period comparatives."
            ]
        },
        "IF-RE-000.B — Leasable floor area, by property sector": {
            questions: [
                "Provide the total leasable floor area (m²) by property sector at period end and explain measurement basis (gross vs leasable floor area).",
                "Provide prior-period comparatives and any material adjustments."
            ]
        },
        "IF-RE-000.C — Percentage of indirectly managed assets, by property sector": {
            questions: [
                "What percentage (%) of your portfolio (by floor area) is indirectly managed (i.e., assets where you do not have direct operational control but have economic interest), by property sector?",
                "Define \"indirectly managed\" and describe data collection/methodology."
            ]
        },
        "IF-RE-000.D — Average occupancy rate, by property sector": {
            questions: [
                "Provide the average occupancy rate (%) for each property sector for the reporting period and state the calculation (weighted by floor area or number of units).",
                "Provide prior-period comparatives and explain any material changes (e.g., major disposals or lease expiries)."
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
    console.log('Real Estate questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Real Estate') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Real Estate<br>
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
                    Infrastructure > Real Estate<br>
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
    localStorage.setItem('real-estate-answers', JSON.stringify(answers));
    localStorage.setItem('real-estate-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('real-estate-answers');
    const savedCustomQuestions = localStorage.getItem('real-estate-custom-questions');
    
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
            <h3>Welcome to the SASB Real Estate Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Real Estate sector. Click on any section in the left sidebar to begin answering questions.</p>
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
