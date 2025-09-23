// SASB Restaurants Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Restaurants');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Restaurants') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Restaurants');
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
                    'FB-RN-130a.1': 'Total Energy Consumed and Percentage Grid/Renewable (FB-RN-130a.1)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'FB-RN-140a.1': 'Total Water Withdrawn, Consumed, and Percentage in High-Stress Regions (FB-RN-140a.1)'
                }
            },
            'food-packaging-waste-management': {
                name: 'FOOD & PACKAGING WASTE MANAGEMENT',
                disclosures: {
                    'FB-RN-150a.1': 'Total Waste Generated, Percentage Food Waste, Percentage Diverted (FB-RN-150a.1)',
                    'FB-RN-150a.2': 'Packaging Materials and Recyclability (FB-RN-150a.2)'
                }
            },
            'food-safety': {
                name: 'FOOD SAFETY',
                disclosures: {
                    'FB-RN-250a.1': 'Inspection Rates and Violations (FB-RN-250a.1)',
                    'FB-RN-250a.2': 'Recalls (FB-RN-250a.2)',
                    'FB-RN-250a.3': 'Outbreaks (FB-RN-250a.3)'
                }
            },
            'nutritional-content': {
                name: 'NUTRITIONAL CONTENT',
                disclosures: {
                    'FB-RN-260a.1': 'Healthy Meal Options (FB-RN-260a.1)',
                    'FB-RN-260a.2': 'Healthy Children\'s Meal Options (FB-RN-260a.2)',
                    'FB-RN-260a.3': 'Advertising to Children (FB-RN-260a.3)'
                }
            },
            'labour-practices': {
                name: 'LABOUR PRACTICES',
                disclosures: {
                    'FB-RN-310a.1': 'Employee Turnover (FB-RN-310a.1)',
                    'FB-RN-310a.2': 'Wages (FB-RN-310a.2)',
                    'FB-RN-310a.3': 'Labour Law Violations (FB-RN-310a.3)'
                }
            },
            'supply-chain-management-food-sourcing': {
                name: 'SUPPLY CHAIN MANAGEMENT & FOOD SOURCING',
                disclosures: {
                    'FB-RN-430a.1': 'Sustainable Sourcing (FB-RN-430a.1)',
                    'FB-RN-430a.2': 'Animal Welfare Sourcing (FB-RN-430a.2)',
                    'FB-RN-430a.3': 'Risk Management Narrative (FB-RN-430a.3)'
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
                    'FB-RN-000.A': 'Restaurant Counts (FB-RN-000.A)',
                    'FB-RN-000.B': 'Employee Counts (FB-RN-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-RN-130a.1': [
        {
            id: 'FB-RN-130a.1-1',
            code: 'FB-RN-130a.1',
            question: 'What was your total energy consumed during the reporting period (in GJ)?',
            type: 'text'
        },
        {
            id: 'FB-RN-130a.1-2',
            code: 'FB-RN-130a.1',
            question: 'What percentage of energy consumed came from grid electricity?',
            type: 'text'
        },
        {
            id: 'FB-RN-130a.1-3',
            code: 'FB-RN-130a.1',
            question: 'What percentage of energy consumed came from renewable sources?',
            type: 'text'
        }
    ],
    'FB-RN-140a.1': [
        {
            id: 'FB-RN-140a.1-1',
            code: 'FB-RN-140a.1',
            question: 'What was the total water withdrawn during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-RN-140a.1-2',
            code: 'FB-RN-140a.1',
            question: 'What was the total water consumed during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-RN-140a.1-3',
            code: 'FB-RN-140a.1',
            question: 'Of the total water withdrawn, what percentage occurred in regions classified as High or Extremely High Baseline Water Stress?',
            type: 'text'
        },
        {
            id: 'FB-RN-140a.1-4',
            code: 'FB-RN-140a.1',
            question: 'Of the total water consumed, what percentage occurred in regions classified as High or Extremely High Baseline Water Stress?',
            type: 'text'
        }
    ],
    'FB-RN-150a.1': [
        {
            id: 'FB-RN-150a.1-1',
            code: 'FB-RN-150a.1',
            question: 'What was the total amount of waste generated (in metric tonnes)?',
            type: 'text'
        },
        {
            id: 'FB-RN-150a.1-2',
            code: 'FB-RN-150a.1',
            question: 'What percentage of the total waste generated was food waste?',
            type: 'text'
        },
        {
            id: 'FB-RN-150a.1-3',
            code: 'FB-RN-150a.1',
            question: 'What percentage of the total waste was diverted (e.g., reused, recycled, composted, or otherwise diverted from disposal)?',
            type: 'text'
        }
    ],
    'FB-RN-150a.2': [
        {
            id: 'FB-RN-150a.2-1',
            code: 'FB-RN-150a.2',
            question: 'What was the total weight of packaging used (in metric tonnes)?',
            type: 'text'
        },
        {
            id: 'FB-RN-150a.2-2',
            code: 'FB-RN-150a.2',
            question: 'What percentage of packaging was made from recycled or renewable materials?',
            type: 'text'
        },
        {
            id: 'FB-RN-150a.2-3',
            code: 'FB-RN-150a.2',
            question: 'What percentage of packaging was recyclable, reusable, or compostable?',
            type: 'text'
        }
    ],
    'FB-RN-250a.1': [
        {
            id: 'FB-RN-250a.1-1',
            code: 'FB-RN-250a.1',
            question: 'What percentage of your restaurants were inspected by a food safety oversight body at least once during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-RN-250a.1-2',
            code: 'FB-RN-250a.1',
            question: 'Of those inspected, what percentage received critical violations?',
            type: 'text'
        }
    ],
    'FB-RN-250a.2': [
        {
            id: 'FB-RN-250a.2-1',
            code: 'FB-RN-250a.2',
            question: 'How many food safety-related recalls did you issue (total number, voluntary and involuntary)?',
            type: 'text'
        },
        {
            id: 'FB-RN-250a.2-2',
            code: 'FB-RN-250a.2',
            question: 'What was the total weight (in metric tonnes) of food product recalled?',
            type: 'text'
        }
    ],
    'FB-RN-250a.3': [
        {
            id: 'FB-RN-250a.3-1',
            code: 'FB-RN-250a.3',
            question: 'How many confirmed foodborne disease outbreaks were associated with your restaurants during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-RN-250a.3-2',
            code: 'FB-RN-250a.3',
            question: 'Of these outbreaks, what percentage resulted in an investigation by public health authorities?',
            type: 'text'
        }
    ],
    'FB-RN-260a.1': [
        {
            id: 'FB-RN-260a.1-1',
            code: 'FB-RN-260a.1',
            question: 'What percentage of your meal options are consistent with applicable jurisdictional dietary guidelines?',
            type: 'text'
        },
        {
            id: 'FB-RN-260a.1-2',
            code: 'FB-RN-260a.1',
            question: 'What revenue did you generate from these meal options?',
            type: 'text'
        }
    ],
    'FB-RN-260a.2': [
        {
            id: 'FB-RN-260a.2-1',
            code: 'FB-RN-260a.2',
            question: 'What percentage of children\'s meal options are consistent with national dietary guidelines for children?',
            type: 'text'
        },
        {
            id: 'FB-RN-260a.2-2',
            code: 'FB-RN-260a.2',
            question: 'What revenue did you generate from these children\'s meal options?',
            type: 'text'
        }
    ],
    'FB-RN-260a.3': [
        {
            id: 'FB-RN-260a.3-1',
            code: 'FB-RN-260a.3',
            question: 'What percentage of your advertising impressions were made on children?',
            type: 'text'
        },
        {
            id: 'FB-RN-260a.3-2',
            code: 'FB-RN-260a.3',
            question: 'Of those impressions on children, what percentage promoted products that meet dietary guidelines for children?',
            type: 'text'
        }
    ],
    'FB-RN-310a.1': [
        {
            id: 'FB-RN-310a.1-1',
            code: 'FB-RN-310a.1',
            question: 'What was the voluntary turnover rate for restaurant employees (%)?',
            type: 'text'
        },
        {
            id: 'FB-RN-310a.1-2',
            code: 'FB-RN-310a.1',
            question: 'What was the involuntary turnover rate for restaurant employees (%)?',
            type: 'text'
        }
    ],
    'FB-RN-310a.2': [
        {
            id: 'FB-RN-310a.2-1',
            code: 'FB-RN-310a.2',
            question: 'What was the average hourly wage, by region (please specify currency and figures)?',
            type: 'text'
        },
        {
            id: 'FB-RN-310a.2-2',
            code: 'FB-RN-310a.2',
            question: 'What percentage of your restaurant employees (by region) earned minimum wage?',
            type: 'text'
        }
    ],
    'FB-RN-310a.3': [
        {
            id: 'FB-RN-310a.3-1',
            code: 'FB-RN-310a.3',
            question: 'What is the total monetary losses incurred from legal proceedings associated with labour law violations?',
            type: 'text'
        },
        {
            id: 'FB-RN-310a.3-2',
            code: 'FB-RN-310a.3',
            question: 'What is the total monetary losses incurred from legal proceedings associated with employment discrimination?',
            type: 'text'
        }
    ],
    'FB-RN-430a.1': [
        {
            id: 'FB-RN-430a.1-1',
            code: 'FB-RN-430a.1',
            question: 'What percentage of food purchased meets environmental and social sourcing standards?',
            type: 'text'
        },
        {
            id: 'FB-RN-430a.1-2',
            code: 'FB-RN-430a.1',
            question: 'What percentage of food purchased is certified to third-party environmental or social standards?',
            type: 'text'
        }
    ],
    'FB-RN-430a.2': [
        {
            id: 'FB-RN-430a.2-1',
            code: 'FB-RN-430a.2',
            question: 'What percentage of eggs purchased originated from a cage-free environment?',
            type: 'text'
        },
        {
            id: 'FB-RN-430a.2-2',
            code: 'FB-RN-430a.2',
            question: 'What percentage of pork purchased was produced without the use of gestation crates?',
            type: 'text'
        }
    ],
    'FB-RN-430a.3': [
        {
            id: 'FB-RN-430a.3-1',
            code: 'FB-RN-430a.3',
            question: 'Please discuss your strategy to manage environmental and social risks within the supply chain, including animal welfare.',
            type: 'text'
        }
    ],
    'FB-RN-000.A': [
        {
            id: 'FB-RN-000.A-1',
            code: 'FB-RN-000.A',
            question: 'How many company-owned restaurants did you operate during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-RN-000.A-2',
            code: 'FB-RN-000.A',
            question: 'How many franchise restaurants did you operate during the reporting period?',
            type: 'text'
        }
    ],
    'FB-RN-000.B': [
        {
            id: 'FB-RN-000.B-1',
            code: 'FB-RN-000.B',
            question: 'How many employees did you have at company-owned locations?',
            type: 'text'
        },
        {
            id: 'FB-RN-000.B-2',
            code: 'FB-RN-000.B',
            question: 'How many employees did you have at franchise locations?',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Restaurants questionnaire...');
    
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
    
    console.log('SASB Restaurants questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Restaurants'}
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
        'food-packaging-waste-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'food-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'nutritional-content': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-practices': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-management-food-sourcing': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <h3>Welcome to the SASB Restaurants Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Restaurants sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Restaurants questionnaire...');
    initializeSASBQuestionnaire();
});
