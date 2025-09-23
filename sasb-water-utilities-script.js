// SASB Water Utilities & Services Questionnaire Script

// SASB Standards Data for Water Utilities & Services
const sasbStandards = {
    "Energy Management": {
        "IF-WU-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, and (3) percentage renewable": {
            questions: [
                "Report total energy consumed for the reporting period (GJ); specify scope (water, wastewater, stormwater) and boundary.",
                "Of total energy consumed, state the percentage from grid electricity (%).",
                "Of total energy consumed, state the percentage from renewable sources (%), distinguishing on-site generation vs. purchased instruments (e.g., PPAs/RECs).",
                "Describe methodologies, emission/energy conversion factors, and any estimations used."
            ]
        }
    },
    "Distribution Network Efficiency": {
        "IF-WU-140a.1 — Water main replacement rate": {
            questions: [
                "Report the water main replacement rate for the reporting period (rate and units).",
                "Provide total kilometres (or miles) of mains and kilometres (or miles) replaced used to calculate the rate.",
                "Discuss planned vs. corrective maintenance practices and key challenges in your distribution system."
            ]
        },
        "IF-WU-140a.2 — Volume of non-revenue real water losses": {
            questions: [
                "Report volume of non-revenue real water losses (thousand m³).",
                "Describe the calculation/estimation approach (e.g., AWWA water balance, metering, night flows) and what loss components are included."
            ]
        }
    },
    "Effluent Quality Management": {
        "IF-WU-140b.1 — Number of incidents of non-compliance associated with water effluent quality permits, standards, and regulations": {
            questions: [
                "Report the number of incidents of non-compliance with water effluent quality permits, standards, or regulations during the reporting period (non-negative integer).",
                "For each incident, provide: (a) facility name/location, (b) date(s) of incident, (c) permit/standard/regulation cited, (d) brief description of the discharge/non-compliance, (e) volume/quality parameters involved (if applicable), (f) enforcement action (notice, fine, corrective order), and (g) current status and corrective actions taken.",
                "State the denominator and scope used (e.g., number of facilities operating during period; include owned vs. operated-only; include permitted vs. exempt discharges).",
                "Report days in compliance (total days in period minus days affected by non-compliance) and provide the calculation method.",
                "Provide two prior reporting periods of comparative data and explain any material changes in measurement or reporting boundaries."
            ]
        },
        "IF-WU-140b.2 — Discussion of strategies to manage effluents of emerging concern": {
            questions: [
                "Describe your policy and governance for effluents of emerging concern (EoEC) — e.g., board/management oversight, roles and responsibilities.",
                "List the contaminants of emerging concern you monitor or assess (e.g., PFAS/PFAS-related compounds, pharmaceuticals, personal care product residues, 1,4-dioxane, microplastics). For each, indicate whether it is: monitored, treated, or under evaluation.",
                "Describe your monitoring program for EoECs: sampling frequency, sampling points (influent/effluent/receiving water), laboratory accreditation, QA/QC, and detection limits used.",
                "Describe treatment/mitigation technologies deployed or planned to address EoECs (e.g., GAC, ion exchange, RO, advanced oxidation), including scope (which facilities), performance expectations, and timeline.",
                "Describe any pilot studies, R&D, partnerships, or third-party engagements to evaluate EoEC management and the outcomes to date.",
                "Disclose capital and O&M expenditures (or ranges) incurred in the reporting period specifically for EoEC monitoring or treatment, and near-term budgeted amounts if available.",
                "Describe how regulatory developments and stakeholder/NGO concerns are tracked and integrated into your EoEC strategy, and summarize any public communications or customer notifications related to EoECs.",
                "Provide metrics or KPIs you use to evaluate program effectiveness (e.g., reductions in target contaminant concentrations, number of sites upgraded, % of systems with EoEC monitoring) and two years of trend data where available."
            ]
        }
    },
    "Water Affordability & Access": {
        "IF-WU-240a.1 — Average retail water rate for (1) residential, (2) commercial, and (3) industrial customers": {
            questions: [
                "Provide the average retail water rate charged during the reporting period for: (a) residential customers, (b) commercial customers, and (c) industrial customers (state currency per common unit — e.g., per 100 cubic feet, per m³ — and the unit used).",
                "Describe the calculation method used for each average rate (e.g., billed revenue ÷ billed volume), including whether rates are weighted by consumption, whether taxes/fees are included, and any seasonality adjustments.",
                "List jurisdictions/rate schedules included and state any exclusions (e.g., wholesale, reclaimed water, special contracts).",
                "Provide the average rates for the two prior reporting periods and explain any material tariff or methodology changes."
            ]
        },
        "IF-WU-240a.2 — Typical monthly water bill for residential customers for 10 Ccf of water delivered per month": {
            questions: [
                "Report the typical monthly residential bill (currency) for 10 Ccf (100 cubic feet × 10) of water delivered per month (or the unit specified by jurisdiction); show the full bill breakdown (commodity, distribution/transport, fixed charges, taxes/fees).",
                "State the assumptions used (consumption timing across months, temperature normalization) and the jurisdiction(s) to which the typical bill applies.",
                "Provide the two prior reporting periods' comparable typical monthly bills and note any material changes to tariff structure."
            ]
        },
        "IF-WU-240a.3 — (1) Number of residential customer water disconnections for non-payment; (2) percentage reconnected within 30 days": {
            questions: [
                "Report the number of residential customers disconnected for non-payment during the reporting period.",
                "Of those disconnected, report the percentage reconnected within 30 days (state numerator/denominator definitions).",
                "Define your counting rules for disconnections and reconnections (include planned suspensions, administrative holds, COVID/ emergency moratoria, exclusions for safety/health reasons).",
                "Describe any assistance programs (e.g., payment plans, low-income assistance programs, arrears forgiveness) and provide utilization metrics (number of customers assisted, dollar value of assistance, average relief per customer).",
                "Provide the two prior reporting periods' disconnection and reconnection figures and explain any policy changes affecting comparability."
            ]
        },
        "IF-WU-240a.4 — Discussion of impact of external factors on customer affordability of water, including the economic conditions of the service territory": {
            questions: [
                "Describe external factors materially affecting customer affordability in your service territories (e.g., inflation, unemployment, median household income, poverty rates, energy costs, extreme weather events). Provide the data sources and dates for any socioeconomic indicators cited.",
                "Describe how you assess and quantify affordability impacts on customers (e.g., % income spent on water, arrears trends, disconnection rates by income quintile).",
                "Describe actions taken with regulators, community partners or internally to mitigate affordability issues (tariff design changes, targeted assistance programs, emergency funding, bill discounts) and provide metrics (customers helped, $ value).",
                "State governance: who in the organisation is responsible for affordability programs, how often are programs reviewed, and how program effectiveness is tracked."
            ]
        }
    },
    "Drinking Water Quality": {
        "IF-WU-250a.1 — Number of (1) acute health-based, (2) non-acute health-based, and (3) non-health-based drinking water violations": {
            questions: [
                "Report the number of acute health-based (Tier 1) drinking water violations during the reporting period (count).",
                "Report the number of non-acute health-based (Tier 2) drinking water violations during the reporting period (count).",
                "Report the number of non-health-based (Tier 3) drinking water violations during the reporting period (count).",
                "For each violation (or for material violations), provide: (a) system/facility name, (b) date(s), (c) contaminant/parameter, (d) regulatory standard breached (MCL, MRDL, TT, procedural requirement), (e) number of customers affected, (f) remedial/corrective actions, and (g) enforcement or remediation costs recognized.",
                "State the scope and definitions used (jurisdictional rules applied; the public-notification \"tier\" mapping used, e.g., EPA Public Notification Rule), and provide two prior reporting periods of comparable counts."
            ]
        },
        "IF-WU-250a.2 — Discussion of strategies to manage drinking water contaminants of emerging concern": {
            questions: [
                "Describe your strategy to monitor and manage drinking water contaminants of emerging concern (CofEC) — include governance, risk-assessment processes, and prioritization criteria for contaminants.",
                "List CofECs actively monitored and the sampling program details (frequency, sampling locations, analytical methods, detection limits, accredited labs).",
                "Describe treatment technologies used or planned to address CofECs (pilot/full-scale: GAC, ion exchange, RO, advanced oxidation, blending) and provide facility-level scope where material.",
                "Provide capital/O&M investments or planned expenditures to address CofECs in the reporting period (or ranges) and expected timelines.",
                "Describe public communication and stakeholder engagement processes regarding CofECs (e.g., customer advisories, regulatory filings, community outreach).",
                "Explain how regulatory uncertainty is managed (e.g., scenario planning for potential MCLs), and provide any indicators you use to measure program effectiveness (e.g., contaminant detection frequency, percent of customers served by treatment upgrades)."
            ]
        }
    },
    "End-Use Efficiency": {
        "IF-WU-420a.1 — Percentage of water utility revenue from rate structures designed to promote conservation and revenue resilience": {
            questions: [
                "Report the percentage of total water utility revenue (%) derived from rate structures that promote conservation and revenue resilience (e.g., inclining block, seasonal, drought surcharges).",
                "Briefly describe qualifying rate structures and how they are applied across markets."
            ]
        },
        "IF-WU-420a.2 — Customer water savings from efficiency measures, by market": {
            questions: [
                "Report customer water savings achieved during the reporting period (m³), by market (jurisdiction/operating area).",
                "Summarize key efficiency measures (e.g., rebates, audits, device programs) and indicate which are required by regulation vs. voluntary."
            ]
        }
    },
    "Water Supply Resilience": {
        "IF-WU-440a.1 — Total water sourced from regions with High or Extremely High Baseline Water Stress; percentage purchased from a third party": {
            questions: [
                "Report total water sourced (thousand m³) from regions classified as High or Extremely High Baseline Water Stress and the method/source used for classification (e.g., WRI Aqueduct version).",
                "Of total water sourced, report the percentage purchased from a third party (%) (identify major counterparties where material).",
                "Outline assumptions and data sources used to map assets/sources to water-stress regions."
            ]
        },
        "IF-WU-440a.2 — Volume of recycled water delivered to customers": {
            questions: [
                "Report volume of recycled water delivered to customers (thousand m³).",
                "Specify end uses (e.g., potable reuse, irrigation, industrial) where material."
            ]
        },
        "IF-WU-440a.3 — Discussion of strategies to manage risks associated with the quality and availability of water resources": {
            questions: [
                "Describe strategies to manage water quality and availability risks (e.g., diversification of sources, storage, treatment upgrades, demand management).",
                "Identify time horizons, trigger points, and how these strategies are embedded in capital planning and operations.",
                "Discuss any lifecycle trade-offs (e.g., land use, energy/GHG implications) from your chosen approaches."
            ]
        }
    },
    "Network Resiliency & Impacts of Climate Change": {
        "IF-WU-450a.1 — Wastewater treatment capacity located in 100-year flood zones": {
            questions: [
                "Report wastewater treatment capacity (m³/day) located in 100-year flood zones and the flood-map source/version used.",
                "List facilities affected and key mitigations (e.g., elevation, barriers) where material."
            ]
        },
        "IF-WU-450a.2 — (1) Number and (2) volume of sanitary sewer overflows (SSO) and (3) percentage of volume recovered": {
            questions: [
                "Report the number of SSOs during the reporting period.",
                "Report the total SSO volume (m³) and the percentage of SSO volume recovered (%).",
                "If SSO reporting is not required in certain jurisdictions, describe the estimation method(s) used (e.g., duration/flow comparison, upstream connections, continuous metering)."
            ]
        },
        "IF-WU-450a.3 — (1) Number of unplanned service disruptions and (2) customers affected, each by duration category": {
            questions: [
                "Report the number of unplanned service disruptions to drinking water supply services, by duration category (specify categories used).",
                "Report the number of customers affected for each duration category.",
                "Highlight notable disruptions (significant population affected or extended duration) and corrective actions."
            ]
        },
        "IF-WU-450a.4 — Description of efforts to identify and manage risks and opportunities related to the impact of climate change on distribution and wastewater infrastructure": {
            questions: [
                "Describe how you identify and prioritize climate-related risks and opportunities to distribution and wastewater infrastructure (e.g., sea-level rise, storm intensity, drought).",
                "Summarize risk management and adaptation measures (redundancies, hardening, relocation, nature-based solutions) and governance/accountability.",
                "Explain how climate-resilience insights inform investment decisions and service continuity planning."
            ]
        }
    },
    "Activity Metrics": {
        "IF-WU-000.A — Number of (1) residential, (2) commercial, and (3) industrial customers served, by service provided": {
            questions: [
                "Report the number of customers by type—residential, commercial, industrial—by service provided (water and wastewater reported separately).",
                "Describe counting rules (e.g., service agreements per property; multiple properties per customer)."
            ]
        },
        "IF-WU-000.B — Total water sourced, percentage by source type": {
            questions: [
                "Report total water sourced (m³) for the reporting period.",
                "Provide the percentage by source type (%): groundwater, surface water, ocean/desalinated, recycled, purchased from third parties, and other.",
                "Explain source attribution methods and any material estimations."
            ]
        },
        "IF-WU-000.C — Total water delivered to: (1) residential, (2) commercial, (3) industrial, and (4) all other customers": {
            questions: [
                "Report total water delivered (thousand m³) to residential, commercial, industrial, and all other customers.",
                "Confirm inclusions (e.g., drinking water, industrial process water, recycled water)."
            ]
        },
        "IF-WU-000.D — Average volume of wastewater treated per day, by (1) sanitary sewer, (2) stormwater, and (3) combined sewer": {
            questions: [
                "Report average volume of wastewater treated per day (m³/day) by sanitary, stormwater, and combined sewer categories.",
                "Describe measurement basis and any exclusions."
            ]
        },
        "IF-WU-000.E — Length of (1) water mains and (2) sewer pipe": {
            questions: [
                "Report length of water mains (km) and length of sewer pipe (km) at period end.",
                "Provide additions/retirements during the period, if tracked."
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
    console.log('Water Utilities & Services questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'infrastructure' || industryName !== 'Water Utilities & Services') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Infrastructure > Water Utilities & Services<br>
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
                    Infrastructure > Water Utilities & Services<br>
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
    localStorage.setItem('water-utilities-answers', JSON.stringify(answers));
    localStorage.setItem('water-utilities-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('water-utilities-answers');
    const savedCustomQuestions = localStorage.getItem('water-utilities-custom-questions');
    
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
            <h3>Welcome to the SASB Water Utilities & Services Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Water Utilities & Services sector. Click on any section in the left sidebar to begin answering questions.</p>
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
