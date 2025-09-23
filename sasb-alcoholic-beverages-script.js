// SASB Alcoholic Beverages Questionnaire Script

// Validate user selection
function validateUserSelection() {
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    console.log('Validation check:', { selectedFramework, selectedSasbCategory, selectedSasbIndustry });
    
    // For testing purposes, set default values if not present
    if (!selectedFramework || !selectedSasbCategory || !selectedSasbIndustry) {
        console.log('Setting default values for testing...');
        localStorage.setItem('selectedFramework', 'sasb');
        localStorage.setItem('selectedSasbCategory', 'food-beverage');
        localStorage.setItem('selectedSasbIndustry', 'Alcoholic Beverages');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Alcoholic Beverages') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Alcoholic Beverages');
        console.log('Got:', selectedFramework, selectedSasbCategory, selectedSasbIndustry);
        // Temporarily disable redirect for debugging
        // window.location.href = 'data-upload.html';
        // return false;
    }
    
    return true;
}

// SASB Standards Data Structure
const sasbStandardsData = {
    'disclosure-topics': {
        name: 'Disclosure Topics and Metrics',
        standards: {
            'energy-management': {
                name: 'ENERGY MANAGEMENT',
                disclosures: {
                    'FB-AB-130a.1': 'Energy Management - Total Energy Consumed, Grid Electricity, Renewable (FB-AB-130a.1)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'FB-AB-140a.1': 'Water Management - Total Water Withdrawn and Consumed (FB-AB-140a.1)',
                    'FB-AB-140a.2': 'Water Management - Description of Water Management Risks and Strategies (FB-AB-140a.2)'
                }
            },
            'responsible-drinking-marketing': {
                name: 'RESPONSIBLE DRINKING & MARKETING',
                disclosures: {
                    'FB-AB-270a.1': 'Responsible Drinking & Marketing - Percentage of Advertising Impressions (FB-AB-270a.1)',
                    'FB-AB-270a.2': 'Responsible Drinking & Marketing - Number of Non-Compliance Incidents (FB-AB-270a.2)',
                    'FB-AB-270a.3': 'Responsible Drinking & Marketing - Total Monetary Losses (FB-AB-270a.3)',
                    'FB-AB-270a.4': 'Responsible Drinking & Marketing - Description of Efforts to Promote Responsible Consumption (FB-AB-270a.4)'
                }
            },
            'packaging-lifecycle': {
                name: 'PACKAGING LIFECYCLE MANAGEMENT',
                disclosures: {
                    'FB-AB-410a.1': 'Packaging Lifecycle Management - Total Weight and Recyclability (FB-AB-410a.1)',
                    'FB-AB-410a.2': 'Packaging Lifecycle Management - Discussion of Strategies to Reduce Environmental Impact (FB-AB-410a.2)'
                }
            },
            'supply-chain-impacts': {
                name: 'ENVIRONMENTAL & SOCIAL IMPACTS OF INGREDIENT SUPPLY CHAIN',
                disclosures: {
                    'FB-AB-430a.1': 'Suppliers\' Social & Environmental Responsibility Audit (FB-AB-430a.1)'
                }
            },
            'ingredient-sourcing': {
                name: 'INGREDIENT SOURCING',
                disclosures: {
                    'FB-AB-440a.1': 'Ingredient Sourcing - Percentage from High Water Stress Regions (FB-AB-440a.1)',
                    'FB-AB-440a.2': 'Ingredient Sourcing - List of Priority Beverage Ingredients and Sourcing Risks (FB-AB-440a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'production-metrics': {
                name: 'PRODUCTION METRICS',
                disclosures: {
                    'FB-AB-000.A': 'Volume of Products Sold (FB-AB-000.A)',
                    'FB-AB-000.B': 'Number of Production Facilities (FB-AB-000.B)',
                    'FB-AB-000.C': 'Total Fleet Road Kilometres Travelled (FB-AB-000.C)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-AB-130a.1': [
        {
            id: 'FB-AB-130a.1-1',
            code: 'FB-AB-130a.1',
            question: 'Provide (1) total energy consumed (GJ) for the most recent fiscal year (and two prior years, if available); (2) percentage of that energy from grid electricity; and (3) percentage that was renewable.',
            type: 'text'
        },
        {
            id: 'FB-AB-130a.1-2',
            code: 'FB-AB-130a.1',
            question: 'State scope (sources included), conversion factors used (HHV/GCV for fuels), and how on-site generation, PPAs and RECs/Guarantees of Origin were treated.',
            type: 'text'
        }
    ],
    'FB-AB-140a.1': [
        {
            id: 'FB-AB-140a.1-1',
            code: 'FB-AB-140a.1',
            question: 'Provide total water withdrawn (thousand m³) and total water consumed (thousand m³) for the most recent fiscal year (and two prior years, if available).',
            type: 'text'
        },
        {
            id: 'FB-AB-140a.1-2',
            code: 'FB-AB-140a.1',
            question: 'For each, state the percentage occurring in regions classified as High or Extremely High Baseline Water Stress (identify the baseline tool used, e.g., WRI Aqueduct).',
            type: 'text'
        },
        {
            id: 'FB-AB-140a.1-3',
            code: 'FB-AB-140a.1',
            question: 'Specify boundaries and data sources.',
            type: 'text'
        }
    ],
    'FB-AB-140a.2': [
        {
            id: 'FB-AB-140a.2-1',
            code: 'FB-AB-140a.2',
            question: 'Describe water-management risks (e.g., scarcity, quality, regulatory, community impacts) and the strategies and practices used to mitigate those risks.',
            type: 'text'
        },
        {
            id: 'FB-AB-140a.2-2',
            code: 'FB-AB-140a.2',
            question: 'Include targets (absolute or intensity), base year, target year, timelines, investments, monitoring methods, and performance vs targets.',
            type: 'text'
        }
    ],
    'FB-AB-270a.1': [
        {
            id: 'FB-AB-270a.1-1',
            code: 'FB-AB-270a.1',
            question: 'Provide the percentage of total advertising impressions (for the reporting period) made on individuals at or above the legal drinking age.',
            type: 'text'
        },
        {
            id: 'FB-AB-270a.1-2',
            code: 'FB-AB-270a.1',
            question: 'State the measurement methodology, data sources (audience measurement vendors), geographic scope, and treatment of digital vs offline impressions.',
            type: 'text'
        }
    ],
    'FB-AB-270a.2': [
        {
            id: 'FB-AB-270a.2-1',
            code: 'FB-AB-270a.2',
            question: 'Provide the number of incidents of non-compliance with industry or regulatory labelling or marketing codes during the reporting period.',
            type: 'text'
        },
        {
            id: 'FB-AB-270a.2-2',
            code: 'FB-AB-270a.2',
            question: 'For each incident provide a one-line description (nature of non-compliance), jurisdiction, date, and outcome.',
            type: 'text'
        }
    ],
    'FB-AB-270a.3': [
        {
            id: 'FB-AB-270a.3-1',
            code: 'FB-AB-270a.3',
            question: 'Provide the total amount of monetary losses (fines, settlements, judgments) resulting from legal proceedings related to marketing or labelling practices in the reporting period.',
            type: 'text'
        },
        {
            id: 'FB-AB-270a.3-2',
            code: 'FB-AB-270a.3',
            question: 'For material matters, include short descriptions and outcomes.',
            type: 'text'
        }
    ],
    'FB-AB-270a.4': [
        {
            id: 'FB-AB-270a.4-1',
            code: 'FB-AB-270a.4',
            question: 'Describe efforts to promote responsible consumption (programs, partnerships, education, retailer engagement, media campaigns).',
            type: 'text'
        },
        {
            id: 'FB-AB-270a.4-2',
            code: 'FB-AB-270a.4',
            question: 'For each program, state objectives, target populations, geographic scope, start year, target year (if any), KPIs/metrics, and performance vs targets.',
            type: 'text'
        }
    ],
    'FB-AB-410a.1': [
        {
            id: 'FB-AB-410a.1-1',
            code: 'FB-AB-410a.1',
            question: 'Provide (1) total weight of packaging purchased (metric tons) for the reporting year, (2) percentage (by weight) made from recycled and/or renewable materials, and (3) percentage (by weight) that is recyclable, reusable, and/or compostable.',
            type: 'text'
        },
        {
            id: 'FB-AB-410a.1-2',
            code: 'FB-AB-410a.1',
            question: 'State scope (primary and secondary packaging included; tertiary packaging excluded), definitions, and methodology.',
            type: 'text'
        }
    ],
    'FB-AB-410a.2': [
        {
            id: 'FB-AB-410a.2-1',
            code: 'FB-AB-410a.2',
            question: 'Describe strategies and initiatives to reduce packaging environmental impacts across the lifecycle (design for weight reduction, recycled content targets, refill/returnable systems, take-back programs, partnerships with recyclers, LCA use).',
            type: 'text'
        },
        {
            id: 'FB-AB-410a.2-2',
            code: 'FB-AB-410a.2',
            question: 'Include targets, timelines, measures of progress, and any lifecycle trade-offs considered.',
            type: 'text'
        }
    ],
    'FB-AB-430a.1': [
        {
            id: 'FB-AB-430a.1-1',
            code: 'FB-AB-430a.1',
            question: 'Provide supplier audit results for the reporting period: (1) non-conformance rate and (2) corrective action rate, separately for (a) major non-conformances and (b) minor non-conformances.',
            type: 'text'
        },
        {
            id: 'FB-AB-430a.1-2',
            code: 'FB-AB-430a.1',
            question: 'State the audit standard(s) used, definitions of major vs minor, audit scope (number of supplier facilities audited and % of spend covered), audit frequency, and corrective-action timelines and verification approach.',
            type: 'text'
        }
    ],
    'FB-AB-440a.1': [
        {
            id: 'FB-AB-440a.1-1',
            code: 'FB-AB-440a.1',
            question: 'Provide the percentage (by cost) of beverage ingredients purchased from Tier-1 suppliers that withdraw/consume water in regions classified as High or Extremely High Baseline Water Stress.',
            type: 'text'
        },
        {
            id: 'FB-AB-440a.1-2',
            code: 'FB-AB-440a.1',
            question: 'State the baseline tool used, definition of Tier-1 (direct suppliers), calculation method, and % of ingredient spend with unknown sourcing region.',
            type: 'text'
        }
    ],
    'FB-AB-440a.2': [
        {
            id: 'FB-AB-440a.2-1',
            code: 'FB-AB-440a.2',
            question: 'List priority beverage ingredients (those that are material by cost or volume).',
            type: 'text'
        },
        {
            id: 'FB-AB-440a.2-2',
            code: 'FB-AB-440a.2',
            question: 'For each, describe sourcing risks (climate, water, land use, labor, deforestation, concentration), geographic concentration, and risk-management measures (supplier engagement, diversification, agronomy programs, KPIs).',
            type: 'text'
        }
    ],
    'FB-AB-000.A': [
        {
            id: 'FB-AB-000.A-1',
            code: 'FB-AB-000.A',
            question: 'Provide total volume of products sold (Mhl) for the most recent fiscal year and the two prior fiscal years. Identify product categories included.',
            type: 'text'
        }
    ],
    'FB-AB-000.B': [
        {
            id: 'FB-AB-000.B-1',
            code: 'FB-AB-000.B',
            question: 'Provide the number of production/manufacturing/bottling facilities as of the reporting date.',
            type: 'text'
        },
        {
            id: 'FB-AB-000.B-2',
            code: 'FB-AB-000.B',
            question: 'State whether co-packers/contract manufacturers are included and provide country/region breakdown if available.',
            type: 'text'
        }
    ],
    'FB-AB-000.C': [
        {
            id: 'FB-AB-000.C-1',
            code: 'FB-AB-000.C',
            question: 'Provide total fleet road kilometres travelled for the reporting period (km).',
            type: 'text'
        },
        {
            id: 'FB-AB-000.C-2',
            code: 'FB-AB-000.C',
            question: 'State scope (owned/leased/contractor fleets) and any estimation method used.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Alcoholic Beverages questionnaire...');
    
    if (!validateUserSelection()) {
        console.log('Validation failed, stopping initialization');
        return;
    }
    
    console.log('Validation passed, proceeding with initialization...');
    
    // Generate validation header
    generateValidationHeader();
    console.log('Validation header generated');
    
    // Generate SASB HTML structure
    generateSASBHTML();
    console.log('SASB HTML structure generated');
    
    // Setup event handlers
    setupEventHandlers();
    console.log('Event handlers setup complete');
    
    console.log('SASB Alcoholic Beverages questionnaire initialized successfully');
}

// Generate validation header
function generateValidationHeader() {
    const validationHeader = document.getElementById('validation-header');
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    validationHeader.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <div style="color: #28a745; font-weight: 600;">✓</div>
            <div>
                <strong>Framework:</strong> ${selectedFramework?.toUpperCase() || 'SASB'} | 
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'FOOD & BEVERAGE'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Alcoholic Beverages'}
            </div>
        </div>
    `;
}

// Generate SASB HTML structure
function generateSASBHTML() {
    console.log('Starting generateSASBHTML...');
    const container = document.getElementById('sasb-sections');
    
    if (!container) {
        console.error('SASB sections container not found');
        return;
    }
    
    console.log('Container found, generating HTML...');
    let html = '';

    Object.entries(sasbStandardsData).forEach(([categoryId, categoryData]) => {
        console.log('Processing category:', categoryId, categoryData.name);
        
        // Add category header for Activity Metrics
        if (categoryId === 'activity-metrics') {
            html += `
                <div class="category-header">
                    <h4>Activity Metrics</h4>
                </div>
            `;
        }
        
        Object.entries(categoryData.standards).forEach(([standardId, standardData]) => {
            console.log('Processing standard:', standardId, standardData.name);
            html += `
                <div class="sasb-section" data-section="${standardId}">
                    <div class="section-header" onclick="toggleSection('${standardId}')">
                        <div class="section-icon">
                            ${getStandardIcon(standardId)}
                        </div>
                        <span>${standardData.name}</span>
                        <div class="expand-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div class="sub-standards" id="${standardId}-subs" style="display: none;">
            `;

            Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                console.log('Processing disclosure:', disclosureId, disclosureTitle);
                html += `
                    <div class="disclosure-type" onclick="loadQuestions('${disclosureId}')" data-disclosure="${disclosureId}">
                        <div class="disclosure-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <span>${disclosureTitle}</span>
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        });
    });

    console.log('Generated HTML length:', html.length);
    console.log('Setting container innerHTML...');
    
    container.innerHTML = html;
}

// Get standard icon
function getStandardIcon(standardId) {
    const icons = {
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'responsible-drinking-marketing': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'packaging-lifecycle': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-impacts': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'ingredient-sourcing': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'production-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[standardId] || ''}</svg>`;
}

// Toggle section expansion
function toggleSection(sectionId) {
    const subs = document.getElementById(sectionId + '-subs');
    const expandIcon = document.querySelector(`[onclick="toggleSection('${sectionId}')"] .expand-icon svg`);
    const sectionHeader = document.querySelector(`[onclick="toggleSection('${sectionId}')"]`);
    
    if (subs.style.display === 'none') {
        subs.style.display = 'block';
        expandIcon.style.transform = 'rotate(180deg)';
        sectionHeader.classList.add('expanded');
    } else {
        subs.style.display = 'none';
        expandIcon.style.transform = 'rotate(0deg)';
        sectionHeader.classList.remove('expanded');
    }
}

// Setup event handlers
function setupEventHandlers() {
    console.log('Setting up event handlers...');
    
    // Add any additional event handlers here if needed
    console.log('Event handlers setup complete');
}

// Load questions for a specific disclosure
function loadQuestions(disclosureId) {
    console.log('Loading questions for disclosure:', disclosureId);
    
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) {
        console.error('No questions found for disclosure:', disclosureId);
        return;
    }
    
    // Update content header
    const contentTitle = document.getElementById('content-title');
    const contentDescription = document.getElementById('content-description');
    const questionsContainer = document.getElementById('questions-container');
    
    contentTitle.textContent = getDisclosureTitle(disclosureId);
    contentDescription.textContent = `Answer the following questions for ${getDisclosureTitle(disclosureId)}.`;
    
    // Generate questions HTML
    let questionsHTML = '';
    questions.forEach((question, index) => {
        questionsHTML += generateQuestionHTML(question, index + 1);
    });
    
    // Add section actions with buttons
    questionsHTML += `
        </div>
        <div class="section-actions">
            <button class="btn-secondary" onclick="goBackToSections()">Back to Sections</button>
            <button class="btn-add-question" onclick="addCustomQuestion('${disclosureId}')">Add Question</button>
            <button class="btn-primary" onclick="saveAnswers('${disclosureId}')">Save Progress</button>
        </div>
    `;
    
    questionsContainer.innerHTML = questionsHTML;
    
    // Load saved answers
    loadSavedAnswers(disclosureId);
    
    console.log(`Loaded ${questions.length} questions for ${disclosureId}`);
}

// Generate question HTML
function generateQuestionHTML(question, questionNumber) {
    return `
        <div class="question-item" data-question-id="${question.id}">
            <div class="question-header">
                <div class="question-code">${question.code}</div>
                <div class="question-text">${questionNumber}. ${question.question}</div>
            </div>
            <textarea 
                class="answer-input" 
                id="answer-${question.id}" 
                placeholder="Enter your answer here..."
                data-question-id="${question.id}"
            ></textarea>
            <div class="question-actions">
                <button class="btn btn-secondary" onclick="editQuestion('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit Question
                </button>
                <button class="btn btn-outline" onclick="markNotRelevant('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Not Relevant
                </button>
            </div>
        </div>
    `;
}

// Get disclosure title
function getDisclosureTitle(disclosureId) {
    for (const category of Object.values(sasbStandardsData)) {
        for (const standard of Object.values(category.standards)) {
            if (standard.disclosures[disclosureId]) {
                return standard.disclosures[disclosureId];
            }
        }
    }
    return disclosureId;
}

// Go back to sections
function goBackToSections() {
    const contentTitle = document.getElementById('content-title');
    const contentDescription = document.getElementById('content-description');
    const questionsContainer = document.getElementById('questions-container');
    
    contentTitle.textContent = 'Select a section to begin';
    contentDescription.textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Alcoholic Beverages Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Alcoholic Beverages sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
}

// Save individual answer
function saveAnswer(questionId) {
    const answerInput = document.getElementById(`answer-${questionId}`);
    if (answerInput) {
        const answer = answerInput.value.trim();
        localStorage.setItem(`sasb_answer_${questionId}`, answer);
        console.log(`Saved answer for ${questionId}:`, answer);
    }
}

// Save all answers for a disclosure
function saveAnswers(disclosureId) {
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) return;
    
    let savedCount = 0;
    questions.forEach(question => {
        const answerInput = document.getElementById(`answer-${question.id}`);
        if (answerInput && answerInput.value.trim()) {
            saveAnswer(question.id);
            savedCount++;
        }
    });
    
    // Show success message
    const saveButton = document.querySelector(`[onclick="saveAnswers('${disclosureId}')"]`);
    const originalText = saveButton.innerHTML;
    saveButton.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Saved!
    `;
    saveButton.style.background = '#28a745';
    
    setTimeout(() => {
        saveButton.innerHTML = originalText;
        saveButton.style.background = '';
    }, 2000);
    
    console.log(`Saved ${savedCount} answers for ${disclosureId}`);
}

// Load saved answers
function loadSavedAnswers(disclosureId) {
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) return;
    
    questions.forEach(question => {
        const savedAnswer = localStorage.getItem(`sasb_answer_${question.id}`);
        if (savedAnswer) {
            const answerInput = document.getElementById(`answer-${question.id}`);
            if (answerInput) {
                answerInput.value = savedAnswer;
            }
        }
    });
}

// Edit question (placeholder function)
function editQuestion(questionId) {
    alert('Edit question functionality would be implemented here. Question ID: ' + questionId);
}

// Mark question as not relevant
function markNotRelevant(questionId) {
    const answerInput = document.getElementById(`answer-${questionId}`);
    if (answerInput) {
        answerInput.value = 'Not Relevant';
        answerInput.style.background = '#f8f9fa';
        answerInput.style.color = '#6c757d';
        saveAnswer(questionId);
    }
}

// Add custom question (placeholder function)
function addCustomQuestion(disclosureId) {
    alert('Add custom question functionality would be implemented here for disclosure: ' + disclosureId);
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing SASB Alcoholic Beverages questionnaire...');
    initializeSASBQuestionnaire();
});
