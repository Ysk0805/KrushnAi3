// SASB Industrial Machinery & Goods Questionnaire Script

// SASB Standards Data for Industrial Machinery & Goods
const sasbStandards = {
    "Energy Management": {
        "RT-IG-130a.1 — (1) Total energy consumed; (2) percentage grid electricity; and (3) percentage renewable": {
            questions: [
                "Report total energy consumed for the reporting period, disaggregated by fuel type (e.g., electricity, natural gas, diesel, other) and by region/facility where feasible (units: GJ or MWh).",
                "State the percentage of electricity sourced from the grid versus self-generated (onsite generation vs. purchased power). Provide the calculation approach and boundaries.",
                "State the percentage of total energy that is from renewable sources (e.g., certified PPAs, onsite solar/wind, renewable fuels). Clarify instruments used (e.g., RECs, GOs) and matching period.",
                "Describe energy management governance (roles, policies, targets), including enterprise-wide energy-intensity targets and progress against baselines.",
                "Provide energy intensity metrics relevant to your products or operations (e.g., GJ per unit produced, GJ per revenue), with baseline year and methodology.",
                "Describe major energy-efficiency projects completed or underway (capex/opex, expected/realized savings, M&V approach).",
                "Identify material energy risks and opportunities (price volatility, grid constraints, electrification plans) and how they are incorporated into capital planning.",
                "Explain data collection and assurance processes for energy data (systems, frequency, internal controls, external assurance if any).",
                "Disclose use of onsite generation and storage (capacity, output, technology, % self-consumption) and their contribution to renewable percentage.",
                "If applicable, reconcile differences between market-based and location-based electricity and how this affects renewable percentage disclosure."
            ]
        }
    },
    "Workforce Health & Safety": {
        "RT-IG-320a.1 — (1) Total recordable incident rate (TRIR), (2) fatality rate, and (3) near miss frequency rate (NMFR) for (a) direct employees and (b) contract employees": {
            questions: [
                "Report TRIR for (a) direct employees and (b) contract employees for the reporting period (define formula used and exposure hours).",
                "Report fatality rate for (a) direct employees and (b) contract employees; provide incident narratives for any fatalities and corrective actions.",
                "Report NMFR (near miss frequency rate) for (a) direct employees and (b) contract employees; define \"near miss\" and show trend for 3 years.",
                "Provide total hours worked and coverage (sites, geographies) used for each rate calculation; note any exclusions.",
                "Describe your health & safety management system (e.g., ISO 45001), audit cadence, and certification coverage (% of sites/employees).",
                "Explain governance and accountability (board/management oversight, leading indicators tracked, incentives tied to H&S).",
                "Describe major hazards (e.g., machine guarding, energy isolation, heavy lifts, mobile equipment) and critical controls in place.",
                "Outline contractor management: pre-qualification, onboarding, supervision, and performance monitoring requirements.",
                "Summarize significant incidents (recordables, high-potential events), root-cause analyses, and systemic changes implemented.",
                "Explain worker engagement and training (safety committees, hazard reporting tools, stop-work authority, training hours and effectiveness)."
            ]
        }
    },
    "Fuel Economy & Emissions in Use-Phase": {
        "RT-IG-410a.1 — Sales-weighted fleet fuel efficiency for medium- and heavy-duty vehicles": {
            questions: [
                "List product models in scope that are medium- and heavy-duty vehicles; provide total units sold by model during the reporting period.",
                "Report sales-weighted fleet fuel efficiency (units: e.g., gallons per 1,000 ton-miles or litres per 100 tonne-kilometres); state the exact unit used.",
                "Describe the calculation methodology (e.g., sales-weighted average, duty-cycle assumptions, test protocols/standards, boundary conditions).",
                "Provide model-level fuel efficiency values used in the weighting and their test sources (certified tests, simulations, customer data).",
                "Explain any exclusions (geographies, models, aftermarket modifications) and justify why excluded.",
                "Describe strategies and technologies deployed to improve in-use fuel economy (powertrain, aerodynamics, lightweighting, digital/telematics).",
                "Provide year-over-year trend for the metric and key drivers of change.",
                "Explain data governance, QA/QC, and whether results are independently assured."
            ]
        },
        "RT-IG-410a.2 — Sales-weighted fuel efficiency for non-road equipment": {
            questions: [
                "Identify non-road equipment categories offered (e.g., construction, agriculture, industrial lift trucks), units sold by model/category.",
                "Report sales-weighted fuel efficiency for non-road equipment (units: e.g., gallons per hour or litres per hour).",
                "Detail the methodology (harmonic vs. arithmetic mean if applicable, duty cycles, test procedures, reference standards).",
                "Provide model-level fuel efficiency inputs and data sources (lab, OEM certification, field telemetry).",
                "Explain major design features affecting fuel efficiency (engine technologies, hybridization, hydraulic efficiency, idle reduction).",
                "Disclose limitations/assumptions (load factors, ambient conditions) and sensitivity of results to these assumptions.",
                "Provide trend analysis and actions taken to improve non-road fuel performance.",
                "State any third-party verification or internal review processes applied."
            ]
        },
        "RT-IG-410a.3 — Sales-weighted fuel efficiency for stationary generators": {
            questions: [
                "Identify stationary generator models sold and total units by model during the reporting period.",
                "Report sales-weighted fuel efficiency for stationary generators (units: watts per gallon or kilojoules per litre); confirm the unit used.",
                "Describe the calculation method; where required, use the harmonic mean of design fuel efficiency and show the formula and inputs.",
                "Provide model-level design fuel efficiency and testing protocols (e.g., ISO load points, ambient conditions).",
                "Explain any exclusions or data gaps and plans to address them.",
                "Describe engineering changes that improved generator fuel efficiency during the period.",
                "Provide multi-year trend and key drivers (product mix, design updates, customer duty cycles).",
                "State QA/QC controls and any external assurance performed."
            ]
        },
        "RT-IG-410a.4 — Sales-weighted emissions of (1) NOx and (2) PM for: (a) marine diesel engines, (b) locomotive diesel engines, (c) on-road medium- and heavy-duty engines, and (d) other non-road diesel engines": {
            questions: [
                "For each relevant product category (a–d), list models sold and units sold in the reporting period; indicate categories not applicable.",
                "Report sales-weighted average emissions for (1) NOx and (2) PM for each applicable category (units: grams per kWh or grams per kilojoule); specify the units used.",
                "Describe test cycles/standards used for emissions values (e.g., IMO Tier III, EPA/Euro standards, ISO cycles) and any conformity factors.",
                "Provide model-level emissions inputs used in the weighting (certified values) and their sources (regulatory certificates, type-approval data).",
                "Explain any adjustments for after-treatment systems or in-use deterioration and how these are reflected in the metric.",
                "Summarize compliance status by market/standard and any non-conformities, recalls, or enforcement actions and corrective actions taken.",
                "Describe technologies and R&D focused on emissions reduction (after-treatment, combustion optimization, alternative fuels, electrification).",
                "Provide trend analysis and projections for emissions profiles based on product roadmap and regulatory changes."
            ]
        }
    },
    "Materials Sourcing": {
        "RT-IG-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials used in your products (e.g., rare earths, cobalt, nickel, tungsten, tantalum, platinum-group metals); map to components and volumes (where disclosable).",
                "Describe governance, policies, and due-diligence frameworks (e.g., OECD Due Diligence Guidance, conflict minerals, responsible mining standards) and supply-chain traceability systems.",
                "Assess material supply risks (price/availability, geopolitical, ESG risks, single-sourcing) and how these are evaluated (supplier scorecards, audits).",
                "Explain risk-mitigation strategies (diversification, long-term contracts, stockpiles, supplier development, design for substitution).",
                "Describe circularity strategies related to critical materials (remanufacturing, component harvesting, take-back, recycled content targets).",
                "Provide quantitative indicators of progress (e.g., % spend subject to due diligence, % audited smelters/refiners conformant, % recycled/secondary content).",
                "Outline escalation and remediation processes for identified supply-chain non-conformances.",
                "Describe stakeholder engagement (industry consortia, NGOs, customer requirements) and how feedback is integrated."
            ]
        }
    },
    "Remanufacturing Design & Services": {
        "RT-IG-440b.1 — Revenue from remanufactured products and remanufacturing services": {
            questions: [
                "Report revenue from remanufactured products and remanufacturing services for the reporting period (currency), and define what is included.",
                "Disaggregate revenue by major product category, geography, or customer segment where feasible.",
                "Describe your remanufacturing operating model (core returns, inspection, repair/replace, testing), quality standards, and warranty terms.",
                "Quantify volumes processed (e.g., units remanufactured, component types recovered) and yield rates; describe constraints and bottlenecks.",
                "Explain environmental and customer value outcomes (GHG/materials/energy savings vs. new, cost/lead-time benefits) and how measured.",
                "Describe design-for-remanufacture features in new products (modularity, standardized interfaces, access to wear parts, documentation).",
                "Outline take-back/collection mechanisms and incentives for customers; provide core return rates where available.",
                "Summarize growth plans, investments, and partnerships to expand remanufacturing and circular services."
            ]
        }
    },
    "Activity Metrics": {
        "RT-IG-000.A — Number of units produced by product category": {
            questions: [
                "Provide total number of units produced during the reporting period by product category (use company's standard category schema); define boundaries (own manufacturing vs. contract manufacturing).",
                "Explain how \"unit\" is defined for each category and any conversions used for complex systems.",
                "Provide quarterly/annual breakdowns and note seasonality or major shifts in product mix.",
                "Describe data sources and controls used to compile production counts; note any estimates and their basis."
            ]
        },
        "RT-IG-000.B — Number of employees": {
            questions: [
                "Report total number of employees at period end and average headcount over the period; disclose scope (full-time/part-time/temporary).",
                "Disaggregate employees by region and by major function (manufacturing, engineering, sales, corporate).",
                "Provide headcount of contingent labor where material; describe management approach for contractor workforce.",
                "Explain significant changes in headcount (acquisitions/divestitures, restructuring, expansion) during the period.",
                "Describe data sources and controls used to compile headcount figures; indicate any external assurance.",
                "Provide additional workforce capacity indicators if useful (e.g., total hours worked, overtime rates) to support safety metric calculations.",
                "Reconcile any differences between HRIS figures and those used for safety/operational metrics and explain reasons.",
                "Confirm reporting date(s) and currency of employee data; describe plans to improve granularity or coverage next period."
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
    console.log('Industrial Machinery & Goods questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'resource-transformation' || industryName !== 'Industrial Machinery & Goods') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Resource Transformation > Industrial Machinery & Goods<br>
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
                    Resource Transformation > Industrial Machinery & Goods<br>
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
    localStorage.setItem('industrial-machinery-goods-answers', JSON.stringify(answers));
    localStorage.setItem('industrial-machinery-goods-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('industrial-machinery-goods-answers');
    const savedCustomQuestions = localStorage.getItem('industrial-machinery-goods-custom-questions');
    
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
            <h3>Welcome to the SASB Industrial Machinery & Goods Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Industrial Machinery & Goods sector. Click on any section in the left sidebar to begin answering questions.</p>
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
