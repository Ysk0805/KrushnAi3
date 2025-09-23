// SASB Chemicals Questionnaire Script

// SASB Standards Data for Chemicals
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "RT-CH-110a.1 — Gross global Scope 1 emissions, percentage covered under emissions-limiting regulations": {
            questions: [
                "What is your total gross global Scope 1 greenhouse gas emissions (metric tons CO₂-e)?",
                "What percentage of Scope 1 emissions are covered under emissions-limiting regulations?",
                "Provide a breakdown of emissions by major business unit, region, or facility.",
                "Describe methodologies, standards, and emission factors used for calculations.",
                "Explain year-over-year changes in emissions greater than 10%."
            ]
        },
        "RT-CH-110a.2 — Discussion of long-term and short-term strategy or plan to manage Scope 1 emissions, emissions-reduction targets, and performance against targets": {
            questions: [
                "What are your short-term and long-term strategies or plans to manage Scope 1 emissions?",
                "What are your quantitative emissions-reduction targets (absolute or intensity-based)?",
                "What actions or investments have been taken to achieve these targets?",
                "What progress has been made against your stated targets?",
                "Describe your governance structure for managing climate-related risks and opportunities."
            ]
        }
    },
    "Air Quality": {
        "RT-CH-120a.1 — Air emissions of the following pollutants: (1) NOₓ (excluding N₂O), (2) SOₓ, (3) VOCs, and (4) HAPs": {
            questions: [
                "What were your total air emissions of nitrogen oxides (NOₓ, excluding N₂O) during the reporting period (metric tons)?",
                "What were your total air emissions of sulfur oxides (SOₓ)?",
                "What were your total air emissions of volatile organic compounds (VOCs)?",
                "What were your total air emissions of hazardous air pollutants (HAPs)?",
                "Provide details of monitoring systems, methodologies, and reporting boundaries used.",
                "Explain major drivers of year-over-year changes in air pollutant emissions."
            ]
        }
    },
    "Energy Management": {
        "RT-CH-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, (3) percentage renewable": {
            questions: [
                "What is your total energy consumed during the reporting period (GJ or MWh)?",
                "Of the total energy consumed, what percentage is purchased grid electricity?",
                "Of the total energy consumed, what percentage is from renewable sources?",
                "Provide a breakdown of energy consumption by type (electricity, fuels, steam, renewables).",
                "Describe energy-efficiency initiatives and their impact on total consumption."
            ]
        }
    },
    "Water Management": {
        "RT-CH-140a.1 — (1) Total water withdrawn, (2) total water consumed, percentage in regions with High or Extremely High Baseline Water Stress": {
            questions: [
                "What was the total volume of water withdrawn (cubic meters)?",
                "What was the total volume of water consumed (cubic meters)?",
                "What percentage of water withdrawn and consumed came from regions with High or Extremely High Baseline Water Stress?",
                "Provide water use data by source (surface, groundwater, municipal, reclaimed)."
            ]
        },
        "RT-CH-140a.2 — Number of incidents of non-compliance associated with water quality permits, standards, and regulations": {
            questions: [
                "How many incidents of non-compliance with water quality permits, standards, or regulations occurred?",
                "What was the nature and outcome of each incident?"
            ]
        },
        "RT-CH-140a.3 — Description of water management risks and discussion of strategies and practices to mitigate those risks": {
            questions: [
                "What are your major water management risks (physical, regulatory, reputational)?",
                "Describe strategies and practices used to mitigate these risks.",
                "Explain how water management considerations are integrated into operations and capital planning."
            ]
        }
    },
    "Hazardous Waste Management": {
        "RT-CH-150a.1 — Amount of hazardous waste generated, percentage recycled": {
            questions: [
                "What is the total amount of hazardous waste generated (metric tons)?",
                "What percentage of hazardous waste generated was recycled?",
                "Provide hazardous waste data by waste type and by treatment method.",
                "Describe programs in place to reduce hazardous waste generation."
            ]
        }
    },
    "Product Design for Use-phase Efficiency": {
        "RT-CH-410a.1 — Revenue from products designed for use-phase resource efficiency": {
            questions: [
                "What was your revenue (currency) from products designed for use-phase resource efficiency?",
                "Provide a description and examples of qualifying products.",
                "Discuss year-over-year changes in this revenue category."
            ]
        }
    },
    "Safety & Environmental Stewardship of Chemicals": {
        "RT-CH-410b.1 — Percentage of products that contain Globally Harmonized System (GHS) Category 1 and 2 Health and Environmental Hazardous Substances": {
            questions: [
                "What percentage of your products contain GHS Category 1 or 2 health and environmental hazardous substances?",
                "Provide a breakdown by product line and type of hazard classification."
            ]
        },
        "RT-CH-410b.2 — Discussion of strategy to (1) manage chemicals of concern and (2) develop alternatives with reduced human and environmental impact": {
            questions: [
                "Describe your strategy to manage chemicals of concern across the product portfolio.",
                "What processes are in place to develop safer alternatives with reduced impact?",
                "Provide examples of successful substitution or reformulation efforts."
            ]
        }
    },
    "Genetically Modified Organisms (GMOs)": {
        "RT-CH-410c.1 — Percentage of products by revenue that contain genetically modified organisms (GMOs)": {
            questions: [
                "What percentage of your products by revenue contain genetically modified organisms (GMOs)?",
                "Provide a breakdown of products containing GMOs and related regulatory disclosure requirements."
            ]
        }
    },
    "Management of the Legal & Regulatory Environment": {
        "RT-CH-530a.1 — Discussion of corporate positions related to government regulations and/or policy proposals that address environmental and social factors affecting the industry": {
            questions: [
                "Describe your corporate positions on environmental and social regulations or policy proposals affecting the chemical industry.",
                "Provide examples of lobbying activities, trade association memberships, or advocacy efforts.",
                "Explain governance and oversight of public policy engagement."
            ]
        }
    },
    "Community Relations": {
        "RT-CH-210a.1 — Discussion of engagement processes to manage risks and opportunities associated with community interests": {
            questions: [
                "Describe your community engagement processes and objectives.",
                "How do you manage risks and opportunities associated with community concerns (e.g., safety, environment, jobs)?",
                "Provide examples of partnerships or community programs relevant to operations."
            ]
        }
    },
    "Workforce Health & Safety": {
        "RT-CH-320a.1 — (1) Total recordable incident rate (TRIR) and (2) fatality rate for (a) direct employees and (b) contract employees": {
            questions: [
                "Provide TRIR for direct employees (per 200,000 hours) and total hours worked.",
                "Provide TRIR for contract employees (per 200,000 hours) and total hours worked.",
                "Provide fatality rate and total fatalities for direct employees (per 200,000 hours).",
                "Provide fatality rate and total fatalities for contract employees (per 200,000 hours).",
                "Define the operations in scope (e.g., manufacturing, R&D, logistics, tolling) and any exclusions.",
                "Identify the occupational H&S management system(s) used (e.g., ISO 45001) and certification coverage (% of workforce/sites).",
                "Explain material year-over-year changes (≥10%) in TRIR or fatality rate and key corrective actions taken."
            ]
        },
        "RT-CH-320a.2 — Description of efforts to assess, monitor, and reduce exposure of employees and contract workers to long-term (chronic) health risks": {
            questions: [
                "Describe industrial hygiene programs (exposure assessments, sampling frequency, job exposure matrices, OELs used) and scope of coverage.",
                "Summarize results: % of workforce monitored, number of exceedances, primary agents of concern, and corrective actions implemented.",
                "Describe engineering/administrative controls and PPE used to reduce chronic exposures (e.g., enclosure, LEV, substitution, rotation).",
                "Describe medical surveillance and training programs relevant to chronic health risks, including contractor inclusion and coverage rates.",
                "Describe governance, audits/assurance, and performance tracking for chronic exposure management (KPIs, trends, actions overdue)."
            ]
        }
    },
    "Operational Safety, Emergency Preparedness & Response": {
        "RT-CH-540a.1 — Process Safety Incidents Count (PSIC), Process Safety Total Incident Rate (PSTIR), and Process Safety Incident Severity Rate (PSISR)": {
            questions: [
                "Report PSIC, PSTIR, and PSISR for the period; include total hours used in rate calculations (employees + contractors).",
                "Provide Tier 1 and Tier 2 process safety incident counts (per API RP 754 or equivalent), with severity classification and primary causes.",
                "Break down PSIC by major business unit/site (covering ≥80% of exposure hours), and highlight significant events.",
                "Describe corrective and preventive actions from significant process safety events and status of completion.",
                "Describe key PSM system elements and updates during the period (e.g., PHA/LOPA, MOC, mechanical integrity, operating procedures, competency, audits).",
                "Provide leading indicators tracked (e.g., near misses, SCE testing compliance, overdue actions) and trends versus prior year."
            ]
        },
        "RT-CH-540a.2 — Number of transport incidents": {
            questions: [
                "Report the number of transport incidents involving company products during the period; list transportation modes included and definitions/thresholds applied.",
                "Provide a breakdown of transport incidents by mode (road/rail/sea/air/pipeline) and whether hazardous materials were involved.",
                "Summarize significant transport incidents (cause, consequence, remediation) and preventive actions taken with carriers/third parties.",
                "Describe emergency preparedness and response programs for transport (training, drills with authorities, mutual aid agreements) and improvements implemented during the period."
            ]
        }
    },
    "Activity Metrics": {
        "RT-CH-000.A — Production by reportable segment": {
            questions: [
                "What is the volume of production by reportable segment for the reporting period?",
                "Provide definitions of segments and methodology used for calculation."
            ]
        },
        "RT-CH-000.B — Production of primary chemicals (by product)": {
            questions: [
                "What was the total production volume of primary chemicals, disaggregated by product (metric tons)?",
                "Provide a 3-year trend of production by product line."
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
    console.log('Chemicals questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'resource-transformation' || industryName !== 'Chemicals') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Resource Transformation > Chemicals<br>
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
                    Resource Transformation > Chemicals<br>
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
    localStorage.setItem('chemicals-answers', JSON.stringify(answers));
    localStorage.setItem('chemicals-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('chemicals-answers');
    const savedCustomQuestions = localStorage.getItem('chemicals-custom-questions');
    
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
            <h3>Welcome to the SASB Chemicals Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Chemicals sector. Click on any section in the left sidebar to begin answering questions.</p>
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
