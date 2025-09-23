// SASB Meat, Poultry & Dairy Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Meat, Poultry & Dairy');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Meat, Poultry & Dairy') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Meat, Poultry & Dairy');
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
            'greenhouse-gas-emissions': {
                name: 'GREENHOUSE GAS EMISSIONS',
                disclosures: {
                    'FB-MP-110a.1': 'Gross Global Scope 1 Emissions (FB-MP-110a.1)',
                    'FB-MP-110a.2': 'Strategy to Manage Scope 1 Emissions (FB-MP-110a.2)'
                }
            },
            'energy-management': {
                name: 'ENERGY MANAGEMENT',
                disclosures: {
                    'FB-MP-130a.1': 'Total Energy Consumed (FB-MP-130a.1)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'FB-MP-140a.1': 'Water Withdrawn and Consumed (FB-MP-140a.1)',
                    'FB-MP-140a.2': 'Water Management Strategy (FB-MP-140a.2)',
                    'FB-MP-140a.3': 'Non-Compliance Incidents with Water Quality Permits (FB-MP-140a.3)'
                }
            },
            'land-use-ecological-impacts': {
                name: 'LAND USE & ECOLOGICAL IMPACTS',
                disclosures: {
                    'FB-MP-160a.1': 'Animal Litter and Manure Generated (FB-MP-160a.1)',
                    'FB-MP-160a.2': 'Pasture and Grazing Land Conservation (FB-MP-160a.2)',
                    'FB-MP-160a.3': 'Animal Protein from Confined Feeding Operations (FB-MP-160a.3)'
                }
            },
            'food-safety': {
                name: 'FOOD SAFETY',
                disclosures: {
                    'FB-MP-250a.1': 'GFSI Audit Non-Conformance Rate (FB-MP-250a.1)',
                    'FB-MP-250a.2': 'Supplier Facilities with GFSI Certification (FB-MP-250a.2)',
                    'FB-MP-250a.3': 'Product Recalls (FB-MP-250a.3)',
                    'FB-MP-250a.4': 'Markets Banning Imports (FB-MP-250a.4)'
                }
            },
            'antibiotic-use-animal-production': {
                name: 'ANTIBIOTIC USE IN ANIMAL PRODUCTION',
                disclosures: {
                    'FB-MP-260a.1': 'Antibiotic Use by Animal Type (FB-MP-260a.1)'
                }
            },
            'workforce-health-safety': {
                name: 'WORKFORCE HEALTH & SAFETY',
                disclosures: {
                    'FB-MP-320a.1': 'Total Recordable Incident Rate (TRIR) and Fatality Rate (FB-MP-320a.1)',
                    'FB-MP-320a.2': 'Respiratory Health Programs (FB-MP-320a.2)'
                }
            },
            'animal-care-welfare': {
                name: 'ANIMAL CARE & WELFARE',
                disclosures: {
                    'FB-MP-410a.1': 'Pork Produced Without Gestation Crates (FB-MP-410a.1)',
                    'FB-MP-410a.2': 'Cage-Free Shell Egg Sales (FB-MP-410a.2)',
                    'FB-MP-410a.3': 'Third-Party Animal Welfare Certification (FB-MP-410a.3)'
                }
            },
            'environmental-social-impacts-animal-supply-chain': {
                name: 'ENVIRONMENTAL & SOCIAL IMPACTS OF ANIMAL SUPPLY CHAIN',
                disclosures: {
                    'FB-MP-430a.1': 'Livestock from Suppliers Using Conservation Plan Criteria (FB-MP-430a.1)',
                    'FB-MP-430a.2': 'Supplier Facilities Meeting Animal Welfare Standards (FB-MP-430a.2)'
                }
            },
            'animal-feed-sourcing': {
                name: 'ANIMAL & FEED SOURCING',
                disclosures: {
                    'FB-MP-440a.1': 'Animal Feed from High Water Stress Regions (FB-MP-440a.1)',
                    'FB-MP-440a.2': 'Supplier Contracts in High Water Stress Regions (FB-MP-440a.2)',
                    'FB-MP-440a.3': 'Strategy to Manage Climate Risks in Feed/Livestock Supply (FB-MP-440a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'operational-metrics': {
                name: 'OPERATIONAL METRICS',
                disclosures: {
                    'FB-MP-000.A': 'Number of Processing and Manufacturing Facilities (FB-MP-000.A)',
                    'FB-MP-000.B': 'Animal Protein Production by Category and Percentage Outsourced (FB-MP-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-MP-110a.1': [
        {
            id: 'FB-MP-110a.1-1',
            code: 'FB-MP-110a.1',
            question: 'Please report gross global Scope 1 GHG emissions (metric tons CO₂-e) for the reporting period, and state the calculation methodology and GWP values used.',
            type: 'text'
        }
    ],
    'FB-MP-110a.2': [
        {
            id: 'FB-MP-110a.2-1',
            code: 'FB-MP-110a.2',
            question: 'Describe your long- and short-term strategy to manage Scope 1 emissions, including targets, timelines, investments, and performance analysis versus targets.',
            type: 'text'
        }
    ],
    'FB-MP-130a.1': [
        {
            id: 'FB-MP-130a.1-1',
            code: 'FB-MP-130a.1',
            question: 'Please provide the total energy consumed (GJ) during the reporting period.',
            type: 'text'
        },
        {
            id: 'FB-MP-130a.1-2',
            code: 'FB-MP-130a.1',
            question: 'What percentage of total operational energy came from grid electricity during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-MP-130a.1-3',
            code: 'FB-MP-130a.1',
            question: 'What percentage of total operational energy came from renewable sources? Identify the standard or criteria used.',
            type: 'text'
        }
    ],
    'FB-MP-140a.1': [
        {
            id: 'FB-MP-140a.1-1',
            code: 'FB-MP-140a.1',
            question: 'Provide total water withdrawn (thousand m³) and total water consumed (thousand m³) during the reporting period, and the percentage in regions with High or Extremely High Baseline Water Stress.',
            type: 'text'
        }
    ],
    'FB-MP-140a.2': [
        {
            id: 'FB-MP-140a.2-1',
            code: 'FB-MP-140a.2',
            question: 'Describe material water management risks and the strategies, policies, and practices used to mitigate those risks.',
            type: 'text'
        }
    ],
    'FB-MP-140a.3': [
        {
            id: 'FB-MP-140a.3-1',
            code: 'FB-MP-140a.3',
            question: 'How many incidents of non-compliance with water quality permits, standards, or regulations occurred during the reporting period? Summarize corrective actions.',
            type: 'text'
        }
    ],
    'FB-MP-160a.1': [
        {
            id: 'FB-MP-160a.1-1',
            code: 'FB-MP-160a.1',
            question: 'Provide the total amount of animal litter and manure generated (metric tons) and the percentage managed under a nutrient management plan.',
            type: 'text'
        }
    ],
    'FB-MP-160a.2': [
        {
            id: 'FB-MP-160a.2-1',
            code: 'FB-MP-160a.2',
            question: 'What percentage of pasture and grazing land is managed according to conservation plan criteria?',
            type: 'text'
        }
    ],
    'FB-MP-160a.3': [
        {
            id: 'FB-MP-160a.3-1',
            code: 'FB-MP-160a.3',
            question: 'Report the quantity (metric tons) of animal protein production from confined animal feeding operations (CAFOs).',
            type: 'text'
        }
    ],
    'FB-MP-250a.1': [
        {
            id: 'FB-MP-250a.1-1',
            code: 'FB-MP-250a.1',
            question: 'Provide the non-conformance rates and corrective action rates from GFSI audits, separated for major and minor non-conformances, including scope and number of facilities audited.',
            type: 'text'
        }
    ],
    'FB-MP-250a.2': [
        {
            id: 'FB-MP-250a.2-1',
            code: 'FB-MP-250a.2',
            question: 'What percentage of supplier facilities are certified to a GFSI-recognized food safety program? List the certifications.',
            type: 'text'
        }
    ],
    'FB-MP-250a.3': [
        {
            id: 'FB-MP-250a.3-1',
            code: 'FB-MP-250a.3',
            question: 'How many product recalls occurred, and what was the total weight (metric tons) of recalled products? Include reasons and remedial measures.',
            type: 'text'
        }
    ],
    'FB-MP-250a.4': [
        {
            id: 'FB-MP-250a.4-1',
            code: 'FB-MP-250a.4',
            question: 'List any markets that ban or restrict imports of your products and describe the operational or financial impacts.',
            type: 'text'
        }
    ],
    'FB-MP-260a.1': [
        {
            id: 'FB-MP-260a.1-1',
            code: 'FB-MP-260a.1',
            question: 'For each animal type, provide the percentage of production that received (a) medically important antibiotics and (b) non-medically important antibiotics during the reporting period.',
            type: 'text'
        }
    ],
    'FB-MP-320a.1': [
        {
            id: 'FB-MP-320a.1-1',
            code: 'FB-MP-320a.1',
            question: 'Report the TRIR and fatality rate for the reporting period. If available, disaggregate by employees and non-employee workers.',
            type: 'text'
        }
    ],
    'FB-MP-320a.2': [
        {
            id: 'FB-MP-320a.2-1',
            code: 'FB-MP-320a.2',
            question: 'Describe efforts to assess, monitor, and mitigate acute and chronic respiratory health conditions among your workforce.',
            type: 'text'
        }
    ],
    'FB-MP-410a.1': [
        {
            id: 'FB-MP-410a.1-1',
            code: 'FB-MP-410a.1',
            question: 'What percentage of pork production was produced without the use of gestation crates?',
            type: 'text'
        }
    ],
    'FB-MP-410a.2': [
        {
            id: 'FB-MP-410a.2-1',
            code: 'FB-MP-410a.2',
            question: 'What percentage of shell egg sales are cage-free?',
            type: 'text'
        }
    ],
    'FB-MP-410a.3': [
        {
            id: 'FB-MP-410a.3-1',
            code: 'FB-MP-410a.3',
            question: 'What percentage of production is certified to a third-party animal welfare standard? List the certifiers.',
            type: 'text'
        }
    ],
    'FB-MP-430a.1': [
        {
            id: 'FB-MP-430a.1-1',
            code: 'FB-MP-430a.1',
            question: 'What percentage of livestock sourced from suppliers implements NRCS conservation plan criteria or equivalent?',
            type: 'text'
        }
    ],
    'FB-MP-430a.2': [
        {
            id: 'FB-MP-430a.2-1',
            code: 'FB-MP-430a.2',
            question: 'What percentage of supplier and contract production facilities are verified to meet recognized animal welfare standards?',
            type: 'text'
        }
    ],
    'FB-MP-440a.1': [
        {
            id: 'FB-MP-440a.1-1',
            code: 'FB-MP-440a.1',
            question: 'What percentage of animal feed is sourced from regions with High or Extremely High Baseline Water Stress?',
            type: 'text'
        }
    ],
    'FB-MP-440a.2': [
        {
            id: 'FB-MP-440a.2-1',
            code: 'FB-MP-440a.2',
            question: 'What percentage of supplier contracts are with producers in High or Extremely High Baseline Water Stress regions?',
            type: 'text'
        }
    ],
    'FB-MP-440a.3': [
        {
            id: 'FB-MP-440a.3-1',
            code: 'FB-MP-440a.3',
            question: 'Describe your strategy to manage climate-related risks and opportunities in feed sourcing and livestock supply, including adaptation measures and supplier engagement.',
            type: 'text'
        }
    ],
    'FB-MP-000.A': [
        {
            id: 'FB-MP-000.A-1',
            code: 'FB-MP-000.A',
            question: 'How many processing and manufacturing facilities does the company own or operate during the reporting period?',
            type: 'text'
        }
    ],
    'FB-MP-000.B': [
        {
            id: 'FB-MP-000.B-1',
            code: 'FB-MP-000.B',
            question: 'Please provide animal protein production by category (e.g., chicken, pork, beef, milk, shell eggs) for the reporting period, and state the percentage of production that was outsourced.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Meat, Poultry & Dairy questionnaire...');
    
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
    
    console.log('SASB Meat, Poultry & Dairy questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Meat, Poultry & Dairy'}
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
        'greenhouse-gas-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'land-use-ecological-impacts': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'food-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'antibiotic-use-animal-production': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'animal-care-welfare': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-social-impacts-animal-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'animal-feed-sourcing': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'operational-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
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
            <h3>Welcome to the SASB Meat, Poultry & Dairy Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Meat, Poultry & Dairy sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Meat, Poultry & Dairy questionnaire...');
    initializeSASBQuestionnaire();
});
