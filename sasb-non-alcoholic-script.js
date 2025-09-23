// SASB Non-Alcoholic Beverages Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Non-Alcoholic Beverages');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Non-Alcoholic Beverages') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Non-Alcoholic Beverages');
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
            'fleet-fuel-management': {
                name: 'FLEET FUEL MANAGEMENT',
                disclosures: {
                    'FB-NB-110a.1': 'Fleet Fuel Consumed and Percentage Renewable (FB-NB-110a.1)'
                }
            },
            'energy-management': {
                name: 'ENERGY MANAGEMENT',
                disclosures: {
                    'FB-NB-130a.1': 'Operational Energy Consumed and Percentage Grid/Renewable (FB-NB-130a.1)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'FB-NB-140a.1': 'Total Water Withdrawn and Consumed (FB-NB-140a.1)',
                    'FB-NB-140a.2': 'Description of Water Management Risks and Strategies (FB-NB-140a.2)'
                }
            },
            'health-nutrition': {
                name: 'HEALTH & NUTRITION',
                disclosures: {
                    'FB-NB-260a.1': 'Revenue from Zero- and Low-Calorie Beverages (FB-NB-260a.1)',
                    'FB-NB-260a.2': 'Process to Identify and Manage Nutritional and Health Concerns (FB-NB-260a.2)'
                }
            },
            'product-labelling-marketing': {
                name: 'PRODUCT LABELLING & MARKETING',
                disclosures: {
                    'FB-NB-270a.1': 'Percentage of Advertising Impressions Made on Children (FB-NB-270a.1)',
                    'FB-NB-270a.2': 'Revenue from GMO and Non-GMO Labeled Products (FB-NB-270a.2)',
                    'FB-NB-270a.3': 'Number of Incidents of Non-Compliance with Labelling/Marketing Codes (FB-NB-270a.3)',
                    'FB-NB-270a.4': 'Total Amount of Monetary Losses from Marketing/Labelling Legal Proceedings (FB-NB-270a.4)'
                }
            },
            'packaging-lifecycle-management': {
                name: 'PACKAGING LIFECYCLE MANAGEMENT',
                disclosures: {
                    'FB-NB-410a.1': 'Total Weight of Packaging and Percentage Recycled/Renewable/Recyclable (FB-NB-410a.1)',
                    'FB-NB-410a.2': 'Strategies to Reduce Environmental Impact of Packaging (FB-NB-410a.2)'
                }
            },
            'environmental-social-impacts-ingredient-supply-chain': {
                name: 'ENVIRONMENTAL & SOCIAL IMPACTS OF INGREDIENT SUPPLY CHAIN',
                disclosures: {
                    'FB-NB-430a.1': 'Suppliers\' Social and Environmental Responsibility Audit Non-Conformance Rate (FB-NB-430a.1)'
                }
            },
            'ingredient-sourcing': {
                name: 'INGREDIENT SOURCING',
                disclosures: {
                    'FB-NB-440a.1': 'Percentage of Beverage Ingredients Sourced from High Water Stress Regions (FB-NB-440a.1)',
                    'FB-NB-440a.2': 'List of Priority Beverage Ingredients and Sourcing Risk Discussion (FB-NB-440a.2)'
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
                    'FB-NB-000.A': 'Volume of Products Sold (FB-NB-000.A)',
                    'FB-NB-000.B': 'Number of Production Facilities (FB-NB-000.B)',
                    'FB-NB-000.C': 'Total Fleet Road Miles Traveled (FB-NB-000.C)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-NB-110a.1': [
        {
            id: 'FB-NB-110a.1-1',
            code: 'FB-NB-110a.1',
            question: 'Please report the total fleet fuel consumed during the reporting period and the percentage that is renewable.',
            type: 'text'
        }
    ],
    'FB-NB-130a.1': [
        {
            id: 'FB-NB-130a.1-1',
            code: 'FB-NB-130a.1',
            question: 'Provide the total operational energy consumed during the reporting period, the percentage sourced from grid electricity, and the percentage that is renewable.',
            type: 'text'
        }
    ],
    'FB-NB-140a.1': [
        {
            id: 'FB-NB-140a.1-1',
            code: 'FB-NB-140a.1',
            question: 'Disclose the total water withdrawn and consumed during the reporting period, and the percentage of each occurring in regions classified as High or Extremely High Baseline Water Stress.',
            type: 'text'
        }
    ],
    'FB-NB-140a.2': [
        {
            id: 'FB-NB-140a.2-1',
            code: 'FB-NB-140a.2',
            question: 'Describe the material water management risks faced by the company and the strategies, policies, and practices implemented to mitigate those risks.',
            type: 'text'
        }
    ],
    'FB-NB-260a.1': [
        {
            id: 'FB-NB-260a.1-1',
            code: 'FB-NB-260a.1',
            question: 'Provide the revenue from zero- and low-calorie beverages, no-added-sugar beverages, and artificially sweetened beverages during the reporting period.',
            type: 'text'
        }
    ],
    'FB-NB-260a.2': [
        {
            id: 'FB-NB-260a.2-1',
            code: 'FB-NB-260a.2',
            question: 'Describe the process the company uses to identify and manage products and ingredients that may pose nutritional and health concerns to consumers.',
            type: 'text'
        }
    ],
    'FB-NB-270a.1': [
        {
            id: 'FB-NB-270a.1-1',
            code: 'FB-NB-270a.1',
            question: 'Disclose the percentage of advertising impressions made on children and the percentage of those impressions promoting products that meet established dietary guidelines.',
            type: 'text'
        }
    ],
    'FB-NB-270a.2': [
        {
            id: 'FB-NB-270a.2-1',
            code: 'FB-NB-270a.2',
            question: 'Provide the revenue from products labelled as containing genetically modified organisms (GMOs) and the revenue from products labelled as non-GMO during the reporting period.',
            type: 'text'
        }
    ],
    'FB-NB-270a.3': [
        {
            id: 'FB-NB-270a.3-1',
            code: 'FB-NB-270a.3',
            question: 'Report the number of incidents of non-compliance with industry or regulatory labelling or marketing codes during the reporting period.',
            type: 'text'
        }
    ],
    'FB-NB-270a.4': [
        {
            id: 'FB-NB-270a.4-1',
            code: 'FB-NB-270a.4',
            question: 'Disclose the total amount of monetary losses resulting from legal proceedings related to marketing or labelling practices during the reporting period.',
            type: 'text'
        }
    ],
    'FB-NB-410a.1': [
        {
            id: 'FB-NB-410a.1-1',
            code: 'FB-NB-410a.1',
            question: 'Provide the total weight of packaging used during the reporting period, the percentage made from recycled or renewable materials, and the percentage that is recyclable, reusable, or compostable.',
            type: 'text'
        }
    ],
    'FB-NB-410a.2': [
        {
            id: 'FB-NB-410a.2-1',
            code: 'FB-NB-410a.2',
            question: 'Describe the strategies implemented by the company to reduce the environmental impact of packaging throughout its lifecycle.',
            type: 'text'
        }
    ],
    'FB-NB-430a.1': [
        {
            id: 'FB-NB-430a.1-1',
            code: 'FB-NB-430a.1',
            question: 'Disclose the non-conformance rate and the associated corrective action rate for major and minor non-conformances identified during social and environmental responsibility audits of suppliers.',
            type: 'text'
        }
    ],
    'FB-NB-440a.1': [
        {
            id: 'FB-NB-440a.1-1',
            code: 'FB-NB-440a.1',
            question: 'Provide the percentage of beverage ingredients sourced from regions classified as High or Extremely High Baseline Water Stress during the reporting period.',
            type: 'text'
        }
    ],
    'FB-NB-440a.2': [
        {
            id: 'FB-NB-440a.2-1',
            code: 'FB-NB-440a.2',
            question: 'List the company\'s priority beverage ingredients and discuss the sourcing risks related to environmental and social considerations for each.',
            type: 'text'
        }
    ],
    'FB-NB-000.A': [
        {
            id: 'FB-NB-000.A-1',
            code: 'FB-NB-000.A',
            question: 'Please provide the total volume of non-alcoholic beverage products sold during the reporting period (Unit: Gallons or Liters).',
            type: 'text'
        }
    ],
    'FB-NB-000.B': [
        {
            id: 'FB-NB-000.B-1',
            code: 'FB-NB-000.B',
            question: 'How many production facilities does the company operate during the reporting period?',
            type: 'text'
        }
    ],
    'FB-NB-000.C': [
        {
            id: 'FB-NB-000.C-1',
            code: 'FB-NB-000.C',
            question: 'What is the total number of road miles traveled by the company\'s fleet during the reporting period?',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Non-Alcoholic Beverages questionnaire...');
    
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
    
    console.log('SASB Non-Alcoholic Beverages questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Non-Alcoholic Beverages'}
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
        'fleet-fuel-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'health-nutrition': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-labelling-marketing': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'packaging-lifecycle-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-social-impacts-ingredient-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'ingredient-sourcing': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <h3>Welcome to the SASB Non-Alcoholic Beverages Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Non-Alcoholic Beverages sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Non-Alcoholic Beverages questionnaire...');
    initializeSASBQuestionnaire();
});
