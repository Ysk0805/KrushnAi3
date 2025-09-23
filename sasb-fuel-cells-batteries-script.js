// SASB Fuel Cells & Industrial Batteries Questionnaire Script

// SASB Standards Data for Fuel Cells & Industrial Batteries
const sasbStandards = {
    "Energy Management": {
        "RR-FC-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, and (3) percentage renewable": {
            questions: [
                "Report total energy consumed during the reporting period (GJ). Include all sources (purchased fuels, purchased electricity, purchased steam/heating/cooling, and self-generated energy). Specify organizational boundary and period covered.",
                "Break down total energy by source: grid electricity, on-site generation (by fuel/technology), natural gas, other fuels, purchased steam/heating/cooling. Provide GJ per source.",
                "Provide the percentage of total energy that is purchased grid electricity. Show the calculation (grid electricity GJ ÷ total energy GJ).",
                "Provide the percentage of total energy that is renewable. Include on-site renewable generation and qualifying renewable purchases (e.g., PPAs or green-power products with retained and retired RECs/GOs). Show the calculation and specify REC/GO treatment.",
                "Disaggregate renewable energy by source (solar, wind, hydro, geothermal, certified biomass). Indicate on-site vs. off-site procurement and any certification program(s) used.",
                "Confirm use of higher heating values (HHV) for fuels and the factors used to convert kWh to GJ. List all conversion factors applied.",
                "Describe data sources, metering coverage, estimation methods (if any), and controls used to ensure completeness and accuracy.",
                "Disclose any acquisitions/divestitures or operational changes that materially affect comparability year over year and quantify their energy impact where possible."
            ]
        }
    },
    "Workforce Health & Safety": {
        "RR-FC-320a.1 — (1) Total recordable incident rate (TRIR) and (2) fatality rate for (a) direct employees and (b) contract employees": {
            questions: [
                "Provide TRIR for direct employees for the reporting period. Include numerator (OSHA-recordable cases) and denominator (total hours worked), and the formula used.",
                "Provide TRIR for contract employees (using the same definitions and formula). Include numerator and denominator.",
                "Provide fatality rate for direct employees. Include count of work-related fatalities and total hours worked; show the formula used.",
                "Provide fatality rate for contract employees with numerator and denominator.",
                "Describe scope (global vs. regional), inclusion/exclusion criteria, injury/illness definitions applied, and any third-party assurance.",
                "Explain significant year-over-year changes in rates and key incident drivers and corrective actions."
            ]
        },
        "RR-FC-320a.2 — Description of efforts to assess, monitor, and reduce exposure of workforce to human-health hazards": {
            questions: [
                "Identify principal occupational hazards relevant to fuel cell and battery operations (e.g., solvents, corrosives/acids, heavy metals such as lead, cadmium, arsenic; lithium electrolytes; high-voltage; hydrogen; thermal and pressurization risks). Describe processes for exposure assessment (industrial hygiene monitoring, job hazard analyses, medical surveillance).",
                "Detail engineering and administrative controls (enclosures/local exhaust, automation, interlocks, intrinsically safe equipment, ventilation, lockout/tagout, hydrogen detection, fire/explosion protection, segregation) and related PPE programs.",
                "Describe monitoring frequency, exposure limits referenced, leading indicators tracked (e.g., exposure exceedances, near-misses, process safety metrics), and corrective action processes.",
                "Describe required training (chemical handling, battery assembly, hydrogen safety, confined space, hot work, emergency response) and methods to assess competency/retention.",
                "Explain how contractor H&S risks are managed (pre-qualification, site orientation, supervision, permit-to-work, performance monitoring).",
                "Summarize material program outcomes (exposure reductions, audit results, corrective action closure rates) and planned improvements."
            ]
        }
    },
    "Product Efficiency": {
        "RR-FC-410a.1 — Average storage capacity of batteries, by product application and technology type (Wh/kg)": {
            questions: [
                "Report sales-weighted average storage capacity (specific energy, Wh/kg) for each applicable application and battery technology category.",
                "Identify the performance standards used (e.g., SAE J240, SAE J2185, or other) and any deviations, including test temperature, C-rate, depth of discharge, and conditions.",
                "Describe the product population included and the method used to weight by unit sales; disclose any exclusions and rationale."
            ]
        },
        "RR-FC-410a.2 — Average energy efficiency of fuel cells as (1) electrical efficiency and (2) thermal efficiency, by product application and technology type (%)": {
            questions: [
                "Provide sales-weighted averages for (1) electrical efficiency (%) and (2) thermal efficiency (%) for each applicable fuel cell technology and application.",
                "Confirm calculations are on LHV basis and identify test standards used (e.g., IEC 62282-3-200, SAE J2615). Disclose any deviations and test conditions.",
                "If applicable, disclose other fuel cell outputs of economic value (e.g., hydrogen), the measurement approach, and sales-weighted average values."
            ]
        },
        "RR-FC-410a.3 — Average battery efficiency as coulombic efficiency, by product application and technology type (%)": {
            questions: [
                "Report sales-weighted average coulombic efficiency (%) for each applicable battery application and technology type.",
                "State standards used (e.g., SAE J240, SAE J2185, or other), cycle profile, temperature, charge/discharge rates, and any deviations."
            ]
        },
        "RR-FC-410a.4 — Average operating lifetime of fuel cells, by product application and technology type (hours to 20% net power degradation)": {
            questions: [
                "Provide sales-weighted average operating lifetime (hours until 20% net power degradation) by fuel cell application and technology type.",
                "Identify standards/protocols used (e.g., IEC 62282-3-200, SAE J2615), operating profiles, start/stop cycles, and environmental conditions."
            ]
        },
        "RR-FC-410a.5 — Average operating lifetime of batteries, by product application and technology type (number of cycles to 20% capacity degradation)": {
            questions: [
                "Provide sales-weighted average operating lifetime (cycles to 20% capacity degradation) by battery application and technology type.",
                "Disclose depth-of-discharge, charge/discharge rates, temperature, rest periods, and test standards used. Note any deviations from the standards."
            ]
        }
    },
    "Product End-of-Life Management": {
        "RR-FC-410b.1 — Percentage of products sold that are recyclable or reusable": {
            questions: [
                "Report the percentage of products sold during the reporting period that are recyclable or reusable. Provide calculation methodology and definitions used.",
                "Describe how recyclability/reusability was determined (design for disassembly, materials mapping, recognized standards or certifications) and any third-party validation.",
                "Provide the percentage by product family and technology (e.g., lead-acid, lithium-ion; PEM, SOFC) and major markets if material."
            ]
        },
        "RR-FC-410b.2 — Weight of end-of-life material recovered, percentage recycled": {
            questions: [
                "Report total weight of end-of-life product/material recovered through company-managed programs (e.g., take-back, trade-in, warranty, service) during the period. Specify units and geography/program coverage.",
                "Provide the percentage of recovered material that was recycled (vs. reused, energy recovery, other treatment, landfill). Show calculation.",
                "Describe collection logistics, downstream vendors/processors, and certifications used (e.g., ISO 14001, R2/e-Stewards, equivalent). Note any data limitations."
            ]
        },
        "RR-FC-410b.3 — Description of approach to manage use, reclamation, and disposal of hazardous materials": {
            questions: [
                "List hazardous materials relevant to products/processes (e.g., sulfuric acid, lead, cadmium, nickel compounds, lithium electrolytes, catalysts/PGMs, solvents) and where they occur (manufacturing, use phase, service, EoL).",
                "Describe policies and procedures to manage hazardous materials at end-of-life: collection, safe handling, transport, storage, treatment, recycling, and disposal; include compliance to applicable regulations in key markets.",
                "Explain material reclamation (e.g., lead, lithium, cobalt, nickel, PGM recovery), vendors, recovery yields (if available), and integration of recycled content into new products.",
                "Describe risk controls, training, emergency response, incident reporting, and audits for hazardous material management across the chain."
            ]
        }
    },
    "Materials Sourcing": {
        "RR-FC-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "Identify critical materials used in your products (e.g., lithium, cobalt, nickel, manganese, graphite, lead, rare earths, PGMs). Explain why they are critical (functional necessity + supply restriction/price/geo-political risk).",
                "Describe supply chain tiers, traceability (mine to smelter/refiner to component), and tools/certifications used (e.g., RMAP/Responsible Minerals Assurance, IRMA, ISO, or equivalent).",
                "Explain due-diligence processes aligned to recognized frameworks (e.g., OECD Due Diligence Guidance) and how social/environmental risks are identified, assessed, and mitigated.",
                "Describe strategies for security of supply and risk reduction: long-term contracts, multi-sourcing, geographic diversification, recycled content, material substitution, design changes, inventory buffers, or price hedging.",
                "Disclose any KPIs/targets (e.g., % sourced from audited/refined suppliers, % recycled content, % certified mines/smelters) and progress in the period.",
                "Describe how supply disruptions, human-rights issues, or environmental incidents are handled (supplier disengagement criteria, remediation, stakeholder engagement)."
            ]
        }
    },
    "Activity Metrics": {
        "RR-FC-000.A — Units Sold (Number)": {
            questions: [
                "Report the number of units sold during the reporting period, disaggregated by: (a) batteries vs. fuel cells; (b) application type (portable, motive, stationary, all other); and (c) technology type (battery chemistries / fuel cell types). State counting method and any exclusions."
            ]
        },
        "RR-FC-000.B — Total Storage Capacity of Batteries Sold (MWh)": {
            questions: [
                "Provide the aggregate storage capacity (MWh) of batteries sold during the reporting period. Disaggregate by application and technology type where applicable. Describe methodology and data sources."
            ]
        },
        "RR-FC-000.C — Total Energy Production Capacity of Fuel Cells Sold (MWh)": {
            questions: [
                "Provide the aggregate energy production capacity (MWh) of fuel cells sold during the reporting period. Disaggregate by application and technology type where applicable. Describe methodology and data sources."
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
    console.log('Fuel Cells & Industrial Batteries questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'renewable-resources' || industryName !== 'Fuel Cells & Industrial Batteries') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Renewable Resources & Alternative Energy > Fuel Cells & Industrial Batteries<br>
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
                    Renewable Resources & Alternative Energy > Fuel Cells & Industrial Batteries<br>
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
    localStorage.setItem('fuel-cells-batteries-answers', JSON.stringify(answers));
    localStorage.setItem('fuel-cells-batteries-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('fuel-cells-batteries-answers');
    const savedCustomQuestions = localStorage.getItem('fuel-cells-batteries-custom-questions');
    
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
            <h3>Welcome to the SASB Fuel Cells & Industrial Batteries Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Fuel Cells & Industrial Batteries sector. Click on any section in the left sidebar to begin answering questions.</p>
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
