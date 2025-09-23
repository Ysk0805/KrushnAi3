// SASB Security & Commodity Exchanges Questionnaire Script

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
        localStorage.setItem('selectedSasbCategory', 'financials');
        localStorage.setItem('selectedSasbIndustry', 'Security & Commodity Exchanges');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Security & Commodity Exchanges') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Security & Commodity Exchanges');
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
            'transparent-capital-markets': {
                name: 'PROMOTING TRANSPARENT & EFFICIENT CAPITAL MARKETS',
                disclosures: {
                    'FN-EX-410a.1': 'Number and Average Duration of Halts and Pauses (FN-EX-410a.1)',
                    'FN-EX-410a.2': 'Percentage of Trades Generated from Automated Trading Systems (FN-EX-410a.2)',
                    'FN-EX-410a.3': 'Description of Alert Policy Regarding Timing and Nature of Public Release of Information (FN-EX-410a.3)',
                    'FN-EX-410a.4': 'Description of Policy to Encourage or Require Listed Entities to Publicly Disclose ESG Information (FN-EX-410a.4)'
                }
            },
            'conflicts-of-interest': {
                name: 'MANAGING CONFLICTS OF INTEREST',
                disclosures: {
                    'FN-EX-510a.1': 'Total Amount of Monetary Losses from Legal Proceedings (FN-EX-510a.1)',
                    'FN-EX-510a.2': 'Discussion of Processes for Identifying and Assessing Conflicts of Interest (FN-EX-510a.2)'
                }
            },
            'business-continuity': {
                name: 'MANAGING BUSINESS CONTINUITY & TECHNOLOGY RISKS',
                disclosures: {
                    'FN-EX-550a.1': 'Number of Significant Market Disruptions and Duration of Downtime (FN-EX-550a.1)',
                    'FN-EX-550a.2': 'Number of Data Breaches, Percentage Involving PII, Number of Customers Affected (FN-EX-550a.2)',
                    'FN-EX-550a.3': 'Description of Efforts to Prevent Technology Errors, Security Breaches, and Market Disruptions (FN-EX-550a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'trading-metrics': {
                name: 'TRADING METRICS',
                disclosures: {
                    'FN-EX-000.A': 'Average Daily Number of Trades Executed, by Product or Asset Class (FN-EX-000.A)',
                    'FN-EX-000.B': 'Average Daily Volume Traded, by Product or Asset Class (FN-EX-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-EX-410a.1': [
        {
            id: 'FN-EX-410a.1-1',
            code: 'FN-EX-410a.1',
            question: 'Provide the (1) number and (2) average duration of: a) Halts related to public release of information; b) Pauses related to volatility (e.g., LULD/circuit breakers).',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.1-2',
            code: 'FN-EX-410a.1',
            question: 'Disaggregate by trading venue/platform and product/asset class.',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.1-3',
            code: 'FN-EX-410a.1',
            question: 'Provide the definition/criteria used for "halt" vs. "pause," and the time basis for duration.',
            type: 'text'
        }
    ],
    'FN-EX-410a.2': [
        {
            id: 'FN-EX-410a.2-1',
            code: 'FN-EX-410a.2',
            question: 'State the percentage of trades generated from automated trading systems (ATS) for the period.',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.2-2',
            code: 'FN-EX-410a.2',
            question: 'Disaggregate by product/asset class and venue (where available).',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.2-3',
            code: 'FN-EX-410a.2',
            question: 'Briefly describe the methodology used to identify ATS-generated trades and any limitations.',
            type: 'text'
        }
    ],
    'FN-EX-410a.3': [
        {
            id: 'FN-EX-410a.3-1',
            code: 'FN-EX-410a.3',
            question: 'Describe your alert policy for listed/seated entities regarding the timing and nature of public release of material information (e.g., required pre-notice, contact points, blackout windows).',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.3-2',
            code: 'FN-EX-410a.3',
            question: 'Identify applicable rulebook sections or manual references and hours of applicability.',
            type: 'text'
        }
    ],
    'FN-EX-410a.4': [
        {
            id: 'FN-EX-410a.4-1',
            code: 'FN-EX-410a.4',
            question: 'Describe any policies/programs/rules that encourage or require listed entities to publicly disclose ESG information (e.g., guidance, listing rules, advisory services).',
            type: 'text'
        },
        {
            id: 'FN-EX-410a.4-2',
            code: 'FN-EX-410a.4',
            question: 'If not applicable, state N/A and explain why (e.g., derivatives-only marketplace).',
            type: 'text'
        }
    ],
    'FN-EX-510a.1': [
        {
            id: 'FN-EX-510a.1-1',
            code: 'FN-EX-510a.1',
            question: 'Report the total monetary losses incurred during the period from legal proceedings associated with fraud, insider trading, anti-trust/anti-competitive behavior, market manipulation, malpractice, or other related financial industry laws/regulations.',
            type: 'text'
        },
        {
            id: 'FN-EX-510a.1-2',
            code: 'FN-EX-510a.1',
            question: 'Provide a brief description of the nature of matters and status/outcome (confidential details not required).',
            type: 'text'
        },
        {
            id: 'FN-EX-510a.1-3',
            code: 'FN-EX-510a.1',
            question: 'Cross-reference any public filings (document and page).',
            type: 'text'
        }
    ],
    'FN-EX-510a.2': [
        {
            id: 'FN-EX-510a.2-1',
            code: 'FN-EX-510a.2',
            question: 'Describe the policies, controls, and governance used to identify, assess, manage, and escalate conflicts of interest (e.g., separation of functions, information barriers, personal trading, disclosures, monitoring).',
            type: 'text'
        },
        {
            id: 'FN-EX-510a.2-2',
            code: 'FN-EX-510a.2',
            question: 'Include scope (employees, board/committees, members/participants) and frequency of certification/training.',
            type: 'text'
        }
    ],
    'FN-EX-550a.1': [
        {
            id: 'FN-EX-550a.1-1',
            code: 'FN-EX-550a.1',
            question: 'Provide the (1) number of significant market disruptions and (2) total and average duration of downtime during the period.',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.1-2',
            code: 'FN-EX-550a.1',
            question: 'Disaggregate by cause category (e.g., technology failure, cyber incident, third-party/service outage, external event/regulatory action) and by venue/platform.',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.1-3',
            code: 'FN-EX-550a.1',
            question: 'Summarize remediation and lessons learned (one to three bullets).',
            type: 'text'
        }
    ],
    'FN-EX-550a.2': [
        {
            id: 'FN-EX-550a.2-1',
            code: 'FN-EX-550a.2',
            question: 'State the number of data breaches during the period.',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.2-2',
            code: 'FN-EX-550a.2',
            question: 'Provide the percentage involving personally identifiable information (PII).',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.2-3',
            code: 'FN-EX-550a.2',
            question: 'Provide the number of customers/participants affected.',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.2-4',
            code: 'FN-EX-550a.2',
            question: 'Briefly describe detection, notification, and remediation processes (one to three bullets).',
            type: 'text'
        }
    ],
    'FN-EX-550a.3': [
        {
            id: 'FN-EX-550a.3-1',
            code: 'FN-EX-550a.3',
            question: 'Describe key preventive controls across technology reliability, cybersecurity, and market integrity/surveillance (e.g., SDLC/change mgmt, capacity/availability mgmt, SOC, NIST/ISO alignment, penetration testing, trade surveillance).',
            type: 'text'
        },
        {
            id: 'FN-EX-550a.3-2',
            code: 'FN-EX-550a.3',
            question: 'Outline governance and oversight, including board/committee reporting, incident response, and BCP/DR testing cadence.',
            type: 'text'
        }
    ],
    'FN-EX-000.A': [
        {
            id: 'FN-EX-000.A-1',
            code: 'FN-EX-000.A',
            question: 'Provide the average daily number of trades executed, by product/asset class (e.g., equities, equity options, futures, options on futures, FX, fixed income, repos, commodities).',
            type: 'text'
        },
        {
            id: 'FN-EX-000.A-2',
            code: 'FN-EX-000.A',
            question: 'Where relevant, disaggregate by venue (e.g., electronic platform, open outcry, privately negotiated) and region.',
            type: 'text'
        },
        {
            id: 'FN-EX-000.A-3',
            code: 'FN-EX-000.A',
            question: 'Specify the unit of measure used (e.g., trades, contracts) and the calculation basis (trading days included).',
            type: 'text'
        }
    ],
    'FN-EX-000.B': [
        {
            id: 'FN-EX-000.B-1',
            code: 'FN-EX-000.B',
            question: 'Provide the average daily volume traded, by product/asset class.',
            type: 'text'
        },
        {
            id: 'FN-EX-000.B-2',
            code: 'FN-EX-000.B',
            question: 'Indicate the unit for each class (e.g., shares, contracts, notional value with currency).',
            type: 'text'
        },
        {
            id: 'FN-EX-000.B-3',
            code: 'FN-EX-000.B',
            question: 'Where relevant, disaggregate by venue and region and state the calculation basis.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Security & Commodity Exchanges questionnaire...');
    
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
    
    console.log('SASB Security & Commodity Exchanges questionnaire initialized successfully');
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
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'FINANCIALS'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Security & Commodity Exchanges'}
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
        'transparent-capital-markets': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'conflicts-of-interest': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-continuity': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'trading-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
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
            <h3>Welcome to the SASB Security & Commodity Exchanges Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Security & Commodity Exchanges sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Security & Commodity Exchanges questionnaire...');
    initializeSASBQuestionnaire();
});
