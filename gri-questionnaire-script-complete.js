// Complete GRI Questionnaire Script with all standards and disclosures
// DOM Elements
const sectionsContainer = document.querySelector('.gri-sections');
const questionsContainer = document.getElementById('questions-container');
const currentStandardTitle = document.getElementById('current-standard-title');
const reportTypeDisplay = document.getElementById('report-type-display');
const backButton = document.getElementById('back-to-data-upload');
const actionButtons = document.getElementById('action-buttons');
const addQuestionBtn = document.getElementById('add-question-btn');
const saveAnswersBtn = document.getElementById('save-answers-btn');

// State Management
let currentDisclosure = null;
let currentQuestions = [];
let questionCounter = 1;
let customQuestionCounter = 1;
let answersData = {};

// Complete GRI Standards Data
const griStandardsData = {
    'gri-200': {
        name: 'GRI 200 – Economic',
        standards: {
            'gri-201': {
                name: 'GRI 201 – Economic Performance 2016',
                disclosures: {
                    '201-1': 'Direct economic value generated and distributed (EVG&D)',
                    '201-2': 'Financial implications and other risks and opportunities due to climate change',
                    '201-3': 'Defined benefit plan obligations and other retirement plans',
                    '201-4': 'Financial assistance received from government'
                }
            },
            'gri-202': {
                name: 'GRI 202 – Market Presence 2016',
                disclosures: {
                    '202-1': 'Ratios of standard entry-level wage by gender compared to local minimum wage',
                    '202-2': 'Proportion of senior management hired from the local community'
                }
            },
            'gri-203': {
                name: 'GRI 203 – Indirect Economic Impacts 2016',
                disclosures: {
                    '203-1': 'Infrastructure investments and services supported',
                    '203-2': 'Significant indirect economic impacts'
                }
            },
            'gri-205': {
                name: 'GRI 205 – Anti-corruption 2016',
                disclosures: {
                    '205-1': 'Operations assessed for risks related to corruption',
                    '205-2': 'Communication and training about anti-corruption policies and procedures',
                    '205-3': 'Confirmed incidents of corruption and actions taken'
                }
            },
            'gri-206': {
                name: 'GRI 206 – Anti-competitive Behavior 2016',
                disclosures: {
                    '206-1': 'Legal actions for anti-competitive behavior, anti-trust, and monopoly practices'
                }
            },
            'gri-207': {
                name: 'GRI 207 – Tax 2019',
                disclosures: {
                    '207-1': 'Approach to tax',
                    '207-2': 'Tax governance, control & risk management',
                    '207-3': 'Stakeholder engagement and management of concerns related to tax',
                    '207-4': 'Country-by-Country Reporting (public CbCR)'
                }
            }
        }
    },
    'gri-300': {
        name: 'GRI 300 – Environmental',
        standards: {
            'gri-301': {
                name: 'GRI 301 – Materials 2016',
                disclosures: {
                    '301-1': 'Materials used by weight or volume',
                    '301-2': 'Recycled input materials used',
                    '301-3': 'Reclaimed products and their packaging materials'
                }
            },
            'gri-302': {
                name: 'GRI 302 – Energy 2016',
                disclosures: {
                    '302-1': 'Energy consumption within the organization',
                    '302-2': 'Energy consumption outside the organization',
                    '302-3': 'Energy intensity',
                    '302-4': 'Reduction of energy consumption',
                    '302-5': 'Reductions in energy requirements of products and services'
                }
            },
            'gri-303': {
                name: 'GRI 303 – Water and Effluents 2018',
                disclosures: {
                    '303-1': 'Interactions with water as a shared resource',
                    '303-2': 'Management of water discharge-related impacts',
                    '303-3': 'Water withdrawal',
                    '303-4': 'Water discharge',
                    '303-5': 'Water consumption'
                }
            },
            'gri-304': {
                name: 'GRI 304 – Biodiversity 2016',
                disclosures: {
                    '304-1': 'Operational sites owned, leased, managed in, or adjacent to, protected areas and areas of high biodiversity value outside protected areas',
                    '304-2': 'Significant impacts of activities, products, and services on biodiversity',
                    '304-3': 'Habitats protected or restored',
                    '304-4': 'IUCN Red List species and national conservation list species with habitats in areas affected by operations'
                }
            },
            'gri-305': {
                name: 'GRI 305 – Emissions 2016',
                disclosures: {
                    '305-1': 'Direct (Scope 1) GHG emissions',
                    '305-2': 'Energy indirect (Scope 2) GHG emissions',
                    '305-3': 'Other indirect (Scope 3) GHG emissions',
                    '305-4': 'GHG emissions intensity',
                    '305-5': 'Reduction of GHG emissions',
                    '305-6': 'Emissions of ozone-depleting substances (ODS)',
                    '305-7': 'Nitrogen oxides (NOX), sulfur oxides (SOX), and other significant air emissions'
                }
            },
            'gri-306': {
                name: 'GRI 306 – Waste 2020',
                disclosures: {
                    '306-1': 'Waste generation and significant waste-related impacts',
                    '306-2': 'Management of significant waste-related impacts',
                    '306-3': 'Waste generated',
                    '306-4': 'Waste diverted from disposal',
                    '306-5': 'Waste directed to disposal'
                }
            },
            'gri-308': {
                name: 'GRI 308 – Supplier Environmental Assessment 2016',
                disclosures: {
                    '308-1': 'New suppliers that were screened using environmental criteria',
                    '308-2': 'Negative environmental impacts in the supply chain and actions taken'
                }
            }
        }
    },
    'gri-400': {
        name: 'GRI 400 – Social',
        standards: {
            'gri-401': {
                name: 'GRI 401 – Employment 2016',
                disclosures: {
                    '401-1': 'New employee hires and employee turnover',
                    '401-2': 'Benefits provided to full-time employees that are not provided to temporary or part-time employees',
                    '401-3': 'Parental leave'
                }
            },
            'gri-402': {
                name: 'GRI 402 – Labor/Management Relations 2016',
                disclosures: {
                    '402-1': 'Minimum notice periods regarding operational changes'
                }
            },
            'gri-403': {
                name: 'GRI 403 – Occupational Health and Safety 2018',
                disclosures: {
                    '403-1': 'Occupational health and safety management system',
                    '403-2': 'Hazard identification, risk assessment, and incident investigation',
                    '403-3': 'Occupational health services',
                    '403-4': 'Worker participation, consultation, and communication on occupational health and safety',
                    '403-5': 'Worker training on occupational health and safety',
                    '403-6': 'Promotion of worker health',
                    '403-7': 'Prevention and mitigation of occupational health and safety impacts directly linked by business relationships',
                    '403-8': 'Workers covered by an occupational health and safety management system',
                    '403-9': 'Work-related injuries',
                    '403-10': 'Work-related ill health'
                }
            },
            'gri-404': {
                name: 'GRI 404 – Training and Education 2016',
                disclosures: {
                    '404-1': 'Average hours of training per year per employee',
                    '404-2': 'Programs for upgrading employee skills and transition assistance programs',
                    '404-3': 'Percentage of employees receiving regular performance and career development reviews'
                }
            },
            'gri-405': {
                name: 'GRI 405 – Diversity and Equal Opportunity 2016',
                disclosures: {
                    '405-1': 'Diversity of governance bodies and employees',
                    '405-2': 'Ratio of basic salary and remuneration of women to men'
                }
            },
            'gri-406': {
                name: 'GRI 406 – Non-discrimination 2016',
                disclosures: {
                    '406-1': 'Incidents of discrimination and corrective actions taken'
                }
            },
            'gri-407': {
                name: 'GRI 407 – Freedom of Association and Collective Bargaining 2016',
                disclosures: {
                    '407-1': 'Operations and suppliers in which the right to freedom of association and collective bargaining may be at risk'
                }
            },
            'gri-408': {
                name: 'GRI 408 – Child Labor 2016',
                disclosures: {
                    '408-1': 'Operations and suppliers at significant risk for incidents of child labor'
                }
            },
            'gri-409': {
                name: 'GRI 409 – Forced or Compulsory Labor 2016',
                disclosures: {
                    '409-1': 'Operations and suppliers at significant risk for incidents of forced or compulsory labor'
                }
            },
            'gri-410': {
                name: 'GRI 410 – Security Practices 2016',
                disclosures: {
                    '410-1': 'Security personnel trained in human rights policies or procedures'
                }
            },
            'gri-411': {
                name: 'GRI 411 – Rights of Indigenous Peoples 2016',
                disclosures: {
                    '411-1': 'Incidents of violations involving rights of indigenous peoples'
                }
            },
            'gri-413': {
                name: 'GRI 413 – Local Communities 2016',
                disclosures: {
                    '413-1': 'Operations with local community engagement, impact assessments, and development programs',
                    '413-2': 'Operations with significant actual and potential negative impacts on local communities'
                }
            },
            'gri-414': {
                name: 'GRI 414 – Supplier Social Assessment 2016',
                disclosures: {
                    '414-1': 'New suppliers that were screened using social criteria',
                    '414-2': 'Negative social impacts in the supply chain and actions taken'
                }
            },
            'gri-415': {
                name: 'GRI 415 – Public Policy 2016',
                disclosures: {
                    '415-1': 'Political contributions'
                }
            },
            'gri-416': {
                name: 'GRI 416 – Customer Health and Safety 2016',
                disclosures: {
                    '416-1': 'Assessment of the health and safety impacts of product and service categories',
                    '416-2': 'Incidents of non-compliance concerning the health and safety impacts of products and services'
                }
            },
            'gri-417': {
                name: 'GRI 417 – Marketing and Labeling 2016',
                disclosures: {
                    '417-1': 'Requirements for product and service information and labeling',
                    '417-2': 'Incidents of non-compliance concerning product and service information and labeling',
                    '417-3': 'Incidents of non-compliance concerning marketing communications'
                }
            },
            'gri-418': {
                name: 'GRI 418 – Customer Privacy 2016',
                disclosures: {
                    '418-1': 'Substantiated complaints concerning breaches of customer privacy and losses of customer data'
                }
            }
        }
    }
};

// Complete questions database with sample questions for major standards
const griQuestionsDB = {
    // Management Approach Questions
    'gri-201-management': [
        {
            id: 'gri-201-mgmt-1',
            question: 'Please describe the organization\'s policies and strategies related to economic performance.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-2',
            question: 'How do these policies integrate with overall business strategy?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-3',
            question: 'Who is responsible for economic performance at the highest governance level?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-4',
            question: 'How is oversight of financial and economic risks conducted?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-mgmt-5',
            question: 'What actions or programs has the organization undertaken to ensure economic sustainability and resilience?',
            type: 'text',
            answer: ''
        }
    ],

    // Topic Disclosures
    'gri-201-disclosures': [
        {
            id: 'gri-201-disc-general',
            question: 'Select the specific GRI 201 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['201-1', '201-2', '201-3', '201-4'],
            answer: ''
        }
    ],

    // Specific GRI 201 Disclosures
    'gri-201-1': [
        {
            id: 'gri-201-1-q1',
            question: 'Economic Value Generated - Please provide the following information for the reporting period:',
            type: 'table',
            tableHeaders: ['Component', 'Amount (Currency)', 'Notes/Comments'],
            tableRows: [
                ['Revenues', '', ''],
                ['Other income (e.g., investments, royalties)', '', ''],
                ['Total economic value generated', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-201-1-q2',
            question: 'Economic Value Distributed:',
            type: 'table',
            tableHeaders: ['Component', 'Amount (Currency)', 'Notes/Comments'],
            tableRows: [
                ['Operating costs', '', ''],
                ['Employee wages and benefits', '', ''],
                ['Payments to providers of capital', '', ''],
                ['Payments to government (taxes, duties)', '', ''],
                ['Community investments', '', ''],
                ['Total economic value distributed', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-201-1-q3',
            question: 'Economic Value Retained - Please explain how retained value is reinvested or allocated:',
            type: 'text',
            answer: ''
        }
    ],

    'gri-201-2': [
        {
            id: 'gri-201-2-q1',
            question: 'What are the significant financial risks the organization faces due to climate change (e.g., physical risks, transition risks, regulatory changes)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-2-q2',
            question: 'What is the estimated financial impact of these risks?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-2-q3',
            question: 'What climate-related opportunities does the organization expect (e.g., new products, efficiency gains, renewable energy)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-2-q4',
            question: 'What is the estimated financial impact of these opportunities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-201-2-q5',
            question: 'How are climate-related risks and opportunities integrated into financial planning and strategic decision-making?',
            type: 'text',
            answer: ''
        }
    ],

    // Add more standards...
    'gri-302-management': [
        {
            id: 'gri-302-mgmt-1',
            question: 'Does the organization have policies related to energy management and energy efficiency?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-302-mgmt-2',
            question: 'What are the organization\'s energy targets and objectives?',
            type: 'text',
            answer: ''
        }
    ],

    'gri-302-1': [
        {
            id: 'gri-302-1-q1',
            question: 'Energy consumption within the organization by source:',
            type: 'table',
            tableHeaders: ['Energy Source', 'Consumption (GJ)', 'Notes'],
            tableRows: [
                ['Fuel consumption from renewable sources', '', ''],
                ['Fuel consumption from non-renewable sources', '', ''],
                ['Electricity consumption', '', ''],
                ['Heating consumption', '', ''],
                ['Cooling consumption', '', ''],
                ['Steam consumption', '', ''],
                ['Total energy consumption', '', '']
            ],
            answer: []
        }
    ],

    'gri-401-management': [
        {
            id: 'gri-401-mgmt-1',
            question: 'What employment-related policies and commitments does your organization have?',
            type: 'text',
            answer: ''
        }
    ],

    'gri-401-1': [
        {
            id: 'gri-401-1-q1',
            question: 'New employee hires during the reporting period:',
            type: 'table',
            tableHeaders: ['Age Group', 'Male', 'Female', 'Total'],
            tableRows: [
                ['Under 30 years', '', '', ''],
                ['30-50 years', '', '', ''],
                ['Over 50 years', '', '', ''],
                ['Total', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-401-1-q2',
            question: 'Employee turnover during the reporting period:',
            type: 'table',
            tableHeaders: ['Age Group', 'Male', 'Female', 'Total'],
            tableRows: [
                ['Under 30 years', '', '', ''],
                ['30-50 years', '', '', ''],
                ['Over 50 years', '', '', ''],
                ['Total', '', '', '']
            ],
            answer: []
        }
    ]
};

// Load saved answers from localStorage
function loadSavedAnswers() {
    const saved = localStorage.getItem('griAnswers');
    if (saved) {
        answersData = JSON.parse(saved);
    }
}

// Generate HTML for all GRI standards
function generateGRIHTML() {
    let html = '';
    
    Object.entries(griStandardsData).forEach(([categoryId, categoryData]) => {
        html += `
            <div class="gri-section" data-section="${categoryId}">
                <div class="section-header" data-toggle="${categoryId}">
                    <div class="section-icon">
                        ${getCategoryIcon(categoryId)}
                    </div>
                    <span>${categoryData.name}</span>
                    <div class="expand-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                <div class="sub-standards" id="${categoryId}-subs">
        `;
        
        Object.entries(categoryData.standards).forEach(([standardId, standardData]) => {
            html += `
                <div class="sub-standard" data-standard="${standardId}">
                    <div class="sub-standard-header" data-toggle="${standardId}">
                        <div class="sub-icon">
                            ${getStandardIcon(categoryId)}
                        </div>
                        <span>${standardData.name}</span>
                        <div class="expand-icon">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div class="disclosure-types" id="${standardId}-types">
                        <div class="disclosure-type" data-disclosure="${standardId}-management">
                            <span>Topic Management Approach</span>
                        </div>
                        <div class="disclosure-type" data-disclosure="${standardId}-disclosures">
                            <span>Topic Disclosures</span>
                        </div>
                    </div>
                    <div class="specific-disclosures" id="${standardId}-specific">
            `;
            
            // Add specific disclosures (201-1, 201-2, etc.)
            Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                html += `
                    <div class="specific-disclosure" data-disclosure="${disclosureId}">
                        <span>${disclosureId}: ${disclosureTitle}</span>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    });
    
    return html;
}

function getCategoryIcon(categoryId) {
    const icons = {
        'gri-200': '<path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'gri-300': '<path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 13.5C2 15.5 3.75 17.25 3.75 17.25C7.5 15 9 16 9 16Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'gri-400': '<path d="M17 21V19a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/><path d="M23 21V19a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId]}</svg>`;
}

function getStandardIcon(categoryId) {
    const icons = {
        'gri-200': '<path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>',
        'gri-300': '<path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 13.5C2 15.5 3.75 17.25 3.75 17.25C7.5 15 9 16 9 16Z" fill="currentColor"/>',
        'gri-400': '<path d="M17 21V19a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor"/><circle cx="9" cy="7" r="4" fill="currentColor"/>'
    };
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId]}</svg>`;
}

// Initialize the navigation by generating HTML
function initializeNavigation() {
    // Generate and insert HTML
    sectionsContainer.innerHTML = generateGRIHTML();
    
    // Setup event listeners
    setupNavigationEventListeners();
}

function setupNavigationEventListeners() {
    // Section header clicks (GRI 200, 300, 400)
    document.querySelectorAll('.section-header[data-toggle]').forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = header.getAttribute('data-toggle');
            const section = header.closest('.gri-section');
            toggleSection(section, targetId);
        });
    });

    // Sub-standard header clicks (GRI 201, 202, etc.)
    document.querySelectorAll('.sub-standard-header[data-toggle]').forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = header.getAttribute('data-toggle');
            const subStandard = header.closest('.sub-standard');
            toggleSubStandard(subStandard, targetId);
        });
    });

    // Disclosure type clicks (Management Approach, Topic Disclosures)
    document.querySelectorAll('.disclosure-type[data-disclosure]').forEach(disclosure => {
        disclosure.addEventListener('click', (e) => {
            e.stopPropagation();
            const disclosureId = disclosure.getAttribute('data-disclosure');
            selectDisclosure(disclosure, disclosureId);
        });
    });

    // Specific disclosure clicks (201-1, 201-2, etc.)
    document.querySelectorAll('.specific-disclosure[data-disclosure]').forEach(disclosure => {
        disclosure.addEventListener('click', (e) => {
            e.stopPropagation();
            const disclosureId = disclosure.getAttribute('data-disclosure');
            selectSpecificDisclosure(disclosure, disclosureId);
        });
    });
}

function toggleSection(section, sectionId) {
    const isExpanded = section.classList.contains('expanded');
    
    // Close all sections first
    document.querySelectorAll('.gri-section').forEach(sec => {
        sec.classList.remove('expanded');
    });

    // Open the clicked section if it wasn't already open
    if (!isExpanded) {
        section.classList.add('expanded');
    }
}

function toggleSubStandard(subStandard, standardId) {
    const isExpanded = subStandard.classList.contains('expanded');
    
    // Close all sub-standards in the same section first
    const parentSection = subStandard.closest('.gri-section');
    parentSection.querySelectorAll('.sub-standard').forEach(sub => {
        sub.classList.remove('expanded');
    });

    // Open the clicked sub-standard if it wasn't already open
    if (!isExpanded) {
        subStandard.classList.add('expanded');
    }
}

function selectDisclosure(disclosureElement, disclosureId) {
    // Remove active class from all disclosure types
    document.querySelectorAll('.disclosure-type').forEach(disc => {
        disc.classList.remove('active');
    });
    document.querySelectorAll('.specific-disclosure').forEach(disc => {
        disc.classList.remove('active');
    });

    // Add active class to selected disclosure
    disclosureElement.classList.add('active');

    // Show specific disclosures if this is "Topic Disclosures"
    if (disclosureId.includes('-disclosures')) {
        const standardId = disclosureId.replace('-disclosures', '');
        const specificDisclosuresContainer = document.getElementById(`${standardId}-specific`);
        if (specificDisclosuresContainer) {
            specificDisclosuresContainer.style.display = 'block';
        }
        
        // Hide questions and show disclosure selector
        loadQuestionsForDisclosure(disclosureId);
    } else {
        // Hide all specific disclosures
        document.querySelectorAll('.specific-disclosures').forEach(container => {
            container.style.display = 'none';
        });
        
        // Load questions for management approach
        loadQuestionsForDisclosure(disclosureId);
    }
}

function selectSpecificDisclosure(disclosureElement, disclosureId) {
    // Remove active class from all elements
    document.querySelectorAll('.disclosure-type, .specific-disclosure').forEach(disc => {
        disc.classList.remove('active');
    });

    // Add active class to selected disclosure
    disclosureElement.classList.add('active');

    // Load questions for this specific disclosure
    loadQuestionsForDisclosure(disclosureId);
}

function loadQuestionsForDisclosure(disclosureId) {
    currentDisclosure = disclosureId;
    currentQuestions = griQuestionsDB[disclosureId] || [];
    
    // Update title
    const standardName = getStandardDisplayName(disclosureId);
    currentStandardTitle.textContent = standardName;
    
    // Show questions
    displayQuestions();
    
    // Show action buttons
    actionButtons.style.display = 'flex';
}

function getStandardDisplayName(disclosureId) {
    // Handle specific disclosures like "201-1"
    if (disclosureId.match(/^\d{3}-\d+$/)) {
        const standardId = 'gri-' + disclosureId.substring(0, 3);
        const category = Object.values(griStandardsData).find(cat => 
            Object.keys(cat.standards).includes(standardId)
        );
        if (category && category.standards[standardId]) {
            const disclosureTitle = category.standards[standardId].disclosures[disclosureId];
            return `GRI ${disclosureId}: ${disclosureTitle}`;
        }
        return `GRI ${disclosureId}`;
    }
    
    // Handle management/disclosure types
    const standardMatch = disclosureId.match(/gri-(\d+)-(management|disclosures)/);
    if (standardMatch) {
        const standardNum = standardMatch[1];
        const type = standardMatch[2] === 'management' ? 'Topic Management Approach' : 'Topic Disclosures';
        const standardId = `gri-${standardNum}`;
        
        const category = Object.values(griStandardsData).find(cat => 
            Object.keys(cat.standards).includes(standardId)
        );
        if (category && category.standards[standardId]) {
            return `${category.standards[standardId].name} - ${type}`;
        }
    }
    
    return 'GRI Standard';
}

function displayQuestions() {
    questionsContainer.innerHTML = '';
    
    if (currentQuestions.length === 0) {
        questionsContainer.innerHTML = `
            <div class="no-questions">
                <div class="no-questions-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2"/>
                        <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </div>
                <h3>No questions available</h3>
                <p>Questions for this disclosure are being prepared. Please check back later or add custom questions using the "Add Question" button.</p>
            </div>
        `;
        return;
    }

    // Handle disclosure selector type
    if (currentQuestions[0]?.type === 'disclosure-selector') {
        const question = currentQuestions[0];
        const disclosuresHTML = question.disclosures.map(disclosureId => {
            const disclosureTitle = getDisclosureTitle(disclosureId);
            return `
                <div class="disclosure-option" data-disclosure="${disclosureId}">
                    <h4>${disclosureId}</h4>
                    <p>${disclosureTitle}</p>
                </div>
            `;
        }).join('');
        
        questionsContainer.innerHTML = `
            <div class="disclosure-selector">
                <h3>Select the specific disclosure you want to complete:</h3>
                <div class="disclosure-options">
                    ${disclosuresHTML}
                </div>
            </div>
        `;
        
        // Add event listeners to disclosure options
        document.querySelectorAll('.disclosure-option').forEach(option => {
            option.addEventListener('click', () => {
                const disclosureId = option.getAttribute('data-disclosure');
                selectSpecificDisclosure(option, disclosureId);
            });
        });
        
        return;
    }

    currentQuestions.forEach((questionData, index) => {
        const questionElement = createQuestionElement(questionData, index);
        questionsContainer.appendChild(questionElement);
    });
}

function getDisclosureTitle(disclosureId) {
    const standardId = 'gri-' + disclosureId.substring(0, 3);
    const category = Object.values(griStandardsData).find(cat => 
        Object.keys(cat.standards).includes(standardId)
    );
    if (category && category.standards[standardId]) {
        return category.standards[standardId].disclosures[disclosureId] || 'Disclosure details';
    }
    return 'Disclosure details';
}

function createQuestionElement(questionData, index) {
    const savedAnswer = answersData[questionData.id] || questionData.answer;
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.dataset.questionId = questionData.id;
    
    if (questionData.type === 'table') {
        questionDiv.innerHTML = `
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-controls">
                    <button class="control-btn edit-btn" data-action="edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Edit
                    </button>
                    <button class="control-btn not-relevant-btn" data-action="not-relevant">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Not Relevant
                    </button>
                </div>
            </div>
            <div class="question-content">
                <div class="question-text" contenteditable="false">${questionData.question}</div>
                <div class="table-container">
                    ${createTableHTML(questionData, savedAnswer)}
                </div>
            </div>
        `;
    } else {
        questionDiv.innerHTML = `
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-controls">
                    <button class="control-btn edit-btn" data-action="edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Edit
                    </button>
                    <button class="control-btn not-relevant-btn" data-action="not-relevant">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Not Relevant
                    </button>
                </div>
            </div>
            <div class="question-content">
                <div class="question-text" contenteditable="false">${questionData.question}</div>
                <div class="answer-container">
                    <textarea class="answer-input" placeholder="Enter your answer here..." rows="4">${savedAnswer}</textarea>
                </div>
            </div>
        `;
    }

    // Add event listeners
    setupQuestionEventListeners(questionDiv, questionData);
    
    return questionDiv;
}

function createTableHTML(questionData, savedAnswer) {
    const tableData = savedAnswer && savedAnswer.length > 0 ? savedAnswer : questionData.tableRows;
    
    let tableHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    ${questionData.tableHeaders.map(header => `<th>${header}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${tableData.map((row, rowIndex) => `
                    <tr>
                        ${row.map((cell, cellIndex) => `
                            <td>
                                <input type="text" class="table-input" 
                                       data-row="${rowIndex}" 
                                       data-col="${cellIndex}" 
                                       value="${cell}" 
                                       placeholder="Enter ${questionData.tableHeaders[cellIndex].toLowerCase()}">
                            </td>
                        `).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    return tableHTML;
}

function setupQuestionEventListeners(questionElement, questionData) {
    const editBtn = questionElement.querySelector('.edit-btn');
    const notRelevantBtn = questionElement.querySelector('.not-relevant-btn');
    const questionText = questionElement.querySelector('.question-text');
    const answerInput = questionElement.querySelector('.answer-input');
    const tableInputs = questionElement.querySelectorAll('.table-input');

    // Edit button functionality
    editBtn.addEventListener('click', () => {
        const isEditing = questionText.contentEditable === 'true';
        
        if (isEditing) {
            // Save edit
            questionText.contentEditable = 'false';
            questionText.classList.remove('editing');
            editBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2"/>
                </svg>
                Edit
            `;
            // Update question data
            questionData.question = questionText.textContent;
        } else {
            // Start editing
            questionText.contentEditable = 'true';
            questionText.classList.add('editing');
            questionText.focus();
            editBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Save
            `;
        }
    });

    // Not relevant button functionality
    notRelevantBtn.addEventListener('click', () => {
        const isNotRelevant = questionElement.classList.contains('not-relevant');
        
        if (isNotRelevant) {
            questionElement.classList.remove('not-relevant');
            notRelevantBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                    <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
                </svg>
                Not Relevant
            `;
        } else {
            questionElement.classList.add('not-relevant');
            notRelevantBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Mark Relevant
            `;
        }
    });

    // Auto-save answers
    if (answerInput) {
        answerInput.addEventListener('input', debounce(() => {
            answersData[questionData.id] = answerInput.value;
            saveAnswersToStorage();
        }, 500));
    }

    // Auto-save table data
    tableInputs.forEach(input => {
        input.addEventListener('input', debounce(() => {
            const tableData = [];
            const table = input.closest('table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const rowData = [];
                row.querySelectorAll('input').forEach(cell => {
                    rowData.push(cell.value);
                });
                tableData.push(rowData);
            });
            
            answersData[questionData.id] = tableData;
            saveAnswersToStorage();
        }, 500));
    });
}

function saveAnswersToStorage() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
}

function saveAnswers() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
    showSaveConfirmation();
}

function showSaveConfirmation() {
    const originalText = saveAnswersBtn.innerHTML;
    saveAnswersBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Saved!
    `;
    saveAnswersBtn.style.background = '#10B981';
    
    setTimeout(() => {
        saveAnswersBtn.innerHTML = originalText;
        saveAnswersBtn.style.background = 'var(--primary-color)';
    }, 2000);
}

function addCustomQuestion() {
    const customQuestion = {
        id: `custom-${currentDisclosure}-${customQuestionCounter}`,
        question: 'Enter your custom question here...',
        type: 'text',
        answer: '',
        isCustom: true
    };
    
    currentQuestions.push(customQuestion);
    customQuestionCounter++;
    
    displayQuestions();
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Back button functionality
function setupBackButton() {
    backButton.addEventListener('click', () => {
        window.location.href = 'data-upload.html';
    });
}

// Add custom question button
function setupAddQuestionButton() {
    addQuestionBtn.addEventListener('click', addCustomQuestion);
}

// Save answers button
function setupSaveButton() {
    saveAnswersBtn.addEventListener('click', saveAnswers);
}

// Initialize the application
function initializeApp() {
    loadSavedAnswers();
    initializeNavigation();
    setupBackButton();
    setupAddQuestionButton();
    setupSaveButton();
    
    // Load report type from localStorage
    const reportType = localStorage.getItem('selectedReportType');
    if (reportType) {
        const displayNames = {
            'integrated-report': 'Integrated Report',
            'esg-sustainability-report': 'ESG/Sustainability Report',
            'brsr': 'Business Responsibility and Sustainability Report'
        };
        reportTypeDisplay.textContent = `${displayNames[reportType] || reportType} - Data Collection`;
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', initializeApp);
