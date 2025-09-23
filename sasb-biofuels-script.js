// SASB Biofuels Questionnaire Script

// SASB Standards Data for Biofuels
const sasbStandards = {
    "Air Quality": {
        "RR-BI-120a.1 — Air emissions of the following pollutants: (1) NOₓ (excluding N₂O), (2) SOₓ, (3) volatile organic compounds (VOCs), (4) particulate matter (PM₁₀), and (5) hazardous air pollutants (HAPs)": {
            questions: [
                "Provide annual emissions (metric tons) for each pollutant: NOₓ (excluding N₂O), SOₓ, VOCs, PM₁₀, and HAPs for the reporting period.",
                "Provide emissions by source category (e.g., each production facility, boilers/combustion sources, wastewater treatment, grain handling/drying, process vents, company fleet, transport).",
                "For each pollutant, specify the geographic allocation and the percentage (%) emitted in or near densely populated areas (define the spatial method and population threshold used).",
                "State the consolidation boundary and whether mobile sources (fleet/contractors) are included.",
                "Describe measurement and estimation methods for each pollutant (CEMS, stack tests, continuous monitoring, emission factors, activity data), cite emission-factor sources, and provide uncertainty/coverage notes.",
                "Provide year-over-year comparatives (two prior reporting periods) and explain material changes in emissions or methodology.",
                "List applicable air permits and major emissions limits by facility and identify any material permit changes during the period."
            ]
        },
        "RR-BI-120a.2 — Number of incidents of non-compliance associated with air quality permits, standards, and regulations": {
            questions: [
                "State the total number of incidents of non-compliance with air quality permits, standards or regulations during the reporting period that resulted in formal enforcement action(s).",
                "For each incident, provide: (a) facility/name; (b) date(s); (c) pollutant/parameter; (d) permit or regulation cited; (e) brief description of the non-compliance; (f) enforcement action (notice, fine, corrective order) and monetary penalty (currency); (g) root cause summary; and (h) remediation status and corrective actions implemented.",
                "Define the scope and counting rules used (owned vs. operated, reportable threshold, inclusion/exclusion of administrative/reporting failures).",
                "Provide comparable non-compliance counts for the two prior reporting periods and summarize remediation outcomes."
            ]
        }
    },
    "Water Management in Manufacturing": {
        "RR-BI-140a.1 — (1) Total water withdrawn, (2) total water consumed; percentage of each in regions with High or Extremely High Baseline Water Stress (thousand m³; %)": {
            questions: [
                "State the total water withdrawn (thousand m³) for the reporting period (specify boundary: owned/operated sites included).",
                "State the total water consumed (thousand m³) for the reporting period (define \"consumed\" per your method).",
                "For water withdrawn, state the percentage (%) occurring in regions classified as High or Extremely High Baseline Water Stress (identify dataset/version used, e.g., WRI Aqueduct).",
                "For water consumed, state the percentage (%) occurring in regions classified as High or Extremely High Baseline Water Stress (identify dataset/version used).",
                "Provide facility-level (or material facility) breakdowns for withdrawals/consumption located in High/Extremely High stress areas.",
                "Describe the data collection methodology, metering coverage, estimations and any material assumptions used to calculate withdrawn and consumed water."
            ]
        },
        "RR-BI-140a.2 — Description of water management risks and discussion of strategies and practices to mitigate those risks": {
            questions: [
                "Describe material water-related risks across your operations and supply chain (e.g., scarcity, regulatory constraints, community competition, seasonal variability).",
                "Describe short- and long-term strategies or plans to mitigate water risks, including scope, timelines, and owners (examples: closed-loop recycling, alternative sources, efficiency retrofits).",
                "Provide any water management targets (absolute or intensity-based), baseline year, target year, and mechanisms to achieve them.",
                "Explain how water-risk findings are integrated into capital planning, supplier selection, and contingency planning.",
                "Describe any lifecycle trade-offs (e.g., increased energy/GHG from desalination or treatment) and how you evaluate them."
            ]
        },
        "RR-BI-140a.3 — Number of incidents of non-compliance associated with water quality permits, standards and regulations": {
            questions: [
                "Report the number of incidents of non-compliance with water quality permits, standards or regulations during the reporting period (include only incidents that resulted in formal enforcement action).",
                "For each incident, provide: facility, date, permit/regulation cited, parameter(s) exceeded, enforcement action (notice/fine/order), monetary penalty (if any), corrective actions and current status.",
                "Define the scope and counting rules used (owned vs operated, types of discharges included/excluded).",
                "Provide comparative counts for the two prior reporting periods and summarise remediation outcomes."
            ]
        }
    },
    "Lifecycle Emissions Balance": {
        "RR-BI-410a.1 — Lifecycle greenhouse gas (GHG) emissions, by biofuel type (grams CO₂-e / MJ)": {
            questions: [
                "For each biofuel category produced (1) renewable fuel, (2) advanced biofuel, (3) biodiesel, (4) cellulosic biofuel — report lifecycle GHG emissions in g CO₂-e per MJ for the reporting period.",
                "State the life-cycle boundary used (e.g., cradle-to-pump, inclusion/exclusion of tailpipe), the calculation methodology (e.g., jurisdictional LCFS, EU RED, GHGenius, EPA RFS2), and the jurisdictional rules or assumptions applied (including treatment of direct and indirect land-use change).",
                "Provide the component breakdowns of lifecycle emissions (feedstock production, land-use change, transport, processing/conversion, distribution) and the activity data/Emission Factors used.",
                "Indicate whether lifecycle values are third-party verified (and attach or reference verification certificates or statements).",
                "Provide the comparable lifecycle values for the two prior reporting periods and explain material changes."
            ]
        }
    },
    "Sourcing & Environmental Impacts of Feedstock Production": {
        "RR-BI-430a.1 — Discussion of strategy to manage risks associated with environmental impacts of feedstock production": {
            questions: [
                "Describe your strategy to manage environmental risks associated with feedstock production (deforestation/land-use change, biodiversity loss, soil health, agrochemical use, water stress).",
                "Describe supplier due diligence and traceability procedures (e.g., mapping feedstock origins, supplier audits, traceback systems).",
                "Specify any sourcing policies or commitments (no-deforestation, no-peat conversion, sustainable sourcing criteria) and how compliance is monitored and enforced.",
                "Describe engagements, remediation or capacity-building activities with suppliers and any escalation/remediation steps taken for non-compliant suppliers.",
                "Describe how feedstock sustainability risk is reflected in procurement decisions and risk-adjusted pricing (if applicable)."
            ]
        },
        "RR-BI-430a.2 — Percentage of biofuel production third-party certified to an environmental sustainability standard": {
            questions: [
                "Report the percentage (%) of biofuel production (volume) that was third-party certified to an environmental sustainability standard in the reporting period.",
                "For each certification scheme used (e.g., Bonsucro, CSBP, ISCC, RSB, RTRS), report production volume (litres) certified and the percentage of total production.",
                "Describe the scope of certification (feedstock-level, facility-level, supply-chain), the certifier(s), and frequency of audits.",
                "Provide comparable certification percentages for the two prior reporting periods."
            ]
        }
    },
    "Management of the Legal & Regulatory Environment": {
        "RR-BI-530a.1 — Amount of subsidies received through government programmes": {
            questions: [
                "Report the aggregate amount of subsidies recognised in the reporting period (currency) from government programmes (include blending/production tax credits, capital grants, R&D funding, loan guarantees, tariffs or other monetary support).",
                "Break down subsidies by type and jurisdiction where material and indicate whether amounts are conditional.",
                "Explain the accounting recognition approach (e.g., recognised in profit/loss, deferred) and any material dependency on government programmes.",
                "Provide comparative subsidy amounts for the two prior reporting periods and note material changes."
            ]
        },
        "RR-BI-530a.2 — Discussion of corporate positions related to government regulations or policy proposals that address environmental & social factors affecting the industry": {
            questions: [
                "Describe your positions and public policy activities related to environmental and social aspects relevant to the biofuels industry (e.g., blending mandates, sustainability criteria, land-use regulations).",
                "Identify engagement channels used (direct lobbying, trade associations, public consultations) and describe how you manage potential conflicts between commercial interests and sustainability objectives.",
                "Describe processes used to monitor and manage regulatory risks and opportunities, including scenario planning and how policy changes influence strategy.",
                "Disclose material trade associations or coalitions of which you are a member and describe any material policy positions you have supported or opposed."
            ]
        }
    },
    "Operational Safety, Emergency Preparedness & Response": {
        "RR-BI-540a.1 — (1) Process Safety Incidents Count (PSIC), (2) Process Safety Total Incident Rate (PSTIR), and (3) Process Safety Incident Severity Rate (PSISR)": {
            questions: [
                "Report Process Safety Incidents Count (PSIC) for the reporting period, disaggregated by severity tier (Tier-1 and Tier-2) as defined by ANSI/API RP-754 or the methodology applied.",
                "Report Process Safety Total Incident Rate (PSTIR) and Process Safety Incident Severity Rate (PSISR) for the reporting period; state formulae and denominators (hours worked or other basis) used to calculate each rate.",
                "For each Tier-1 or Tier-2 incident during the reporting period, provide: (a) facility; (b) date; (c) severity rating (Tier-1 or Tier-2); (d) brief description of the incident and immediate consequences (releases, injuries, fatalities, downtime); (e) root-cause analysis summary; (f) corrective and preventive actions implemented (including timelines); and (g) current status.",
                "Describe the process safety management (PSM) system and controls (hazard identification and risk assessment, management of change, mechanical integrity, safe work permits, process safety training, alarm/incident thresholds, management review).",
                "Describe emergency preparedness & response arrangements (on-site response teams, mutual aid, drills/exercises frequency and outcomes, liaison with local emergency services).",
                "Describe assurance, audit and oversight activities for process safety (internal audits, third-party audits, KPI tracking, board/management oversight, safety performance incentives).",
                "Provide three-year trend data (current year and two prior years) for PSIC, PSTIR, and PSISR and discuss material trends or improvement initiatives.",
                "State the definitions and standards used (e.g., ANSI/API RP-754, company severity definitions), and identify which metrics/incidents (if any) have been third-party verified."
            ]
        }
    },
    "Activity Metrics": {
        "RR-BI-000.A — Biofuel production capacity (Millions of litres, ML)": {
            questions: [
                "Report installed production capacity (ML) at reporting date and provide facility-level capacities and by biofuel type where material.",
                "Report capacity utilisation for the reporting period (production ÷ capacity) and explain deviations from historical utilisation."
            ]
        },
        "RR-BI-000.B — Production of: (1) renewable fuel, (2) advanced biofuel, (3) biodiesel, and (4) cellulosic biofuel (Millions of litres, ML)": {
            questions: [
                "Report annual production volumes (ML) for each product category produced during the reporting period: (1) renewable fuel, (2) advanced biofuel, (3) biodiesel, (4) cellulosic biofuel.",
                "Provide facility-level production breakdowns for material plants and indicate product specifications/blend stocks where relevant.",
                "Provide production volumes for the two prior reporting periods and explain material shifts in product mix."
            ]
        },
        "RR-BI-000.C — Amount of feedstock consumed in production (metric tons, t)": {
            questions: [
                "Report total feedstock consumed during the reporting period (metric tons).",
                "Provide a feedstock-type breakdown (e.g., corn, soybean oil, used cooking oil, cellulosic residues) with tonnage and percentage of total.",
                "For major feedstocks, disclose geographic origin, supplier concentration (top 3 suppliers %), and contract vs spot sourcing.",
                "Provide feedstock consumption for the two prior reporting periods and describe material sourcing changes."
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
    console.log('Biofuels questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'renewable-resources' || industryName !== 'Biofuels') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Renewable Resources & Alternative Energy > Biofuels<br>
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
                    Renewable Resources & Alternative Energy > Biofuels<br>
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
    localStorage.setItem('biofuels-answers', JSON.stringify(answers));
    localStorage.setItem('biofuels-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('biofuels-answers');
    const savedCustomQuestions = localStorage.getItem('biofuels-custom-questions');
    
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
            <h3>Welcome to the SASB Biofuels Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Biofuels sector. Click on any section in the left sidebar to begin answering questions.</p>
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
